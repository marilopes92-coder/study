// Índice do conteúdo: tópicos por nível e tabelas de consulta rápida.
import { TOPICS_BASICO } from "./topics-basico.js";
import { TOPICS_AVANCADO } from "./topics-avancado.js";

export const LEVELS = ["A1", "A2", "B1", "B2"];

export const LEVEL_NAMES = {
  A1: "A1 · Base",
  A2: "A2 · Elementar",
  B1: "B1 · Intermediário",
  B2: "B2 · Intermediário superior",
};

export const TOPICS = [...TOPICS_BASICO, ...TOPICS_AVANCADO];

// [infinitivo, presente (er), Präteritum, Partizip II (com auxiliar), tradução]
export const STRONG_VERBS = [
  ["anfangen", "fängt an", "fing an", "hat angefangen", "começar"],
  ["beginnen", "beginnt", "begann", "hat begonnen", "começar"],
  ["bitten", "bittet", "bat", "hat gebeten", "pedir"],
  ["bleiben", "bleibt", "blieb", "ist geblieben", "ficar"],
  ["bringen", "bringt", "brachte", "hat gebracht", "trazer"],
  ["denken", "denkt", "dachte", "hat gedacht", "pensar"],
  ["dürfen", "darf", "durfte", "hat gedurft", "poder (permissão)"],
  ["einladen", "lädt ein", "lud ein", "hat eingeladen", "convidar"],
  ["empfehlen", "empfiehlt", "empfahl", "hat empfohlen", "recomendar"],
  ["essen", "isst", "aß", "hat gegessen", "comer"],
  ["fahren", "fährt", "fuhr", "ist gefahren", "ir (de veículo), dirigir"],
  ["fallen", "fällt", "fiel", "ist gefallen", "cair"],
  ["finden", "findet", "fand", "hat gefunden", "achar, encontrar"],
  ["fliegen", "fliegt", "flog", "ist geflogen", "voar"],
  ["geben", "gibt", "gab", "hat gegeben", "dar"],
  ["gefallen", "gefällt", "gefiel", "hat gefallen", "agradar"],
  ["gehen", "geht", "ging", "ist gegangen", "ir (a pé)"],
  ["gewinnen", "gewinnt", "gewann", "hat gewonnen", "ganhar"],
  ["halten", "hält", "hielt", "hat gehalten", "segurar, parar"],
  ["heißen", "heißt", "hieß", "hat geheißen", "chamar-se"],
  ["helfen", "hilft", "half", "hat geholfen", "ajudar"],
  ["kennen", "kennt", "kannte", "hat gekannt", "conhecer"],
  ["kommen", "kommt", "kam", "ist gekommen", "vir"],
  ["können", "kann", "konnte", "hat gekonnt", "poder, saber"],
  ["laufen", "läuft", "lief", "ist gelaufen", "correr, andar"],
  ["lesen", "liest", "las", "hat gelesen", "ler"],
  ["liegen", "liegt", "lag", "hat gelegen", "estar deitado"],
  ["nehmen", "nimmt", "nahm", "hat genommen", "pegar, tomar"],
  ["rufen", "ruft", "rief", "hat gerufen", "chamar"],
  ["schlafen", "schläft", "schlief", "hat geschlafen", "dormir"],
  ["schließen", "schließt", "schloss", "hat geschlossen", "fechar"],
  ["schreiben", "schreibt", "schrieb", "hat geschrieben", "escrever"],
  ["schwimmen", "schwimmt", "schwamm", "ist geschwommen", "nadar"],
  ["sehen", "sieht", "sah", "hat gesehen", "ver"],
  ["sein", "ist", "war", "ist gewesen", "ser, estar"],
  ["singen", "singt", "sang", "hat gesungen", "cantar"],
  ["sitzen", "sitzt", "saß", "hat gesessen", "estar sentado"],
  ["sprechen", "spricht", "sprach", "hat gesprochen", "falar"],
  ["stehen", "steht", "stand", "hat gestanden", "estar em pé"],
  ["sterben", "stirbt", "starb", "ist gestorben", "morrer"],
  ["tragen", "trägt", "trug", "hat getragen", "carregar, vestir"],
  ["treffen", "trifft", "traf", "hat getroffen", "encontrar"],
  ["trinken", "trinkt", "trank", "hat getrunken", "beber"],
  ["tun", "tut", "tat", "hat getan", "fazer"],
  ["vergessen", "vergisst", "vergaß", "hat vergessen", "esquecer"],
  ["verlieren", "verliert", "verlor", "hat verloren", "perder"],
  ["verstehen", "versteht", "verstand", "hat verstanden", "entender"],
  ["waschen", "wäscht", "wusch", "hat gewaschen", "lavar"],
  ["werden", "wird", "wurde", "ist geworden", "tornar-se"],
  ["wissen", "weiß", "wusste", "hat gewusst", "saber"],
  ["ziehen", "zieht", "zog", "hat/ist gezogen", "puxar / mudar-se"],
];

export const REFERENCE = [
  {
    title: "Artigos definidos",
    head: ["", "Masc.", "Fem.", "Neutro", "Plural"],
    rows: [
      ["Nom.", "der", "die", "das", "die"],
      ["Akk.", "den", "die", "das", "die"],
      ["Dat.", "dem", "der", "dem", "den (+n)"],
      ["Gen.", "des (+s)", "der", "des (+s)", "der"],
    ],
  },
  {
    title: "Artigos indefinidos / kein / possessivos",
    head: ["", "Masc.", "Fem.", "Neutro", "Plural (kein)"],
    rows: [
      ["Nom.", "ein", "eine", "ein", "keine"],
      ["Akk.", "einen", "eine", "ein", "keine"],
      ["Dat.", "einem", "einer", "einem", "keinen (+n)"],
      ["Gen.", "eines (+s)", "einer", "eines (+s)", "keiner"],
    ],
  },
  {
    title: "Pronomes pessoais",
    head: ["Nom.", "Akk.", "Dat."],
    rows: [
      ["ich", "mich", "mir"],
      ["du", "dich", "dir"],
      ["er", "ihn", "ihm"],
      ["sie", "sie", "ihr"],
      ["es", "es", "ihm"],
      ["wir", "uns", "uns"],
      ["ihr", "euch", "euch"],
      ["sie / Sie", "sie / Sie", "ihnen / Ihnen"],
    ],
  },
  {
    title: "Preposições por caso",
    head: ["Caso", "Preposições"],
    rows: [
      ["Acusativo", "durch, für, gegen, ohne, um"],
      ["Dativo", "aus, bei, mit, nach, seit, von, zu, gegenüber"],
      ["Akk. (Wohin?) / Dat. (Wo?)", "an, auf, hinter, in, neben, über, unter, vor, zwischen"],
      ["Genitivo", "wegen, trotz, während, (an)statt, innerhalb, außerhalb, aufgrund"],
    ],
  },
  {
    title: "Terminações dos adjetivos",
    head: ["Após", "Nom. m / f / n", "Akk. m / f / n", "Dat. e Gen.", "Plural"],
    rows: [
      ["der / die / das", "-e / -e / -e", "-en / -e / -e", "-en", "-en"],
      ["ein / eine / ein", "-er / -e / -es", "-en / -e / -es", "-en", "-en (keine)"],
      ["sem artigo", "-er / -e / -es", "-en / -e / -es", "-em / -er / -em (Gen. -en/-er/-en)", "-e (Dat. -en)"],
    ],
  },
  {
    title: "Ordem das palavras",
    head: ["Tipo de oração", "Posição do verbo conjugado", "Exemplo"],
    rows: [
      ["Principal", "2ª posição", "Heute lerne ich Deutsch."],
      ["Pergunta sim/não", "1ª posição", "Lernst du Deutsch?"],
      ["Subordinada", "final", "..., weil ich Deutsch lerne."],
      ["Após subordinada", "1º elemento da principal", "Weil ich Zeit habe, lerne ich."],
    ],
  },
];

export const topicById = (id) => TOPICS.find((t) => t.id === id);
