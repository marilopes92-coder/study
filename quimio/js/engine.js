// Regras de negócio puras (sem DOM) — testáveis com `node --test`.
import { cardsOf } from "./fichas.js";

// Caixas de Leitner: dias até a próxima revisão depois de lembrar o cartão na caixa N.
export const BOX_INTERVALS = [0, 1, 3, 7, 16, 35];
export const MAX_BOX = BOX_INTERVALS.length - 1;
export const MASTERED_BOX = 3; // a partir desta caixa o cartão conta como dominado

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

export const cardId = (fichaId, index) => `${fichaId}#${index}`;

export function allCards(fichas) {
  return fichas.flatMap((f) => cardsOf(f).map((c, i) => ({ ...c, id: cardId(f.id, i), fichaId: f.id, classe: f.classe })));
}

// Autoavaliação: "lembrei" sobe uma caixa; "não lembrei" volta para a caixa 0 (revisão amanhã).
export function recordAnswer(state, id, remembered, day = dateKey()) {
  const prev = state.cards[id] || { box: 0, seen: 0, misses: 0 };
  const box = remembered ? Math.min(prev.box + 1, MAX_BOX) : 0;
  const next = {
    box,
    seen: prev.seen + 1,
    misses: prev.misses + (remembered ? 0 : 1),
    last: day,
    due: addDays(day, remembered ? BOX_INTERVALS[box] : 1),
  };
  state.cards[id] = next;
  state.stats.reviewed += 1;
  if (remembered) state.stats.remembered += 1;
  touchStreak(state, day);
  return next;
}

export function touchStreak(state, day) {
  const s = state.streak || { last: null, count: 0, best: 0 };
  if (s.last === day) return s;
  s.count = s.last && daysBetween(s.last, day) === 1 ? s.count + 1 : 1;
  s.best = Math.max(s.best, s.count);
  s.last = day;
  state.streak = s;
  return s;
}

export function currentStreak(state, day = dateKey()) {
  const s = state.streak;
  if (!s?.last) return 0;
  return daysBetween(s.last, day) <= 1 ? s.count : 0;
}

export const isDue = (progress, day) => Boolean(progress) && progress.due <= day;

export function dueCards(state, cards, day = dateKey()) {
  return cards.filter((c) => isDue(state.cards[c.id], day));
}

export function newCards(state, cards) {
  return cards.filter((c) => !state.cards[c.id]);
}

export function shuffle(list, rand = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Sessão: primeiro as revisões vencidas (mais esquecidas antes), depois cartões novos na ordem das fichas.
export function buildSession(state, cards, { size = 15, day = dateKey(), rand = Math.random } = {}) {
  const due = dueCards(state, cards, day).sort((a, b) => state.cards[a.id].box - state.cards[b.id].box);
  const fresh = newCards(state, cards);
  const picked = [...due, ...fresh].slice(0, size);
  return shuffle(picked, rand).map((c) => c.id);
}

export function mastery(state, cards) {
  if (!cards.length) return 0;
  const done = cards.filter((c) => (state.cards[c.id]?.box ?? 0) >= MASTERED_BOX).length;
  return Math.round((done / cards.length) * 100);
}

export function status(state, cards) {
  const seen = cards.filter((c) => state.cards[c.id]).length;
  if (!seen) return "novo";
  return mastery(state, cards) >= 80 ? "dominado" : "estudando";
}

// Cartões mais errados: alvo do treino "pontos fracos".
export function weakCards(state, cards, limit = 20) {
  return cards
    .filter((c) => (state.cards[c.id]?.misses ?? 0) > 0)
    .sort((a, b) => state.cards[b.id].misses - state.cards[a.id].misses || state.cards[a.id].box - state.cards[b.id].box)
    .slice(0, limit);
}

export function coachMessage(state, day = dateKey()) {
  const streak = currentStreak(state, day);
  if (!state.stats.reviewed) return "Comece pelos Princípios: eles valem para todos os fármacos que você vai administrar.";
  if (streak >= 7) return `${streak} dias seguidos! Segurança do paciente se constrói assim: todo dia um pouco.`;
  if (streak >= 2) return `${streak} dias seguidos. Revise antes de ir para o plantão — a memória agradece.`;
  return "Uns minutos hoje já mantêm as revisões em dia.";
}
