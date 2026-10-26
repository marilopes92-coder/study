import { test } from "node:test";
import assert from "node:assert/strict";
import { CLASSES, FICHAS, TECIDO, EMESE, cardsOf } from "../quimio/js/fichas.js";
import {
  allCards, recordAnswer, dueCards, newCards, buildSession, mastery, status, weakCards, currentStreak,
  addDays, BOX_INTERVALS, MAX_BOX,
} from "../quimio/js/engine.js";

const CARDS = allCards(FICHAS);
const newState = () => ({ cards: {}, stats: { reviewed: 0, remembered: 0 }, streak: null });
const DAY = "2026-03-10";

test("conteúdo: ids únicos, classes válidas e fichas completas", () => {
  assert.equal(new Set(FICHAS.map((f) => f.id)).size, FICHAS.length);
  assert.equal(new Set(CARDS.map((c) => c.id)).size, CARDS.length);
  for (const c of CLASSES) assert.ok(FICHAS.some((f) => f.classe === c.id), `classe vazia: ${c.id}`);
  for (const f of FICHAS) {
    assert.ok(CLASSES.some((c) => c.id === f.classe), `${f.id}: classe inválida`);
    assert.ok(f.cards.length >= 1, `${f.id}: sem cartões`);
    for (const c of cardsOf(f)) assert.ok(c.q.trim() && c.a.trim(), `${f.id}: cartão vazio`);
    if (f.topicos) {
      for (const [titulo, itens] of f.topicos) assert.ok(titulo && itens.length, `${f.id}: tópico vazio`);
    } else {
      assert.ok(TECIDO[f.tecido], `${f.id}: classificação tecidual inválida`);
      assert.ok(EMESE[f.emese], `${f.id}: potencial emetogênico inválido`);
      for (const k of ["mecanismo", "indicacoes"]) assert.ok(f[k], `${f.id}: falta ${k}`);
      for (const k of ["administracao", "toxicidades", "cuidados"]) assert.ok(f[k]?.length, `${f.id}: falta ${k}`);
    }
  }
});

test("conteúdo: fármacos geram cartões automáticos de tecido e emese", () => {
  const vcr = FICHAS.find((f) => f.id === "vincristina");
  const cards = cardsOf(vcr);
  assert.equal(cards.length, vcr.cards.length + 2);
  assert.match(cards[0].a, /^Vesicante/);
  assert.match(cards[1].a, /^Mínimo/);
});

test("Leitner: lembrar sobe caixa e agenda pelo intervalo; esquecer volta para amanhã", () => {
  const s = newState();
  const id = CARDS[0].id;
  let p = recordAnswer(s, id, true, DAY);
  assert.equal(p.box, 1);
  assert.equal(p.due, addDays(DAY, BOX_INTERVALS[1]));
  p = recordAnswer(s, id, true, p.due);
  assert.equal(p.box, 2);
  p = recordAnswer(s, id, false, p.due);
  assert.equal(p.box, 0);
  assert.equal(p.misses, 1);
  assert.equal(p.due, addDays(p.last, 1));
  for (let i = 0; i < 10; i++) p = recordAnswer(s, id, true, p.due);
  assert.equal(p.box, MAX_BOX);
  assert.deepEqual(s.stats, { reviewed: 13, remembered: 12 });
});

test("sessão: revisões vencidas primeiro, completa com novos e respeita o tamanho", () => {
  const s = newState();
  const [a, b] = CARDS;
  recordAnswer(s, a.id, false, DAY);
  recordAnswer(s, b.id, true, DAY);
  const tomorrow = addDays(DAY, 1);
  assert.deepEqual(dueCards(s, CARDS, tomorrow).map((c) => c.id).sort(), [a.id, b.id].sort());
  assert.equal(newCards(s, CARDS).length, CARDS.length - 2);
  const session = buildSession(s, CARDS, { size: 5, day: tomorrow, rand: () => 0.5 });
  assert.equal(session.length, 5);
  assert.ok(session.includes(a.id) && session.includes(b.id));
  assert.equal(new Set(session).size, 5);
});

test("domínio, status e pontos fracos", () => {
  const s = newState();
  const cards = CARDS.filter((c) => c.fichaId === "vincristina");
  assert.equal(status(s, cards), "novo");
  for (const c of cards) for (let i = 0; i < 3; i++) recordAnswer(s, c.id, true, DAY);
  assert.equal(mastery(s, cards), 100);
  assert.equal(status(s, cards), "dominado");
  recordAnswer(s, cards[0].id, false, DAY);
  recordAnswer(s, cards[1].id, false, DAY);
  recordAnswer(s, cards[1].id, false, DAY);
  assert.deepEqual(weakCards(s, CARDS).map((c) => c.id), [cards[1].id, cards[0].id]);
  assert.equal(status(s, cards), "estudando");
});

test("sequência de dias", () => {
  const s = newState();
  recordAnswer(s, CARDS[0].id, true, DAY);
  recordAnswer(s, CARDS[1].id, true, addDays(DAY, 1));
  assert.equal(currentStreak(s, addDays(DAY, 1)), 2);
  assert.equal(currentStreak(s, addDays(DAY, 3)), 0);
});
