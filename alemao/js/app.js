import { TOPICS, LEVELS, LEVEL_NAMES, REFERENCE, STRONG_VERBS, topicById } from "./grammar.js";
import {
  dateKey, allItems, itemId, checkAnswer, orderTokens, fullSentence, shuffle, recordAnswer, dueItems,
  topicMastery, topicStatus, levelMastery, buildDiagnostic, applyDiagnostic, focusTopic, buildSession,
  mistakes, currentStreak, coachMessage, MASTERY_GOAL,
} from "./engine.js";

const STORAGE_KEY = "grammatik-trainer:v1";
const ITEMS = allItems(TOPICS);
const itemById = new Map(ITEMS.map((i) => [i.id, i]));

const initialState = () => ({
  items: {},
  diag: {},
  stats: { answered: 0, correct: 0 },
  streak: { last: null, count: 0, best: 0 },
  focus: null,
  sessions: {},
  settings: { sessionSize: 12, voice: true },
});

let state = load();
let view = "hoje";
let selectedTopic = null;
let levelFilter = "";
let verbFilter = "";
let run = null; // treino em andamento

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) return { ...initialState(), ...saved, settings: { ...initialState().settings, ...saved.settings } };
  } catch {}
  return initialState();
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    toast("Não foi possível salvar o progresso neste navegador.");
  }
}

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// Marcação mínima do conteúdo: **negrito** e *itálico*.
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
const today = () => dateKey();
const pct = (n) => `<div class="bar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100"><span style="width:${n}%"></span></div>`;
const STATUS_LABEL = { novo: "Novo", praticando: "Praticando", dominado: "Dominado" };

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}

// ---------- Voz (pronúncia) ----------

const canSpeak = () => "speechSynthesis" in window && state.settings.voice;

function speak(text) {
  if (!canSpeak() || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE";
  const voice = speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().startsWith("de"));
  if (voice) u.voice = voice;
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

const speakBtn = (text) =>
  canSpeak() && text ? `<button class="speak" data-action="speak" data-text="${esc(text)}" aria-label="Ouvir em alemão" title="Ouvir">🔊</button>` : "";

// ---------- Navegação ----------

function setView(v) {
  const [name, arg] = v.split("/");
  view = name || "hoje";
  selectedTopic = name === "gramatica" && arg ? arg : null;
  if (location.hash !== `#${v}`) history.replaceState(null, "", `#${v}`);
  render();
}

function render() {
  const navView = view === "treino" ? (run?.mode === "topic" ? "gramatica" : "hoje") : view;
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === navView));
  const views = { hoje: renderToday, gramatica: renderGrammar, tabelas: renderTables, progresso: renderProgress, treino: renderTraining };
  if (view === "treino" && !run) view = "hoje";
  const main = $("#main");
  main.innerHTML = (views[view] || renderToday)();
  const target = main.querySelector("[data-autofocus]");
  if (target) target.focus({ preventScroll: false });
  else main.focus({ preventScroll: true });
}

// ---------- Hoje ----------

function renderToday() {
  const t = today();
  const due = dueItems(state, ITEMS, t).length;
  const started = state.stats.answered > 0 || Object.keys(state.diag).length > 0;
  if (!started) return renderWelcome();

  const focus = focusTopic(state, TOPICS);
  const plan = buildSession(state, TOPICS, t, { size: state.settings.sessionSize, rng: () => 0.5 });
  const doneToday = state.sessions[t] || 0;
  const mastered = TOPICS.filter((x) => topicMastery(state, x) >= MASTERY_GOAL).length;
  const acc = state.stats.answered ? Math.round((state.stats.correct / state.stats.answered) * 100) : 0;
  const weak = TOPICS.filter((x) => {
    const d = state.diag[x.id];
    return d && d.right < d.total && topicMastery(state, x) < MASTERY_GOAL;
  });

  return `
  <section class="card coach"><span class="avatar" aria-hidden="true">🧑‍🏫</span><p>${esc(coachMessage(state, t, due))}</p></section>
  <div class="stats">
    <div><b>${currentStreak(state, t)}</b><span>dias seguidos</span></div>
    <div><b>${due}</b><span>revisões hoje</span></div>
    <div><b>${acc}%</b><span>acertos</span></div>
    <div><b>${mastered}/${TOPICS.length}</b><span>dominados</span></div>
  </div>
  <section class="card hero">
    <div class="eyebrow">Treino do dia</div>
    ${doneToday
      ? `<h2>✔ Treino concluído hoje</h2><p class="muted">Quer fixar mais? Um treino extra traz as próximas revisões e conteúdo novo.</p>`
      : `<h2>${plan.ids.length} questões</h2>
         <p class="muted">${plan.due} revisão(ões) de itens que você já viu + ${plan.fresh} questão(ões) nova(s), priorizando seus pontos fracos.</p>`}
    <div class="row">
      ${plan.ids.length
        ? `<button class="primary" data-action="start-daily" ${doneToday ? "" : "data-autofocus"}>${doneToday ? "Fazer mais um treino" : "Começar treino"}</button>`
        : `<p>🎉 Você dominou todos os tópicos e não há revisões pendentes.</p>`}
    </div>
  </section>
  ${focus ? `
  <section class="card">
    <div class="eyebrow">Tópico em foco</div>
    <h3>${esc(focus.title)} <span class="badge level">${focus.level}</span></h3>
    <p class="small muted">Domínio: ${topicMastery(state, focus)}% (meta: ${MASTERY_GOAL}%)</p>
    ${pct(topicMastery(state, focus))}
    <div class="row">
      <button data-action="open-topic" data-id="${focus.id}">📘 Rever a explicação</button>
      <button data-action="start-topic" data-id="${focus.id}">🎯 Treinar só este tópico</button>
    </div>
  </section>` : ""}
  ${weak.length ? `
  <section class="card">
    <h3>Pontos fracos do diagnóstico</h3>
    ${weak.slice(0, 6).map((x) => topicRow(x)).join("")}
  </section>` : ""}`;
}

function renderWelcome() {
  return `
  <section class="card hero">
    <h1>Willkommen! 🇩🇪</h1>
    <p>Este treino é para quem <strong>já estudou alemão</strong> e quer consolidar a gramática.
    Comece com um diagnóstico rápido: ele mostra o que você já domina e monta o plano a partir dos seus pontos fracos.</p>
    <ul class="small">
      <li><strong>${TOPICS.length} tópicos</strong> do A1 ao B2, explicados em português, com as pegadinhas típicas de quem fala português.</li>
      <li><strong>${ITEMS.length} exercícios</strong>: múltipla escolha, lacunas, montar frases e corrigir erros.</li>
      <li><strong>Repetição espaçada</strong>: o que você erra volta no dia seguinte; o que acerta volta em 1, 3, 7, 16 e 35 dias.</li>
    </ul>
  </section>
  <section class="card">
    <h3>🧭 Diagnóstico</h3>
    <p class="muted small">2 questões por tópico dos níveis escolhidos. Sem pressão: se não souber, toque em “Não sei”.</p>
    ${levelChooser()}
    <div class="row">
      <button class="primary" data-action="start-diag" data-autofocus>Fazer diagnóstico</button>
      <button data-action="skip-diag">Pular e começar pelo A1</button>
    </div>
  </section>`;
}

function levelChooser() {
  return `<fieldset class="levels" style="border:0;padding:0;margin:8px 0">
    <legend class="small muted">Níveis do diagnóstico</legend>
    ${LEVELS.map((l) => `<label><input type="checkbox" name="diag-level" value="${l}" checked> ${l}</label>`).join("")}
  </fieldset>`;
}

// ---------- Gramática ----------

function topicRow(t) {
  const m = topicMastery(state, t);
  const st = topicStatus(state, t);
  const d = state.diag[t.id];
  return `<div class="topic-row">
    <div class="grow">
      <div><strong>${esc(t.title)}</strong></div>
      <div class="small muted"><span class="badge level">${t.level}</span> <span class="badge ${st}">${STATUS_LABEL[st]}</span>
        ${d ? ` · diagnóstico ${d.right}/${d.total}` : ""} · ${m}%${state.focus === t.id ? " · 📌 em foco" : ""}</div>
      ${pct(m)}
    </div>
    <button data-action="open-topic" data-id="${t.id}" aria-label="Abrir ${esc(t.title)}">Abrir</button>
  </div>`;
}

function renderGrammar() {
  if (selectedTopic) {
    const t = topicById(selectedTopic);
    if (t) return renderLesson(t);
  }
  const levels = levelFilter ? [levelFilter] : LEVELS;
  return `
  <h1>Gramática</h1>
  <div class="filters" role="group" aria-label="Filtrar por nível">
    <button class="${levelFilter ? "" : "active"}" data-action="filter-level" data-level="">Todos</button>
    ${LEVELS.map((l) => `<button class="${levelFilter === l ? "active" : ""}" data-action="filter-level" data-level="${l}">${l}</button>`).join("")}
  </div>
  ${levels.map((l) => `
    <section class="card">
      <h2>${LEVEL_NAMES[l]}</h2>
      <p class="small muted">Domínio médio do nível: ${levelMastery(state, TOPICS, l)}%</p>
      ${TOPICS.filter((t) => t.level === l).map(topicRow).join("")}
    </section>`).join("")}`;
}

function renderTable(tb) {
  return `<div class="table-wrap"><table>
    ${tb.caption ? `<caption>${esc(tb.caption)}</caption>` : ""}
    <thead><tr>${tb.head.map((h) => `<th scope="col">${md(h)}</th>`).join("")}</tr></thead>
    <tbody>${tb.rows.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>`;
}

function renderLesson(t) {
  const L = t.lesson;
  const m = topicMastery(state, t);
  return `
  ${run && !run.finished ? `<button class="primary" data-action="resume">← Voltar ao treino</button>` : ""}
  <button class="link" data-action="go" data-view="gramatica">← Todos os tópicos</button>
  <section class="card lesson">
    <div class="eyebrow">${LEVEL_NAMES[t.level]}</div>
    <h1>${esc(t.title)}</h1>
    <p class="small muted">Domínio: ${m}% · ${t.exercises.length} exercícios</p>
    ${pct(m)}
    <p class="simple">${md(L.intro)}</p>
    <h3>📌 Regras</h3>
    <ul>${L.rules.map((r) => `<li>${md(r)}</li>`).join("")}</ul>
    ${L.tables.map(renderTable).join("")}
    <h3>💬 Exemplos</h3>
    <ul class="examples">${L.examples.map(([de, pt]) => `<li>${speakBtn(de)}<div><div class="de" lang="de">${esc(de)}</div><div class="small muted">${esc(pt)}</div></div></li>`).join("")}</ul>
    <h3>⚠️ Pegadinhas para quem fala português</h3>
    <div class="traps"><ul>${L.traps.map((x) => `<li>${md(x)}</li>`).join("")}</ul></div>
    <div class="row">
      <button class="primary" data-action="start-topic" data-id="${t.id}">🎯 Treinar este tópico</button>
      ${state.focus === t.id
        ? `<button data-action="unpin-focus">📌 Em foco (remover)</button>`
        : `<button data-action="pin-focus" data-id="${t.id}">📌 Definir como foco</button>`}
    </div>
  </section>`;
}

// ---------- Treino ----------

function startRun(mode, ids, title) {
  if (!ids.length) return toast("Nenhuma questão disponível agora.");
  run = { mode, ids: [...ids], pos: 0, title, results: [], retried: new Set(), feedback: null };
  prepareItem();
  view = "treino";
  history.replaceState(null, "", "#treino");
  render();
}

function prepareItem() {
  const item = itemById.get(run.ids[run.pos]);
  run.feedback = null;
  run.pool = item?.type === "order" ? orderTokens(item).map((w) => ({ w, used: false })) : null;
  run.built = [];
}

function renderTraining() {
  if (run.pos >= run.ids.length) return renderSummary();
  const item = itemById.get(run.ids[run.pos]);
  const topic = topicById(item.topicId);
  const isRetry = run.ids.indexOf(item.id) < run.pos;
  const fb = run.feedback;
  const prompts = { mc: "Escolha a alternativa correta", gap: "Complete a lacuna", fix: "Corrija a frase", order: "Monte a frase na ordem correta" };

  let body = "";
  if (item.type === "mc") {
    body = `${questionText(item)}
      <ul class="options">${item.options.map((o, i) => {
        const cls = fb ? (i === item.answer ? "right" : i === fb.chosen ? "wrong" : "") : "";
        return `<li><button class="opt ${cls}" lang="de" data-action="answer-mc" data-i="${i}" ${fb ? "disabled" : i === 0 ? "data-autofocus" : ""}>${esc(o)}</button></li>`;
      }).join("")}</ul>`;
  } else if (item.type === "gap") {
    body = `${questionText(item)}
      <label>Sua resposta<input id="answer" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(fb?.given ?? "")}" ${fb ? "disabled" : "data-autofocus"}></label>
      ${fb ? "" : umlautKeys()}`;
  } else if (item.type === "fix") {
    body = `<p class="question wrong-sentence" lang="de">${esc(item.q)}</p>
      <label>Frase corrigida<input id="answer" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(fb ? fb.given : item.q)}" ${fb ? "disabled" : "data-autofocus"}></label>
      ${fb ? "" : umlautKeys()}`;
  } else {
    body = `<div class="tokens built" aria-label="Sua frase">${run.built.map((idx, pos) =>
        `<button lang="de" data-action="unpick" data-pos="${pos}" ${fb ? "disabled" : ""}>${esc(run.pool[idx].w)}</button>`).join("") || `<span class="muted small">Toque nas palavras abaixo na ordem certa.</span>`}</div>
      <div class="tokens" aria-label="Palavras disponíveis">${run.pool.map((t, idx) => t.used ? "" :
        `<button lang="de" data-action="pick" data-i="${idx}" ${fb ? "disabled" : ""}>${esc(t.w)}</button>`).join("")}</div>`;
  }

  const sentence = fullSentence(item);
  return `
  <div class="progress-line"><span>${esc(run.title)}</span><span>${run.pos + 1} de ${run.ids.length}</span></div>
  ${pct(Math.round((run.pos / run.ids.length) * 100))}
  <section class="card">
    <div class="eyebrow">${prompts[item.type]} · ${esc(topic.title)} (${topic.level})${isRetry ? " · 🔁 repetindo" : ""}</div>
    ${item.pt ? `<p class="muted">${md(item.pt)}</p>` : ""}
    ${body}
    ${fb ? `
      <div class="explain ${fb.ok ? "ok" : "bad"}" role="status">
        <p><strong>${fb.ok ? "✅ Richtig!" : "❌ Ainda não."}</strong> ${fb.note ? esc(fb.note) : ""}</p>
        ${fb.ok && !fb.note ? "" : `<p>Resposta: <strong lang="de">${esc(fb.expected)}</strong></p>`}
        ${sentence ? `<p lang="de">${speakBtn(sentence)} ${esc(sentence)}</p>` : ""}
        <p>${md(item.explain)}</p>
      </div>
      <div class="row">
        <button class="primary" data-action="next" data-autofocus>Continuar</button>
        <button class="link" data-action="open-topic" data-id="${topic.id}">Ver explicação do tópico</button>
      </div>`
    : `
      <div class="row">
        ${item.type === "mc" ? "" : `<button class="primary" data-action="check">Verificar</button>`}
        ${item.type === "order" ? `<button data-action="clear-order">Limpar</button>` : ""}
        <button data-action="dont-know">Não sei</button>
      </div>`}
  </section>
  <button class="link" data-action="quit-run">Encerrar treino</button>`;
}

function questionText(item) {
  if (!item.q) return "";
  const parts = item.q.split("___").map(esc);
  return `<p class="question" lang="de">${parts.join(`<span class="blank" aria-label="lacuna">&nbsp;</span>`)}</p>`;
}

const umlautKeys = () =>
  `<div class="umlauts" aria-label="Caracteres alemães">${["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((c) =>
    `<button type="button" data-action="type-char" data-c="${c}">${c}</button>`).join("")}</div>`;

function submitAnswer(input, given = "") {
  const item = itemById.get(run.ids[run.pos]);
  const res = checkAnswer(item, input);
  const firstTry = !run.results.some((r) => r.id === item.id);
  if (firstTry) {
    recordAnswer(state, item.id, res.ok, today());
    run.results.push({ id: item.id, ok: res.ok, given });
    // Erro: a questão volta uma vez no fim do treino (não no diagnóstico).
    if (!res.ok && run.mode !== "diag" && !run.retried.has(item.id)) {
      run.retried.add(item.id);
      run.ids.push(item.id);
    }
    save();
  }
  run.feedback = { ...res, given, chosen: item.type === "mc" ? Number(input) : null };
  run.feedbackAt = Date.now();
  render();
}

function finishRun() {
  const t = today();
  if (run.mode === "diag") applyDiagnostic(state, run.results, t);
  if (run.mode === "daily") state.sessions[t] = (state.sessions[t] || 0) + 1;
  save();
  run.finished = true;
}

function renderSummary() {
  if (!run.finished) finishRun();
  const right = run.results.filter((r) => r.ok).length;
  const total = run.results.length;
  const wrong = run.results.filter((r) => !r.ok).map((r) => itemById.get(r.id));
  const score = total ? Math.round((right / total) * 100) : 0;

  let diagHtml = "";
  if (run.mode === "diag") {
    const byTopic = {};
    for (const r of run.results) {
      const tid = itemById.get(r.id).topicId;
      byTopic[tid] ||= { right: 0, total: 0 };
      byTopic[tid].total++;
      if (r.ok) byTopic[tid].right++;
    }
    const rows = Object.entries(byTopic).map(([tid, d]) => ({ t: topicById(tid), ...d }));
    const weak = rows.filter((r) => r.right < r.total);
    diagHtml = `
    <section class="card">
      <h3>Resultado por tópico</h3>
      <p class="muted small">${weak.length ? `${weak.length} tópico(s) para reforçar. O treino diário vai começar por eles.` : "Excelente! Você acertou tudo — o treino vai consolidar e revisar."}</p>
      <div class="table-wrap"><table>
        <thead><tr><th scope="col">Tópico</th><th scope="col">Nível</th><th scope="col">Acertos</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${esc(r.t.title)}</td><td>${r.t.level}</td><td>${r.right === r.total ? "✅" : r.right ? "🟡" : "❌"} ${r.right}/${r.total}</td></tr>`).join("")}</tbody>
      </table></div>
    </section>`;
  }

  return `
  <section class="card hero">
    <div class="eyebrow">${esc(run.title)} · concluído</div>
    <h1>${score >= 80 ? "Ausgezeichnet! 🎉" : score >= 50 ? "Gut gemacht! 👍" : "Weiter üben! 💪"}</h1>
    <p class="score">${right} de ${total} na primeira tentativa (${score}%).</p>
    ${pct(score)}
    <div class="row">
      <button class="primary" data-action="go" data-view="hoje" data-autofocus>Voltar ao início</button>
      ${wrong.length && run.mode !== "erros" ? `<button data-action="start-errors">Treinar meus erros</button>` : ""}
    </div>
  </section>
  ${diagHtml}
  ${wrong.length ? `
  <section class="card">
    <h3>Para revisar</h3>
    ${wrong.map((i) => `<div class="study">
      <div class="small muted">${esc(topicById(i.topicId).title)}</div>
      ${i.type === "fix" ? `<div lang="de" class="wrong-sentence">${esc(i.q)}</div>` : i.q ? `<div lang="de">${esc(i.q)}</div>` : ""}
      <div>→ <strong lang="de">${esc(fullSentence(i) || checkAnswer(i, -1).expected)}</strong></div>
      <div class="small">${md(i.explain)}</div>
    </div>`).join("")}
  </section>` : ""}`;
}

// ---------- Tabelas ----------

function renderTables() {
  const q = verbFilter.trim().toLowerCase();
  const verbs = STRONG_VERBS.filter((v) => !q || v.some((c) => c.toLowerCase().includes(q)));
  return `
  <h1>Tabelas de consulta</h1>
  ${REFERENCE.map((tb) => `<section class="card"><h3>${esc(tb.title)}</h3>${renderTable({ head: tb.head, rows: tb.rows })}</section>`).join("")}
  <section class="card">
    <h3>Verbos fortes e irregulares</h3>
    <label>Buscar verbo<input id="verb-search" value="${esc(verbFilter)}" placeholder="Ex.: gehen, fuhr, comer" autocomplete="off" lang="de"></label>
    <div class="table-wrap"><table class="verbs">
      <thead><tr><th scope="col">Infinitivo</th><th scope="col">er/sie/es</th><th scope="col">Präteritum</th><th scope="col">Perfekt</th><th scope="col">Tradução</th></tr></thead>
      <tbody id="verb-rows">${verbRows(verbs)}</tbody>
    </table></div>
  </section>`;
}

const verbRows = (verbs) =>
  verbs.map((v) => `<tr>${v.map((c, i) => `<td ${i < 4 ? 'lang="de"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("") ||
  `<tr><td colspan="5" class="muted">Nenhum verbo encontrado.</td></tr>`;

// ---------- Progresso e ajustes ----------

function renderProgress() {
  const t = today();
  const errs = mistakes(state, ITEMS, 15);
  const acc = state.stats.answered ? Math.round((state.stats.correct / state.stats.answered) * 100) : 0;
  const seen = Object.keys(state.items).length;
  const fixed = Object.values(state.items).filter((i) => i.box >= 4).length;
  return `
  <h1>Progresso</h1>
  <div class="stats">
    <div><b>${state.stats.answered}</b><span>respostas</span></div>
    <div><b>${acc}%</b><span>acertos</span></div>
    <div><b>${seen}/${ITEMS.length}</b><span>itens vistos</span></div>
    <div><b>${fixed}</b><span>itens fixados</span></div>
    <div><b>${state.streak?.best || 0}</b><span>melhor sequência</span></div>
  </div>
  <section class="card">
    <h3>Domínio por nível</h3>
    ${LEVELS.map((l) => `<p class="small" style="margin:8px 0 0"><strong>${LEVEL_NAMES[l]}</strong> — ${levelMastery(state, TOPICS, l)}%</p>${pct(levelMastery(state, TOPICS, l))}`).join("")}
  </section>
  <section class="card">
    <h3>📕 Caderno de erros</h3>
    ${errs.length ? `
      <p class="muted small">Os itens que você mais errou. Eles também voltam automaticamente nas revisões.</p>
      ${errs.map((i) => `<div class="study">
        <div class="small muted">${esc(topicById(i.topicId).title)} · ${state.items[i.id].wrong} erro(s)</div>
        <div lang="de"><strong>${esc(fullSentence(i) || checkAnswer(i, -1).expected)}</strong></div>
      </div>`).join("")}
      <div class="row"><button class="primary" data-action="start-errors">Treinar meus erros</button></div>`
    : `<p class="muted">Nenhum erro registrado ainda.</p>`}
  </section>
  <section class="card">
    <h3>⚙️ Ajustes</h3>
    <label>Questões por treino diário
      <select id="set-size">${[8, 12, 16, 20].map((n) => `<option ${state.settings.sessionSize === n ? "selected" : ""}>${n}</option>`).join("")}</select>
    </label>
    <label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="set-voice" ${state.settings.voice ? "checked" : ""}> Mostrar botão 🔊 de pronúncia</label>
    <h4>Refazer diagnóstico</h4>
    ${levelChooser()}
    <div class="row"><button data-action="start-diag">Fazer diagnóstico</button></div>
    <h4>Backup</h4>
    <p class="small muted">O progresso fica salvo só neste aparelho. Exporte para guardar ou passar para outro aparelho.</p>
    <div class="row">
      <button data-action="export">Exportar progresso</button>
      <label class="button" style="margin:0">Importar<input type="file" id="import-file" accept="application/json" hidden></label>
      <button class="danger" data-action="reset">Apagar tudo</button>
    </div>
  </section>
  <p class="small muted">Último estudo: ${state.streak?.last ? esc(state.streak.last) : "—"} · hoje: ${t}</p>`;
}

// ---------- Ações ----------

const chosenLevels = () => [...document.querySelectorAll('input[name="diag-level"]:checked')].map((i) => i.value);

const actions = {
  go: (el) => setView(el.dataset.view),
  speak: (el) => speak(el.dataset.text),
  "open-topic": (el) => {
    // Um treino em andamento fica suspenso e pode ser retomado pela explicação.
    if (run?.finished) run = null;
    setView(`gramatica/${el.dataset.id}`);
    window.scrollTo(0, 0);
  },
  "filter-level": (el) => {
    levelFilter = el.dataset.level;
    render();
  },
  "pin-focus": (el) => {
    state.focus = el.dataset.id;
    save();
    toast("Tópico definido como foco do treino diário.");
    render();
  },
  "unpin-focus": () => {
    state.focus = null;
    save();
    render();
  },
  "start-diag": () => {
    const levels = chosenLevels();
    if (!levels.length) return toast("Escolha pelo menos um nível.");
    startRun("diag", buildDiagnostic(TOPICS, levels), `Diagnóstico ${levels.join(", ")}`);
  },
  "skip-diag": () => {
    const s = buildSession(state, TOPICS, today(), { size: state.settings.sessionSize });
    startRun("daily", s.ids, "Treino do dia");
  },
  "start-daily": () => {
    const s = buildSession(state, TOPICS, today(), { size: state.settings.sessionSize });
    startRun("daily", s.ids, "Treino do dia");
  },
  "start-topic": (el) => {
    const t = topicById(el.dataset.id);
    startRun("topic", shuffle(t.exercises.map((_, i) => itemId(t.id, i))), t.title);
  },
  "start-errors": () => startRun("erros", shuffle(mistakes(state, ITEMS, 15).map((i) => i.id)), "Caderno de erros"),
  "answer-mc": (el) => submitAnswer(Number(el.dataset.i), itemById.get(run.ids[run.pos]).options[el.dataset.i]),
  check: () => {
    const item = itemById.get(run.ids[run.pos]);
    if (item.type === "order") {
      if (!run.built.length) return toast("Monte a frase tocando nas palavras.");
      const words = run.built.map((i) => run.pool[i].w);
      return submitAnswer(words, words.join(" "));
    }
    const value = $("#answer").value;
    if (!value.trim()) return toast("Digite sua resposta (ou toque em “Não sei”).");
    submitAnswer(value, value);
  },
  "dont-know": () => {
    const item = itemById.get(run.ids[run.pos]);
    submitAnswer(item.type === "mc" ? -1 : item.type === "order" ? [] : "", "");
  },
  resume: () => setView("treino"),
  next: () => {
    if (Date.now() - run.feedbackAt < 300) return; // evita pular o feedback com o mesmo Enter
    run.pos++;
    if (run.pos < run.ids.length) prepareItem();
    render();
    window.scrollTo(0, 0);
  },
  "quit-run": () => {
    if (run.results.length) run.ids = run.ids.slice(0, run.pos);
    else run = null;
    render();
  },
  pick: (el) => {
    const i = Number(el.dataset.i);
    run.pool[i].used = true;
    run.built.push(i);
    render();
  },
  unpick: (el) => {
    const [i] = run.built.splice(Number(el.dataset.pos), 1);
    run.pool[i].used = false;
    render();
  },
  "clear-order": () => {
    run.built = [];
    run.pool.forEach((t) => (t.used = false));
    render();
  },
  "type-char": (el) => {
    const input = $("#answer");
    if (!input) return;
    const { selectionStart: s = input.value.length, selectionEnd: e = input.value.length } = input;
    input.value = input.value.slice(0, s) + el.dataset.c + input.value.slice(e);
    input.focus();
    input.setSelectionRange(s + 1, s + 1);
  },
  export: () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `grammatik-trainer-${today()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  },
  reset: () => {
    if (!confirm("Apagar todo o progresso deste aparelho? Esta ação não pode ser desfeita.")) return;
    state = initialState();
    run = null;
    save();
    setView("hoje");
  },
};

document.addEventListener("click", (e) => {
  const nav = e.target.closest("nav button[data-view]");
  if (nav) {
    if (run && !run.finished && run.results.length && !confirm("Sair do treino em andamento?")) return;
    run = null;
    return setView(nav.dataset.view);
  }
  const el = e.target.closest("[data-action]");
  if (el && actions[el.dataset.action]) actions[el.dataset.action](el);
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || view !== "treino" || !run) return;
  if (e.target.id === "answer" && !run.feedback) {
    e.preventDefault();
    setTimeout(() => actions.check(), 0);
  }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "verb-search") {
    verbFilter = e.target.value;
    const q = verbFilter.trim().toLowerCase();
    $("#verb-rows").innerHTML = verbRows(STRONG_VERBS.filter((v) => !q || v.some((c) => c.toLowerCase().includes(q))));
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "set-size") {
    state.settings.sessionSize = Number(e.target.value);
    save();
  } else if (e.target.id === "set-voice") {
    state.settings.voice = e.target.checked;
    save();
  } else if (e.target.id === "import-file") {
    const file = e.target.files[0];
    if (!file) return;
    file.text().then((txt) => {
      try {
        const data = JSON.parse(txt);
        if (typeof data !== "object" || !data.items) throw new Error();
        state = { ...initialState(), ...data, settings: { ...initialState().settings, ...data.settings } };
        save();
        toast("Progresso importado.");
        render();
      } catch {
        toast("Arquivo inválido.");
      }
    });
  }
});

window.addEventListener("hashchange", () => {
  const h = location.hash.slice(1);
  if (h && h !== "treino" && h !== `${view}${selectedTopic ? `/${selectedTopic}` : ""}`) setView(h);
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

setView(location.hash.slice(1).replace(/^treino$/, "") || "hoje");
