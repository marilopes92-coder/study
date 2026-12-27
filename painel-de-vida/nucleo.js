// Núcleo: datas, banco de dados, formulários, busca e avisos. As seções se registram em SECOES e ESQ.
// REGRA: nunca renomear coleções nem campos já usados; há registros salvos com eles.
const $ = id => document.getElementById(id);
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = {mais: svg('<path d="M12 5v14M5 12h14"/>'), ok: svg('<path d="M5 12.5l4.5 4.5L19 7"/>'), lapis: svg('<path d="M4 20l1-4L16 5l3 3L8 19z"/>'), x: svg('<path d="M6 6l12 12M18 6L6 18"/>'), esq: svg('<path d="M15 5l-7 7 7 7"/>'), dir: svg('<path d="M9 5l7 7-7 7"/>'), pega: svg('<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3.5"/>'), lua: svg('<path d="M20 14.5A8.5 8.5 0 019.5 4 8.5 8.5 0 1020 14.5z"/>'), sol: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>')};

/* datas: sempre texto AAAA-MM-DD no fuso do aparelho */
const p2 = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const dt = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
const hoje = () => iso(new Date());
const agora = () => { const d = new Date(); return `${p2(d.getHours())}:${p2(d.getMinutes())}`; };
const mais = (s, n) => { const d = dt(s); d.setDate(d.getDate() + n); return iso(d); };
const dif = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
const segunda = s => mais(s, -((dt(s).getDay() + 6) % 7));
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const DC = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const curta = s => { const d = dt(s); return `${p2(d.getDate())}/${p2(d.getMonth() + 1)}`; };
const media = s => `${DC[dt(s).getDay()]}, ${curta(s)}${s.slice(0, 4) === hoje().slice(0, 4) ? '' : '/' + s.slice(0, 4)}`;
const longa = s => { const d = dt(s); return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; };
const falta = s => { const n = dif(hoje(), s); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n > 1 ? `faltam ${n} dias` : n === -1 ? 'ontem' : `há ${-n} dias`; };

/* banco: tudo em data/users/<id>/..., área que só a própria conta lê */
const DADOS = {}, ESQ = {}, SECOES = [], ACOES = {}, UI = {sec: 'inicio'};
let db = null, uid = null, nomeV = '', falhas = [], lentos = 0, gravando = 0, filas = {}, prontas = new Set(), semServidor = false, morto = '', versao = 0;
const col = c => db.collection(`data/users/${uid}/l/${c}`);
const todos = c => [...(DADOS[c]?.values() || [])];
const um = (c, id) => DADOS[c]?.get(id);
const pausa = ms => new Promise(r => setTimeout(r, ms));

function estado() {
  const e = $('estado');
  e.className = falhas.length || morto ? 'erro' : '';
  e.textContent = morto ? 'Sem salvar' : falhas.length ? 'Não salvou' : gravando ? 'Salvando…' : prontas.size < Object.keys(ESQ).length ? 'Conectando…' : 'Tudo salvo';
  const a = [];
  if (morto) a.push(`<div><p>${h(morto)}</p></div>`);
  if (falhas.length) a.push(`<div><p><b>${falhas.length === 1 ? 'Um registro não foi salvo' : falhas.length + ' registros não foram salvos'}:</b> ${h(falhas.map(f => f.rot).join(', '))}. ${h(falhas[0].msg)} Não feche esta página antes de tentar de novo.</p><button data-a="repetir">Tentar de novo</button><button data-a="descartar">Descartar</button></div>`);
  else if (lentos) a.push('<div><p>O salvamento está demorando. Confira sua internet e mantenha a página aberta até aparecer “Tudo salvo”.</p></div>');
  if (semServidor && !morto) a.push('<div><p>Não consegui confirmar seus dados com o servidor. O que aparece pode estar desatualizado. Confira sua internet; continuo tentando.</p></div>');
  const t = a.join(''); if ($('avisos').dataset.t !== t) { $('avisos').innerHTML = t; $('avisos').dataset.t = t; }
}
const MOTIVO = {quota_exceeded: 'O espaço do banco de dados acabou.', invalid_argument: 'O registro foi recusado (sua conta pode estar só com permissão de visualização).', revoked: 'A conexão com o banco foi encerrada. Recarregue a página.', unavailable: 'Sem conexão com o servidor.', resource_exhausted: 'Muitas gravações seguidas. Espere um instante.'};
// op: 'set' | 'update' | 'delete' | 'junta' (atualiza, ou cria se ainda não existe; só usar depois de carregou()). Uma gravação por vez em cada registro.
function grava(op, c, id, dados, rot) {
  if (!db || !uid) { morto ||= 'Não consegui conectar ao banco de dados, então nada pode ser salvo agora. Abra o painel com a sua conta Claude conectada.'; estado(); return Promise.resolve(false); }
  const k = c + '/' + id;
  const faz = async () => {
    gravando++; estado();
    let lento = false; const t = setTimeout(() => { lento = true; lentos++; estado(); }, 12000);
    try {
      const vai = () => op === 'delete' ? col(c).doc(id).delete() : op === 'junta' ? col(c).doc(id)[um(c, id) ? 'update' : 'set'](dados) : col(c).doc(id)[op](dados);
      try { await vai(); } catch (e) { if (!['unavailable', 'resource_exhausted'].includes(e?.code)) throw e; await pausa(900 + Math.random() * 900); await vai(); }
      return true;
    } catch (e) { falhas.push({op, c, id, dados, rot: rot || 'registro', msg: MOTIVO[e?.code] || 'O servidor não respondeu.'}); return false; }
    finally { clearTimeout(t); if (lento) lentos--; gravando--; estado(); }
  };
  return filas[k] = (filas[k] || Promise.resolve()).then(faz);
}
const novoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const rotulo = (c, o) => o?.titulo || o?.nome || ESQ[c]?.nome || 'registro';
const muda = (c, id, parte) => grava('update', c, id, parte, rotulo(c, um(c, id)));
function apaga(c, id) {
  const o = um(c, id); if (!o) return;
  const {id: _, ...d} = o;
  grava('delete', c, id, null, rotulo(c, o));
  aviso(`“${rotulo(c, o)}” excluído`, () => grava('set', c, id, d, rotulo(c, o)));
}
let tToast;
function aviso(t, desfaz) {
  const e = $('toast'); e.innerHTML = `<span>${h(t)}</span>${desfaz ? '<button type="button">Desfazer</button>' : ''}`; e.className = 'on';
  if (desfaz) e.querySelector('button').onclick = () => { e.className = ''; desfaz(); };
  clearTimeout(tToast); tToast = setTimeout(() => e.className = '', desfaz ? 9000 : 3500);
}
function assina(c) {
  col(c).onSnapshot(s => {
    DADOS[c] = new Map(s.docs.map(d => [d.id, {...d.data(), id: d.id}]));
    versao++;
    if (!s.metadata.fromCache) { prontas.add(c); if (prontas.size === Object.keys(ESQ).length) { semServidor = false; clearTimeout(tCarga); } }
    estado(); agenda();
  }, e => { morto = 'A conexão com o banco de dados caiu e novos registros não serão salvos. ' + (MOTIVO[e?.code] || '') + ' Recarregue a página.'; estado(); });
}
let tCarga;
async function conecta() {
  const lento = setTimeout(() => { semServidor = true; estado(); }, 12000);
  try {
    const user = await claude.use('user'); const me = await user?.me();
    uid = me?.id || null; nomeV = (me?.name || '').trim().split(/\s+/)[0];
    db = await claude.use('db');
  } catch (e) { db = null; }
  clearTimeout(lento); semServidor = false;
  if (!db || !uid) { morto = 'Não consegui conectar ao banco de dados, então nada pode ser salvo agora. Abra o painel com a sua conta Claude conectada.'; estado(); desenha(); return; }
  tCarga = setTimeout(() => { semServidor = true; estado(); }, 10000);
  Object.keys(ESQ).forEach(assina); estado(); desenha();
}

/* desenho: refaz a seção, preservando o campo em uso */
let pend = false, arrastando = false;
function agenda() { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; desenha(); }); }
const carregou = () => prontas.size === Object.keys(ESQ).length;
function desenha() {
  if (arrastando) return;
  const s = SECOES.find(x => x.id === UI.sec) || SECOES[0], m = $('main');
  $('titulo').textContent = s.nome;
  $('nav').innerHTML = SECOES.map(x => `<a href="#${x.id}" ${x === s ? 'aria-current="page"' : ''}>${svg(x.ic)}${x.nome}</a>`).join('');
  const esc = document.documentElement, escuro = getComputedStyle(esc).colorScheme === 'dark' || (getComputedStyle(esc).colorScheme !== 'light' && matchMedia('(prefers-color-scheme:dark)').matches);
  $('bt-tema').innerHTML = (escuro ? IC.sol + 'Modo claro' : IC.lua + 'Modo escuro'); $('bt-tema').dataset.v = escuro ? 'light' : 'dark';
  const f = document.activeElement, foco = f && m.contains(f) && f.id ? {id: f.id, v: f.value, a: f.selectionStart} : null;
  const mantem = [...m.querySelectorAll('[data-mantem]')].map(e => [e.id, e.value]);
  const rol = [...m.querySelectorAll('.scroll')].map(e => e.scrollLeft), msm = m.dataset.k === s.id + (UI.ag || '');
  m.innerHTML = s.ver(); m.dataset.k = s.id + (UI.ag || '');
  mantem.forEach(([i, v]) => { if ($(i)) $(i).value = v; });
  if (msm) m.querySelectorAll('.scroll').forEach((e, i) => e.scrollLeft = rol[i] || 0); else s.abriu?.();
  if (foco && $(foco.id)) { const e = $(foco.id); if (e.matches('input,textarea')) e.value = foco.v; e.focus({preventScroll: true}); try { e.setSelectionRange(foco.a, foco.a); } catch (_) {} }
}
const ck = (c, o) => `<button class="ck" type="button" data-a="feito" data-c="${c}" data-id="${h(o.id)}" aria-pressed="${!!o.feito}" aria-label="Concluir ${h(rotulo(c, o))}"><i>${IC.ok}</i></button>`;
const vazio = t => `<p class="vazio">${carregou() ? t : morto ? 'Sem acesso aos registros.' : 'Carregando…'}</p>`;
const btMais = (c, rot, extra = '') => `<button class="mais" type="button" data-a="novo" data-c="${c}" ${extra} aria-label="${rot}">${IC.mais}</button>`;

/* formulário genérico a partir de ESQ[c].campos */
let F = null;
function valoresForm() {
  const o = {};
  for (const k of ESQ[F.c].campos) {
    if (k.t === 'dias') o[k.k] = [...document.querySelectorAll('#dlg [name=dias]:checked')].map(e => +e.value);
    else { const e = $('f-' + k.k); o[k.k] = k.t === 'check' ? e.checked : k.t === 'number' ? (e.value === '' ? null : +e.value) : e.value.trim(); }
  }
  return o;
}
function mostraCampos() { const o = valoresForm(); for (const k of ESQ[F.c].campos) if (k.se) $('w-' + k.k).hidden = !k.se(o); }
function abre(c, id, pre, dia) {
  const E = ESQ[c], o = {...E.novo?.(), ...(id ? um(c, id) : {}), ...pre}; F = {c, id, dia};
  const campo = k => {
    const v = o[k.k], i = 'f-' + k.k, rot = `<span>${k.r}${k.op ? ' <em>(opcional)</em>' : ''}</span>`;
    let x;
    if (k.t === 'check') return `<label class="marca-op lg" id="w-${k.k}"><input type="checkbox" id="${i}" ${v ? 'checked' : ''}>${k.r}</label>`;
    if (k.t === 'dias') return `<fieldset class="cp lg" id="w-${k.k}"><legend>${k.r}</legend><div class="ds">${[1, 2, 3, 4, 5, 6, 0].map(n => `<label><input type="checkbox" name="dias" id="f-dia-${n}" value="${n}" ${(v || []).includes(n) ? 'checked' : ''}><span>${DC[n]}</span></label>`).join('')}</div></fieldset>`;
    if (k.t === 'select') x = `<select id="${i}">${k.ops.map(p => { const [a, b] = Array.isArray(p) ? p : [p, p]; return `<option value="${h(a)}" ${String(v ?? '') === String(a) ? 'selected' : ''}>${h(b)}</option>`; }).join('')}</select>`;
    else if (k.t === 'area') x = `<textarea id="${i}">${h(v)}</textarea>`;
    else x = `<input id="${i}" type="${k.t || 'text'}" value="${h(v)}" autocomplete="off" ${k.t === 'number' ? 'step="any" inputmode="decimal"' : ''} ${k.sug ? `list="s-${k.k}"` : ''}>${k.sug ? `<datalist id="s-${k.k}">${k.sug().map(s => `<option value="${h(s)}">`).join('')}</datalist>` : ''}`;
    return `<label class="cp ${k.meio ? '' : 'lg'}" id="w-${k.k}">${rot}${x}</label>`;
  };
  $('dlg').innerHTML = `<form novalidate><div class="dlg-topo"><h2 id="dlg-t">${id ? 'Editar' : 'Adicionar'} ${E.nome}</h2><button class="ico" type="button" data-a="fecha" aria-label="Fechar">${IC.x}</button></div><div class="dois">${E.campos.map(campo).join('')}</div><p class="erro-f" id="f-erro" role="alert" hidden></p><div class="acoes">${id ? '<button class="bt perigo" type="button" data-a="excluir">Excluir</button>' : ''}${id && dia && o.rep === 'semanal' ? `<button class="bt perigo" type="button" data-a="soEste">Tirar só ${curta(dia)}</button>` : ''}<button class="bt" type="submit">Salvar</button></div></form>`;
  mostraCampos(); if (!$('dlg').open) $('dlg').showModal(); if (!id) $('f-' + E.campos[0].k).focus();
}
function envia(ev) {
  ev.preventDefault(); if (!F) return;
  const E = ESQ[F.c], o = valoresForm();
  const falta1 = E.campos.find(k => k.ob && !(k.se && !k.se(o)) && (o[k.k] === '' || o[k.k] == null));
  const erro = falta1 ? `Preencha “${falta1.r}”.` : E.valida?.(o);
  if (erro) { $('f-erro').textContent = erro; $('f-erro').hidden = false; if (falta1) $('f-' + falta1.k).focus(); return; }
  E.campos.forEach(k => { if (k.se && !k.se(o)) o[k.k] = k.t === 'check' ? false : k.t === 'dias' ? [] : k.t === 'number' ? null : ''; });
  E.ajusta?.(o, F.id ? um(F.c, F.id) : null);
  if (F.id) grava('update', F.c, F.id, o, rotulo(F.c, o));
  else { const n = novoId(); grava('set', F.c, n, {...o, criado: new Date().toISOString()}, rotulo(F.c, o)); if (F.inbox) muda('inbox', F.inbox, {status: 'enviado', c: F.c, alvo: n}); }
  $('dlg').close();
}

/* busca geral */
function busca() {
  const q = norm($('q').value.trim());
  if (!q) { $('achados').innerHTML = '<p class="vazio">Digite uma palavra: busco em todas as seções, inclusive nas anotações.</p>'; return; }
  const r = [];
  for (const c of Object.keys(ESQ)) for (const o of todos(c)) if (norm(ESQ[c].campos.map(k => o[k.k]).filter(v => typeof v === 'string').join(' ')).includes(q)) r.push([c, o]);
  $('achados').innerHTML = r.length ? r.slice(0, 60).map(([c, o]) => `<button class="lin" type="button" data-a="editar" data-c="${c}" data-id="${h(o.id)}"><span class="cresce"><b>${h(rotulo(c, o))}</b><small>${h(cap(ESQ[c].nome))}${ESQ[c].resumo ? ' · ' + h(ESQ[c].resumo(o)) : ''}</small></span></button>`).join('') + (r.length > 60 ? `<p class="vazio">Mostrando 60 de ${r.length}. Escreva mais para filtrar.</p>` : '') : '<p class="vazio">Nada encontrado com essa palavra.</p>';
}

Object.assign(ACOES, {
  abreMenu() { document.body.classList.add('menu-on'); $('nav').querySelector('[aria-current]')?.focus(); },
  fechaMenu() { document.body.classList.remove('menu-on'); },
  tema(b) { document.documentElement.dataset.tema = b.dataset.v; try { localStorage.setItem('painel-tema', b.dataset.v); } catch (e) {} desenha(); },
  busca() { $('dlg-busca').showModal(); $('q').value = ''; busca(); $('q').focus(); },
  fechaBusca() { $('dlg-busca').close(); },
  novo(b) { abre(b.dataset.c, null, b.dataset.pre ? JSON.parse(b.dataset.pre) : {}); },
  editar(b) { $('dlg-busca').close(); if (um(b.dataset.c, b.dataset.id)) abre(b.dataset.c, b.dataset.id, {}, b.dataset.dia); },
  fecha() { $('dlg').close(); },
  excluir() { const f = F; $('dlg').close(); apaga(f.c, f.id); },
  feito(b) { const o = um(b.dataset.c, b.dataset.id); if (o) muda(b.dataset.c, o.id, {feito: !o.feito, feitoEm: o.feito ? '' : hoje()}); },
  repetir() { const f = falhas; falhas = []; estado(); f.forEach(x => grava(x.op, x.c, x.id, x.dados, x.rot)); },
  descartar() { falhas = []; estado(); }
});
function rota() { const s = location.hash.slice(1); UI.sec = SECOES.some(x => x.id === s) ? s : 'inicio'; ACOES.fechaMenu(); desenha(); scrollTo(0, 0); }
function iniciar() {
  document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) ACOES[b.dataset.a]?.(b, e); else if (e.target.closest('#nav a')) ACOES.fechaMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') ACOES.fechaMenu(); });
  $('dlg').addEventListener('submit', envia); $('dlg').addEventListener('input', mostraCampos); $('dlg').addEventListener('close', () => F = null);
  $('q').addEventListener('input', busca);
  document.addEventListener('change', e => {
    const s = e.target, {campo, c, id} = s.dataset || {}; if (!campo) return;
    let v = s.value; if (s.type === 'number') { v = parseFloat(v); if (!(v >= 0)) { s.blur(); return desenha(); } }
    s.blur(); const parte = {[campo]: v}; ESQ[c].aoMudar?.(parte, um(c, id)); muda(c, id, parte);
  });
  addEventListener('hashchange', rota);
  let dia = hoje(); setInterval(() => { if (document.hidden || $('dlg').open) return; if (UI.sec === 'inicio' || dia !== hoje()) { dia = hoje(); desenha(); } }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) agenda(); });
  const volta = d => {
    if (d?.UI) Object.assign(UI, d.UI);
    rota(); estado(); conecta();
    if (d?.F) { const t = setInterval(() => { if (d.F.id && !um(d.F.c, d.F.id)) return; clearInterval(t); abre(d.F.c, d.F.id, d.F.v, d.F.dia); if (d.F.inbox) F.inbox = d.F.inbox; }, 200); setTimeout(() => clearInterval(t), 15000); }
  };
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({UI, F: F ? {...F, v: valoresForm()} : null}));
  hot?.ready ? hot.ready(volta) : volta(hot?.data);
}
