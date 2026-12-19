/**
 * Análise contada TRT/FCC (19/12/2026) — provas oficiais reais, nunca estimativa.
 * Regra de Adeilton: matéria comum entre cargos conta junta, sem recontar
 * duplicado; matéria específica separada por cargo. O que importa é o
 * assunto mais cobrado dentro de cada matéria.
 * Fontes: analise-tecnico-comuns-especificos-2026-12-19.md,
 * analise-analista-judiciaria-top7-2026-12-19.md e par Nacionalidade
 * TRT 2ª FCC 2025 conferido com gabarito.
 */

export type AssuntoContado = { assunto: string; questoes: number; provas?: number };
export type MateriaAnaliseTrt = {
  materia: string;
  total: string;
  assuntos: AssuntoContado[];
  nota?: string;
};

/** Básicos comuns fundidos: 482 questões distintas, 21 cadernos. */
export const ANALISE_TRT_COMUNS: MateriaAnaliseTrt[] = [
  {
    materia: "Língua Portuguesa",
    total: "247 questões · 21 cadernos",
    assuntos: [
      { assunto: "Interpretação/compreensão de texto", questoes: 75, provas: 20 },
      { assunto: "Reescrita, coesão e conectivos", questoes: 44 },
      { assunto: "Significação/semântica e paráfrase", questoes: 28, provas: 18 },
      { assunto: "Concordância, pronomes e regência", questoes: 26 },
      { assunto: "Discurso direto/indireto e voz verbal", questoes: 20, provas: 16 },
      { assunto: "Pontuação", questoes: 14 },
      { assunto: "Tempos/modos verbais e verbo", questoes: 11 },
    ],
  },
  {
    materia: "Matemática e Raciocínio Lógico",
    total: "90 questões · 17 cadernos",
    assuntos: [
      { assunto: "Frações, razão, proporção e porcentagem", questoes: 30 },
      { assunto: "Lógica: associação, ordenação, dedução, conjuntos", questoes: 17 },
      { assunto: "Equações e sistemas de 1º grau", questoes: 12, provas: 9 },
      { assunto: "Média, estatística e gráficos", questoes: 10, provas: 9 },
      { assunto: "Problemas aritméticos", questoes: 5, provas: 3 },
      { assunto: "Números, múltiplos e divisibilidade", questoes: 5 },
      { assunto: "Expressões e potências", questoes: 4, provas: 4 },
    ],
  },
  {
    materia: "Legislação",
    total: "80 questões · 19 cadernos",
    nota: "48 das 80 são norma local do tribunal da prova: padrão de cobrança transfere, conteúdo é o do TRT 23ª.",
    assuntos: [
      { assunto: "Regimento Interno do TRT da prova (local)", questoes: 38, provas: 17 },
      { assunto: "Lei nº 8.112/1990", questoes: 17, provas: 9 },
      { assunto: "Resoluções CNJ/CSJT e Corregedoria", questoes: 13, provas: 8 },
      { assunto: "Código de Ética do TRT da prova (local)", questoes: 9, provas: 6 },
    ],
  },
  {
    materia: "Informática",
    total: "26 questões · 7 cadernos",
    assuntos: [
      { assunto: "Google Workspace", questoes: 11, provas: 6 },
      { assunto: "Windows", questoes: 7, provas: 5 },
      { assunto: "Segurança digital e navegadores", questoes: 4 },
      { assunto: "Redes/internet", questoes: 2, provas: 2 },
      { assunto: "Microsoft 365/Word", questoes: 2, provas: 2 },
    ],
  },
  {
    materia: "Direitos Humanos",
    total: "19 questões · 4 cadernos",
    nota: "Sem Top 7 estável: tratados distintos, 1 questão cada; sistema interamericano foi o pedaço que repetiu.",
    assuntos: [{ assunto: "Tratados/instâncias internacionais (balde largo)", questoes: 16 }],
  },
  {
    materia: "Direitos da Pessoa com Deficiência",
    total: "12 questões · 7 cadernos",
    assuntos: [
      { assunto: "Acessibilidade — Lei nº 10.098/2000", questoes: 6, provas: 5 },
      { assunto: "LBI — Lei nº 13.146/2015", questoes: 3, provas: 3 },
      { assunto: "Convenção/CDPD e prioridade", questoes: 2, provas: 2 },
    ],
  },
  {
    materia: "Gestão de Pessoas",
    total: "8 questões · 2 cadernos",
    nota: "Fraco nos básicos, sem Top 7: nenhum assunto repetido (8 assuntos, 1 questão cada, 2 cadernos). Temas de pessoas pesam dentro de Administração Pública do cargo 08 (18 de 56).",
    assuntos: [
      { assunto: "Sem líder repetido — 8 assuntos, 1 questão cada", questoes: 1, provas: 2 },
    ],
  },
];

/** Específicos separados: só cargo 08 Técnico Administrativo (10 provas). */
export const ANALISE_TRT_ESPECIFICOS_08: MateriaAnaliseTrt[] = [
  {
    materia: "Noções de Direito Constitucional",
    total: "65 questões · 9 provas",
    assuntos: [
      { assunto: "Poder Judiciário e Justiça do Trabalho", questoes: 12, provas: 9 },
      { assunto: "Direitos e garantias fundamentais", questoes: 10, provas: 8 },
      { assunto: "Direitos políticos e elegibilidade", questoes: 7, provas: 6 },
      { assunto: "Direitos sociais e do trabalho na CF", questoes: 6, provas: 6 },
      { assunto: "Nacionalidade", questoes: 6, provas: 6 },
      { assunto: "Processo legislativo e emenda constitucional", questoes: 5, provas: 5 },
      { assunto: "Poder Executivo e Presidente da República", questoes: 5, provas: 5 },
    ],
  },
  {
    materia: "Direito Administrativo",
    total: "67 questões · 9 provas",
    assuntos: [
      { assunto: "Licitações e contratos administrativos", questoes: 13, provas: 9 },
      { assunto: "Organização administrativa", questoes: 13, provas: 8 },
      { assunto: "Servidores públicos — Lei nº 8.112/1990", questoes: 8, provas: 8 },
      { assunto: "Princípios e outras leis", questoes: 7, provas: 5 },
      { assunto: "Atos administrativos", questoes: 6, provas: 6 },
      { assunto: "Processo administrativo — Lei nº 9.784/1999", questoes: 6, provas: 6 },
      { assunto: "Improbidade administrativa", questoes: 5, provas: 5 },
    ],
  },
  {
    materia: "Administração Pública",
    total: "56 questões · 8 provas",
    assuntos: [
      { assunto: "Estrutura organizacional e coordenação", questoes: 8, provas: 5 },
      { assunto: "Avaliação de desempenho", questoes: 7, provas: 5 },
      { assunto: "Gestão de projetos", questoes: 6, provas: 6 },
      { assunto: "Planejamento estratégico", questoes: 5, provas: 5 },
      { assunto: "Liderança", questoes: 5, provas: 5 },
      { assunto: "Motivação", questoes: 5, provas: 5 },
      { assunto: "Processo decisório", questoes: 4, provas: 4 },
    ],
  },
  {
    materia: "Direito do Trabalho",
    total: "72 questões · 9 provas",
    assuntos: [
      { assunto: "Contrato de trabalho: modalidades e vínculo", questoes: 13, provas: 9 },
      { assunto: "Remuneração, salário e adicionais", questoes: 11, provas: 6 },
      { assunto: "Extinção, aviso prévio e estabilidade", questoes: 10, provas: 8 },
      { assunto: "Jornada e horas extras", questoes: 9, provas: 6 },
      { assunto: "Alteração e transferência", questoes: 6, provas: 5 },
      { assunto: "Direito coletivo", questoes: 6, provas: 5 },
      { assunto: "Férias", questoes: 5, provas: 5 },
    ],
  },
  {
    materia: "Direito Processual do Trabalho",
    total: "59 questões · 7 provas",
    assuntos: [
      { assunto: "Execução, liquidação e embargos", questoes: 11, provas: 6 },
      { assunto: "Recursos", questoes: 10, provas: 7 },
      { assunto: "Custas, honorários e depósito", questoes: 10, provas: 5 },
      { assunto: "Procedimento sumaríssimo", questoes: 7, provas: 6 },
      { assunto: "Audiência e revelia", questoes: 6, provas: 4 },
      { assunto: "Atos, prazos e PJe", questoes: 5, provas: 4 },
      { assunto: "Partes e MPT", questoes: 3, provas: 3 },
    ],
  },
];

export const COMO_BANCA_COBRA_TRT = {
  titulo: "Como a banca cobra — comparação por ano e cargo",
  regra:
    "Matéria comum conta junta, sem recontar duplicado; específica separada por cargo. Mesmo assunto, nível e carga de leitura mudam por cargo e por ano.",
  exemplo: {
    assunto: "Nacionalidade — Direito Constitucional (6/6 provas de Técnico; 9/9 de Analista)",
    linhas: [
      "2025, TRT 2ª, Técnico Q23 (gabarito D): Lourdes, estrangeira há 17 anos, quer se naturalizar para ser Ministra do STF; Rony nasceu no Brasil com pais estrangeiros de férias e quer ser Vice-Presidente. Artigo 12, II, b: naturaliza quem reside há mais de 15 anos ininterruptos sem condenação penal. Artigo 12, § 3º, I e IV: Vice-Presidente e Ministro do STF são privativos de brasileiro nato. Artigo 12, I, a: nato é o nascido no Brasil de pais estrangeiros desde que não estejam a serviço de seu país — Rony é nato.",
      "Troca da banca no Técnico 2025: 15 anos virando 20 nas alternativas erradas. Olhe primeiro o número e o motivo da vinda dos pais: férias × serviço.",
      "2025, TRT 2ª, Analista Q22 (gabarito C): três personagens querendo carreira diplomática, privativa de nato (art. 12, § 3º, V). Luiz Eduardo nasceu no Brasil com pais a serviço — não é nato. Nancy nasceu fora, de pais brasileiros de férias, sem registro e sem optar — ainda não é nata (art. 12, I, c). Nicola é naturalizado — não pode. Nenhum dos três.",
      "2022/2023, mesmo desenho com carga variável: Técnico TRT 14ª 2022 Q23 (gabarito A), Marion, filha de brasileira nata a serviço da República Federativa do Brasil, é nata (art. 12, I, b) e Zen naturalizado não pode ser oficial das Forças Armadas (art. 12, § 3º, VI); Analista TRT 18ª 2023 Q31 (gabarito C), Martina foi registrada em repartição brasileira competente, logo já é brasileira nata e pode a carreira diplomática — exigir opção após a maioridade é o distrator.",
      "Diferença: Técnico amarra 2 personagens e troca o número; Analista amarra 3 e esconde a exceção em cada história. De 2022/2023 para 2025 a banca não trocou assunto nem artigo: aumentou a carga de leitura.",
    ],
    frase: "Nato de férias pode; nato a serviço, não. Quinze naturaliza, mas cargo privativo só nato.",
  },
  lacuna:
    "Nos demais assuntos líderes, o detalhe de cobrança ainda não foi extraído questão a questão: vale a contagem acima, sem troca da banca inventada.",
};

/** Análise TRT só aparece no estudo do cargo 08 Técnico Administrativo FCC. */
export function ehEstudoTrt08(estudo: {
  banca: string | null;
  cargo: { codigo?: string | null; nome: string };
}): boolean {
  const nome = estudo.cargo.nome.toLowerCase();
  return (
    (estudo.banca ?? "").toUpperCase().includes("FCC") &&
    nome.includes("técnico judiciário") &&
    nome.includes("administrativa")
  );
}

/** Específicos separados: só cargo 01 Analista Judiciário (12 provas, 442 questões). */
export const ANALISE_TRT_ESPECIFICOS_01: MateriaAnaliseTrt[] = [
  { materia: "Direito do Trabalho", total: "12 provas", assuntos: [
    { assunto: "Contrato de trabalho e vínculo", questoes: 17, provas: 11 },
    { assunto: "Remuneração", questoes: 14, provas: 10 },
    { assunto: "Extinção do contrato e FGTS", questoes: 13, provas: 8 },
  ]},
  { materia: "Direito Processual do Trabalho", total: "12 provas", assuntos: [
    { assunto: "Recursos", questoes: 15, provas: 9 },
    { assunto: "Execução trabalhista", questoes: 9, provas: 7 },
    { assunto: "Competência", questoes: 8, provas: 7 },
  ]},
  { materia: "Direito Constitucional", total: "12 provas", assuntos: [
    { assunto: "Nacionalidade", questoes: 9, provas: 9 },
    { assunto: "Justiça do Trabalho", questoes: 9, provas: 8 },
  ]},
  { materia: "Direito Administrativo", total: "12 provas", assuntos: [
    { assunto: "Servidores públicos — Lei nº 8.112/1990", questoes: 12, provas: 9 },
    { assunto: "Improbidade administrativa", questoes: 8, provas: 8 },
  ]},
  { materia: "Direito Civil", total: "12 provas", assuntos: [
    { assunto: "Direitos reais", questoes: 11, provas: 8 },
    { assunto: "Contratos", questoes: 10, provas: 8 },
  ]},
  { materia: "Direito Processual Civil", total: "12 provas", assuntos: [
    { assunto: "Execução e cumprimento de sentença", questoes: 10, provas: 8 },
  ]},
  { materia: "Direito Previdenciário", total: "8 questões · 2 provas (fraco, sem Top 7)", assuntos: [
    { assunto: "Normas constitucionais da previdência/RGPS e aposentadoria", questoes: 2, provas: 2 },
    { assunto: "Assistência social/LOAS/BPC", questoes: 2, provas: 2 },
    { assunto: "Custeio do RGPS", questoes: 1, provas: 1 },
    { assunto: "Previdência complementar", questoes: 1, provas: 1 },
  ]},
];

/** Análise TRT também no estudo do cargo 01 Analista Judiciário FCC. */
export function ehEstudoTrt01(estudo: {
  banca: string | null;
  cargo: { codigo?: string | null; nome: string };
}): boolean {
  const nome = estudo.cargo.nome.toLowerCase();
  return (
    (estudo.banca ?? "").toUpperCase().includes("FCC") &&
    nome.includes("analista judiciário") &&
    nome.includes("judiciária")
  );
}

/** Específicos separados: cargo 09 Técnico TI (380 classificadas, 10 provas). */
export const ANALISE_TRT_ESPECIFICOS_09: MateriaAnaliseTrt[] = [
  {
    materia: "Conhecimentos Específicos — Tecnologia da Informação",
    total: "380 questões classificadas · 10 provas",
    nota: "Programa, sistema e rede mandam; segurança e PDPJ vêm atrás; backup quase não caiu (1q) e inglês técnico 0q no histórico contado.",
    assuntos: [
      { assunto: "Programação e desenvolvimento web", questoes: 74, provas: 10 },
      { assunto: "Sistemas operacionais, suporte e hardware", questoes: 57, provas: 8 },
      { assunto: "Redes e infraestrutura", questoes: 57, provas: 10 },
      { assunto: "Segurança da informação", questoes: 49, provas: 10 },
      { assunto: "Arquitetura Java/PDPJ e APIs (Spring, JPA, REST, JWT/OAuth)", questoes: 39, provas: 10 },
      { assunto: "Banco de dados e dados", questoes: 36, provas: 9 },
    ],
  },
];

/** Estudo FCC de Técnico Judiciário — Área de Tecnologia da Informação (cargo 09). */
export function ehEstudoTrt09(estudo: {
  banca: string | null;
  cargo: { codigo?: string | null; nome: string };
}): boolean {
  const nome = estudo.cargo.nome.toLowerCase();
  return (
    (estudo.banca ?? "").toUpperCase().includes("FCC") &&
    nome.includes("técnico judiciário") &&
    (nome.includes("tecnologia da informação") || nome.includes("tecnologia"))
  );
}

/**
 * Todos os cargos FCC do acervo (1.792 questões): 08 Técnico
 * Administrativo (530), 01 Analista Judiciário (659) e 09 Técnico
 * TI (603) recebem o mesmo padrão aprovado da VUNESP — contagem
 * real e Top 7 da FCC, Leis/Vade Mecum, explicação pelo comando,
 * Direto ao ponto, Por prova e formas de pedir a tese da FCC.
 * Cargo FCC fora do acervo não recebe conteúdo de outro cargo.
 */
export function cargoFccDoAcervo(estudo: {
  banca: string | null;
  cargo: { codigo?: string | null; nome: string };
}): "08" | "01" | "09" | null {
  if (ehEstudoTrt08(estudo)) return "08";
  if (ehEstudoTrt01(estudo)) return "01";
  if (ehEstudoTrt09(estudo)) return "09";
  return null;
}
