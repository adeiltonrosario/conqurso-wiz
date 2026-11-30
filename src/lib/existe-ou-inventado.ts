/**
 * Modalidade "Existe ou é inventado?" — genérica, pronta para qualquer
 * banca e prova. Aprovada pelo dono em 29/11/2026 ("Isso vai para o App
 * dessa mesma forma") e redirecionada no mesmo dia: conteúdo prioritário
 * VUNESP (TJ SP, 14/03/2027); rodadas PC-BA (AOCP) continuam como dados.
 *
 * Dimensões de cada rodada: banca + exame/cargo + assunto. Nada fica fixo
 * em PC-BA no código da modalidade: a banca/exame é um dado da rodada e
 * a interface deixa trocar (ver `SecaoExisteOuInventado`).
 *
 * Conteúdo — só o que foi verificado nos documentos de pares:
 * - VUNESP: `prova-estrategica-tjsp-vunesp-fase1-2026-11-29.md` (45 pares).
 *   Itens reais: só das leituras dos pares. Itens inventados: só dos
 *   distratores/variantes já presentes no documento — cada inventado traz
 *   `fonte` dizendo de onde saiu. Nada foi inventado sem verificação.
 * - PC-BA: v4 (`prova-estrategica-top5-pcba-2026-11-28-v4.md`, Pares 6, 23, 24).
 *
 * Padrão da modalidade (obrigatório, sem exceção):
 * 1. Um assunto por rodada, separado.
 * 2. Botões EXISTE / INVENTADO — verde (acertou) ou vermelho (errou) na hora.
 * 3. Depois de tocar: Peladinha + Onde olhar (o artigo exato).
 * 4. No final: caixa "Para ler e gravar" com o ARTIGO ESCRITO (o texto do
 *    artigo, não só a referência) + lista dos reais + inventados.
 * 5. Na caixa final, a frase de gravar (macete) do assunto.
 * 6. Placar ("Acertos: X de Y") + botão "Refazer" que embaralha.
 * Posição: Treinar > Questões, LOGO ABAIXO das questões do assunto.
 */

import { chaveMateria } from "./incidencia-provas";

/** Um item para julgar: existe na lista fechada ou foi inventado. */
export type ItemExisteOuInventado = {
  id: string;
  /** O nome do item (órgão, princípio, falta, remédio...) ou uma afirmação sobre a lista. */
  texto: string;
  /** false = existe na lista fechada; true = inventado (não consta da lista). */
  inventado: boolean;
  /** O detalhe que entrega a resposta, direto. */
  peladinha: string;
  /** O artigo exato onde olhar. */
  ondeOlhar: string;
  /**
   * De onde saiu o item inventado (prova/questão do documento de pares).
   * Obrigatório para inventados — nenhum item inventado entra sem fonte.
   */
  fonte?: string | undefined;
};

/** Uma rodada = um assunto taxativo (lista fechada) de uma banca/exame. */
export type RodadaExisteOuInventado = {
  id: string;
  /** Banca da prova (ex.: "VUNESP", "AOCP"). */
  banca: string;
  /** Exame/concurso (ex.: "TJ SP", "PC-BA"). */
  exame: string;
  /** Cargo(s) a que a rodada vale (ex.: "Escrevente e Oficial"). */
  cargo: string;
  /** Matéria do edital (ex.: "Direito Constitucional"). */
  materia: string;
  /** O assunto taxativo da rodada — um só por rodada. */
  assunto: string;
  /** Referência ao documento de pares (ex.: "Par 17"). */
  par?: string | undefined;
  /** Lei/regra da lista (ex.: "CF, art. 5º"). */
  lei: string;
  /** Referência curta do artigo (ex.: "art. 5º, LXVIII–LXXIII"). */
  artigoRef: string;
  /** O artigo/regra ESCRITO, linha por linha, para a caixa "Para ler e gravar". */
  artigoEscrito: string[];
  /** Frase de gravar (macete) do assunto — ausente quando o dono ainda não definiu uma. */
  fraseGravar?: string | undefined;
  /** Aviso que aparece na caixa final (ex.: inciso revogado, troca da banca). */
  observacao?: string | undefined;
  /** Palavras que casam com o assunto da questão (comparação sem acento). */
  palavrasChave: string[];
  /** Âncora da lei no texto da questão (ex.: "11.370", "art. 5", "10.261"). */
  gatilhoLei: string;
  /** Marcadores que, junto com o gatilho da lei, identificam o assunto no texto. */
  gatilhoMarcadores: string[];
  itens: ItemExisteOuInventado[];
};

/* ------------------------------------------------------------------ */
/* VUNESP — TJ SP (prioridade: próxima prova, 14/03/2027)             */
/* ------------------------------------------------------------------ */

const REMEDIOS_CONSTITUCIONAIS: RodadaExisteOuInventado = {
  id: "vunesp-remedios-constitucionais-art5",
  banca: "VUNESP",
  exame: "TJ SP",
  cargo: "Escrevente e Oficial",
  materia: "Direito Constitucional",
  assunto: "Remédios constitucionais",
  par: "Par 17",
  lei: "CF, art. 5º",
  artigoRef: "art. 5º, LXVIII–LXXIII e LXXVII",
  artigoEscrito: [
    "Art. 5º, LXVIII — conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder;",
    "Art. 5º, LXIX — conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público;",
    "Art. 5º, LXX — o mandado de segurança coletivo pode ser impetrado por: a) partido político com representação no Congresso Nacional; b) organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano, em defesa dos interesses de seus membros ou associados;",
    "Art. 5º, LXXII — conceder-se-á habeas data: a) para assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais ou de caráter público; b) para a retificação de dados, quando não se prefira fazê-lo por processo sigiloso, judicial ou administrativo;",
    "Art. 5º, LXXIII — qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência;",
    "Art. 5º, LXXVII — são gratuitas as ações de habeas corpus e habeas data, e, na forma da lei, os atos necessários ao exercício da cidadania.",
  ],
  fraseGravar: "Habeas corpus, mandado de segurança, habeas data, ação popular.",
  palavrasChave: [
    "remedio",
    "habeas",
    "mandado de seguranca",
    "acao popular",
    "habeas data",
    "habeas corpus",
  ],
  gatilhoLei: "art. 5",
  gatilhoMarcadores: ["habeas", "mandado de seguranca", "acao popular", "remedio"],
  itens: [
    {
      id: "hc",
      texto: "Habeas corpus",
      inventado: false,
      peladinha: "Para a liberdade de locomoção — LXVIII.",
      ondeOlhar: "CF, art. 5º, LXVIII.",
    },
    {
      id: "ms",
      texto: "Mandado de segurança",
      inventado: false,
      peladinha: "Para direito líquido e certo — LXIX.",
      ondeOlhar: "CF, art. 5º, LXIX.",
    },
    {
      id: "acp",
      texto: "Ação civil pública",
      inventado: true,
      peladinha: "Não é remédio constitucional do art. 5º — é da Lei nº 7.347/1985.",
      ondeOlhar: "CF, art. 5º — a ação civil pública não está na lista.",
      fonte: "Fase 1, Par 17 — Q34, alternativa (E) e Por quê.",
    },
    {
      id: "hd",
      texto: "Habeas data",
      inventado: false,
      peladinha: "Para conhecer ou retificar informações em bancos de dados — LXXII.",
      ondeOlhar: "CF, art. 5º, LXXII.",
    },
    {
      id: "msc",
      texto: "Mandado de segurança coletivo",
      inventado: false,
      peladinha: "Partido político só com representação no Congresso Nacional — LXX.",
      ondeOlhar: "CF, art. 5º, LXX.",
    },
    {
      id: "ms-gratuito",
      texto: "As ações de mandado de segurança são gratuitas",
      inventado: true,
      peladinha: "Gratuitas são as ações de habeas corpus e habeas data — LXXVII.",
      ondeOlhar: "CF, art. 5º, LXXVII.",
      fonte: "Fase 1, Par 17 — Q33, alternativa (C) e Por quê.",
    },
    {
      id: "ap",
      texto: "Ação popular",
      inventado: false,
      peladinha: "Para anular ato lesivo ao patrimônio público — LXXIII.",
      ondeOlhar: "CF, art. 5º, LXXIII.",
    },
    {
      id: "reu-isento",
      texto: "O réu da ação popular está isento de custas e sucumbência",
      inventado: true,
      peladinha: "A isenção é só do autor, salvo má-fé — LXXIII.",
      ondeOlhar: "CF, art. 5º, LXXIII.",
      fonte: "Fase 1, Par 17 — Q33, alternativa (E) e Por quê.",
    },
  ],
};

const PROIBICOES_FUNCIONARIO: RodadaExisteOuInventado = {
  id: "vunesp-proibicoes-funcionario-art242",
  banca: "VUNESP",
  exame: "TJ SP",
  cargo: "Escrevente e Oficial",
  materia: "Direito Administrativo",
  assunto: "Proibições do funcionário",
  par: "Par 41",
  lei: "Lei 10.261/1968",
  artigoRef: "art. 242",
  artigoEscrito: [
    "Art. 242 — Ao funcionário é proibido:",
    "II — retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição;",
    "III — entreter-se, durante as horas de trabalho, em palestras, leituras ou outras atividades estranhas ao serviço;",
    "IV — deixar de comparecer ao serviço sem causa justificada;",
    "V — tratar de interesses particulares na repartição;",
    "VI — promover manifestações de apreço ou desapreço dentro da repartição, ou tornar-se solidário com elas;",
    "VII — exercer comércio entre os companheiros de serviço, promover ou subscrever listas de donativos dentro da repartição; e",
    "VIII — empregar material do serviço público em serviço particular.",
  ],
  fraseGravar: "Retira, entretém, falta, trata, manifesta, comercia, emprega.",
  observacao: "O inciso I do art. 242 está revogado — a lista começa no inciso II.",
  palavrasChave: ["proibic", "estatuto dos funcionarios", "art. 242", "art. 243", "donativos"],
  gatilhoLei: "10.261",
  gatilhoMarcadores: ["art. 242", "art. 243", "proibic", "donativos", "lista de donativos"],
  itens: [
    {
      id: "ii",
      texto:
        "Retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição",
      inventado: false,
      peladinha: "Art. 242, II.",
      ondeOlhar: "Lei 10.261/1968, art. 242, II.",
    },
    {
      id: "cursos",
      texto: "Participar de cursos não relacionados ao cargo durante o horário de expediente",
      inventado: true,
      peladinha:
        "O Estatuto não proíbe a participação em cursos — a alternativa inventa essa proibição.",
      ondeOlhar:
        "Lei 10.261/1968, art. 242, III — o que é proibido é entreter-se em palestras, leituras ou outras atividades estranhas ao serviço.",
      fonte: "Fase 1, Par 41 — Q81, alternativa (a) e Por quê.",
    },
    {
      id: "iii",
      texto:
        "Entreter-se, durante as horas de trabalho, em palestras, leituras ou outras atividades estranhas ao serviço",
      inventado: false,
      peladinha: "Art. 242, III.",
      ondeOlhar: "Lei 10.261/1968, art. 242, III.",
    },
    {
      id: "donativos-chefia",
      texto: "Promover lista de donativos dentro da repartição, com prévia autorização da chefia",
      inventado: true,
      peladinha:
        "A proibição do art. 242, VII é absoluta — não há exceção por autorização da chefia.",
      ondeOlhar: "Lei 10.261/1968, art. 242, VII.",
      fonte: "Fase 1, Par 41 — Q80, alternativa (b) e Por quê.",
    },
    {
      id: "iv",
      texto: "Deixar de comparecer ao serviço sem causa justificada",
      inventado: false,
      peladinha: "Art. 242, IV.",
      ondeOlhar: "Lei 10.261/1968, art. 242, IV.",
    },
    {
      id: "donativos-enferma",
      texto: "Promover lista de donativos em favor de pessoa enferma da própria família",
      inventado: true,
      peladinha: "Não há exceção para pessoa enferma nem para familiar — a proibição é sempre.",
      ondeOlhar: "Lei 10.261/1968, art. 242, VII.",
      fonte: "Fase 1, Par 41 — Q80, alternativas (c) e (d) e Por quê.",
    },
    {
      id: "v",
      texto: "Tratar de interesses particulares na repartição",
      inventado: false,
      peladinha: "Art. 242, V.",
      ondeOlhar: "Lei 10.261/1968, art. 242, V.",
    },
    {
      id: "vi",
      texto: "Promover manifestações de apreço ou desapreço dentro da repartição",
      inventado: false,
      peladinha: "Art. 242, VI.",
      ondeOlhar: "Lei 10.261/1968, art. 242, VI.",
    },
    {
      id: "vii",
      texto:
        "Exercer comércio entre os companheiros de serviço, promover ou subscrever listas de donativos dentro da repartição",
      inventado: false,
      peladinha: "Art. 242, VII — promover OU subscrever, os dois são proibidos.",
      ondeOlhar: "Lei 10.261/1968, art. 242, VII.",
    },
    {
      id: "viii",
      texto: "Empregar material do serviço público em serviço particular",
      inventado: false,
      peladinha: "Art. 242, VIII.",
      ondeOlhar: "Lei 10.261/1968, art. 242, VIII.",
    },
  ],
};

const IMPEDIMENTO_JUIZ: RodadaExisteOuInventado = {
  id: "vunesp-impedimento-juiz-art252",
  banca: "VUNESP",
  exame: "TJ SP",
  cargo: "Escrevente",
  materia: "Direito Processual Penal",
  assunto: "Impedimento do juiz",
  par: "Par 32",
  lei: "CPP",
  artigoRef: "art. 252",
  artigoEscrito: [
    "Art. 252 — O juiz não poderá exercer jurisdição no processo em que:",
    "I — tiver funcionado seu cônjuge ou parente, consanguíneo ou afim, em linha reta ou colateral até o terceiro grau, inclusive, como defensor ou advogado, órgão do Ministério Público, autoridade policial, auxiliar da justiça ou perito;",
    "II — ele próprio houver desempenhado qualquer dessas funções ou servido como testemunha;",
    "III — tiver funcionado como juiz de outra instância, pronunciando-se, de fato ou de direito, sobre a questão;",
    "IV — ele próprio ou seu cônjuge ou parente, consanguíneo ou afim em linha reta ou colateral até o terceiro grau, inclusive, for parte ou diretamente interessado no feito.",
  ],
  fraseGravar: "Parente atuou, ele testemunhou, julgou antes, é interessado.",
  observacao:
    "Os itens inventados desta rodada são causas de SUSPEIÇÃO (art. 254) ou passam do 3º grau — a banca troca 'impedido' por 'suspeito'.",
  palavrasChave: ["impedimento", "suspeicao", "art. 252", "art. 254", "suspeito", "impedido"],
  gatilhoLei: "art. 252",
  gatilhoMarcadores: ["impedimento", "suspeicao", "suspeito", "impedido", "art. 254"],
  itens: [
    {
      id: "i",
      texto:
        "O cônjuge ou parente do juiz (até o 3º grau) funcionou como defensor, advogado, órgão do MP, autoridade policial, auxiliar da justiça ou perito",
      inventado: false,
      peladinha: "Art. 252, I — até o terceiro grau.",
      ondeOlhar: "CPP, art. 252, I.",
    },
    {
      id: "amigo-intimo",
      texto: "O juiz ser amigo íntimo de uma das partes",
      inventado: true,
      peladinha: "Amigo íntimo é SUSPEIÇÃO, não impedimento — art. 254, I.",
      ondeOlhar: "CPP, art. 254, I.",
      fonte: "Fase 1, Par 32 — INSIGHT: a banca troca 'impedido' por 'suspeito'; Q63.",
    },
    {
      id: "ii",
      texto: "O próprio juiz desempenhou uma dessas funções ou serviu como testemunha",
      inventado: false,
      peladinha: "Art. 252, II.",
      ondeOlhar: "CPP, art. 252, II.",
    },
    {
      id: "aconselhou",
      texto: "O juiz ter aconselhado qualquer das partes",
      inventado: true,
      peladinha: "Aconselhar é SUSPEIÇÃO, não impedimento — art. 254, IV.",
      ondeOlhar: "CPP, art. 254, IV.",
      fonte: "Fase 1, Par 32 — INSIGHT (Q12, A).",
    },
    {
      id: "iii",
      texto: "O juiz funcionou como juiz de outra instância, pronunciando-se sobre a questão",
      inventado: false,
      peladinha: "Art. 252, III.",
      ondeOlhar: "CPP, art. 252, III.",
    },
    {
      id: "primo",
      texto: "O primo do juiz atuou como advogado no processo",
      inventado: true,
      peladinha: "Primo é 4º grau — fora do 'até o terceiro grau'.",
      ondeOlhar: "CPP, art. 252, I.",
      fonte: "Fase 1, Par 32 — INSIGHT, alternativa (D) da Q63.",
    },
    {
      id: "iv",
      texto:
        "O juiz, seu cônjuge ou parente (até o 3º grau) for parte ou diretamente interessado no feito",
      inventado: false,
      peladinha: "Art. 252, IV.",
      ondeOlhar: "CPP, art. 252, IV.",
    },
    {
      id: "credor",
      texto: "O juiz ser credor ou devedor de uma das partes",
      inventado: true,
      peladinha: "Credor ou devedor é SUSPEIÇÃO, não impedimento — art. 254, V.",
      ondeOlhar: "CPP, art. 254, V.",
      fonte: "Fase 1, Par 32 — leitura do art. 254, V; INSIGHT.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* AOCP — PC-BA (rodadas aprovadas pelo dono em 29/11/2026;           */
/* continuam como dados, selecionáveis pela banca PC-BA/AOCP)          */
/* ------------------------------------------------------------------ */

const ESTRUTURA_ART8: RodadaExisteOuInventado = {
  id: "aocp-estrutura-art8",
  banca: "AOCP",
  exame: "PC-BA",
  cargo: "Investigador",
  materia: "Legislação Estadual",
  assunto: "Estrutura organizacional",
  par: "Par 23",
  lei: "Lei 11.370/2009",
  artigoRef: "art. 8º",
  artigoEscrito: [
    "Art. 8º — A Polícia Civil do Estado da Bahia terá a seguinte estrutura organizacional:",
    "I — Órgãos de Direção Superior;",
    "II — Órgãos de Gestão Estratégica;",
    "III — Órgãos de Gestão Tática;",
    "IV — Órgãos de Suporte Operacional;",
    "V — Unidades Operativas.",
  ],
  fraseGravar:
    "O dono manda (Direção Superior), o gerente planeja (Gestão Estratégica), os vendedores executam (Gestão Tática), o estoque, o caixa e a limpeza dão suporte (Suporte Operacional).",
  observacao:
    "As Unidades Operativas fazem parte da estrutura (V), mas são unidades — não são órgãos.",
  palavrasChave: ["estrutur", "art. 8"],
  gatilhoLei: "11.370",
  gatilhoMarcadores: ["art. 8", "estrutur"],
  itens: [
    {
      id: "gestao-financeira",
      texto: "Órgãos de Gestão Financeira",
      inventado: true,
      peladinha: "Não está na lista do art. 8º — a lista é fechada, só 4 órgãos.",
      ondeOlhar:
        "Art. 8º — Direção Superior, Gestão Estratégica, Gestão Tática, Suporte Operacional.",
      fonte: "Treino de coach 29/11/2026 — órgão inventado no teste rápido.",
    },
    {
      id: "gestao-estrategica",
      texto: "Órgãos de Gestão Estratégica",
      inventado: false,
      peladinha: "É o gerente que faz o plano — inciso II.",
      ondeOlhar: "Art. 8º, II.",
    },
    {
      id: "direcao-superior",
      texto: "Órgãos de Direção Superior",
      inventado: false,
      peladinha: "É o dono da empresa — quem manda — inciso I.",
      ondeOlhar: "Art. 8º, I.",
    },
    {
      id: "gestao-infiltrados",
      texto: "Órgãos de Gestão de Policiais Infiltrados",
      inventado: true,
      peladinha: "Não está na lista do art. 8º — a lista é fechada, só 4 órgãos.",
      ondeOlhar:
        "Art. 8º — Direção Superior, Gestão Estratégica, Gestão Tática, Suporte Operacional.",
      fonte: "v4, Par 23 — Q33, alternativa (a) (distrator da banca).",
    },
    {
      id: "suporte-operacional",
      texto: "Órgãos de Suporte Operacional",
      inventado: false,
      peladinha: "É o estoque, o caixa e a limpeza — quem dá suporte — inciso IV.",
      ondeOlhar: "Art. 8º, IV.",
    },
    {
      id: "gestao-administrativa",
      texto: "Órgãos de Gestão Administrativa",
      inventado: true,
      peladinha: "Não está na lista do art. 8º — a lista é fechada, só 4 órgãos.",
      ondeOlhar:
        "Art. 8º — Direção Superior, Gestão Estratégica, Gestão Tática, Suporte Operacional.",
      fonte: "Treino de coach 29/11/2026 — órgão inventado pelo dono ao testar a regra.",
    },
    {
      id: "gestao-tatica",
      texto: "Órgãos de Gestão Tática",
      inventado: false,
      peladinha: "São os vendedores que executam — inciso III.",
      ondeOlhar: "Art. 8º, III.",
    },
    {
      id: "gestao-rh",
      texto: "Órgãos de Gestão de Recursos Humanos",
      inventado: true,
      peladinha: "Não está na lista do art. 8º — a lista é fechada, só 4 órgãos.",
      ondeOlhar:
        "Art. 8º — Direção Superior, Gestão Estratégica, Gestão Tática, Suporte Operacional.",
      fonte: "Treino de coach 29/11/2026 — órgão inventado na rodada da estrutura.",
    },
  ],
};

const PRINCIPIOS_ART3: RodadaExisteOuInventado = {
  id: "aocp-principios-art3",
  banca: "AOCP",
  exame: "PC-BA",
  cargo: "Investigador",
  materia: "Legislação Estadual",
  assunto: "Princípios institucionais",
  par: "Par 6",
  lei: "Lei 11.370/2009",
  artigoRef: "art. 3º, V–IX",
  artigoEscrito: [
    "Art. 3º — São princípios institucionais da Polícia Civil do Estado da Bahia (cobrança: V a IX):",
    "V — Hierarquia funcional",
    "VI — Disciplina funcional",
    "VII — Unidade de doutrina e unidade técnico-científica",
    "VIII — Indivisibilidade institucional e da investigação",
    "IX — Interdisciplinaridade da investigação",
  ],
  // Sem frase de gravar: o dono ainda não definiu uma para os princípios.
  palavrasChave: ["princip", "art. 3"],
  gatilhoLei: "11.370",
  gatilhoMarcadores: ["art. 3", "princip"],
  itens: [
    {
      id: "hierarquia",
      texto: "Hierarquia funcional",
      inventado: false,
      peladinha: "Inciso V — subordinação entre os níveis da estrutura.",
      ondeOlhar: "Art. 3º, V.",
    },
    {
      id: "divisibilidade",
      texto: "Divisibilidade institucional e da investigação",
      inventado: true,
      peladinha: "O princípio é o contrário: indivisibilidade (VIII).",
      ondeOlhar: "Art. 3º, VIII.",
      fonte: "v4, Par 6 — Q60, alternativa (a) (resposta da questão: o que NÃO é princípio).",
    },
    {
      id: "disciplina",
      texto: "Disciplina funcional",
      inventado: false,
      peladinha: "Inciso VI.",
      ondeOlhar: "Art. 3º, VI.",
    },
    {
      id: "centralizacao",
      texto: "Centralização da investigação",
      inventado: true,
      peladinha: "Não consta do art. 3º.",
      ondeOlhar: "Art. 3º — a lista é fechada, de I a XII.",
      fonte: "v4, Par 6 — V-Q10, alternativa (b) (distrator).",
    },
    {
      id: "unidade",
      texto: "Unidade de doutrina e unidade técnico-científica",
      inventado: false,
      peladinha: "Inciso VII.",
      ondeOlhar: "Art. 3º, VII.",
    },
    {
      id: "autonomia-funcional",
      texto: "Autonomia funcional",
      inventado: true,
      peladinha:
        "Não consta do art. 3º — o que consta é 'autonomia na execução da atividade policial' (XII).",
      ondeOlhar: "Art. 3º, XII.",
      fonte: "v4, Par 6 — V-Q10, alternativa (d) (distrator).",
    },
    {
      id: "indivisibilidade",
      texto: "Indivisibilidade institucional e da investigação",
      inventado: false,
      peladinha: "Inciso VIII — o princípio é indivisibilidade, não divisibilidade.",
      ondeOlhar: "Art. 3º, VIII.",
    },
    {
      id: "sigilo",
      texto: "Sigilo funcional",
      inventado: true,
      peladinha: "Não consta do art. 3º.",
      ondeOlhar: "Art. 3º — a lista é fechada, de I a XII.",
      fonte: "v4, Par 6 — V-Q10, alternativa (e) (distrator).",
    },
    {
      id: "interdisciplinaridade",
      texto: "Interdisciplinaridade da investigação",
      inventado: false,
      peladinha: "Inciso IX.",
      ondeOlhar: "Art. 3º, IX.",
    },
  ],
};

const FALTAS_ART90: RodadaExisteOuInventado = {
  id: "aocp-faltas-art90",
  banca: "AOCP",
  exame: "PC-BA",
  cargo: "Investigador",
  materia: "Legislação Estadual",
  assunto: "Faltas disciplinares",
  par: "Par 24",
  lei: "Lei 11.370/2009",
  artigoRef: "art. 90",
  artigoEscrito: [
    "Art. 90 — Constituem-se faltas disciplinares (as 8 desta rodada):",
    "I, a — Ausentar-se do serviço durante o expediente, sem prévia autorização do chefe imediato",
    "II — Simular doença para esquivar-se do cumprimento de suas atribuições",
    "III — Indicar ou insinuar advogado para patrocínio de inquérito policial",
    "IV — Usurpar, para si ou para outrem, função pública",
    "V — Concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial",
    "VI — Deixar de cumprir prazos legais em inquéritos, sindicâncias ou qualquer procedimento administrativo, sem justa causa",
    "XXIII — Ingerir bebida alcoólica ou apresentar-se alcoolizado no local de serviço",
    "XXVI — Insubordinar-se ou desrespeitar superior hierárquico",
  ],
  fraseGravar: "Ausenta, simula, indica, usurpa, escandaliza, atrasa, bebe, insubordina.",
  palavrasChave: ["falta", "art. 90"],
  gatilhoLei: "11.370",
  gatilhoMarcadores: ["art. 90", "falta"],
  itens: [
    {
      id: "ia",
      texto:
        "Ausentar-se do serviço durante o expediente, sem prévia autorização do chefe imediato",
      inventado: false,
      peladinha: "Art. 90, I, a — SEM prévia autorização.",
      ondeOlhar: "Art. 90, I, a.",
    },
    {
      id: "atrasado",
      texto: "Chegar atrasado ao serviço",
      inventado: true,
      peladinha: "Não está no art. 90 — a lista é fechada, de I a XXXIX.",
      ondeOlhar: "Art. 90.",
      fonte: "Treino de coach 29/11/2026 — falta inventada na rodada das faltas.",
    },
    {
      id: "ii",
      texto: "Simular doença para esquivar-se do cumprimento de suas atribuições",
      inventado: false,
      peladinha: "Art. 90, II.",
      ondeOlhar: "Art. 90, II.",
    },
    {
      id: "celular",
      texto: "Usar o celular pessoal durante o expediente",
      inventado: true,
      peladinha: "Não está no art. 90 — a lista é fechada, de I a XXXIX.",
      ondeOlhar: "Art. 90.",
      fonte: "Treino de coach 29/11/2026 — falta inventada na rodada das faltas.",
    },
    {
      id: "iii",
      texto: "Indicar ou insinuar advogado para patrocínio de inquérito policial",
      inventado: false,
      peladinha: "Art. 90, III.",
      ondeOlhar: "Art. 90, III.",
    },
    {
      id: "dormir",
      texto: "Dormir durante o expediente",
      inventado: true,
      peladinha: "Não está no art. 90 — a lista é fechada, de I a XXXIX.",
      ondeOlhar: "Art. 90.",
      fonte: "Treino de coach 29/11/2026 — falta inventada na rodada das faltas.",
    },
    {
      id: "iv",
      texto: "Usurpar, para si ou para outrem, função pública",
      inventado: false,
      peladinha: "Art. 90, IV.",
      ondeOlhar: "Art. 90, IV.",
    },
    {
      id: "uniforme",
      texto: "Recusar-se a usar o uniforme",
      inventado: true,
      peladinha: "Não está no art. 90 — a lista é fechada, de I a XXXIX.",
      ondeOlhar: "Art. 90.",
      fonte: "Treino de coach 29/11/2026 — falta inventada na rodada das faltas.",
    },
    {
      id: "v",
      texto:
        "Concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial",
      inventado: false,
      peladinha: "Art. 90, V.",
      ondeOlhar: "Art. 90, V.",
    },
    {
      id: "vi",
      texto:
        "Deixar de cumprir prazos legais em inquéritos, sindicâncias ou qualquer procedimento administrativo, sem justa causa",
      inventado: false,
      peladinha: "Art. 90, VI — sem justa causa.",
      ondeOlhar: "Art. 90, VI.",
    },
    {
      id: "xxiii",
      texto: "Ingerir bebida alcoólica ou apresentar-se alcoolizado no local de serviço",
      inventado: false,
      peladinha: "Art. 90, XXIII.",
      ondeOlhar: "Art. 90, XXIII.",
    },
    {
      id: "xxvi",
      texto: "Insubordinar-se ou desrespeitar superior hierárquico",
      inventado: false,
      peladinha: "Art. 90, XXVI.",
      ondeOlhar: "Art. 90, XXVI.",
    },
  ],
};

/** Todas as rodadas, na ordem canônica: VUNESP primeiro (prioridade), depois AOCP. */
export const RODADAS_EXISTE_OU_INVENTADO: RodadaExisteOuInventado[] = [
  REMEDIOS_CONSTITUCIONAIS,
  PROIBICOES_FUNCIONARIO,
  IMPEDIMENTO_JUIZ,
  ESTRUTURA_ART8,
  PRINCIPIOS_ART3,
  FALTAS_ART90,
];

/* ------------------------------------------------------------------ */
/* Seleção genérica por banca/exame/matéria/assunto                    */
/* ------------------------------------------------------------------ */

function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ºª]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Pares banca/exame que têm rodadas, na ordem canônica. */
export function bancasExamesComRodadas(): { banca: string; exame: string }[] {
  const vistos = new Set<string>();
  const lista: { banca: string; exame: string }[] = [];
  for (const r of RODADAS_EXISTE_OU_INVENTADO) {
    const chave = `${r.banca} · ${r.exame}`;
    if (!vistos.has(chave)) {
      vistos.add(chave);
      lista.push({ banca: r.banca, exame: r.exame });
    }
  }
  return lista;
}

/**
 * Banca/exame da modalidade a partir da banca ativa do app.
 * "INSTITUTO AOCP" → AOCP · PC-BA; "VUNESP" → VUNESP · TJ SP.
 * Sem banca reconhecida, cai em VUNESP · TJ SP (próxima prova).
 */
export function bancaExameDaBancaAtual(bancaAtual: string | undefined): {
  banca: string;
  exame: string;
} {
  const b = normalizar(bancaAtual ?? "");
  if (b.includes("aocp")) return { banca: "AOCP", exame: "PC-BA" };
  if (b.includes("vunesp")) return { banca: "VUNESP", exame: "TJ SP" };
  return { banca: "VUNESP", exame: "TJ SP" };
}

/** Rodadas de uma banca/exame, na ordem canônica. */
export function rodadasDaBanca(banca: string, exame: string): RodadaExisteOuInventado[] {
  const b = normalizar(banca);
  const e = normalizar(exame);
  return RODADAS_EXISTE_OU_INVENTADO.filter(
    (r) => normalizar(r.banca) === b && normalizar(r.exame) === e,
  );
}

/** O assunto da questão casa com a rodada (palavras-chave, sem acento)? */
export function casaComAssunto(assunto: string, rodada: RodadaExisteOuInventado): boolean {
  const a = normalizar(assunto);
  if (!a) return false;
  return rodada.palavrasChave.some((p) => a.includes(normalizar(p)));
}

/**
 * O texto das questões exibidas casa com a rodada? Precisa da âncora da
 * lei (ex.: "11.370") MAIS um marcador do assunto (ex.: "art. 8").
 * Serve para quando o assunto da questão é só o nome da lei.
 */
export function casaComTexto(texto: string, rodada: RodadaExisteOuInventado): boolean {
  const t = normalizar(texto);
  if (!t || !t.includes(normalizar(rodada.gatilhoLei))) return false;
  return rodada.gatilhoMarcadores.some((m) => t.includes(normalizar(m)));
}

export type QuestaoParaRodada = {
  enunciado: string;
  alternativas: { texto: string }[];
};

/**
 * Rodadas da seção "Existe ou é inventado?" em Treinar > Questões:
 * da banca/exame selecionados, na matéria ativa. Sem assunto selecionado
 * ("Todos"), vêm todas as rodadas da matéria+banca; com assunto, só as
 * que casam com o assunto ou com o texto das questões exibidas.
 * Devolve no máximo uma rodada por assunto, na ordem canônica.
 */
export function rodadasParaSecao(args: {
  banca: string;
  exame: string;
  materia: string;
  assunto: string | null;
  questoes: QuestaoParaRodada[];
}): RodadaExisteOuInventado[] {
  const chave = chaveMateria(args.materia);
  const daBanca = rodadasDaBanca(args.banca, args.exame).filter(
    (r) => chaveMateria(r.materia) === chave,
  );
  if (!daBanca.length) return [];
  if (!args.assunto) return daBanca;
  const texto = args.questoes
    .map((q) => `${q.enunciado} ${q.alternativas.map((a) => a.texto).join(" ")}`)
    .join(" ");
  return daBanca.filter((r) => casaComAssunto(args.assunto as string, r) || casaComTexto(texto, r));
}

/** Embaralha uma cópia da lista (Fisher-Yates) — o "Refazer" da rodada. */
export function embaralharItens<T>(itens: readonly T[]): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copia[i] as T;
    copia[i] = copia[j] as T;
    copia[j] = tmp;
  }
  return copia;
}
