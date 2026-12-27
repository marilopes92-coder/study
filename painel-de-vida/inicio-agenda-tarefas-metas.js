// Etapa 1: Início, Agenda, Tarefas e Metas.
const TIPOS = {Compromisso: 'azul', Fellow: 'azul', Aula: 'verde', Prova: 'terra', TCC: 'terra', Evento: 'marrom', Viagem: 'verde', Pessoal: 'marrom'};
const PRI = {alta: ['Alta', 'terra', 0], media: ['Média', 'azul', 1], baixa: ['Baixa', 'verde', 2]};
const unicos = a => [...new Set(a.filter(Boolean))].sort((x, y) => x.localeCompare(y, 'pt-BR'));
Object.assign(UI, {ag: 'semana', ref: hoje(), sel: hoje(), tk: 'lista', tref: hoje(), feitas: false, ano: new Date().getFullYear(), mesA: new Date().getMonth(), fer: true});

ESQ.eventos = {nome: 'compromisso', novo: () => ({tipo: 'Compromisso', data: hoje()}),
  resumo: o => `${o.tipo} · ${o.rep === 'semanal' ? 'toda ' + (o.dias || []).map(d => DC[d]).join(', ') : media(o.data)}${o.ini ? ' às ' + o.ini : ''}`,
  campos: [
    {k: 'titulo', r: 'Título', ob: 1}, {k: 'tipo', r: 'Tipo', t: 'select', ops: Object.keys(TIPOS), meio: 1},
    {k: 'rep', r: 'Repetição', t: 'select', ops: [['', 'Não repete'], ['semanal', 'Toda semana (horário fixo)'], ['anual', 'Todo ano']], meio: 1},
    {k: 'data', r: 'Data ou início', t: 'date', ob: 1, meio: 1}, {k: 'dataFim', r: 'Último dia', op: 1, t: 'date', meio: 1, se: o => !o.rep},
    {k: 'ate', r: 'Repetir até', op: 1, t: 'date', meio: 1, se: o => o.rep === 'semanal'},
    {k: 'dias', r: 'Dias da semana', t: 'dias', se: o => o.rep === 'semanal'},
    {k: 'diaTodo', r: 'Dia inteiro', t: 'check'},
    {k: 'ini', r: 'Começa às', t: 'time', ob: 1, meio: 1, se: o => !o.diaTodo}, {k: 'fim', r: 'Termina às', op: 1, t: 'time', meio: 1, se: o => !o.diaTodo},
    {k: 'local', r: 'Local', op: 1}, {k: 'notas', r: 'Anotações', op: 1, t: 'area'},
    {k: 'destaque', r: 'Destacar contagem regressiva no Início', t: 'check', se: o => o.rep !== 'semanal'}, {k: 'feito', r: 'Concluído', t: 'check', se: o => !o.rep}],
  valida: o => !o.rep && o.dataFim && o.dataFim < o.data ? 'O último dia não pode ser antes do início.' : o.rep === 'semanal' && o.ate && o.ate < o.data ? '“Repetir até” não pode ser antes do início.' : '',
  ajusta: o => { if (o.rep === 'semanal' && !o.dias.length) o.dias = [dt(o.data).getDay()]; }};
ESQ.tarefas = {nome: 'tarefa', novo: () => ({prioridade: 'media'}), resumo: o => [o.categoria, o.feito ? 'concluída' : o.prazo ? 'prazo ' + media(o.prazo) : ''].filter(Boolean).join(' · ') || 'em aberto', campos: [
  {k: 'titulo', r: 'Tarefa', ob: 1}, {k: 'categoria', r: 'Categoria', op: 1, meio: 1, sug: () => unicos(['Fellow', 'TCC', 'Estudos', 'Conteúdo', 'Casa', 'Pessoal', ...todos('tarefas').map(t => t.categoria)])},
  {k: 'prioridade', r: 'Prioridade', t: 'select', ops: Object.entries(PRI).map(([a, b]) => [a, b[0]]), meio: 1},
  {k: 'dia', r: 'Fazer no dia', op: 1, t: 'date', meio: 1}, {k: 'prazo', r: 'Prazo final', op: 1, t: 'date', meio: 1}, {k: 'notas', r: 'Anotações', op: 1, t: 'area'}]};
ESQ.metas = {nome: 'meta', novo: () => ({ano: UI.ano, atual: 0, alvo: 100, unidade: '%'}), resumo: o => `${o.ano} · ${o.area || 'Sem área'} · ${pct(o)}%`, campos: [
  {k: 'titulo', r: 'Meta', ob: 1}, {k: 'ano', r: 'Ano', t: 'number', ob: 1, meio: 1}, {k: 'area', r: 'Área', op: 1, meio: 1, sug: () => unicos(['Carreira', 'Estudos', 'Saúde', 'Finanças', 'Negócio', 'Pessoal', ...todos('metas').map(t => t.area)])},
  {k: 'atual', r: 'Já fiz', t: 'number', ob: 1, meio: 1}, {k: 'alvo', r: 'Quero chegar a', t: 'number', ob: 1, meio: 1}, {k: 'unidade', r: 'Unidade', op: 1, meio: 1, sug: () => ['%', 'livros', 'km', 'horas', 'R$']}, {k: 'prazo', r: 'Prazo', op: 1, t: 'date', meio: 1}, {k: 'notas', r: 'Anotações', op: 1, t: 'area'}],
  valida: o => !(o.alvo > 0) ? '“Quero chegar a” precisa ser maior que zero.' : !Number.isInteger(o.ano) || o.ano < 2000 || o.ano > 2100 ? 'Confira o ano.' : ''};
ESQ.aniversarios = {nome: 'aniversário', novo: () => ({mes: UI.mesA + 1}), resumo: o => `${o.dia} de ${MESES[o.mes - 1]}`, campos: [
  {k: 'nome', r: 'Nome', ob: 1}, {k: 'dia', r: 'Dia', t: 'number', ob: 1, meio: 1}, {k: 'mes', r: 'Mês', t: 'select', ops: MESES.map((m, i) => [i + 1, cap(m)]), meio: 1}, {k: 'anoNasc', r: 'Ano de nascimento', op: 1, t: 'number', meio: 1}, {k: 'notas', r: 'Anotações', op: 1, t: 'area'}],
  valida: o => !Number.isInteger(o.dia) || o.dia < 1 || o.dia > new Date(2024, +o.mes, 0).getDate() ? 'Esse dia não existe no mês escolhido.' : '', ajusta: o => { o.mes = +o.mes; }};
ESQ.links = {nome: 'atalho', resumo: o => o.url, campos: [{k: 'titulo', r: 'Nome', ob: 1}, {k: 'url', r: 'Endereço (link)', t: 'url', ob: 1}],
  valida: o => { const u = /^https?:\/\//i.test(o.url) ? o.url : 'https://' + o.url; try { return new URL(u).hostname.includes('.') ? '' : 'Confira o link.'; } catch (e) { return 'Confira o link.'; } },
  ajusta: o => { o.url = (/^https?:\/\//i.test(o.url) ? o.url : 'https://' + o.url).replace(/^http:/i, 'https:'); }};

/* feriados nacionais; municipais e estaduais entram como compromisso anual */
const cacheF = {};
function feriados(a) {
  if (cacheF[a]) return cacheF[a];
  const A = a % 19, b = a / 100 | 0, c = a % 100, d = b >> 2, e = b % 4, g = (8 * b + 13) / 25 | 0, H = (19 * A + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - H - k) % 7, m = (A + 11 * H + 22 * l) / 451 | 0, x = H + l - 7 * m + 114;
  const pas = `${a}-${p2(x / 31 | 0)}-${p2(x % 31 + 1)}`, r = {};
  for (const [q, n] of [['01-01', 'Confraternização Universal'], ['04-21', 'Tiradentes'], ['05-01', 'Dia do Trabalho'], ['09-07', 'Independência do Brasil'], ['10-12', 'Nossa Senhora Aparecida'], ['11-02', 'Finados'], ['11-15', 'Proclamação da República'], ['11-20', 'Consciência Negra'], ['12-25', 'Natal']]) r[`${a}-${q}`] = n;
  for (const [n, t] of [[-48, 'Carnaval (ponto facultativo)'], [-47, 'Carnaval (ponto facultativo)'], [-2, 'Sexta-feira Santa'], [0, 'Páscoa'], [60, 'Corpus Christi (ponto facultativo)']]) { const q = mais(pas, n); r[q] = r[q] ? r[q] + ' e ' + t : t; }
  return cacheF[a] = r;
}
const noAno = (a, m, d) => `${a}-${p2(m)}-${p2(Math.min(d, new Date(a, m, 0).getDate()))}`;
function proxAniv(o) { const a = +hoje().slice(0, 4), x = noAno(a, o.mes, o.dia); return x >= hoje() ? x : noAno(a + 1, o.mes, o.dia); }
function cai(o, d) {
  if (!o.data || d < o.data) return false;
  if (o.rep === 'semanal') return (!o.ate || d <= o.ate) && (o.dias || []).includes(dt(d).getDay()) && !(o.exc || []).includes(d);
  if (o.rep === 'anual') { const [, m, x] = o.data.split('-').map(Number); return d === noAno(+d.slice(0, 4), m, x); }
  return d <= (o.dataFim || o.data);
}
const evs = d => todos('eventos').filter(o => cai(o, d)).map(o => ({c: 'eventos', id: o.id, t: o.titulo, ini: o.diaTodo ? '' : o.ini, fim: o.diaTodo ? '' : o.fim, cor: TIPOS[o.tipo] || 'azul', sub: [o.tipo, o.local].filter(Boolean).join(' · '), feito: o.feito, dia: d, o})).sort((a, b) => (a.ini || '').localeCompare(b.ini || ''));
// tudo que aparece no dia: feriado, aniversário, prazo de tarefa e compromissos. Próximas etapas acrescentam em FONTES.
const FONTES = [
  d => { const f = feriados(+d.slice(0, 4))[d]; return f ? [{t: f, cor: 'terra', sub: 'Feriado ou data nacional', dia: d}] : []; },
  d => todos('aniversarios').filter(a => noAno(+d.slice(0, 4), a.mes, a.dia) === d).map(a => ({c: 'aniversarios', id: a.id, t: 'Aniversário: ' + a.nome, cor: 'marrom', sub: a.anoNasc ? `faz ${+d.slice(0, 4) - a.anoNasc} anos` : 'Aniversário', dia: d})),
  d => todos('tarefas').filter(t => t.prazo === d).map(t => ({c: 'tarefas', id: t.id, t: 'Prazo: ' + t.titulo, cor: 'verde', sub: 'Tarefa', feito: t.feito, dia: d}))];
// datas únicas de outras seções (provas, prazos): funções que devolvem [{c,id,t,ini,fim,cor,sub,feito,dia}]
const DATADOS = [];
const comp = d => [...evs(d), ...DATADOS.flatMap(f => f()).filter(i => i.dia === d)].sort((a, b) => (a.ini || '').localeCompare(b.ini || ''));
const noDia = d => [...FONTES.flatMap(f => f(d)), ...comp(d)].map((i, n) => [i, n]).sort((a, b) => (a[0].ini || '').localeCompare(b[0].ini || '') || a[1] - b[1]).map(x => x[0]);
const attr = i => i.id ? `type="button" data-a="editar" data-c="${i.c}" data-id="${h(i.id)}" data-dia="${i.dia}"` : 'type="button" disabled';
const hora = i => i.ini ? i.ini + (i.fim ? '–' + i.fim : '') : 'dia inteiro';
const chip = i => `<button class="ev c-${i.cor} ${i.feito ? 'feito' : ''}" ${attr(i)}>${i.ini ? `<small>${hora(i)}</small>` : ''}${h(i.t)}</button>`;
const linha = (i, q) => `<button class="lin ${i.feito ? 'feito' : ''}" ${attr(i)}><span class="pino c-${i.cor}"></span><span class="cresce"><span class="nome">${h(i.t)}</span><small>${h(i.sub)}</small></span><span class="quando">${q}</span></button>`;
const min = s => { const [a, b] = s.split(':').map(Number); return a * 60 + b; };
const fimDe = i => !i.fim ? min(i.ini) + 60 : i.fim <= i.ini ? 1440 : min(i.fim);
function faixas(l) { // distribui horários que se sobrepõem
  let grupo = [], ate = -1; const fecha = () => { const n = Math.max(...grupo.map(x => x.fx)) + 1; grupo.forEach(x => x.nf = n); grupo = []; };
  for (const i of l) { const a = min(i.ini); if (grupo.length && a >= ate) { fecha(); ate = -1; } let f = 0; while (grupo.some(x => x.fx === f && fimDe(x) > a)) f++; i.fx = f; grupo.push(i); ate = Math.max(ate, fimDe(i)); }
  if (grupo.length) fecha(); return l;
}
function proximos(n) { // horário fixo aparece uma vez só
  const r = [], visto = new Set(), fixos = DATADOS.flatMap(f => f());
  for (let k = 0; k < 800 && r.length < n; k++) { const d = mais(hoje(), k); for (const i of [...evs(d), ...fixos.filter(x => x.dia === d)].sort((a, b) => (a.ini || '').localeCompare(b.ini || ''))) { if (visto.has(i.id + (i.k || '')) || i.feito || (k === 0 && i.ini && fimDe(i) <= min(agora()))) continue; visto.add(i.id + (i.k || '')); r.push(i); } }
  return r.slice(0, n);
}

/* INÍCIO */
const ordem = (a, b) => (PRI[a.prioridade]?.[2] ?? 1) - (PRI[b.prioridade]?.[2] ?? 1) || (a.prazo || '9').localeCompare(b.prazo || '9');
const atras = t => !t.feito && ((t.prazo && t.prazo < hoje()) || (t.dia && t.dia < hoje()));
function linTar(t) {
  const q = t.feito ? '' : t.prazo ? `prazo ${t.prazo < hoje() ? 'venceu ' + falta(t.prazo) : falta(t.prazo) === 'hoje' ? 'hoje' : media(t.prazo)}` : t.dia ? (t.dia < hoje() ? 'era para ' : '') + media(t.dia) : '';
  return `<div class="lin tar ${t.feito ? 'feito' : ''}">${ck('tarefas', t)}<button class="cresce" style="text-align:left" type="button" data-a="editar" data-c="tarefas" data-id="${h(t.id)}"><span class="nome">${h(t.titulo)}</span><small>${[t.categoria && h(t.categoria), q].filter(Boolean).join(' · ')}</small></button><span class="tag c-${PRI[t.prioridade]?.[1] || 'azul'}">${PRI[t.prioridade]?.[0] || 'Média'}</span></div>`;
}
const EXTRAS_INICIO = []; // cartões das próximas etapas
function verInicio() {
  const H = hoje(), hr = new Date().getHours(), tudo = noDia(H), inteiros = tudo.filter(i => !i.ini), com = faixas(tudo.filter(i => i.ini));
  const de = Math.min(360, ...com.map(i => min(i.ini))), ate = 1440, w = ate - de, nf = Math.max(1, ...com.map(i => i.fx + 1)), ag = min(agora());
  const tar = todos('tarefas').filter(t => (t.dia === H || t.prazo === H || atras(t)) && (!t.feito || t.feitoEm === H)).sort((a, b) => !!a.feito - !!b.feito || ordem(a, b));
  const dest = todos('eventos').filter(o => o.destaque && !o.feito).map(o => { if (o.rep !== 'anual') return {o, d: o.data}; const [a, m, x] = o.data.split('-').map(Number), y = Math.max(a, +H.slice(0, 4)); let d = noAno(y, m, x); if (d < H) d = noAno(y + 1, m, x); return {o, d}; }).filter(x => x.d >= H).sort((a, b) => a.d.localeCompare(b.d))[0];
  const px = proximos(6), anv = todos('aniversarios'), am = anv.filter(a => a.mes === UI.mesA + 1).sort((a, b) => a.dia - b.dia), pa = anv.map(a => [proxAniv(a), a]).sort((a, b) => a[0].localeCompare(b[0]))[0];
  const nada = carregou() && !todos('eventos').length && !todos('tarefas').length && !anv.length;
  const horas = []; for (let x = Math.ceil(de / 60); x <= 24; x += 3) horas.push(x);
  return `<section class="heroi"><div><h2>${hr < 5 ? 'Boa noite' : hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite'}${nomeV ? ', ' + h(nomeV) : ''}</h2><p class="data">${cap(longa(H))} de ${H.slice(0, 4)}</p></div>
  ${dest ? `<button class="conta" type="button" data-a="editar" data-c="eventos" data-id="${h(dest.o.id)}"><b>${dif(H, dest.d)}</b><span>${dif(H, dest.d) === 1 ? 'dia' : 'dias'} para <strong>${h(dest.o.titulo)}</strong></span><span>${media(dest.d)}${dest.o.ini && !dest.o.diaTodo ? ' às ' + h(dest.o.ini) : ''}</span></button>` : ''}
  <div class="regua">${inteiros.length ? `<div class="dia-int">${inteiros.map(i => i.id ? `<button ${attr(i)}>${h(i.t)}</button>` : `<span>${h(i.t)}</span>`).join('')}</div>` : ''}
  <div class="trilho" style="height:${nf * 44 + 10}px">${com.map(i => `<button class="c-${i.cor}" ${attr(i)} style="left:${(min(i.ini) - de) / w * 100}%;width:${Math.max(3, (fimDe(i) - min(i.ini)) / w * 100)}%;top:${7 + i.fx * 44}px" title="${h(i.t)}, ${h(hora(i))}">${h(i.ini)} ${h(i.t)}</button>`).join('') || `<p>${carregou() ? 'Nenhum horário marcado para hoje.' : 'Carregando seu dia…'}</p>`}${com.length ? `<i class="agora" style="left:${(ag - de) / w * 100}%"></i>` : ''}</div>
  <div class="horas" aria-hidden="true">${horas.map(x => `<span>${x}h</span>`).join('')}</div></div></section>
  ${nada ? `<div class="passos"><button class="c-verde" type="button" data-a="novo" data-c="eventos" data-pre='{"rep":"semanal"}'><b>Cadastre um horário fixo</b>Trabalho, aulas ou o que se repete toda semana.</button><button class="c-terra" type="button" data-a="novo" data-c="eventos" data-pre='{"destaque":true}'><b>Marque uma data importante</b>Ela ganha contagem regressiva aqui no Início.</button><button class="c-marrom" type="button" data-a="novo" data-c="tarefas"><b>Anote a primeira tarefa</b>Depois é só arrastar para um dia da semana.</button></div>` : ''}
  <div class="grade"><section class="bloco"><div class="cab"><h2>Tarefas de hoje</h2>${btMais('tarefas', 'Adicionar tarefa para hoje', `data-pre='{"dia":"${H}"}'`)}</div>${tar.map(linTar).join('') + todos('posts').filter(o => o.status !== 'ideia' && (o.data === H || (o.data && o.data < H && o.status !== 'postado'))).map(linPostT).join('') || vazio('Nada para hoje. Toque em + para adicionar.')}</section>
  <section class="bloco"><div class="cab"><h2>Próximos compromissos</h2>${btMais('eventos', 'Adicionar compromisso')}</div>${px.map(i => linha(i, `${falta(i.dia)}<small>${media(i.dia)}${i.ini ? ', ' + i.ini : ''}</small>`)).join('') || vazio('Nenhum compromisso marcado.')}</section>
  <section class="bloco"><div class="cab"><h2>Aniversários</h2>${btMais('aniversarios', 'Adicionar aniversário')}</div>${pa ? `<p style="margin-bottom:8px">Próximo: <b>${h(pa[1].nome)}</b>, ${falta(pa[0])}</p>` : ''}<div class="meses scroll">${MESES.map((m, i) => { const n = anv.filter(a => a.mes === i + 1).length; return `<button type="button" data-a="mesA" data-v="${i}" aria-pressed="${i === UI.mesA}" aria-label="${m}, ${n}">${m.slice(0, 3)}${n ? `<sup>${n}</sup>` : ''}</button>`; }).join('')}</div>${am.map(a => { const d = proxAniv(a); return linha({c: 'aniversarios', id: a.id, t: a.nome, cor: 'marrom', sub: `${a.dia} de ${MESES[a.mes - 1]}${a.anoNasc ? `, faz ${+d.slice(0, 4) - a.anoNasc}` : ''}`, dia: d}, falta(d)); }).join('') || vazio(`Nenhum aniversário em ${MESES[UI.mesA]}.`)}</section>
  ${EXTRAS_INICIO.map(f => f()).join('')}
  <section class="bloco"><div class="cab"><h2>Atalhos</h2>${btMais('links', 'Adicionar atalho')}</div><div class="atalhos">${todos('links').filter(l => l.inicio !== false).sort((a, b) => a.titulo.localeCompare(b.titulo)).map(l => `<span><a href="${/^https:\/\//i.test(l.url) ? h(l.url) : '#inicio'}" target="_blank" rel="noopener">${h(l.titulo)}</a><button type="button" data-a="editar" data-c="links" data-id="${h(l.id)}" aria-label="Editar ${h(l.titulo)}">${IC.lapis}</button></span>`).join('') || vazio('Guarde aqui os links que você abre todo dia.')}</div></section></div>`;
}
ACOES.mesA = b => { UI.mesA = +b.dataset.v; const e = document.querySelector('.meses'), x = e.scrollLeft; desenha(); document.querySelector('.meses').scrollLeft = x; };

/* AGENDA */
const abas = (a, sel, l) => `<div class="abas scroll" role="group">${l.map(([v, n]) => `<button type="button" data-a="${a}" data-v="${v}" aria-pressed="${v === sel}">${n}</button>`).join('')}</div>`;
const nave = (a, t) => `<div class="nave"><button class="ico" type="button" data-a="${a}" data-v="-1" aria-label="Anterior">${IC.esq}</button><strong>${t}</strong><button class="ico" type="button" data-a="${a}" data-v="1" aria-label="Próximo">${IC.dir}</button><button class="hoje" type="button" data-a="${a}" data-v="0">Hoje</button></div>`;
const semT = s => { const f = mais(s, 6); return s.slice(5, 7) === f.slice(5, 7) ? `${+s.slice(8)} a ${+f.slice(8)} de ${MESES[+f.slice(5, 7) - 1]} de ${f.slice(0, 4)}` : `${curta(s)} a ${curta(f)}/${f.slice(0, 4)}`; };
function verAgenda() {
  const v = UI.ag, H = hoje(), s = segunda(UI.ref), sem = [...Array(7)].map((_, i) => mais(s, i)); let c = '', nav = '';
  if (v === 'semana') {
    nav = nave('ref', semT(s));
    const L = sem.map(d => noDia(d)), h0 = Math.min(6, ...L.flat().filter(i => i.ini).map(i => +i.ini.slice(0, 2))), n = 24 - h0;
    c = `<div class="scroll" id="rol-sem"><div class="sem"><div class="h"></div>${sem.map(d => `<div class="dt ${d === H ? 'hj' : ''}">${DC[dt(d).getDay()]}<b>${+d.slice(8)}</b></div>`).join('')}<div class="h"></div>${L.map(l => `<div class="di">${l.filter(i => !i.ini).map(chip).join('')}</div>`).join('')}<div class="h">${[...Array(n)].map((_, i) => `<div>${h0 + i}h</div>`).join('')}</div>${sem.map((d, k) => `<div class="col" style="height:${n * 44}px"><button class="livre" type="button" tabindex="-1" data-a="vago" data-d="${d}" data-h="${h0}" aria-label="Adicionar em ${longa(d)}"></button>${d === H ? `<i class="linha-agora" style="top:${(min(agora()) / 60 - h0) * 44}px"></i>` : ''}${faixas(L[k].filter(i => i.ini)).map(i => `<button class="ev c-${i.cor} ${i.feito ? 'feito' : ''}" ${attr(i)} title="${h(i.t)}, ${h(hora(i))}" style="top:${(min(i.ini) / 60 - h0) * 44}px;height:${Math.max(24, (fimDe(i) - min(i.ini)) / 60 * 44)}px;left:${i.fx / i.nf * 100}%;width:${100 / i.nf}%">${h(i.t)}<small>${h(hora(i))}</small></button>`).join('')}</div>`).join('')}</div></div>`;
  } else if (v === 'colunas') {
    nav = nave('ref', semT(s));
    c = `<div class="scroll" id="rol-sem"><div class="colunas">${sem.map(d => `<section class="dc ${d === H ? 'hj' : ''}"><h3>${cap(DC[dt(d).getDay()])} ${+d.slice(8)}${btMais('eventos', 'Adicionar em ' + longa(d), `data-pre='{"data":"${d}"}'`)}</h3>${noDia(d).map(chip).join('') || '<p class="peq fraco">Livre</p>'}</section>`).join('')}</div></div>`;
  } else if (v === 'lista') {
    nav = '<p class="fraco">Próximos 60 dias</p>';
    c = `<div class="bloco">${[...Array(60)].map((_, k) => { const d = mais(H, k), l = noDia(d); return l.length ? `<h3 class="dia-t">${cap(longa(d))} <span class="fraco peq">${falta(d)}</span></h3>${l.map(i => linha(i, i.ini ? hora(i) : '')).join('')}` : ''; }).join('') || vazio('Nada marcado.')}</div>`;
  } else if (v === 'mes') {
    const [a, m] = UI.ref.split('-').map(Number), p = `${a}-${p2(m)}-01`, i0 = segunda(p), sem6 = Math.ceil((dif(i0, p) + new Date(a, m, 0).getDate()) / 7) * 7;
    nav = nave('refMes', `${cap(MESES[m - 1])} de ${a}`);
    c = `<div class="mes">${[1, 2, 3, 4, 5, 6, 0].map(x => `<span>${DC[x]}</span>`).join('')}${[...Array(sem6)].map((_, k) => { const d = mais(i0, k), l = noDia(d); return `<button type="button" data-a="sel" data-v="${d}" aria-pressed="${d === UI.sel}" class="${d.slice(0, 7) === p.slice(0, 7) ? '' : 'fora'} ${d === H ? 'hj' : ''} ${feriados(+d.slice(0, 4))[d] ? 'fer' : ''}" aria-label="${longa(d)}, ${l.length} itens"><b>${+d.slice(8)}</b>${l.slice(0, 3).map(i => `<span class="ev c-${i.cor}">${h(i.t)}</span>`).join('')}${l.length > 3 ? `<small class="mm">mais ${l.length - 3}</small>` : ''}<span class="pts">${l.slice(0, 4).map(i => `<i class="c-${i.cor}"></i>`).join('')}</span></button>`; }).join('')}</div>
    <section class="bloco" style="margin-top:14px"><div class="cab"><h2>${cap(longa(UI.sel))}</h2>${btMais('eventos', 'Adicionar neste dia', `data-pre='{"data":"${UI.sel}"}'`)}</div><p class="fraco">${cap(falta(UI.sel))}</p>${noDia(UI.sel).map(i => linha(i, i.ini ? hora(i) : '')).join('') || '<p class="vazio">Nada marcado neste dia.</p>'}</section>`;
  } else {
    const a0 = +H.slice(0, 4), L = []; nav = `<label class="marca-op"><input type="checkbox" id="fer" data-a="fer" ${UI.fer ? 'checked' : ''}>Mostrar feriados</label>`;
    for (const o of todos('eventos')) { const f = d => L.push({c: 'eventos', id: o.id, t: o.titulo, cor: TIPOS[o.tipo] || 'azul', sub: [o.tipo, o.local].filter(Boolean).join(' · '), feito: o.feito, dia: d}); if (o.rep === 'anual') { for (let y = a0; y <= a0 + 5; y++) { const d = noAno(y, +o.data.slice(5, 7), +o.data.slice(8)); if (d >= H && d >= o.data) f(d); } } else if (!o.rep && (o.dataFim || o.data) >= H) f(o.data); }
    L.push(...DATADOS.flatMap(f => f()).filter(i => i.dia >= H));
    if (UI.fer) for (let y = a0; y <= a0 + 5; y++) for (const [d, n] of Object.entries(feriados(y))) if (d >= H) L.push({t: n, cor: 'terra', sub: 'Feriado ou data nacional', dia: d});
    L.sort((x, y) => x.dia.localeCompare(y.dia));
    c = unicos(L.map(i => i.dia.slice(0, 4))).map(y => `<h2 class="dia-t">${y}</h2><div class="bloco">${L.filter(i => i.dia.startsWith(y)).map(i => linha(i, `${falta(i.dia)}<small>${media(i.dia)}</small>`)).join('')}</div>`).join('') || vazio('Nenhum evento futuro. Os horários semanais ficam na visão Semana.');
  }
  return `<div class="barra">${abas('ag', v, [['semana', 'Semana'], ['colunas', 'Colunas'], ['lista', 'Lista'], ['mes', 'Mês'], ['anos', 'Próximos anos']])}<button class="bt" type="button" data-a="novo" data-c="eventos">${IC.mais}Compromisso</button></div><div class="barra">${nav}</div>${c}`;
}
function vaiHoje() { const r = $('rol-sem'), x = r?.querySelector('.hj'); if (x) r.scrollLeft = Math.max(0, x.offsetLeft - 60); }
Object.assign(ACOES, {
  ag(b) { UI.ag = b.dataset.v; desenha(); },
  ref(b) { UI.ref = b.dataset.v === '0' ? hoje() : mais(UI.ref, 7 * b.dataset.v); desenha(); if (b.dataset.v === '0') vaiHoje(); },
  refMes(b) { if (b.dataset.v === '0') UI.ref = UI.sel = hoje(); else { const [a, m] = UI.ref.split('-').map(Number); UI.ref = iso(new Date(a, m - 1 + +b.dataset.v, 1)); UI.sel = UI.ref.slice(0, 7) === hoje().slice(0, 7) ? hoje() : UI.ref; } desenha(); },
  sel(b) { UI.sel = b.dataset.v; desenha(); }, fer(b) { UI.fer = b.checked; desenha(); },
  vago(b, e) { const q = Math.min(23, +b.dataset.h + Math.floor((e.clientY - b.getBoundingClientRect().top) / 44)); abre('eventos', null, {data: b.dataset.d, ini: p2(q) + ':00', fim: q < 23 ? p2(q + 1) + ':00' : '23:59'}); },
  soEste() { const f = F, o = um(f.c, f.id), antes = o.exc || []; $('dlg').close(); muda(f.c, f.id, {exc: [...antes, f.dia]}); aviso(`${o.titulo} retirado de ${curta(f.dia)}`, () => muda(f.c, f.id, {exc: antes})); }
});

/* TAREFAS */
// posts do Instagram também aparecem nas tarefas e no quadro (campo do dia: data)
const campoDia = c => c === 'posts' ? 'data' : 'dia', ckPost = o => `<button class="ck" type="button" data-a="postou" data-id="${h(o.id)}" aria-pressed="${o.status === 'postado'}" aria-label="Postado: ${h(o.titulo)}"><i>${IC.ok}</i></button>`;
const cartaoP = (o, dias) => `<article class="ct ${o.status === 'postado' ? 'feito' : ''}" data-t="${h(o.id)}" data-tc="posts">${ckPost(o)}<button class="nome" type="button" data-a="editar" data-c="posts" data-id="${h(o.id)}">${h(o.titulo)}</button><span class="pega" aria-hidden="true">${IC.pega}</span><div class="rod"><span class="tag c-marrom">Post</span>${moverSel(o, 'posts', dias)}</div></article>`;
const moverSel = (o, c, dias) => { const v = o[campoDia(c)]; return `<select id="mv-${h(o.id)}" data-mv="${h(o.id)}" data-mvc="${c}" aria-label="Mover ${h(o.titulo)} para">${[['', 'Sem dia'], ...dias.map(d => [d, `${cap(DC[dt(d).getDay()])} ${curta(d)}`])].map(([a, b]) => `<option value="${a}" ${(dias.includes(v) ? v : '') === a ? 'selected' : ''}>${b}</option>`).join('')}</select>`; };
const linPostT = o => `<div class="lin ${o.status === 'postado' ? 'feito' : ''}">${ckPost(o)}${nome('posts', o, junta([o.formato, Object.fromEntries(SP)[o.status], o.data && (o.data < hoje() && o.status !== 'postado' ? 'era para ' : '') + media(o.data) + (o.ini ? ' às ' + h(o.ini) : '')]))}<span class="tag c-marrom">Post</span></div>`;
const cartao = (t, dias) => `<article class="ct ${t.feito ? 'feito' : ''}" data-t="${h(t.id)}">${ck('tarefas', t)}<button class="nome" type="button" data-a="editar" data-c="tarefas" data-id="${h(t.id)}">${h(t.titulo)}</button><span class="pega" aria-hidden="true">${IC.pega}</span><div class="rod"><span class="tag c-${PRI[t.prioridade]?.[1] || 'azul'}">${PRI[t.prioridade]?.[0] || 'Média'}</span>${atras(t) && t.prazo && t.prazo < hoje() ? '<span class="tag c-terra">Vencida</span>' : ''}<select id="mv-${h(t.id)}" data-mv="${h(t.id)}" aria-label="Mover ${h(t.titulo)} para">${[['', 'Sem dia'], ...dias.map(d => [d, `${cap(DC[dt(d).getDay()])} ${curta(d)}`])].map(([a, b]) => `<option value="${a}" ${(dias.includes(t.dia) ? t.dia : '') === a ? 'selected' : ''}>${b}</option>`).join('')}</select></div></article>`;
function verTarefas() {
  const T = todos('tarefas'), H = hoje(); let c;
  if (UI.tk === 'quadro') {
    const s = segunda(UI.tref), dias = [...Array(7)].map((_, i) => mais(s, i)), lim = s < H ? s : H, P = todos('posts').filter(o => o.status !== 'ideia'), semP = P.filter(o => o.status !== 'postado' && !dias.includes(o.data) && (!o.data || o.data < lim)), sem = T.filter(t => !t.feito && !dias.includes(t.dia) && (!t.dia || t.dia < lim)).sort(ordem);
    c = `<div class="barra">${nave('tref', semT(s))}</div><p class="fraco peq" style="margin:-8px 0 12px">Arraste pelos seis pontinhos, ou escolha o dia na própria tarefa.</p><div class="quadro"><section class="gav" data-drop=""><h3>Sem dia ou de semanas passadas</h3><div class="cards">${sem.map(t => cartao(t, dias)).join('') + semP.map(o => cartaoP(o, dias)).join('') || '<p class="fraco peq">Solte aqui para tirar uma tarefa do dia.</p>'}</div></section>${dias.map(d => `<section class="dc ${d === H ? 'hj' : ''}" data-drop="${d}"><h3>${cap(DC[dt(d).getDay()])} ${curta(d)}${btMais('tarefas', 'Adicionar tarefa em ' + longa(d), `data-pre='{"dia":"${d}"}'`)}</h3><div class="cards">${T.filter(t => t.dia === d).sort((a, b) => !!a.feito - !!b.feito || ordem(a, b)).map(t => cartao(t, dias)).join('')}${P.filter(o => o.data === d).map(o => cartaoP(o, dias)).join('')}</div></section>`).join('')}</div>`;
  } else {
    const ab = T.filter(t => !t.feito).sort(ordem), ft = T.filter(t => t.feito).sort((a, b) => (b.feitoEm || '').localeCompare(a.feitoEm || '')), cats = unicos(ab.map(t => t.categoria)), pp = todos('posts').filter(o => !['ideia', 'postado'].includes(o.status)).sort((a, b) => (a.data || '9').localeCompare(b.data || '9'));
    if (ab.some(t => !t.categoria)) cats.push('');
    c = `<form class="rapida" id="rapida"><input id="rap" data-mantem placeholder="Escreva uma tarefa" aria-label="Nova tarefa rápida" autocomplete="off"><button class="bt" type="submit">Adicionar</button></form>
    <div class="grade">${cats.map(k => { const l = ab.filter(t => (t.categoria || '') === k); return `<section class="bloco"><div class="cab"><h2>${h(k || 'Sem categoria')} <span class="fraco peq">${l.length}</span></h2>${btMais('tarefas', 'Adicionar em ' + h(k || 'sem categoria'), `data-pre="${h(JSON.stringify({categoria: k}))}"`)}</div>${l.map(linTar).join('')}</section>`; }).join('') || (pp.length ? '' : vazio('Nenhuma tarefa em aberto.'))}${pp.length ? `<section class="bloco"><div class="cab"><h2>Posts do Instagram <span class="fraco peq">${pp.length}</span></h2>${btMais('posts', 'Adicionar post')}</div>${pp.map(linPostT).join('')}</section>` : ''}</div>
    ${ft.length ? `<div class="barra" style="margin-top:20px"><button class="bt sec" type="button" data-a="feitas" aria-expanded="${UI.feitas}">${UI.feitas ? 'Esconder' : 'Ver'} concluídas (${ft.length})</button></div>${UI.feitas ? `<section class="bloco">${ft.slice(0, 200).map(linTar).join('')}</section>` : ''}` : ''}`;
  }
  return `<div class="barra">${abas('tk', UI.tk, [['lista', 'Por categoria'], ['quadro', 'Quadro da semana']])}<button class="bt" type="button" data-a="novo" data-c="tarefas">${IC.mais}Tarefa</button></div>${c}`;
}
function moveT(id, d, c = 'tarefas') { const k = campoDia(c), t = um(c, id), antes = t?.[k] || ''; if (!t || antes === d) return; muda(c, id, {[k]: d}); aviso(d ? `Movida para ${longa(d)}` : 'Agora está sem dia', () => muda(c, id, {[k]: antes})); }
Object.assign(ACOES, {tk(b) { UI.tk = b.dataset.v; desenha(); }, tref(b) { UI.tref = b.dataset.v === '0' ? hoje() : mais(UI.tref, 7 * b.dataset.v); desenha(); }, feitas() { UI.feitas = !UI.feitas; desenha(); }});
document.addEventListener('submit', e => { if (e.target.id !== 'rapida') return; e.preventDefault(); const v = $('rap').value.trim(); if (!v) return; $('rap').value = ''; grava('set', 'tarefas', novoId(), {titulo: v, categoria: '', prioridade: 'media', dia: '', prazo: '', notas: '', criado: new Date().toISOString()}, v); });
document.addEventListener('change', e => { const s = e.target; if (s.dataset?.mv) { s.blur(); moveT(s.dataset.mv, s.value, s.dataset.mvc); } else if (s.dataset?.meta) { const v = parseFloat(s.value); s.blur(); if (v >= 0) muda('metas', s.dataset.meta, {atual: v}); else desenha(); } });
{ // arrastar com mouse (cartão todo) ou dedo (pontinhos)
  let A = null, clicou = false;
  const alvo = (x, y) => document.elementFromPoint(x, y)?.closest('[data-drop]');
  const fim = larga => { if (!A) return; const a = A; A = null; cancelAnimationFrame(a.raf); a.f?.remove(); a.el.classList.remove('arr'); document.body.classList.remove('arrastando'); document.querySelector('.sobre')?.classList.remove('sobre'); arrastando = false; if (a.f) { clicou = true; setTimeout(() => clicou = false, 60); const z = larga && alvo(a.x, a.y); if (z) moveT(a.id, z.dataset.drop, a.c); desenha(); } };
  const passo = () => { if (!A?.f) return; const m = 80, y = A.y; if (y < m + 40) scrollBy(0, -10); else if (y > innerHeight - m) scrollBy(0, 10); const z = alvo(A.x, A.y), s = document.querySelector('.sobre'); if (z !== s) { s?.classList.remove('sobre'); z?.classList.add('sobre'); } A.raf = requestAnimationFrame(passo); };
  document.addEventListener('pointerdown', e => { const el = e.target.closest('.ct'); if (!el || e.button || A) return; const p = e.target.closest('.pega'); if (!p && (e.pointerType !== 'mouse' || e.target.closest('select,.ck'))) return; if (p) e.preventDefault(); A = {el, id: el.dataset.t, c: el.dataset.tc, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, p: e.pointerId}; });
  document.addEventListener('pointermove', e => { if (!A || e.pointerId !== A.p) return; A.x = e.clientX; A.y = e.clientY; if (!A.f) { if (Math.hypot(A.x - A.x0, A.y - A.y0) < 6) return; const r = A.el.getBoundingClientRect(); A.dx = A.x0 - r.left; A.dy = A.y0 - r.top; A.f = A.el.cloneNode(true); A.f.classList.add('fant'); A.f.style.width = r.width + 'px'; document.body.append(A.f); A.el.classList.add('arr'); arrastando = true; document.body.classList.add('arrastando'); passo(); } A.f.style.left = A.x - A.dx + 'px'; A.f.style.top = A.y - A.dy + 'px'; });
  document.addEventListener('pointerup', e => { if (A?.p === e.pointerId) fim(true); }); document.addEventListener('pointercancel', () => fim(false)); document.addEventListener('keydown', e => { if (e.key === 'Escape') fim(false); });
  document.addEventListener('click', e => { if (clicou) { e.stopPropagation(); e.preventDefault(); } }, true);
}

/* METAS */
const pct = o => o.feito ? 100 : Math.max(0, Math.min(100, Math.round((o.atual || 0) / (o.alvo || 1) * 100)));
const med = l => l.length ? Math.round(l.reduce((s, o) => s + pct(o), 0) / l.length) : 0;
const nº = n => Number(n || 0).toLocaleString('pt-BR');
function verMetas() {
  const a0 = new Date().getFullYear(), anos = [...new Set([a0, a0 + 1, UI.ano, ...todos('metas').map(m => +m.ano)])].sort((a, b) => a - b), M = todos('metas').filter(m => +m.ano === UI.ano), areas = unicos(M.map(m => m.area)), cor = ['azul', 'verde', 'terra', 'marrom'];
  if (M.some(m => !m.area)) areas.push('');
  return `<div class="barra">${abas('ano', String(UI.ano), anos.map(a => [String(a), a]))}<button class="bt" type="button" data-a="novo" data-c="metas">${IC.mais}Meta</button></div>
  ${M.length ? `<div class="anoG"><b>${med(M)}%</b><span>de ${UI.ano}, na média.<br>${M.filter(m => pct(m) === 100).length} de ${M.length} concluídas</span><div class="prog"><i style="width:${med(M)}%"></i></div></div>` : ''}
  <div class="grade">${areas.map((k, i) => { const l = M.filter(m => (m.area || '') === k).sort((x, y) => (x.prazo || '9').localeCompare(y.prazo || '9')); return `<section class="bloco c-${cor[i % 4]}"><div class="cab"><h2>${h(k || 'Sem área')} <span class="fraco peq">${med(l)}%</span></h2>${btMais('metas', 'Adicionar meta em ' + h(k || 'sem área'), `data-pre="${h(JSON.stringify({area: k, ano: UI.ano}))}"`)}</div>${l.map(m => `<div class="meta ${m.feito ? 'feito' : ''}"><div class="l1">${ck('metas', m)}<button class="nome" type="button" data-a="editar" data-c="metas" data-id="${h(m.id)}">${h(m.titulo)}</button></div><div class="prog" role="progressbar" aria-valuenow="${pct(m)}" aria-valuemin="0" aria-valuemax="100" aria-label="${h(m.titulo)}"><i style="width:${pct(m)}%"></i></div><div class="l2"><input id="mt-${h(m.id)}" data-meta="${h(m.id)}" type="number" min="0" step="any" inputmode="decimal" value="${h(m.atual)}" aria-label="Quanto já fiz de ${h(m.titulo)}"><span>de ${nº(m.alvo)} ${h(m.unidade)}${m.prazo ? `<br><span class="fraco peq">${media(m.prazo)}, ${falta(m.prazo)}</span>` : ''}</span><b>${pct(m)}%</b></div></div>`).join('')}</section>`; }).join('') || vazio(`Nenhuma meta para ${UI.ano}.`)}</div>`;
}
ACOES.ano = b => { UI.ano = +b.dataset.v; desenha(); };

SECOES.push(
  {id: 'inicio', nome: 'Início', ic: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', ver: verInicio, abriu() { const e = document.querySelector('.meses'), b = e?.querySelector('[aria-pressed=true]'); if (b) e.scrollLeft = b.offsetLeft - e.offsetLeft - 40; }},
  {id: 'agenda', nome: 'Agenda', ic: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M8 3v4M16 3v4"/>', ver: verAgenda, abriu: vaiHoje},
  {id: 'tarefas', nome: 'Tarefas', ic: '<path d="M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7"/>', ver: verTarefas},
  {id: 'metas', nome: 'Metas', ic: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>', ver: verMetas});
