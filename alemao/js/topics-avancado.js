// Tópicos de gramática B1–B2 (mesmo formato de topics-basico.js).

export const TOPICS_AVANCADO = [
  {
    id: "praeteritum",
    level: "B1",
    title: "Präteritum (passado narrativo)",
    lesson: {
      intro: "O Präteritum é o passado da escrita (narrativas, notícias). Na fala aparece sobretudo com sein, haben, modais e alguns verbos frequentes.",
      rules: [
        "Na fala: **war, hatte, konnte, musste, wollte, durfte, sollte, wusste, es gab** são preferidos ao Perfekt.",
        "Regulares: radical + **-te** + terminação: ich mach**te**, du mach**test**, er mach**te**, wir mach**ten**, ihr mach**tet**, sie mach**ten**. Radical em -t/-d: arbeit**ete**.",
        "Fortes: radical próprio, **sem terminação em ich e er**: ich ging, du ging**st**, er ging, wir ging**en**.",
        "**sein → war**, **haben → hatte**, **werden → wurde**.",
        "Modais perdem o umlaut: könn → **konnte**, müss → **musste**, dürf → **durfte**, mög → **mochte**.",
        "Mistos (radical muda + -te): brachte, dachte, wusste, kannte, nannte, rannte.",
      ],
      tables: [
        {
          caption: "Conjugação",
          head: ["", "machen", "gehen", "sein", "haben", "können"],
          rows: [
            ["ich", "machte", "ging", "war", "hatte", "konnte"],
            ["du", "machtest", "gingst", "warst", "hattest", "konntest"],
            ["er/sie/es", "machte", "ging", "war", "hatte", "konnte"],
            ["wir", "machten", "gingen", "waren", "hatten", "konnten"],
            ["ihr", "machtet", "gingt", "wart", "hattet", "konntet"],
            ["sie/Sie", "machten", "gingen", "waren", "hatten", "konnten"],
          ],
        },
      ],
      examples: [
        ["Gestern war ich krank und hatte Fieber.", "Ontem eu estava doente e tinha febre."],
        ["Als Kind konnte ich nicht schwimmen.", "Quando criança eu não sabia nadar."],
        ["Früher gab es hier ein Kino.", "Antigamente havia um cinema aqui."],
      ],
      traps: [
        "Na 1ª e 3ª pessoa do singular dos fortes não há terminação: *ich ginge* não é Präteritum (é Konjunktiv II!) → **ich ging**.",
        "Consulte a tabela de verbos fortes (aba Tabelas): os radicais precisam ser memorizados.",
      ],
    },
    exercises: [
      { type: "gap", q: "Gestern ___ ich krank. (sein)", answer: ["war"], explain: "sein → war." },
      { type: "gap", q: "Wir ___ keine Zeit. (haben)", answer: ["hatten"], explain: "haben → hatte; wir hatten." },
      { type: "gap", q: "Als Kind ___ ich nicht schwimmen. (können)", answer: ["konnte"], explain: "Modal sem umlaut: konnte." },
      { type: "gap", q: "Er ___ ins Zimmer. (kommen)", answer: ["kam"], explain: "kommen – kam – gekommen." },
      { type: "gap", q: "Sie ___ einen langen Brief. (schreiben)", answer: ["schrieb"], explain: "schreiben – schrieb – geschrieben." },
      { type: "gap", q: "Ich ___ das nicht. (wissen)", answer: ["wusste"], explain: "wissen é misto: wusste." },
      { type: "gap", q: "Früher ___ es hier ein Kino. (geben)", answer: ["gab"], explain: "es gibt → es gab." },
      { type: "mc", q: "Du ___ gestern sehr lange.", pt: "arbeiten", options: ["arbeitetest", "arbeitest", "arbeitet"], answer: 0, explain: "Radical em -t: arbeit + e + te + st → arbeitetest." },
      { type: "gap", q: "Wir ___ um 8 Uhr ab. (abfahren)", answer: ["fuhren"], explain: "fahren – fuhr; o prefixo separável fica no fim: wir fuhren ... ab." },
      { type: "gap", q: "Er ___ oft an sie. (denken)", answer: ["dachte"], explain: "denken é misto: dachte." },
    ],
  },

  {
    id: "relativas",
    level: "B1",
    title: "Orações relativas",
    lesson: {
      intro: "O pronome relativo concorda em gênero e número com o substantivo, mas o CASO vem da função dentro da oração relativa.",
      rules: [
        "Os pronomes relativos são iguais ao artigo definido, exceto: **dativo plural denen** e **genitivo dessen/deren**.",
        "**Gênero e número** vêm do substantivo de referência; o **caso** vem da função na relativa: der Mann, **den** ich kenne (kennen + Akk).",
        "O verbo vai para o **final** e a relativa fica entre vírgulas.",
        "Com preposição, ela vem **antes** do pronome: die Frau, **mit der** ich spreche.",
        "**was** depois de alles, nichts, etwas, vieles, das e superlativos neutros: Das ist alles, **was** ich weiß.",
        "**wo** para lugares (opcional): die Stadt, **wo** / **in der** ich wohne.",
      ],
      tables: [
        {
          caption: "Pronomes relativos",
          head: ["", "Masc.", "Fem.", "Neutro", "Plural"],
          rows: [
            ["Nom.", "der", "die", "das", "die"],
            ["Akk.", "den", "die", "das", "die"],
            ["Dat.", "dem", "der", "dem", "**denen**"],
            ["Gen.", "**dessen**", "**deren**", "**dessen**", "**deren**"],
          ],
        },
      ],
      examples: [
        ["Das ist der Mann, der mir geholfen hat.", "Este é o homem que me ajudou."],
        ["Die Kinder, mit denen ich spiele, sind nett.", "As crianças com quem eu brinco são legais."],
        ["Der Kollege, dessen Frau Ärztin ist, kommt aus Graz.", "O colega cuja esposa é médica vem de Graz."],
      ],
      traps: [
        "O caso não é o do substantivo na principal: *Ich kenne den Mann, **der** hier wohnt* (der = sujeito de wohnt).",
        "Preposição nunca vai para o fim da frase como em inglês: **mit der** ich spreche.",
      ],
    },
    exercises: [
      { type: "gap", q: "Das ist der Mann, ___ mir geholfen hat.", answer: ["der"], explain: "O homem é sujeito de 'hat geholfen' → nominativo: der." },
      { type: "gap", q: "Das ist der Mann, ___ ich gestern gesehen habe.", answer: ["den"], explain: "Objeto direto de 'sehen' → acusativo masculino: den." },
      { type: "gap", q: "Das ist die Frau, ___ ich das Buch gegeben habe.", answer: ["der"], explain: "geben: quem recebe vai no dativo → feminino: der." },
      { type: "gap", q: "Die Kinder, mit ___ ich spiele, sind nett.", answer: ["denen"], explain: "mit + dativo plural → denen." },
      { type: "gap", q: "Das Auto, ___ ich gekauft habe, ist rot.", answer: ["das"], explain: "Objeto direto, neutro → das." },
      { type: "gap", q: "Der Kollege, ___ Frau Ärztin ist, kommt aus Graz.", answer: ["dessen"], explain: "Posse, referente masculino → dessen (cujo/cuja)." },
      { type: "mc", q: "Das ist alles, ___ ich weiß.", options: ["das", "was", "welches"], answer: 1, explain: "Depois de alles → was." },
      { type: "mc", q: "Die Stadt, in ___ ich wohne, ist schön.", options: ["die", "der", "den"], answer: 1, explain: "wohnen in (Wo?) + dativo feminino → der." },
      { type: "fix", q: "Das ist das Buch, das ich habe gelesen.", answer: ["Das ist das Buch, das ich gelesen habe."], explain: "Na relativa o verbo conjugado (habe) é o último." },
      { type: "gap", q: "Die Frau, ___ Sohn in meiner Klasse ist, heißt Anna.", answer: ["deren"], explain: "Posse, referente feminino → deren." },
    ],
  },

  {
    id: "konjunktiv2",
    level: "B1",
    title: "Konjunktiv II (hipóteses e cortesia)",
    lesson: {
      intro: "O Konjunktiv II expressa o irreal: hipóteses, desejos, conselhos e pedidos educados.",
      rules: [
        "Forma geral: **würde + infinitivo**: Ich **würde** gern **reisen**.",
        "Formas próprias muito usadas: **wäre** (sein), **hätte** (haben), **könnte, müsste, dürfte, sollte, wollte**, **wüsste**, **käme**, **ginge**, **gäbe**.",
        "Irreal no presente: Wenn ich Zeit **hätte**, **würde** ich kommen.",
        "Irreal no passado: **hätte/wäre + Partizip II**: Wenn ich das gewusst **hätte**, **wäre** ich gekommen.",
        "Desejo: Wenn ich doch reich **wäre**! / Ich wünschte, ich **hätte** mehr Zeit.",
        "Conselho: An deiner Stelle **würde** ich ... / Du **solltest** ...",
        "Pedido educado: **Könnten** Sie mir helfen? Ich **hätte** gern einen Kaffee.",
      ],
      tables: [
        {
          caption: "Formas mais usadas",
          head: ["", "sein", "haben", "werden", "können", "müssen"],
          rows: [
            ["ich", "wäre", "hätte", "würde", "könnte", "müsste"],
            ["du", "wärst", "hättest", "würdest", "könntest", "müsstest"],
            ["er/sie/es", "wäre", "hätte", "würde", "könnte", "müsste"],
            ["wir", "wären", "hätten", "würden", "könnten", "müssten"],
            ["ihr", "wärt", "hättet", "würdet", "könntet", "müsstet"],
            ["sie/Sie", "wären", "hätten", "würden", "könnten", "müssten"],
          ],
        },
      ],
      examples: [
        ["Wenn ich reich wäre, würde ich eine Weltreise machen.", "Se eu fosse rico(a), faria uma volta ao mundo."],
        ["Könnten Sie mir bitte helfen?", "O senhor/a senhora poderia me ajudar?"],
        ["Wenn ich das gewusst hätte, wäre ich gekommen.", "Se eu soubesse disso, teria vindo."],
      ],
      traps: [
        "Não confunda **würde** (Konj. II) com **wurde** (Präteritum de werden) nem com **werde** (presente).",
        "Na hipótese, use Konjunktiv nas duas partes: *Wenn ich Zeit habe, würde ich...* → Wenn ich Zeit **hätte**, würde ich...",
      ],
    },
    exercises: [
      { type: "gap", q: "Wenn ich reich ___, würde ich eine Weltreise machen. (sein)", answer: ["wäre"], explain: "Irreal: sein → wäre." },
      { type: "gap", q: "Wenn ich mehr Zeit ___, würde ich Gitarre lernen. (haben)", answer: ["hätte"], explain: "Irreal: haben → hätte." },
      { type: "gap", q: "___ Sie mir bitte helfen? (können)", pt: "Pedido educado.", answer: ["Könnten"], explain: "Cortesia: könnten." },
      { type: "mc", q: "An deiner Stelle ___ ich zum Arzt gehen.", options: ["werde", "würde", "wurde"], answer: 1, explain: "Conselho/hipótese: würde + infinitivo." },
      { type: "gap", q: "Wenn ich das gewusst ___, wäre ich gekommen.", answer: ["hätte"], explain: "Irreal no passado: hätte + Partizip II (wissen usa haben)." },
      { type: "mc", q: "Wenn er pünktlich gewesen wäre, ___ er den Zug nicht verpasst.", options: ["hätte", "wäre", "würde"], answer: 0, explain: "verpassen forma o passado com haben → hätte ... verpasst." },
      { type: "gap", q: "Du ___ mehr schlafen. (sollen)", pt: "Conselho.", answer: ["solltest"], explain: "Conselho: du solltest." },
      { type: "fix", q: "Wenn ich Zeit habe, würde ich kommen.", pt: "Hipótese irreal (eu não tenho tempo).", answer: ["Wenn ich Zeit hätte, würde ich kommen.", "Wenn ich Zeit hätte, käme ich."], explain: "Na hipótese irreal, a oração com wenn também vai para o Konjunktiv II: hätte." },
      { type: "mc", q: "Ich ___ gern einen Tee.", pt: "Pedido educado num café.", options: ["habe", "hätte", "hatte"], answer: 1, explain: "Pedido educado: Ich hätte gern..." },
    ],
  },

  {
    id: "passiva",
    level: "B1",
    title: "Voz passiva (Passiv)",
    lesson: {
      intro: "A passiva põe o foco na ação, não em quem a faz. Forma-se com werden + Partizip II.",
      rules: [
        "**Vorgangspassiv**: werden conjugado + **Partizip II** no final: Das Haus **wird** gebaut.",
        "O objeto direto da ativa vira **sujeito** (nominativo): Man repariert **den** Wagen → **Der** Wagen wird repariert.",
        "Agente: **von + dativo** (pessoa/autor) ou **durch + acusativo** (meio/causa).",
        "Tempos: Präsens **wird gebaut**; Präteritum **wurde gebaut**; Perfekt **ist gebaut worden** (no Perfekt usa-se **worden**, não *geworden*).",
        "Com modal: Partizip II + **werden** no final: Das **muss** bis Freitag **gemacht werden**.",
        "Passiva impessoal (sem sujeito): Hier **wird** nicht geraucht.",
        "**Zustandspassiv** (estado resultante): sein + Partizip II: Die Tür **ist** geöffnet.",
      ],
      tables: [
        {
          caption: "Passiva nos tempos verbais",
          head: ["Tempo", "Exemplo"],
          rows: [
            ["Präsens", "Der Brief wird geschrieben."],
            ["Präteritum", "Der Brief wurde geschrieben."],
            ["Perfekt", "Der Brief ist geschrieben worden."],
            ["Com modal", "Der Brief muss geschrieben werden."],
            ["Zustandspassiv", "Der Brief ist geschrieben."],
          ],
        },
      ],
      examples: [
        ["In Österreich wird Deutsch gesprochen.", "Na Áustria fala-se alemão."],
        ["Amerika wurde 1492 von Kolumbus entdeckt.", "A América foi descoberta em 1492 por Colombo."],
        ["Das Formular muss ausgefüllt werden.", "O formulário precisa ser preenchido."],
      ],
      traps: [
        "A passiva alemã usa **werden**, não *sein*: \"a casa é construída\" = Das Haus **wird** gebaut.",
        "Perfekt da passiva: **worden** (sem ge-): Das Auto ist repariert **worden**.",
      ],
    },
    exercises: [
      { type: "gap", q: "Das Haus ___ gerade renoviert. (werden)", answer: ["wird"], explain: "Passiva no presente: wird + Partizip II." },
      { type: "gap", q: "Die Briefe ___ gestern verschickt.", pt: "werden no Präteritum", answer: ["wurden"], explain: "Passiva no Präteritum, plural: wurden." },
      { type: "gap", q: "Das Auto ist repariert ___.", answer: ["worden"], explain: "Perfekt da passiva: ist + Partizip II + worden." },
      { type: "mc", q: "Das Formular muss bis Freitag ___", options: ["ausgefüllt werden.", "ausfüllen werden.", "ausgefüllt worden."], answer: 0, explain: "Passiva com modal: Partizip II + werden." },
      { type: "gap", q: "Amerika wurde 1492 ___ Kolumbus entdeckt.", answer: ["von"], explain: "Agente pessoa: von + dativo." },
      { type: "fix", q: "Der Brief wird von meinem Bruder geschreibt.", answer: ["Der Brief wird von meinem Bruder geschrieben."], explain: "schreiben é forte: Partizip II geschrieben." },
      { type: "order", answer: "Hier wird nicht geraucht.", explain: "Passiva impessoal: 'hier' na posição 1, wird na posição 2." },
      { type: "mc", q: "Man öffnet die Tür um 8 Uhr. → Die Tür ___ um 8 Uhr geöffnet.", options: ["ist", "wird", "hat"], answer: 1, explain: "Ação (processo) → Vorgangspassiv com werden." },
      { type: "gap", q: "In Österreich ___ Deutsch gesprochen.", answer: ["wird"], explain: "Passiva no presente: wird gesprochen." },
    ],
  },

  {
    id: "zu-infinitivo",
    level: "B1",
    title: "Infinitivo com zu, um ... zu, damit",
    lesson: {
      intro: "Depois de muitos verbos e expressões, o segundo verbo vai para o final com zu.",
      rules: [
        "Verbos/expressões + **zu + infinitivo** no final: versuchen, vergessen, anfangen, aufhören, vorhaben, Lust haben, Zeit haben, es ist wichtig/schwer...: Ich versuche, pünktlich **zu sein**.",
        "Verbos separáveis: o zu entra no meio: an**zu**rufen, auf**zu**stehen.",
        "**Sem zu**: depois de modais, werden, lassen, verbos de percepção (sehen, hören) e gehen/bleiben + infinitivo.",
        "**um ... zu** = para (finalidade), quando o sujeito é o mesmo: Ich lerne, **um** in Wien **zu** studieren.",
        "**damit** = para que; obrigatório quando os sujeitos são diferentes: Ich erkläre es, **damit du** es verstehst.",
        "**ohne ... zu** (sem), **(an)statt ... zu** (em vez de): Er ging, **ohne** etwas **zu** sagen.",
      ],
      tables: [],
      examples: [
        ["Ich habe keine Lust, heute zu kochen.", "Não estou a fim de cozinhar hoje."],
        ["Vergiss nicht, mich anzurufen!", "Não esqueça de me ligar!"],
        ["Ich spare Geld, um ein Auto zu kaufen.", "Economizo dinheiro para comprar um carro."],
      ],
      traps: [
        "Depois de modal não há zu: *Ich kann gut zu schwimmen* → **Ich kann gut schwimmen**.",
        "\"Para\" de finalidade não é *für*: *für zu studieren* → **um** zu studieren.",
      ],
    },
    exercises: [
      { type: "gap", q: "Ich habe keine Lust, heute ___ kochen.", answer: ["zu"], explain: "Lust haben + zu + infinitivo." },
      { type: "mc", q: "Vergiss nicht, mich ___!", options: ["anzurufen", "zu anrufen", "anrufen"], answer: 0, explain: "Separável: an + zu + rufen → anzurufen." },
      { type: "mc", q: "Ich lerne Deutsch, ___ in Wien zu studieren.", options: ["damit", "um", "für"], answer: 1, explain: "Finalidade com o mesmo sujeito: um ... zu." },
      { type: "mc", q: "Ich erkläre es dir, ___ du es verstehst.", options: ["um", "damit", "zu"], answer: 1, explain: "Sujeitos diferentes (ich/du) → damit." },
      { type: "fix", q: "Ich kann gut zu schwimmen.", answer: ["Ich kann gut schwimmen."], explain: "Depois de modal, infinitivo sem zu." },
      { type: "order", answer: "Es ist wichtig, jeden Tag zu üben.", explain: "zu + infinitivo no final da oração infinitiva." },
      { type: "gap", q: "Er ging, ohne ein Wort ___ sagen.", answer: ["zu"], explain: "ohne ... zu + infinitivo." },
      { type: "mc", q: "Ich habe vergessen, ___", options: ["das Fenster zuzumachen.", "das Fenster zu zumachen.", "zuzumachen das Fenster."], answer: 0, explain: "zumachen é separável: zu + zu + machen → zuzumachen, no final." },
    ],
  },

  {
    id: "verbos-preposicao",
    level: "B1",
    title: "Verbos com preposição (warten auf, denken an...)",
    lesson: {
      intro: "Muitos verbos exigem uma preposição fixa, quase nunca igual à do português. Aprenda verbo + preposição + caso.",
      rules: [
        "Aprenda em bloco: **warten auf** (A), **denken an** (A), **sich erinnern an** (A), **sich interessieren für** (A), **sich freuen auf** (A, futuro) / **über** (A, algo que já aconteceu), **Angst haben vor** (D), **träumen von** (D), **teilnehmen an** (D), **sprechen mit** (D) **über** (A), **sich kümmern um** (A), **abhängen von** (D), **sich gewöhnen an** (A), **sich ärgern über** (A), **bitten um** (A), **fragen nach** (D), **Lust haben auf** (A).",
        "Pergunta sobre **coisas**: **wo(r) + preposição**: **Worauf** wartest du? **Woran** denkst du?",
        "Pergunta sobre **pessoas**: preposição + wen/wem: **Auf wen** wartest du? **Mit wem** sprichst du?",
        "Retomar **coisas**: **da(r) + preposição**: Ich warte **darauf**. Pessoas: preposição + pronome: Ich warte **auf ihn**.",
        "O *r* entra quando a preposição começa com vogal: wo**r**an, da**r**über.",
        "da(r)- também antecipa uma oração: Ich freue mich **darauf**, dich zu sehen.",
      ],
      tables: [
        {
          caption: "Perguntar e retomar",
          head: ["", "Coisa", "Pessoa"],
          rows: [
            ["Pergunta", "Worauf wartest du?", "Auf wen wartest du?"],
            ["Resposta", "Ich warte darauf.", "Ich warte auf ihn."],
            ["Pergunta", "Woran denkst du?", "An wen denkst du?"],
            ["Resposta", "Ich denke daran.", "Ich denke an sie."],
          ],
        },
      ],
      examples: [
        ["Ich warte auf den Bus.", "Estou esperando o ônibus."],
        ["Ich denke oft an dich.", "Penso muito em você."],
        ["Wir haben uns sehr über dein Geschenk gefreut.", "Ficamos muito felizes com seu presente."],
      ],
      traps: [
        "\"Esperar **por**\" não é *für*: warten **auf**. \"Pensar **em**\" não é *in*: denken **an**.",
        "*sich freuen auf* = esperar ansiosamente algo futuro; *sich freuen über* = ficar contente com algo presente/passado.",
      ],
    },
    exercises: [
      { type: "mc", q: "Ich warte ___ den Bus.", options: ["für", "auf", "an"], answer: 1, explain: "warten auf + acusativo." },
      { type: "mc", q: "Ich denke oft ___ dich.", options: ["an", "über", "von"], answer: 0, explain: "denken an + acusativo." },
      { type: "mc", q: "Sie interessiert sich ___ Musik.", options: ["an", "für", "über"], answer: 1, explain: "sich interessieren für + acusativo." },
      { type: "gap", q: "Hast du Angst ___ Hunden?", answer: ["vor"], explain: "Angst haben vor + dativo." },
      { type: "mc", q: "___ wartest du?", pt: "Pergunta sobre uma coisa.", options: ["Worauf", "Wofür", "Woran"], answer: 0, explain: "warten auf → coisa: worauf." },
      { type: "mc", q: "Ich freue mich auf den Urlaub. → Ich freue mich ___.", options: ["darauf", "auf ihn", "dafür"], answer: 0, explain: "Retomar uma coisa: da(r) + preposição → darauf." },
      { type: "gap", q: "Er nimmt ___ dem Kurs teil.", answer: ["an"], explain: "teilnehmen an + dativo." },
      { type: "mc", q: "Wir haben uns sehr ___ dein Geschenk gefreut.", options: ["auf", "über", "für"], answer: 1, explain: "Alegria com algo recebido/passado: sich freuen über." },
      { type: "gap", q: "Ich kümmere mich ___ die Kinder.", answer: ["um"], explain: "sich kümmern um + acusativo." },
      { type: "mc", q: "___ wartest du?", pt: "Pergunta sobre uma pessoa.", options: ["Auf wen", "Worauf", "Auf wem"], answer: 0, explain: "Pessoa: preposição + pronome interrogativo no caso exigido (auf + Akk → wen)." },
    ],
  },

  {
    id: "genitivo",
    level: "B1",
    title: "Genitivo e preposições com genitivo",
    lesson: {
      intro: "O genitivo expressa posse/relação e aparece depois de algumas preposições, principalmente na língua escrita.",
      rules: [
        "Artigos: **des** (masc./neutro) + substantivo com **-(e)s**; **der** (fem./plural): das Auto **des** Vater**s**, die Tasche **der** Frau.",
        "Monossílabos costumam levar **-es**: des Mann**es**, des Tag**es**; polissílabos **-s**: des Lehrer**s**.",
        "Indefinido: **eines** / **einer**. Adjetivos no genitivo: **-en**: wegen des schlecht**en** Wetter**s**.",
        "Nomes próprios: **-s sem apóstrofo**: Peter**s** Fahrrad, Maria**s** Auto.",
        "Preposições com genitivo: **wegen, trotz, während, (an)statt, innerhalb, außerhalb, aufgrund**.",
        "Na fala, o genitivo de posse costuma ser substituído por **von + dativo**: das Auto **von meinem** Vater.",
      ],
      tables: [
        {
          caption: "Artigos no genitivo",
          head: ["Masc.", "Fem.", "Neutro", "Plural"],
          rows: [["des Mannes / eines Mannes", "der Frau / einer Frau", "des Kindes / eines Kindes", "der Kinder"]],
        },
      ],
      examples: [
        ["Das ist das Auto meines Vaters.", "Este é o carro do meu pai."],
        ["Wegen des Regens bleiben wir zu Hause.", "Por causa da chuva ficamos em casa."],
        ["Während der Ferien arbeite ich.", "Durante as férias eu trabalho."],
      ],
      traps: [
        "Masculino e neutro levam **duas marcas**: artigo (des) **e** terminação no substantivo (-s): des Film**s**.",
        "Nada de apóstrofo: *Peter's* → **Peters**.",
      ],
    },
    exercises: [
      { type: "gap", q: "Das ist das Auto ___ Vaters. (der)", answer: ["des"], explain: "Genitivo masculino: des Vaters." },
      { type: "gap", q: "Die Farbe ___ Tasche gefällt mir. (die)", answer: ["der"], explain: "Genitivo feminino: der Tasche." },
      { type: "gap", q: "Wegen ___ Regens bleiben wir zu Hause. (der)", answer: ["des"], explain: "wegen + genitivo; der Regen → des Regens." },
      { type: "gap", q: "Trotz ___ Kälte gingen wir spazieren. (die)", answer: ["der"], explain: "trotz + genitivo feminino: der Kälte." },
      { type: "mc", q: "Am Ende ___ war ich traurig.", options: ["des Film", "des Films", "dem Film"], answer: 1, explain: "Genitivo masculino: des + substantivo com -s." },
      { type: "mc", q: "Während ___ Sommerferien arbeite ich.", options: ["die", "der", "den"], answer: 1, explain: "während + genitivo plural: der Sommerferien." },
      { type: "gap", q: "Das ist ___ Fahrrad.", pt: "A bicicleta do Peter (genitivo).", answer: ["Peters"], explain: "Nome próprio no genitivo: -s sem apóstrofo." },
      { type: "fix", q: "Wegen dem schlechte Wetter fällt das Spiel aus.", pt: "Escreva no genitivo, como na língua escrita.", answer: ["Wegen des schlechten Wetters fällt das Spiel aus."], explain: "wegen + genitivo: des schlechten Wetters (adjetivo -en, substantivo -s)." },
    ],
  },

  {
    id: "plusquamperfekt",
    level: "B1",
    title: "Plusquamperfekt e nachdem",
    lesson: {
      intro: "O Plusquamperfekt é o \"passado do passado\": uma ação anterior a outra também passada.",
      rules: [
        "Forma: **hatte/war** (Präteritum) + **Partizip II**: Ich **hatte** schon **gegessen**.",
        "Mesma escolha haben/sein do Perfekt: Der Zug **war** schon **abgefahren**.",
        "Muito usado com **nachdem** (depois que): a oração com nachdem fica no Plusquamperfekt; a principal, no Präteritum ou Perfekt.",
        "Nachdem é subordinativo: verbo conjugado no fim: Nachdem ich gegessen **hatte**, ging ich spazieren.",
      ],
      tables: [
        {
          caption: "Sequência de tempos com nachdem",
          head: ["Oração com nachdem", "Oração principal"],
          rows: [
            ["Plusquamperfekt: Nachdem er gegessen hatte,", "Präteritum: ging er schlafen."],
            ["Perfekt: Nachdem er gegessen hat,", "Präsens: geht er schlafen."],
          ],
        },
      ],
      examples: [
        ["Als wir ankamen, hatte der Film schon begonnen.", "Quando chegamos, o filme já tinha começado."],
        ["Nachdem sie nach Hause gekommen war, rief sie mich an.", "Depois que ela chegou em casa, me ligou."],
        ["Der Zug war schon abgefahren.", "O trem já tinha partido."],
      ],
      traps: [
        "Escolha haben/sein pelo verbo principal: kommen → **war** gekommen; essen → **hatte** gegessen.",
        "Na subordinada, o auxiliar fica no fim: *nachdem er hatte gefrühstückt* → **nachdem er gefrühstückt hatte**.",
      ],
    },
    exercises: [
      { type: "gap", q: "Nachdem er gegessen ___, ging er schlafen.", answer: ["hatte"], explain: "essen usa haben → Plusquamperfekt: hatte gegessen." },
      { type: "gap", q: "Als wir ankamen, ___ der Film schon begonnen.", answer: ["hatte"], explain: "beginnen usa haben: hatte begonnen." },
      { type: "gap", q: "Nachdem sie nach Hause gekommen ___, rief sie mich an.", answer: ["war"], explain: "kommen usa sein: war gekommen." },
      { type: "mc", q: "Ich konnte nicht ins Haus, weil ich den Schlüssel ___", options: ["vergessen hatte.", "vergessen war.", "hatte vergessen."], answer: 0, explain: "vergessen usa haben; na subordinada o auxiliar fica no fim." },
      { type: "order", answer: "Nachdem ich die Arbeit beendet hatte, ging ich nach Hause.", alt: ["Ich ging nach Hause, nachdem ich die Arbeit beendet hatte."], explain: "Subordinada com nachdem: verbo conjugado no fim; depois dela, o verbo da principal." },
      { type: "fix", q: "Nachdem er hatte gefrühstückt, ging er los.", answer: ["Nachdem er gefrühstückt hatte, ging er los."], explain: "Na subordinada o verbo conjugado (hatte) vai para o final." },
      { type: "gap", q: "Der Zug ___ schon abgefahren, als wir am Bahnhof ankamen.", answer: ["war"], explain: "abfahren (deslocamento) usa sein: war abgefahren." },
    ],
  },

  {
    id: "n-deklination",
    level: "B2",
    title: "n-Deklination",
    lesson: {
      intro: "Um grupo de substantivos MASCULINOS recebe -(e)n em todos os casos, exceto no nominativo singular.",
      rules: [
        "Masculinos terminados em **-e** que designam seres vivos: der Junge, Kollege, Kunde, Neffe, Löwe, Franzose, Experte.",
        "Masculinos (geralmente de origem estrangeira) em **-ent, -ant, -ist, -at, -oge, -graf, -nom**: Student, Präsident, Praktikant, Polizist, Journalist, Soldat, Biologe, Fotograf, Astronom.",
        "Alguns outros: **der Herr** (den Herr**n**), der Mensch, der Nachbar, der Bauer, der Held, der Bär.",
        "Especiais: der Name, Gedanke, Glaube, Buchstabe → genitivo **-ns**: des Name**ns**.",
        "Exceção neutra: das Herz → des Herz**ens**, dem Herz**en**.",
      ],
      tables: [
        {
          caption: "Declinação",
          head: ["", "Student", "Junge", "Herr"],
          rows: [
            ["Nom.", "der Student", "der Junge", "der Herr"],
            ["Akk.", "den Studenten", "den Jungen", "den Herrn"],
            ["Dat.", "dem Studenten", "dem Jungen", "dem Herrn"],
            ["Gen.", "des Studenten", "des Jungen", "des Herrn"],
            ["Plural", "die Studenten", "die Jungen", "die Herren"],
          ],
        },
      ],
      examples: [
        ["Ich kenne den Studenten nicht.", "Não conheço o estudante."],
        ["Kannst du dem Jungen helfen?", "Você pode ajudar o menino?"],
        ["Ich spreche mit Herrn Müller.", "Falo com o senhor Müller."],
      ],
      traps: [
        "Mesmo em cartas e conversas: \"Sehr geehrter Herr Müller\" (nominativo), mas \"an Herr**n** Müller\", \"mit Herr**n** Müller\".",
        "O -n aparece no singular também, não só no plural: dem Kollege**n**.",
      ],
    },
    exercises: [
      { type: "gap", q: "Ich kenne den ___ nicht. (Student)", answer: ["Studenten"], explain: "n-Deklination: acusativo → Studenten." },
      { type: "gap", q: "Kannst du dem ___ helfen? (Junge)", answer: ["Jungen"], explain: "Dativo: dem Jungen." },
      { type: "gap", q: "Ich spreche mit ___ Müller. (Herr)", answer: ["Herrn"], explain: "der Herr → dativo: Herrn." },
      { type: "gap", q: "Wir fragen den ___. (Polizist)", answer: ["Polizisten"], explain: "-ist: acusativo → Polizisten." },
      { type: "mc", q: "Das ist das Auto meines ___.", options: ["Nachbar", "Nachbars", "Nachbarn"], answer: 2, explain: "der Nachbar segue a n-Deklination: genitivo des Nachbarn." },
      { type: "gap", q: "Wie ist der Vorname des ___? (Kunde)", answer: ["Kunden"], explain: "Genitivo: des Kunden (sem -s)." },
      { type: "mc", q: "Ich habe einen ___ angerufen.", options: ["Kollege", "Kollegen", "Kollegem"], answer: 1, explain: "Acusativo: einen Kollegen." },
      { type: "fix", q: "Der Lehrer hilft dem Student.", answer: ["Der Lehrer hilft dem Studenten."], explain: "Dativo de Student: dem Studenten." },
      { type: "mc", q: "", pt: "Genitivo de der Name:", options: ["des Names", "des Namen", "des Namens"], answer: 2, explain: "Name, Gedanke, Glaube, Buchstabe: genitivo em -ns." },
    ],
  },

  {
    id: "konjunktiv1",
    level: "B2",
    title: "Konjunktiv I (discurso indireto)",
    lesson: {
      intro: "O Konjunktiv I reproduz o que outra pessoa disse, sem que o falante se comprometa — típico de jornais e textos formais.",
      rules: [
        "Forma: radical do infinitivo + **-e, -est, -e, -en, -et, -en**. Na prática usa-se sobretudo a **3ª pessoa do singular**: er hab**e**, er komm**e**, er könn**e**, er müss**e**, er werd**e**.",
        "**sein** é irregular: ich sei, du sei(e)st, **er sei**, wir seien, ihr seiet, sie seien.",
        "Se o Konj. I é igual ao indicativo (ich habe, wir haben, sie kommen), usa-se o **Konj. II**: Sie sagen, sie **hätten** keine Zeit.",
        "Passado: **habe/sei + Partizip II**: Er sagt, er **habe** nichts **gesehen**.",
        "Futuro: **werde + infinitivo**: Sie sagt, sie **werde** kommen.",
        "Perguntas indiretas: Er fragt, **ob** ... / **wann** ... (verbo no fim).",
      ],
      tables: [
        {
          caption: "Formas mais usadas (3ª pessoa)",
          head: ["Infinitivo", "Indicativo", "Konjunktiv I"],
          rows: [
            ["sein", "er ist", "er sei"],
            ["haben", "er hat", "er habe"],
            ["werden", "er wird", "er werde"],
            ["können", "er kann", "er könne"],
            ["kommen", "er kommt", "er komme"],
            ["haben (plural)", "sie haben", "sie hätten (Konj. II)"],
          ],
        },
      ],
      examples: [
        ["Der Minister sagt, er habe keine Fehler gemacht.", "O ministro diz que não cometeu erros."],
        ["Laut Polizei sei der Täter geflohen.", "Segundo a polícia, o criminoso teria fugido."],
        ["Sie sagt, sie werde morgen kommen.", "Ela diz que virá amanhã."],
      ],
      traps: [
        "Na fala cotidiana é comum usar indicativo ou Konj. II; o Konj. I é marca de registro formal.",
        "Não confunda **er sei** (Konj. I de sein) com o imperativo *sei!*",
      ],
    },
    exercises: [
      { type: "gap", q: "Der Minister sagt, er ___ keine Fehler gemacht. (haben)", answer: ["habe"], explain: "Konjunktiv I de haben, 3ª pessoa: habe." },
      { type: "gap", q: "Sie sagt, sie ___ krank. (sein)", answer: ["sei"], explain: "Konjunktiv I de sein: sie sei." },
      { type: "gap", q: "Er behauptet, er ___ morgen. (kommen)", answer: ["komme"], explain: "Konjunktiv I: radical + e → komme." },
      { type: "mc", q: "Die Zeugen sagten, sie ___ nichts gesehen.", options: ["haben", "hätten", "habe"], answer: 1, explain: "sie haben (Konj. I) = indicativo → substitui-se pelo Konj. II: hätten." },
      { type: "gap", q: "Der Sprecher erklärte, die Firma ___ neue Mitarbeiter einstellen. (werden)", answer: ["werde"], explain: "Futuro no discurso indireto: werde + infinitivo." },
      { type: "mc", q: "Er sagt: „Ich kann nicht kommen.“ → Er sagt, er ___ nicht kommen.", options: ["kann", "könne", "konnte"], answer: 1, explain: "Konjunktiv I de können: er könne." },
      { type: "gap", q: "Laut Polizei ___ der Täter geflohen. (sein)", answer: ["sei"], explain: "Passado no discurso indireto: sei + Partizip II (fliehen usa sein)." },
    ],
  },

  {
    id: "conectores-duplos",
    level: "B2",
    title: "Conectores duplos (sowohl ... als auch, je ... desto)",
    lesson: {
      intro: "Conectores de duas partes deixam o texto mais elaborado — e cada um tem sua própria regra de ordem.",
      rules: [
        "**sowohl ... als auch** = tanto ... quanto.",
        "**weder ... noch** = nem ... nem (já é negativo: não use nicht/kein junto).",
        "**entweder ... oder** = ou ... ou. Entweder pode ocupar a posição 1 ou 0: Entweder **kommst du** mit, oder du bleibst hier.",
        "**nicht nur ... sondern auch** = não só ... mas também.",
        "**zwar ... aber** = é verdade que ..., mas.",
        "**je** + comparativo (verbo no **fim**), **desto/umso** + comparativo (verbo **logo depois**): Je mehr ich lerne, desto besser **spreche** ich.",
        "**einerseits ... andererseits** = por um lado ... por outro.",
      ],
      tables: [],
      examples: [
        ["Ich spreche sowohl Englisch als auch Spanisch.", "Falo tanto inglês quanto espanhol."],
        ["Er trinkt weder Kaffee noch Tee.", "Ele não bebe nem café nem chá."],
        ["Je länger ich warte, desto nervöser werde ich.", "Quanto mais espero, mais nervoso(a) fico."],
      ],
      traps: [
        "*weder ... noch* com *kein* gera dupla negação: *weder keine Zeit* → **weder Zeit noch Geld**.",
        "Na parte do *desto*: desto + comparativo + **verbo** + sujeito.",
      ],
    },
    exercises: [
      { type: "mc", q: "Ich spreche ___ Englisch als auch Spanisch.", options: ["entweder", "sowohl", "weder"], answer: 1, explain: "sowohl ... als auch = tanto ... quanto." },
      { type: "mc", q: "Er trinkt weder Kaffee ___ Tee.", options: ["oder", "noch", "nicht"], answer: 1, explain: "weder ... noch = nem ... nem." },
      { type: "gap", q: "___ kommst du mit, oder du bleibst hier.", answer: ["Entweder"], explain: "entweder ... oder = ou ... ou." },
      { type: "mc", q: "Je länger ich warte, ___", options: ["desto nervöser werde ich.", "desto ich werde nervöser.", "desto nervöser ich werde."], answer: 0, explain: "desto + comparativo + verbo + sujeito." },
      { type: "order", answer: "Je mehr ich lerne, desto besser spreche ich.", explain: "Parte do je: verbo no fim. Parte do desto: comparativo + verbo + sujeito." },
      { type: "gap", q: "Sie ist nicht nur intelligent, ___ auch sehr nett.", answer: ["sondern"], explain: "nicht nur ... sondern auch." },
      { type: "fix", q: "Ich habe weder keine Zeit noch kein Geld.", answer: ["Ich habe weder Zeit noch Geld."], explain: "weder ... noch já nega; não se usa kein junto." },
      { type: "gap", q: "Das Hotel war ___ teuer, aber sehr schön.", answer: ["zwar"], explain: "zwar ... aber = é verdade que ..., mas." },
    ],
  },
];
