import { test } from "node:test";
import assert from "node:assert/strict";
import { TOPICS, LEVELS, REFERENCE, STRONG_VERBS } from "../alemao/js/grammar.js";
import {
  allItems, itemId, checkAnswer, orderTokens, fullSentence, normalizeSentence, recordAnswer, dueItems,
  topicMastery, topicStatus, buildDiagnostic, applyDiagnostic, prioritizedTopics, focusTopic, buildSession,
  mistakes, currentStreak, addDays, BOX_INTERVALS, MAX_BOX,
} from "../alemao/js/engine.js";

const ITEMS = allItems(TOPICS);
const newState = () => ({ items: {}, diag: {}, stats: { answered: 0, correct: 0 }, streak: null, focus: null });
const seq = (...values) => { let i = 0; return () => values[i++ % values.length]; };

// ---------- Conteúdo ----------

test("conteúdo: ids únicos, níveis válidos e aula completa", () => {
  assert.equal(new Set(TOPICS.map((t) => t.id)).size, TOPICS.length);
  for (const t of TOPICS) {
    assert.ok(LEVELS.includes(t.level), `${t.id}: nível inválido`);
    assert.ok(t.lesson.intro && t.lesson.rules.length >= 3, `${t.id}: aula incompleta`);
    assert.ok(t.lesson.examples.length >= 2 && t.lesson.traps.length >= 1, `${t.id}: faltam exemplos/pegadinhas`);
    assert.ok(t.exercises.length >= 7, `${t.id}: poucos exercícios`);
    for (const tb of t.lesson.tables) for (const r of tb.rows) assert.equal(r.length, tb.head.length, `${t.id}: tabela desalinhada`);
  }
  for (const level of LEVELS) assert.ok(TOPICS.some((t) => t.level === level), `sem tópicos ${level}`);
  for (const tb of REFERENCE) for (const r of tb.rows) assert.equal(r.length, tb.head.length, tb.title);
  for (const v of STRONG_VERBS) assert.equal(v.length, 5, v[0]);
});

test("conteúdo: todo exercício é bem formado e a própria resposta é aceita", () => {
  for (const item of ITEMS) {
    const where = `${item.id} (${item.type})`;
    assert.ok(item.explain, `${where}: sem explicação`);
    if (item.type === "mc") {
      assert.ok(Number.isInteger(item.answer) && item.options[item.answer] !== undefined, `${where}: resposta fora das opções`);
      assert.equal(new Set(item.options).size, item.options.length, `${where}: opções repetidas`);
      if (!item.q) assert.ok(item.pt, `${where}: sem enunciado`);
      assert.ok(checkAnswer(item, item.answer).ok, where);
    } else if (item.type === "gap") {
      assert.equal(item.q.split("___").length, 2, `${where}: precisa de exatamente uma lacuna`);
      assert.ok(Array.isArray(item.answer) && item.answer.length, `${where}: sem respostas`);
      for (const a of item.answer) assert.ok(checkAnswer(item, a).ok && !checkAnswer(item, a).note, `${where}: ${a}`);
    } else if (item.type === "fix") {
      assert.ok(Array.isArray(item.answer) && item.answer.length, `${where}: sem respostas`);
      assert.ok(!checkAnswer(item, item.q).ok, `${where}: a frase errada não pode ser aceita`);
      for (const a of item.answer) assert.ok(checkAnswer(item, a).ok, `${where}: ${a}`);
    } else if (item.type === "order") {
      const words = orderTokens(item, seq(0.3, 0.7, 0.1, 0.9));
      const sorted = (list) => list.map((w) => w.toLowerCase()).sort().join("|");
      for (const alt of [item.answer, ...(item.alt || [])]) {
        assert.equal(sorted(normalizeSentence(alt).split(" ")), sorted(words), `${where}: alternativa com outras palavras: ${alt}`);
      }
      assert.ok(checkAnswer(item, normalizeSentence(item.answer).split(" ")).ok, where);
    } else {
      assert.fail(`${where}: tipo desconhecido`);
    }
  }
});

// ---------- Correção ----------

const gap = { type: "gap", q: "Ich ___ müde.", answer: ["bin"], explain: "." };

test("lacuna: aceita espaços/pontuação, avisa maiúscula e grafia sem umlaut", () => {
  assert.ok(checkAnswer(gap, "  bin. ").ok);
  assert.ok(!checkAnswer(gap, "ist").ok);
  assert.ok(!checkAnswer(gap, "   ").ok);
  const umlaut = { type: "gap", q: "Er ___ Auto.", answer: ["fährt"], explain: "." };
  const folded = checkAnswer(umlaut, "faehrt");
  assert.ok(folded.ok && folded.note.includes("fährt"));
  const cap = { type: "gap", q: "___ du kommen?", answer: ["Willst"], explain: "." };
  const lower = checkAnswer(cap, "willst");
  assert.ok(lower.ok && lower.note.includes("maiúscula"));
  // Diferença de uma letra que muda o caso NÃO pode ser aceita.
  const art = { type: "gap", q: "mit ___ Mann", answer: ["dem"], explain: "." };
  assert.ok(!checkAnswer(art, "den").ok);
});

test("frase corrigida e ordenação ignoram maiúsculas e pontuação", () => {
  const fix = { type: "fix", q: "Ich habe gegangen.", answer: ["Ich bin gegangen."], explain: "." };
  assert.ok(checkAnswer(fix, "ich bin gegangen").ok);
  assert.ok(!checkAnswer(fix, "Ich habe gegangen.").ok);
  const order = { type: "order", answer: "Heute gehe ich ins Kino.", alt: ["Ich gehe heute ins Kino."], explain: "." };
  assert.ok(checkAnswer(order, ["heute", "gehe", "ich", "ins", "Kino"]).ok);
  assert.ok(checkAnswer(order, ["ich", "gehe", "heute", "ins", "Kino"]).ok);
  assert.ok(!checkAnswer(order, ["heute", "ich", "gehe", "ins", "Kino"]).ok);
});

test("ordenação: embaralha, minúscula no início e mantém substantivos", () => {
  const order = { type: "order", answer: "Heute gehe ich ins Kino.", explain: "." };
  const words = orderTokens(order, seq(0.1, 0.5, 0.9, 0.3));
  assert.deepEqual([...words].sort(), ["Kino", "gehe", "heute", "ich", "ins"]);
  assert.notEqual(words.join(" "), "heute gehe ich ins Kino");
});

test("frase completa para ouvir", () => {
  assert.equal(fullSentence({ type: "gap", q: "Ich sehe ___ Mann. (der)", answer: ["den"] }), "Ich sehe den Mann.");
  assert.equal(fullSentence({ type: "mc", q: "", options: ["a", "b"], answer: 1 }), "b");
  assert.equal(fullSentence({ type: "mc", q: "Er sagt: „X.“ → Er sagt, er ___ nicht kommen.", options: ["kann", "könne"], answer: 1 }),
    "Er sagt, er könne nicht kommen.");
});

// ---------- Repetição espaçada ----------

test("Leitner: acerto sobe de caixa, erro volta para 0 e reaparece amanhã", () => {
  const s = newState();
  const id = ITEMS[0].id;
  recordAnswer(s, id, true, "2026-10-01");
  assert.equal(s.items[id].box, 1);
  assert.equal(s.items[id].due, addDays("2026-10-01", BOX_INTERVALS[1]));
  recordAnswer(s, id, true, "2026-10-02");
  assert.equal(s.items[id].box, 2);
  assert.equal(s.items[id].due, "2026-10-05");
  recordAnswer(s, id, false, "2026-10-05");
  assert.deepEqual([s.items[id].box, s.items[id].due, s.items[id].wrong], [0, "2026-10-06", 1]);
  for (let i = 0; i < 10; i++) recordAnswer(s, id, true, "2026-10-06");
  assert.equal(s.items[id].box, MAX_BOX);
  assert.deepEqual(s.stats, { answered: 13, correct: 12 });
});

test("revisões vencidas: as mais atrasadas primeiro", () => {
  const s = newState();
  recordAnswer(s, ITEMS[0].id, false, "2026-10-01"); // vence 10-02
  recordAnswer(s, ITEMS[1].id, false, "2026-10-03"); // vence 10-04
  recordAnswer(s, ITEMS[2].id, true, "2026-10-03");  // vence 10-04
  recordAnswer(s, ITEMS[3].id, false, "2026-10-09"); // vence 10-10
  assert.deepEqual(dueItems(s, ITEMS, "2026-10-05").map((i) => i.id), [ITEMS[0].id, ITEMS[1].id, ITEMS[2].id]);
});

test("domínio do tópico e status", () => {
  const s = newState();
  const t = TOPICS[0];
  assert.equal(topicMastery(s, t), 0);
  assert.equal(topicStatus(s, t), "novo");
  recordAnswer(s, itemId(t.id, 0), true, "2026-10-01");
  assert.equal(topicStatus(s, t), "praticando");
  t.exercises.forEach((_, i) => (s.items[itemId(t.id, i)] = { box: 4, due: "2026-11-01", right: 4, wrong: 0 }));
  assert.equal(topicMastery(s, t), 100);
  assert.equal(topicStatus(s, t), "dominado");
});

// ---------- Diagnóstico e plano ----------

test("diagnóstico: 2 questões por tópico dos níveis escolhidos, sem ordenação", () => {
  const ids = buildDiagnostic(TOPICS, ["A1"], seq(0.2, 0.8));
  const a1 = TOPICS.filter((t) => t.level === "A1");
  assert.equal(ids.length, a1.length * 2);
  for (const id of ids) {
    const item = ITEMS.find((i) => i.id === id);
    assert.equal(item.type === "order", false);
    assert.equal(TOPICS.find((t) => t.id === item.topicId).level, "A1");
  }
});

test("diagnóstico define prioridades: erros primeiro, acertos por último", () => {
  const s = newState();
  const [t1, t2, t3] = TOPICS;
  const results = [
    { id: itemId(t1.id, 0), ok: true }, { id: itemId(t1.id, 1), ok: true },
    { id: itemId(t2.id, 0), ok: true }, { id: itemId(t2.id, 1), ok: false },
  ];
  for (const r of results) recordAnswer(s, r.id, r.ok, "2026-10-01");
  applyDiagnostic(s, results, "2026-10-01");
  assert.deepEqual(s.diag[t1.id], { right: 2, total: 2, date: "2026-10-01" });
  assert.equal(s.items[itemId(t1.id, 0)].box, 2, "acerto no diagnóstico vai para a caixa 2");
  const order = prioritizedTopics(s, TOPICS).map((t) => t.id);
  assert.equal(order[0], t2.id, "tópico com erro vem primeiro");
  assert.equal(order[1], t3.id, "depois os não testados");
  assert.equal(order.at(-1), t1.id, "acertado no diagnóstico por último");
  assert.equal(focusTopic(s, TOPICS).id, t2.id);
  s.focus = TOPICS[10].id;
  assert.equal(focusTopic(s, TOPICS).id, TOPICS[10].id, "foco fixado pelo usuário");
});

test("treino do dia: revisões vencidas + itens novos do foco, sem repetição", () => {
  const s = newState();
  const t = "2026-10-10";
  for (let i = 0; i < 3; i++) recordAnswer(s, ITEMS[20 + i].id, false, "2026-10-08");
  const session = buildSession(s, TOPICS, t, { size: 12, rng: seq(0.5) });
  assert.equal(session.ids.length, 12);
  assert.equal(session.due, 3);
  assert.equal(new Set(session.ids).size, 12);
  const focus = focusTopic(s, TOPICS);
  assert.ok(session.ids.filter((id) => id.startsWith(`${focus.id}#`)).length >= 1);
  // Muitas revisões: limitadas a 2/3 da sessão para sobrar espaço para conteúdo novo.
  for (let i = 0; i < 30; i++) recordAnswer(s, ITEMS[40 + i].id, false, "2026-10-08");
  const busy = buildSession(s, TOPICS, t, { size: 12, rng: seq(0.5) });
  assert.equal(busy.due, 8);
  assert.equal(busy.ids.length, 12);
});

test("caderno de erros e sequência de dias", () => {
  const s = newState();
  recordAnswer(s, ITEMS[0].id, false, "2026-10-01");
  recordAnswer(s, ITEMS[1].id, false, "2026-10-02");
  recordAnswer(s, ITEMS[1].id, false, "2026-10-03");
  recordAnswer(s, ITEMS[2].id, true, "2026-10-03");
  assert.deepEqual(mistakes(s, ITEMS).map((i) => i.id), [ITEMS[1].id, ITEMS[0].id]);
  assert.equal(currentStreak(s, "2026-10-04"), 3);
  assert.equal(currentStreak(s, "2026-10-05"), 0);
});
