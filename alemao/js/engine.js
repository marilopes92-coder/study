// Regras de negócio puras (sem DOM) — testáveis com `node --test`.
import { LEVELS } from "./grammar.js";

// Caixas de Leitner: dias até a próxima revisão depois de acertar o item na caixa N.
export const BOX_INTERVALS = [0, 1, 3, 7, 16, 35];
export const MAX_BOX = BOX_INTERVALS.length - 1;
export const MASTERY_GOAL = 80; // % de domínio para considerar o tópico dominado

export function dateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function daysBetween(a, b) {
  const [y1, m1, d1] = a.split("-").map(Number);
  const [y2, m2, d2] = b.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

export function addDays(day, n) {
  const [y, m, d] = day.split("-").map(Number);
  return dateKey(new Date(y, m - 1, d + n));
}

// ---------- Itens ----------

export const itemId = (topicId, index) => `${topicId}#${index}`;

export function allItems(topics) {
  return topics.flatMap((t) => t.exercises.map((ex, i) => ({ ...ex, id: itemId(t.id, i), topicId: t.id })));
}

// ---------- Correção ----------

const PUNCT = /[.,!?;:„“"”«»()]/g;

// Comparação de frases: ignora maiúsculas, pontuação e espaços extras.
export function normalizeSentence(s) {
  return String(s ?? "").replace(PUNCT, " ").replace(/\s+/g, " ").trim().toLowerCase();
}

// Lacunas: ignora espaços e pontuação nas pontas, mantém o resto.
export function normalizeGap(s) {
  return String(s ?? "").replace(/\s+/g, " ").trim().replace(/^[.,!?;:]+|[.,!?;:]+$/g, "").trim();
}

// Grafia sem teclado alemão: ä→ae, ö→oe, ü→ue, ß→ss.
export function foldGerman(s) {
  return String(s).toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
}

export const expectedAnswer = (item) =>
  item.type === "mc" ? item.options[item.answer] : item.type === "order" ? item.answer : item.answer[0];

// Retorna { ok, note, expected }. `input` é o índice escolhido (mc), a lista de palavras (order) ou o texto digitado.
export function checkAnswer(item, input) {
  const expected = expectedAnswer(item);
  if (item.type === "mc") return { ok: Number(input) === item.answer, note: "", expected };

  if (item.type === "order") {
    const given = normalizeSentence(Array.isArray(input) ? input.join(" ") : input);
    const ok = [item.answer, ...(item.alt || [])].some((a) => normalizeSentence(a) === given);
    return { ok, note: "", expected };
  }

  const norm = item.type === "gap" ? normalizeGap : normalizeSentence;
  const given = norm(input);
  if (!given) return { ok: false, note: "", expected };
  for (const a of item.answer) {
    const target = norm(a);
    if (target === given) return { ok: true, note: "", expected };
    if (target.toLowerCase() === given.toLowerCase()) {
      return { ok: true, note: "Atenção às maiúsculas: substantivos e início de frase levam letra maiúscula.", expected: a };
    }
    if (foldGerman(target) === foldGerman(given)) {
      return { ok: true, note: `Aceito, mas a grafia correta é “${a}” (use ä, ö, ü e ß).`, expected: a };
    }
  }
  return { ok: false, note: "", expected };
}

// Palavras embaralhadas para o exercício de ordenar. A primeira palavra vai em minúscula,
// a não ser que seja substantivo/nome (começa com maiúscula em qualquer posição da resposta).
export function orderTokens(item, rng = Math.random) {
  const words = item.answer.replace(PUNCT, " ").split(/\s+/).filter(Boolean);
  const keepCase = (w) => w === w.toLowerCase() || [item.answer, ...(item.alt || [])].some((a) =>
    a.replace(PUNCT, " ").split(/\s+/).slice(1).includes(w));
  if (!keepCase(words[0])) words[0] = words[0].toLowerCase();
  const original = words.join(" ");
  let shuffled = words;
  for (let tries = 0; tries < 10; tries++) {
    shuffled = shuffle(words, rng);
    if (shuffled.join(" ") !== original || words.length < 2) break;
  }
  return shuffled;
}

export function shuffle(list, rng = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Frase completa (para ouvir a pronúncia): troca a lacuna pela resposta e remove dicas entre parênteses.
export function fullSentence(item) {
  const expected = expectedAnswer(item);
  if (item.type === "order" || item.type === "fix") return expected;
  const base = item.q ? item.q.split("→").pop() : "___";
  if (!base.includes("___")) return "";
  return base.replace("___", expected).replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
}

// ---------- Repetição espaçada ----------

export function recordAnswer(state, id, ok, today) {
  state.items ||= {};
  const it = state.items[id] || { box: 0, due: today, right: 0, wrong: 0 };
  if (ok) {
    it.box = Math.min(it.box + 1, MAX_BOX);
    it.right++;
  } else {
    it.box = 0;
    it.wrong++;
  }
  it.due = addDays(today, ok ? BOX_INTERVALS[it.box] : 1);
  it.last = today;
  state.items[id] = it;
  state.stats ||= { answered: 0, correct: 0 };
  state.stats.answered++;
  if (ok) state.stats.correct++;
  registerStudy(state, today);
  return it;
}

export function dueItems(state, items, today) {
  return items
    .filter((i) => state.items?.[i.id] && daysBetween(state.items[i.id].due, today) >= 0)
    .sort((a, b) => daysBetween(state.items[b.id].due, state.items[a.id].due) || state.items[a.id].box - state.items[b.id].box);
}

// Domínio do tópico (0–100): média das caixas, considerando a caixa 4 como "fixado".
export function topicMastery(state, topic) {
  const n = topic.exercises.length;
  if (!n) return 0;
  const sum = topic.exercises.reduce((acc, _, i) => acc + Math.min(state.items?.[itemId(topic.id, i)]?.box || 0, 4) / 4, 0);
  return Math.round((sum / n) * 100);
}

export function topicStatus(state, topic) {
  const m = topicMastery(state, topic);
  if (m >= MASTERY_GOAL) return "dominado";
  const seen = topic.exercises.some((_, i) => state.items?.[itemId(topic.id, i)]);
  return seen ? "praticando" : "novo";
}

export function levelMastery(state, topics, level) {
  const list = topics.filter((t) => t.level === level);
  return list.length ? Math.round(list.reduce((a, t) => a + topicMastery(state, t), 0) / list.length) : 0;
}

// ---------- Diagnóstico ----------

// Duas questões objetivas por tópico dos níveis escolhidos (ordem do currículo).
export function buildDiagnostic(topics, levels, rng = Math.random, perTopic = 2) {
  const out = [];
  for (const t of topics) {
    if (!levels.includes(t.level)) continue;
    const pool = t.exercises.map((ex, i) => ({ ex, id: itemId(t.id, i) })).filter((x) => x.ex.type !== "order");
    out.push(...shuffle(pool, rng).slice(0, perTopic).map((x) => x.id));
  }
  return out;
}

// results: [{ id, ok }]. Guarda a nota por tópico; acertos no diagnóstico já entram na caixa 2.
export function applyDiagnostic(state, results, today) {
  state.diag ||= {};
  const byTopic = {};
  for (const r of results) {
    const topicId = r.id.split("#")[0];
    byTopic[topicId] ||= { right: 0, total: 0, date: today };
    byTopic[topicId].total++;
    if (r.ok) {
      byTopic[topicId].right++;
      const it = state.items?.[r.id];
      if (it && it.box < 2) {
        it.box = 2;
        it.due = addDays(today, BOX_INTERVALS[2]);
      }
    }
  }
  Object.assign(state.diag, byTopic);
  return byTopic;
}

// ---------- Plano: tópico em foco e treino do dia ----------

// Ordem de prioridade: tópicos com erro no diagnóstico → não testados → acertados no diagnóstico.
// Dentro de cada grupo: nível e ordem do currículo. Tópicos já dominados ficam de fora.
export function prioritizedTopics(state, topics) {
  const rank = (t) => {
    const d = state.diag?.[t.id];
    if (!d) return 1;
    return d.right < d.total ? 0 : 2;
  };
  return topics
    .map((t, idx) => ({ t, idx }))
    .filter(({ t }) => topicMastery(state, t) < MASTERY_GOAL)
    .sort((a, b) => rank(a.t) - rank(b.t) || LEVELS.indexOf(a.t.level) - LEVELS.indexOf(b.t.level) || a.idx - b.idx)
    .map(({ t }) => t);
}

export function focusTopic(state, topics) {
  if (state.focus) {
    const pinned = topics.find((t) => t.id === state.focus);
    if (pinned && topicMastery(state, pinned) < MASTERY_GOAL) return pinned;
  }
  return prioritizedTopics(state, topics)[0] || null;
}

// Revisões vencidas primeiro (até 2/3 da sessão); o restante com itens novos do tópico em foco
// e, se faltar, dos próximos tópicos da fila de prioridade.
export function buildSession(state, topics, today, { size = 12, rng = Math.random } = {}) {
  const items = allItems(topics);
  const due = dueItems(state, items, today).slice(0, Math.max(size - 4, Math.ceil((size * 2) / 3)));
  const chosen = due.map((i) => i.id);
  const queue = [focusTopic(state, topics), ...prioritizedTopics(state, topics)].filter(Boolean);
  for (const t of queue) {
    if (chosen.length >= size) break;
    const fresh = t.exercises.map((_, i) => itemId(t.id, i)).filter((id) => !state.items?.[id] && !chosen.includes(id));
    chosen.push(...fresh.slice(0, size - chosen.length));
  }
  return { ids: shuffle(chosen, rng), due: due.length, fresh: chosen.length - due.length };
}

// Itens com mais erros (caderno de erros).
export function mistakes(state, items, limit = 20) {
  return items
    .filter((i) => state.items?.[i.id]?.wrong)
    .sort((a, b) => state.items[b.id].wrong - state.items[a.id].wrong || state.items[a.id].box - state.items[b.id].box)
    .slice(0, limit);
}

// ---------- Sequência e motivação ----------

export function registerStudy(state, today) {
  const s = state.streak || { last: null, count: 0, best: 0 };
  if (s.last !== today) {
    s.count = s.last && daysBetween(s.last, today) === 1 ? s.count + 1 : 1;
    s.last = today;
    s.best = Math.max(s.best || 0, s.count);
  }
  state.streak = s;
}

export function currentStreak(state, today) {
  const s = state.streak;
  if (!s?.last) return 0;
  return daysBetween(s.last, today) <= 1 ? s.count : 0;
}

export function coachMessage(state, today, dueCount) {
  const streak = currentStreak(state, today);
  const last = state.streak?.last;
  const acc = state.stats?.answered ? Math.round((state.stats.correct / state.stats.answered) * 100) : null;
  if (!last) return "Willkommen! Vamos descobrir o que você já domina e reforçar o que ficou frágil. Comece pelo diagnóstico. 🇩🇪";
  if (last === today) return `Treino de hoje registrado. Sehr gut! 🔥 ${streak} dia(s) seguidos.`;
  if (daysBetween(last, today) > 1) return "Bem-vindo(a) de volta! Gramática se mantém com repetição: um treino curto hoje já reativa a memória.";
  if (dueCount >= 10) return `Você tem ${dueCount} revisões esperando. Elas valem mais que conteúdo novo: é aí que a gramática se fixa.`;
  if (acc !== null && acc < 60) return "Seus erros mostram exatamente o que estudar. Releia a explicação do tópico em foco antes de treinar. 💪";
  return `Weiter so! ${streak} dia(s) seguidos. Mantenha a sequência com o treino de hoje.`;
}
