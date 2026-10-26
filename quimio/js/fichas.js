// Conteúdo das fichas de quimioterápicos, sob o ângulo de quem ADMINISTRA.
// Marcação mínima: **negrito**. Material de estudo: não substitui protocolo institucional, bula nem prescrição.

export const CLASSES = [
  { id: "principios", nome: "Princípios da administração segura", icone: "🛡️" },
  { id: "alquilantes", nome: "Alquilantes e platinas", icone: "🧬" },
  { id: "antimetabolitos", nome: "Antimetabólitos", icone: "🔁" },
  { id: "antraciclinas", nome: "Antraciclinas e antibióticos antitumorais", icone: "🔴" },
  { id: "vinca", nome: "Alcaloides da vinca", icone: "🌿" },
  { id: "taxanos", nome: "Taxanos", icone: "🌲" },
  { id: "topoisomerase", nome: "Inibidores da topoisomerase", icone: "✂️" },
  { id: "alvo", nome: "Anticorpos monoclonais e outros", icone: "🎯" },
];

export const TECIDO = {
  vesicante: "Vesicante",
  irritante: "Irritante",
  "nao-vesicante": "Não vesicante",
};

export const EMESE = {
  alto: "Alto (> 90%)",
  moderado: "Moderado (30–90%)",
  baixo: "Baixo (10–30%)",
  minimo: "Mínimo (< 10%)",
};

// ---------- Princípios (fichas gerais) ----------

const PRINCIPIOS = [
  {
    id: "checagem",
    classe: "principios",
    nome: "Antes de administrar: checagem e dupla conferência",
    topicos: [
      ["O que conferir na prescrição", [
        "Paciente (2 identificadores), protocolo, ciclo e dia (D1, D8…), fármaco, dose, via, diluente, volume, tempo de infusão e sequência.",
        "**Recalcular a dose**: superfície corporal (SC) com peso e altura **atuais**; carboplatina por AUC (fórmula de Calvert).",
        "Comparar com o ciclo anterior: variação de peso relevante (muitos serviços usam ≥ 5–10%) exige reavaliar a dose.",
      ]],
      ["Dupla checagem independente", [
        "Dois profissionais conferem **separadamente** (não um lendo para o outro) a prescrição × rótulo do preparo × paciente, à beira-leito.",
        "Conferir também integridade da bolsa, data/hora de validade e proteção contra luz quando exigida.",
      ]],
      ["Critérios para liberar o ciclo", [
        "Exames do dia conforme protocolo — em muitos protocolos: neutrófilos ≥ 1.500/mm³ e plaquetas ≥ 100.000/mm³; função renal e hepática.",
        "Exames específicos: ecocardiograma/FEVE (antraciclinas, trastuzumabe), magnésio (cisplatina), proteinúria (bevacizumabe).",
        "Avaliar toxicidades do ciclo anterior (graduar pelo CTCAE) e comunicar ao médico **antes** de iniciar.",
      ]],
      ["Termo e orientação", [
        "Consentimento assinado; paciente orientado sobre o esquema, sinais de alerta e telefone do serviço.",
        "A Resolução COFEN 569/2018 regulamenta a atuação da enfermagem em quimioterapia antineoplásica; a RDC ANVISA 220/2004 traz os requisitos do serviço de terapia antineoplásica.",
      ]],
    ],
    cards: [
      { q: "Como se calcula a superfície corporal (fórmula de Mosteller)?", a: "SC (m²) = √[altura (cm) × peso (kg) ÷ 3600]. Use peso e altura atuais, aferidos no dia." },
      { q: "Qual a fórmula de Calvert e para qual fármaco ela é usada?", a: "Carboplatina: dose (mg) = AUC alvo × (TFG + 25). A dose é em mg totais, não por m²." },
      { q: "O que é dupla checagem INDEPENDENTE?", a: "Dois profissionais conferem cada um por si a prescrição, o rótulo e o paciente, sem um ditar para o outro, comparando os resultados no fim." },
      { q: "Valores de hemograma usados em muitos protocolos para liberar o ciclo?", a: "Neutrófilos ≥ 1.500/mm³ e plaquetas ≥ 100.000/mm³ — sempre conforme o protocolo do esquema. Fora disso: comunicar o médico antes de iniciar." },
      { q: "Qual resolução do COFEN regulamenta a enfermagem em quimioterapia antineoplásica?", a: "Resolução COFEN nº 569/2018 (Regulamento Técnico da atuação da enfermagem em quimioterapia antineoplásica)." },
    ],
  },
  {
    id: "acesso",
    classe: "principios",
    nome: "Acesso venoso e técnica de administração",
    topicos: [
      ["Escolha da veia periférica", [
        "Preferir veias calibrosas do **antebraço**; evitar dorso da mão, punho e fossa antecubital para vesicantes (articulações e estruturas nobres).",
        "Não puncionar membro com linfedema, esvaziamento axilar, fístula ou punção recente acima do local.",
        "Puncionar do distal para o proximal; cateter flexível de menor calibre adequado; nunca agulha metálica (scalp) para vesicante.",
      ]],
      ["Testar antes, durante e depois", [
        "Antes: infundir SF 0,9% e confirmar **retorno venoso**, ausência de dor, edema ou resistência.",
        "Vesicante em bolus: técnica com equipo em Y correndo SF, checando retorno venoso a cada 2–5 mL.",
        "Vesicante periférico em infusão: em geral só em infusões curtas (≤ 30–60 min) e com o profissional à beira-leito; infusão contínua de vesicante pede cateter central.",
        "Ao final: lavar a via com SF 0,9% (ou SG 5% quando o fármaco exigir) entre um fármaco e outro e antes de retirar.",
      ]],
      ["Cateter central (port)", [
        "Agulha de Huber (ponta não cortante), confirmar retorno venoso antes de cada infusão.",
        "Extravasamento também acontece no port (agulha deslocada, fibrina): dor, edema ou ardência na loja exigem parar e avaliar.",
      ]],
      ["Sequência", [
        "Seguir a sequência prescrita; algumas têm motivo farmacológico (ex.: paclitaxel **antes** da carboplatina/cisplatina; leucovorina antes do 5-FU).",
        "Muitos serviços administram o vesicante primeiro, quando a veia está mais íntegra — seguir protocolo institucional.",
      ]],
    ],
    cards: [
      { q: "Quais locais evitar ao puncionar veia periférica para vesicante?", a: "Dorso da mão, punho e fossa antecubital; membro com linfedema/esvaziamento axilar; abaixo de punção recente. Preferir antebraço." },
      { q: "Pode administrar vesicante com scalp (agulha metálica)?", a: "Não. Usar cateter flexível, testar retorno venoso e observar o local continuamente." },
      { q: "Com que frequência checar retorno venoso em bolus de vesicante?", a: "A cada 2–5 mL infundidos, com o SF correndo em Y." },
      { q: "Por que o paclitaxel é dado antes da platina?", a: "A platina antes reduz a depuração do paclitaxel e aumenta a mielotoxicidade. Sequência usual: taxano → platina." },
      { q: "Vesicante em infusão contínua (horas/dias) pode ser periférico?", a: "Não deve: infusões contínuas de vesicante exigem cateter venoso central." },
    ],
  },
  {
    id: "extravasamento",
    classe: "principios",
    nome: "Extravasamento: reconhecer e agir",
    topicos: [
      ["Sinais", [
        "Dor, ardência, edema, eritema ou palidez no local; diminuição ou parada do gotejamento; ausência de retorno venoso; resistência no bolus.",
        "**Flare (reação de flare)**: placa avermelhada/urticariforme ao longo da veia, com prurido, **sem dor nem edema e com retorno venoso presente** — some em ~30 min. Comum com antraciclinas. Não é extravasamento, mas pare e avalie.",
      ]],
      ["Conduta imediata (todos os fármacos)", [
        "1) **Parar** a infusão; 2) não retirar o cateter ainda: desconectar o equipo e **aspirar** o máximo de fármaco/sangue pelo cateter; 3) retirar o cateter.",
        "4) Não comprimir o local; não lavar a área com SF; 5) delimitar a área com caneta, fotografar; 6) elevar o membro; 7) comunicar o médico e aplicar o antídoto/compressa do protocolo.",
        "8) Registrar: hora, fármaco, volume estimado, área, sintomas, condutas; notificar como evento adverso; reavaliar em 24 h, 48 h e 7 dias (e até cicatrizar).",
      ]],
      ["Frio × calor", [
        "**Compressa FRIA** (15–20 min, várias vezes ao dia, 24–72 h): antraciclinas, mitomicina e a maioria dos vesicantes que se ligam ao DNA — o frio localiza o fármaco.",
        "**Compressa QUENTE** (seca e morna): alcaloides da vinca (com hialuronidase) — o calor dispersa o fármaco. Oxaliplatina: não usar frio (piora a neuropatia).",
      ]],
      ["Antídotos", [
        "**Dexrazoxano** IV: antraciclinas — iniciar em até 6 h, por 3 dias; suspender compressa fria 15 min antes da infusão.",
        "**DMSO tópico**: antraciclinas e mitomicina (quando dexrazoxano indisponível, conforme protocolo).",
        "**Hialuronidase** SC ao redor da área: alcaloides da vinca (e, em vários protocolos, etoposídeo e taxanos).",
        "**Tiossulfato de sódio**: mecloretamina (e cisplatina concentrada, em alguns protocolos).",
      ]],
    ],
    cards: [
      { q: "Primeiros passos diante de suspeita de extravasamento?", a: "Parar a infusão, desconectar o equipo, aspirar pelo cateter o máximo possível, retirar o cateter, não comprimir, delimitar e fotografar, elevar o membro, avisar o médico." },
      { q: "Compressa fria ou quente no extravasamento de doxorrubicina?", a: "FRIA (localiza o fármaco). Antídoto: dexrazoxano em até 6 h (por 3 dias); retirar o frio 15 min antes de cada dose." },
      { q: "Compressa fria ou quente no extravasamento de vincristina?", a: "QUENTE (dispersa o fármaco) + hialuronidase SC. Frio é contraindicado nos alcaloides da vinca." },
      { q: "Como diferenciar reação de flare de extravasamento?", a: "Flare: vermelhidão e prurido ao longo da veia, sem dor, sem edema e com retorno venoso preservado, regride em ~30 min. Extravasamento: dor/ardência, edema, sem retorno." },
      { q: "Quando reavaliar a área após extravasamento?", a: "Em 24 h, 48 h e 7 dias (depois, até a resolução), com registro e foto. Notificar como evento adverso." },
      { q: "Para qual grupo de fármacos se usa DMSO tópico no extravasamento?", a: "Antraciclinas e mitomicina (conforme protocolo)." },
    ],
  },
  {
    id: "hipersensibilidade",
    classe: "principios",
    nome: "Reações infusionais e hipersensibilidade",
    topicos: [
      ["Quem mais causa", [
        "Taxanos (paclitaxel > docetaxel) — nos primeiros minutos das 1ª e 2ª infusões.",
        "Platinas — sobretudo **carboplatina após vários ciclos** (reação tardia, cumulativa); oxaliplatina.",
        "Asparaginase, etoposídeo, bleomicina (reação idiossincrática em linfoma) e anticorpos monoclonais (rituximabe na 1ª infusão).",
      ]],
      ["Sinais", [
        "Rubor, prurido, urticária, dor lombar ou torácica, dispneia, broncoespasmo, hipotensão, taquicardia, náusea, sensação de morte iminente.",
      ]],
      ["Conduta", [
        "**Parar a infusão**, manter o acesso com SF 0,9%, chamar ajuda/médico, avaliar ABC e sinais vitais, posicionar e oferecer O₂.",
        "Medicações do protocolo (anti-histamínico, corticoide; **adrenalina IM** na anafilaxia). Kit de emergência e material de via aérea à mão em toda sala de quimio.",
        "Registrar e notificar; reexposição só após avaliação médica (pré-medicação reforçada, dessensibilização).",
      ]],
      ["Prevenção", [
        "Pré-medicação no horário certo (ex.: dexametasona oral 12 h e 6 h antes do paclitaxel em muitos esquemas, ou IV 30 min antes).",
        "Ficar ao lado do paciente nos primeiros 10–15 minutos e iniciar com velocidade baixa quando o protocolo prevê escalonamento.",
      ]],
    ],
    cards: [
      { q: "Primeira ação diante de reação de hipersensibilidade durante a infusão?", a: "Parar a infusão, manter o acesso com SF 0,9%, chamar ajuda, avaliar ABC e sinais vitais. Na anafilaxia: adrenalina IM conforme protocolo." },
      { q: "Em que momento a carboplatina costuma causar hipersensibilidade?", a: "Após múltiplos ciclos (exposição cumulativa, em geral a partir do 6º–8º), inclusive em retratamento — diferente do paclitaxel, que reage nas primeiras infusões." },
      { q: "Quando o paclitaxel costuma causar reação?", a: "Nos primeiros 10–15 minutos da 1ª ou 2ª infusão. Fique à beira-leito nesse período." },
      { q: "O que deve haver em toda sala de administração de quimioterapia?", a: "Kit/carrinho de emergência com adrenalina, anti-histamínico, corticoide, O₂ e material de via aérea; kit de derramamento; kit de extravasamento." },
    ],
  },
  {
    id: "biosseguranca",
    classe: "principios",
    nome: "Biossegurança: EPI, derramamento e excretas",
    topicos: [
      ["EPI na administração", [
        "**Avental** descartável de baixa permeabilidade, fechado nas costas, mangas longas e punhos justos.",
        "**Luvas para quimioterapia** (testadas segundo ASTM D6978), sem talco — duas luvas no preparo e no manejo de derramamento; trocar se houver dano/contaminação (no preparo, em geral a cada 30 min).",
        "Óculos/protetor facial quando houver risco de respingo; respirador PFF2/N95 em derramamento.",
        "Conectar e desconectar equipos sobre compressa absorvente; equipos preenchidos (primados) na farmácia ou com SF; preferir sistemas fechados (CSTD).",
      ]],
      ["Derramamento", [
        "Isolar e sinalizar a área; vestir EPI completo do kit; conter com compressas absorventes (de fora para dentro); recolher vidro com pá; limpar com detergente e água (3x).",
        "Descartar tudo como resíduo químico perigoso (grupo B); registrar e notificar. Contato com pele: lavar com água e sabão em abundância; olhos: SF/água por 15 min.",
      ]],
      ["Excretas e resíduos", [
        "Urina, fezes, vômito e suor podem conter fármaco por 48 h (alguns até 7 dias): luvas e avental ao manusear; dar descarga com tampa fechada.",
        "Resíduos de quimioterápicos: grupo B (químico), coletor rígido próprio identificado — conforme RDC ANVISA 222/2018.",
        "Gestantes, lactantes e quem planeja gravidez devem ser protegidas da exposição (NR-32).",
      ]],
    ],
    cards: [
      { q: "Características do avental para administrar quimioterapia?", a: "Descartável, baixa permeabilidade, fechado nas costas, mangas longas e punhos justos (elásticos/malha)." },
      { q: "Qual luva usar para manusear quimioterápicos?", a: "Luva para quimioterapia testada pela ASTM D6978, sem talco; dupla no preparo e no derramamento; trocar quando danificada ou contaminada." },
      { q: "Por quanto tempo tomar precauções com excretas do paciente?", a: "Em geral 48 h após a dose (alguns fármacos até 7 dias): luvas e avental, descarga com tampa fechada." },
      { q: "Em que grupo de resíduos se descartam sobras e materiais de quimioterapia?", a: "Grupo B (químico), em coletor rígido próprio e identificado (RDC ANVISA 222/2018)." },
      { q: "Respingo de quimioterápico no olho: conduta?", a: "Lavar com água ou SF 0,9% em abundância por no mínimo 15 minutos, procurar avaliação e notificar." },
    ],
  },
  {
    id: "emese",
    classe: "principios",
    nome: "Náuseas e vômitos (NVIQ): potencial emetogênico",
    topicos: [
      ["Classificação (MASCC/ESMO, ASCO)", [
        "**Alto**: cisplatina, ciclofosfamida ≥ 1.500 mg/m², dacarbazina, combinação antraciclina + ciclofosfamida (AC); carboplatina AUC ≥ 4 é tratada como alto risco.",
        "**Moderado**: carboplatina (AUC < 4), oxaliplatina, ifosfamida, ciclofosfamida < 1.500 mg/m², doxorrubicina isolada, irinotecano, citarabina > 1 g/m².",
        "**Baixo**: taxanos, etoposídeo, 5-FU, gencitabina, pemetrexede, metotrexato, mitomicina.",
        "**Mínimo**: vincristina, vimblastina, vinorelbina, bleomicina, rituximabe, trastuzumabe, bevacizumabe.",
      ]],
      ["Profilaxia (ideia geral)", [
        "Alto: antagonista NK1 (aprepitanto/fosaprepitanto) + antagonista 5-HT3 (ondansetrona/palonosetrona) + dexametasona ± olanzapina.",
        "Moderado: 5-HT3 + dexametasona (± NK1 em casos selecionados, como carboplatina).",
        "Administrar os antieméticos **antes** da quimioterapia, no tempo previsto (ex.: 30 min antes por via IV).",
      ]],
      ["Tipos", [
        "Aguda (até 24 h), tardia (24 h–5 dias — típica da cisplatina), antecipatória (condicionada, antes da sessão), de escape e refratária.",
      ]],
    ],
    cards: [
      { q: "Cite 3 quimioterápicos de ALTO potencial emetogênico.", a: "Cisplatina, ciclofosfamida ≥ 1.500 mg/m², dacarbazina — e a combinação AC (antraciclina + ciclofosfamida)." },
      { q: "Profilaxia antiemética padrão para esquema altamente emetogênico?", a: "Antagonista NK1 + antagonista 5-HT3 + dexametasona, com ou sem olanzapina." },
      { q: "O que é náusea antecipatória?", a: "Náusea/vômito condicionado, antes da sessão (cheiro, ambiente), em quem teve NVIQ mal controlada antes. Prevenir controlando bem desde o 1º ciclo." },
      { q: "Qual fármaco é o clássico da náusea TARDIA (24 h a 5 dias)?", a: "Cisplatina." },
    ],
  },
  {
    id: "toxicidades",
    classe: "principios",
    nome: "Toxicidades comuns e orientações ao paciente",
    topicos: [
      ["Mielossupressão", [
        "Nadir em geral entre **7 e 14 dias** após a dose (recuperação em ~21–28 dias).",
        "**Neutropenia febril** = neutrófilos < 500/mm³ (ou < 1.000 com queda prevista) + temperatura ≥ 38,3 °C única ou ≥ 38 °C por 1 h: emergência — antibiótico em até 1 hora da chegada.",
        "Plaquetopenia: evitar IM, lâminas, escovas duras; observar sangramentos. Anemia: fadiga, dispneia.",
      ]],
      ["Mucosite", [
        "Higiene oral após refeições com escova macia, bochechos sem álcool (SF ou bicarbonato), hidratação labial.",
        "**Crioterapia oral** (gelo na boca) durante bolus de 5-FU — **nunca** com oxaliplatina.",
      ]],
      ["Síndrome de lise tumoral", [
        "Risco em tumores volumosos e sensíveis (leucemias, linfomas de alto grau): hiperpotassemia, hiperfosfatemia, hiperuricemia e hipocalcemia → insuficiência renal e arritmias.",
        "Hidratação vigorosa, alopurinol ou rasburicase, balanço hídrico e eletrólitos.",
      ]],
      ["Orientar o paciente", [
        "Procurar o serviço se febre ≥ 37,8–38 °C, calafrios, sangramento, diarreia que não cede, vômitos que impedem beber, dor/ardência no local da punção nos dias seguintes.",
        "Contracepção durante e após o tratamento; não usar medicamentos/fitoterápicos sem falar com a equipe.",
        "Quimioterapia oral: tomar no horário, não triturar/abrir, manusear sem tocar (ou com luvas), guardar longe de crianças, não dobrar dose esquecida.",
      ]],
    ],
    cards: [
      { q: "Em quantos dias após a quimioterapia costuma ocorrer o nadir?", a: "Entre 7 e 14 dias, com recuperação em torno de 21–28 dias (varia com o fármaco)." },
      { q: "Definição de neutropenia febril e prazo do antibiótico?", a: "Neutrófilos < 500/mm³ (ou queda prevista) e T ≥ 38,3 °C única ou ≥ 38 °C por 1 h. Antibiótico de amplo espectro em até 1 hora." },
      { q: "Quais alterações laboratoriais definem a síndrome de lise tumoral?", a: "Hiperpotassemia, hiperfosfatemia, hiperuricemia e hipocalcemia (podendo evoluir para lesão renal e arritmias)." },
      { q: "Orientações para quimioterapia oral em casa?", a: "Horário certo, não triturar/abrir, evitar contato direto (luvas ou tampa do frasco), longe de crianças, não repor dose esquecida sem orientação, informar outros medicamentos." },
    ],
  },
];

// ---------- Fármacos ----------

const FARMACOS = [
  // ===== Alquilantes e platinas =====
  {
    id: "ciclofosfamida",
    classe: "alquilantes",
    nome: "Ciclofosfamida",
    comercial: "Genuxal",
    mecanismo: "Alquilante (mostarda nitrogenada), pró-droga ativada no fígado; o metabólito acroleína irrita a bexiga.",
    indicacoes: "Mama (AC), linfomas (CHOP), leucemias, sarcomas, condicionamento de TMO; doenças autoimunes.",
    tecido: "nao-vesicante",
    emese: "moderado",
    emeseNota: "Alto se ≥ 1.500 mg/m² ou combinada com antraciclina (AC).",
    administracao: [
      "IV em bolus lento ou infusão de 30–60 min (altas doses: 1–2 h) em SF 0,9% ou SG 5%; também via oral.",
      "Altas doses: hidratação vigorosa e **mesna** conforme protocolo.",
    ],
    toxicidades: [
      "Mielossupressão (dose-limitante).",
      "**Cistite hemorrágica** (acroleína).",
      "Náusea/vômito, alopecia, amenorreia/infertilidade, SIADH em altas doses, cardiotoxicidade em altíssimas doses.",
      "Rubor facial, congestão nasal e gosto metálico durante infusão rápida.",
    ],
    cuidados: [
      "Estimular ingestão de 2–3 L/dia e micções frequentes (inclusive à noite) nas 24–48 h seguintes; preferir administrar pela manhã.",
      "Observar hematúria; fita urinária quando em altas doses.",
    ],
    alerta: "Hematúria após ciclofosfamida = cistite hemorrágica até prova em contrário: comunicar.",
    cards: [
      { q: "Ciclofosfamida: qual complicação vesical e como preveni-la?", a: "Cistite hemorrágica pela acroleína. Hidratação abundante, micções frequentes, dose pela manhã e mesna em altas doses." },
      { q: "Ciclofosfamida: por que orientar o paciente a urinar com frequência, inclusive à noite?", a: "Para reduzir o tempo de contato da acroleína com a mucosa da bexiga." },
      { q: "Paciente refere congestão nasal e gosto metálico durante infusão de ciclofosfamida. O que fazer?", a: "São efeitos esperados de infusão rápida: tranquilizar e reduzir a velocidade conforme prescrição." },
    ],
  },
  {
    id: "ifosfamida",
    classe: "alquilantes",
    nome: "Ifosfamida",
    comercial: "Holoxane",
    mecanismo: "Alquilante análogo da ciclofosfamida; também gera acroleína e cloroacetaldeído (neurotóxico).",
    indicacoes: "Sarcomas, tumores de células germinativas, linfomas (ICE).",
    tecido: "nao-vesicante",
    emese: "moderado",
    administracao: [
      "Infusão de 30 min a 2 h ou contínua; diluir em SF 0,9% ou SG 5%.",
      "**Mesna sempre** (antes, junto e/ou após, conforme esquema — pode estar na mesma bolsa).",
      "Hidratação intensa e controle de diurese.",
    ],
    toxicidades: [
      "Cistite hemorrágica.",
      "**Encefalopatia**: sonolência, confusão, alucinações, convulsões, coma.",
      "Nefrotoxicidade (tubulopatia, síndrome de Fanconi), mielossupressão, alopecia, náusea.",
    ],
    cuidados: [
      "Avaliar nível de consciência e orientação antes e durante cada dia de infusão; informar acompanhante.",
      "Fita urinária para hematúria; balanço hídrico; eletrólitos e função renal.",
      "Encefalopatia: suspender a infusão e comunicar (azul de metileno pode ser usado como tratamento).",
    ],
    alerta: "Nunca administrar ifosfamida sem mesna prescrita.",
    cards: [
      { q: "Ifosfamida: qual protetor vesical é obrigatório?", a: "Mesna (inativa a acroleína na bexiga), sempre junto da ifosfamida, conforme horário prescrito." },
      { q: "Ifosfamida: que avaliação neurológica fazer e por quê?", a: "Nível de consciência, orientação, sonolência, alucinações — risco de encefalopatia. Se aparecer: parar a infusão e comunicar (azul de metileno como tratamento)." },
      { q: "Ifosfamida × ciclofosfamida: o que a ifosfamida tem a mais de toxicidade?", a: "Neurotoxicidade (encefalopatia) e nefrotoxicidade mais importantes; mesna é obrigatória em toda dose." },
    ],
  },
  {
    id: "cisplatina",
    classe: "alquilantes",
    nome: "Cisplatina",
    comercial: "Platiran, Fauldcispla",
    mecanismo: "Platina: forma ligações cruzadas no DNA.",
    indicacoes: "Pulmão, cabeça e pescoço, testículo, ovário, colo do útero (com radioterapia), bexiga, esôfago e estômago.",
    tecido: "irritante",
    tecidoNota: "Comporta-se como vesicante quando concentrada (> 0,4 mg/mL).",
    emese: "alto",
    emeseNota: "Inclusive náusea TARDIA (2–5 dias).",
    preparo: [
      "Diluir em **SF 0,9%** (o cloreto estabiliza a cisplatina). Não refrigerar a solução diluída (precipita).",
      "**Não usar agulhas ou equipos com alumínio** (forma precipitado e inativa).",
    ],
    administracao: [
      "Infusão de 1–2 h (varia com o esquema), após **pré-hidratação** com SF 0,9% + KCl/MgSO₄ e, às vezes, manitol; pós-hidratação.",
      "Meta de diurese frequentemente ≥ 100 mL/h antes e durante a infusão (conforme protocolo).",
    ],
    toxicidades: [
      "**Nefrotoxicidade** (dose-limitante), hipomagnesemia, hipopotassemia.",
      "**Ototoxicidade** (zumbido, perda auditiva de altas frequências), neuropatia periférica.",
      "Náusea e vômito agudos e tardios intensos; mielossupressão leve a moderada.",
    ],
    cuidados: [
      "Creatinina/ClCr e Mg antes do ciclo; balanço hídrico, peso e diurese.",
      "Perguntar sobre zumbido e diminuição da audição a cada ciclo; audiometria conforme protocolo.",
      "Garantir antiemese tripla (+ olanzapina) e orientar os antieméticos de casa para os dias seguintes.",
    ],
    alerta: "Cisplatina ≠ carboplatina: nomes parecidos, doses muito diferentes (risco de troca fatal).",
    cards: [
      { q: "Cisplatina: principal toxicidade dose-limitante e como preveni-la?", a: "Nefrotoxicidade. Pré e pós-hidratação com SF 0,9% + Mg/K (± manitol), controle de diurese, balanço hídrico e creatinina antes do ciclo." },
      { q: "Cisplatina: por que não usar material com alumínio?", a: "O alumínio reage com a platina, formando precipitado e inativando o fármaco (vale também para a carboplatina)." },
      { q: "Cisplatina: em qual diluente e por quê?", a: "SF 0,9% — o cloreto estabiliza a molécula. Não refrigerar depois de diluída (precipita)." },
      { q: "Cisplatina: que queixa auditiva perguntar a cada ciclo?", a: "Zumbido e perda auditiva (ototoxicidade cumulativa, altas frequências)." },
      { q: "Cisplatina: que eletrólito costuma cair e precisa ser reposto?", a: "Magnésio (e potássio) — por isso Mg e K vão na hidratação." },
    ],
  },
  {
    id: "carboplatina",
    classe: "alquilantes",
    nome: "Carboplatina",
    comercial: "Platamine CS, B-Platin",
    mecanismo: "Platina de 2ª geração; menos nefro/oto/neurotóxica que a cisplatina e mais mielotóxica.",
    indicacoes: "Ovário, pulmão, mama, cabeça e pescoço, tumores pediátricos.",
    tecido: "irritante",
    emese: "moderado",
    emeseNota: "AUC ≥ 4: tratar como alto risco (incluir antagonista NK1).",
    preparo: [
      "Dose calculada por **AUC (fórmula de Calvert)**: mg = AUC × (TFG + 25).",
      "Diluir em SG 5% ou SF 0,9%. Não usar material com alumínio.",
    ],
    administracao: ["Infusão de 15–60 min (comumente 30 min); depois do paclitaxel quando combinados."],
    toxicidades: [
      "**Mielossupressão — trombocitopenia** é dose-limitante (nadir ~ 21 dias).",
      "**Hipersensibilidade tardia** (após vários ciclos ou em retratamento).",
      "Náusea, neuropatia leve, alterações eletrolíticas.",
    ],
    cuidados: [
      "Conferir peso, creatinina e TFG usada no cálculo; dose em mg totais.",
      "A partir de vários ciclos, redobrar a observação para hipersensibilidade (rubor, prurido palmar, dor lombar, dispneia).",
    ],
    alerta: "Hipersensibilidade pode surgir em quem já tolerou muitos ciclos sem problema.",
    cards: [
      { q: "Carboplatina: toxicidade dose-limitante?", a: "Mielossupressão, sobretudo trombocitopenia." },
      { q: "Carboplatina: como é calculada a dose?", a: "Por AUC com a fórmula de Calvert: dose (mg) = AUC × (TFG + 25). Não é por m²." },
      { q: "Carboplatina: quando esperar hipersensibilidade?", a: "Após vários ciclos (em geral do 6º–8º em diante) ou em retratamento — reação tardia e cumulativa." },
    ],
  },
  {
    id: "oxaliplatina",
    classe: "alquilantes",
    nome: "Oxaliplatina",
    comercial: "Eloxatin",
    mecanismo: "Platina de 3ª geração.",
    indicacoes: "Colorretal (FOLFOX, CAPOX/XELOX), estômago, pâncreas (FOLFIRINOX).",
    tecido: "irritante",
    tecidoNota: "Algumas referências a classificam como vesicante em grandes volumes.",
    emese: "moderado",
    preparo: [
      "Diluir **apenas em SG 5%** — incompatível com soluções com cloreto (SF 0,9%) e com soluções alcalinas.",
      "Lavar a via com **SG 5%** antes e depois (não com SF).",
    ],
    administracao: [
      "Infusão de 2 h (pode ser prolongada para até 6 h se houver disestesia laringofaríngea).",
      "No FOLFOX, pode correr em Y com a leucovorina (ambas em SG 5%).",
    ],
    toxicidades: [
      "**Neuropatia aguda induzida pelo frio**: formigamento em mãos, pés, boca e garganta ao contato com frio; **disestesia laringofaríngea** (sensação de não conseguir respirar/engolir, sem alteração da saturação).",
      "Neuropatia periférica crônica cumulativa (dose-limitante).",
      "Hipersensibilidade, náusea, diarreia, mielossupressão.",
    ],
    cuidados: [
      "Orientar: evitar bebidas/alimentos gelados, ar-condicionado direto, tocar objetos gelados e sair no frio sem luvas por 3–5 dias.",
      "**Não usar crioterapia oral** nem compressa fria; aquecer o braço/ambiente se houver desconforto.",
      "Disestesia laringofaríngea: tranquilizar, oximetria (normal), comunicar; nos ciclos seguintes, infusão mais lenta.",
    ],
    alerta: "Oxaliplatina + SF 0,9% = degradação do fármaco. Use SG 5%.",
    cards: [
      { q: "Oxaliplatina: em que diluente preparar e lavar a via?", a: "Somente SG 5%. É incompatível com cloreto (SF 0,9%) e soluções alcalinas." },
      { q: "Oxaliplatina: o que é disestesia laringofaríngea e como agir?", a: "Sensação de aperto na garganta/dificuldade de respirar desencadeada pelo frio, com saturação normal. Tranquilizar, verificar SpO₂, comunicar; prolongar a infusão (até 6 h) nos próximos ciclos." },
      { q: "Oxaliplatina: posso dar gelo para prevenir mucosite?", a: "Não! O frio desencadeia a neuropatia aguda. Crioterapia oral é para 5-FU em bolus, nunca com oxaliplatina." },
      { q: "Oxaliplatina: orientações para casa nos dias seguintes?", a: "Evitar frio por 3–5 dias: nada gelado, luvas para pegar coisas da geladeira, agasalhar-se, evitar ar-condicionado direto." },
    ],
  },
  {
    id: "dacarbazina",
    classe: "alquilantes",
    nome: "Dacarbazina (DTIC)",
    comercial: "Dacarb",
    mecanismo: "Alquilante não clássico (metilante).",
    indicacoes: "Linfoma de Hodgkin (ABVD), melanoma, sarcomas.",
    tecido: "irritante",
    tecidoNota: "Algumas fontes a consideram vesicante.",
    emese: "alto",
    preparo: [
      "**Fotossensível**: proteger frasco, bolsa e, de preferência, equipo da luz (a degradação pela luz aumenta a dor venosa).",
    ],
    administracao: ["Infusão de 30–60 min; maior diluição e velocidade mais lenta reduzem a dor no trajeto da veia."],
    toxicidades: [
      "Náusea e vômito intensos.",
      "**Dor/queimação no trajeto venoso** durante a infusão.",
      "Síndrome gripal (febre, mialgia), mielossupressão, fotossensibilidade, hepatotoxicidade rara.",
    ],
    cuidados: [
      "Diferenciar dor venosa (trajeto da veia, retorno presente) de extravasamento.",
      "Orientar proteção solar após a dose.",
    ],
    alerta: "Bolsa sem proteção contra luz = devolver/não instalar.",
    cards: [
      { q: "Dacarbazina: qual cuidado de armazenamento/infusão é característico?", a: "Proteger da luz (fotossensível) — a degradação aumenta a dor venosa." },
      { q: "Dacarbazina: paciente com dor em queimação ao longo da veia, retorno venoso presente. O que fazer?", a: "É efeito comum: reduzir a velocidade/aumentar a diluição conforme prescrição, proteger da luz e checar sinais de extravasamento." },
      { q: "Dacarbazina: potencial emetogênico?", a: "Alto — profilaxia com NK1 + 5-HT3 + dexametasona." },
    ],
  },

  // ===== Antimetabólitos =====
  {
    id: "metotrexato",
    classe: "antimetabolitos",
    nome: "Metotrexato (MTX)",
    comercial: "Hytas, Fauldmetro",
    mecanismo: "Antifolato: inibe a di-hidrofolato redutase (fase S).",
    indicacoes: "LLA, linfomas, osteossarcoma, mama (CMF), coriocarcinoma; intratecal; doenças autoimunes em dose baixa.",
    tecido: "nao-vesicante",
    emese: "baixo",
    emeseNota: "Alta dose: moderado em algumas diretrizes.",
    administracao: [
      "IV, IM, VO e **intratecal** (apenas formulação sem conservante).",
      "**Alta dose** (≥ 500 mg/m²–g/m²): hidratação, **alcalinização urinária (pH urinário ≥ 7)** antes de iniciar, dosagem sérica do MTX e **resgate com leucovorina (ácido folínico)** no horário exato.",
    ],
    toxicidades: [
      "Mucosite, mielossupressão, hepatotoxicidade, **nefrotoxicidade** (precipita na urina ácida).",
      "Pneumonite, neurotoxicidade (sobretudo intratecal/alta dose).",
    ],
    cuidados: [
      "Medir pH de toda diurese em alta dose; só iniciar com pH ≥ 7 (bicarbonato conforme prescrição).",
      "Não atrasar a leucovorina; checar nível sérico de MTX nos horários.",
      "Interações que elevam o MTX: AINEs, sulfametoxazol-trimetoprima, penicilinas, inibidores de bomba de prótons — revisar a prescrição.",
      "Derrames (ascite, derrame pleural) retêm MTX e prolongam a toxicidade: comunicar.",
      "Antídoto de intoxicação grave: glucarpidase.",
    ],
    alerta: "Dose oral de uso autoimune é SEMANAL: erro de tomada diária pode matar.",
    cards: [
      { q: "MTX alta dose: qual o resgate e por que o horário é crítico?", a: "Leucovorina (ácido folínico), que 'resgata' as células normais. Atraso aumenta mucosite, mielo e nefrotoxicidade graves." },
      { q: "MTX alta dose: qual pH urinário exigir para iniciar e manter?", a: "pH urinário ≥ 7 (alcalinização com bicarbonato e hidratação), pois o MTX precipita em urina ácida." },
      { q: "MTX: cite medicamentos que aumentam sua toxicidade.", a: "AINEs, sulfametoxazol-trimetoprima, penicilinas e IBPs (reduzem a eliminação renal)." },
      { q: "MTX intratecal: que formulação usar?", a: "Somente sem conservantes (preservative-free), preparada especificamente para via intratecal." },
      { q: "MTX oral para artrite reumatoide: qual o erro de medicação clássico?", a: "Tomar diariamente uma dose que é SEMANAL. Orientar e conferir sempre a frequência." },
    ],
  },
  {
    id: "fluoruracila",
    classe: "antimetabolitos",
    nome: "Fluoruracila (5-FU)",
    comercial: "Fauldfluor, Fluoro-uracil",
    mecanismo: "Antipirimidina: inibe a timidilato sintase (fase S); a leucovorina potencializa o efeito.",
    indicacoes: "Colorretal (FOLFOX, FOLFIRI), estômago, pâncreas, cabeça e pescoço, mama.",
    tecido: "nao-vesicante",
    tecidoNota: "Pode ser irritante.",
    emese: "baixo",
    administracao: [
      "Bolus IV (após a leucovorina) e/ou **infusão contínua de 46 h** em **infusor elastomérico** ou bomba portátil, por cateter central.",
    ],
    toxicidades: [
      "**Mucosite** e **diarreia** (bolus), **síndrome mão-pé** (infusão contínua), mielossupressão.",
      "Cardiotoxicidade: **vasoespasmo coronariano** (dor torácica).",
      "Hiperpigmentação venosa, lacrimejamento, fotossensibilidade.",
      "Deficiência de DPD: toxicidade grave/fatal com doses habituais (antídoto: uridina triacetato).",
    ],
    cuidados: [
      "**Crioterapia oral** (lascas de gelo) durante o bolus, por ~30 min — não se o esquema tiver oxaliplatina.",
      "Orientar o paciente com infusor: não molhar, não deixar abaixo/acima do nível do cateter por muito tempo nem em calor excessivo, observar se o reservatório esvazia, o que fazer em vazamento (luvas, kit, contato).",
      "Dor torácica durante a infusão: parar e comunicar.",
    ],
    alerta: "Diarreia + mucosite intensas já no 1º ciclo: pensar em deficiência de DPD.",
    cards: [
      { q: "5-FU: qual medida previne mucosite no bolus?", a: "Crioterapia oral: gelo na boca ~30 min durante o bolus (vasoconstrição). Não usar se houver oxaliplatina no esquema." },
      { q: "5-FU em infusão contínua: principal toxicidade cutânea?", a: "Síndrome mão-pé (eritrodisestesia palmoplantar): hidratar mãos e pés, evitar atrito e calor." },
      { q: "5-FU: paciente com dor torácica durante a infusão. Hipótese e conduta?", a: "Vasoespasmo coronariano. Parar a infusão, ECG/sinais vitais, comunicar o médico." },
      { q: "5-FU: orientações ao paciente que vai para casa com infusor elastomérico?", a: "Proteger conexões, não molhar, manter na temperatura indicada, verificar esvaziamento, em vazamento usar luvas/kit e ligar para o serviço; retorno para retirada no horário." },
      { q: "5-FU: qual deficiência enzimática causa toxicidade grave?", a: "Deficiência de DPD (di-hidropirimidina desidrogenase). Antídoto: uridina triacetato." },
    ],
  },
  {
    id: "capecitabina",
    classe: "antimetabolitos",
    nome: "Capecitabina",
    comercial: "Xeloda",
    mecanismo: "Pró-droga oral do 5-FU.",
    indicacoes: "Colorretal (CAPOX), mama, estômago; radiossensibilizante no reto.",
    tecido: "nao-vesicante",
    tecidoNota: "Uso oral.",
    emese: "baixo",
    administracao: [
      "Via oral, 2x/dia, **até 30 min após as refeições**, com água; comprimidos inteiros (não triturar/partir).",
      "Ciclos típicos: 14 dias de uso + 7 de pausa.",
    ],
    toxicidades: [
      "**Síndrome mão-pé** (frequente), diarreia, mucosite, náusea, mielossupressão leve, hiperbilirrubinemia.",
    ],
    cuidados: [
      "Diário de tomadas e de efeitos; hidratante em mãos e pés, evitar calor e atrito.",
      "Diarreia ≥ 4 episódios/dia ou mão-pé com dor: suspender e ligar para o serviço.",
      "Interação com **varfarina** (aumenta INR) e fenitoína.",
    ],
    cards: [
      { q: "Capecitabina: como orientar a tomada?", a: "2x/dia, até 30 min após refeições, com água, comprimidos inteiros, manuseio sem tocar diretamente; não repor dose esquecida." },
      { q: "Capecitabina: principal efeito adverso a vigiar?", a: "Síndrome mão-pé (e diarreia). Suspender e ligar se houver dor/bolhas ou diarreia importante." },
      { q: "Capecitabina: interação medicamentosa clássica?", a: "Varfarina — eleva o INR; monitorar coagulação." },
    ],
  },
  {
    id: "citarabina",
    classe: "antimetabolitos",
    nome: "Citarabina (Ara-C)",
    comercial: "Aracytin, Citarax",
    mecanismo: "Análogo de pirimidina (fase S).",
    indicacoes: "Leucemias agudas (LMA: esquema 7+3, HiDAC), linfomas; intratecal.",
    tecido: "nao-vesicante",
    emese: "moderado",
    emeseNota: "Baixo em doses ≤ 1 g/m²; moderado acima.",
    administracao: [
      "IV contínua (7 dias no 7+3), IV em altas doses (HiDAC, 1–3 h), SC e intratecal (sem conservante).",
    ],
    toxicidades: [
      "Mielossupressão intensa.",
      "Altas doses: **conjuntivite química/ceratite** e **neurotoxicidade cerebelar** (ataxia, nistagmo, disartria).",
      "**Síndrome da citarabina**: febre, mialgia, dor óssea, rash, conjuntivite (6–12 h após).",
      "Mucosite, diarreia, hepatotoxicidade.",
    ],
    cuidados: [
      "HiDAC: **colírio de corticoide** (dexametasona/prednisolona) profilático durante e até 24–72 h após o fim, conforme protocolo.",
      "Avaliação cerebelar **antes de cada dose** em alta dose: fala, marcha, teste dedo-nariz, escrita — alteração: suspender e comunicar.",
    ],
    cards: [
      { q: "Citarabina em alta dose: qual colírio é obrigatório e por quê?", a: "Colírio de corticoide profilático, para prevenir conjuntivite química/ceratite." },
      { q: "Citarabina em alta dose: que avaliação fazer antes de cada dose?", a: "Cerebelar: fala (disartria), marcha/ataxia, nistagmo, teste dedo-nariz, escrita. Alterou: suspender e comunicar." },
      { q: "O que é a síndrome da citarabina?", a: "Febre, mialgia, dor óssea, rash e conjuntivite 6–12 h após a dose; tratada/prevenida com corticoide." },
    ],
  },
  {
    id: "gencitabina",
    classe: "antimetabolitos",
    nome: "Gencitabina",
    comercial: "Gemzar",
    mecanismo: "Análogo de pirimidina (fase S).",
    indicacoes: "Pâncreas, pulmão, bexiga, mama, ovário, vias biliares, linfomas.",
    tecido: "nao-vesicante",
    emese: "baixo",
    administracao: [
      "Infusão de **30 min** em SF 0,9%. Infusões mais longas (> 60 min) ou mais frequentes **aumentam a toxicidade**.",
    ],
    toxicidades: [
      "Mielossupressão (trombocitopenia), síndrome gripal (febre, mialgia) nas 24 h seguintes, rash, edema.",
      "Toxicidade pulmonar (dispneia, pneumonite), elevação de transaminases; raro: síndrome hemolítico-urêmica.",
    ],
    cuidados: [
      "Controlar o tempo de infusão na bomba.",
      "Orientar febre baixa nas primeiras 24 h (paracetamol se prescrito) × febre do nadir (procurar serviço).",
      "Dispneia nova: comunicar.",
    ],
    cards: [
      { q: "Gencitabina: tempo de infusão e por que respeitá-lo?", a: "30 minutos. Infusões prolongadas aumentam a mielotoxicidade." },
      { q: "Gencitabina: febre e mialgia nas primeiras 24 h. Explicação?", a: "Síndrome gripal pós-infusão, comum e autolimitada — diferenciar da febre neutropênica (que ocorre no nadir)." },
    ],
  },
  {
    id: "pemetrexede",
    classe: "antimetabolitos",
    nome: "Pemetrexede",
    comercial: "Alimta",
    mecanismo: "Antifolato multialvo.",
    indicacoes: "Pulmão não pequenas células não escamoso, mesotelioma.",
    tecido: "nao-vesicante",
    emese: "baixo",
    administracao: ["Infusão de **10 min** em SF 0,9%."],
    premed: [
      "**Ácido fólico** VO diário, começando 7 dias antes da 1ª dose e até 21 dias após a última.",
      "**Vitamina B12** IM, 1 semana antes da 1ª dose e a cada 9 semanas (3 ciclos).",
      "**Dexametasona** VO 2x/dia no dia anterior, no dia e no dia seguinte (previne rash).",
    ],
    toxicidades: ["Mielossupressão, mucosite, rash, fadiga, nefrotoxicidade."],
    cuidados: [
      "Confirmar adesão ao ácido fólico e data da última B12 antes de liberar.",
      "Revisar uso de AINEs se função renal reduzida.",
    ],
    cards: [
      { q: "Pemetrexede: quais suplementações são obrigatórias?", a: "Ácido fólico VO diário (início 7 dias antes) e vitamina B12 IM (1 semana antes e a cada 9 semanas). Reduzem mielo e mucosite." },
      { q: "Pemetrexede: por que dexametasona no dia anterior, no dia e no seguinte?", a: "Para prevenir o rash cutâneo." },
    ],
  },

  // ===== Antraciclinas e antibióticos =====
  {
    id: "doxorrubicina",
    classe: "antraciclinas",
    nome: "Doxorrubicina",
    comercial: "Adriblastina, Fauldoxo",
    mecanismo: "Antraciclina: intercala no DNA, inibe topoisomerase II e gera radicais livres.",
    indicacoes: "Mama (AC), linfomas (CHOP, ABVD), sarcomas, leucemias, bexiga.",
    tecido: "vesicante",
    emese: "moderado",
    emeseNota: "Alto quando combinada com ciclofosfamida (AC).",
    administracao: [
      "Bolus lento em Y com SF correndo (checando retorno venoso a cada 2–5 mL) ou infusão curta; contínua só por cateter central.",
    ],
    toxicidades: [
      "**Cardiotoxicidade cumulativa** (insuficiência cardíaca) — dose cumulativa máxima em torno de 450–550 mg/m² (menor se radioterapia mediastinal/trastuzumabe).",
      "Mielossupressão, mucosite, **alopecia total**, náusea.",
      "**Urina avermelhada** por 1–2 dias (não é sangue). Reação de flare. Hiperpigmentação de unhas.",
    ],
    cuidados: [
      "Conferir dose cumulativa e FEVE (ecocardiograma) antes; sinais de IC: dispneia, edema, taquicardia.",
      "Extravasamento: **compressa fria** + **dexrazoxano** em até 6 h; nunca calor.",
      "Orientar a coloração vermelha da urina para evitar susto.",
    ],
    alerta: "Doxorrubicina convencional ≠ lipossomal: NUNCA trocar uma pela outra.",
    cards: [
      { q: "Doxorrubicina: que toxicidade exige controle da dose cumulativa?", a: "Cardiotoxicidade (IC). Dose cumulativa máx. ~450–550 mg/m²; ecocardiograma/FEVE antes e durante." },
      { q: "Doxorrubicina: o paciente diz que a urina ficou vermelha. Conduta?", a: "Tranquilizar: é a cor do fármaco, dura 1–2 dias. Orientar isso antes da sessão." },
      { q: "Doxorrubicina extravasou. Compressa e antídoto?", a: "Compressa FRIA e dexrazoxano IV (iniciar em até 6 h, por 3 dias). Não usar calor." },
      { q: "Doxorrubicina lipossomal pode substituir a convencional na mesma dose?", a: "Não. Farmacocinética, dose e toxicidade são diferentes (a lipossomal é irritante e causa mão-pé e reação infusional). Troca = erro grave." },
    ],
  },
  {
    id: "epirrubicina",
    classe: "antraciclinas",
    nome: "Epirrubicina e daunorrubicina",
    comercial: "Farmorubicina / Daunoblastina",
    mecanismo: "Antraciclinas (mesmo mecanismo da doxorrubicina).",
    indicacoes: "Epirrubicina: mama (FEC/EC), estômago. Daunorrubicina: leucemias agudas (7+3).",
    tecido: "vesicante",
    emese: "moderado",
    administracao: ["Como a doxorrubicina: bolus em Y com checagem de retorno venoso ou infusão curta."],
    toxicidades: [
      "Cardiotoxicidade cumulativa (epirrubicina: ~900 mg/m²; daunorrubicina: ~400–550 mg/m²).",
      "Mielossupressão, mucosite, alopecia, urina avermelhada.",
    ],
    cuidados: [
      "Mesmo manejo de extravasamento das antraciclinas (frio + dexrazoxano).",
      "Somar doses cumulativas de TODAS as antraciclinas que o paciente já recebeu.",
    ],
    cards: [
      { q: "Paciente já recebeu doxorrubicina e agora vai receber epirrubicina. O que considerar?", a: "A cardiotoxicidade é cumulativa entre antraciclinas: somar exposições prévias e checar FEVE." },
      { q: "Classificação tecidual de todas as antraciclinas?", a: "Vesicantes. Extravasamento: frio + dexrazoxano." },
    ],
  },
  {
    id: "bleomicina",
    classe: "antraciclinas",
    nome: "Bleomicina",
    comercial: "Bonar, Blenoxane",
    mecanismo: "Antibiótico antitumoral: fragmenta o DNA (fase G2).",
    indicacoes: "Linfoma de Hodgkin (ABVD), tumores de testículo (BEP), escleroterapia pleural.",
    tecido: "nao-vesicante",
    emese: "minimo",
    administracao: [
      "IV, IM ou SC; dose em **unidades (UI)**.",
      "Em linfoma, alguns protocolos fazem **dose-teste** (1–2 UI) antes da 1ª dose pelo risco de reação idiossincrática.",
    ],
    toxicidades: [
      "**Toxicidade pulmonar** (pneumonite → fibrose), cumulativa — atenção acima de ~400 UI totais, idosos, função renal reduzida, tabagismo.",
      "Febre e calafrios nas horas seguintes; hiperpigmentação cutânea (estrias 'flagelares'), alterações ungueais.",
      "Pouca mielossupressão.",
    ],
    cuidados: [
      "Avaliar tosse seca, dispneia, estertores; prova de função pulmonar (DLCO) conforme protocolo.",
      "Registrar dose cumulativa; avisar anestesia em cirurgias futuras (FiO₂ alta piora a lesão pulmonar).",
    ],
    cards: [
      { q: "Bleomicina: principal toxicidade e o que vigiar?", a: "Toxicidade pulmonar cumulativa (fibrose). Tosse, dispneia, DLCO; registrar dose total (~400 UI)." },
      { q: "Bleomicina: por que avisar a anestesia em futuras cirurgias?", a: "Altas frações de oxigênio podem precipitar/agravar a lesão pulmonar em quem recebeu bleomicina." },
      { q: "Bleomicina: em que unidade é prescrita?", a: "Em unidades (UI), não em mg — atenção à conferência." },
    ],
  },
  {
    id: "mitomicina",
    classe: "antraciclinas",
    nome: "Mitomicina",
    comercial: "Mitocin",
    mecanismo: "Antibiótico alquilante.",
    indicacoes: "Canal anal (com 5-FU e radioterapia), bexiga (intravesical), estômago.",
    tecido: "vesicante",
    emese: "baixo",
    administracao: [
      "IV em bolus/infusão curta com técnica de vesicante; **intravesical** por sonda (reter ~1–2 h).",
    ],
    toxicidades: [
      "Mielossupressão tardia e cumulativa (nadir 4–6 semanas).",
      "Síndrome hemolítico-urêmica, toxicidade pulmonar; cistite química (intravesical).",
    ],
    cuidados: [
      "Extravasamento: compressa fria + DMSO tópico conforme protocolo; lesões podem aparecer tardiamente e longe do local.",
      "Intravesical: orientar reduzir líquidos antes, reter pelo tempo prescrito, urinar sentado, dar descarga 2x e lavar mãos/genitais.",
    ],
    cards: [
      { q: "Mitomicina: classificação tecidual e conduta no extravasamento?", a: "Vesicante. Compressa fria e DMSO tópico (conforme protocolo); vigiar lesões tardias." },
      { q: "Mitomicina intravesical: orientações após a instilação?", a: "Reter pelo tempo prescrito (~1–2 h), depois urinar sentado, descarga 2x com tampa fechada, lavar mãos e região genital; ingerir líquidos depois." },
    ],
  },

  // ===== Alcaloides da vinca =====
  {
    id: "vincristina",
    classe: "vinca",
    nome: "Vincristina",
    comercial: "Oncovin, Tecnocris",
    mecanismo: "Alcaloide da vinca: inibe a formação dos microtúbulos (fase M).",
    indicacoes: "LLA, linfomas (CHOP, R-CHOP), tumores pediátricos.",
    tecido: "vesicante",
    emese: "minimo",
    preparo: [
      "Dispensada **em minibag (ex.: 50 mL)** — não em seringa — com rótulo: **\"USO SOMENTE INTRAVENOSO — FATAL SE ADMINISTRADO POR OUTRAS VIAS\"**.",
    ],
    administracao: [
      "Infusão curta (5–10 min) em minibag ou bolus com técnica de vesicante.",
      "Dose frequentemente limitada a **2 mg por aplicação** (conferir protocolo).",
    ],
    toxicidades: [
      "**Neurotoxicidade** (dose-limitante): parestesias, perda de reflexos, dor mandibular, ptose, rouquidão.",
      "**Constipação e íleo paralítico** (neuropatia autonômica), retenção urinária, SIADH.",
      "Mielossupressão mínima.",
    ],
    cuidados: [
      "**NUNCA intratecal** — é fatal. Nunca deixar vincristina e medicamento intratecal no mesmo local/momento.",
      "Laxativo profilático; perguntar sobre evacuação a cada sessão.",
      "Extravasamento: **compressa quente + hialuronidase** (frio contraindicado).",
    ],
    alerta: "Vincristina intratecal é quase sempre fatal. Minibag + rótulo + checagem.",
    cards: [
      { q: "Vincristina: qual erro de via é fatal e como se previne?", a: "Administração intratecal. Prevenção: dispensar em minibag (não seringa), rótulo 'somente IV — fatal por outras vias', nunca levar junto com intratecais." },
      { q: "Vincristina: toxicidade dose-limitante?", a: "Neurotoxicidade (periférica e autonômica): parestesias, constipação/íleo paralítico, dor mandibular." },
      { q: "Vincristina: por que perguntar sobre o intestino a cada sessão?", a: "Neuropatia autonômica causa constipação e íleo paralítico — usar laxativo profilático e comunicar ausência de evacuação." },
      { q: "Vincristina: limite de dose usual por aplicação?", a: "Frequentemente 2 mg por dose (cap), conforme protocolo." },
    ],
  },
  {
    id: "vimblastina",
    classe: "vinca",
    nome: "Vimblastina",
    comercial: "Velban, Faulblastina",
    mecanismo: "Alcaloide da vinca (fase M).",
    indicacoes: "Linfoma de Hodgkin (ABVD), testículo, histiocitose.",
    tecido: "vesicante",
    emese: "minimo",
    administracao: ["Bolus/infusão curta (minibag) com técnica de vesicante. Também fatal por via intratecal."],
    toxicidades: [
      "**Mielossupressão** (dose-limitante — diferente da vincristina).",
      "Neurotoxicidade e constipação (menos que vincristina), mucosite.",
    ],
    cuidados: ["Extravasamento: calor + hialuronidase. Rótulo de 'fatal por via intratecal'."],
    cards: [
      { q: "Vimblastina × vincristina: qual a toxicidade dose-limitante de cada uma?", a: "Vimblastina: mielossupressão. Vincristina: neurotoxicidade." },
    ],
  },
  {
    id: "vinorelbina",
    classe: "vinca",
    nome: "Vinorelbina",
    comercial: "Navelbine",
    mecanismo: "Alcaloide da vinca semissintético (fase M).",
    indicacoes: "Pulmão, mama; também cápsulas orais.",
    tecido: "vesicante",
    emese: "minimo",
    administracao: [
      "Infusão **curta, de 6–10 min**, seguida de **lavagem com ≥ 75–125 mL de SF 0,9%** (reduz flebite).",
    ],
    toxicidades: [
      "**Neutropenia** (dose-limitante), flebite/dor venosa, constipação, neuropatia.",
    ],
    cuidados: [
      "Infusões longas aumentam a flebite — respeitar o tempo curto e o flush.",
      "Extravasamento: calor + hialuronidase.",
    ],
    cards: [
      { q: "Vinorelbina: como administrar para reduzir flebite?", a: "Infusão curta (6–10 min) e lavar a veia com ≥ 75–125 mL de SF 0,9% logo depois." },
      { q: "Vinorelbina: toxicidade dose-limitante?", a: "Neutropenia." },
    ],
  },

  // ===== Taxanos =====
  {
    id: "paclitaxel",
    classe: "taxanos",
    nome: "Paclitaxel",
    comercial: "Taxol, Paclitax",
    mecanismo: "Taxano: estabiliza os microtúbulos (fase M).",
    indicacoes: "Mama, ovário, pulmão, estômago, cabeça e pescoço, colo do útero.",
    tecido: "irritante",
    tecidoNota: "Irritante com propriedades vesicantes (muitas instituições o tratam como vesicante).",
    emese: "baixo",
    preparo: [
      "Frasco/bolsa de **vidro ou poliolefina** e **equipo sem PVC/DEHP** (o veículo Cremophor® extrai o DEHP do PVC).",
      "**Filtro em linha de 0,22 µm**.",
    ],
    premed: [
      "Dexametasona (VO 12 h e 6 h antes, ou IV ~30 min antes), anti-H1 (difenidramina/dexclorfeniramina) e anti-H2 (ex.: famotidina) 30–60 min antes.",
    ],
    administracao: [
      "Infusão de 3 h (a cada 3 semanas) ou 1 h (semanal); antes das platinas.",
    ],
    toxicidades: [
      "**Hipersensibilidade** (Cremophor) nos primeiros minutos.",
      "**Neuropatia periférica** cumulativa, mialgia/artralgia 2–3 dias após, **alopecia total**, mielossupressão.",
      "Bradicardia assintomática; contém álcool.",
    ],
    cuidados: [
      "Confirmar que a pré-medicação foi tomada/feita no horário antes de instalar.",
      "Permanecer com o paciente nos primeiros 10–15 min; sinais vitais conforme protocolo.",
      "Perguntar sobre formigamento/dormência nas mãos e pés a cada ciclo.",
    ],
    alerta: "Sem filtro 0,22 µm e sem equipo livre de PVC = não instalar.",
    cards: [
      { q: "Paclitaxel: que equipo e filtro usar?", a: "Equipo sem PVC/DEHP (polietileno/poliolefina) com filtro em linha de 0,22 µm; bolsa de vidro ou poliolefina." },
      { q: "Paclitaxel: pré-medicação típica e motivo?", a: "Dexametasona + anti-H1 + anti-H2, para prevenir hipersensibilidade ao veículo Cremophor EL." },
      { q: "Paclitaxel: toxicidade cumulativa a investigar a cada ciclo?", a: "Neuropatia periférica (formigamento, dormência, dificuldade para abotoar/escrever)." },
      { q: "Paclitaxel: dor muscular e articular 2–3 dias após a dose. Explicação?", a: "Mialgia/artralgia esperada; analgésico conforme prescrição e reavaliar se intensa." },
    ],
  },
  {
    id: "docetaxel",
    classe: "taxanos",
    nome: "Docetaxel",
    comercial: "Taxotere, Docelibbs",
    mecanismo: "Taxano (fase M).",
    indicacoes: "Mama (TC, TAC), próstata, pulmão, estômago (FLOT), cabeça e pescoço.",
    tecido: "irritante",
    tecidoNota: "Irritante com propriedades vesicantes.",
    emese: "baixo",
    preparo: ["Preferir bolsa/equipo sem PVC. Contém polissorbato 80 e **etanol**."],
    premed: [
      "**Dexametasona 8 mg VO 2x/dia por 3 dias, começando no dia anterior** (previne retenção hídrica e hipersensibilidade) — esquema de próstata é diferente.",
    ],
    administracao: ["Infusão de 1 h."],
    toxicidades: [
      "**Neutropenia** (dose-limitante) e neutropenia febril.",
      "**Retenção hídrica** (edema, derrames), hipersensibilidade.",
      "Alterações ungueais (onicólise), alopecia, neuropatia, mucosite, lacrimejamento.",
    ],
    cuidados: [
      "Confirmar a dexametasona do dia anterior; pesar e avaliar edema.",
      "**Crioterapia de mãos e pés** (luvas/meias congeladas) durante a infusão reduz toxicidade ungueal.",
      "Orientar sobre o álcool do veículo (evitar dirigir logo após).",
    ],
    cards: [
      { q: "Docetaxel: qual pré-medicação e quando começar?", a: "Dexametasona 8 mg 2x/dia por 3 dias, iniciando no dia anterior à infusão — previne retenção hídrica e hipersensibilidade." },
      { q: "Docetaxel: o que a crioterapia de mãos e pés previne?", a: "Toxicidade ungueal (onicólise) e cutânea." },
      { q: "Docetaxel: toxicidade dose-limitante?", a: "Neutropenia." },
    ],
  },

  // ===== Topoisomerase =====
  {
    id: "etoposideo",
    classe: "topoisomerase",
    nome: "Etoposídeo (VP-16)",
    comercial: "Vepesid, Etopos",
    mecanismo: "Inibidor da topoisomerase II (fases S/G2).",
    indicacoes: "Pulmão pequenas células, testículo (BEP), linfomas, leucemias, tumores pediátricos.",
    tecido: "irritante",
    emese: "baixo",
    preparo: [
      "Concentração final **≤ 0,4 mg/mL** (acima disso precipita); inspecionar a bolsa.",
      "Veículo com polissorbato 80/álcool; fosfato de etoposídeo (Etopophos) é alternativa em reação ou restrição de volume.",
    ],
    administracao: [
      "Infusão em **no mínimo 30–60 min**: infusão rápida causa **hipotensão**.",
    ],
    toxicidades: [
      "Mielossupressão (dose-limitante), hipotensão na infusão rápida, hipersensibilidade.",
      "Alopecia, mucosite, náusea leve; leucemia secundária a longo prazo.",
    ],
    cuidados: ["Pressão arterial durante a infusão; se hipotensão, parar e comunicar (reiniciar mais lento)."],
    cards: [
      { q: "Etoposídeo: por que não infundir rapidamente?", a: "Causa hipotensão. Infundir em pelo menos 30–60 min e monitorar a PA." },
      { q: "Etoposídeo: concentração máxima na bolsa?", a: "Até 0,4 mg/mL — acima disso precipita. Inspecionar a bolsa antes e durante." },
    ],
  },
  {
    id: "irinotecano",
    classe: "topoisomerase",
    nome: "Irinotecano",
    comercial: "Camptosar",
    mecanismo: "Inibidor da topoisomerase I.",
    indicacoes: "Colorretal (FOLFIRI, FOLFIRINOX), estômago, pâncreas.",
    tecido: "irritante",
    emese: "moderado",
    administracao: ["Infusão de 30–90 min em SG 5% ou SF 0,9%."],
    toxicidades: [
      "**Diarreia aguda (colinérgica)** nas primeiras 24 h: cólica, sudorese, salivação, lacrimejamento, rinorreia, miose, bradicardia.",
      "**Diarreia tardia** (após 24 h; pico ~5 dias) — pode ser grave e fatal com neutropenia.",
      "Neutropenia; variante **UGT1A1\*28** aumenta toxicidade.",
    ],
    cuidados: [
      "Síndrome colinérgica: **atropina** conforme prescrição (muitos serviços fazem profilaxia).",
      "Diarreia tardia: **loperamida** — 4 mg na 1ª evacuação líquida e 2 mg a cada 2 h (4 mg a cada 4 h à noite) até 12 h sem diarreia; hidratação; procurar o serviço se durar > 24–48 h ou se houver febre.",
      "Entregar loperamida e orientação por escrito na 1ª sessão.",
    ],
    alerta: "Diarreia tardia + febre após irinotecano = emergência.",
    cards: [
      { q: "Irinotecano: sinais da síndrome colinérgica aguda e tratamento?", a: "Nas primeiras 24 h: diarreia, cólica, sudorese, salivação, lacrimejamento, miose, bradicardia. Tratamento/profilaxia: atropina." },
      { q: "Irinotecano: como orientar a loperamida para diarreia tardia?", a: "4 mg na primeira evacuação líquida, depois 2 mg a cada 2 h (4 mg a cada 4 h à noite) até 12 h sem diarreia; hidratação e procurar o serviço se > 24–48 h ou febre." },
      { q: "Irinotecano: que variante genética aumenta a toxicidade?", a: "UGT1A1*28 (síndrome de Gilbert) — maior risco de neutropenia e diarreia." },
    ],
  },

  // ===== Monoclonais e outros =====
  {
    id: "rituximabe",
    classe: "alvo",
    nome: "Rituximabe",
    comercial: "MabThera, Riximyo (biossimilares)",
    mecanismo: "Anticorpo monoclonal anti-CD20 (linfócitos B).",
    indicacoes: "Linfomas não Hodgkin de células B (R-CHOP), LLC; doenças autoimunes.",
    tecido: "nao-vesicante",
    emese: "minimo",
    premed: ["Paracetamol + anti-histamínico (± corticoide) 30–60 min antes."],
    administracao: [
      "**Nunca em bolus/push.** 1ª infusão: iniciar a **50 mg/h** e, sem reação, aumentar **50 mg/h a cada 30 min** até 400 mg/h.",
      "Infusões seguintes: iniciar a 100 mg/h, aumentar 100 mg/h a cada 30 min até 400 mg/h (ou infusão rápida de 90 min se tolerado, conforme protocolo).",
      "Formulação **subcutânea** a partir do 2º ciclo em alguns protocolos (observar 15 min ou mais após).",
    ],
    toxicidades: [
      "**Reação infusional** (sobretudo na 1ª infusão): febre, calafrios, rigidez, hipotensão, broncoespasmo.",
      "Reativação de **hepatite B**, infecções, síndrome de lise tumoral (alta carga tumoral), LMP (rara).",
    ],
    cuidados: [
      "Sorologia de hepatite B antes de iniciar.",
      "Reação: parar, tratar, e reiniciar a **metade da velocidade** após resolução (conforme protocolo).",
      "Sinais vitais a cada aumento de velocidade.",
    ],
    cards: [
      { q: "Rituximabe: velocidade inicial e escalonamento na 1ª infusão?", a: "Iniciar a 50 mg/h e aumentar 50 mg/h a cada 30 min, até 400 mg/h, se não houver reação." },
      { q: "Rituximabe: após reação infusional resolvida, como reiniciar?", a: "Com metade da velocidade em que ocorreu a reação, conforme protocolo e liberação médica." },
      { q: "Rituximabe: qual exame é obrigatório antes de iniciar?", a: "Sorologia de hepatite B (risco de reativação)." },
      { q: "Rituximabe pode ser feito em bolus?", a: "Nunca. Somente infusão IV controlada (ou a formulação SC específica)." },
    ],
  },
  {
    id: "trastuzumabe",
    classe: "alvo",
    nome: "Trastuzumabe",
    comercial: "Herceptin (e biossimilares)",
    mecanismo: "Anticorpo monoclonal anti-HER2.",
    indicacoes: "Câncer de mama e gástrico HER2-positivos.",
    tecido: "nao-vesicante",
    emese: "minimo",
    administracao: [
      "Dose de ataque em **90 min**; se bem tolerada, manutenções em **30 min**. Observação após as primeiras infusões.",
      "Formulação **subcutânea** de dose fixa (600 mg) em ~2–5 min, na coxa.",
    ],
    toxicidades: [
      "**Cardiotoxicidade** (queda da FEVE, insuficiência cardíaca) — em geral reversível.",
      "Reação infusional (febre, calafrios) principalmente na 1ª dose; diarreia.",
    ],
    cuidados: [
      "Ecocardiograma/FEVE basal e a cada ~3 meses; observar dispneia, edema, ganho de peso.",
      "Conferir nome completo: **trastuzumabe ≠ trastuzumabe entansina (T-DM1, Kadcyla) ≠ trastuzumabe deruxtecana (Enhertu)** — doses e indicações diferentes.",
    ],
    alerta: "Trastuzumabe × T-DM1 × T-DXd: nomes parecidos, medicamentos diferentes.",
    cards: [
      { q: "Trastuzumabe: qual toxicidade monitorar e como?", a: "Cardiotoxicidade: FEVE por ecocardiograma basal e a cada ~3 meses; sinais de IC." },
      { q: "Trastuzumabe: tempo da 1ª infusão e das seguintes?", a: "Ataque em 90 min; se bem tolerado, manutenções em 30 min." },
      { q: "Trastuzumabe e trastuzumabe entansina são intercambiáveis?", a: "Não. T-DM1 (Kadcyla) é um conjugado anticorpo-fármaco com dose e toxicidade próprias. Conferir o nome completo." },
    ],
  },
  {
    id: "bevacizumabe",
    classe: "alvo",
    nome: "Bevacizumabe",
    comercial: "Avastin (e biossimilares)",
    mecanismo: "Anticorpo monoclonal anti-VEGF (antiangiogênico).",
    indicacoes: "Colorretal, pulmão, ovário, colo do útero, glioblastoma, rim.",
    tecido: "nao-vesicante",
    emese: "minimo",
    administracao: [
      "1ª infusão em **90 min**; se tolerada, 2ª em **60 min** e as seguintes em **30 min**. Não fazer bolus.",
    ],
    toxicidades: [
      "**Hipertensão**, **proteinúria**, sangramentos, tromboembolismo.",
      "**Perfuração gastrointestinal**, **prejuízo da cicatrização** de feridas.",
    ],
    cuidados: [
      "Aferir PA a cada sessão; **fita urinária** para proteinúria antes da dose.",
      "Suspender pelo menos **28 dias antes e após** cirurgias eletivas (até cicatrização).",
      "Orientar sinais de perfuração (dor abdominal intensa) e sangramento.",
    ],
    cards: [
      { q: "Bevacizumabe: o que checar antes de cada dose?", a: "Pressão arterial e proteinúria (fita urinária), além de sangramentos e feridas." },
      { q: "Bevacizumabe e cirurgia: qual o intervalo?", a: "Suspender por pelo menos 28 dias antes e retomar ≥ 28 dias após, com ferida cicatrizada (prejudica cicatrização)." },
      { q: "Bevacizumabe: escalonamento de tempo de infusão?", a: "90 min na 1ª; 60 min na 2ª; 30 min a partir da 3ª, se bem tolerado." },
    ],
  },
  {
    id: "asparaginase",
    classe: "alvo",
    nome: "L-asparaginase / pegaspargase",
    comercial: "Leuginase, Oncaspar",
    mecanismo: "Enzima que depleta a asparagina, aminoácido essencial para os blastos.",
    indicacoes: "Leucemia linfoblástica aguda.",
    tecido: "nao-vesicante",
    emese: "baixo",
    administracao: ["IM ou IV conforme formulação/protocolo; observar o paciente por **pelo menos 1 h** após."],
    toxicidades: [
      "**Hipersensibilidade/anafilaxia** (anticorpos — maior risco em reexposição).",
      "**Pancreatite**, **trombose** e sangramento (queda de fibrinogênio e antitrombina), **hiperglicemia**, hepatotoxicidade.",
    ],
    cuidados: [
      "Material de anafilaxia à beira-leito; sinais vitais.",
      "Glicemia capilar, dor abdominal (pancreatite), sinais de trombose (cefaleia, déficits, edema de membro).",
    ],
    cards: [
      { q: "Asparaginase: quanto tempo observar após a dose e por quê?", a: "No mínimo 1 h, pelo risco de anafilaxia; kit de emergência à beira-leito." },
      { q: "Asparaginase: cite 3 toxicidades além da hipersensibilidade.", a: "Pancreatite, trombose/coagulopatia (queda de fibrinogênio e antitrombina) e hiperglicemia (também hepatotoxicidade)." },
    ],
  },
];

export const FICHAS = [...PRINCIPIOS, ...FARMACOS];

export const fichaById = (id) => FICHAS.find((f) => f.id === id);

// Cartões gerados a partir dos campos de cada fármaco + cartões escritos à mão.
export function cardsOf(ficha) {
  const auto = [];
  if (ficha.tecido) {
    auto.push({
      q: `${ficha.nome}: vesicante, irritante ou não vesicante?`,
      a: `${TECIDO[ficha.tecido]}.${ficha.tecidoNota ? " " + ficha.tecidoNota : ""}`,
    });
  }
  if (ficha.emese) {
    auto.push({
      q: `${ficha.nome}: qual o potencial emetogênico?`,
      a: `${EMESE[ficha.emese]}.${ficha.emeseNota ? " " + ficha.emeseNota : ""}`,
    });
  }
  return [...auto, ...ficha.cards];
}

// Tabelas de consulta rápida.
export const ANTIDOTOS = [
  ["Antraciclinas (doxo, epi, dauno, ida)", "Extravasamento", "Compressa fria + dexrazoxano IV (até 6 h, 3 dias) ou DMSO tópico"],
  ["Mitomicina", "Extravasamento", "Compressa fria + DMSO tópico"],
  ["Alcaloides da vinca", "Extravasamento", "Compressa quente + hialuronidase SC"],
  ["Mecloretamina", "Extravasamento", "Tiossulfato de sódio SC"],
  ["Ciclofosfamida (alta dose) / ifosfamida", "Cistite hemorrágica", "Mesna + hidratação"],
  ["Ifosfamida", "Encefalopatia", "Azul de metileno (tratamento)"],
  ["Metotrexato (alta dose)", "Toxicidade sistêmica", "Leucovorina (resgate); glucarpidase na intoxicação"],
  ["Fluoruracila / capecitabina", "Superdose ou deficiência de DPD", "Uridina triacetato"],
  ["Antraciclinas", "Cardioproteção (selecionados)", "Dexrazoxano"],
  ["Irinotecano", "Síndrome colinérgica aguda", "Atropina"],
  ["Irinotecano", "Diarreia tardia", "Loperamida em alta dose"],
];

export const CUIDADOS_ESPECIAIS = [
  ["Proteger da luz", "Dacarbazina (também: lipossomas e vários outros no armazenamento — ver bula)"],
  ["Equipo sem PVC/DEHP", "Paclitaxel (obrigatório), docetaxel e etoposídeo concentrado (preferível)"],
  ["Filtro em linha 0,22 µm", "Paclitaxel"],
  ["Somente SG 5%", "Oxaliplatina (incompatível com cloreto)"],
  ["Preferir SF 0,9%", "Cisplatina (cloreto estabiliza), gencitabina, pemetrexede, rituximabe"],
  ["Sem alumínio", "Cisplatina, carboplatina"],
  ["Minibag + rótulo 'fatal por outras vias'", "Vincristina, vimblastina, vinorelbina"],
  ["Tempo mínimo de infusão", "Etoposídeo ≥ 30–60 min (hipotensão)"],
  ["Tempo máximo de infusão", "Gencitabina 30 min (mais longo = mais tóxico)"],
  ["Escalonar velocidade", "Rituximabe; tempos decrescentes: trastuzumabe, bevacizumabe"],
  ["Concentração máxima", "Etoposídeo ≤ 0,4 mg/mL"],
  ["Nunca bolus", "Anticorpos monoclonais (rituximabe, trastuzumabe, bevacizumabe)"],
];
