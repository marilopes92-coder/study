// Tópicos de gramática A1–A2: explicação (regras, tabelas, exemplos, pegadinhas) + exercícios.
// Tipos de exercício:
//   mc    — múltipla escolha: options + answer (índice)
//   gap   — lacuna "___" digitada: answer = respostas aceitas
//   fix   — corrigir a frase errada (q): answer = frases corretas aceitas
//   order — montar a frase: answer = frase-alvo, alt = outras ordens corretas
// `pt` = contexto/instrução em português. Parênteses em `q` são dicas (não fazem parte da frase).

export const TOPICS_BASICO = [
  {
    id: "genero",
    level: "A1",
    title: "Artigos e gênero (der, die, das)",
    lesson: {
      intro: "Todo substantivo alemão tem um gênero gramatical — masculino, feminino ou neutro — e ele quase nunca coincide com o português.",
      rules: [
        "**der** = masculino, **die** = feminino, **das** = neutro. No plural, o artigo é sempre **die**.",
        "Artigo indefinido: **ein** (masculino e neutro), **eine** (feminino). Não existe plural de *ein*: Ich habe Bücher.",
        "Substantivos são escritos sempre com **letra maiúscula**.",
        "Terminações que indicam **feminino**: -ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ei, -in (pessoas: die Lehrerin).",
        "Terminações que indicam **masculino**: -ling, -ismus, -er (agente: der Lehrer), dias, meses e estações (der Montag, der Mai, der Winter).",
        "Terminações que indicam **neutro**: -chen e -lein (diminutivos), -ment, -um, verbos no infinitivo usados como substantivo (das Essen, das Schwimmen).",
        "Em palavras compostas, o gênero é sempre o da **última palavra**: die Hand + das Tuch = **das** Handtuch.",
      ],
      tables: [
        {
          caption: "Exemplos por terminação",
          head: ["Masculino (der)", "Feminino (die)", "Neutro (das)"],
          rows: [
            ["der Frühling", "die Zeitung", "das Mädchen"],
            ["der Lehrling", "die Freiheit", "das Fräulein"],
            ["der Optimismus", "die Universität", "das Dokument"],
            ["der Montag", "die Mannschaft", "das Museum"],
          ],
        },
      ],
      examples: [
        ["Die Sonne scheint, der Mond ist nicht zu sehen.", "O sol brilha, a lua não está visível."],
        ["Das Mädchen liest eine Zeitung.", "A menina lê um jornal."],
        ["Der Türschlüssel liegt auf dem Tisch.", "A chave da porta está sobre a mesa."],
      ],
      traps: [
        "O gênero não segue o português: **die** Sonne (o sol), **der** Mond (a lua), **das** Mädchen (a menina — neutro por causa de -chen).",
        "Aprenda cada substantivo **junto com o artigo** (e o plural): der Tisch, -e.",
      ],
    },
    exercises: [
      { type: "mc", q: "___ Zeitung liegt auf dem Tisch.", options: ["Der", "Die", "Das"], answer: 1, explain: "Substantivos em -ung são femininos: die Zeitung." },
      { type: "mc", q: "___ Mädchen spielt im Garten.", options: ["Der", "Die", "Das"], answer: 2, explain: "Diminutivos em -chen são neutros, mesmo quando designam mulheres: das Mädchen." },
      { type: "mc", q: "___ Freiheit ist wichtig.", options: ["Der", "Die", "Das"], answer: 1, explain: "-heit é sempre feminino: die Freiheit." },
      { type: "mc", q: "___ Frühling beginnt im März.", options: ["Der", "Die", "Das"], answer: 0, explain: "Estações do ano são masculinas: der Frühling, der Sommer, der Herbst, der Winter." },
      { type: "mc", q: "___ Handtuch ist nass.", pt: "Handtuch = die Hand + das Tuch", options: ["Der", "Die", "Das"], answer: 2, explain: "Em compostos vale o gênero da última palavra: das Tuch → das Handtuch." },
      { type: "mc", q: "___ Universität ist sehr groß.", options: ["Der", "Die", "Das"], answer: 1, explain: "-tät é feminino: die Universität." },
      { type: "mc", q: "___ Schwimmen macht Spaß.", options: ["Der", "Die", "Das"], answer: 2, explain: "Infinitivo usado como substantivo é sempre neutro: das Schwimmen." },
      { type: "mc", q: "___ Optimismus hilft im Leben.", options: ["Der", "Die", "Das"], answer: 0, explain: "-ismus é masculino: der Optimismus." },
      { type: "gap", q: "Das ist ___ Lehrerin.", pt: "Use o artigo indefinido.", answer: ["eine"], explain: "Lehrerin (-in, pessoa do sexo feminino) é feminino → eine." },
      { type: "gap", q: "Hier ist ___ Museum.", pt: "Use o artigo indefinido.", answer: ["ein"], explain: "-um é neutro (das Museum) → ein." },
    ],
  },

  {
    id: "presente",
    level: "A1",
    title: "Presente: conjugação",
    lesson: {
      intro: "No presente, o verbo recebe terminações conforme a pessoa. Alguns verbos fortes ainda mudam a vogal do radical.",
      rules: [
        "Terminações regulares: ich **-e**, du **-st**, er/sie/es **-t**, wir **-en**, ihr **-t**, sie/Sie **-en** (ich spiele, du spielst...).",
        "Radical terminado em -t, -d, -chn, -ffn, -tm: entra um **e** de ligação: du arbeit**e**st, er arbeit**e**t, ihr arbeit**e**t.",
        "Radical terminado em -s, -ß, -z: com *du* só se acrescenta **-t**: du heißt, du tanzt, du liest.",
        "Verbos fortes mudam a vogal **só em du e er/sie/es**: e→i (sprechen → du sprichst), e→ie (sehen, lesen → er sieht, liest), a→ä (fahren, schlafen → du fährst, er schläft), au→äu (laufen → er läuft).",
        "Irregulares importantes: **sein**, **haben**, **werden** e **wissen** (ich weiß, du weißt, er weiß, wir wissen).",
      ],
      tables: [
        {
          caption: "Verbos irregulares essenciais",
          head: ["", "sein", "haben", "werden", "wissen"],
          rows: [
            ["ich", "bin", "habe", "werde", "weiß"],
            ["du", "bist", "hast", "wirst", "weißt"],
            ["er/sie/es", "ist", "hat", "wird", "weiß"],
            ["wir", "sind", "haben", "werden", "wissen"],
            ["ihr", "seid", "habt", "werdet", "wisst"],
            ["sie/Sie", "sind", "haben", "werden", "wissen"],
          ],
        },
      ],
      examples: [
        ["Du sprichst sehr gut Deutsch.", "Você fala alemão muito bem."],
        ["Er fährt jeden Tag mit dem Fahrrad.", "Ele vai de bicicleta todos os dias."],
        ["Wie heißt du?", "Como você se chama?"],
      ],
      traps: [
        "A troca de vogal **não** acontece em ich/wir/ihr/sie: ich fahre, wir fahren (e não *ich fähre*).",
        "*ihr* (vocês) termina em **-t**: ihr seid, ihr habt, ihr kommt — não confunda com *sie* (eles).",
        "*sie* minúsculo + -en = eles/elas; *Sie* maiúsculo = forma de cortesia (o senhor/a senhora).",
      ],
    },
    exercises: [
      { type: "gap", q: "Du ___ sehr gut Deutsch. (sprechen)", answer: ["sprichst"], explain: "sprechen troca e→i em du e er: du sprichst, er spricht." },
      { type: "gap", q: "Er ___ jeden Tag mit dem Bus. (fahren)", answer: ["fährt"], explain: "fahren troca a→ä em du e er: du fährst, er fährt." },
      { type: "gap", q: "Ihr ___ sehr müde. (sein)", answer: ["seid"], explain: "sein com ihr: ihr seid." },
      { type: "gap", q: "Sie ___ ein Buch. (lesen)", pt: "Sie = ela.", answer: ["liest"], explain: "lesen troca e→ie e, como o radical termina em -s, fica só -t: sie liest." },
      { type: "gap", q: "Du ___ in einer Bank. (arbeiten)", answer: ["arbeitest"], explain: "Radical em -t recebe e de ligação: du arbeitest." },
      { type: "mc", q: "Wie ___ du?", pt: "heißen", options: ["heißst", "heißt", "heist"], answer: 1, explain: "Radical em -ß: com du só se acrescenta -t → du heißt." },
      { type: "gap", q: "Er ___ keine Zeit. (haben)", answer: ["hat"], explain: "haben é irregular: er hat." },
      { type: "gap", q: "Ich ___ nicht, wo er wohnt. (wissen)", answer: ["weiß"], explain: "wissen: ich weiß, du weißt, er weiß (sem terminação em ich/er)." },
      { type: "mc", q: "Das Kind ___ schon.", pt: "schlafen", options: ["schlaft", "schläft", "schlafet"], answer: 1, explain: "schlafen troca a→ä em du e er/sie/es: es schläft." },
      { type: "gap", q: "Wer ___ heute Abend? (kochen)", answer: ["kocht"], explain: "wer (quem) conjuga como 3ª pessoa do singular: wer kocht?" },
    ],
  },

  {
    id: "v2",
    level: "A1",
    title: "Posição do verbo (V2) e perguntas",
    lesson: {
      intro: "A regra mais importante da sintaxe alemã: na oração principal, o verbo conjugado ocupa a SEGUNDA posição.",
      rules: [
        "O verbo conjugado fica na **posição 2** — que não é necessariamente a segunda palavra: *Am nächsten Montag* (posição 1) **fahre** (posição 2) ich...",
        "Se outro elemento abre a frase (tempo, lugar, objeto), o sujeito vai para **depois do verbo** (inversão): Heute **gehe ich** ins Kino.",
        "Verbos com duas partes (modal + infinitivo, Perfekt, separáveis) formam a **moldura** (Satzklammer): parte conjugada na posição 2, a outra no **final**.",
        "Perguntas sim/não: verbo na **posição 1** (Kommst du?). Perguntas com W- (wer, was, wo, wann, wie, warum): W-palavra + verbo.",
        "**und, aber, oder, denn, sondern** ficam na posição 0: não alteram a ordem da oração seguinte.",
        "No meio da oração, a tendência é **Te-Ka-Mo-Lo**: tempo, causa, modo, lugar (Ich fahre morgen wegen der Arbeit mit dem Zug nach Köln).",
      ],
      tables: [
        {
          caption: "Posições na oração principal",
          head: ["Posição 1", "Posição 2 (verbo)", "Meio", "Final"],
          rows: [
            ["Ich", "gehe", "heute ins Kino.", ""],
            ["Heute", "gehe", "ich ins Kino.", ""],
            ["Morgen", "muss", "ich früh", "aufstehen."],
            ["Gestern", "habe", "ich Fußball", "gespielt."],
            ["—", "Kommst", "du heute Abend?", ""],
          ],
        },
      ],
      examples: [
        ["Am Wochenende besuche ich meine Oma.", "No fim de semana visito minha avó."],
        ["Wann kommst du nach Hause?", "Quando você chega em casa?"],
        ["Ich bin müde, aber ich arbeite noch.", "Estou cansado(a), mas ainda estou trabalhando."],
      ],
      traps: [
        "*Heute ich gehe* é calque do português: em alemão o verbo vem logo após o primeiro elemento → **Heute gehe ich**.",
        "O infinitivo e o particípio vão para o **fim**, não ficam colados ao verbo auxiliar: *Ich kann heute nicht kommen*.",
      ],
    },
    exercises: [
      { type: "order", answer: "Heute gehe ich ins Kino.", alt: ["Ich gehe heute ins Kino."], explain: "Verbo na posição 2; se 'heute' abre a frase, o sujeito vem depois do verbo." },
      { type: "fix", q: "Morgen ich fahre nach Berlin.", answer: ["Morgen fahre ich nach Berlin.", "Ich fahre morgen nach Berlin."], explain: "Com 'morgen' na posição 1, o verbo vem em seguida e o sujeito depois: Morgen fahre ich..." },
      { type: "order", answer: "Am Wochenende besuche ich meine Oma.", alt: ["Ich besuche am Wochenende meine Oma.", "Ich besuche meine Oma am Wochenende.", "Meine Oma besuche ich am Wochenende."], explain: "Qualquer elemento pode abrir a frase, mas o verbo fica sempre na posição 2." },
      { type: "mc", q: "", pt: "Qual pergunta está correta?", options: ["Wann du kommst?", "Wann kommst du?", "Du wann kommst?"], answer: 1, explain: "Pergunta com W-palavra: W-palavra (posição 1) + verbo (posição 2) + sujeito." },
      { type: "order", answer: "Kommst du heute Abend?", explain: "Pergunta de sim/não: o verbo conjugado abre a frase." },
      { type: "fix", q: "Ich kann nicht kommen heute.", answer: ["Ich kann heute nicht kommen.", "Heute kann ich nicht kommen."], explain: "O infinitivo (kommen) vai para o final da oração." },
      { type: "mc", q: "Ich bin müde, aber ___", options: ["ich arbeite noch.", "arbeite ich noch.", "noch ich arbeite."], answer: 0, explain: "'aber' está na posição 0 e não conta: a oração seguinte tem ordem normal (sujeito + verbo)." },
      { type: "order", answer: "Im Sommer fahren wir nach Italien.", alt: ["Wir fahren im Sommer nach Italien.", "Nach Italien fahren wir im Sommer."], explain: "Verbo na posição 2; tempo antes de lugar (Te-Ka-Mo-Lo)." },
      { type: "fix", q: "Gestern ich habe Fußball gespielt.", answer: ["Gestern habe ich Fußball gespielt.", "Ich habe gestern Fußball gespielt."], explain: "Auxiliar na posição 2, particípio no final: Gestern habe ich ... gespielt." },
    ],
  },

  {
    id: "negacao",
    level: "A1",
    title: "Negação: nicht e kein",
    lesson: {
      intro: "O alemão tem duas negações: kein (para substantivos) e nicht (para o resto).",
      rules: [
        "**kein** nega substantivos que estariam com **ein** ou **sem artigo**: Ich habe ein Auto → Ich habe **kein** Auto; Ich trinke Kaffee → Ich trinke **keinen** Kaffee.",
        "**kein** declina como *ein*: keinen (acusativo masculino), keine (feminino e plural), keinem (dativo)...",
        "**nicht** nega verbos, adjetivos, advérbios, nomes próprios e substantivos com artigo definido ou possessivo: Das ist **nicht** mein Buch.",
        "Posição de *nicht*: tende ao **final** da oração (antes da 2ª parte do verbo), mas vem **antes** de adjetivos, advérbios de modo e complementos de lugar/preposicionados: Ich wohne **nicht in Berlin**.",
        "Para negar um elemento específico, *nicht* fica antes dele: **Nicht ich**, sondern mein Bruder hat angerufen.",
        "Depois de uma negação, \"mas sim\" = **sondern**: Ich trinke keinen Tee, **sondern** Kaffee.",
        "Resposta afirmativa a uma pergunta **negativa** = **doch**: Hast du keinen Hunger? — Doch!",
      ],
      tables: [],
      examples: [
        ["Ich habe keine Zeit.", "Não tenho tempo."],
        ["Das Wetter ist heute nicht schön.", "O tempo não está bonito hoje."],
        ["Kommst du nicht mit? — Doch, ich komme mit!", "Você não vem junto? — Venho sim!"],
      ],
      traps: [
        "*Ich habe nicht ein Auto* soa errado: com substantivo indefinido use **kein**.",
        "*nicht* não fica colado ao verbo como o \"não\" português: *Ich verstehe das **nicht**.*",
      ],
    },
    exercises: [
      { type: "mc", q: "Ich habe ___ Zeit.", options: ["nicht", "kein", "keine"], answer: 2, explain: "Zeit é substantivo feminino sem artigo → keine." },
      { type: "mc", q: "Das ist ___ mein Buch.", options: ["nicht", "kein", "keine"], answer: 0, explain: "Substantivo com possessivo é negado com nicht." },
      { type: "gap", q: "Er trinkt ___ Kaffee.", pt: "Negue o substantivo.", answer: ["keinen"], explain: "der Kaffee, objeto direto (acusativo masculino) → keinen." },
      { type: "mc", q: "Sie wohnt ___ in München.", options: ["nicht", "kein", "keine"], answer: 0, explain: "Complemento de lugar é negado com nicht, que fica antes dele." },
      { type: "mc", q: "Hast du keinen Hunger? — ___, ich habe großen Hunger!", options: ["Ja", "Doch", "Nein"], answer: 1, explain: "Para contradizer uma pergunta negativa usa-se doch." },
      { type: "fix", q: "Ich habe nicht ein Auto.", answer: ["Ich habe kein Auto."], explain: "ein + substantivo é negado com kein." },
      { type: "order", answer: "Ich kann heute nicht kommen.", alt: ["Heute kann ich nicht kommen."], explain: "nicht fica antes da segunda parte do verbo (o infinitivo no final)." },
      { type: "gap", q: "Wir haben ___ Kinder.", pt: "Negue o substantivo.", answer: ["keine"], explain: "Plural sem artigo → keine." },
      { type: "mc", q: "Ich trinke keinen Wein, ___ Bier.", options: ["aber", "sondern", "oder"], answer: 1, explain: "Depois de negação, 'mas sim' (corrigindo) = sondern." },
    ],
  },

  {
    id: "akkusativ",
    level: "A1",
    title: "Acusativo (objeto direto)",
    lesson: {
      intro: "O acusativo marca o objeto direto: responde a wen? (quem?) ou was? (o quê?).",
      rules: [
        "Só o **masculino** muda: der → **den**, ein → **einen**, kein → **keinen**, mein → **meinen**. Feminino, neutro e plural ficam iguais ao nominativo.",
        "Pronomes no acusativo: mich, dich, **ihn**, sie, es, uns, euch, sie/Sie.",
        "Verbos que pedem acusativo: haben, brauchen, sehen, kaufen, suchen, besuchen, kennen, lieben, fragen, essen, trinken...",
        "**es gibt** (há/existe) sempre leva acusativo: Es gibt **einen** Park hier.",
      ],
      tables: [
        {
          caption: "Nominativo × Acusativo",
          head: ["", "Masc.", "Fem.", "Neutro", "Plural"],
          rows: [
            ["Nominativo", "der / ein", "die / eine", "das / ein", "die / —"],
            ["Acusativo", "**den / einen**", "die / eine", "das / ein", "die / —"],
          ],
        },
      ],
      examples: [
        ["Ich sehe den Mann.", "Eu vejo o homem."],
        ["Wir brauchen einen Tisch.", "Precisamos de uma mesa."],
        ["Ich liebe ihn.", "Eu o amo."],
      ],
      traps: [
        "Em português o objeto não muda de forma; em alemão o **artigo** muda: *Der Hund beißt den Mann* ≠ *Den Hund beißt der Mann* (aqui quem morde é o homem!).",
        "\"Precisar **de**\" (brauchen) não leva preposição: Ich brauche **einen** Arzt.",
      ],
    },
    exercises: [
      { type: "gap", q: "Ich sehe ___ Mann. (der)", answer: ["den"], explain: "Objeto direto masculino: der → den." },
      { type: "gap", q: "Wir brauchen ___ Tisch. (ein)", answer: ["einen"], explain: "der Tisch no acusativo: einen Tisch." },
      { type: "gap", q: "Kennst du ___ Frau? (die)", answer: ["die"], explain: "Feminino não muda no acusativo: die Frau." },
      { type: "gap", q: "Ich liebe ___. (er)", answer: ["ihn"], explain: "Pronome er no acusativo: ihn." },
      { type: "mc", q: "Es gibt hier ___ Supermarkt.", options: ["ein", "einen", "einem"], answer: 1, explain: "es gibt + acusativo; der Supermarkt → einen." },
      { type: "gap", q: "Er besucht ___ jeden Sonntag. (wir)", answer: ["uns"], explain: "Pronome wir no acusativo: uns." },
      { type: "mc", q: "Hast du ___ Bruder?", options: ["ein", "einen", "eine"], answer: 1, explain: "der Bruder, objeto de haben → einen." },
      { type: "fix", q: "Ich kaufe ein Computer.", answer: ["Ich kaufe einen Computer."], explain: "der Computer é masculino: no acusativo → einen." },
      { type: "gap", q: "Siehst du ___ Kind? (das)", answer: ["das"], explain: "Neutro não muda no acusativo." },
      { type: "gap", q: "Der Lehrer fragt ___. (ich)", answer: ["mich"], explain: "fragen pede acusativo: mich." },
    ],
  },

  {
    id: "trennbar",
    level: "A1",
    title: "Verbos separáveis e inseparáveis",
    lesson: {
      intro: "Muitos verbos têm um prefixo que se separa do verbo na oração principal e vai para o final.",
      rules: [
        "Prefixos **separáveis** (são tônicos): ab-, an-, auf-, aus-, ein-, fern-, los-, mit-, nach-, vor-, weg-, zu-, zurück-...",
        "No presente e no Präteritum, o prefixo vai para o **final**: Ich **stehe** um 7 Uhr **auf**.",
        "Com modal ou no futuro, o verbo fica **junto** no final: Ich muss früh **aufstehen**.",
        "No Perfekt, o **ge-** entra entre prefixo e radical: auf**ge**standen, ein**ge**kauft, fern**ge**sehen.",
        "Na oração subordinada, o verbo volta a ficar **junto** no final: ..., weil ich früh **aufstehe**.",
        "Com zu: o zu entra no meio: auf**zu**stehen, an**zu**rufen.",
        "Prefixos **inseparáveis** (átonos): be-, emp-, ent-, er-, ge-, miss-, ver-, zer-. Nunca separam e **não recebem ge-** no particípio: besucht, verstanden, erklärt.",
      ],
      tables: [
        {
          caption: "aufstehen em diferentes estruturas",
          head: ["Estrutura", "Exemplo"],
          rows: [
            ["Presente", "Ich stehe früh auf."],
            ["Com modal", "Ich muss früh aufstehen."],
            ["Perfekt", "Ich bin früh aufgestanden."],
            ["Subordinada", "..., weil ich früh aufstehe."],
            ["zu-Infinitiv", "Es ist schwer, früh aufzustehen."],
          ],
        },
      ],
      examples: [
        ["Ich rufe dich morgen an.", "Eu te ligo amanhã."],
        ["Wann kommt der Zug an?", "Quando o trem chega?"],
        ["Hast du schon eingekauft?", "Você já fez as compras?"],
      ],
      traps: [
        "Não deixe o prefixo grudado no presente: *Ich einkaufe* → **Ich kaufe ein**.",
        "Particípio de inseparável não tem ge-: *geverstanden* → **verstanden**; *gebesucht* → **besucht**.",
      ],
    },
    exercises: [
      { type: "order", answer: "Ich stehe jeden Tag um sieben Uhr auf.", alt: ["Jeden Tag stehe ich um sieben Uhr auf.", "Um sieben Uhr stehe ich jeden Tag auf."], explain: "O prefixo 'auf' vai para o final da oração principal." },
      { type: "order", answer: "Wann kommt der Zug an?", explain: "Pergunta com W: verbo na posição 2 e prefixo 'an' no final." },
      { type: "fix", q: "Ich einkaufe im Supermarkt.", answer: ["Ich kaufe im Supermarkt ein."], explain: "einkaufen é separável: Ich kaufe ... ein." },
      { type: "mc", q: "", pt: "Particípio de einkaufen:", options: ["geeinkauft", "eingekauft", "einkaufte"], answer: 1, explain: "Separável: ge- entre prefixo e radical → eingekauft." },
      { type: "mc", q: "", pt: "Particípio de verstehen:", options: ["verstanden", "geverstanden", "verstehen"], answer: 0, explain: "ver- é inseparável: particípio sem ge- → verstanden." },
      { type: "gap", q: "Ich muss morgen früh ___. (aufstehen)", answer: ["aufstehen"], explain: "Com modal, o infinitivo separável fica junto no final." },
      { type: "mc", q: "Er sagt, dass er heute Abend ___.", pt: "fernsehen", options: ["fernsieht", "sieht fern", "fern sieht"], answer: 0, explain: "Na subordinada o verbo separável volta a ficar junto: fernsieht." },
      { type: "gap", q: "Wir haben gestern lange ___. (fernsehen)", answer: ["ferngesehen"], explain: "Perfekt de separável: fern + ge + sehen → ferngesehen." },
      { type: "mc", q: "", pt: "Qual destes verbos é inseparável?", options: ["anrufen", "besuchen", "mitkommen"], answer: 1, explain: "be- é prefixo inseparável: ich besuche dich (nunca *ich suche dich be*)." },
      { type: "gap", q: "Vergiss nicht, mich ___! (anrufen)", answer: ["anzurufen"], explain: "zu-infinitivo de separável: an + zu + rufen → anzurufen." },
    ],
  },

  {
    id: "modal",
    level: "A1",
    title: "Verbos modais",
    lesson: {
      intro: "können, müssen, dürfen, sollen, wollen e mögen/möchte expressam capacidade, obrigação, permissão, vontade...",
      rules: [
        "Estrutura: modal conjugado na **posição 2** + **infinitivo no final**: Ich **kann** gut **schwimmen**.",
        "No singular há mudança de vogal (exceto sollen) e **ich e er não têm terminação**: ich kann, er kann; ich muss, er muss.",
        "**können** = poder (capacidade/possibilidade); **dürfen** = poder (permissão); **müssen** = ter de; **sollen** = dever (ordem de outra pessoa, conselho); **wollen** = querer (decisão); **möchte** = gostaria; **mögen** = gostar.",
        "**nicht müssen** = não precisar; **nicht dürfen** = ser proibido. Cuidado: *Du musst nicht kommen* = Você não precisa vir.",
      ],
      tables: [
        {
          caption: "Conjugação no presente",
          head: ["", "können", "müssen", "dürfen", "sollen", "wollen", "möchte"],
          rows: [
            ["ich", "kann", "muss", "darf", "soll", "will", "möchte"],
            ["du", "kannst", "musst", "darfst", "sollst", "willst", "möchtest"],
            ["er/sie/es", "kann", "muss", "darf", "soll", "will", "möchte"],
            ["wir", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
            ["ihr", "könnt", "müsst", "dürft", "sollt", "wollt", "möchtet"],
            ["sie/Sie", "können", "müssen", "dürfen", "sollen", "wollen", "möchten"],
          ],
        },
      ],
      examples: [
        ["Hier darf man nicht rauchen.", "Aqui é proibido fumar."],
        ["Du musst morgen nicht arbeiten.", "Você não precisa trabalhar amanhã."],
        ["Der Arzt sagt, ich soll mehr schlafen.", "O médico diz que eu devo dormir mais."],
      ],
      traps: [
        "*Ich will* não é \"eu vou\" (futuro) como em inglês *I will* — é \"eu quero\".",
        "O verbo principal fica no **infinitivo no fim**: *Ich kann spreche Deutsch* → **Ich kann Deutsch sprechen**.",
      ],
    },
    exercises: [
      { type: "gap", q: "Er ___ sehr gut schwimmen. (können)", answer: ["kann"], explain: "können: ich kann, er kann (sem terminação)." },
      { type: "gap", q: "Du ___ hier nicht rauchen. (dürfen)", answer: ["darfst"], explain: "dürfen com du: darfst. nicht dürfen = proibido." },
      { type: "mc", q: "Morgen ist Feiertag. Du ___ nicht arbeiten.", pt: "Amanhã é feriado: você não precisa trabalhar.", options: ["darfst", "musst", "sollst"], answer: 1, explain: "Não precisar = nicht müssen." },
      { type: "mc", q: "Im Krankenhaus ___ man nicht rauchen.", pt: "No hospital é proibido fumar.", options: ["muss", "darf", "will"], answer: 1, explain: "Proibição = nicht dürfen." },
      { type: "gap", q: "___ du mitkommen? (wollen)", answer: ["Willst"], explain: "wollen com du: willst." },
      { type: "order", answer: "Ich möchte einen Kaffee trinken.", alt: ["Einen Kaffee möchte ich trinken."], explain: "Modal na posição 2, infinitivo no final." },
      { type: "gap", q: "Der Arzt sagt, ich ___ mehr Wasser trinken. (sollen)", answer: ["soll"], explain: "Recomendação de outra pessoa = sollen: ich soll." },
      { type: "fix", q: "Ich kann spreche Deutsch.", answer: ["Ich kann Deutsch sprechen."], explain: "Depois do modal, o verbo principal vai no infinitivo para o final." },
      { type: "gap", q: "Wir ___ heute lange arbeiten. (müssen)", answer: ["müssen"], explain: "müssen com wir: müssen." },
      { type: "mc", q: "Ich ___ keine Tomaten.", pt: "Não gosto de tomate.", options: ["mag", "möchte", "will"], answer: 0, explain: "Gostar = mögen: ich mag." },
    ],
  },

  {
    id: "possessivos",
    level: "A1",
    title: "Possessivos (mein, dein, sein, ihr...)",
    lesson: {
      intro: "Os possessivos dependem de QUEM possui e recebem as mesmas terminações de ein/kein.",
      rules: [
        "ich → **mein**, du → **dein**, er/es → **sein**, sie (ela) → **ihr**, wir → **unser**, ihr → **euer**, sie (eles) → **ihr**, Sie → **Ihr**.",
        "A terminação segue o substantivo possuído, como *ein*: mein Vater, mein**e** Mutter, mein Kind, mein**e** Eltern; acusativo masculino mein**en**; dativo mein**em**/mein**er**/mein**em**/mein**en**.",
        "**sein × ihr**: depende do possuidor! Peter und **seine** Frau; Maria und **ihr** Mann.",
        "*euer* perde o segundo e quando recebe terminação: **eure** Mutter, **euren** Vater.",
      ],
      tables: [
        {
          caption: "Terminações (iguais às de ein/kein)",
          head: ["", "Masc.", "Fem.", "Neutro", "Plural"],
          rows: [
            ["Nom.", "mein", "meine", "mein", "meine"],
            ["Akk.", "meinen", "meine", "mein", "meine"],
            ["Dat.", "meinem", "meiner", "meinem", "meinen"],
          ],
        },
      ],
      examples: [
        ["Maria sucht ihren Schlüssel.", "Maria procura a chave dela."],
        ["Peter ruft seine Mutter an.", "Peter liga para a mãe dele."],
        ["Kinder, wo sind eure Jacken?", "Crianças, onde estão os casacos de vocês?"],
      ],
      traps: [
        "Em português, \"seu/sua\" concorda com o objeto; em alemão, a **escolha entre sein e ihr** depende do possuidor e só a **terminação** concorda com o objeto.",
        "*Ihr* (maiúsculo) = do senhor/da senhora; *ihr* (minúsculo) = dela ou deles.",
      ],
    },
    exercises: [
      { type: "mc", q: "Maria sucht ___ Schlüssel.", options: ["seinen", "ihren", "ihre"], answer: 1, explain: "Possuidora feminina → ihr-; der Schlüssel no acusativo → ihren." },
      { type: "mc", q: "Peter liebt ___ Frau.", options: ["seine", "ihre", "sein"], answer: 0, explain: "Possuidor masculino → sein-; die Frau → seine." },
      { type: "gap", q: "Das ist ___ Auto. (wir)", answer: ["unser"], explain: "wir → unser; das Auto (neutro, nominativo) sem terminação." },
      { type: "gap", q: "Wo ist ___ Mutter? (ihr — vocês)", answer: ["eure"], explain: "euer + -e perde o e: eure." },
      { type: "gap", q: "Ich rufe ___ Vater an. (ich)", answer: ["meinen"], explain: "der Vater, objeto direto → meinen." },
      { type: "mc", q: "Herr Schmidt, ist das ___ Koffer?", options: ["Ihr", "ihr", "sein"], answer: 0, explain: "Forma de cortesia (Sie) → Ihr, com maiúscula." },
      { type: "fix", q: "Die Kinder spielen mit seinem Hund.", pt: "O cachorro é das crianças.", answer: ["Die Kinder spielen mit ihrem Hund."], explain: "Possuidor no plural (die Kinder) → ihr-; mit + dativo masculino → ihrem." },
      { type: "gap", q: "Anna besucht ___ Eltern. (ela)", answer: ["ihre"], explain: "Possuidora feminina → ihr-; plural no acusativo → ihre." },
    ],
  },

  {
    id: "dativ",
    level: "A2",
    title: "Dativo (objeto indireto)",
    lesson: {
      intro: "O dativo marca o objeto indireto (a quem? = wem?) e aparece depois de vários verbos e preposições.",
      rules: [
        "Artigos no dativo: **dem** (masc.), **der** (fem.), **dem** (neutro), **den + -n** no plural (den Kinder**n**).",
        "Indefinido: **einem**, **einer**, **einem**.",
        "Pronomes: **mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen**.",
        "Verbos com dois objetos: geben, schenken, zeigen, erklären, bringen — **pessoa no dativo, coisa no acusativo**: Ich gebe **dem Kind** (D) **einen Ball** (A).",
        "Verbos que pedem **só dativo**: helfen, danken, gefallen, gehören, antworten, gratulieren, schmecken, passen, fehlen, folgen.",
        "Expressões: Mir ist kalt. Wie geht es dir? Das tut mir leid.",
        "Ordem: dois substantivos → dativo antes do acusativo; se o acusativo for pronome, ele vem antes: Ich gebe **es dem Kind**.",
      ],
      tables: [
        {
          caption: "Artigos e pronomes no dativo",
          head: ["Masc.", "Fem.", "Neutro", "Plural"],
          rows: [
            ["dem / einem", "der / einer", "dem / einem", "den ...-n"],
          ],
        },
        {
          caption: "Pronomes pessoais",
          head: ["Nom.", "ich", "du", "er", "sie", "es", "wir", "ihr", "sie/Sie"],
          rows: [
            ["Akk.", "mich", "dich", "ihn", "sie", "es", "uns", "euch", "sie/Sie"],
            ["Dat.", "mir", "dir", "ihm", "ihr", "ihm", "uns", "euch", "ihnen/Ihnen"],
          ],
        },
      ],
      examples: [
        ["Ich helfe meiner Mutter.", "Eu ajudo minha mãe."],
        ["Das Kleid gefällt mir.", "Eu gosto do vestido. (lit.: o vestido me agrada)"],
        ["Er schenkt seiner Frau Blumen.", "Ele dá flores de presente à esposa."],
      ],
      traps: [
        "*helfen* pede dativo, ao contrário do português (\"ajudar alguém\"): Kannst du **mir** helfen?",
        "Com *gefallen* o sujeito é a coisa: *Ich gefalle das Kleid* está errado → **Das Kleid gefällt mir**.",
      ],
    },
    exercises: [
      { type: "gap", q: "Ich helfe ___ Mann. (der)", answer: ["dem"], explain: "helfen + dativo; der Mann → dem Mann." },
      { type: "gap", q: "Das Buch gehört ___. (ich)", answer: ["mir"], explain: "gehören + dativo: mir." },
      { type: "gap", q: "Wir danken ___ für die Hilfe. (Sie)", answer: ["Ihnen"], explain: "danken + dativo; Sie → Ihnen." },
      { type: "gap", q: "Er schenkt ___ Frau Blumen. (seine)", answer: ["seiner"], explain: "Quem recebe vai no dativo; feminino → seiner." },
      { type: "gap", q: "Ich gebe ___ Kindern Schokolade. (die)", answer: ["den"], explain: "Dativo plural: den + substantivo com -n (Kindern)." },
      { type: "mc", q: "Gefällt ___ das Kleid?", options: ["dich", "dir", "du"], answer: 1, explain: "gefallen + dativo: dir." },
      { type: "mc", q: "Wie geht es ___?", pt: "Como ele está?", options: ["ihn", "ihm", "er"], answer: 1, explain: "Expressão com dativo: es geht ihm gut." },
      { type: "fix", q: "Kannst du mich helfen?", answer: ["Kannst du mir helfen?"], explain: "helfen pede dativo: mir." },
      { type: "mc", q: "", pt: "Qual ordem está correta?", options: ["Ich gebe dem Lehrer es.", "Ich gebe es dem Lehrer.", "Ich gebe es den Lehrer."], answer: 1, explain: "Pronome no acusativo (es) vem antes do dativo; der Lehrer → dem Lehrer." },
      { type: "gap", q: "Die Suppe schmeckt ___ nicht. (wir)", answer: ["uns"], explain: "schmecken + dativo: uns." },
    ],
  },

  {
    id: "preposicoes",
    level: "A2",
    title: "Preposições com acusativo e com dativo",
    lesson: {
      intro: "Cada preposição exige um caso. Algumas pedem sempre acusativo, outras sempre dativo.",
      rules: [
        "Sempre **acusativo**: **durch, für, gegen, ohne, um** (memorize: \"DOGFU\").",
        "Sempre **dativo**: **aus, bei, mit, nach, seit, von, zu** (e gegenüber).",
        "Contrações: zu dem → **zum**, zu der → **zur**, bei dem → **beim**, von dem → **vom**.",
        "Direção: **nach** + cidades/países sem artigo e *nach Hause*; **zu** + pessoas, lugares e eventos (zum Arzt, zur Schule); **in** + países com artigo (in die Schweiz).",
        "Estar em casa = **zu Hause**; ir para casa = **nach Hause**.",
        "**seit** + dativo + presente = \"há (tanto tempo)\" para algo que continua: Ich wohne **seit** zwei Jahr**en** hier.",
      ],
      tables: [
        {
          caption: "Preposições de caso fixo",
          head: ["Acusativo", "Dativo"],
          rows: [
            ["durch (através de)", "aus (de, procedência)"],
            ["für (para, por)", "bei (em, junto a)"],
            ["gegen (contra)", "mit (com)"],
            ["ohne (sem)", "nach (para, depois de)"],
            ["um (em volta de, às)", "seit (desde, há)"],
            ["", "von (de) · zu (para)"],
          ],
        },
      ],
      examples: [
        ["Das Geschenk ist für meinen Vater.", "O presente é para meu pai."],
        ["Ich fahre mit dem Bus zur Arbeit.", "Vou de ônibus para o trabalho."],
        ["Sie kommt aus der Türkei.", "Ela vem da Turquia."],
      ],
      traps: [
        "*seit* usa **presente** em alemão: Ich lerne **seit** einem Jahr Deutsch (e não *habe gelernt*).",
        "\"Ir ao médico\" = **zum** Arzt gehen (não *nach dem Arzt*).",
      ],
    },
    exercises: [
      { type: "gap", q: "Das Geschenk ist für ___ Vater. (mein)", answer: ["meinen"], explain: "für + acusativo; der Vater → meinen." },
      { type: "gap", q: "Ich fahre mit ___ Bus. (der)", answer: ["dem"], explain: "mit + dativo; der Bus → dem." },
      { type: "gap", q: "Er kommt aus ___ Schweiz. (die)", answer: ["der"], explain: "aus + dativo; die Schweiz → der Schweiz." },
      { type: "mc", q: "Ich gehe ___ Arzt.", options: ["zum", "zur", "nach"], answer: 0, explain: "Pessoas/lugares: zu + dem Arzt → zum." },
      { type: "mc", q: "Wir fahren morgen ___ Berlin.", options: ["zu", "nach", "in"], answer: 1, explain: "Cidades sem artigo: nach." },
      { type: "gap", q: "Ich lerne seit drei ___ Deutsch. (Jahr, plural)", answer: ["Jahren"], explain: "seit + dativo plural: Jahre → Jahren." },
      { type: "gap", q: "Wir gehen durch ___ Park. (der)", answer: ["den"], explain: "durch + acusativo; der Park → den." },
      { type: "mc", q: "Am Sonntag bin ich immer ___ Hause.", options: ["nach", "zu", "bei"], answer: 1, explain: "Estar em casa = zu Hause; ir para casa = nach Hause." },
      { type: "fix", q: "Ich wohne hier seit zwei Jahre.", answer: ["Ich wohne hier seit zwei Jahren."], explain: "seit pede dativo; no dativo plural o substantivo ganha -n: Jahren." },
      { type: "gap", q: "Ohne ___ kann ich nicht leben. (du)", answer: ["dich"], explain: "ohne + acusativo: dich." },
    ],
  },

  {
    id: "wechsel",
    level: "A2",
    title: "Preposições de duas vias (Wo? × Wohin?)",
    lesson: {
      intro: "Nove preposições de lugar pedem dativo OU acusativo, conforme haja ou não deslocamento para um destino.",
      rules: [
        "As nove: **an, auf, hinter, in, neben, über, unter, vor, zwischen**.",
        "**Wo?** (onde? — localização, sem mudança de lugar) → **dativo**: Das Buch liegt auf **dem** Tisch.",
        "**Wohin?** (para onde? — movimento até um destino) → **acusativo**: Ich lege das Buch auf **den** Tisch.",
        "Pares de verbos: **stellen/stehen, legen/liegen, setzen/sitzen, hängen/hängen**. O de ação (colocar) usa acusativo; o de posição (estar) usa dativo.",
        "Contrações: in dem → **im**, in das → **ins**, an dem → **am**, an das → **ans**, auf das → **aufs**.",
      ],
      tables: [
        {
          caption: "Wo? (dativo) × Wohin? (acusativo)",
          head: ["Wohin? → Akk.", "Wo? → Dat."],
          rows: [
            ["Ich stelle die Vase auf den Tisch.", "Die Vase steht auf dem Tisch."],
            ["Ich lege das Handy auf das Sofa.", "Das Handy liegt auf dem Sofa."],
            ["Ich hänge das Bild an die Wand.", "Das Bild hängt an der Wand."],
            ["Wir gehen ins Kino.", "Wir sind im Kino."],
          ],
        },
      ],
      examples: [
        ["Die Katze schläft unter dem Bett.", "O gato dorme debaixo da cama."],
        ["Die Katze läuft unter das Bett.", "O gato corre para debaixo da cama."],
        ["Setz dich neben mich!", "Senta do meu lado!"],
      ],
      traps: [
        "Movimento **dentro** do mesmo lugar é *Wo?* (dativo): Die Kinder laufen **im** Park (correm dentro do parque).",
        "*sich setzen* é movimento (acusativo); *sitzen* é posição (dativo): Ich setze mich auf **den** Stuhl / Ich sitze auf **dem** Stuhl.",
      ],
    },
    exercises: [
      { type: "mc", q: "Das Buch liegt auf ___ Tisch.", options: ["den", "dem", "der"], answer: 1, explain: "liegen = posição (Wo?) → dativo: dem Tisch." },
      { type: "mc", q: "Ich lege das Buch auf ___ Tisch.", options: ["den", "dem", "der"], answer: 0, explain: "legen = movimento até o destino (Wohin?) → acusativo: den Tisch." },
      { type: "mc", q: "Wir gehen heute ___ Kino.", options: ["im", "ins", "in"], answer: 1, explain: "Direção (Wohin?) → in das → ins." },
      { type: "mc", q: "Wir sind heute ___ Kino.", options: ["im", "ins", "in"], answer: 0, explain: "Localização (Wo?) → in dem → im." },
      { type: "gap", q: "Das Bild hängt an ___ Wand. (die)", answer: ["der"], explain: "hängen (intransitivo, posição) → dativo: der Wand." },
      { type: "gap", q: "Ich hänge das Bild an ___ Wand. (die)", answer: ["die"], explain: "hängen (transitivo, ação) → acusativo: die Wand." },
      { type: "mc", q: "Die Katze springt ___ Sofa.", pt: "O gato pula para cima do sofá.", options: ["aufs", "auf dem", "auf den"], answer: 0, explain: "Movimento até o destino → acusativo neutro: auf das → aufs." },
      { type: "mc", q: "Die Kinder spielen ___ Garten.", options: ["in den", "im", "ins"], answer: 1, explain: "Ação dentro do lugar, sem destino → dativo: im Garten." },
      { type: "mc", q: "Stell die Flasche bitte ___ Kühlschrank!", options: ["im", "in den", "in dem"], answer: 1, explain: "stellen (Wohin?) → acusativo: in den Kühlschrank." },
      { type: "fix", q: "Ich setze mich auf dem Stuhl.", answer: ["Ich setze mich auf den Stuhl."], explain: "sich setzen é movimento → acusativo: auf den Stuhl." },
    ],
  },

  {
    id: "perfekt",
    level: "A2",
    title: "Perfekt (passado falado)",
    lesson: {
      intro: "O Perfekt é o passado mais usado na fala: auxiliar haben ou sein + particípio II no final.",
      rules: [
        "Estrutura: **haben/sein** conjugado (posição 2) + **Partizip II** (final): Ich **habe** Pizza **gegessen**.",
        "Regulares: **ge- + radical + -t**: gemacht, gekauft, gearbeitet.",
        "Fortes: **ge- + radical (muitas vezes com outra vogal) + -en**: gesprochen, getrunken, geschrieben, gegangen.",
        "Mistos: gebracht, gedacht, gewusst, gekannt, genannt.",
        "Sem ge-: verbos em **-ieren** (studiert, telefoniert) e com **prefixo inseparável** (besucht, verstanden, erklärt).",
        "Usa-se **sein** com: deslocamento de A para B (gehen, fahren, fliegen, kommen, laufen), mudança de estado (aufwachen, einschlafen, sterben, werden, wachsen) e **sein, bleiben, passieren**. Todo o resto — incluindo reflexivos — usa **haben**.",
      ],
      tables: [
        {
          caption: "Exemplos de particípios",
          head: ["Infinitivo", "Partizip II", "Auxiliar"],
          rows: [
            ["machen", "gemacht", "haben"],
            ["arbeiten", "gearbeitet", "haben"],
            ["lesen", "gelesen", "haben"],
            ["fahren", "gefahren", "sein"],
            ["bleiben", "geblieben", "sein"],
            ["studieren", "studiert", "haben"],
            ["verstehen", "verstanden", "haben"],
            ["aufwachen", "aufgewacht", "sein"],
          ],
        },
      ],
      examples: [
        ["Wir sind gestern nach Hamburg gefahren.", "Ontem fomos para Hamburgo."],
        ["Ich habe das nicht gewusst.", "Eu não sabia disso."],
        ["Was ist passiert?", "O que aconteceu?"],
      ],
      traps: [
        "*Ich habe gegangen* é erro clássico: deslocamento usa **sein** → Ich **bin** gegangen.",
        "*schlafen* não é mudança de estado (usa haben); *einschlafen* (adormecer) é (usa sein).",
      ],
    },
    exercises: [
      { type: "mc", q: "Wir ___ gestern nach Hamburg gefahren.", options: ["haben", "sind", "waren"], answer: 1, explain: "fahren = deslocamento de A para B → sein." },
      { type: "mc", q: "Ich ___ lange geschlafen.", options: ["habe", "bin"], answer: 0, explain: "schlafen não indica deslocamento nem mudança de estado → haben." },
      { type: "gap", q: "Er hat das Buch schon ___. (lesen)", answer: ["gelesen"], explain: "lesen é forte: gelesen." },
      { type: "gap", q: "Sie hat in Wien Medizin ___. (studieren)", answer: ["studiert"], explain: "Verbos em -ieren não recebem ge-: studiert." },
      { type: "gap", q: "Was ist ___? (passieren)", answer: ["passiert"], explain: "passieren: -ieren sem ge-, e usa sein." },
      { type: "gap", q: "Ich habe dich nicht ___. (verstehen)", answer: ["verstanden"], explain: "ver- é inseparável: sem ge- → verstanden." },
      { type: "mc", q: "Wann ___ du heute aufgewacht?", options: ["hast", "bist"], answer: 1, explain: "aufwachen = mudança de estado → sein." },
      { type: "gap", q: "Ich habe ihm einen Brief ___. (schreiben)", answer: ["geschrieben"], explain: "schreiben – schrieb – geschrieben." },
      { type: "fix", q: "Ich habe nach Hause gegangen.", answer: ["Ich bin nach Hause gegangen."], explain: "gehen (deslocamento) forma o Perfekt com sein." },
      { type: "gap", q: "Wir sind den ganzen Tag zu Hause ___. (bleiben)", answer: ["geblieben"], explain: "bleiben – blieb – ist geblieben (usa sein, apesar de não haver movimento)." },
      { type: "gap", q: "Das habe ich nicht ___. (wissen)", answer: ["gewusst"], explain: "wissen é misto: gewusst." },
    ],
  },

  {
    id: "subordinadas",
    level: "A2",
    title: "Orações subordinadas (weil, dass, wenn, ob)",
    lesson: {
      intro: "Na oração subordinada, o verbo conjugado vai para o FINAL.",
      rules: [
        "Conjunções subordinativas — **weil, dass, wenn, ob, obwohl, als, damit, bevor, nachdem, während, bis, seit(dem), falls** — mandam o verbo conjugado para o **fim**.",
        "Sempre há **vírgula** entre a principal e a subordinada.",
        "Se a subordinada vem primeiro, ela ocupa a **posição 1**; o verbo da principal vem **logo depois da vírgula**: Wenn ich Zeit habe, **komme** ich.",
        "Com dois verbos, o **conjugado é o último**: ..., weil ich arbeiten **muss** / ..., weil ich gearbeitet **habe**.",
        "**ob** = se (pergunta indireta de sim/não); **wenn** = se (condição) ou quando.",
        "Perguntas indiretas com W-palavra seguem a mesma regra: Ich weiß nicht, wo er **wohnt**.",
      ],
      tables: [
        {
          caption: "Principal × Subordinada",
          head: ["Principal", "Subordinada (verbo no fim)"],
          rows: [
            ["Ich bleibe zu Hause,", "weil ich krank bin."],
            ["Er sagt,", "dass er keine Zeit hat."],
            ["Ich weiß nicht,", "ob sie heute kommt."],
            ["Ich bin müde,", "weil ich lange gearbeitet habe."],
          ],
        },
      ],
      examples: [
        ["Wenn es regnet, bleibe ich zu Hause.", "Se chover, fico em casa."],
        ["Kannst du mir sagen, wo der Bahnhof ist?", "Você pode me dizer onde fica a estação?"],
        ["Obwohl es kalt ist, gehen wir spazieren.", "Embora esteja frio, vamos passear."],
      ],
      traps: [
        "*weil ich bin krank* (ordem de oração principal) é um erro muito comum → **weil ich krank bin**.",
        "Depois da subordinada inicial vem **verbo + sujeito**: *Wenn ich Zeit habe, ich komme* → **Wenn ich Zeit habe, komme ich**.",
      ],
    },
    exercises: [
      { type: "order", answer: "Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.", alt: ["Weil ich in Berlin arbeiten möchte, lerne ich Deutsch."], explain: "weil manda o verbo conjugado (möchte) para o final." },
      { type: "fix", q: "Ich bleibe zu Hause, weil ich bin krank.", answer: ["Ich bleibe zu Hause, weil ich krank bin."], explain: "Na subordinada com weil o verbo vai para o fim." },
      { type: "mc", q: "Ich weiß nicht, ___ er heute kommt.", options: ["dass", "ob", "wenn"], answer: 1, explain: "Pergunta indireta de sim/não = ob." },
      { type: "mc", q: "Wenn es regnet, ___", options: ["ich bleibe zu Hause.", "bleibe ich zu Hause.", "ich zu Hause bleibe."], answer: 1, explain: "A subordinada ocupa a posição 1: depois vem o verbo da principal e então o sujeito." },
      { type: "order", answer: "Kannst du mir sagen, wo der Bahnhof ist?", explain: "Pergunta indireta: W-palavra + verbo no final (ist)." },
      { type: "fix", q: "Er sagt, dass er hat keine Zeit.", answer: ["Er sagt, dass er keine Zeit hat."], explain: "dass manda o verbo para o final." },
      { type: "mc", q: "Ich bin müde, weil ich gestern lange ___", options: ["gearbeitet habe.", "habe gearbeitet.", "gearbeitet."], answer: 0, explain: "Com dois verbos na subordinada, o conjugado (habe) é o último." },
      { type: "gap", q: "Ich hoffe, ___ du bald gesund wirst.", pt: "que", answer: ["dass"], explain: "\"que\" introduzindo oração = dass." },
      { type: "order", answer: "Obwohl es kalt ist, gehen wir spazieren.", alt: ["Wir gehen spazieren, obwohl es kalt ist."], explain: "obwohl é subordinativa: verbo no fim; se vem antes, a principal começa pelo verbo." },
    ],
  },

  {
    id: "conectores",
    level: "A2",
    title: "Conectores: denn, weil, deshalb, trotzdem",
    lesson: {
      intro: "Conectores com o mesmo sentido podem exigir três ordens diferentes. O que decide é o tipo do conector.",
      rules: [
        "**Posição 0** (não mudam nada): und, aber, oder, **denn**, sondern → Ich bleibe zu Hause, **denn ich bin** krank.",
        "**Advérbios** (ocupam a posição 1 → verbo logo em seguida): **deshalb/deswegen/darum** (por isso), **trotzdem** (mesmo assim), dann, danach, außerdem, sonst → Ich bin krank, **deshalb bleibe ich** zu Hause.",
        "**Subordinativos** (verbo no fim): **weil** (porque), **obwohl** (embora) → ..., **weil ich krank bin**.",
        "Causa: weil / denn. Consequência: deshalb. Contraste: obwohl (subordinada) / trotzdem (advérbio).",
      ],
      tables: [
        {
          caption: "Mesma ideia, três estruturas",
          head: ["Conector", "Tipo", "Exemplo"],
          rows: [
            ["denn", "posição 0", "..., denn ich bin krank."],
            ["weil", "subordinativo", "..., weil ich krank bin."],
            ["deshalb", "advérbio (pos. 1)", "Ich bin krank, deshalb bleibe ich zu Hause."],
            ["obwohl", "subordinativo", "Obwohl ich krank bin, arbeite ich."],
            ["trotzdem", "advérbio (pos. 1)", "Ich bin krank, trotzdem arbeite ich."],
          ],
        },
      ],
      examples: [
        ["Es regnet, trotzdem gehen wir spazieren.", "Está chovendo, mesmo assim vamos passear."],
        ["Ich habe Hunger, deshalb esse ich jetzt.", "Estou com fome, por isso vou comer agora."],
        ["Ich komme nicht, denn ich habe keine Zeit.", "Não vou, pois não tenho tempo."],
      ],
      traps: [
        "*denn* e *weil* significam o mesmo, mas *denn* não mexe no verbo e *weil* manda o verbo para o fim.",
        "*deshalb* e *trotzdem* causam inversão: **deshalb gehe ich** (não *deshalb ich gehe*).",
      ],
    },
    exercises: [
      { type: "mc", q: "Ich gehe nicht zur Arbeit, denn ___", options: ["ich bin krank.", "bin ich krank.", "ich krank bin."], answer: 0, explain: "denn está na posição 0: ordem normal." },
      { type: "mc", q: "Ich bin krank, deshalb ___", options: ["ich gehe nicht zur Arbeit.", "gehe ich nicht zur Arbeit.", "ich nicht zur Arbeit gehe."], answer: 1, explain: "deshalb ocupa a posição 1: verbo vem logo depois." },
      { type: "mc", q: "Es regnet, trotzdem ___", options: ["wir gehen spazieren.", "gehen wir spazieren.", "wir spazieren gehen."], answer: 1, explain: "trotzdem é advérbio (posição 1) → inversão." },
      { type: "mc", q: "Ich gehe nicht zur Arbeit, weil ___", options: ["ich bin krank.", "bin ich krank.", "ich krank bin."], answer: 2, explain: "weil é subordinativo: verbo no final." },
      { type: "gap", q: "Er hat viel gelernt, ___ hat er die Prüfung nicht bestanden.", pt: "mesmo assim", answer: ["trotzdem"], explain: "Contraste com advérbio na posição 1 = trotzdem." },
      { type: "gap", q: "Ich habe Hunger, ___ esse ich jetzt.", pt: "por isso", answer: ["deshalb", "deswegen", "darum"], explain: "Consequência = deshalb/deswegen/darum, seguido do verbo." },
      { type: "fix", q: "Ich komme nicht, denn habe ich keine Zeit.", answer: ["Ich komme nicht, denn ich habe keine Zeit."], explain: "denn não provoca inversão: sujeito + verbo." },
      { type: "mc", q: "Obwohl er reich ist, ___", options: ["er ist nicht glücklich.", "ist er nicht glücklich.", "er nicht glücklich ist."], answer: 1, explain: "A subordinada inicial ocupa a posição 1: a principal começa pelo verbo." },
    ],
  },

  {
    id: "reflexivos",
    level: "A2",
    title: "Verbos reflexivos",
    lesson: {
      intro: "Verbos reflexivos usam um pronome que se refere ao próprio sujeito — e muitos não são reflexivos em português.",
      rules: [
        "Pronomes no **acusativo**: mich, dich, **sich**, uns, euch, sich.",
        "Pronomes no **dativo**: **mir, dir**, sich, uns, euch, sich (só ich e du mudam).",
        "Usa-se o **dativo** quando já existe outro objeto direto: Ich wasche **mich** × Ich wasche **mir** die Hände.",
        "Reflexivos comuns: sich freuen (auf/über), sich beeilen, sich erinnern an, sich interessieren für, sich fühlen, sich setzen, sich ärgern, sich erkälten, sich ausruhen, sich (D) etwas vorstellen (imaginar).",
        "Posição: logo após o verbo conjugado (ou após o sujeito, na inversão/subordinada): Heute freue ich **mich**; ..., weil er **sich** beeilt.",
        "O Perfekt dos reflexivos usa **haben**: Ich **habe mich** gefreut.",
      ],
      tables: [
        {
          caption: "Pronomes reflexivos",
          head: ["", "ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"],
          rows: [
            ["Akk.", "mich", "dich", "sich", "uns", "euch", "sich"],
            ["Dat.", "mir", "dir", "sich", "uns", "euch", "sich"],
          ],
        },
      ],
      examples: [
        ["Ich freue mich auf das Wochenende.", "Estou ansioso(a) pelo fim de semana."],
        ["Ich putze mir die Zähne.", "Eu escovo os dentes."],
        ["Er hat sich erkältet.", "Ele se resfriou."],
      ],
      traps: [
        "Muitos são reflexivos só em alemão: sich beeilen (apressar-se), sich ausruhen (descansar), sich freuen (alegrar-se).",
        "Partes do corpo: *Ich wasche meine Hände* soa estranho; o natural é **Ich wasche mir die Hände**.",
      ],
    },
    exercises: [
      { type: "gap", q: "Ich freue ___ auf das Wochenende.", answer: ["mich"], explain: "sich freuen, sem outro objeto → acusativo: mich." },
      { type: "gap", q: "Du musst ___ beeilen!", answer: ["dich"], explain: "sich beeilen → du: dich." },
      { type: "gap", q: "Ich putze ___ die Zähne.", answer: ["mir"], explain: "Já há objeto direto (die Zähne) → reflexivo no dativo: mir." },
      { type: "gap", q: "Wir interessieren ___ für Kunst.", answer: ["uns"], explain: "sich interessieren für → wir: uns." },
      { type: "mc", q: "Kannst du ___ das vorstellen?", options: ["dich", "dir", "sich"], answer: 1, explain: "sich (D) etwas vorstellen (imaginar): o objeto é 'das', o reflexivo vai no dativo." },
      { type: "mc", q: "Er hat ___ erkältet.", options: ["sich", "ihn", "ihm"], answer: 0, explain: "Reflexivo de 3ª pessoa = sich." },
      { type: "fix", q: "Ich habe gefreut mich.", answer: ["Ich habe mich gefreut."], explain: "O reflexivo fica logo após o auxiliar; o particípio vai para o final." },
      { type: "gap", q: "Setzt ___ bitte! (ihr)", answer: ["euch"], explain: "Imperativo de ihr: Setzt euch!" },
      { type: "mc", q: "Ich wasche ___ die Haare.", options: ["mich", "mir", "sich"], answer: 1, explain: "Com objeto direto (die Haare) o reflexivo vai no dativo." },
    ],
  },

  {
    id: "comparativo",
    level: "A2",
    title: "Comparativo e superlativo",
    lesson: {
      intro: "Comparativo com -er + als; superlativo com am ...-sten ou der/die/das ...-ste.",
      rules: [
        "Comparativo: adjetivo + **-er** + **als**: Berlin ist größ**er als** München.",
        "Igualdade: **so ... wie**: Er ist **so** groß **wie** ich.",
        "Superlativo predicativo: **am** + adjetivo + **-sten**: Er läuft **am schnellsten**. Atributivo: der/die/das + **-ste**: der schnell**ste** Läufer.",
        "Monossílabos com a, o, u costumam ganhar **umlaut**: alt – älter – am ältesten; jung – jünger; groß – größer; kurz – kürzer.",
        "Depois de -d, -t, -s, -ß, -z, o superlativo leva **-esten**: am ältesten, am kürzesten (exceção: am größten).",
        "Irregulares: **gut – besser – am besten**; **viel – mehr – am meisten**; **gern – lieber – am liebsten**; hoch – höher – am höchsten; nah – näher – am nächsten.",
        "Antes de substantivo, o comparativo também declina: ein größer**es** Haus.",
      ],
      tables: [
        {
          caption: "Irregulares",
          head: ["Positivo", "Comparativo", "Superlativo"],
          rows: [
            ["gut", "besser", "am besten"],
            ["viel", "mehr", "am meisten"],
            ["gern", "lieber", "am liebsten"],
            ["hoch", "höher", "am höchsten"],
            ["nah", "näher", "am nächsten"],
            ["groß", "größer", "am größten"],
          ],
        },
      ],
      examples: [
        ["Mein Bruder ist älter als ich.", "Meu irmão é mais velho que eu."],
        ["Ich trinke lieber Tee als Kaffee.", "Prefiro chá a café."],
        ["Das ist das beste Restaurant der Stadt.", "Este é o melhor restaurante da cidade."],
      ],
      traps: [
        "Nada de *mehr intelligent*: o alemão sempre usa a terminação → **intelligenter**.",
        "Comparação de desigualdade = **als**; de igualdade = **wie**. *größer wie* é coloquial e considerado erro.",
      ],
    },
    exercises: [
      { type: "gap", q: "Mein Bruder ist ___ als ich. (alt)", answer: ["älter"], explain: "alt → älter (monossílabo com umlaut)." },
      { type: "mc", q: "Er ist so groß ___ sein Vater.", options: ["als", "wie", "dann"], answer: 1, explain: "Igualdade: so ... wie." },
      { type: "mc", q: "Berlin ist größer ___ München.", options: ["als", "wie"], answer: 0, explain: "Comparativo de superioridade: als." },
      { type: "gap", q: "Ich trinke ___ Tee als Kaffee. (gern)", answer: ["lieber"], explain: "gern – lieber – am liebsten." },
      { type: "gap", q: "Das ist das ___ Essen der Welt! (gut)", answer: ["beste"], explain: "gut – besser – best-; das + -e: das beste Essen." },
      { type: "gap", q: "Wer läuft am ___? (schnell)", answer: ["schnellsten"], explain: "Superlativo predicativo: am schnellsten." },
      { type: "gap", q: "Im Winter sind die Tage ___. (kurz)", answer: ["kürzer"], explain: "kurz → kürzer (com umlaut)." },
      { type: "mc", q: "Wer hat ___ Geld?", pt: "mais dinheiro", options: ["mehr", "mehrer", "vieler"], answer: 0, explain: "viel – mehr – am meisten; mehr não declina." },
      { type: "fix", q: "Sie ist mehr intelligent als er.", answer: ["Sie ist intelligenter als er."], explain: "O comparativo é sempre formado com -er, nunca com 'mehr' + adjetivo." },
    ],
  },

  {
    id: "adjetivos",
    level: "A2",
    title: "Declinação dos adjetivos",
    lesson: {
      intro: "Antes do substantivo, o adjetivo recebe terminações que dependem do artigo, do gênero e do caso.",
      rules: [
        "Depois de **sein/werden/bleiben** o adjetivo **não declina**: Der Wein ist **rot**.",
        "**Após der/die/das** (e dieser, jeder, welcher): **-e** no nominativo singular (todos os gêneros) e no acusativo feminino/neutro; **-en** em todo o resto.",
        "**Após ein/kein/possessivo**: igual ao anterior, mas onde o artigo não mostra o gênero o adjetivo mostra: **-er** (masc. nom.: ein alt**er** Mann) e **-es** (neutro nom./acus.: ein neu**es** Auto). Plural com kein/mein: **-en**.",
        "**Sem artigo**: o adjetivo assume a terminação do artigo definido: kalt**es** Wasser (das), mit kalt**em** Wasser (dem), gut**er** Wein (der). Exceção: genitivo masc./neutro **-en**.",
        "Truque: alguém precisa \"mostrar\" o caso e o gênero. Se o artigo já mostra, o adjetivo fica com -e/-en; se não mostra, o adjetivo assume a marca.",
      ],
      tables: [
        {
          caption: "Após artigo definido (der, die, das)",
          head: ["", "Masc.", "Fem.", "Neutro", "Plural"],
          rows: [
            ["Nom.", "der alte Mann", "die alte Frau", "das alte Haus", "die alten Leute"],
            ["Akk.", "den alten Mann", "die alte Frau", "das alte Haus", "die alten Leute"],
            ["Dat.", "dem alten Mann", "der alten Frau", "dem alten Haus", "den alten Leuten"],
            ["Gen.", "des alten Mannes", "der alten Frau", "des alten Hauses", "der alten Leute"],
          ],
        },
        {
          caption: "Após artigo indefinido (ein, kein, mein)",
          head: ["", "Masc.", "Fem.", "Neutro", "Plural (keine)"],
          rows: [
            ["Nom.", "ein alter Mann", "eine alte Frau", "ein altes Haus", "keine alten Leute"],
            ["Akk.", "einen alten Mann", "eine alte Frau", "ein altes Haus", "keine alten Leute"],
            ["Dat.", "einem alten Mann", "einer alten Frau", "einem alten Haus", "keinen alten Leuten"],
          ],
        },
        {
          caption: "Sem artigo",
          head: ["", "Masc.", "Fem.", "Neutro", "Plural"],
          rows: [
            ["Nom.", "guter Wein", "frische Milch", "kaltes Wasser", "alte Leute"],
            ["Akk.", "guten Wein", "frische Milch", "kaltes Wasser", "alte Leute"],
            ["Dat.", "gutem Wein", "frischer Milch", "kaltem Wasser", "alten Leuten"],
          ],
        },
      ],
      examples: [
        ["Ich habe einen neuen Job.", "Tenho um emprego novo."],
        ["Mit freundlichen Grüßen", "Atenciosamente (fecho de carta)"],
        ["Wir wohnen in einem kleinen Haus.", "Moramos numa casa pequena."],
      ],
      traps: [
        "No dativo e no genitivo, após qualquer artigo, a terminação é quase sempre **-en**.",
        "Plural com *keine/meine* → **-en** (keine guten Ideen); plural sem artigo → **-e** (gute Ideen).",
      ],
    },
    exercises: [
      { type: "gap", q: "Der ___ Mann wohnt hier. (alt)", answer: ["alte"], explain: "Após der, nominativo singular → -e." },
      { type: "gap", q: "Ich kaufe einen ___ Pullover. (warm)", answer: ["warmen"], explain: "Acusativo masculino após einen → -en." },
      { type: "gap", q: "Das ist ein ___ Auto. (neu)", answer: ["neues"], explain: "ein não mostra o neutro → o adjetivo mostra: -es." },
      { type: "gap", q: "Ich trinke gern ___ Wasser. (kalt)", answer: ["kaltes"], explain: "Sem artigo, o adjetivo assume a marca de 'das' → -es." },
      { type: "gap", q: "Er wohnt in einem ___ Haus. (klein)", answer: ["kleinen"], explain: "Dativo após einem → -en." },
      { type: "gap", q: "Das ist ein ___ Tag! (schön)", answer: ["schöner"], explain: "Nominativo masculino após ein → o adjetivo mostra o gênero: -er." },
      { type: "gap", q: "Mit ___ Grüßen (freundlich)", answer: ["freundlichen"], explain: "Dativo plural sem artigo → -en." },
      { type: "mc", q: "Ich habe keine ___ Ideen.", options: ["gute", "guten", "guter"], answer: 1, explain: "Plural após keine → -en." },
      { type: "gap", q: "Die ___ Frau ist Ärztin. (jung)", answer: ["junge"], explain: "Após die, nominativo singular → -e." },
      { type: "mc", q: "Wir suchen eine ___ Wohnung.", options: ["große", "großen", "großer"], answer: 0, explain: "Acusativo feminino após eine → -e." },
      { type: "fix", q: "Ich habe einen neue Job.", answer: ["Ich habe einen neuen Job."], explain: "Acusativo masculino após einen → -en." },
    ],
  },

  {
    id: "wenn-als",
    level: "A2",
    title: "\"Quando\": als, wenn ou wann?",
    lesson: {
      intro: "O português usa \"quando\" para tudo; o alemão distingue três palavras.",
      rules: [
        "**als**: um evento **único no passado** (ou um período único: als ich Kind war).",
        "**wenn**: presente/futuro (quando ou se) e eventos **repetidos** no passado (immer wenn, jedes Mal wenn).",
        "**wann**: **pergunta** sobre tempo, direta ou indireta: Wann kommst du? / Ich weiß nicht, wann er kommt.",
        "Als e wenn são subordinativos: verbo no fim. Na pergunta indireta com wann, o verbo também vai para o fim.",
      ],
      tables: [
        {
          caption: "Resumo",
          head: ["", "Uma vez", "Várias vezes"],
          rows: [
            ["Passado", "als", "wenn (immer wenn)"],
            ["Presente / futuro", "wenn", "wenn"],
            ["Pergunta", "wann", "wann"],
          ],
        },
      ],
      examples: [
        ["Als ich 18 war, bin ich nach Berlin gezogen.", "Quando eu tinha 18 anos, me mudei para Berlim."],
        ["Wenn ich nach Hause komme, koche ich.", "Quando eu chego em casa, cozinho."],
        ["Weißt du, wann der Film beginnt?", "Você sabe quando o filme começa?"],
      ],
      traps: [
        "Para um fato único no passado, *wenn* está errado: **Als** ich gestern ankam...",
        "Em perguntas use sempre **wann**, nunca *wenn*.",
      ],
    },
    exercises: [
      { type: "mc", q: "___ ich 18 war, bin ich nach Berlin gezogen.", options: ["Wenn", "Als", "Wann"], answer: 1, explain: "Período único no passado → als." },
      { type: "mc", q: "___ ich nach Hause komme, koche ich.", options: ["Wenn", "Als", "Wann"], answer: 0, explain: "Presente/habitual → wenn." },
      { type: "mc", q: "Immer ___ ich ihn besuchte, war er nicht da.", options: ["wenn", "als", "wann"], answer: 0, explain: "Repetição no passado → (immer) wenn." },
      { type: "mc", q: "Weißt du, ___ der Film beginnt?", options: ["wenn", "als", "wann"], answer: 2, explain: "Pergunta indireta sobre tempo → wann." },
      { type: "mc", q: "___ ich ein Kind war, hatte ich einen Hund.", options: ["Wenn", "Als", "Wann"], answer: 1, explain: "A infância é um período único → als." },
      { type: "gap", q: "Ruf mich an, ___ du Zeit hast!", answer: ["wenn"], explain: "Futuro/condição → wenn." },
      { type: "gap", q: "___ beginnt der Kurs?", answer: ["Wann"], explain: "Pergunta direta sobre tempo → wann." },
      { type: "fix", q: "Wenn ich gestern nach Hause kam, war niemand da.", answer: ["Als ich gestern nach Hause kam, war niemand da."], explain: "'gestern' = evento único no passado → als." },
    ],
  },
];
