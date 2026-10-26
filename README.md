# 🩺 Plantão de Estudos

App de estudo diário para **enfermeiros que estão se preparando para concurso**.
Você cola o conteúdo programático do edital e o app monta a rotina de estudos.

## O que o app faz

| Recurso | Como funciona |
|---|---|
| **Um tema por dia** | O edital é dividido em disciplinas e temas. A cada dia o app traz o próximo tema pendente (dá para trocar ou adiantar). |
| **Aula do dia (Feynman)** | O próprio app ensina o tema: 1) conteúdo bruto (o que a banca cobra), 2) explicação simples, 3) lacunas e pegadinhas, 4) analogia e resumo em 3 frases. Depois, perguntas de "Confira se entendeu". Explicar com as próprias palavras é opcional. |
| **Checklist do edital** | Todos os temas, agrupados por disciplina, com barra de progresso. Marque como feito ao concluir. |
| **Tarefas diárias** | Leitura (pomodoro), Feynman, questões de múltipla escolha, questão discursiva e revisões espaçadas (1, 7 e 30 dias). |
| **Questões** | Banco offline com questões no estilo das bancas (SUS, ética, Lei 7.498, processo de enfermagem, NR-32, segurança do paciente, cálculo de medicação, PCR, LPP, imunização, etc.) + discursivas com checklist de autocorreção. |
| **Lembretes diários** | Notificações no horário escolhido e botão **📅 Adicionar à agenda**, que cria um evento diário com alarme no calendário do celular. |
| **Coach motivacional** | Mensagens que mudam conforme sua sequência de dias, seu progresso, dias sem estudar e a proximidade da prova. |

### Aulas offline

A biblioteca `js/lessons.js` traz 29 aulas prontas, que funcionam sem internet, sobre os temas mais cobrados: SUS (Leis 8.080 e 8.142, princípios, PNAB),
Lei 7.498, Código de Ética, Processo de Enfermagem (Res. COFEN 736/2024), NR-32, controle de infecção, segurança do paciente,
cirurgia segura, cálculo e administração de medicamentos, diabetes, hipertensão, lesão por pressão, PCR, Glasgow, choque e sepse,
imunização, vigilância epidemiológica, pré-natal, saúde da criança, sinais vitais, sondagens, CME, saúde mental e tuberculose.

Em `js/lessons-pesquisa.js` há também 13 aulas e 22 questões de **Pesquisa Clínica** (edital INCA Fellow 214: ética em pesquisa,
fluxo ético-regulatório, tipos de estudos clínicos e TCLE), baseadas na Lei 14.874/2024, Res. CNS 466/2012, ICH E6(R2),
Declaração da UNESCO (2005), Umscheid et al. (2011) e Verweij et al. (2019). O edital está disponível como **edital pronto**
na tela inicial e em Ajustes.

**Banco discursivo (`js/discursivas-pesquisa.js`)**: 30 questões discursivas com resposta-modelo (gabarito) e espelho de
correção (20 pontos cada), incluindo 3 com texto e enunciado em inglês, como na prova do INCA. Na aba Questões há o
**simulado discursivo** (5 questões = 100 pontos: uma por tema do edital + uma em inglês), o banco completo com filtro
por tema e autoavaliação marcando os itens do espelho.

### IA opcional (Claude)

Em **Ajustes**, você pode colar uma chave da API do Claude ([console.anthropic.com](https://console.anthropic.com)). Com ela, o app:

- prepara **automaticamente a aula completa** de qualquer tema do edital que não esteja na biblioteca offline;
- **avalia sua explicação Feynman** (nota, acertos, lacunas e versão simplificada);
- cria **questões inéditas** de múltipla escolha e discursivas para *qualquer* tema do edital;
- **corrige sua resposta discursiva** como uma banca.

A chave fica salva só no seu aparelho e é enviada apenas à API da Anthropic. Sem chave, tudo funciona com o banco offline.
As chamadas usam fallback automático de modelo do lado do servidor (`fallbacks: "default"`) caso uma solicitação seja recusada.

> ⚠️ Conteúdos gerados por IA podem conter erros: confira sempre na lei, resolução ou manual oficial cobrado no edital.

## Como usar

É um PWA (site instalável), sem build e sem servidor próprio:

```bash
npm start          # sobe em http://localhost:8080 (python3 -m http.server)
npm test           # testes das regras de negócio (Node 18+)
```

Para usar no celular, publique a pasta em qualquer hospedagem estática com HTTPS (GitHub Pages, Netlify, Vercel)
e, no navegador do celular, toque em **Adicionar à tela inicial**.

### Sobre os lembretes

- **Notificações do navegador:** disparam no horário escolhido enquanto o app está aberto; no Android, com o app instalado, o navegador também verifica o lembrete em segundo plano.
- **Agenda (.ics):** a forma mais confiável de receber o lembrete todo dia com o app fechado, inclusive no iPhone.

## Estrutura

```
index.html            casca do app e navegação
styles.css            estilos (modo claro/escuro, mobile first)
sw.js                 service worker: offline + lembrete em segundo plano
js/parser.js          transforma o edital em disciplinas/temas
js/planner.js         tema do dia, sequência, revisões, tarefas, coach
js/lessons.js         biblioteca de aulas offline no formato Feynman
js/lessons-pesquisa.js aulas, questões e edital pronto de Pesquisa Clínica (INCA 214)
js/discursivas-pesquisa.js banco de questões discursivas com gabarito e espelho (INCA 214)
js/data.js            banco de questões, frases do coach, etapas Feynman
js/ai.js              integração opcional com a API do Claude
js/notify.js          notificações e arquivo .ics
js/app.js             interface
tests/                testes (node --test)
```

Todos os dados ficam no `localStorage` do aparelho. Use **Ajustes → Backup** para exportar/importar o progresso.

---

# 🇩🇪 Grammatik-Trainer (pasta `alemao/`)

Sistema de aprendizagem de **gramática alemã** para quem já estudou o idioma e quer **consolidar e aprimorar**
o conhecimento prévio. Publicado junto com o app principal, em `<endereço do site>/alemao/`.

| Recurso | Como funciona |
|---|---|
| **Diagnóstico** | 2 questões por tópico dos níveis escolhidos (A1–B2). Mostra o que você já domina e o que precisa reforçar. |
| **29 tópicos explicados em português** | Do gênero dos substantivos ao Konjunktiv I: regras, tabelas, exemplos com áudio (🔊) e **pegadinhas típicas de quem fala português**. |
| **266 exercícios** | Múltipla escolha, lacunas (com teclas ä ö ü ß), montar frases (ordem das palavras) e corrigir frases erradas. Cada resposta traz explicação. |
| **Correção tolerante** | Aceita maiúsculas/pontuação diferentes e “ae/oe/ue/ss” no lugar de “ä/ö/ü/ß” (avisando a grafia certa), mas nunca aceita uma terminação errada (*den* × *dem*). |
| **Repetição espaçada** | Caixas de Leitner: o que você erra volta no dia seguinte; o que acerta volta em 1, 3, 7, 16 e 35 dias. Erros também se repetem no fim do treino. |
| **Treino do dia** | Revisões vencidas + questões novas do tópico em foco, priorizando: tópicos errados no diagnóstico → não testados → acertados. |
| **Progresso** | Domínio por tópico e por nível, caderno de erros (com treino só dos erros), sequência de dias e backup. |
| **Tabelas** | Artigos, pronomes, preposições por caso, terminações de adjetivos, ordem das palavras e 51 verbos fortes com busca. |

Tópicos: **A1** gênero, presente, posição do verbo (V2), negação, acusativo, verbos separáveis, modais, possessivos ·
**A2** dativo, preposições, Wechselpräpositionen, Perfekt, subordinadas, conectores, reflexivos, comparativo, declinação dos adjetivos, als/wenn/wann ·
**B1** Präteritum, relativas, Konjunktiv II, passiva, infinitivo com zu, verbos com preposição, genitivo, Plusquamperfekt ·
**B2** n-Deklination, Konjunktiv I, conectores duplos.

```
alemao/index.html            casca do app
alemao/js/topics-basico.js   tópicos A1–A2 (explicação + exercícios)
alemao/js/topics-avancado.js tópicos B1–B2
alemao/js/grammar.js         índice, tabelas de consulta e verbos fortes
alemao/js/engine.js          correção, repetição espaçada, diagnóstico, plano diário (sem DOM, testado)
alemao/js/app.js             interface
tests/alemao.test.js         testes do motor e da integridade de todo o conteúdo
```

Para rodar localmente: `npm start` e abra http://localhost:8080/alemao/. O progresso fica no `localStorage` do aparelho.

---

# 💉 Fichas de Quimio (pasta `quimio/`)

Fichas e flashcards de **quimioterápicos sob o ângulo de quem administra**: enfermeiros que estão aprendendo a
administrar quimioterapia. Publicado junto com o app principal, em `<endereço do site>/quimio/`.

| Recurso | Como funciona |
|---|---|
| **34 fichas** | 7 fichas de princípios (checagem e dupla conferência, acesso venoso, extravasamento, hipersensibilidade, biossegurança/EPI, NVIQ, toxicidades e orientações) + 27 fármacos. |
| **Ficha de cada fármaco** | Classificação tecidual (vesicante/irritante), potencial emetogênico, preparo e material (diluente, equipo sem PVC, filtro, luz), pré-medicação, administração, toxicidades, cuidados de enfermagem e alerta de segurança. |
| **170 flashcards** | Pergunta → resposta → autoavaliação (“lembrei”/“não lembrei”). Atalhos: espaço, 1 e 2. |
| **Repetição espaçada** | Caixas de Leitner (1, 3, 7, 16 e 35 dias); o que você esquece volta no dia seguinte. Treino de pontos fracos. |
| **Consulta rápida** | Tabelas de vesicantes/irritantes, potencial emetogênico, cuidados especiais de preparo/infusão e antídotos. |

Fármacos: ciclofosfamida, ifosfamida, cisplatina, carboplatina, oxaliplatina, dacarbazina · metotrexato, 5-FU,
capecitabina, citarabina, gencitabina, pemetrexede · doxorrubicina, epirrubicina/daunorrubicina, bleomicina, mitomicina ·
vincristina, vimblastina, vinorelbina · paclitaxel, docetaxel · etoposídeo, irinotecano · rituximabe, trastuzumabe,
bevacizumabe, asparaginase.

> ⚠️ Material de estudo: doses, diluições e tempos de infusão variam. Siga sempre a prescrição, o protocolo institucional e a bula.

```
quimio/js/fichas.js   conteúdo das fichas, cartões e tabelas de consulta
quimio/js/engine.js   repetição espaçada, sessão, domínio (sem DOM, testado)
quimio/js/app.js      interface
tests/quimio.test.js  testes do motor e da integridade do conteúdo
```
