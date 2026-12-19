/**
 * Análise contada Cebraspe (19/12/2026) — provas oficiais reais, nunca estimativa.
 * Regra de Adeilton: matéria comum entre Agente e Policial Penal conta junta,
 * sem recontar duplicado (conferido: nenhum enunciado repetido entre os dois
 * bancos); matéria específica separada por cargo. O que importa é o assunto
 * mais cobrado dentro de cada matéria.
 * Fontes: analise-cebraspe-agente-2026-12-19.md e
 * analise-cebraspe-penal-2026-12-19.md.
 * Base: Agente PC PE 2024 + PC PB 2022 + PC RO 2022 (240 classificadas, 188
 * válidas do edital, 177 treináveis); Penal SERES/PE 2022 (60, anuladas 18, 19
 * e 41 fora do treino, RL fora do edital, 56 treináveis).
 */

export type AssuntoContadoCebraspe = { assunto: string; questoes: number; provas?: number };
export type MateriaAnaliseCebraspe = {
  materia: string;
  total: string;
  assuntos: AssuntoContadoCebraspe[];
  nota?: string;
};

/** Comuns juntas Agente + Penal: 4 provas, sem duplicado. */
export const ANALISE_CEBRASPE_COMUNS: MateriaAnaliseCebraspe[] = [
  {
    materia: "Língua Portuguesa",
    total: "41 questões · 4 provas",
    assuntos: [
      { assunto: "Interpretação/compreensão de texto", questoes: 13, provas: 4 },
      { assunto: "Reescrita, coesão, conectivos e referenciação", questoes: 13, provas: 4 },
      { assunto: "Redação/correspondência oficial (só Agente)", questoes: 6, provas: 2 },
      { assunto: "Crase", questoes: 2, provas: 2 },
      { assunto: "Significação das palavras", questoes: 2, provas: 2 },
      { assunto: "Pontuação", questoes: 2, provas: 2 },
      { assunto: "Morfologia, verbos e classes de palavras", questoes: 2, provas: 2 },
    ],
  },
  {
    materia: "Direito Penal",
    total: "35 questões · 4 provas",
    nota: "Legislação penal especial é peso do Agente; no Penal essas leis são Legislação Especial separada.",
    assuntos: [
      { assunto: "Legislação penal especial (drogas, armas, org. criminosa, abuso)", questoes: 11, provas: 2 },
      { assunto: "Teoria do crime, tentativa, concurso e imputabilidade", questoes: 7, provas: 3 },
      { assunto: "Crimes contra o patrimônio (furto, roubo, extorsão)", questoes: 6, provas: 3 },
      { assunto: "Crimes contra a administração pública", questoes: 4, provas: 3 },
      { assunto: "Crimes contra a vida", questoes: 3, provas: 2 },
      { assunto: "Crimes contra a dignidade sexual", questoes: 2, provas: 2 },
      { assunto: "Crimes contra a honra e lesão corporal", questoes: 2, provas: 2 },
    ],
  },
  {
    materia: "Informática",
    total: "27 questões · 4 provas",
    assuntos: [
      { assunto: "Microsoft Word", questoes: 5, provas: 2 },
      { assunto: "Redes, protocolos e correio eletrônico", questoes: 5, provas: 2 },
      { assunto: "Banco de dados, sistemas e programação", questoes: 4, provas: 1 },
      { assunto: "Segurança da informação", questoes: 3, provas: 2 },
      { assunto: "Microsoft Excel", questoes: 2, provas: 1 },
      { assunto: "Big data e mineração de dados", questoes: 2, provas: 1 },
      { assunto: "Computação em nuvem", questoes: 2, provas: 2 },
    ],
  },
  {
    materia: "Direito Processual Penal",
    total: "26 questões · 4 provas",
    nota: "Inquérito policial é peso do Agente; competência/suspeição/captação só caiu no Penal.",
    assuntos: [
      { assunto: "Prisões, cautelares, custódia e fiança", questoes: 11, provas: 4 },
      { assunto: "Inquérito policial (só Agente)", questoes: 7, provas: 3 },
      { assunto: "Provas", questoes: 4, provas: 2 },
      { assunto: "Competência, suspeição e captação ambiental (só Penal)", questoes: 3, provas: 1 },
      { assunto: "Aplicação da lei processual", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Direito Constitucional",
    total: "21 questões · 4 provas",
    assuntos: [
      { assunto: "Direitos e garantias fundamentais (art. 5º)", questoes: 7, provas: 4 },
      { assunto: "Servidores públicos e direitos sociais", questoes: 5, provas: 2 },
      { assunto: "Organização do Estado e poderes", questoes: 5, provas: 3 },
      { assunto: "Polícia civil na Constituição", questoes: 1, provas: 1 },
      { assunto: "Ordem social", questoes: 1, provas: 1 },
      { assunto: "Objetivos fundamentais (art. 3º)", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Direito Administrativo",
    total: "16 questões · 3 provas",
    assuntos: [
      { assunto: "Princípios da administração pública", questoes: 3, provas: 2 },
      { assunto: "Controle, improbidade e responsabilidade do Estado", questoes: 3, provas: 2 },
      { assunto: "Agentes/servidores públicos e PAD", questoes: 3, provas: 3 },
      { assunto: "Organização administrativa", questoes: 2, provas: 1 },
      { assunto: "Atos administrativos", questoes: 2, provas: 1 },
      { assunto: "Licitações e contratos", questoes: 1, provas: 1 },
      { assunto: "Processo administrativo (Lei 9.784/1999)", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Legislação Estadual PE",
    total: "6 questões · 2 provas",
    nota: "1 questão cada: Constituição de PE, Estatuto do Policial Civil, Lei 6.123/1968 (nos dois cargos), Código Penitenciário PE e PCCV.",
    assuntos: [
      { assunto: "Lei 6.123/1968 — Estatuto do Servidor PE", questoes: 2, provas: 2 },
      { assunto: "Constituição do Estado de PE (arts. 101 a 105-B)", questoes: 1, provas: 1 },
      { assunto: "Estatuto do Policial Civil (Lei 6.425/1972)", questoes: 1, provas: 1 },
      { assunto: "Código Penitenciário PE e PCCV (LC 150/2009)", questoes: 2, provas: 1 },
    ],
  },
];

/** Específicas separadas: só Agente (PC PE 2024, PC PB 2022, PC RO 2022). */
export const ANALISE_CEBRASPE_ESPECIFICOS_AGENTE: MateriaAnaliseCebraspe[] = [
  {
    materia: "Contabilidade Geral",
    total: "25 questões válidas · 3 provas",
    assuntos: [
      { assunto: "Contas, débito e crédito e plano de contas", questoes: 5, provas: 3 },
      { assunto: "Patrimônio, ativo, passivo e situação líquida", questoes: 5, provas: 2 },
      { assunto: "Conceitos, objeto e características da contabilidade", questoes: 4, provas: 3 },
      { assunto: "Balanço patrimonial", questoes: 3, provas: 3 },
      { assunto: "DRE, DFC e demonstrações", questoes: 3, provas: 2 },
      { assunto: "Balancete de verificação", questoes: 2, provas: 2 },
      { assunto: "Escrituração e contabilização de operações", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Estatística",
    total: "14 classificadas válidas · 3 provas (só 5 treináveis)",
    nota: "Extração fraca: 9 válidas ficaram fora do treino por símbolo matemático ou figura ilegível. A contagem vale, o treino é curto.",
    assuntos: [
      { assunto: "Amostragem e tamanho amostral", questoes: 10, provas: 3 },
      { assunto: "Probabilidade", questoes: 3, provas: 2 },
      { assunto: "Estatística descritiva e análise exploratória", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Raciocínio Lógico",
    total: "13 questões válidas · 3 provas (11 treináveis)",
    assuntos: [
      { assunto: "Proposições, conectivos, negação, equivalências e tabelas-verdade", questoes: 7, provas: 3 },
      { assunto: "Regra de três e porcentagens", questoes: 2, provas: 1 },
      { assunto: "Lógica de argumentação", questoes: 2, provas: 2 },
      { assunto: "Conjuntos, sequências e probabilidade", questoes: 2, provas: 2 },
    ],
  },
];

/** Específicas separadas: só Policial Penal (SERES/PE 2022, 1 prova). */
export const ANALISE_CEBRASPE_ESPECIFICOS_PENAL: MateriaAnaliseCebraspe[] = [
  {
    materia: "Execução Penal",
    total: "10 questões · 1 prova (a maior matéria)",
    assuntos: [
      { assunto: "Progressão, remição, saída temporária e RDD", questoes: 4, provas: 1 },
      { assunto: "Conselhos da LEP (CNPCP e Conselho Penitenciário)", questoes: 3, provas: 1 },
      { assunto: "Falta grave e disciplina", questoes: 1, provas: 1 },
      { assunto: "Estabelecimento penal federal (Lei 11.671/2008)", questoes: 1, provas: 1 },
      { assunto: "Mulheres privadas de liberdade", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Legislação Especial",
    total: "4 questões · 1 prova",
    nota: "1 questão cada: Lei Anticorrupção, Organização Criminosa, Desarmamento e Lei de Drogas.",
    assuntos: [
      { assunto: "Lei Anticorrupção (Lei 12.846/2013)", questoes: 1, provas: 1 },
      { assunto: "Organização criminosa (Lei 12.850/2013)", questoes: 1, provas: 1 },
      { assunto: "Estatuto do Desarmamento", questoes: 1, provas: 1 },
      { assunto: "Lei de Drogas", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Direitos Humanos",
    total: "3 questões · 1 prova",
    nota: "1 questão cada: Declaração Universal, Regras de Mandela e PNDH-3.",
    assuntos: [
      { assunto: "Declaração Universal dos Direitos Humanos", questoes: 1, provas: 1 },
      { assunto: "Regras de Mandela — mulheres presas e filhos", questoes: 1, provas: 1 },
      { assunto: "PNDH-3 — eixos e diretrizes", questoes: 1, provas: 1 },
    ],
  },
  {
    materia: "Ética no Serviço Público",
    total: "3 questões · 1 prova",
    nota: "Código de Ética PE (Decreto 46.852/2018): brindes, penalidades e recursos públicos, 1 questão cada.",
    assuntos: [{ assunto: "Código de Ética PE", questoes: 3, provas: 1 }],
  },
];

export const COMO_BANCA_COBRA_CEBRASPE = {
  titulo: "Como a banca cobra — PC PE 2024 (Agente) × SERES/PE 2022 (Penal)",
  regra:
    "Matéria comum conta junta, sem recontar duplicado; específica separada por cargo. Nos dois cargos a banca conta uma história curta do serviço e troca um elemento nas alternativas erradas.",
  exemplo: {
    assunto: "Penal, CPP e Português com questão real dos dois cargos",
    linhas: [
      "Penal: PC PE 2024 Q15 (gabarito B), o agente Júlio pede dinheiro para não incluir o suspeito no relatório — corrupção passiva, contra concussão, peculato e prevaricação. SERES 2022 Q32 (gabarito D), Alberto exige dinheiro de Bruno sob ameaça de morte no presídio — extorsão consumada, mesmo com o dinheiro apreendido; as erradas trocam consumado × tentado e roubo × extorsão.",
      "CPP: PC PE 2024 Q17 (gabarito B), dados cadastrais requisitados direto pela autoridade policial e pelo MP, prazo de 24 horas; as erradas inventam autorização judicial. SERES 2022 Q40 (gabarito A), audiência de custódia em até 24 horas depois da prisão; as erradas trocam o marco inicial (comunicação, nota de culpa) e o número (48h). Olhe primeiro de onde conta o prazo.",
      "Português: um texto-base ancora interpretação, reescrita e conectivos nos dois cargos — PC PE 2024 Q22/Q24 (Porém/no entanto = oposição/todavia) e SERES 2022 Q4/Q6 (reescrita preservando sentido e gramática). Redação oficial só caiu no Agente (PC PE 2024 Q29–32).",
    ],
    frase: "História curta, um elemento trocado. Prazo curto: olhe de onde conta.",
  },
  lacuna:
    "Penal é uma prova só de 5 alternativas no período (SERES/PE 2022): assunto com 1 questão é o que caiu uma vez, não tendência. Estatística do Agente tem contagem (amostragem 10), mas só 5 questões treináveis.",
};

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Análise Cebraspe do Agente só aparece no estudo PC PE Agente. */
export function ehEstudoPcPeAgente(estudo: {
  banca: string | null;
  cargo: { codigo?: string | null; nome: string };
}): boolean {
  const nome = normalizar(estudo.cargo.nome);
  return (
    normalizar(estudo.banca ?? "").includes("cebraspe") &&
    nome.includes("agente") &&
    nome.includes("policia")
  );
}

/** Análise Cebraspe do Penal só aparece no estudo Policial Penal PE. */
export function ehEstudoPolicialPenal(estudo: {
  banca: string | null;
  cargo: { codigo?: string | null; nome: string };
}): boolean {
  const nome = normalizar(estudo.cargo.nome);
  return normalizar(estudo.banca ?? "").includes("cebraspe") && nome.includes("policial penal");
}
