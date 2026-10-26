import { CLASSES, FICHAS, TECIDO, EMESE, ANTIDOTOS, CUIDADOS_ESPECIAIS, fichaById } from "./fichas.js";
import {
  dateKey, allCards, recordAnswer, dueCards, newCards, buildSession, mastery, status, weakCards,
  currentStreak, coachMessage, shuffle,
} from "./engine.js";

const STORAGE_KEY = "fichas-quimio:v1";
const CARDS = allCards(FICHAS);
const cardById = new Map(CARDS.map((c) => [c.id, c]));
const cardsOfFicha = (id) => CARDS.filter((c) => c.fichaId === id);
const cardsOfClass = (id) => CARDS.filter((c) => c.classe === id);
const classById = (id) => CLASSES.find((c) => c.id === id);

const initialState = () => ({
  cards: {},
  stats: { reviewed: 0, remembered: 0 },
  streak: { last: null, count: 0, best: 0 },
  settings: { sessionSize: 15 },
});

let state = load();
let view = "hoje";
let selected = null; // ficha aberta
let classFilter = "";
let search = "";
let run = null; // sessão em andamento: { queue, index, flipped, results, title }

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
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const today = () => dateKey();
const pct = (n) => `<div class="bar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100"><span style="width:${n}%"></span></div>`;
const STATUS_LABEL = { novo: "Novo", estudando: "Estudando", dominado: "Dominado" };
const list = (items) => `<ul>${items.map((i) => `<li>${md(i)}</li>`).join("")}</ul>`;

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}

const AVISO = `<p class="small muted">⚠️ Material de estudo. Doses, diluições e tempos variam: siga sempre a prescrição, o protocolo institucional e a bula.</p>`;

// ---------- Render ----------

function render() {
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  const views = { hoje: renderToday, fichas: renderFichas, tabelas: renderTables, progresso: renderProgress };
  const main = $("#main");
  main.innerHTML = run ? renderRun() : (views[view] || renderToday)();
  window.scrollTo(0, 0);
}

function renderToday() {
  const due = dueCards(state, CARDS, today()).length;
  const fresh = newCards(state, CARDS).length;
  const weak = weakCards(state, CARDS).length;
  return `
    <section class="card hero">
      <div class="eyebrow">Fichas de quimioterápicos</div>
      <h1>Administrar com segurança</h1>
      <p>${CARDS.length} cartões em ${FICHAS.length} fichas: o que a enfermagem precisa saber <strong>na hora de preparar a sala, puncionar, instalar e orientar</strong>.</p>
      <div class="row">
        <button class="primary" data-act="start">${due ? `Revisar ${Math.min(due, state.settings.sessionSize)} cartões` : "Estudar agora"}</button>
        ${weak ? `<button data-act="weak">Pontos fracos (${weak})</button>` : ""}
      </div>
    </section>
    <div class="stats">
      <div><b>${due}</b><span>para revisar</span></div>
      <div><b>${fresh}</b><span>novos</span></div>
      <div><b>${mastery(state, CARDS)}%</b><span>dominado</span></div>
      <div><b>${currentStreak(state)}</b><span>dias seguidos</span></div>
    </div>
    <section class="card coach"><span class="avatar" aria-hidden="true">💉</span><p>${esc(coachMessage(state))}</p></section>
    <section class="card">
      <h2>Estudar por classe</h2>
      ${CLASSES.map((c) => classRow(c)).join("")}
    </section>
    ${AVISO}`;
}

function classRow(c) {
  const cards = cardsOfClass(c.id);
  const m = mastery(state, cards);
  return `<div class="topic-row">
    <span aria-hidden="true">${c.icone}</span>
    <div class="grow"><strong>${esc(c.nome)}</strong> <span class="small muted">· ${cards.length} cartões</span>${pct(m)}</div>
    <button data-act="study-class" data-id="${c.id}">Estudar</button>
  </div>`;
}

function renderFichas() {
  if (selected) return renderFicha(fichaById(selected));
  return `
    <h1>Fichas</h1>
    <label>Buscar fármaco, nome comercial ou indicação
      <input type="search" id="search" value="${esc(search)}" placeholder="ex.: oxaliplatina, Taxol, mama">
    </label>
    <div class="filters">
      <button data-act="filter" data-id="" class="${classFilter ? "" : "active"}">Todas</button>
      ${CLASSES.map((c) => `<button data-act="filter" data-id="${c.id}" class="${classFilter === c.id ? "active" : ""}">${c.icone} ${esc(c.nome)}</button>`).join("")}
    </div>
    <section class="card" id="ficha-list">${fichaRows(filteredFichas())}</section>`;
}

function filteredFichas() {
  const q = search.trim().toLowerCase();
  return FICHAS.filter((f) => (!classFilter || f.classe === classFilter) &&
    (!q || `${f.nome} ${f.comercial || ""} ${f.indicacoes || ""}`.toLowerCase().includes(q)));
}

function fichaRows(fichas) {
  if (!fichas.length) return `<p class="muted">Nenhuma ficha encontrada.</p>`;
  return fichas.map((f) => {
    const cards = cardsOfFicha(f.id);
    const st = status(state, cards);
    return `<div class="topic-row">
      <div class="grow">
        <button class="link title" data-act="open" data-id="${f.id}">${esc(f.nome)}</button>
        ${f.tecido ? `<span class="badge ${f.tecido}">${TECIDO[f.tecido]}</span>` : ""}
        <span class="badge ${st}">${STATUS_LABEL[st]}</span>
        ${f.comercial ? `<div class="small muted">${esc(f.comercial)}</div>` : ""}
        ${pct(mastery(state, cards))}
      </div>
    </div>`;
  }).join("");
}

function renderFicha(f) {
  const c = classById(f.classe);
  const sec = (title, items) => (items?.length ? `<h3>${title}</h3>${list(items)}` : "");
  const body = f.topicos
    ? f.topicos.map(([t, items]) => sec(esc(t), items)).join("")
    : `
      <dl class="facts">
        ${f.comercial ? `<dt>Nome comercial</dt><dd>${esc(f.comercial)}</dd>` : ""}
        <dt>Mecanismo</dt><dd>${md(f.mecanismo)}</dd>
        <dt>Principais indicações</dt><dd>${md(f.indicacoes)}</dd>
        <dt>Tecido</dt><dd><span class="badge ${f.tecido}">${TECIDO[f.tecido]}</span> ${esc(f.tecidoNota || "")}</dd>
        <dt>Potencial emetogênico</dt><dd>${EMESE[f.emese]} ${esc(f.emeseNota || "")}</dd>
      </dl>
      ${sec("🧪 Preparo e material", f.preparo)}
      ${sec("💊 Pré-medicação", f.premed)}
      ${sec("💉 Administração", f.administracao)}
      ${sec("⚠️ Toxicidades", f.toxicidades)}
      ${sec("🩺 Cuidados de enfermagem", f.cuidados)}`;
  return `
    <button class="link" data-act="back">← Todas as fichas</button>
    <article class="card lesson">
      <div class="eyebrow">${c.icone} ${esc(c.nome)}</div>
      <h1>${esc(f.nome)}</h1>
      ${f.alerta ? `<p class="traps"><strong>Alerta:</strong> ${md(f.alerta)}</p>` : ""}
      ${body}
      <div class="row"><button class="primary" data-act="study-ficha" data-id="${f.id}">Estudar os ${cardsOfFicha(f.id).length} cartões desta ficha</button></div>
    </article>
    ${AVISO}`;
}

function renderRun() {
  const { queue, index, flipped, title } = run;
  if (index >= queue.length) return renderSummary();
  const card = cardById.get(queue[index]);
  const f = fichaById(card.fichaId);
  return `
    <div class="progress-line"><span>${esc(title)}</span><span>${index + 1} / ${queue.length}</span></div>
    ${pct(Math.round((index / queue.length) * 100))}
    <section class="card flash ${flipped ? "flipped" : ""}" aria-live="polite">
      <div class="eyebrow">${classById(f.classe).icone} ${esc(f.nome)}</div>
      <p class="question">${md(card.q)}</p>
      ${flipped
        ? `<div class="answer">${md(card.a)}</div>
           <p class="small muted">Seja honesta(o) consigo: lembrou o essencial?</p>
           <div class="grade">
             <button class="bad" data-act="grade" data-ok="0">✗ Não lembrei <kbd>1</kbd></button>
             <button class="good" data-act="grade" data-ok="1">✓ Lembrei <kbd>2</kbd></button>
           </div>
           <button class="link" data-act="open-from-run" data-id="${f.id}">Ver a ficha completa</button>`
        : `<button class="primary wide" data-act="flip">Mostrar resposta <kbd>espaço</kbd></button>`}
    </section>
    <button class="link" data-act="quit">Encerrar sessão</button>`;
}

function renderSummary() {
  const ok = run.results.filter((r) => r.ok).length;
  const missed = run.results.filter((r) => !r.ok).map((r) => cardById.get(r.id));
  return `
    <section class="card hero">
      <h1>Sessão concluída 🎉</h1>
      <p><strong>${ok}</strong> de ${run.results.length} lembrados.</p>
      <p>${esc(coachMessage(state))}</p>
    </section>
    ${missed.length ? `<section class="card"><h2>Para fixar (voltam amanhã)</h2>
      ${missed.map((c) => `<details class="check"><summary>${md(c.q)}</summary><p>${md(c.a)}</p></details>`).join("")}</section>` : ""}
    <div class="row">
      <button class="primary" data-act="done">Voltar ao início</button>
      ${missed.length ? `<button data-act="redo-missed">Repetir os que errei</button>` : ""}
    </div>`;
}

function renderTables() {
  const byTecido = (t) => FICHAS.filter((f) => f.tecido === t).map((f) => esc(f.nome)).join(", ");
  const byEmese = (e) => FICHAS.filter((f) => f.emese === e).map((f) => esc(f.nome)).join(", ");
  const table = (caption, head, rows) => `<div class="table-wrap"><table>
    <caption>${caption}</caption>
    <thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  return `
    <h1>Consulta rápida</h1>
    <section class="card">${table("Classificação tecidual (nas fichas)", ["Classe", "Fármacos"],
      Object.keys(TECIDO).map((t) => [`<span class="badge ${t}">${TECIDO[t]}</span>`, byTecido(t)]))}</section>
    <section class="card">${table("Potencial emetogênico (nas fichas)", ["Risco", "Fármacos"],
      Object.keys(EMESE).map((e) => [EMESE[e], byEmese(e)]))}
      <p class="small muted">Combinações mudam o risco: AC é alto; carboplatina AUC ≥ 4 é tratada como alto.</p></section>
    <section class="card">${table("Cuidados especiais de preparo e infusão", ["Cuidado", "Fármacos"], CUIDADOS_ESPECIAIS.map((r) => r.map(esc)))}</section>
    <section class="card">${table("Antídotos, resgates e protetores", ["Fármaco", "Situação", "Conduta"], ANTIDOTOS.map((r) => r.map(esc)))}</section>
    ${AVISO}`;
}

function renderProgress() {
  return `
    <h1>Progresso</h1>
    <div class="stats">
      <div><b>${state.stats.reviewed}</b><span>respostas</span></div>
      <div><b>${state.stats.reviewed ? Math.round((state.stats.remembered / state.stats.reviewed) * 100) : 0}%</b><span>lembrados</span></div>
      <div><b>${state.streak?.best || 0}</b><span>melhor sequência</span></div>
    </div>
    <section class="card"><h2>Domínio por classe</h2>${CLASSES.map((c) => classRow(c)).join("")}</section>
    <section class="card">
      <h2>Ajustes</h2>
      <label>Cartões por sessão
        <select id="session-size">${[10, 15, 20, 30].map((n) => `<option ${n === state.settings.sessionSize ? "selected" : ""}>${n}</option>`).join("")}</select>
      </label>
      <p class="small muted">Um cartão é “dominado” quando você o lembra em 3 revisões seguidas (intervalos de 1, 3 e 7 dias).</p>
      <button class="danger" data-act="reset">Apagar progresso</button>
    </section>`;
}

// ---------- Ações ----------

function startRun(ids, title) {
  if (!ids.length) return toast("Nada para estudar aqui agora.");
  run = { queue: ids, index: 0, flipped: false, results: [], title };
  render();
}

function grade(ok) {
  const id = run.queue[run.index];
  recordAnswer(state, id, ok, today());
  save();
  run.results.push({ id, ok });
  run.index += 1;
  run.flipped = false;
  render();
}

const actions = {
  start: () => startRun(buildSession(state, CARDS, { size: state.settings.sessionSize }), "Sessão do dia"),
  weak: () => startRun(shuffle(weakCards(state, CARDS).map((c) => c.id)), "Pontos fracos"),
  "study-class": (id) => startRun(shuffle(cardsOfClass(id).map((c) => c.id)), classById(id).nome),
  "study-ficha": (id) => startRun(cardsOfFicha(id).map((c) => c.id), fichaById(id).nome),
  flip: () => { run.flipped = true; render(); },
  grade: (_, el) => grade(el.dataset.ok === "1"),
  quit: () => { run = null; render(); },
  done: () => { run = null; view = "hoje"; render(); },
  "redo-missed": () => startRun(run.results.filter((r) => !r.ok).map((r) => r.id), "Repetindo os erros"),
  filter: (id) => { classFilter = id; render(); },
  open: (id) => { selected = id; view = "fichas"; render(); },
  "open-from-run": (id) => { run = null; selected = id; view = "fichas"; render(); },
  back: () => { selected = null; render(); },
  reset: () => {
    if (!confirm("Apagar todo o progresso das fichas?")) return;
    state = initialState();
    save();
    render();
  },
};

document.addEventListener("click", (e) => {
  const nav = e.target.closest("nav button");
  if (nav) {
    run = null;
    selected = null;
    view = nav.dataset.view;
    location.hash = view;
    return render();
  }
  const el = e.target.closest("[data-act]");
  if (el && actions[el.dataset.act]) actions[el.dataset.act](el.dataset.id, el);
});

document.addEventListener("keydown", (e) => {
  if (!run || run.index >= run.queue.length || e.target.matches("input, select, textarea")) return;
  if (!run.flipped && (e.key === " " || e.key === "Enter")) { e.preventDefault(); actions.flip(); }
  else if (run.flipped && e.key === "1") grade(false);
  else if (run.flipped && e.key === "2") grade(true);
});

document.addEventListener("input", (e) => {
  if (e.target.id === "search") {
    search = e.target.value;
    $("#ficha-list").innerHTML = fichaRows(filteredFichas());
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "session-size") {
    state.settings.sessionSize = Number(e.target.value);
    save();
    toast("Tamanho da sessão salvo.");
  }
});

window.addEventListener("hashchange", () => {
  const v = location.hash.slice(1);
  if (["hoje", "fichas", "tabelas", "progresso"].includes(v) && v !== view) { run = null; view = v; render(); }
});

const initial = location.hash.slice(1);
if (["hoje", "fichas", "tabelas", "progresso"].includes(initial)) view = initial;
render();

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
