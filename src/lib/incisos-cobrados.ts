/**
 * Incisos cobrados — estrela dourada, conformidade com a seção 19 do PRD
 * (25/12/2026): "Artigo nasce da questão; inciso nasce do gabarito;
 * variante não é prova."
 *
 * Fonte histórica: `hidden_files/top7/incisos-classificados.md`
 * (30/11/2026; 83 pares: 38 do v4 PC-BA + 45 da Fase 1 TJ SP/VUNESP).
 * A tabela antiga misturava as bancas e aceitava gabarito de variante
 * construída como se fosse cobrança da prova original. A auditoria
 * questão por questão contra a ORIGINAL VUNESP reclassificou os 66
 * incisos + 2 parágrafos alcançáveis no estudo TJ SP assim:
 * - 24 incisos MANTÊM a estrela: assunto da original ou decidem a
 *   alternativa correta (inclusive por negação), com evidência abaixo.
 * - Lei 9.099/1995 (auditoria 25/12/2026, classificação aprovada por
 *   Adeilton): +3 incisos dourados, só em Direito Processual Civil —
 *   art. 3º, III e IV e art. 8º, § 1º, III. Total: 27. A mesma lei em
 *   Processual Penal não herda esses incisos (matéria no cadastro).
 * - Ampliação do acervo 27/12/2026 (Escrevente 2017 + Oficial 2023,
 *   documento ampliacao-acervo-recontagem.md): +11 incisos provados
 *   (CPC 311, II e 154, IV; CF 5º, LXXI e XXXI, 12, I, a, 7º, XXVIII,
 *   37, VII e 38, III; Lei 8.429 art. 9º, II e VIII; Lei 10.261
 *   art. 266, I) e parágrafos provados citados no documento. Sem
 *   gabarito no documento, a evidência fica prova/ano/questão — nada
 *   inventado; onde nem a questão consta, a evidência diz isso.
 * - Top 7 Administrativo, Legislação Interna e Atualidades
 *   (27/12/2026, documentos administrativo-incisos-cobrados.md,
 *   legislacao-interna-incisos-cobrados.md e
 *   atualidades-assuntos-cobrados.md): +8 incisos provados de
 *   Administrativo sem estrela (Lei 8.429 art. 11, II e III e
 *   art. 12, III; Lei 10.261 art. 256, IV, 257, IV e V, 259, I e
 *   261, II) e +3 das Normas da Corregedoria, que não tinham
 *   entrada nesta tabela (art. 82, IV, art. 85, § 1º, II e
 *   art. 15, I), com os parágrafos provados das duas matérias.
 *   Divergências mantidas, sem chute: art. 242, II e VII da
 *   Lei 10.261 (estrela fora dos itens contados), art. 15, II e III
 *   das Normas (sindicância só em alternativa — sem estrela limpa)
 *   e art. 17, § 4º/§ 7º da Lei 8.429 na redação revogada (sem
 *   marca no texto atual).
 * - 14 incisos são só TREINADOS NA VARIANTE construída: dado preservado
 *   em `treinadosVariante`, sem estrela e sem contagem de cobrado.
 * - 28 incisos + 2 parágrafos NÃO têm evidência VUNESP suficiente
 *   (26 + 2 só têm evidência PC-BA/IBFC 2022; CPC art. 356, II e Lei
 *   13.146 art. 9º, VII não se confirmaram na original): preservados em
 *   `semEvidenciaVunesp`, sem estrela no estudo VUNESP.
 * - 24 incisos de leis só do PC-BA (LEP, ECA, Lei 11.370/2009,
 *   Lei 12.209/2011) ficam preservados como dado de outra banca, fora
 *   da tela VUNESP/Cebraspe/FCC. Nada foi apagado; foi reclassificado.
 *
 * Só em distrator nunca ganha estrela. Caput, parágrafo, inciso e
 * alínea são granularidades separadas: parágrafo cobrado fica em
 * `paragrafos`, inciso de parágrafo carrega o § no rótulo e alínea
 * carrega a letra. A consulta exige a banca: sem banca comprovada ou
 * com banca diferente da evidência, devolve vazio — estrela de uma
 * banca não aparece no estudo de outra.
 */

/** Incisos e parágrafos de um artigo, já classificados pela seção 19. */
export type IncisosDoArtigo = {
  /** Incisos cobrados na questão ORIGINAL da banca (estrela dourada). */
  incisos: string[];
  /** Parágrafos cobrados na original, sem inciso (estrela separada). */
  paragrafos: string[];
  /** Só gabarito em variante construída: treino, sem estrela/contagem. */
  treinadosVariante?: string[];
  /** Sem evidência suficiente na VUNESP: preservado, sem estrela. */
  semEvidenciaVunesp?: string[];
  /**
   * Marcados a pedido do senhor (classificação pessoal, 27/12/2026):
   * aparecem marcados na leitura, mas NÃO são contagem de prova nem
   * estrela dourada de cobrado — sem fingir evidência que não há.
   */
  marcadosPeloSenhor?: string[];
  /** Evidência da original por rótulo mantido: prova/ano/cargo/questão/gabarito. */
  evidencias?: Record<string, string>;
  /**
   * Matérias em que esta entrada vale. Lei que entra em duas matérias
   * com faixas diferentes (9.099: Civil arts. 3º–19, Penal arts.
   * 60–83/88/89) só estrela na matéria da evidência; sem matéria
   * informada, entrada com este campo não estrela — nada vaza.
   */
  materias?: string[];
};

/**
 * Chave do artigo é a referência exata em texto ("267-B" não vira
 * "267"): artigo com sufixo não marca o artigo puro de mesmo número.
 */
type TabelaIncisos = Record<string, Record<string, IncisosDoArtigo>>;

/**
 * VUNESP — só o que a auditoria confirmou na questão original ganha
 * estrela. `treinadosVariante` e `semEvidenciaVunesp` preservam o dado
 * antigo reclassificado, sem estrela e sem contagem.
 */
export const INCISOS_VUNESP: TabelaIncisos = {
  "Constituição Federal de 1988": {
    1: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["I"] },
    3: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["III"] },
    5: {
      incisos: ["XI", "XII", "XXV", "XXXI", "XLIII", "XLVI", "XLVII, a", "LXIV", "LXX, a–b", "LXXI", "LXXIII", "LXXVI", "LXXVII"],
      paragrafos: [],
      // Pedido do senhor em 27/12/2026: XLII (racismo) e XLIV (grupos
      // armados) marcados; XLIII já é cobrado provado (estrela acima).
      marcadosPeloSenhor: ["XLII", "XLIV"],
      treinadosVariante: [
        "X",
        "XXXVIII, a–c",
        "XLV",
        "XLVII, c",
        "LXVIII",
        "LXIX",
      ],
      evidencias: {
        XI: "Escrevente 2025 Q31, gab. E",
        XXXI: "Oficial 2023 Q48",
        LXXI: "Escrevente 2017 Q45",
        LXIV: "Escrevente reaplicação 2024 Q45, gab. B (ordem Versão Imprensa)",
        LXXIII: "Escrevente 2025 Q32, gab. A; reaplicação 2024 Q46, gab. A",
        LXXVII: "Escrevente 2025 Q32, gab. A",
      },
    },
    7: {
      incisos: ["VI", "XIV", "XXIII", "XXV", "XXVIII", "XXIX", "parágrafo único, XXVI"],
      paragrafos: [],
      evidencias: {
        VI: "Escrevente 2025 Q35, gab. E",
        XIV: "Escrevente 2025 Q35, gab. E",
        XXVIII: "Escrevente 2017 Q46",
        XXIX: "Escrevente 2025 Q35, gab. E",
      },
    },
    // Top 7 Constitucional 27/12/2026: § 3º, IV (Oficial, outro
    // cargo) e § 3º, V (sem questão TJ SP) saem da estrela.
    8: { incisos: ["VIII"], paragrafos: [], evidencias: { VIII: "Escrevente 2024-09-08 Q48, gab. E; Oficial 2023 Q50 (reforço)" } },
    12: {
      incisos: ["I, a", "I, c", "II, a", "§ 3º, II", "§ 3º, VI"],
      paragrafos: ["§ 3º"],
      treinadosVariante: ["II, b", "§ 4º, I"],
      semEvidenciaVunesp: ["§ 3º, IV", "§ 3º, V", "§ 3º, VII"],
      evidencias: {
        "I, a": "Escrevente 2017 Q47",
        "I, c": "Escrevente 2025 Q33, gab. D",
        "II, a": "Escrevente 2021 Q48, gab. D; 2024-09-08 Q47, gab. B",
        "§ 3º, II": "Escrevente 2021 Q49, gab. A",
        "§ 3º, VI": "Escrevente 2024-09-08 Q47, gab. B",
      },
    },
    14: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["§ 8º, II"] },
    37: {
      incisos: ["VII", "XI", "XII", "XIII", "XVI, b"],
      paragrafos: ["§ 6º", "§ 13"],
      semEvidenciaVunesp: ["VI", "XVII"],
      evidencias: {
        VII: "Ampliação 27/12/2026 (Escrevente 2017 e Oficial 2023; questão não consta no documento de recontagem)",
        XI: "Escrevente 2025 Q34, gab. B",
        XIII: "Escrevente reaplicação 2024-11-24 Q49, gab. D",
        "XVI, b": "Escrevente 2024-09-08 Q49, gab. C; reforço na ampliação 27/12/2026 (questão não consta no documento)",
      },
    },
    38: {
      incisos: ["III", "V"],
      paragrafos: [],
      evidencias: {
        III: "Ampliação 27/12/2026 (Escrevente 2017 e Oficial 2023; questão não consta no documento de recontagem)",
        V: "Escrevente 2024-09-08 Q50, gab. A",
      },
    },
    39: { incisos: [], paragrafos: ["§ 7º", "§ 9º"] },
    40: { incisos: ["§ 1º, I", "§ 4º-C"], paragrafos: ["§ 2º", "§ 13"] },
    41: { incisos: [], paragrafos: ["§ 3º"] },
    92: { incisos: ["I-A", "II"], paragrafos: [], evidencias: { "I-A": "Escrevente 2023-05-28 Q50, gab. B", II: "Escrevente 2023-05-28 Q50, gab. B" } },
    194: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["parágrafo único, I"] },
    226: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["§ 2º"] },
  },
  "Código Penal (DL 2.848/1940)": {
    7: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["I, b", "I, c", "I, d"] },
    24: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["§ 2º"] },
    28: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["I"] },
    121: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["§ 2º, VI"] },
    129: {
      incisos: [],
      paragrafos: [],
      semEvidenciaVunesp: ["§ 1º, IV", "§ 2º, I", "§ 2º, IV"],
    },
    296: {
      incisos: ["§ 1º, II"],
      paragrafos: ["§ 2º"],
      treinadosVariante: ["I", "II"],
      evidencias: { "§ 1º, II": "Escrevente reaplicação 2024 Q25, gab. C" },
    },
    // Parágrafos provados na ampliação 27/12/2026: 312, § 2º
    // (Escrevente 2017 Q26) e 342, § 2º (Escrevente 2017 Q30).
    312: { incisos: [], paragrafos: ["§ 2º"] },
    342: { incisos: [], paragrafos: ["§ 2º"] },
  },
  "Código de Processo Civil (Lei 13.105/2015)": {
    // Top 7 de Direito Processual Civil TJ SP (27/12/2026, ordem do
    // senhor: marcar todos os artigos e incisos, visíveis no filtro):
    // 41 questões contadas, 40 com artigo identificado questão a
    // questão (documento processual-civil-incisos-cobrados.md).
    144: { incisos: ["III"], paragrafos: [], evidencias: { III: "Escrevente 2023-05-28 Q38, gab. C" } },
    145: { incisos: ["I"], paragrafos: [], evidencias: { I: "Escrevente 2021 Q38, gab. C (Versão 2)" } },
    148: { incisos: ["II"], paragrafos: [], evidencias: { II: "Escrevente 2021 Q38, gab. C; 2023-05-28 Q38, gab. C" } },
    152: { incisos: ["III"], paragrafos: [], evidencias: { III: "Escrevente 2018 Q38, gab. E" } },
    154: { incisos: ["IV"], paragrafos: [], evidencias: { IV: "Oficial 2023 Q40" } },
    155: { incisos: ["II"], paragrafos: [], evidencias: { II: "Escrevente 2024-09-08 Q38, gab. C (Versão 1)" } },
    212: { incisos: [], paragrafos: ["§ 2º"] },
    215: { incisos: ["I"], paragrafos: [], evidencias: { I: "Escrevente 2018 Q41, gab. B" } },
    231: { incisos: ["IX"], paragrafos: [], evidencias: { IX: "Escrevente 2023-05-28 Q39, gab. B" } },
    235: { incisos: [], paragrafos: ["§ 3º"] },
    244: { incisos: ["IV"], paragrafos: [], evidencias: { IV: "Escrevente 2021 Q39, gab. C (Versão 2)" } },
    272: { incisos: [], paragrafos: ["§ 1º", "§ 2º"] },
    300: { incisos: [], paragrafos: ["§ 1º"] },
    304: { incisos: [], paragrafos: ["§ 1º", "§ 3º"] },
    308: { incisos: [], paragrafos: ["§ 2º"] },
    311: {
      // Divergência corrigida 27/12/2026: o inciso I não aparece nas
      // questões contadas do TJ SP (evidência é de outro cargo);
      // provados no TJ SP são o II (Escrevente 2017 Q41, ampliação
      // do acervo) e o IV.
      incisos: ["II", "IV"],
      paragrafos: [],
      semEvidenciaVunesp: ["I"],
      evidencias: {
        II: "Escrevente 2017 Q41",
        IV: "Escrevente reaplicação 2024-11-24 Q40, gab. D (Versão 4)",
      },
    },
    325: { incisos: [], paragrafos: ["parágrafo único"] },
    332: { incisos: ["IV"], paragrafos: [], evidencias: { IV: "Escrevente 2018 Q44, gab. E" } },
    334: { incisos: [], paragrafos: ["§ 10º"] },
    // Na original quem decide é o § 5º; o inciso II é hipótese do
    // enunciado/eliminação — sem evidência suficiente para estrela.
    356: { incisos: [], paragrafos: ["§ 5º"], semEvidenciaVunesp: ["II"] },
    453: { incisos: [], paragrafos: ["§ 1º"] },
    // Divergência corrigida 27/12/2026: evidência do 505, I é de
    // outro cargo (Paulínia 2025 Q42) — fora do TJ SP, sem estrela.
    505: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["I"] },
    529: { incisos: [], paragrafos: ["§ 3º"] },
    997: { incisos: ["§ 2º, III"], paragrafos: ["§ 2º"], evidencias: { "§ 2º, III": "Escrevente 2023-05-28 Q42, gab. C" } },
    998: { incisos: [], paragrafos: ["parágrafo único"] },
    1012: { incisos: ["§ 1º, V"], paragrafos: ["§ 1º", "§ 2º"], evidencias: { "§ 1º, V": "Escrevente 2024-09-08 Q42, gab. E (Versão 1)" } },
    1021: { incisos: [], paragrafos: ["§ 5º"] },
    1026: { incisos: [], paragrafos: ["§ 2º"] },
  },
  "Lei nº 12.153/2009 (JEFP)": {
    2: { incisos: ["§ 1º, I"], paragrafos: ["§ 1º"], materias: ["Direito Processual Civil"], evidencias: { "§ 1º, I": "Escrevente 2021 Q44, gab. B (Versão 2)" } },
    13: { incisos: [], paragrafos: ["§ 6º"], materias: ["Direito Processual Civil"] },
    18: { incisos: [], paragrafos: ["§ 1º"], materias: ["Direito Processual Civil"] },
  },
  "Código de Processo Penal (DL 3.689/1941)": {
    6: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["I"] },
    13: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["I", "II", "IV"] },
    226: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["I", "II"] },
    243: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["II"] },
    // Top 7 de Direito Processual Penal TJ SP (27/12/2026, ordem do
    // senhor: marcar todos os artigos e incisos, visíveis no filtro):
    // 41 questões contadas, 39 com artigo identificado questão a
    // questão (documento processual-penal-incisos-cobrados.md).
    // Divergências corrigidas: 394, § 1º, I, 397, I e 254, II são
    // variante — sem estrela; provados são § 1º, II, 397, IV e
    // 254, I e IV.
    252: {
      incisos: ["I", "III"],
      paragrafos: [],
      evidencias: {
        I: "Escrevente 2024-09-08 Q31, gab. D (Versão 1)",
        III: "Escrevente reaplicação 2024-11-24 Q31, gab. E (Versão 4)",
      },
    },
    254: {
      incisos: ["I", "IV"],
      paragrafos: [],
      treinadosVariante: ["II"],
      evidencias: {
        I: "Escrevente reaplicação 2024-11-24 Q33, gab. D (Versão 4)",
        IV: "Escrevente 2025 Q21, gab. A",
      },
    },
    265: { incisos: [], paragrafos: ["§ 3º"] },
    362: { incisos: [], paragrafos: ["parágrafo único"] },
    394: {
      incisos: ["§ 1º, II"],
      paragrafos: ["§ 4º"],
      treinadosVariante: ["§ 1º, I"],
      evidencias: { "§ 1º, II": "Escrevente reaplicação 2024-11-24 Q35, gab. B (Versão 4)" },
    },
    395: {
      incisos: ["I"],
      paragrafos: [],
      evidencias: { I: "Escrevente 2021 Q33, gab. C (Versão 2)" },
    },
    397: {
      incisos: ["IV"],
      paragrafos: [],
      treinadosVariante: ["I"],
      evidencias: { IV: "Escrevente 2021 Q33, gab. C (Versão 2); Escrevente 2017 Q34 (reforço)" },
    },
    403: { incisos: [], paragrafos: ["§ 3º"] },
    // Parágrafo provado na ampliação 27/12/2026: Oficial 2023 Q37.
    406: { incisos: [], paragrafos: ["§ 1º"] },
    414: { incisos: [], paragrafos: ["parágrafo único"] },
    421: { incisos: [], paragrafos: ["§ 1º"] },
    448: { incisos: [], paragrafos: ["§ 2º"] },
    581: {
      incisos: ["VIII"],
      paragrafos: [],
      evidencias: { VIII: "Escrevente 2024-09-08 Q35, gab. C (Versão 1)" },
    },
    621: {
      incisos: ["III"],
      paragrafos: [],
      evidencias: { III: "Escrevente 2021 Q34, gab. D (Versão 2)" },
    },
  },
  "Lei nº 8.429/1992 (Improbidade Administrativa)": {
    // Top 7 Administrativo 27/12/2026: parágrafos que decidem
    // (art. 1º, § 2º; art. 11, § 4º; art. 12, § 3º; art. 16, § 6º e
    // § 9º; art. 23, § 5º) e incisos provados sem estrela (art. 11,
    // II e III; art. 12, III). Art. 17, § 4º e § 7º foram cobrados
    // na redação anterior à Lei 14.230/2021 — sem marca no texto
    // atual, divergência mantida nomeada.
    1: { incisos: [], paragrafos: ["§ 2º"] },
    9: {
      incisos: ["I", "II", "VIII"],
      paragrafos: [],
      evidencias: {
        I: "Escrevente 2025 Q41, gab. A; Oficial 2024 Q61, gab. C",
        II: "Oficial 2023 Q60",
        VIII: "Escrevente 2018 Q57, gab. D (Versão 2); Escrevente 2017 Q56; Oficial 2023 Q61",
      },
    },
    10: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["V", "XII"] },
    11: {
      incisos: ["II", "III", "VI"],
      paragrafos: ["§ 4º"],
      semEvidenciaVunesp: ["VII"],
      evidencias: {
        II: "Escrevente 2021 Q59, gab. A (Versão 2)",
        III: "Escrevente 2018 Q58, gab. D (Versão 2)",
        VI: "Escrevente reaplicação 2024 Q57, gab. E (ordem Qconcursos)",
      },
    },
    12: {
      incisos: ["I", "III"],
      paragrafos: ["§ 3º"],
      evidencias: {
        I: "Escrevente 2025 Q41, gab. A",
        III: "Escrevente 2021 Q59, gab. A (Versão 2)",
      },
    },
    16: { incisos: [], paragrafos: ["§ 6º", "§ 9º"] },
    23: { incisos: [], paragrafos: ["§ 5º"] },
  },
  "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)": {
    // Top 7 Administrativo 27/12/2026: incisos provados sem estrela
    // (256, IV; 257, IV e V; 259, I; 261, II) e parágrafos que
    // decidem (60, § 1º e § 4º; 267-B, § 2º; 282, § 3º; 283, § 1º;
    // 287, § 2º). Art. 242, II e VII segue com estrela fora dos
    // itens contados do Top 7 — divergência mantida nomeada.
    60: { incisos: [], paragrafos: ["§ 1º", "§ 4º"] },
    75: {
      incisos: ["§ 2º, I", "§ 2º, II"],
      paragrafos: [],
      evidencias: {
        "§ 2º, I": "Escrevente 2025 Q36, gab. C",
        "§ 2º, II": "Escrevente 2025 Q36, gab. C",
      },
    },
    256: {
      incisos: ["IV"],
      paragrafos: [],
      evidencias: { IV: "Escrevente 2018 Q53, gab. A (Versão 2)" },
    },
    257: {
      incisos: ["IV", "V"],
      paragrafos: [],
      evidencias: {
        IV: "Escrevente 2023-05-28 Q55, gab. E (Versão 3)",
        V: "Escrevente 2023-05-28 Q56, gab. C (Versão 3)",
      },
    },
    259: {
      incisos: ["I"],
      paragrafos: [],
      evidencias: { I: "Escrevente 2021 Q53, gab. B (Versão 2)" },
    },
    261: {
      incisos: ["II"],
      paragrafos: [],
      evidencias: { II: "Escrevente 2021 Q53, gab. B (Versão 2)" },
    },
    266: {
      incisos: ["I"],
      paragrafos: [],
      evidencias: { I: "Escrevente 2017 Q55" },
    },
    "267-B": { incisos: [], paragrafos: ["§ 2º"] },
    282: { incisos: [], paragrafos: ["§ 3º"] },
    283: { incisos: [], paragrafos: ["§ 1º"] },
    287: { incisos: [], paragrafos: ["§ 2º"] },
    242: {
      incisos: ["II", "VII"],
      paragrafos: [],
      evidencias: {
        II: "Oficial 2024 Q60, gab. D",
        VII: "Escrevente 2024 Q52, gab. A (Versão 3)",
      },
    },
  },
  "Lei nº 9.099/1995 (JEC)": {
    // Dentro da matéria, fora do código: item próprio de Direito
    // Processual Civil, separado do CPC. Em Processual Penal a mesma
    // lei é outro item (arts. 60–83, 88, 89), sem inciso dourado.
    3: {
      incisos: ["III", "IV"],
      paragrafos: [],
      materias: ["Direito Processual Civil"],
      evidencias: {
        III: "Escrevente 2023-05-28 Q43, gab. D",
        IV: "Escrevente 2024-09-08 Q43, gab. C",
      },
    },
    8: {
      incisos: ["§ 1º, III"],
      paragrafos: ["§ 1º"],
      materias: ["Direito Processual Civil"],
      evidencias: {
        "§ 1º, III": "Escrevente 2018 Q39, gab. C no caderno (oficial 2018 não localizado)",
      },
    },
    9: { incisos: [], paragrafos: ["§ 3º"], materias: ["Direito Processual Civil"] },
    13: { incisos: [], paragrafos: ["§ 2º"], materias: ["Direito Processual Civil"] },
    // Parte penal (JECrim), Top 7 Processual Penal 27/12/2026: nenhum
    // inciso decide — só parágrafo cobrado, sem estrela dourada, e sem
    // vazar para Processual Civil (matéria no cadastro).
    60: { incisos: [], paragrafos: ["parágrafo único"], materias: ["Direito Processual Penal"] },
    66: { incisos: [], paragrafos: ["parágrafo único"], materias: ["Direito Processual Penal"] },
    74: { incisos: [], paragrafos: ["parágrafo único"], materias: ["Direito Processual Penal"] },
    82: { incisos: [], paragrafos: ["§ 2º"], materias: ["Direito Processual Penal"] },
    89: { incisos: [], paragrafos: ["§ 2º"], materias: ["Direito Processual Penal"] },
  },
  "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)": {
    // A citação antiga (Fase 1 Par 45 Q87) não se confirmou na Fase 1:
    // sem evidência localizada, sem estrela — lacuna nomeada.
    9: { incisos: [], paragrafos: [], semEvidenciaVunesp: ["VII"] },
  },
  // Legislação Interna (27/12/2026): as Normas da Corregedoria não
  // tinham entrada nesta tabela. Incisos que decidem, provados no
  // Escrevente: art. 82, IV; art. 85, § 1º, II; art. 15, I. Os
  // demais itens decidem por caput ou parágrafo (marca separada).
  // Art. 15, II e III: citados na evidência de 2021 Q61, mas a
  // sindicância só aparece em alternativa — sem estrela limpa,
  // preservados em semEvidenciaVunesp até conferir a original.
  // Mandados do Oficial 2024 (art. 310, § 4º e art. 315, § 2º) são
  // de outro cargo: sem marca, divergência mantida nomeada.
  "Normas da Corregedoria Geral da Justiça (TJSP)": {
    6: { incisos: [], paragrafos: ["§ 1º", "§ 4º"] },
    15: {
      incisos: ["I"],
      paragrafos: ["§ 1º"],
      semEvidenciaVunesp: ["II", "III"],
      evidencias: { I: "Escrevente 2024-09-08 Q61, gab. C (Versão 1)" },
    },
    49: { incisos: [], paragrafos: ["§ 1º"] },
    54: { incisos: [], paragrafos: ["§ 2º"] },
    55: { incisos: [], paragrafos: ["§ 3º"] },
    82: {
      incisos: ["IV"],
      paragrafos: [],
      evidencias: { IV: "Escrevente reaplicação 2024-11-24 Q61, gab. E (Versão 4)" },
    },
    84: { incisos: [], paragrafos: ["§ 1º"] },
    85: {
      incisos: ["§ 1º, II"],
      paragrafos: ["§ 1º"],
      evidencias: { "§ 1º, II": "Escrevente 2023-05-28 Q64, gab. A (Versão 3)" },
    },
    91: { incisos: [], paragrafos: ["§ 2º"] },
    // art. 108 revogado: fora dos marcados (ordem do senhor 27/12/2026)
    164: { incisos: [], paragrafos: ["§ 2º"] },
    1220: { incisos: [], paragrafos: ["parágrafo único"] },
    1221: { incisos: [], paragrafos: ["§ 1º"] },
    1224: { incisos: [], paragrafos: ["§ 2º"] },
    1238: { incisos: [], paragrafos: ["§ 3º"] },
  },
  // Resoluções e Regimento do TJSP (27/12/2026, PDFs oficiais
  // embutidos): decidem por caput/parágrafo, sem inciso dourado.
  // Res. 850/2021: Escrevente 2025 Q43, gab. C (arts. 3º, caput, e
  // 8º, § 2º). Res. 963/2025: Q42, gab. E (art. 11, caput).
  // Regimento Interno: Q45, gab. A (art. 134, caput).
  "Res. TJSP nº 850/2021": {
    3: { incisos: [], paragrafos: [] },
    8: { incisos: [], paragrafos: ["§ 2º"] },
  },
  "Res. TJSP nº 963/2025": {
    11: { incisos: [], paragrafos: [] },
  },
  "Regimento Interno do TJSP": {
    134: { incisos: [], paragrafos: [] },
  },
};

/**
 * Dado preservado de outra banca (PC-BA/IBFC, deck v4 fora da tela dos
 * estudos atuais): guardado para não apagar histórico, mas NUNCA
 * estrela no estudo VUNESP, Cebraspe ou FCC. A reclassificação
 * original × variante dessa banca não foi auditada neste corte.
 */
export const INCISOS_PRESERVADOS_OUTRA_BANCA: TabelaIncisos = {
  "Lei 7.210/1984": {
    25: { incisos: ["I", "II"], paragrafos: [] },
    26: { incisos: ["I"], paragrafos: [] },
  },
  "Lei 8.069/1990": {
    101: { incisos: ["VII", "IX"], paragrafos: [] },
    112: { incisos: ["I", "II", "IV", "VI"], paragrafos: [] },
  },
  "Lei 11.370/2009": {
    3: { incisos: ["VIII"], paragrafos: [] },
    8: { incisos: ["I", "II", "III", "IV"], paragrafos: [] },
    19: { incisos: ["V"], paragrafos: [] },
    90: { incisos: ["I, a", "II", "III", "IV", "V", "VI", "XXIII", "XXVI"], paragrafos: [] },
  },
  "Lei 12.209/2011": {
    7: { incisos: ["I"], paragrafos: [] },
  },
};

/**
 * @deprecated Tabela antiga misturava bancas e variante com original.
 * Mantida só como registro histórico completo (90 incisos); a tela usa
 * as consultas por banca abaixo, que só estrelam a original da banca.
 */
export const INCISOS_COBRADOS: TabelaIncisos = (() => {
  const unida: TabelaIncisos = {};
  const juntar = (
    tabela: TabelaIncisos,
    campo: "incisos" | "treinadosVariante" | "semEvidenciaVunesp",
  ) => {
    for (const [lei, porArtigo] of Object.entries(tabela)) {
      unida[lei] ??= {};
      for (const [artigo, entrada] of Object.entries(porArtigo)) {
        const atual = (unida[lei][artigo] ??= { incisos: [], paragrafos: [] });
        for (const rotulo of entrada[campo] ?? []) {
          if (/^§ \d+º$/.test(rotulo)) {
            if (!atual.paragrafos.includes(rotulo)) atual.paragrafos.push(rotulo);
            continue;
          }
          const limpo = rotulo.replace(/, [a-z]–[a-z]$/, "");
          if (!atual.incisos.includes(limpo)) atual.incisos.push(limpo);
        }
        for (const p of entrada.paragrafos) {
          if (!atual.paragrafos.includes(p)) atual.paragrafos.push(p);
        }
      }
    }
  };
  juntar(INCISOS_VUNESP, "incisos");
  juntar(INCISOS_VUNESP, "treinadosVariante");
  juntar(INCISOS_VUNESP, "semEvidenciaVunesp");
  juntar(INCISOS_PRESERVADOS_OUTRA_BANCA, "incisos");
  return unida;
})();

/** Normaliza um nome de lei para comparação. */
function normalizarLei(nome: string): string {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((t) => t.length > 1)
    .join(" ");
}

const ALIAS_LEI: [string, string[]][] = [
  [
    "Constituição Federal de 1988",
    ["Constituição Federal de 1988", "Constituição Federal", "Constituição da República Federativa do Brasil", "CF/1988"],
  ],
  [
    "Código Penal (DL 2.848/1940)",
    ["Código Penal (DL 2.848/1940)", "Código Penal", "Decreto-Lei 2.848/1940", "DL 2.848/1940"],
  ],
  [
    "Código de Processo Civil (Lei 13.105/2015)",
    ["Código de Processo Civil (Lei 13.105/2015)", "Código de Processo Civil", "Lei 13.105/2015"],
  ],
  [
    "Código de Processo Penal (DL 3.689/1941)",
    ["Código de Processo Penal (DL 3.689/1941)", "Código de Processo Penal", "Decreto-Lei 3.689/1941"],
  ],
  ["Lei 7.210/1984", ["Lei 7.210/1984", "Lei nº 7.210/1984", "Lei de Execução Penal", "LEP"]],
  ["Lei 8.069/1990", ["Lei 8.069/1990", "Lei nº 8.069/1990", "Estatuto da Criança e do Adolescente", "ECA"]],
  [
    "Lei nº 8.429/1992 (Improbidade Administrativa)",
    ["Lei nº 8.429/1992 (Improbidade Administrativa)", "Lei 8.429/1992", "Lei nº 8.429/1992"],
  ],
  [
    "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    ["Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)", "Lei 10.261/1968"],
  ],
  [
    "Lei 11.370/2009",
    ["Lei 11.370/2009", "Lei nº 11.370/2009", "Lei Estadual nº 11.370/2009", "Lei Orgânica da Polícia Civil do Estado da Bahia"],
  ],
  ["Lei 12.209/2011", ["Lei 12.209/2011", "Lei nº 12.209/2011"]],
  [
    "Lei nº 9.099/1995 (JEC)",
    [
      "Lei nº 9.099/1995 (JEC)",
      "Lei nº 9.099/1995",
      "Lei 9.099/1995",
      "Juizados Especiais Cíveis e Criminais — Lei nº 9.099/1995",
    ],
  ],
  [
    "Lei nº 12.153/2009 (JEFP)",
    ["Lei nº 12.153/2009 (JEFP)", "Lei nº 12.153/2009", "Lei 12.153/2009", "Lei n.º 12.153 de 22/12/2009"],
  ],
  [
    "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)",
    ["Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)", "Lei 13.146/2015"],
  ],
  [
    "Normas da Corregedoria Geral da Justiça (TJSP)",
    [
      "Normas da Corregedoria Geral da Justiça (TJSP)",
      "Normas da Corregedoria Geral da Justiça",
      "Normas da Corregedoria Geral de Justiça",
      "Normas da Corregedoria Geral da Justiça, Tomo I",
      "Normas da Corregedoria Geral de Justiça, Tomo I",
      "Normas da Corregedoria",
    ],
  ],
  ["Res. TJSP nº 850/2021", ["Res. TJSP nº 850/2021", "Resolução TJSP nº 850/2021", "Resolução nº 850/2021"]],
  ["Res. TJSP nº 963/2025", ["Res. TJSP nº 963/2025", "Resolução TJSP nº 963/2025", "Resolução nº 963/2025"]],
  ["Regimento Interno do TJSP", ["Regimento Interno do TJSP", "Regimento Interno do Tribunal de Justiça de São Paulo"]],
];

const MAPA_ALIAS = new Map<string, string>();
for (const [canonico, apelidos] of ALIAS_LEI) {
  for (const apelido of apelidos) MAPA_ALIAS.set(normalizarLei(apelido), canonico);
}

const MAPA_NUMERO_LEI = new Map<string, string>();
/** Número sem ano, só quando é único na tabela ("LEI Nº 9.099" truncado). */
const MAPA_SO_NUMERO_LEI = new Map<string, string | null>();
for (const [canonico] of ALIAS_LEI) {
  const m = /(\d[\d.]*)\s*\/\s*(\d{4})/.exec(canonico);
  if (m) {
    MAPA_NUMERO_LEI.set(`${m[1]!.replace(/\D/g, "")}${m[2]}`, canonico);
    const numero = m[1]!.replace(/\D/g, "");
    MAPA_SO_NUMERO_LEI.set(numero, MAPA_SO_NUMERO_LEI.has(numero) ? null : canonico);
  }
}

/** Resolve o nome recebido para a chave canônica; `null` sem registro. */
export function resolverLeiIncisos(lei: string): string | null {
  const normalizado = normalizarLei(lei);
  if (!normalizado) return null;
  const porApelido = MAPA_ALIAS.get(normalizado);
  if (porApelido) return porApelido;
  const m = /(\d[\d.]*)\s*\/\s*(\d{4})/.exec(lei);
  if (m) return MAPA_NUMERO_LEI.get(`${m[1]!.replace(/\D/g, "")}${m[2]}`) ?? null;
  // Cabeçalho oficial com data por extenso e dia de 2 dígitos:
  // "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995" — número e ano separados
  // pelo dia/mês. Sem isto a lei aberta não resolvia e o inciso não
  // acendia (mesma classe do defeito do filtro Top 7 de 25/12/2026).
  let junto = lei
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  while (/(\d) (\d{3})\b/.test(junto)) junto = junto.replace(/(\d) (\d{3})\b/g, "$1$2");
  const cabecalho = /(\d{3,})\b.*?\b(19\d{2}|20\d{2})\b/.exec(junto);
  if (cabecalho) return MAPA_NUMERO_LEI.get(`${cabecalho[1]}${cabecalho[2]}`) ?? null;
  // Nome truncado pelo parser ("LEI Nº 9.099", sem ano): resolve pelo
  // número quando ele é único na tabela de incisos.
  const truncado = /\b(\d{3,})\b/.exec(junto);
  if (truncado) return MAPA_SO_NUMERO_LEI.get(truncado[1]!) ?? null;
  return null;
}

const bancaCanonica = (banca: string) => banca.trim().toUpperCase();

/** Referência exata do artigo: número puro ou com sufixo ("267-B"). */
export type ReferenciaArtigo = number | string;

function chaveArtigo(numeroArtigo: ReferenciaArtigo): string {
  return String(numeroArtigo).replace(/[\s.]/g, "").toUpperCase();
}

function entradaDoArtigo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  banca: string,
  materia?: string,
): IncisosDoArtigo | null {
  // Seção 19: estrela só da banca da evidência. Esta tabela auditada é
  // VUNESP; Cebraspe/FCC contam incisos das próprias questões
  // (`incisosCobradosDaLei`) e banca sem evidência não herda nada.
  if (bancaCanonica(banca) !== "VUNESP") return null;
  const canonico = resolverLeiIncisos(lei);
  if (!canonico) return null;
  const entrada = INCISOS_VUNESP[canonico]?.[chaveArtigo(numeroArtigo)] ?? null;
  if (entrada?.materias) {
    const atual = materia ? normalizarLei(materia) : "";
    if (!entrada.materias.some((m) => normalizarLei(m) === atual)) return null;
  }
  return entrada;
}

/** Incisos cobrados na questão ORIGINAL da banca (estrela dourada). */
export function incisosCobradosDoArtigo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  banca = "VUNESP",
  materia?: string,
): string[] {
  return [...(entradaDoArtigo(lei, numeroArtigo, banca, materia)?.incisos ?? [])];
}

/** Parágrafos cobrados na original da banca, separados dos incisos. */
export function paragrafosCobradosDoArtigo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  banca = "VUNESP",
  materia?: string,
): string[] {
  return [...(entradaDoArtigo(lei, numeroArtigo, banca, materia)?.paragrafos ?? [])];
}

/** Incisos só treinados na variante: rótulo próprio, sem estrela. */
export function incisosTreinadosVarianteDoArtigo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  banca = "VUNESP",
  materia?: string,
): string[] {
  return [...(entradaDoArtigo(lei, numeroArtigo, banca, materia)?.treinadosVariante ?? [])];
}

/** Evidência da original de cada inciso mantido. */
export function evidenciasIncisosDoArtigo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  banca = "VUNESP",
  materia?: string,
): { rotulo: string; evidencia: string }[] {
  const entrada = entradaDoArtigo(lei, numeroArtigo, banca, materia);
  if (!entrada?.evidencias) return [];
  return entrada.incisos
    .filter((rotulo) => entrada.evidencias![rotulo])
    .map((rotulo) => ({ rotulo, evidencia: entrada.evidencias![rotulo]! }));
}

/** `true` quando o artigo tem inciso cobrado na original da banca. */
export function temIncisosCobrados(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  banca = "VUNESP",
  materia?: string,
): boolean {
  return incisosCobradosDoArtigo(lei, numeroArtigo, banca, materia).length > 0;
}

const RE_PARAGRAFO = /^§\s*(\d+)[º°]?/;
const RE_PARAGRAFO_UNICO = /^Parágrafo\s+único\b/;
const RE_INCISO = /^([IVXLCDM]{1,8}(?:-[A-Z])?)\s*(?:[-–—.]|\))\s*/;
const RE_ALINEA = /^([a-z])\)\s/;

/** Estrela dourada por parágrafo: só original da banca marca. */
export function incisosCobradosPorParagrafo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  paragrafos: string[],
  banca = "VUNESP",
  materia?: string,
): boolean[] {
  return marcacaoCobradosPorParagrafo(lei, numeroArtigo, paragrafos, banca, materia).map(
    (m) => m !== null,
  );
}

export type MarcacaoCobrado = "inciso" | "paragrafo" | "senhor" | null;

/** Incisos marcados a pedido do senhor: pessoal, fora da contagem. */
export function incisosMarcadosPeloSenhorDoArtigo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  banca = "VUNESP",
  materia?: string,
): string[] {
  return [...(entradaDoArtigo(lei, numeroArtigo, banca, materia)?.marcadosPeloSenhor ?? [])];
}

/**
 * Marcação tipada por parágrafo (seção 19 do PRD): inciso cobrado é
 * estrela dourada; parágrafo cobrado é marca separada, nunca exibida
 * como inciso (Lei 9.099: art. 9º, § 3º e art. 13, § 2º são
 * parágrafos cobrados; art. 3º, III/IV e art. 8º, § 1º, III, incisos).
 */
export function marcacaoCobradosPorParagrafo(
  lei: string,
  numeroArtigo: ReferenciaArtigo,
  paragrafos: string[],
  banca = "VUNESP",
  materia?: string,
): MarcacaoCobrado[] {
  const entrada = entradaDoArtigo(lei, numeroArtigo, banca, materia);
  if (!entrada) return paragrafos.map(() => null);
  const doSenhor = marcarParagrafosCobrados(
    { incisos: entrada.marcadosPeloSenhor ?? [], paragrafos: [] },
    paragrafos,
  );
  return marcarParagrafosCobrados(entrada, paragrafos).map((marcado, i) => {
    if (!marcado) return doSenhor[i] ? "senhor" : null;
    // Linha do § é parágrafo cobrado; linha do inciso é inciso dourado.
    return /^§\s*\d+|^Parágrafo\s+único/i.test(paragrafos[i]!.trim())
      ? "paragrafo"
      : "inciso";
  });
}

/** Mesma marcação com entrada de outra contagem (ex.: FCC). */
export function marcarParagrafosCobrados(
  entrada: IncisosDoArtigo,
  paragrafos: string[],
): boolean[] {
  const cobrados = new Set([...entrada.incisos, ...entrada.paragrafos]);
  if (cobrados.size === 0) return paragrafos.map(() => false);
  let contexto = "";
  let incisoCorrente = "";
  return paragrafos.map((bruto) => {
    const p = bruto.trim();
    const mPar = RE_PARAGRAFO.exec(p);
    if (mPar) {
      contexto = `§ ${mPar[1]}º`;
      incisoCorrente = "";
      return cobrados.has(contexto);
    }
    if (RE_PARAGRAFO_UNICO.test(p)) {
      contexto = "parágrafo único";
      incisoCorrente = "";
      return cobrados.has(contexto);
    }
    const mInc = RE_INCISO.exec(p);
    if (mInc) {
      const rotulo = contexto ? `${contexto}, ${mInc[1]}` : mInc[1]!;
      incisoCorrente = rotulo;
      return cobrados.has(rotulo);
    }
    const mAl = RE_ALINEA.exec(p);
    if (mAl && incisoCorrente) {
      return cobrados.has(`${incisoCorrente}, ${mAl[1]}`);
    }
    return false;
  });
}

/** Contagem da estrela dourada da banca: só original confirmada. */
export function contarIncisosCobrados(banca = "VUNESP"): {
  incisos: number;
  artigos: number;
  leis: number;
} {
  if (bancaCanonica(banca) !== "VUNESP") return { incisos: 0, artigos: 0, leis: 0 };
  let incisos = 0;
  let artigos = 0;
  let leis = 0;
  for (const porArtigo of Object.values(INCISOS_VUNESP)) {
    let leiTem = false;
    for (const entrada of Object.values(porArtigo)) {
      if (entrada.incisos.length > 0) {
        artigos += 1;
        incisos += entrada.incisos.length;
        leiTem = true;
      }
    }
    if (leiTem) leis += 1;
  }
  return { incisos, artigos, leis };
}

/** Auditoria antes/depois da reclassificação VUNESP (seção 19). */
export function contarClassificacaoIncisosVunesp(): {
  mantidosOriginal: number;
  treinadosVariante: number;
  semEvidenciaVunesp: number;
  paragrafosSemEvidenciaVunesp: number;
  preservadosOutraBanca: number;
} {
  let mantidosOriginal = 0;
  let treinadosVariante = 0;
  let semEvidenciaVunesp = 0;
  let paragrafosSemEvidenciaVunesp = 0;
  for (const porArtigo of Object.values(INCISOS_VUNESP)) {
    for (const entrada of Object.values(porArtigo)) {
      mantidosOriginal += entrada.incisos.length;
      treinadosVariante += entrada.treinadosVariante?.length ?? 0;
      for (const rotulo of entrada.semEvidenciaVunesp ?? []) {
        if (/^§ \d+º$/.test(rotulo)) paragrafosSemEvidenciaVunesp += 1;
        else semEvidenciaVunesp += 1;
      }
    }
  }
  let preservadosOutraBanca = 0;
  for (const porArtigo of Object.values(INCISOS_PRESERVADOS_OUTRA_BANCA)) {
    for (const entrada of Object.values(porArtigo)) {
      preservadosOutraBanca += entrada.incisos.length;
    }
  }
  return {
    mantidosOriginal,
    treinadosVariante,
    semEvidenciaVunesp,
    paragrafosSemEvidenciaVunesp,
    preservadosOutraBanca,
  };
}
