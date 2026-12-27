/**
 * Leitura resumida por matéria — Escrevente Técnico Judiciário, TJ-SP
 * (VUNESP, Edital nº 02/2026, prova 14/03/2027, 70 questões).
 *
 * REGRA: só entra aqui o que foi verificado em prova real contada
 * questão por questão. Nada de estimativa de IA, nada de artigo ou
 * tópico que está no edital mas nunca foi identificado numa prova.
 * O que está no edital e nunca foi identificado com certeza vai para
 * NUNCA_COBRADOS, por matéria, para estudar do zero.
 *
 * Base da contagem: 5 provas de Escrevente (VUNESP) analisadas questão
 * por questão — 2018 (25/03/2018), 2021 (30/10/2021), 2023-05-28,
 * 2024-09-08 e 2024-11-24 (reaplicação) — mais a contagem por
 * disciplina de 2014, 2015, 2017 e 2023-07-02 no Qconcursos
 * (ver src/lib/incidencia-provas.ts), mais a Escrevente 2025
 * (07/12/2025, 70 questões, formato novo) e as 17 questões
 * aproveitáveis da Analista de Sistemas 2025 (11/05/2025), contadas
 * em 24/11/2026. `provas` = em quantas dessas provas o item foi
 * identificado (mínimo verificado, com a questão citada em `exemplo`);
 * `questoes` = total verificado no conjunto das provas, quando contado.
 * Itens de Direito usam artigo/inciso; nas demais matérias, o "artigo"
 * é o assunto/tópico cobrado.
 *
 * Atualização 26/11/2026: entraram as 8 provas oficiais VUNESP de
 * 2024 (Escrevente 08/09, reaplicação, Oficial 14/12, Assistente
 * Social 03/02 e Psicólogo 03/02 — Juiz e Titular contam só nos
 * escopos próprios e na banca, não nestes itens). O Simulado do
 * Qconcursos (17/07/2024) NÃO entra, por decisão do usuário.
 * Decisões da aplicação: Assistente Q12 conta em Sintaxe (não em
 * Morfologia); voz passiva conta como Concordância (Assistente Q07,
 * Psicólogo Q06); Assistente Q04 ("Ortografia/Pontuação") não entra
 * em Pontuação — enunciado não verificado no mapeamento; Assistente
 * Q67 e Psicólogo Q68 contam como Porcentagem e Oficial Q85 como
 * médias. A versão 08/09 do Qconcursos é DIFERENTE da versão do PDF
 * — só entram as identificações verificadas no PDF (Q28 art. 311-A
 * e Q29 peculato, art. 312, §3º); a reaplicação confere nas duas
 * versões e entra normalmente.
 *
 * Crase: total 17 em 15 provas (direta 7, regência mascarada 3, outro
 * assunto 1, lacunas a/à 6), como em ASSUNTOS_CONTADOS. As 6 lacunas
 * (2018 Q19, 2021 Q06 e Q23, 2024-09-08 Q18, 2024-11-24 Q20, 2025 Q02)
 * foram INCORPORADAS por decisão do usuário em 23/11/2026. As 2 novas
 * são Assistente 2024 Q12 e Psicólogo 2024 Q12 (regência mascarada).
 *
 * Ampliação 27/12/2026 (ordem do senhor): entraram Escrevente 2017
 * (Versão 4, gabarito pós-recursos) e Oficial de Justiça 2023
 * (Versão 1, gabarito retificado) — só somaram questões dos itens já
 * contados; o resto ficou fora, nomeado no documento
 * ampliacao-acervo-recontagem.md. Lacunas: anuladas do Oficial 2023
 * no gabarito definitivo não localizadas (nenhuma marcada como
 * anulada); questões de Normas da Corregedoria do Oficial 2023 sem
 * artigo identificado; Escrevente 2015/2014/2011 fora (lei revogada
 * contaria e distorceria o Top 7), aguardando decisão do senhor.
 */

import { chaveMateria } from "./incidencia-provas";

export type BlocoEdital = "BLOCO I" | "BLOCO II" | "BLOCO III";

/**
 * Um item da leitura resumida: artigo de lei (Direito) ou assunto/
 * tópico cobrado (demais matérias), com resumo de uma linha.
 */
export type ItemLeitura = {
  materia: string;
  bloco: BlocoEdital;
  /** Lei (Direito) ou referência do tópico (demais matérias). */
  lei: string;
  /** Artigo/inciso (Direito) ou assunto/tópico cobrado (demais matérias). */
  artigo: string;
  /**
   * Artigos EXATOS com evidência questão↔artigo na original VUNESP
   * (seção 19 do PRD, 25/12/2026), com sufixo preservado ("311-A").
   * A faixa do título organiza a leitura, mas NÃO gera estrela,
   * contagem nem filtro de artigo individual: só estes artigos exatos
   * marcam. Lista vazia = item contado sem artigo exato identificado
   * (lacuna nomeada na tela, nada inventado).
   */
  artigosExatos?: string[] | undefined;
  /** Resumo de UMA linha: o que o artigo/tópico diz, em linguagem direta. */
  resumo: string;
  /** Em quantas provas contadas o item foi identificado. */
  provas: number;
  /** Total de questões verificado no conjunto das provas contadas, quando contado. */
  questoes?: number | undefined;
  /** Como a banca cobrou, com prova e número da questão, quando verificado. */
  exemplo?: string | undefined;
  /** Separação por comando (só Crase): direta x mascarada x lacunas. */
  separacaoCraseRegencia?: {
    craseDireta: number;
    regenciaMascarada: number;
    outroAssuntoMascarada?: number | undefined;
    /** Lacunas "a" x "à", incorporadas por decisão do usuário (23/11/2026). */
    lacunas?: number | undefined;
  } | undefined;
};

/** Item do edital que nunca foi identificado com certeza nas provas contadas. */
export type ItemNuncaCobrado = {
  materia: string;
  bloco: BlocoEdital;
  lei: string;
  /** Artigo ou tópico do edital sem contagem verificada. */
  artigo: string;
  /** Por que estudar do zero. */
  motivo: string;
};

export const LEITURA_RESUMIDA: ItemLeitura[] = [
  /* ------------------------------------------------ BLOCO I — Língua Portuguesa */
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, itens 1 e 2",
    artigo: "Interpretação de Textos",
    resumo: "Texto longo (jornal, literatura) + alternativa que resume ou conclui o que o texto diz; a pegadinha troca o sentido ou generaliza.",
    provas: 10,
    questoes: 69,
    exemplo: "2018: 12 (Q01 B, Q02 E, Q03 A, Q06 B, Q09 E, Q10 B, Q11 A, Q12 E, Q13 D, Q18 D, Q20 C, Q23 A) — formas linguísticas da novela, harmonização linguagem-estética, uso coloquial, tese do autor, finalidade das citações, conclusão e pontuação, objetivo do autor, Oscar Wilde, vivências infantis, sentido figurado, o adolescente e o livro de 446 páginas, trecho em sentido próprio. 2021: 12 (Q01 E, Q02 B, Q05 A, Q07 B, Q08 D, Q11 C, Q13 A, Q14 B, Q17 C, Q18 A, Q19 C, Q20 B) — amor × economia, ponto de vista do autor, relações de sentido (discrepância), conclusão do editorial, tempos verbais, fugacidade do sentimento, passagem final, sentido figurado, repetição, lacunas de concordância (ver nota), slogan, parar de fumar. 2023: 8 (Q01 C, Q03 E, Q04 B, Q07 E, Q15 E, Q18 D, Q19 B, Q20 C) — versos finais, conceito de cidadania, cidadania × nacionalidade, editorial enfatiza, sufragistas, contos de fadas, perfil das princesas, substantivo 'jornalão'. 2024-09-08: 8 (Q02 B, Q03 D, Q04 C, Q06 D, Q11 A, Q12 D, Q13 E, Q19 A) — título, editorial defende, interpretações das passagens, ideia ratificada, situação da personagem, fugir da realidade, parágrafo final, informações textuais. Reaplicação 2024: 7 (Q01 D, Q03 E, Q12 E, Q13 C, Q14 C, Q16 B, Q21 C — Q21 anulada no Qconcursos) — perspectiva do personagem, narrador deixa claro, humor da tira, opinião do autor, intenção da referência, inferência, frase do personagem. 2025: 4 (Q01 A, Q06 A, Q10 C, Q11 A) — Hawking celebrado, fragilidade no combate à violência, consequência → causa, brasileiros e cabo-verdianos. Analista 2025: 6 (Q01 E, Q02 C, Q03 C, Q06 B, Q07 B, Q08 D) — regresso de Bacamarte, escolha de D. Evarista, informações das passagens, Ainda Estou Aqui, fala de Fernanda Torres, modalização. Oficial 2024: 12 (Q01 D objetivo do texto, Q02 B consequência → causa, Q03 C sinônimos, Q06 B substituição por 'devido à', Q07 E crítica, Q08 C narrador indica, Q09 D sentidos das expressões, Q10 D reescrita, Q13 B ideia geral, Q14 E figuras de linguagem, Q17 A ideia geral, Q18 C denotação/conotação) — objetivo do texto, consequência → causa, sinônimos, substituição por 'devido à', crítica, narrador indica, sentidos das expressões, reescrita, figuras de linguagem, denotação/conotação. Assistente 2024: 6 (Q01 B, Q02 A, Q05 E, Q09 E, Q10 B, Q11 C) — onda de calor, interpretações das passagens, substituição, Q09, Q10, Q11. Psicólogo 2024: 6 (Q01 B, Q02 E, Q04 D, Q09 D, Q10 C, Q11 C) — caatinga, conclusões das passagens, referentes, 'Assalto', sentido figurado, Q11. (Total listado: 81 pares — ver Reconciliação; a diferença está em 2023/08/09/reaplicação.)",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, itens 9, 10 e 11",
    artigo: "Sintaxe (concordância, regência e colocação)",
    resumo: "Concordância, regência e colocação cobradas juntas, quase sempre dentro de reescrita: julgar a frase certa pela norma-padrão.",
    provas: 10,
    questoes: 50,
    exemplo: "2018: 7 (Q05 C reescrita, Q07 A concordância, Q08 D colocação, Q14 C conectivos — conformidade e comparação, Q15 A reescrita, Q17 E reescrita, Q24 E concordância verbal). 2021: 5 (Q03 D concordância, Q09 E reescrita, Q15 E colocação, Q21 A conectivos — explicação, finalidade e causa, Q24 E colocação). 2023: 6 (Q05 A conectivos — conclusão e causa, Q13 D adição, Q14 C concordância, Q17 A reescrita — finalidade, Q22 A colocação, Q23 B regência). 2024-09-08: 6 (Q08 C reescrita/coesão, Q10 C concordância, Q15 C regência, Q16 A colocação, Q22 D coesão, Q23 A concordância nominal). Reaplicação 2024: 8 (Q02 B oposição, Q06 C colocação, Q08 B colocação desabonada, Q09 B regência, Q17 C coesão, Q18 D concordância, Q23 D reescrita, Q24 B regência nominal). 2025: 3 (Q04 C concordância + regência + colocação, Q14 E concordância, Q16 B lacunas). Analista 2025: 2 (Q04 E regência + colocação, Q09 B concordância). Oficial 2024: 5 (Q05 A concordância, Q06 B substituição, Q11 A colocação, Q16 D regência nominal, Q20 B colocação). Assistente 2024: 4 (Q05 E substituição, Q06 C colocação, Q07 A voz passiva, Q12 E crase/regência). Psicólogo 2024: 3 (Q05 C colocação, Q06 E voz passiva, Q08 A sintaxe). (Total listado: 49 únicas — falta 1 para os 50; candidatas: 2023 Q24, 08/09 Q21, reap Q19.)",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, itens 5, 6 e 7",
    artigo: "Significação Contextual de Palavras e Expressões",
    resumo: "Sentido da palavra no contexto: o sinônimo, o antônimo ou o sentido figurado certo — a pegadinha troca por outro parecido.",
    provas: 9,
    questoes: 29,
    exemplo: "2018: 3 (Q16 B substituição — 'somente; bem além; limitada', Q18 D sentido figurado, Q21 B antônimos — 'liberto e expandidos'). 2021: 2 (Q10 B sinônimos, Q14 B sentido figurado). 2023: 2 (Q06 D sinônimos, Q21 E sentido figurado). 2024-09-08: 4 (Q01 B antônimo — 'prolixo', Q07 E sentido figurado — 'laços históricos', Q09 B significados, Q20 E significados). Reaplicação 2024: 4 (Q04 A significados, Q05 D sentido figurado, Q15 E significados, Q22 E antônimo — 'hodierno'). 2025: 4 (Q03 A sinônimos, Q08 C antônimo — 'compassiva', Q12 A sentido figurado — 'um cometa', Q13 D sinônimos). Analista 2025: 1 (Q05 A antonímia — 'robustos' × 'mofinos'). Oficial 2024: 6 (Q03 C sinônimos, Q06 B substituição por 'devido à', Q09 D sentidos, Q10 D reescrita, Q14 E figuras de linguagem, Q18 C denotação/conotação). Psicólogo 2024: 1 (Q10 C sentido figurado). (Total listado: 27 — faltam 2; candidatas: reap Q19, 08/09 Q14.)",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, item 8",
    artigo: "Morfologia (classes de palavras)",
    resumo: "Classes de palavras — pronome, advérbio, numeral, substantivo: o sentido que a palavra imprime na frase.",
    provas: 9,
    questoes: 26,
    exemplo: "2018: 4 (Q04 C pronomes, Q16 B advérbios, Q21 B adjetivos, Q22 D numeral — 'quingentésima'). 2021: 3 (Q10 B, Q12 C pronome + referente, Q22 C substantivos). 2023: 6 (Q02 D advérbio — 'aqui', Q08 C classes de palavras, Q09 B advérbios, Q11 A artigo definido, Q16 A pronome relativo — 'onde', Q24 D verbo — futuro do pretérito, conjectura). 2024-09-08: 3 (Q14 B preposição + conjunção, Q17 A possessivo + advérbio, Q21 B verbos). Reaplicação 2024: 3 (Q07 C preposições, Q10 D verbos — pretérito imperfeito, Q19 A preposições + sinônimo). 2025: 2 (Q07 B palavras de assombro, Q09 E preposições/conjunções). Oficial 2024: 4 (Q12 C advérbios, Q15 B preposições, Q19 E verbos, Q20 B pronomes oblíquos). Assistente 2024: 2 (Q06 C pronomes, Q11 C). Psicólogo 2024: 2 (Q05 C pronomes, Q07 B lacunas — flexão verbal). (Total listado: 29 pares — 3 acima do total; ver Reconciliação.)",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, item 12",
    artigo: "Crase",
    resumo: "Sempre dentro de um texto: julgar se a crase está certa, se ela se mantém ao trocar o verbo, ou onde ela caberia — é regência disfarçada.",
    provas: 15,
    questoes: 17,
    exemplo: "Direta: 2021 Q04 (A — substituição, 'pessoa que o esconde'), 2023 Q10 (B — 'à procura de emprego... ônus à Nação'), Analista 2025 Q10 (E — 'rendeu-se à atuação impecável...'), 08/09 Q24 (C — 'luso-japonesa… à … sino-brasileiro', 'similar à'); + 3 diretas não identificadas. Regência mascarada: reaplicação Q24 (B — 'cioso da atuação'), Assistente 2024 Q12 (E), Psicólogo 2024 Q12 (E). Outro assunto: 2023 Q23 (B — 'às princesas'). Lacunas a/à: 2018 Q19 (A), 2021 Q06 (C) e Q23 (D), 08/09 Q18 (D), reaplicação Q20 (A), 2025 Q02 (B — 'à qual … a milhões de pessoas … às'). Total: direta 7 (4 identificadas + 3 não identificadas), regência 3, outro assunto 1, lacunas 6.",
    separacaoCraseRegencia: { craseDireta: 7, regenciaMascarada: 3, outroAssuntoMascarada: 1, lacunas: 6 },
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, itens 1 e 2",
    artigo: "Noções Gerais de Compreensão e Interpretação de Texto",
    resumo: "Ideia geral do texto: o que o texto afirma como um todo, sem se prender a um detalhe.",
    provas: 6,
    questoes: 12,
    exemplo: "2023: 3 (Q03 E conceito de cidadania, Q07 E editorial enfatiza, Q18 D contos de fadas); 2024-09-08: 3 (Q02 B título, Q03 D editorial defende, Q06 D ideia ratificada); reaplicação 2024: 1 (Q13 C opinião do autor); Oficial 2024: 5 (Q01 D objetivo do texto, Q07 E crítica, Q08 C narrador indica, Q13 B ideia geral, Q17 A ideia geral). (As 7 dos PDFs são identificação por critério — ideia geral do texto como um todo.)",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, item 13",
    artigo: "Pontuação",
    resumo: "Pontuação da norma-padrão — quase nunca perguntada sozinha: vem mascarada dentro de reescrita ou de título.",
    provas: 8,
    questoes: 9,
    exemplo: "1 por prova nos 5 PDFs, sempre mascarada; explícita só em 2021 Q16 ('atende à norma-padrão de pontuação'). Escrevente 2025: +2 (Q05, Q15) = 7 em 6 provas. Oficial 2024 Q04 (vírgula) e Psicólogo 2024 Q03 (pontuação) = 9 em 8 provas. Assistente 2024 Q04 ('Ortografia/Pontuação') não entra — enunciado não verificado no mapeamento e Ortografia não é item do edital de 2027.",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, item 9",
    artigo: "Concordância verbal e nominal",
    resumo: "Verbo concorda com o sujeito e nome concorda com o termo a que se refere — a pegadinha muda o sujeito de lugar.",
    provas: 6,
    questoes: 12,
    exemplo: "2018: 2 (Q07 A, Q24 E); 2021: 1 (Q03 D); 2023: 1 (Q14 C); 2024-09-08: 2 (Q10 C, Q23 A); reaplicação 2024: 1 (Q18 D); 2025: 1 (Q14 E); Analista 2025: 1 (Q09 B); Oficial 2024: 1 (Q05 A); Assistente 2024: 1 (Q07 A — voz passiva); Psicólogo 2024: 1 (Q06 E — voz passiva). (2021 Q18, lacuna de concordância, consta em Interpretação no exemplo — ver nota.)",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, item 11",
    artigo: "Colocação pronominal",
    resumo: "Próclise, ênclise e mesóclise: onde o pronome vai na frase, pela norma-padrão.",
    provas: 5,
    questoes: 7,
    exemplo: "Faz parte das 50 de Sintaxe; contada à parte aqui para a leitura. 2018 Q08; 2021 Q15 e Q24. Escrevente 2025: +1 (Q04); Analista 2025: +1 (Q04, colocação — 'agradecia-o', 'lastimá-lo') = 5 questões em 4 provas. Oficial 2024 Q11, gab. A e Q20, gab. B = 7 questões em 5 provas.",
  },
  {
    materia: "Língua Portuguesa",
    bloco: "BLOCO I",
    lei: "Edital 2027, Anexo VIII — Bloco I, item 10",
    artigo: "Regência verbal e nominal",
    resumo: "O verbo (ou o nome) pede preposição ou não — e é aqui que a crase se mascara: 'à' contra 'a'.",
    provas: 7,
    questoes: 7,
    exemplo: "Faz parte das 50 de Sintaxe; contada à parte aqui para a leitura. 2018 Q15; 2021 Q06 (secundário, junto com a lacuna de crase). Escrevente 2025: +1 (Q04); Analista 2025: +1 (Q04, regência — 'preterir os interesses') = 4 questões em 4 provas. Oficial 2024 Q16, gab. D + Assistente 2024 Q12 + Psicólogo 2024 Q12 (as duas de crase/regência) = 7 questões em 7 provas.",
  },

  /* ------------------------------------------------ BLOCO II — Direito Penal */
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)",
    artigosExatos: ["293", "294", "295", "296", "297", "298", "299", "304", "305"],
    resumo: "Falsidade de documento e de moeda: falsificar, usar documento falso ou afirmar falsidade ideológica é crime.",
    provas: 8,
    questoes: 12,
    exemplo: "2018 Q25, gab. D (V2) — art. 305, supressão de documento (exige documento verdadeiro); 2021 Q25, gab. B (V2) — art. 299, falsidade ideológica (indicar outra pessoa como condutora); Q26, gab. C (V2) — art. 294, petrechos de falsificação (tipo misto alternativo); Q27, gab. D (V2) — art. 304, uso de documento falso (apresentar atestado médico falso); 2023-05-28 Q25, gab. A (V3) — arts. 297, 298 e 299, falsidade material (autenticidade) × ideológica (conteúdo); 2024-09-08 Q25, gab. B (V1) — art. 294, petrechos (crime de ação múltipla) e Q26, gab. D (V1) — art. 297, falsificação de documento público (diploma falso). Escrevente 2025 Q17, gabarito D (art. 293, IV — falsificar cautela de penhor). Reaplicação 2024-11-24 Q25, gab. E (V4) — art. 296, §1º, II, utilizar selo ou sinal verdadeiro (Q3252493) e Q26, gab. A (V4) — art. 297, falsificação de documento público (alterar nº do chassi no CRLV). Escrevente 2017 Q25 (art. 295 — ampliação 27/12/2026); Oficial 2023 Q27 (art. 296, § 2º — ampliação 27/12/2026).",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a Administração Pública — Funcionário contra a Administração (arts. 312 a 317)",
    artigosExatos: ["312", "313-A", "315", "316", "317"],
    resumo: "Crimes de funcionário contra a Administração: peculato, concussão e corrupção passiva. A faixa NÃO se desmembra em artigos (decisão do usuário, 26/11/2026).",
    provas: 7,
    questoes: 7,
    exemplo: "2018 Q27, gab. A (V2) — art. 315, emprego irregular de verbas (Caio emprega verba da educação na saúde; gabarito oficial TJSP1704 V2 localizado); 2023-05-28 Q26, gab. B (V3) — art. 317, corrupção passiva é crime formal; 2024-09-08 Q29, gab. A (V1) — art. 312, §§2º e 3º, peculato culposo (reparação do dano antes da sentença irrecorrível extingue a punibilidade); reaplicação 2024-11-24 Q28, gab. D (V4) — art. 316, caput e §2º, concussão formal e excesso de exação qualificado material; Escrevente 2025 Q19, gabarito C (art. 313-A — inserção de dados falsos; basta o fim de obter vantagem indevida). Escrevente 2017 Q26 (art. 312, § 2º — ampliação 27/12/2026); Oficial 2023 Q28 (art. 312, caput — ampliação 27/12/2026). Fora do escopo, não contada: Escrevente 2015 Q27 (peculato, §3º) — sem fonte verificada; se incluída, o item iria a 6q/6p.",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a Administração Pública — Contra a Administração da Justiça (arts. 339 a 347)",
    artigosExatos: ["339", "342", "344", "345", "347"],
    resumo: "Crimes contra a Administração da Justiça: denunciação caluniosa, falso testemunho, fraude processual e os demais do capítulo.",
    provas: 8,
    questoes: 9,
    exemplo: "2018 Q29, gab. B (V2) — art. 339, denunciação caluniosa (dar causa a inquérito civil); 2021 Q30 — ANULADA (gabarito oficial final N; a alternativa C também era correta, art. 345, parágrafo único); 2023-05-28 Q27, gab. E (V3) — art. 345, parágrafo único, exercício arbitrário das próprias razões (ação penal privada, exceto com violência); 2024-09-08 Q30, gab. A (V1) — art. 339, denunciação caluniosa (procedimento administrativo, infração disciplinar); reaplicação Q30, gab. B (V4) — art. 347, fraude processual (fim de induzir a erro o juiz ou o perito). Ampliação 27/12/2026: +3 questões — art. 339 duas vezes (prova e questão não constam no documento de recontagem) e Escrevente 2017 Q30 (art. 342, § 2º — ampliação 27/12/2026); segue a ressalva de 1 questão antiga não localizada nas fontes. Analista 2025 Q67, gabarito C (art. 344 — coação no curso do processo, pena aumentada; conta também no item art. 344).",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a fé pública — Fraude em certames de interesse público (art. 311-A)",
    artigosExatos: ["311-A"],
    resumo: "Fraude em concurso: copiar ou divulgar prova sigilosa — não precisa haver dano patrimonial; se o autor é funcionário, a pena dobra.",
    provas: 5,
    questoes: 5,
    exemplo: "2018 Q26, gab. C (V2) — art. 311-A, §2º, figura qualificada (dano à administração pública); 2021 Q29, gab. E (V2) — art. 311-A, caput, divulgar conteúdo sigiloso de concurso (sem vantagem, para comprometer o certame); 2023-05-28 Q28, gab. C (V3) — art. 311-A, caput, não exige dano patrimonial, exige o fim de beneficiar ou comprometer o certame; 2024-09-08 Q28, gab. C (V1) — art. 311-A, caput, I a IV, conteúdo sigiloso (concurso, avaliação/exame públicos, seletivo para ensino superior, exame previsto em lei); reaplicação 2024-11-24 Q27, gab. C (V4) — art. 311-A, caput, divulgar e utilizar conteúdo sigiloso de exame público (Q3252495). A 2018 Q26 conta também no item arts. 307 e 308 (sobreposição — o comando cita os arts. 307, 308 e 311-A).",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a fé pública — Falsa identidade e uso de documento alheio (arts. 307 e 308)",
    artigosExatos: ["307", "308"],
    resumo: "Falsa identidade (art. 307) e usar documento de identificação alheio como próprio (art. 308).",
    provas: 5,
    questoes: 5,
    exemplo: "2018 Q26, gab. C (V2) — art. 311-A, §2º (comando cita os arts. 307, 308 e 311-A — conta também no item art. 311-A); 2021 Q28, gab. A (V2) — art. 308, usar CNH alheia (Caio usa, Tício cede); 2024-09-08 Q27, gab. E (V1) — art. 308, ceder carteira da OAB e usar documento alheio (Mévia cede a Tícia). Escrevente 2025 Q18, gabarito A (art. 307 — falsa identidade só punível se não constitui elemento de crime mais grave). Oficial 2024 Q29, gab. C (V1) — art. 308, usar documento alheio (Remo) e ceder (Capitolina), Q3253557.",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a Administração Pública — Particular contra a Administração: exploração de prestígio (art. 357)",
    artigosExatos: ["357"],
    resumo: "Explorar prestígio: pedir ou receber vantagem a pretexto de influir em funcionário público.",
    provas: 1,
    questoes: 1,
    exemplo: "2018 Q30, gab. D (V2) — art. 357, caput, exploração de prestígio é crime comum (influir em juiz, jurado, MP, funcionário de justiça, perito, tradutor, intérprete ou testemunha — 'influir em ato de qualquer funcionário público' é o tráfico de influência, art. 332). Não contam: 2021 Q30 alt. A e reaplicação Q30 alt. C (art. 357 só como distrator).",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a Administração Pública — Particular contra a Administração (arts. 328 a 333 e 335 a 337)",
    artigosExatos: ["336", "337"],
    resumo: "Crimes de particular contra a Administração: usurpação de função, resistência, desobediência, desacato, tráfico de influência e os demais.",
    provas: 3,
    questoes: 3,
    exemplo: "2018 Q28, gab. E (V2) — sem artigo único: 'não há previsão de modalidade culposa' na faixa 328–337; 2023-05-28 Q29, gab. D (V3) — art. 337, subtração ou inutilização de livro ou documento (ainda que confiado a particular em serviço público); reaplicação Q29, gab. B (V4) — art. 336, inutilização de edital ou de sinal (lacre do perito para cerrar objeto). Não conta: 2023 Q30 (art. 359, fora do Top 7).",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a Administração Pública — Funcionário contra a Administração: condescendência criminosa (art. 320)",
    artigosExatos: ["320"],
    resumo: "Condescendência criminosa: deixar de punir subordinado por indulgência — o elemento é a indulgência.",
    provas: 1,
    questoes: 1,
    exemplo: "Escrevente 2025 Q20, gabarito E (elemento 'por indulgência'). Não conta: 2024-09-08 Q30 alt. E (art. 320 só como distrator).",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a Administração Pública — Funcionário contra a Administração: prevaricação (art. 319)",
    artigosExatos: ["319"],
    resumo: "Prevaricação: retardar ou deixar de praticar ato de ofício, ou praticá-lo contra a lei, para satisfazer interesse ou sentimento pessoal.",
    provas: 1,
    questoes: 1,
    exemplo: "Analista 2025 Q66, gabarito D (funcionário posterga alvará de soltura por 5 dias contra inimigo). Ressalva (05/12/2026): 0 questões no escopo restrito Escrevente + Oficial — a única questão verificada é da Analista 2025 (coluna completa do cabeçalho).",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Crimes contra a Administração Pública — Contra a Administração da Justiça: coação no curso do processo (art. 344)",
    artigosExatos: ["344"],
    resumo: "Coação no curso do processo: usar violência ou grave ameaça para favorecer interesse próprio ou alheio em processo — a pena é aumentada em alguns casos.",
    provas: 1,
    questoes: 1,
    exemplo: "Analista 2025 Q67, gabarito C (pena aumentada; processo por crime contra a dignidade sexual; conta também na faixa arts. 339 a 347). Ressalva (05/12/2026): 0 questões no escopo restrito Escrevente + Oficial — a única questão verificada é da Analista 2025 (coluna completa do cabeçalho).",
  },

  /* ------------------------------------------------ BLOCO II — Direito Processual Penal */
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Sujeitos do processo — Impedimento e suspeição do juiz (arts. 251 a 258)",
    artigosExatos: ["252", "253", "254", "255"],
    resumo: "Juiz impedido ou suspeito não pode julgar: as hipóteses são taxativas e a suspeição precisa ser arguida.",
    provas: 7,
    questoes: 7,
    exemplo: "2018 Q31, gabarito C na Versão 2 (art. 255 — ainda que dissolvido o casamento sem descendentes, não funcionará como juiz o sogro, padrasto, cunhado, genro ou enteado de quem for parte no processo); 2021 Q31, gabarito C na Versão 2 (art. 255 — mesmo dissolvido o casamento sem filhos em comum, o juiz não pode figurar em processo em que são partes os pais e irmãos do ex-cônjuge); 2023-05-28 Q31, gabarito E na Versão 3 (art. 253 — juízos coletivos: não servirão no mesmo processo juízes parentes entre si, consanguíneos ou afins, até o 3º grau); 2024-09-08 Q31, gabarito D na Versão 1 (art. 252, I — juiz impedido nos processos em que o sogro funcionou como perito judicial); reaplicação Q31, gabarito E na Versão 4 (art. 252, III — desembargador não pode julgar recurso de decisão em processo em que ele, como juiz de 1º grau, se pronunciou de fato ou de direito). Escrevente 2025 Q21, gabarito A (art. 254, IV — juiz suspeito, aconselhou qualquer das partes). Escrevente 2017 Q31 (art. 253 — ampliação 27/12/2026). Zero no Oficial 2024 — a Q36 do Oficial é impedimento de jurado, não de juiz.",
  },
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Sujeitos do processo — Suspeição estendida aos serventuários (art. 274)",
    artigosExatos: ["254", "274"],
    resumo: "A suspeição do juiz se estende aos serventuários: o escrivão suspeito também não pode atuar no processo.",
    provas: 1,
    questoes: 1,
    exemplo: "Reaplicação 2024-11-24 Q33, gabarito D na Versão 4 (arts. 254, I e 274 — amigo íntimo = suspeição; suspeição do juiz estende-se aos serventuários e funcionários da justiça, Q3252501). Saiu da lista de nunca cobrados.",
  },
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Lei nº 9.099/1995 (JECrim)",
    artigo: "Juizados Especiais Criminais — Transação penal, suspensão condicional do processo e composição dos danos (Lei 9.099/1995, arts. 60 a 83, 88 e 89)",
    artigosExatos: ["60", "61", "62", "66", "74", "82", "89"],
    resumo: "Juizado Especial Criminal: o que caiu foi conexão/continência (art. 60), citação não localizada (art. 66), composição dos danos (art. 74), apelação (art. 82), suspensão condicional do processo (art. 89) e os arts. 61 e 62, caput.",
    provas: 8,
    questoes: 8,
    exemplo: "2018 Q37, gabarito A na Versão 2 (art. 60, parágrafo único — reunião de processos por conexão/continência perante juízo comum ou júri: observam-se transação penal e composição dos danos civis); 2021 Q37, gabarito B na Versão 2 (art. 60, parágrafo único — idem); 2023-05-28 Q34, gabarito B na Versão 3 (art. 66, parágrafo único — réu não localizado para citação pessoal → remessa ao Juízo Comum, rito sumário); 2024-09-08 Q37, gabarito B na Versão 1 (art. 74, caput e parágrafo único — composição homologada → renúncia ao direito de representação; título executivo no juízo civil); reaplicação Q37, gabarito E na Versão 4 (art. 89, § 2º — na suspensão condicional do processo, o juiz pode fixar outras condições, adequadas ao fato e à situação pessoal do acusado). Escrevente 2025 Q25, gabarito D (art. 82, § 2º — recurso de apelação, resposta escrita em 10 dias). Ampliação 27/12/2026 (Escrevente 2017 e Oficial 2023): +2 questões, arts. 61 e 62, caput — números das questões não constam no documento de recontagem. Oficial 2024 Q38 não verificável (só o rótulo, sem o texto) — fora da contagem.",
  },
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Atos de comunicação — Citação e intimação do acusado (arts. 351 a 372)",
    artigosExatos: ["351", "353", "358", "362", "367", "368"],
    resumo: "Citação e intimação do acusado: como e onde ele é chamado ao processo.",
    provas: 8,
    questoes: 8,
    exemplo: "2018 Q33, gabarito D na Versão 2 (art. 362, parágrafo único — completada a citação por hora certa, não comparecendo o réu, nomeia-se defensor dativo); 2021 Q32, gabarito A na Versão 2 (art. 368 — réu no estrangeiro, em lugar sabido → carta rogatória, suspendendo-se a prescrição até o cumprimento); 2023-05-28 Q33, gabarito D na Versão 3 (art. 367 — processo segue sem o acusado citado/intimado pessoalmente que não comparece sem motivo justificado ou muda de endereço sem comunicar); 2024-09-08 Q32, gabarito C na Versão 1 (arts. 351 e 358 — citação por mandado é a regra; militar citado por intermédio do chefe do respectivo serviço); reaplicação Q34, gabarito C na Versão 4 (art. 362, parágrafo único — hora certa não suspende o processo; não comparecendo o acusado, defensor dativo e prosseguimento). Escrevente 2025 Q23, gabarito B (art. 358 — militar citado por intermédio do chefe do respectivo serviço). Escrevente 2017 Q33 (art. 353 — ampliação 27/12/2026); Oficial 2023 Q36 (art. 362, parágrafo único — reforço; ampliação 27/12/2026). Oficial 2024 Q34 não conta — intimação de testemunha (arts. 218 e 219), fora da faixa.",
  },
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Procedimento comum e Tribunal do Júri — Procedimento ordinário e sumário, júri e pronúncia (arts. 394 a 497)",
    artigosExatos: ["394", "395", "396", "397", "403", "406", "414", "421", "447", "448", "452", "367"],
    resumo: "Procedimento comum e do júri: rejeição da denúncia (art. 395) não é absolvição sumária (art. 397) — a banca cobra o par.",
    provas: 9,
    questoes: 15,
    exemplo: "2018 Q34, gabarito D na Versão 2 (art. 395 — rejeição da denúncia/queixa: inépcia, falta de pressuposto processual ou condição para a ação penal, falta de justa causa); Q35, gabarito B na Versão 2 (arts. 447 e 448, § 2º — Conselho de Sentença: 7 jurados sorteados dentre os alistados; impedimento, suspeição e incompatibilidades dos juízes togados aplicam-se aos jurados). 2021 Q33, gabarito C na Versão 2 (arts. 395, I e 397, IV — rejeição por inépcia; absolvição sumária por prescrição); Q35, gabarito E na Versão 2 (art. 403, § 3º — ordinário: memoriais em 5 dias por complexidade/nº de acusados; sumário: alegações finais orais); Q36, gabarito A na Versão 2 (art. 395 c/c art. 394, § 4º — juiz singular pode rejeitar a denúncia no júri). 2023-05-28 Q35, gabarito C na Versão 3 (art. 414, parágrafo único — impronúncia: nova denúncia com prova nova enquanto não extinta a punibilidade). 2024-09-08 Q33, gabarito E na Versão 1 (art. 397 — absolvição sumária após a resposta à acusação vale no ordinário e no sumário); Q34, gabarito B na Versão 1 (art. 452 — mesmo Conselho de Sentença pode conhecer de mais de um processo no mesmo dia, se as partes aceitarem). Reaplicação 2024-11-24 Q35, gabarito B na Versão 4 (arts. 394, § 1º, II e 367 — pena máxima 3 anos → rito sumário; acusado intimado que não comparece → revelia); Q36, gabarito D na Versão 4 (art. 421, § 1º — pronúncia preclusa alterada por circunstância superveniente; juiz remete os autos ao MP). Escrevente 2025 Q24, gabarito B (art. 396 — recebimento da denúncia; resposta à acusação em 10 dias). Escrevente 2017 Q34 (art. 397, IV — reforço; ampliação 27/12/2026); Oficial 2023 Q37 (art. 406, § 1º — ampliação 27/12/2026). Oficial 2024 Q36 e Q37 — não identificados (só o rótulo no mapeamento).",
  },
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Recursos e ações de impugnação — Recursos, revisão criminal e habeas corpus (arts. 574 a 667)",
    artigosExatos: ["581", "600", "616", "621", "622", "630", "654"],
    resumo: "Recursos e revisão criminal: a revisão cabe a qualquer tempo e nunca pode agravar a pena.",
    provas: 5,
    questoes: 7,
    exemplo: "2018 Q36, gabarito D na Versão 2 (art. 600, caput — apelação em contravenção: prazo de 3 dias para arrazoar); 2021 Q34, gabarito D na Versão 2 (art. 621, III — revisão criminal: novas provas de inocência ou circunstância que determine/autorize diminuição especial da pena); 2023-05-28 Q37, gabarito E na Versão 3 (art. 630, caput — revisão procedente: tribunal, se o interessado requerer, pode reconhecer direito a justa indenização); 2024-09-08 Q35, gabarito C na Versão 1 (art. 581, VIII — RESE da decisão que decretar a prescrição ou julgar extinta a punibilidade) e Q36, gabarito D na Versão 1 (art. 654, caput — HC pode ser impetrado por qualquer pessoa, em seu favor ou de outrem, bem como pelo MP). Escrevente 2017 Q35 (art. 616 — ampliação 27/12/2026) e Q36 (art. 622 — ampliação 27/12/2026). Sem o habeas corpus, 6 questões em 5 provas. Zero na reaplicação, em 2025 e no Oficial 2024.",
  },
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Sujeitos do processo — Acusado e defensor (arts. 261 a 267)",
    artigosExatos: ["261", "263", "265", "266"],
    resumo: "Defensor é obrigatório: acusado sem defensor tem um nomeado, e a falta de defesa gera nulidade.",
    provas: 5,
    questoes: 5,
    exemplo: "2018 Q32, gabarito E na Versão 2 (art. 263 — acusado pode, a todo tempo, nomear outro defensor de sua confiança); 2023-05-28 Q32, gabarito A na Versão 3 (art. 263 — substituição por defensor particular permitida; autodefesa se habilitado); reaplicação Q32, gabarito A na Versão 4 (art. 265, § 3º — abandono pelo defensor; acusado não localizado → nomeado defensor público ou advogado dativo). Escrevente 2025 Q22, gabarito E (art. 266 — constituição de defensor independe de mandato se indicado no interrogatório). Escrevente 2017 Q32 (art. 261 — ampliação 27/12/2026). Zero em 2021, 2024-09-08 e no Oficial 2024.",
  },

  /* ------------------------------------------------ BLOCO II — Direito Processual Civil */
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Código de Processo Civil (Lei 13.105/2015)",
    artigo: "Tutela provisória — Tutela de urgência e da evidência (arts. 294 a 311)",
    artigosExatos: ["300", "304", "308", "311"],
    resumo: "Tutela provisória (urgência e evidência): a caução para garantir o ressarcimento tem de ser real ou fidejussória idônea.",
    provas: 6,
    questoes: 6,
    exemplo: "2018 Q40, gabarito C (art. 304, § 1º — tutela antecipada estabilizada; processo extinto); 2021 Q40, gabarito A na Versão 2 (art. 308, § 2º — tutela cautelar antecedente; causa de pedir aditada no pedido principal); 2023-05-28 Q40, gabarito B (art. 300, § 1º — tutela de urgência; caução real ou fidejussória idônea); 2024-09-08 Q40, gabarito E na Versão 1 (art. 304, § 3º — tutela estabilizada conserva os efeitos). Reaplicação 2024-11-24 Q40, gabarito D na Versão 4 (art. 311, IV — tutela da evidência; prova documental sem contraprova, Q3252508). Escrevente 2017 Q41 (art. 311, II — inciso novo provado, ao lado do IV; ampliação 27/12/2026). Zero na Escrevente 2025 e no Oficial 2024.",
  },
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Código de Processo Civil (Lei 13.105/2015)",
    artigo: "Procedimento comum — Petição, julgamento e cumprimento de sentença (arts. 318 a 538)",
    artigosExatos: ["325", "332", "334", "356", "453", "528", "529"],
    resumo: "Procedimento comum: petição, citação, pedido e julgamento — a banca cobra o artigo exato.",
    provas: 7,
    questoes: 8,
    exemplo: "2018 Q44, gabarito E (art. 332, IV — improcedência liminar; súmula de TJ sobre direito local); 2021 Q41, gabarito D na Versão 2 (art. 325, parágrafo único — pedido alternativo); 2023-05-28 Q44, gabarito E na Versão 3 (Lei 12.153/2009, art. 13, § 6º — saque pessoal da obrigação de pequeno valor, independentemente de alvará; tema: cumprimento de sentença contra a Fazenda Pública, CPC arts. 534–535); 2024-09-08 Q41, gabarito B na Versão 1 (art. 334, § 10 — audiência de conciliação/mediação; representante com procuração específica). Escrevente 2025 Q27, gabarito A (arts. 528–529 — cumprimento de sentença de alimentos; parcela + mensal ≤ 50% da renda líquida, art. 529, §3º). Reaplicação 2024-11-24 Q41, gabarito B na Versão 4 (art. 356, § 5º — julgamento antecipado parcial do mérito; agravo de instrumento, Q3252509). Oficial 2024 Q44, gabarito D na Versão 1 (art. 453, § 1º — prova testemunhal por videoconferência) e Q45, gabarito C na Versão 1, não identificada (cumprimento contra a Fazenda, DESATUALIZADA no mapeamento). A 2018 Q41 (art. 215, I, férias forenses) é do item Atos processuais, não deste.",
  },
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Código de Processo Civil (Lei 13.105/2015)",
    artigo: "Recursos — Apelação, agravo interno e embargos de declaração (arts. 994 a 1026)",
    artigosExatos: ["997", "998", "1001", "1004", "1012", "1021", "1026"],
    resumo: "Recursos: embargos de declaração cabem contra omissão, obscuridade, contradição ou erro material.",
    provas: 8,
    questoes: 8,
    exemplo: "2018 Q42, gabarito D (art. 998, parágrafo único — desistência do recurso não impede análise de repercussão geral); 2021 Q42, gabarito E na Versão 2 (art. 1.026, § 2º — embargos protelatórios; multa até 2%); 2023-05-28 Q42, gabarito C (art. 997, § 2º, III — recurso adesivo não conhecido se houver desistência do principal); 2024-09-08 Q42, gabarito E na Versão 1 (art. 1.012, § 1º, V, e § 2º — apelação sem efeito suspensivo; sentença que confirma tutela provisória; cumprimento provisório). Escrevente 2025 Q28, gabarito D (art. 1.004 — morte do advogado no prazo de apelação; prazo restituído). Reaplicação 2024-11-24 Q42, gabarito A na Versão 4 (art. 1.021, § 5º — agravo interno; outro recurso condicionado ao depósito da multa, Q3252510). Escrevente 2017 Q43 (art. 1.021 — reforço; ampliação 27/12/2026); Oficial 2023 Q45 (art. 1.001 — ampliação 27/12/2026). Zero no Oficial 2024.",
  },
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Código de Processo Civil (Lei 13.105/2015)",
    artigo: "Sujeitos do processo — Impedimento e suspeição (arts. 144 a 155)",
    artigosExatos: ["144", "145", "148", "152", "154", "155"],
    resumo: "Impedimento e suspeição no processo civil — valem também para o escrivão e o chefe de secretaria (art. 152).",
    provas: 5,
    questoes: 5,
    exemplo: "2018 Q38, gabarito E (art. 152, III — escrivão/chefe de secretaria comparece às audiências); 2021 Q38, gabarito C na Versão 2 (art. 148, II, c/c art. 145, I — chefe de secretaria amigo íntimo é suspeito; assistente técnico não é sujeito imparcial); 2023-05-28 Q38, gabarito C (art. 144, III, c/c art. 148, II — primo é 4º grau; impedimento só até o 3º grau); 2024-09-08 Q38, gabarito C na Versão 1 (art. 155, caput e II — chefe de secretaria responsável civil e regressivamente por intimação errada). Oficial 2023 Q40 (art. 154, IV — ampliação 27/12/2026). Zero na reaplicação, na Escrevente 2025 e no Oficial 2024.",
  },
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Código de Processo Civil (Lei 13.105/2015)",
    artigo: "Atos processuais — Citação, intimação e prazos (arts. 188 a 275)",
    artigosExatos: ["212", "215", "219", "231", "235", "244", "255", "272"],
    resumo: "Atos processuais: a citação pode ser feita em qualquer lugar em que se encontre o réu.",
    provas: 8,
    questoes: 9,
    exemplo: "2018 Q41, gabarito B (art. 215, I — procedimentos de jurisdição voluntária nas férias forenses); 2021 Q39, gabarito C na Versão 2 (art. 244, IV — citação de doente grave); 2023-05-28 Q39, gabarito B (art. 231, IX — citação eletrônica; 5º dia útil após confirmação); 2024-09-08 Q39, gabarito A na Versão 1 (art. 272, § 2º — publicação com nomes das partes e advogados). Escrevente 2025 Q26, gabarito C (art. 212, §2º — penhora fora do horário, válida sem autorização judicial). Reaplicação 2024-11-24 Q39, gabarito C na Versão 4 (art. 235, § 3º — juiz inerte; autos ao substituto legal em 10 dias). Escrevente 2017 Q39 (art. 219 — ampliação 27/12/2026); Oficial 2023 Q43 (art. 255 — ampliação 27/12/2026) e Q42 (art. 272, § 1º — ampliação 27/12/2026). Oficial 2024 Q72 não conta — dispositivo é a Res. CNJ 354/2020, não o CPC.",
  },
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Lei nº 9.099/1995 (JEC)",
    artigo: "Juizados Especiais Cíveis — Procedimento (Lei 9.099/1995, arts. 3º a 19)",
    artigosExatos: ["3", "8", "9", "12", "13", "16", "19"],
    resumo: "Juizado Especial Cível: causas de menor complexidade; despejo só para uso próprio é a hipótese admitida.",
    provas: 9,
    questoes: 9,
    exemplo: "2018 Q39, gabarito C no caderno (oficial 2018 não localizado) (art. 8º, § 1º, III — pessoas jurídicas qualificadas como OSCIP podem propor ação); 2021 Q43, gabarito A na Versão 2 (art. 12, caput, c/c art. 13, § 2º — atos processuais em horário noturno; prática de atos em outras comarcas por qualquer meio idôneo); 2023-05-28 Q43, gabarito D (art. 3º, III — despejo para uso próprio); 2024-09-08 Q43, gabarito C na Versão 1 (art. 3º, IV — ações possessórias até 40 salários mínimos). Escrevente 2025 Q29, gabarito B (art. 16 — sessão de conciliação designada em 15 dias). Reaplicação 2024-11-24 Q43, gabarito C na Versão 4 (art. 9º, § 3º — mandato verbal ao advogado). Oficial 2024 Q46, gabarito A na Versão 1 (art. 19 — comunicação dos atos nos Juizados Especiais, Q3253574). Escrevente 2017 Q44 (art. 9º — ampliação 27/12/2026); Oficial 2023 Q46 (art. 9º — ampliação 27/12/2026).",
  },
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Lei nº 12.153/2009 (JEFP)",
    artigo: "Juizados Especiais da Fazenda Pública — Procedimento (Lei 12.153/2009)",
    artigosExatos: ["2", "3", "7", "8", "13", "18"],
    resumo: "Juizado Especial da Fazenda Pública: ações contra a Fazenda até 60 salários mínimos.",
    provas: 5,
    questoes: 5,
    exemplo: "2018 Q43, gabarito E (art. 3º — providências cautelares e antecipatórias de ofício); 2021 Q44, gabarito B na Versão 2 (art. 2º, § 1º, I — demarcação excluída da competência do JEFP); 2024-09-08 Q44, gabarito A na Versão 1 (art. 8º — representantes judiciais podem conciliar, transigir ou desistir). Escrevente 2025 Q30, gabarito C (art. 7º — sem prazo em dobro para a Fazenda; recurso em 10 dias úteis). Reaplicação 2024-11-24 Q44, gabarito D na Versão 4 (art. 18, § 1º — uniformização entre Turmas do mesmo Estado; reunião conjunta). Zero em 2023-05-28 e no Oficial 2024.",
  },
  {
    materia: "Direito Processual Civil",
    bloco: "BLOCO II",
    lei: "Código de Processo Civil (Lei 13.105/2015)",
    artigo: "Provas — Produção antecipada de provas (art. 382, §2º)",
    artigosExatos: ["382"],
    resumo: "Na produção antecipada de provas o juiz não decide sobre o fato — só colhe a prova.",
    provas: 1,
    questoes: 1,
    exemplo: "2023-05-28 Q41, gabarito D. Zero em todas as demais provas do escopo.",
  },

  /* ------------------------------------------------ BLOCO II — Direito Constitucional */
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Direitos e Garantias Fundamentais — Direitos e deveres individuais e coletivos (art. 5º)",
    artigosExatos: ["5"],
    resumo: "Direitos individuais e as ações constitucionais (MS, ação popular, HC, HD, MI) — a pegadinha troca uma palavra ou um prazo.",
    provas: 8,
    questoes: 20,
    exemplo: "2018 Q45, gabarito C (art. 5º, XLVI — individualização da pena; perda de bens); Q46, gabarito A (art. 5º, XLVII, 'a' — salvo guerra declarada, não haverá pena de morte); Q50, gabarito E (art. 5º, LXXVII — HC e HD gratuitos); Q51, gabarito B (art. 5º, LXXIII — ação popular: autor isento de custas, salvo má-fé). 2021 Q45, gabarito C (art. 5º, XLIII — crime doloso contra a vida é o único que admite fiança); Q46, gabarito E (art. 5º, XII — escuta telefônica só por ordem judicial para investigação criminal, não em processo civil). 2023-05-28 Q45, gabarito A (art. 5º, LXX, 'b' — associação há 2 anos pode propor MS coletivo; o mínimo é 1 ano); Q46, gabarito A (art. 5º, XXV — iminente perigo público; uso da propriedade com indenização ulterior se houver dano); Q47, gabarito B (art. 5º, XLVI — privação da liberdade e interdição de direitos são penas admitidas). 2024-09-08 Q45, gabarito D (art. 5º, LXXVI e LXXVII — registro civil gratuito aos pobres; HC e HD gratuitos). Reaplicação 2024-11-24 Q45, gabarito E (art. 5º, LXIV — preso tem direito à identificação dos responsáveis pela prisão); Q46, gabarito E (art. 5º, LXXIII — ação popular); Q47, gabarito A (art. 5º, LXX, 'a' e 'b' — MS coletivo). Escrevente 2025 Q31, gabarito E (art. 5º, XI — casa, asilo inviolável; flagrante à noite autoriza entrar) e Q32, gabarito A (art. 5º, LXXIII e LXXVII — ação popular e habeas data gratuitos). Escrevente 2017 Q45 (art. 5º, LXXI — inciso novo provado; ampliação 27/12/2026); Oficial 2023 Q48 (art. 5º, XXXI — inciso novo provado; ampliação 27/12/2026). Ressalva (05/12/2026): 3 das 20 questões não têm prova e número identificados nas fontes lidas (a 2024-09-08 Q46 é art. 7º, não art. 5º).",
  },
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Administração Pública e servidores (arts. 37 a 41)",
    artigosExatos: ["37", "38", "39", "40", "41"],
    resumo: "Servidores: improbidade (§4º do art. 37), responsabilidade civil (§6º), aposentadoria (art. 40) e estabilidade (art. 41).",
    provas: 8,
    questoes: 17,
    exemplo: "2018 Q48, gabarito D (art. 40, §2º, redação de 2018 — proventos e pensões não excedem a remuneração do cargo efetivo); 2021 Q50, gabarito E (art. 37, §13 — readaptação em novo cargo compatível, mantida a remuneração de origem); 2021 Q51, gabarito C (art. 39, §9º — vedada a incorporação de vantagem temporária ou de função/cargo em comissão); 2023-05-28 Q48, gabarito C (art. 41, §3º — servidor estável em disponibilidade, remuneração proporcional ao tempo de serviço); Q49, gabarito E (art. 40, §13 — RGPS para cargo em comissão, cargo temporário, mandato eletivo e emprego público); 2024-09-08 Q49, gabarito C (art. 37, XVI, 'b' — acumulação: dois cargos de professor); Q50, gabarito A (art. 38, V — servidor com mandato eletivo, segurado de RPPS, permanece filiado ao regime de origem); Q51, gabarito D (art. 40, §1º, I — aposentadoria por incapacidade permanente, com avaliações periódicas); reaplicação 2024-11-24 Q49, gabarito D (art. 37, XII e XIII — vencimentos do Legislativo e do Judiciário não superiores aos do Executivo; vedada vinculação/equiparação); Q50, gabarito C (art. 37, §6º — empresa prestadora responde objetivamente; agente responde em regresso, com dolo ou culpa); Q51, gabarito E (art. 40, §4º-C — agente socioeducativo pode ter aposentadoria com critérios diferenciados; professora universitária não tem a redução de 5 anos do §5º). Escrevente 2025 Q34, gabarito B (art. 37, XI — teto remuneratório estadual, subsídio do Governador). Ampliação 27/12/2026 (Escrevente 2017 e Oficial 2023): +5 questões — art. 37, VII e XVI, b; art. 38, III; art. 39, § 7º; art. 41, § 3º (reforço) — números das questões não constam no documento de recontagem.",
  },
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Direitos da Nacionalidade (art. 12)",
    artigosExatos: ["12"],
    resumo: "Nacionalidade: quem é brasileiro nato ou naturalizado e quais cargos são privativos de brasileiro nato (§3º).",
    provas: 6,
    questoes: 7,
    exemplo: "2018 Q47, gabarito C (art. 12, §3º — naturalizado pode ser Ministro do STJ; o cargo não está no rol dos privativos de nato); 2021 Q48, gabarito D na Versão 2 (art. 12, II, 'a' — português, idôneo, 1 ano ininterrupto: naturalização ordinária) e Q49, gabarito A na Versão 2 (art. 12, §3º, II — Presidente da Câmara é privativo de nato); 2023-05-28 Q51, gabarito A (art. 12, §3º — naturalizado pode ser Ministro do STJ); 2024-09-08 Q47, gabarito B (art. 12, II, 'a' e 'b', e §3º, VI — Brigite, portuguesa, 1 ano; Joaquim, francês, 15 anos; oficial das Forças Armadas é privativo de nato). Escrevente 2025 Q33, gabarito D (art. 12, I, 'c' — nascida no estrangeiro de mãe brasileira; opção após a maioridade). Escrevente 2017 Q47 (art. 12, I, a — inciso novo provado; ampliação 27/12/2026).",
  },
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Direitos Sociais — Direitos dos trabalhadores (art. 7º)",
    artigosExatos: ["7"],
    resumo: "Trabalhadores: irredutibilidade do salário (VI), adicional de insalubridade (XXIII), seguro contra acidentes de trabalho (XXVIII) e proibição de trabalho noturno ou insalubre a menor de 18 (XXXIII).",
    provas: 6,
    questoes: 6,
    exemplo: "2018 Q49, gabarito B (art. 7º, parágrafo único, XXVI — domésticos: reconhecimento das convenções e acordos coletivos); 2021 Q47, gabarito D (art. 7º, XXV — assistência gratuita aos filhos até 5 anos em creches e pré-escolas); 2024-09-08 Q46, gabarito A (art. 7º, VI — irredutibilidade do salário, salvo convenção ou acordo coletivo); 2024-11-24 Q48, gabarito B (art. 7º, VI e XXIII — irredutibilidade do salário e adicional de insalubridade). Escrevente 2025 Q35, gabarito E (art. 7º, VI, XIV e XXIX — redução salarial e jornada acima de 6h por turno por negociação coletiva; ação em até 2 anos após a extinção do contrato). Escrevente 2017 Q46 (art. 7º, XXVIII — inciso novo provado; ampliação 27/12/2026).",
  },
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Direitos Sociais — Sindicatos (art. 8º)",
    artigosExatos: ["8"],
    resumo: "Sindicatos: liberdade sindical e organização dos trabalhadores.",
    provas: 2,
    questoes: 2,
    exemplo: "2024-09-08 Q48, gabarito E (art. 8º, VIII — dirigente sindical não pode ser dispensado do registro da candidatura até um ano após o fim do mandato, salvo falta grave). A versão Qconcursos da mesma prova traz Q48 = CNJ (art. 103-B) — não conta. Oficial 2023 Q50 (art. 8º, VIII — reforço; ampliação 27/12/2026). Simulado 2024 Q66 (art. 8º) fora do escopo.",
  },
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Poder Judiciário — Órgãos do Poder Judiciário (art. 92)",
    artigosExatos: ["92"],
    resumo: "Órgãos do Judiciário: a lista do art. 92 — a pegadinha inclui órgão extinto (Tribunal Federal de Recursos) ou que não é órgão do Judiciário (Justiça Desportiva). Raro: 1 questão contada.",
    provas: 1,
    questoes: 1,
    exemplo: "2023-05-28 Q50, gabarito B (art. 92, I-A e II — CNJ e Tribunais Superiores são órgãos do Judiciário, com sede na capital federal; Tribunal Federal de Recursos e Justiça Desportiva não são). Zero em 2018 e 2021. Zero na Escrevente 2025. A 2024-09-08 Q50 é art. 92 só na versão Qconcursos; no PDF é art. 38 (mandato) — não conta. Na Escrevente 2017 a questão do art. 92 foi anulada e ficou fora da contagem (ampliação 27/12/2026).",
  },

  /* ------------------------------------------------ BLOCO II — Direito Administrativo */
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    artigo: "Penas disciplinares (demissão; suspensão de até 90 dias)",
    artigosExatos: ["30", "31", "245", "248", "256", "257", "259", "261"],
    resumo: "Penas disciplinares: demissão a bem do serviço público nas faltas graves; suspensão de até 90 dias — 120 dias é a pegadinha.",
    provas: 4,
    questoes: 7,
    exemplo: "2018 Q52, gabarito C na Versão 2 (art. 30 c/c art. 31 — reintegração); Q53, gabarito A na Versão 2 (art. 256, IV — aplicação indevida de dinheiros públicos → demissão); 2021 Q52, gabarito D na Versão 2 (art. 30 c/c art. 31 — reintegração); Q53, gabarito B na Versão 2 (art. 259, I + art. 261, II — cassação de aposentadoria; prescrição de 5 anos não operou); 2023-05-28 Q55, gabarito E na Versão 3 (art. 257, IV — insubordinação grave → demissão a bem do serviço público); Q56, gabarito C na Versão 3 (art. 257, V — ofensa física em serviço → demissão a bem do serviço público, salvo legítima defesa). Escrevente 2017 Q54 (arts. 245 e 248 — ampliação 27/12/2026).",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 8.429/1992 (Improbidade Administrativa)",
    artigo: "Representação, indisponibilidade de bens e acordo de não persecução",
    artigosExatos: ["7", "15", "16", "17"],
    resumo: "Representação ao MP, indisponibilidade de bens (o recurso é agravo de instrumento) e acordo de não persecução civil, que é possível.",
    provas: 5,
    questoes: 6,
    exemplo: "2018 Q59, gabarito B na Versão 2 (art. 17, §7º, redação original — notificação do requerido, manifestação escrita em 15 dias); 2021 Q57, gabarito D na Versão 2 (art. 7º, redação original — representação ao MP para indisponibilidade dos bens); 2023-05-28 Q53, gabarito B na Versão 3 (art. 16, §6º — substituição da indisponibilidade por caução idônea, fiança bancária ou seguro-garantia judicial); reaplicação 2024-11-24 Q58, gabarito A na Versão 4 (art. 16, §9º — agravo de instrumento). Ampliação 27/12/2026: a Escrevente 2017 somou 2 questões (arts. 15 e 17, § 4º, redação anterior à Lei 14.230/2021 — atenção: não é o texto atual) — números das questões não constam no documento de recontagem.",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    artigo: "Processo disciplinar (procedimento, testemunhas, recursos e revisão)",
    artigosExatos: ["266", "267-B", "282", "283", "287", "311", "314", "321"],
    resumo: "Processo disciplinar: até 5 testemunhas por lado; a revisão não pode agravar a pena; o inativo responde disciplinarmente.",
    provas: 5,
    questoes: 9,
    exemplo: "2018 Q54, gabarito A na Versão 2 (art. 287, §2º — testemunha não localizada, substituição); Q55, gabarito C na Versão 2 (art. 314 — recursos sem efeito suspensivo); 2021 Q54, gabarito A na Versão 2 (art. 282, §3º — advogado dativo); Q55, gabarito A na Versão 2 (art. 283, §1º — até 5 testemunhas); Q56, gabarito E na Versão 2 (art. 321 — revisão procedente modifica a pena ou anula o processo); 2023-05-28 Q57, gabarito E na Versão 3 (art. 267-B, §2º — reconhecer os fatos não é admissão de culpa); Q58, gabarito A na Versão 3 (art. 283, §1º — até 5 testemunhas); reaplicação 2024-11-24 Q52, gabarito D na Versão 4 (art. 311 — defesa na inassiduidade só sobre força maior, coação ilegal ou motivo justificável). Escrevente 2017 Q55 (art. 266, I — ampliação 27/12/2026).",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 8.429/1992 (Improbidade Administrativa)",
    artigo: "Arts. 9º e 11 (atos de improbidade)",
    artigosExatos: ["1", "2", "8", "9", "11", "12"],
    resumo: "Improbidade: enriquecimento ilícito (art. 9º) e ato contra os princípios (art. 11) — e só há improbidade com dolo, nunca com culpa.",
    provas: 9,
    questoes: 13,
    exemplo: "2018 Q57, gabarito D na Versão 2 (art. 9º, VIII — aceitar emprego/consultoria de quem tenha interesse); Q58, gabarito D na Versão 2 (art. 11, III — revelar fato em segredo); 2021 Q58, gabarito C na Versão 2 (art. 8º — sucessor até o limite da herança); Q59, gabarito A na Versão 2 (art. 11, II + art. 12, III — deixar de praticar ato de ofício); 2023-05-28 Q52, gabarito D na Versão 3 (art. 2º — vínculo transitório e sem remuneração); reaplicação 2024-11-24 Q57, gabarito D na Versão 4 (art. 11, VI + §4º — lesividade relevante); Escrevente 2025 Q41, gabarito A (art. 9º + art. 12, I — perda dos bens, da função, suspensão até 14 anos); Oficial 2024 Q61, gabarito C (art. 9º, I + art. 1º, §2º — receber presente; dolo = vontade livre e consciente). Escrevente 2017 Q56 (art. 9º, VIII — ampliação 27/12/2026); Oficial 2023 Q60 (art. 9º, II — ampliação 27/12/2026) e Q61 (art. 9º, VIII — ampliação 27/12/2026). Ressalva (05/12/2026): 2024-09-08 Q51 (CF, art. 40, §1º, I) e Q54 (Lei 10.261/68, art. 254) NÃO são arts. 9º/11 — das 13 questões contadas, 2 não são dos arts. 9º/11; a correção da contagem depende do senhor.",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 8.429/1992 (Improbidade Administrativa)",
    artigo: "Art. 13 (declaração de bens)",
    artigosExatos: ["13"],
    resumo: "Na posse, o agente entrega a declaração de bens e renda — ou autoriza o acesso à declaração do IR.",
    provas: 2,
    questoes: 2,
    exemplo: "Oficial 2024 Q62, gabarito B (art. 13, caput — posse e exercício condicionados à apresentação da declaração de bens/IR). O art. 13, §3º (demissão por declaração falsa) aparece na alternativa errada E. Oficial 2023 Q62 (art. 13 — ampliação 27/12/2026).",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 8.429/1992 (Improbidade Administrativa)",
    artigo: "Art. 16 (indisponibilidade de bens)",
    artigosExatos: ["16"],
    resumo: "Indisponibilidade de bens na improbidade: contra a decisão que a decreta cabe agravo de instrumento.",
    provas: 1,
    questoes: 1,
    exemplo: "Reaplicação 2024-11-24 Q58, Q3252526, gabarito A na Versão 4 (art. 16, §9º — indisponibilidade de bens → agravo de instrumento; no Qconcursos é C, na Versão Imprensa é E). A questão também é citada no item 'Representação, indisponibilidade de bens e acordo de não persecução' — referência temática, não dupla contagem.",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    artigo: "Art. 3º (conceito de funcionário público)",
    artigosExatos: ["3"],
    resumo: "Funcionário público: quem ocupa cargo público, de provimento efetivo ou em comissão.",
    provas: 1,
    questoes: 1,
    exemplo: "Oficial 2024 Q55, Q3253583 (art. 3º — conceito de funcionário público).",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 8.429/1992 (Improbidade Administrativa)",
    artigo: "Art. 10 (lesão ao erário)",
    artigosExatos: ["10", "12"],
    resumo: "Lesão ao erário: na responsabilização da pessoa jurídica, considerar os efeitos econômicos e sociais das sanções.",
    provas: 1,
    questoes: 1,
    exemplo: "Escrevente 2025 Q39, gabarito D (superfaturamento; arts. 10 e 12, §3º).",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    artigo: "Provimento derivado — Reintegração (absolvição criminal por negativa de autoria)",
    artigosExatos: ["30", "31"],
    resumo: "Absolvido no crime por negativa de autoria, o servidor demitido é reintegrado.",
    provas: 3,
    questoes: 3,
    exemplo: "2018 Q52, gabarito C na Versão 2 (art. 30 c/c art. 31 — reintegração no cargo que ocupava); 2021 Q52, gabarito D na Versão 2 (art. 30 c/c art. 31 — reintegração); Escrevente 2025 Q38, gabarito A (art. 30 — reintegração por decisão judicial transitada em julgado, com ressarcimento).",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    artigo: "Arts. 60 e 75 (exercício e afastamento)",
    artigosExatos: ["57", "60", "75"],
    resumo: "Exercício em 30 dias da posse, prorrogável por 30 dias; afastamento para competição desportiva com autorização do Governador; o art. 57 (exercício) também caiu, como tema vizinho.",
    provas: 2,
    questoes: 3,
    exemplo: "Escrevente 2025 Q36, gabarito C (art. 75, §2º, I e II — afastamento para competição desportiva: sem prejuízo representando o Brasil ou o Estado, com prejuízo nos demais) e Q37, gabarito C (art. 60, caput, §1º e §4º — exercício em 30 dias da posse, prorrogável por 30 dias; sem exercício → exoneração). Oficial 2023 Q57 (art. 57 — exercício, tema vizinho; ampliação 27/12/2026).",
  },
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 8.429/1992 (Improbidade Administrativa)",
    artigo: "Art. 23 (prescrição — 8 anos)",
    artigosExatos: ["23"],
    resumo: "Improbidade prescreve em 8 anos (art. 23); interrompida, o prazo recomeça pela metade.",
    provas: 1,
    questoes: 1,
    exemplo: "2023-05-28 Q54, gabarito D (art. 23, §5º — prescrição interrompida recomeça pela metade).",
  },

  /* ------------------------------------------------ BLOCO II — Legislação Interna */
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Res. TJSP nº 963/2025",
    artigo: "Res. TJSP 963/2025 (eproc)",
    artigosExatos: ["11"],
    resumo: "Processos anteriores continuam no sistema legado até o encerramento, salvo migração para o eproc.",
    provas: 1,
    questoes: 1,
    exemplo: "Escrevente 2025 Q42, gab. E (Res. TJSP 963/2025, art. 11, caput — processos anteriores continuam no sistema legado até o encerramento, salvo migração).",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Res. TJSP nº 850/2021",
    artigo: "Res. TJSP 850/2021 (teletrabalho)",
    artigosExatos: ["3", "8"],
    resumo: "Mesmos direitos do presencial, inclusive auxílio-alimentação, exceção do auxílio-transporte (arts. 3º e 8º, § 2º). Estágio probatório só veda no primeiro ano (art. 11, VI).",
    provas: 1,
    questoes: 1,
    exemplo: "Escrevente 2025 Q43, gabarito C (arts. 3º, caput, e 8º, § 2º — perde o auxílio-transporte do dia em teletrabalho, não o auxílio-alimentação).",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Lei Complementar nº 1.111/2010",
    artigo: "LC 1.111/2010 (Plano de Cargos e Carreiras)",
    artigosExatos: [],
    resumo: "Chefe de seção judiciária: ter exercido cargos dessa natureza ou comprovar experiência adequada, por critérios do Comitê de RH.",
    provas: 1,
    questoes: 1,
    exemplo: "Escrevente 2025 Q44, gabarito E — primeira cobrança verificada; antes estava na lista de nunca cobrados.",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Regimento Interno do TJSP",
    artigo: "Regimento Interno do TJSP",
    artigosExatos: ["134"],
    resumo: "Nenhum feito será julgado na ausência do relator, ainda que já tenha proferido voto.",
    provas: 1,
    questoes: 1,
    exemplo: "Escrevente 2025 Q45, gabarito A (art. 134, caput — nenhum feito será julgado na ausência do relator, ainda que já tenha proferido voto).",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Normas da Corregedoria Geral da Justiça (TJSP)",
    artigo: "Normas da Corregedoria — Sistema Informatizado Oficial e processo eletrônico",
    artigosExatos: ["49", "53", "54", "55", "1193", "1197-B", "1220", "1221", "1224", "1225", "1237", "1238"],
    resumo: "Normas da Corregedoria, 100% literais: sistema informatizado oficial e processo eletrônico — decore o texto da norma.",
    provas: 6,
    questoes: 11,
    exemplo: "2018 Q60, gab. B na Versão 2 (art. 54, §2º); Q64, gab. C na Versão 2 (art. 1.193); 2021 Q64, gab. C na Versão 2 (art. 1.225, caput); 2023-05-28 Q60, gab. B na Versão 3 (art. 1.221, §1º) e Q61, gab. C na Versão 3 (art. 1.238, §3º); reaplicação Q62, gab. D na Versão 4 (art. 1.220, §único) e Q64, gab. C na Versão 4 (arts. 49, §1º e 53, caput); 2024-09-08 Q62, gab. E na Versão 1 (art. 55, §3º) e Q64, gab. B na Versão 1 (art. 1.197-B). Escrevente 2017 Q63 (sem pareamento questão↔artigo no documento) e Q64 — arts. 1.224, § 2º, 1.237 e 1.238 — ampliação 27/12/2026. As questões de Normas da Corregedoria do Oficial 2023 ficaram sem artigo identificado e não somaram.",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Normas da Corregedoria Geral da Justiça (TJSP)",
    artigo: "Normas da Corregedoria — Consulta e carga dos autos; movimentação e conclusão",
    artigosExatos: ["97", "164", "167"],
    resumo: "Consulta e carga dos autos e movimentação com conclusão no prazo — tudo literal da norma.",
    provas: 3,
    questoes: 3,
    exemplo: "2018 Q63, gab. C na Versão 2 (art. 167, caput); 2021 Q62, gab. D na Versão 2 (art. 97); 2023-05-28 Q62, gab. A na Versão 3 (art. 164, §2º). Fora: reaplicação Q63 (desarquivamento, art. 182, §único).",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Normas da Corregedoria Geral da Justiça (TJSP)",
    artigo: "Normas da Corregedoria — Correições — Correição ordinária (1 vez por ano)",
    artigosExatos: ["6", "8", "9", "13"],
    resumo: "Correição ordinária é feita 1 vez por ano — o número é a pegadinha.",
    provas: 5,
    questoes: 5,
    exemplo: "2021 Q60, gab. E na Versão 2 (art. 9º — visita correcional em até 30 dias após assumir a corregedoria permanente); 2023-05-28 Q63, gab. C na Versão 3 (art. 8º, caput — 1 correição ordinária por ano, de preferência em dezembro); reaplicação Q60, gab. B na Versão 4 (art. 13, caput — visitas mensais a unidades de recolhimento de pessoas); 2024-09-08 Q60, gab. A na Versão 1 (art. 6º, §4º — atas em até 60 dias para a ordinária e 15 dias para a extraordinária). Mês da correição ordinária: dezembro (art. 8º) — 'janeiro' (2021, alt. A) e 'fevereiro' (2024-09-08, alt. D) são distratoras. Escrevente 2017 Q60 (art. 6º, § 1º — ampliação 27/12/2026).",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Normas da Corregedoria Geral da Justiça (TJSP)",
    artigo: "Normas da Corregedoria — Escrituração e ordem dos serviços",
    artigosExatos: ["82", "84", "85", "91", "92"],
    resumo: "Escrituração dos atos e ordem dos serviços dos processos em geral — literal da norma.",
    provas: 4,
    questoes: 5,
    exemplo: "2018 Q61, gab. A na Versão 2 (art. 84, §1º); Q62, gab. A na Versão 2 (art. 91, caput e §2º); 2023-05-28 Q64, gab. A na Versão 3 (art. 85, §1º, II); reaplicação Q61, gab. E na Versão 4 (art. 82, IV). Escrevente 2017 Q62 (art. 92 — ampliação 27/12/2026).",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Normas da Corregedoria Geral da Justiça (TJSP)",
    artigo: "Normas da Corregedoria — Mandados judiciais",
    artigosExatos: ["108", "310", "315", "420"],
    resumo: "Mandados judiciais: cumprimento, prazos e devolução, como diz a norma.",
    provas: 2,
    questoes: 3,
    exemplo: "2021 Q63, gab. E na Versão 2 (art. 108, parágrafo único, c/c art. 420 — mandados de prisão vão ao IIRGD); Oficial 2024 Q75, gab. D na Versão 1 (art. 310, §4º — carga única mensal, salvo urgentes) e Q76, gab. E na Versão 1 (art. 315, §2º — dispensa de desentranhamento, fornecendo a parte as peças). Ressalva: as 2 do Oficial são no ângulo do Oficial de Justiça, não no capítulo geral de mandados do Escrevente.",
  },
  {
    materia: "Legislação Interna",
    bloco: "BLOCO II",
    lei: "Normas da Corregedoria Geral da Justiça (TJSP)",
    artigo: "Normas da Corregedoria — Apuração preliminar e sindicância",
    artigosExatos: ["15"],
    resumo: "Apuração preliminar e sindicância: quando abre, quem apura e quais penas podem resultar.",
    provas: 2,
    questoes: 2,
    exemplo: "2021 Q61, gab. B na Versão 2 (art. 15, II e III — sindicância para suspensão, processo administrativo para demissão); 2024-09-08 Q61, gab. C na Versão 1 (art. 15, I e §1º — apuração preliminar por portaria). Ressalva: a sindicância, como tal, só aparece em alternativa — só a apuração preliminar está verificada como tema.",
  },

  /* ------------------------------------------------ BLOCO III — Estatuto da Pessoa com Deficiência */
  {
    materia: "Estatuto da Pessoa com Deficiência",
    bloco: "BLOCO III",
    lei: "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)",
    artigo: "Estatuto da Pessoa com Deficiência — Atendimento prioritário (arts. 1º a 13)",
    artigosExatos: ["4", "5", "6", "9", "11"],
    resumo: "Atendimento prioritário: o direito se estende ao acompanhante da pessoa com deficiência.",
    provas: 5,
    questoes: 6,
    exemplo: "2021 Q69, gab. D na Versão 2 (art. 4º, §2º — pessoa com deficiência não é obrigada a fruir benefícios de ação afirmativa); 2023-05-28 Q69 ANULADA (preliminar D — art. 9º, II e VII; a alt. B também estava certa, art. 9º, II e §1º); reaplicação Q69, gab. C na Versão 4 (art. 9º, II, VII e §1º — atendimento prioritário e prioridade processual; acompanhante só tem o atendimento) e Q70, gab. A na Versão 4 (art. 11 — consentimento prévio, livre e esclarecido para pesquisa científica); Oficial 2024 Q81, gab. E na Versão 1 (art. 5º, parágrafo único — adolescente com deficiência oculta é especialmente vulnerável); 2025 Q50, gab. C (arts. 6º e 9º, VII e §1º — capacidade civil plena e adoção; prioridade processual NÃO se estende ao acompanhante). 2024-09-08 Q73 (art. 2º) só existe na versão Qconcursos — no PDF oficial a Q73 é Matemática; não conta.",
  },
  {
    materia: "Estatuto da Pessoa com Deficiência",
    bloco: "BLOCO III",
    lei: "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)",
    artigo: "Estatuto da Pessoa com Deficiência — Direito ao trabalho (arts. 34 a 38)",
    artigosExatos: ["35", "37"],
    resumo: "Trabalho: colocação competitiva e trabalho com apoio, respeitando o perfil vocacional da pessoa.",
    provas: 2,
    questoes: 2,
    exemplo: "2021 Q70, gab. A na Versão 2 (art. 35, parágrafo único — cooperativismo e associativismo com participação da pessoa com deficiência); 2023-05-28 Q70, gab. C na Versão 3 (art. 37, parágrafo único, III — respeito ao perfil vocacional e ao interesse da pessoa com deficiência).",
  },

  /* ------------------------------------------------ BLOCO III — Matemática */
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, itens 4 e 7",
    artigo: "Porcentagem e juros simples",
    resumo: "Porcentagem do todo e juros simples — e cuidado: 'X% menor' significa dividir por (1 − X), não subtrair X%.",
    provas: 8,
    questoes: 11,
    exemplo: "2018 Q73 (C — lucro 20% sobre a venda, R$ 18.500,00); 2021 Q71 (B — 0,1% de R$ 1,8 tri, R$ 1,8 bi) e Q73 (E — juros simples diários 0,03%, R$ 729,00/ano); 2023 Q72 (C — 330 ÷ 0,9, US$ 367 bi); 2024-09-08 Q73 (D — aumento de 25% sobre o menor preço); reaplicação Q73 (B — votação, 44% não votaram); 2025 Q52 (E — 36% em 9 dias, N = 18, algarismo 8); Assistente 2024 Q67 (A — aumentos sucessivos 5% e 4%, 9,2%); Psicólogo 2024 Q68 (E — IPTU, R$ 580,53); Oficial 2024 Q83 (A — juros simples, taxa de C = 9,7%); + 1 não identificada (a 11ª, citada no exemplo antigo como 'reap Q71 e Q74' — no PDF oficial V4 essas questões são lâmpada e regra de três).",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 9",
    artigo: "Sistema de equações do 1º grau",
    resumo: "Duas incógnitas, duas equações: monte o sistema com os dados do enunciado e resolva.",
    provas: 4,
    questoes: 6,
    exemplo: "2018 Q74 (E — 260); 2023 Q75 (D — R$ 170,00); 2024-09-08 Q75 (E — vendedores, 50); reaplicação Q75 (C — R$ 77,80); + 2 não identificadas. (A citação antiga '08/09 Q74' é média no PDF V1 — quebra-cabeças, 2:34.)",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 6",
    artigo: "Média aritmética simples e ponderada",
    resumo: "Média: some tudo e divida pela quantidade — com peso, multiplique cada valor pelo seu peso antes.",
    provas: 7,
    questoes: 9,
    exemplo: "2018 Q75 (B — 1,50 m); 2021 Q74 (C — gráfico de barras, 1/4; também Tabelas e gráficos); 2023 Q74 (E — R$ 28.400,00); 2024-09-08 Q74 (B — quebra-cabeças, 2:34) e Q76 (C — 27,0); 2025 Q54 (A — 19); Oficial 2024 Q85 (D — média ponderada, 60,9–64,8); + 2 não identificadas. (A citação antiga 'reap Q76 (médias)' é geometria no PDF V4 — 3.141 m².)",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 12",
    artigo: "Geometria (Pitágoras, área e volume)",
    resumo: "Geometria: decore os ternos pitagóricos 3-4-5, 5-12-13 e 8-15-17 — a banca usa sempre um deles.",
    provas: 5,
    questoes: 7,
    exemplo: "2018 Q76 (E — Pitágoras 75-100-125, 125 m); 2021 Q75 (A — 60 pessoas); 2023 Q76 (E — 15); 2025 Q53 (B — 30 cm); reaplicação Q76 (D — 3.141 m² — localizada aqui); Oficial 2024 Q86 (E — razão entre áreas, 5/13); + 1 não identificada.",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 3",
    artigo: "Razão e proporção",
    resumo: "Razão e proporção: compare as grandezas e monte a proporção antes de calcular.",
    provas: 5,
    questoes: 8,
    exemplo: "2018 Q71 (D — ciclistas, 8h32) e Q72 (A — mistura, 12); 2023 Q73 (B — 9/41); 2024-09-08 Q72 (A — 9); reaplicação Q72 (A — 2/3); 2025 Q51 (B — 2); + sobreposição reap Q73 (Razão e Regra de três — só na versão Qconcursos; no PDF V4 é Porcentagem) + 1 não identificada.",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 10",
    artigo: "Tabelas e gráficos",
    resumo: "Tabela e gráfico: leia o dado certo na fonte antes de calcular — a pegadinha está na leitura, não na conta.",
    provas: 3,
    questoes: 4,
    exemplo: "2021 Q74 (C — gráfico de barras, 1/4; também Média) e Q76 (D — gráficos TV a cabo/satélite/streaming); Oficial 2024 Q84 (B — gráfico de setores, 140); + 1 não identificada. (A citação antiga 'reap Q75 (tabelas)' é sistema no PDF V4 — R$ 77,80.)",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, itens 1 e 8",
    artigo: "Operações com números reais e equação do 1º grau",
    resumo: "Conta direta com números reais e equação do 1º grau: isole a incógnita e confira o sinal.",
    provas: 1,
    questoes: 1,
    exemplo: "2021 Q72 (nota de prova prática: NOTA = 10 − D × 0,05…). Limítrofe fora: 2023 Q71 (IPCA) é ambígua entre Operações e Porcentagem — não contada em nenhum dos dois itens.",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 2",
    artigo: "Regra de três simples e composta",
    resumo: "Regra de três: monte a proporção com as grandezas e resolva — direta ou inversa, simples ou composta.",
    provas: 2,
    questoes: 3,
    exemplo: "Reaplicação Q74 (E — composta, 11 dias); + 2 não identificadas. (As citações antigas '08/09 Q75 e Q78' são da versão Qconcursos; no PDF V1, Q75 é Sistema e Q78 é Informática.)",
  },

  /* ------------------------------------------------ BLOCO III — Informática */
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "MS-Windows 10 ou superior",
    artigo: "Windows e Explorador de Arquivos",
    resumo: "Windows na configuração padrão: pastas, área de trabalho, barra de tarefas, menu Iniciar e pesquisa de programas.",
    provas: 5,
    questoes: 19,
    exemplo: "2018 Q77–Q81 (ocultar extensões, Visão de Tarefas, seta para cima, Menu Iniciar, Caixa de Pesquisa); 2021 Q77–Q80 (Área de Transferência 24 itens, atalho — anulada, criar pasta, Propriedades 'Somente leitura'/'Oculto'); 2023 Q77–Q78 (nova Área de Trabalho, histórico da Área de Transferência); 2024-09-08 Q77–Q78 (fixar itens, 'Fixar no Acesso rápido/Iniciar'); reaplicação Q77–Q78 (atalho deletado, Win+Tab); 2025 Q63, gab. A (pesquisa 'ind*'); Oficial 2024 Q93, gab. B (mover conteúdo da Pasta1 para Temp). Psicólogo 2024 Q58 — não identificado (só rótulo). A 19ª questão do app é provavelmente a 2024-09-08 Q89 (OneDrive, verificada no item OneDrive).",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — MS-Excel",
    artigo: "Excel (fórmulas, funções e planilhas)",
    resumo: "Excel: fórmulas avaliadas de dentro para fora — leia a função interna primeiro (ex.: =SE(E(...))).",
    provas: 7,
    questoes: 18,
    exemplo: "2018 Q85–Q87 (=SE(MENOR…;MAIOR…), repetir linhas 1 a 3 na impressão, Soma em A1:C3); 2021 Q83–Q85 (CONCATENAR, Inserir Colunas, cor da guia); 2023 Q81–Q82 (=SE(E(…)), Área de Impressão); 2024-09-08 Q81–Q82 (=SE(OU(…)) = 12, CONCATENAR = 'casadebarro'); reaplicação Q81–Q82 (=MAIOR+SOMA+1, MAIÚSCULA/MINÚSCULA/CONCATENAR → 'ABCabc'); 2025 Q58, gab. B (PROCV) e Q59, gab. D (MAIOR/MENOR/SE = 4); Oficial 2024 Q94, gab. B (CSV + tabela dinâmica). Oficial Q98, Assistente Q59 e Psicólogo Q59 — não identificados (só rótulo).",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — MS-Word",
    artigo: "Word (edição e formatação de textos)",
    resumo: "Word: parágrafos, fontes, tabelas, impressão e caixas de texto — a questão mostra a tela e pergunta o botão.",
    provas: 5,
    questoes: 15,
    exemplo: "2018 Q82–Q84 ('Colocar Cada Palavra em Maiúscula', botão de espaçamento, 'Formatar Forma...' na caixa de texto); 2021 Q81–Q82 (Sobrescrito, Impressão Personalizada); 2023 Q79–Q80 (itálico na palavra toda, SmartArt Processo e Hierarquia); 2024-09-08 Q79–Q80 (proteger com senha, Avançar com o retângulo); reaplicação Q79–Q80 (Ctrl+Z após Sublinhado+Tachado, rotacionar caixa de texto); 2025 Q56–Q57, gab. C ('Definir Valor de Numeração...', contagem 1, 2 e 0); Oficial 2024 Q95, gab. E (Controle de Alterações, guia Revisão). Assistente 2024 Q58 — não identificado (só rótulo).",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Internet",
    artigo: "Internet e URL",
    resumo: "Internet: decomponha a URL (protocolo, domínio, caminho) e saiba buscar com frase exata.",
    provas: 7,
    questoes: 15,
    exemplo: "2018 Q89–Q90 (https criptografado, busca de frase exata com aspas); 2021 Q88–Q89 (modo anônimo, estrutura protocolo://domínio/caminho); 2023 Q85–Q86 (Esquema = protocolo antes do ':', curinga *); 2024-09-08 Q85–Q86 (arquivo seguido de '?' e dados ASCII, 'São Paulo estado -clube processos *'); reaplicação Q85–Q86 (fragmento #section1 e domínio, site estático × dinâmico); 2025 Q61, gab. B (allintext:); Oficial 2024 Q97, gab. A (OneDrive — pasta compartilhada removida). Oficial Q100, Assistente Q60 e Psicólogo Q60 — não identificados (só rótulo).",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Correio Eletrônico",
    artigo: "Correio eletrônico (envio, anexos, Cc/Cco, spam)",
    resumo: "E-mail: quem vê Cc e quem vê Cco, anexar e retransmitir — e o que vai para o spam.",
    provas: 5,
    questoes: 11,
    exemplo: "2018 Q88, gab. D (encaminhar leva texto e anexos); 2021 Q86–Q87 (retransmitir 2 anexos, spam — anulada); 2023 Q83–Q84 (Cc/Cco, 'Responder' só ao remetente); 2024-09-08 Q83–Q84 (Gmail anexo criptografado, 'Fwd: Enc: Re:'); reaplicação Q83–Q84 (Para/Cc/Cco, encaminhar leva anexos por padrão); 2025 Q60, gab. E (Responder a Todos: 2, 3, 3 e 1); Oficial 2024 Q99, gab. E (Outlook: Paulo, Dante, Julio e Roberto).",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — MS Teams",
    artigo: "MS Teams (chats, reuniões e equipes)",
    resumo: "Teams: canais, equipes, chats e reuniões — e os números da versão gratuita (100 participantes).",
    provas: 4,
    questoes: 10,
    exemplo: "2021 Q90, gab. C (equipe = grupo que compartilha conversas); 2023 Q87–Q89 (gratuita até 100 participantes, ícone 'Compartilhar', 'Diariamente e Semanalmente'); 2024-09-08 Q87–Q88 (canais privados, tema 'Seguir tema do sistema operacional'); reaplicação Q87–Q88 (ícone 'Exibição' = Galeria, moderação só no canal padrão); 2025 Q62, gab. D (@fulano); Oficial 2024 Q96, gab. C (tipos de canais). Teams não existia em 2018.",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — OneDrive",
    artigo: "OneDrive (armazenamento e compartilhamento)",
    resumo: "OneDrive: armazenamento e compartilhamento de arquivos na nuvem — a banca cobra o uso prático.",
    provas: 3,
    questoes: 3,
    exemplo: "2023 Q90, gab. E (acesso por navegador); 2024-09-08 Q89–Q90 (Configurações da pasta: Sincronizar e fazer backup, Conta, Notificações e Sobre; Cofre Pessoal não permite compartilhar); reaplicação Q89–Q90 (limitar taxas de download e carregamento; Cofre Pessoal = camada extra de proteção); 2025 Q55, gab. D (arquivo na nuvem excluído por falta de espaço local); Oficial 2024 Q97, gab. A (pasta compartilhada removida — só quem compartilhou recupera). O app conta 3 (2025 Q55, reaplicação Q87 do Qconcursos e Oficial Q97); as outras 4 foram verificadas fora da contagem do app.",
  },

  /* ------------------------------------------------ BLOCO III — Raciocínio Lógico */
  {
    materia: "Raciocínio Lógico",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III (estruturas lógicas)",
    artigo: "Dedução e estruturas lógicas",
    resumo: "Dedução: das premissas dadas, só vale o que segue com certeza — a pegadinha conclui o que não foi dito.",
    provas: 10,
    questoes: 33,
    exemplo: "Contrapositiva e quantificadores (2018 Q94–Q95; 2021 Q91–Q92; 2023 Q96; Analista 2025 Q61); problemas lógicos — quem é quem, ordem e lugares (2018 Q96, Q99; 2021 Q99; 2023 Q93, Q99; 2024-09-08 Q91, Q95, Q98, Q100; reaplicação Q91, Q97; 2025 Q66–Q68; Analista 2025 Q63); contagem — gaveta (2021 Q100, gab. B, 17). Oficial Q87/Q89/Q91, Assistente Q63–Q66, Psicólogo Q62/Q64/Q66 — não identificados (só rótulo). Falta 1 questão para fechar as 33 do app.",
  },
  {
    materia: "Raciocínio Lógico",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III (sequências)",
    artigo: "Sequências numéricas e figurais",
    resumo: "Sequência: procure o padrão em blocos — a Vunesp repete blocos de 3 (1,2,3 / 6,7,8 / 21,22,23 / 66,67,68…).",
    provas: 10,
    questoes: 18,
    exemplo: "Figurais (2018 Q91, gab. B; 2021 Q97 — anulada; 2023 Q92, gab. C, 102ª); numéricas (2018 Q92, gab. A, 14º termo = 202; 2021 Q96, gab. A, soma = 131; 2023 Q94, gab. D, 96; Q100, gab. E, 26; 2024-09-08 Q99, gab. B, 31; reaplicação Q92, gab. D, 41; Q94, gab. C, 15ª; 2025 Q65, gab. A, 8; Q69, gab. D, 301; Analista 2025 Q65, gab. D, 830); letras (2024-09-08 Q93, gab. A, 'A E D C'; reaplicação Q100, gab. B, 12); alfanumérica (2021 Q98, gab. E, 'UAOEO'). Oficial Q92, Assistente Q61, Psicólogo Q65 — não identificados (só rótulo).",
  },
  {
    materia: "Raciocínio Lógico",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III (lógica de argumentação)",
    artigo: "Negação e equivalência",
    resumo: "Negação de 'Se A, então B' é 'A e não B'; equivalência é a contrapositiva ('Se não B, então não A').",
    provas: 8,
    questoes: 15,
    exemplo: "Negação de condicional (2018 Q97–Q98; 2021 Q94; 2023 Q98; 2024-09-08 Q96; reaplicação Q98; 2025 Q64); equivalência por contrapositiva (2018 Q100, gab. B; 2021 Q95, gab. D na Versão 2; 2024-09-08 Q94, gab. B; reaplicação Q95, gab. D); negação da bicondicional (Analista 2025 Q62, gab. A); equivalência de disjunção (2023 Q95, gab. E, 'Pedro e Célia'); p→~q falsa (2025 Q70, gab. E). Oficial 2024 Q88 — não identificado (só rótulo). Psicólogo 2024 Q63 é anulada — excluída.",
  },
  {
    materia: "Raciocínio Lógico",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III (diagramas lógicos)",
    artigo: "Diagramas lógicos e conjuntos",
    resumo: "Diagramas e conjuntos: desenhe os grupos e use inclusão-exclusão (some, tire a interseção).",
    provas: 7,
    questoes: 10,
    exemplo: "Venn com 3 conjuntos (2018 Q93, gab. B, 60); diagramas com figura (2021 Q93, gab. B; 2024-09-08 Q92, gab. C; reaplicação Q96, gab. A); proposições categóricas (2023 Q91, gab. A; reaplicação Q93, gab. E); diagrama de 4 conjuntos (2023 Q97, gab. C, 48); enquetes (2024-09-08 Q97, gab. E, 9; reaplicação Q99, gab. C); inclusão-exclusão (Analista 2025 Q64, gab. B). Zero na Escrevente 2025. Oficial 2024 Q90 — não identificado (só rótulo).",
  },
  {
    materia: "Raciocínio Lógico",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III (estruturas lógicas)",
    artigo: "Orientação Espacial e Temporal",
    resumo: "Orientação no espaço e no tempo: posições relativas, datas e sequências de eventos.",
    provas: 2,
    questoes: 2,
    exemplo: "Assistente 2024 Q62 e Psicólogo 2024 Q61 — só rótulo Qconcursos, textos não localizados (não identificado). Nenhuma questão deste item nas provas Escrevente, Oficial ou Analista lidas.",
  },

  /* ------------------------------------------------ BLOCO III — Atualidades */
  {
    materia: "Atualidades",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 1",
    artigo: "Política nacional e Judiciário",
    resumo: "Política e Judiciário: a resposta está no próprio texto da questão — a alternativa errada troca um detalhe (lugar, data, número, órgão).",
    provas: 6,
    questoes: 9,
    exemplo: "2018 Q65, gab. E (posse da ministra Cristiane Brasil suspensa; recurso ao STF questionou a competência do STJ), Q68, gab. E (ação civil pública contra o bloco 'Porão do DOPS' — impedir apologia à tortura) e Q69, gab. A (massacre em casa de forró no Ceará e fim da paralisação de PMs no RN); 2023 Q67, gab. E (ataques criminosos em cidades do RN) e Q68, gab. B (protesto contra o Novo Ensino Médio); 2024-09-08 Q67, gab. D (lei da 'saidinha', Lei 14.843/2024); reaplicação Q66, gab. B (Tema 1072 do STF, licença da mãe não gestante); 2025 Q48, gab. E (IR — isenção até R$ 5 mil/mês); Psicólogo 2024 Q54, gab. D (reforma tributária aprovada no Senado — cashback de impostos). Recontagem questão por questão 27/12/2026 nos 28 contados: 9 em 6 provas — a Assistente 2024 Q54 é Internacional (Conselho de Segurança da ONU), não Política; o empate 11 × 11 não existia.",
  },
  {
    materia: "Atualidades",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 1",
    artigo: "Internacional",
    resumo: "Fatos internacionais: leia o enunciado com atenção — 'segundo a OMS/Anvisa/STF' cobra a tese do órgão, não a manchete.",
    provas: 7,
    questoes: 13,
    exemplo: "2018 Q67, gab. B (Banco Mundial — Doing Business no Chile, manipulação política de dados) e Q70, gab. B (Turquia × milícias curdas na Síria); 2021 Q65, gab. A (papa Francisco em Mossul — viagem ao Iraque) e Q67, gab. C (quadro de Picasso recuperado na Grécia — cultura internacional, contado aqui); 2023 Q65, gab. E (greve dos garis em Paris — reforma da Previdência de Macron, 62 → 64 anos) e Q66, gab. D (quebra do Silicon Valley Bank); 2024-09-08 Q65, gab. A (condenação de Trump por fraude contábil), Q66, gab. A (Zelensky segue no cargo — Ucrânia sob Lei Marcial) e Q68, gab. B (Petrobras vende GNL para a Argentina); 2025 Q47, gab. D (Israel × Irã, 12/06/2025) e Q49, gab. A (BRICS e o dólar — China quer o yuan); Oficial 2024 Q80, gab. A (acordo UE–Mercosul: Alemanha e Espanha a favor); Assistente 2024 Q54, gab. E (fim da presidência rotativa do Brasil no Conselho de Segurança da ONU — substituído pela China). Recontagem questão por questão 27/12/2026 nos 28 contados: 13 em 7 provas — Internacional lidera, sem empate com Política. A 2021 Q66 (Cúpula do Clima) está contada em Ciência e tecnologia.",
  },
  {
    materia: "Atualidades",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 1",
    artigo: "Saúde",
    resumo: "Saúde: campanhas, epidemias e decisões de órgãos de saúde — o detalhe (doença, data, órgão) decide a certa.",
    provas: 2,
    questoes: 3,
    exemplo: "2018 Q66, gab. D (febre amarela — doses fracionadas); reaplicação Q67, gab. D (Anvisa proíbe fenol) e Q68, gab. E (OMS declara mpox emergência internacional — África).",
  },
  {
    materia: "Atualidades",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 1",
    artigo: "Ciência e tecnologia",
    resumo: "Ciência e tecnologia: o fato novo do ano (satélite, descoberta, lançamento) com o dado exato.",
    provas: 2,
    questoes: 3,
    exemplo: "2021 Q66, gab. B (Cúpula do Clima — Brasil, neutralidade até 2050) e Q68, gab. E (satélite Amazônia 1 — monitorar a agricultura); reaplicação Q65, gab. A (terremoto de 6,6 Richter, o maior já registrado no Brasil — ocorreu na Amazônia). Recontagem questão por questão 27/12/2026 nos 28 contados: 3 em 2 provas — clima, satélite e terremoto são Ciência, não é ou/ou.",
  },
];

/** Matérias na ordem dos blocos da prova (Bloco I → II → III). */
export const MATERIAS_POR_BLOCO: { bloco: BlocoEdital; materias: string[] }[] = [
  { bloco: "BLOCO I", materias: ["Língua Portuguesa"] },
  {
    bloco: "BLOCO II",
    materias: [
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Processual Civil",
      "Direito Constitucional",
      "Direito Administrativo",
      "Legislação Interna",
    ],
  },
  {
    bloco: "BLOCO III",
    materias: [
      "Estatuto da Pessoa com Deficiência",
      "Matemática",
      "Noções de Informática",
      "Raciocínio Lógico",
      "Atualidades",
    ],
  },
];

/** Todas as matérias com leitura resumida, na ordem dos blocos. */
export const MATERIAS_LEITURA_RESUMIDA: string[] = MATERIAS_POR_BLOCO.flatMap((b) => b.materias);

/** Quantos itens formam o Top 7 de cada matéria na leitura resumida. */
export const TOP7_LEITURA = 7;

/**
 * Nível de estrelas de um item/artigo cobrado: 5 é o mais cobrado, 1 o
 * menos; 0 = nunca cobrado (sem estrela). O Top 7 é UM SÓ grupo
 * (1º ao 7º lugar por matéria) e a classificação por estrelas é um
 * SUBCONJUNTO dele, aplicada DENTRO dele: 1º–2º → 5★, 3º–4º → 4★,
 * 5º–7º → 3★. Fora do Top 7, o cobrado leva 2★ ou 1★.
 */
export type NivelEstrela = 0 | 1 | 2 | 3 | 4 | 5;

/**
 * Nível do Top 7 pela posição (0-based) no ranking da matéria:
 * 1º–2º → 5★, 3º–4º → 4★, 5º–7º → 3★. Fora do Top 7 → null
 * (o nível aí vem de `nivelForaTop7`).
 */
export function nivelTop7PorPosicao(indice: number): 5 | 4 | 3 | null {
  if (indice < 0 || indice >= TOP7_LEITURA) return null;
  if (indice < 2) return 5;
  if (indice < 4) return 4;
  return 3;
}

/**
 * Nível de um item cobrado FORA do Top 7: 2★ se questões ≥ 2 OU
 * provas ≥ 2, senão 1★.
 */
export function nivelForaTop7(item: ItemLeitura): 2 | 1 {
  return (item.questoes ?? 0) >= 2 || item.provas >= 2 ? 2 : 1;
}

/** Nível de um item pela sua posição no ranking da matéria. */
export function nivelEstrelaDoItem(item: ItemLeitura, indice: number): NivelEstrela {
  return nivelTop7PorPosicao(indice) ?? nivelForaTop7(item);
}

/**
 * Cor da estrela por nível, como classes Tailwind do ícone (fill + text).
 * 5★ vermelho, 4★ preto ("preto mesmo" — no escuro vira branco, senão
 * some: o app usa a variante `dark:` da classe `.dark`, ver styles.css),
 * 3★ amarelo dourado, 1–2★ azul claro. Sem estrela (0) não tem cor aqui:
 * o chip fica cinza (`text-muted-foreground`).
 */
export const COR_ESTRELA: Record<Exclude<NivelEstrela, 0>, string> = {
  5: "fill-mark-red text-mark-red",
  4: "fill-black text-black dark:fill-white dark:text-white",
  3: "fill-mark-yellow text-mark-yellow",
  2: "fill-sky-300 text-sky-400 dark:fill-sky-300 dark:text-sky-300",
  1: "fill-sky-300 text-sky-400 dark:fill-sky-300 dark:text-sky-300",
};

/** Rótulo do nível para o `title` dos chips (fala "Top 7" e o nível). */
export function rotuloNivel(nivel: NivelEstrela): string {
  switch (nivel) {
    case 5:
      return "Top 7 — 5 estrelas (1º–2º lugar da matéria)";
    case 4:
      return "Top 7 — 4 estrelas (3º–4º lugar da matéria)";
    case 3:
      return "Top 7 — 3 estrelas (5º–7º lugar da matéria)";
    case 2:
      return "Cobrado em prova — 2 estrelas (fora do Top 7)";
    case 1:
      return "Cobrado em prova — 1 estrela (fora do Top 7)";
    default:
      return "Nunca cobrado em prova";
  }
}

/**
 * @deprecated Mantido para os consumidores fora do escopo do núcleo
 * Top 7 (`EditalRelevancia.tsx`, `prova-local.ts`): vale o Top 7.
 * Use `TOP7_LEITURA`.
 */
export const TOP5_LEITURA = TOP7_LEITURA;

/**
 * Ordena do mais para o menos cobrado: primeiro por nº de questões,
 * depois por nº de provas. Mantém TODOS os cobrados — o Top 7 é só
 * um destaque, nunca um corte.
 */
export function ordenarPorCobranca(itens: ItemLeitura[]): ItemLeitura[] {
  return [...itens].sort(
    (a, b) => (b.questoes ?? 0) - (a.questoes ?? 0) || b.provas - a.provas,
  );
}

/** Itens da leitura resumida de uma matéria, na ordem do mais para o menos cobrado. */
export function itensDaMateria(materia: string): ItemLeitura[] {
  const chave = chaveMateria(materia);
  return ordenarPorCobranca(LEITURA_RESUMIDA.filter((i) => chaveMateria(i.materia) === chave));
}

/** Os 7 mais cobrados de uma matéria — destaque, sem cortar o resto. */
export function top7DaMateria(materia: string): ItemLeitura[] {
  return itensDaMateria(materia).slice(0, TOP7_LEITURA);
}

/**
 * Matérias sem lei: o item cobrado é assunto do edital, não artigo.
 * Chaves de `chaveMateria` — Língua Portuguesa, Raciocínio Lógico,
 * Matemática, Informática e Atualidades (correção aprovada pelo dono
 * em 14/12/2026: assunto do edital, não artigo de lei).
 */
const CHAVES_NAO_JURIDICAS = new Set([
  "portugues",
  "raciocinio logico",
  "matematica",
  "informatica",
  "atualidades",
  // Áreas básicas de outros editais (ex.: PC PE) — assunto, não artigo.
  "contabilidade",
  "estatistica",
]);

/** Se a matéria é jurídica (item = artigo de lei) ou não (item = assunto). */
export function ehMateriaJuridica(materia: string): boolean {
  return !CHAVES_NAO_JURIDICAS.has(chaveMateria(materia));
}

/**
 * Rótulos honestos da seção de leitura conforme o tipo da matéria:
 * jurídica fala em artigos da lei; não jurídica, em assuntos do edital.
 */
export function rotulosSecaoLeitura(materia: string): { titulo: string; coluna: string } {
  return ehMateriaJuridica(materia)
    ? { titulo: "Artigos cobrados desta lei — leia só isto", coluna: "Artigo" }
    : { titulo: "Assuntos mais cobrados do edital — leia só isto", coluna: "Assunto" };
}

/**
 * As três partes da tela Leis, montadas a partir das matérias do
 * edital ativo (desenho aprovado pelo dono em 14/12/2026):
 * lei lê artigo, básica lê assunto, redação treina escrevendo.
 * Matéria nova de outro edital é classificada na entrada pelo nome:
 * "Redação"/"Discursiva" → Redação; área básica conhecida
 * (Português, RL, Matemática, Informática, Atualidades,
 * Contabilidade, Estatística) → Áreas básicas; o resto, que tem
 * lei para ler (ex.: Legislação de Pernambuco) → Leis.
 */
export type ParteLeitura = "leis" | "basicas" | "redacao";

export const PARTES_LEITURA: { parte: ParteLeitura; titulo: string; descricao: string }[] = [
  { parte: "leis", titulo: "Leis", descricao: "matérias de lei do edital" },
  { parte: "basicas", titulo: "Áreas básicas", descricao: "matérias básicas do edital" },
  { parte: "redacao", titulo: "Redação", descricao: "treino de escrever, sem artigo nem assunto" },
];

/** Em qual das três partes da tela Leis a matéria do edital entra. */
export function parteDaMateria(materia: string): ParteLeitura {
  const chave = chaveMateria(materia);
  if (chave.includes("redacao") || chave.includes("discursiva")) return "redacao";
  return ehMateriaJuridica(materia) ? "leis" : "basicas";
}

/**
 * Agrupa as matérias do edital ativo nas três partes, na ordem em
 * que o edital as traz, sem repetir nem misturar.
 */
export function agruparMateriasPorParte(
  materias: string[],
): Record<ParteLeitura, string[]> {
  const grupos: Record<ParteLeitura, string[]> = { leis: [], basicas: [], redacao: [] };
  for (const materia of materias) {
    const parte = parteDaMateria(materia);
    if (!grupos[parte].includes(materia)) grupos[parte].push(materia);
  }
  return grupos;
}

/** Se um item está no Top 7 da sua matéria. */
export function ehTop7(item: ItemLeitura): boolean {
  return top7DaMateria(item.materia).some((t) => t.artigo === item.artigo);
}

/**
 * @deprecated Mantido para os consumidores fora do escopo do núcleo
 * Top 7 (`EditalRelevancia.tsx`, `prova-local.ts`): vale o Top 7.
 * Use `top7DaMateria` / `ehTop7`.
 */
export const top5DaMateria = top7DaMateria;
/** @deprecated Use `ehTop7`. */
export const ehTop5 = ehTop7;

/* ------------------------------------------------------------------ */
/* Números de artigos cobrados — para marcar o sumário do Vade Mecum  */
/* ------------------------------------------------------------------ */

/**
 * Números da FAIXA/capítulo citado no título — só para organizar
 * leitura, navegação e casamento de questão com o capítulo. Seção 19
 * do PRD: faixa NÃO é evidência de artigo individual e nunca gera
 * estrela, contagem ou filtro; para isso vale `artigosExatosDoItem`.
 */
export function numerosDoArtigo(texto: string): Set<number> {
  const numeros = new Set<number>();
  // O artigo pode vir depois do assunto grande no nome hierárquico
  // ("Tutela provisória — … (arts. 294 a 311)", "Sujeitos do processo
  // — Impedimento e suspeição (arts. 144 a 155)"): procura a primeira
  // ocorrência de "Art."/"Arts." em qualquer posição, e não só no início.
  const m = /\bArts?\.\s*(.+)$/i.exec(texto);
  if (!m) return numeros;
  let corpo = m[1] ?? "";
  const paren = corpo.indexOf(" (");
  if (paren >= 0) corpo = corpo.slice(0, paren);
  corpo = corpo.replace(/º/g, "");
  for (const segmento of corpo.split(/,|\s+e\s+/)) {
    const seg = segmento.trim();
    if (!seg || seg.startsWith("§")) continue;
    const faixa = /^(\d+)\s*(?:a|-|–)\s*(\d+)/.exec(seg);
    if (faixa) {
      const de = Number(faixa[1]);
      const ate = Number(faixa[2]);
      for (let n = Math.min(de, ate); n <= Math.max(de, ate); n++) numeros.add(n);
      continue;
    }
    const unico = /^(\d+)/.exec(seg);
    if (unico) numeros.add(Number(unico[1]));
  }
  return numeros;
}

/**
 * Artigos EXATOS evidenciados de um item (seção 19): só os de
 * `artigosExatos`, com sufixo preservado. Item jurídico sem a lista
 * (dado antigo) só contribui com artigo único/lista explícita do
 * título — faixa nunca expande. Sem evidência exata, conjunto vazio:
 * lacuna nomeada, nada inventado.
 */
export function artigosExatosDoItem(item: ItemLeitura): Set<string> {
  if (item.artigosExatos) return new Set(item.artigosExatos);
  const exatos = new Set<string>();
  const m = /\bArts?\.\s*(.+)$/i.exec(item.artigo);
  if (!m) return exatos;
  let corpo = m[1] ?? "";
  const paren = corpo.indexOf(" (");
  if (paren >= 0) corpo = corpo.slice(0, paren);
  corpo = corpo.replace(/º/g, "");
  for (const segmento of corpo.split(/,|\s+e\s+/)) {
    const seg = segmento.trim();
    if (!seg || seg.startsWith("§")) continue;
    if (/^\d+\s*(?:a|-|–)\s*\d+/.test(seg)) continue; // faixa não evidencia
    const unico = /^(\d+(?:-[A-Z])?)/i.exec(seg);
    if (unico) exatos.add(unico[1]!.toUpperCase());
  }
  return exatos;
}

/** @deprecated Use `artigosExatosDoItem` (string com sufixo). */
export function numerosDoItem(item: ItemLeitura): Set<string> {
  return artigosExatosDoItem(item);
}

/**
 * Lacuna nomeada do item: faixa do capítulo sem evidência individual
 * de todos os artigos, ou item contado sem artigo exato identificado.
 * `null` quando não há lacuna a nomear.
 */
export function lacunaArtigosExatosDoItem(item: ItemLeitura): string | null {
  if (!ehMateriaJuridica(item.materia)) return null;
  const exatos = artigosExatosDoItem(item);
  if (exatos.size === 0)
    return "Artigo exato ainda não identificado nas questões contadas — lacuna nomeada, nada inventado.";
  const faixa = numerosDoArtigo(item.artigo);
  if (faixa.size > exatos.size)
    return "Faixa do capítulo: só os artigos exatos acima têm evidência questão↔artigo; os demais da faixa ficam sem estrela — lacuna nomeada.";
  return null;
}

function normalizarNomeLei(nome: string): string {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Chave da lei pelo nome: códigos e normas pelo apelido, leis pelo número/ano. */
function chaveDaLei(nome: string): string | null {
  // O cabeçalho oficial separa o milhar e escreve a data por extenso
  // ("LEI Nº 8.429, DE 2 DE JUNHO DE 1992"): sem juntar os grupos de
  // dígitos, "8 429" nunca casa com 8429 e o Top 7 da lei aberta
  // vinha vazio — filtro morto (defeito de 25/12/2026).
  let n = normalizarNomeLei(nome);
  if (!n) return null;
  while (/(\d) (\d{3})\b/.test(n)) n = n.replace(/(\d) (\d{3})\b/g, "$1$2");
  if (/processo penal|\bcpp\b|3689/.test(n)) return "cpp";
  if (/processo civil|\bcpc\b|13105/.test(n)) return "cpc";
  if (/codigo penal|2848/.test(n)) return "cp";
  if (/constituicao/.test(n)) return "cf";
  if (/corregedoria/.test(n)) return "corregedoria-tjsp";
  if (/regimento interno/.test(n)) return "regimento-tjsp";
  if (/pessoa com deficiencia|inclusao|13146/.test(n)) return "lei-13146-2015";
  if (/improbidade|8429/.test(n)) return "lei-8429-1992";
  if (/funcionarios publicos|10261/.test(n)) return "lei-10261-1968";
  // Número da lei e ano, com a data por extenso no meio quando houver:
  // "lei n 9099 de 26 de setembro de 1995" e "lei 9099 1995" são a mesma.
  const m = /(\d{3,})\b.*?\b(19\d{2}|20\d{2})\b/.exec(n);
  if (m) return `lei-${m[1]}-${m[2]}`;
  return n;
}

/**
 * Se o nome da lei aberta é a mesma lei do item contado. A marca do
 * Top 7 é por número E lei: sem isto, o art. 9 da Improbidade marcava
 * o art. 9 do Estatuto e o art. 60 dos Juizados marcava o art. 60 do
 * Estatuto (defeito apontado em 23/12/2026).
 */
export function mesmaLei(leiDoItem: string, leiAberta: string): boolean {
  const a = chaveDaLei(leiDoItem);
  const b = chaveDaLei(leiAberta);
  if (!a || !b) return false;
  if (a === b) return true;
  const na = normalizarNomeLei(leiDoItem);
  const nb = normalizarNomeLei(leiAberta);
  return na.length >= 8 && nb.length >= 8 && (na.includes(nb) || nb.includes(na));
}

export function artigosCobradosDaMateria(materia: string): {
  /** Artigos exatos (com sufixo) dos itens Top 7 da matéria. */
  top7: Set<string>;
  /** @deprecated Use `top7`. */
  top5: Set<string>;
  cobrados: Set<string>;
  niveis: Map<string, NivelEstrela>;
} {
  return artigosCobradosFiltrados(materia, null);
}

/**
 * Como `artigosCobradosDaMateria`, mas só com os itens da lei aberta —
 * é a marca que o texto integral e o sumário devem mostrar. Lei aberta
 * sem item contado devolve conjuntos vazios (nada de outra lei vaza).
 * Sem lei aberta (nome vazio), vale a matéria inteira, como antes.
 */
export function artigosCobradosDaMateriaNaLei(
  materia: string,
  leiAberta: string,
): ReturnType<typeof artigosCobradosDaMateria> {
  if (!leiAberta.trim()) return artigosCobradosDaMateria(materia);
  return artigosCobradosFiltrados(materia, leiAberta);
}

function artigosCobradosFiltrados(
  materia: string,
  leiAberta: string | null,
): ReturnType<typeof artigosCobradosDaMateria> {
  const itens = itensDaMateria(materia);
  const cobrados = new Set<string>();
  const niveis = new Map<string, NivelEstrela>();
  const top7 = new Set<string>();
  for (let i = 0; i < itens.length; i++) {
    const item = itens[i]!;
    if (leiAberta && !mesmaLei(item.lei, leiAberta)) continue;
    const nivel = nivelEstrelaDoItem(item, i);
    for (const n of artigosExatosDoItem(item)) {
      cobrados.add(n);
      if (!niveis.has(n)) niveis.set(n, nivel);
      if (i < TOP7_LEITURA) top7.add(n);
    }
  }
  return { top7, top5: top7, cobrados, niveis };
}

/** Bloco de uma matéria da leitura resumida. */
export function blocoDaMateria(materia: string): BlocoEdital | null {
  return itensDaMateria(materia)[0]?.bloco ?? null;
}

/* ------------------------------------------------------------------ */
/* Nunca cobrados — no edital, sem contagem verificada                 */
/* ------------------------------------------------------------------ */

export const NUNCA_COBRADOS: ItemNuncaCobrado[] = [
  /* Direito Penal */
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Art. 359",
    motivo: "Nenhuma questão nas provas contadas tocou o art. 359.",
  },
  {
    materia: "Direito Penal",
    bloco: "BLOCO II",
    lei: "Código Penal (DL 2.848/1940)",
    artigo: "Arts. 322, 324 a 327",
    motivo: "Arts. 319 e 320 saíram da lista: 319 cobrado na Analista 2025 Q66 (prevaricação); 320 cobrado na Escrevente 2025 Q20 (condescendência criminosa). O art. 321 só apareceu numa alternativa da 2018 Q27, sem questão própria. O art. 323 saiu em 30/11/2026: aparece como distrator na Fase 1 Par 28 Q54 (abandono de função, alt. A) e como contraste no Par 29 Q56/Q57.",
  },
  /* Direito Processual Penal — o art. 274 saiu em 26/11/2026: cobrado na
     reaplicação 2024-11-24 Q33 (Q3252501). */
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Arts. 531, 533 a 537",
    motivo: "Arts. 532 e 538 saíram da lista em 30/11/2026: aparecem nas questões do Par 33 da Fase 1 (Q64 — o rito passa a ser o sumário, CPP art. 538). O resto do procedimento sumário não aparece separado nas provas contadas.",
  },
  {
    materia: "Direito Processual Penal",
    bloco: "BLOCO II",
    lei: "Código de Processo Penal (DL 3.689/1941)",
    artigo: "Arts. 541 a 548",
    motivo: "Processo de competência originária: 0 questões nas provas contadas.",
  },
  /* Direito Constitucional */
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Art. 13 (língua e símbolos nacionais)",
    motivo: "Nunca cobrado nas provas contadas.",
  },
  {
    materia: "Direito Constitucional",
    bloco: "BLOCO II",
    lei: "Constituição Federal de 1988",
    artigo: "Arts. 6º, 9º, 10 e 11",
    motivo: "Não identificados como questão própria nas provas contadas.",
  },
  /* Direito Administrativo */
  {
    materia: "Direito Administrativo",
    bloco: "BLOCO II",
    lei: "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    artigo: "Arts. 171 a 175",
    motivo: "A faixa 1–86 saiu da lista: arts. 30, 60 e 75 cobrados na Escrevente 2025 (Q36–Q38). Fica só 171–175 sem comando identificado nas provas contadas.",
  },
  /* Matemática */
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 2",
    artigo: "MMC e MDC",
    motivo: "0 questões em 2018 e 2021; 1 questão como tema principal no conjunto dos 5 PDFs, sem prova identificada — sem contagem verificada.",
  },
  /* Matemática — Regra de três saiu em 26/11/2026: cobrada na Escrevente
     08/09 Q75 e Q78 e na reaplicação 2024-11-24 Q73. */
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 8",
    artigo: "Equação do 2º grau",
    motivo: "Nenhuma questão identificada com certeza nas provas contadas.",
  },
  {
    materia: "Matemática",
    bloco: "BLOCO III",
    lei: "Edital 2027, Anexo VIII — Bloco III, item 11",
    artigo: "Sistemas de medidas usuais",
    motivo: "Medidas aparecem só como contexto nas questões; nenhuma questão centrada em conversão de medidas.",
  },
  /* Informática */
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — PowerPoint",
    artigo: "PowerPoint",
    motivo: "Nunca identificado nas provas contadas.",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — SharePoint",
    artigo: "SharePoint",
    motivo: "Nunca identificado nas provas contadas.",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — OneNote",
    artigo: "OneNote",
    motivo: "Nunca identificado nas provas contadas.",
  },
  {
    materia: "Noções de Informática",
    bloco: "BLOCO III",
    lei: "Microsoft 365 — MS-Excel",
    artigo: "Macros do Excel",
    motivo: "Não identificadas separadamente nas provas contadas.",
  },
];

/** Itens do edital sem contagem verificada, de uma matéria. */
export function nuncaCobradosDaMateria(materia: string): ItemNuncaCobrado[] {
  const chave = chaveMateria(materia);
  return NUNCA_COBRADOS.filter((i) => chaveMateria(i.materia) === chave);
}

/** Matérias que têm lista de nunca cobrados. */
export function materiasComNuncaCobrados(): string[] {
  return [...new Set(NUNCA_COBRADOS.map((i) => i.materia))];
}
