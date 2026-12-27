import { describe, expect, it } from "vitest";
import {
  COR_ESTRELA,
  LEITURA_RESUMIDA,
  MATERIAS_LEITURA_RESUMIDA,
  MATERIAS_POR_BLOCO,
  NUNCA_COBRADOS,
  TOP7_LEITURA,
  agruparMateriasPorParte,
  artigosCobradosDaMateria,
  artigosCobradosDaMateriaNaLei,
  mesmaLei,
  blocoDaMateria,
  ehMateriaJuridica,
  ehTop7,
  itensDaMateria,
  materiasComNuncaCobrados,
  nivelEstrelaDoItem,
  nivelForaTop7,
  nivelTop7PorPosicao,
  nuncaCobradosDaMateria,
  numerosDoArtigo,
  parteDaMateria,
  rotulosSecaoLeitura,
  top7DaMateria,
} from "./leis-resumidas";
import { numeroArtigo, referenciaArtigo } from "./vademecum";
import { limparRevogadosDaLeitura } from "./limpeza-lei";
import type { ArtigoIntegral } from "./ai.functions";

/** Todas as matérias do edital do Escrevente (Anexo VIII, Edital nº 02/2026). */
const MATERIAS_EDTAL = [
  "Língua Portuguesa",
  "Direito Penal",
  "Direito Processual Penal",
  "Direito Processual Civil",
  "Direito Constitucional",
  "Direito Administrativo",
  "Legislação Interna",
  "Estatuto da Pessoa com Deficiência",
  "Matemática",
  "Noções de Informática",
  "Raciocínio Lógico",
  "Atualidades",
];

const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

describe("leitura resumida — só o que foi cobrado (Escrevente TJ-SP)", () => {
  it("cobre todas as 12 matérias do edital, na ordem dos blocos", () => {
    expect(MATERIAS_LEITURA_RESUMIDA).toHaveLength(12);
    expect([...MATERIAS_LEITURA_RESUMIDA].sort()).toEqual([...MATERIAS_EDTAL].sort());
    expect(MATERIAS_POR_BLOCO[0]!.bloco).toBe("BLOCO I");
    expect(MATERIAS_POR_BLOCO[0]!.materias).toEqual(["Língua Portuguesa"]);
    expect(MATERIAS_POR_BLOCO[1]!.bloco).toBe("BLOCO II");
    expect(MATERIAS_POR_BLOCO[2]!.bloco).toBe("BLOCO III");
    for (const materia of MATERIAS_EDTAL) {
      expect(itensDaMateria(materia).length).toBeGreaterThanOrEqual(1);
    }
  });

  it("todo item tem resumo de uma linha, artigo e ao menos 1 prova contada", () => {
    expect(LEITURA_RESUMIDA.length).toBeGreaterThanOrEqual(60);
    for (const item of LEITURA_RESUMIDA) {
      expect(item.artigo.trim().length).toBeGreaterThan(0);
      expect(item.resumo.length).toBeGreaterThan(10);
      expect(item.resumo).not.toContain("\n");
      expect(item.provas).toBeGreaterThanOrEqual(1);
      expect(blocoDaMateria(item.materia)).toBe(item.bloco);
      if (item.questoes !== undefined) expect(item.questoes).toBeGreaterThanOrEqual(1);
    }
  });

  it("nenhum item da lista de nunca cobrados aparece como cobrado", () => {
    for (const n of NUNCA_COBRADOS) {
      const cobrados = itensDaMateria(n.materia);
      expect(cobrados.length).toBeGreaterThanOrEqual(1);
      for (const c of cobrados) {
        expect(normalizar(c.artigo)).not.toBe(normalizar(n.artigo));
        expect(normalizar(c.artigo)).not.toContain(normalizar(n.artigo));
        expect(normalizar(n.artigo)).not.toContain(normalizar(c.artigo));
      }
    }
  });

  it("os 4 itens novos de Legislação Interna saíram da lista de nunca cobrados (caíram todos na 2025)", () => {
    // Res. 963/2025 Q42, Res. 850/2021 Q43, LC 1.111/2010 Q44 e Regimento
    // Interno Q45 — todos cobrados na Escrevente 2025, 1 questão cada.
    expect(nuncaCobradosDaMateria("Legislação Interna")).toHaveLength(0);
    const itens = itensDaMateria("Legislação Interna").map((i) => i.artigo);
    expect(itens).toContain("Res. TJSP 963/2025 (eproc)");
    expect(itens).toContain("Res. TJSP 850/2021 (teletrabalho)");
    expect(itens).toContain("LC 1.111/2010 (Plano de Cargos e Carreiras)");
    expect(itens).toContain("Regimento Interno do TJSP");
    // CP art. 320 e art. 319 também saíram: ficam só os arts. 322, 324 a 327
    // (o art. 323 saiu em 30/11/2026: distrator no Par 28 Q54, contraste no Par 29).
    const penal = nuncaCobradosDaMateria("Direito Penal").map((n) => n.artigo);
    expect(penal).toContain("Arts. 322, 324 a 327");
    expect(penal.join(" ")).not.toMatch(/319|320/);
    // Lei 10.261: faixa 1–86 saiu; fica só 171–175.
    const adm = nuncaCobradosDaMateria("Direito Administrativo").map((n) => n.artigo);
    expect(adm).toEqual(["Arts. 171 a 175"]);
    // OneDrive saiu (2025 Q55).
    const info = nuncaCobradosDaMateria("Noções de Informática").map((n) => n.artigo);
    expect(info).not.toContain("OneDrive (armazenamento e compartilhamento)");
    expect(itensDaMateria("Noções de Informática").map((i) => i.artigo)).toContain(
      "OneDrive (armazenamento e compartilhamento)",
    );
  });

  it("Crase mantém a separação por comando (7 diretas, 3 regência, 1 outro assunto, 6 lacunas)", () => {
    const crase = itensDaMateria("Língua Portuguesa").find((i) => i.artigo === "Crase")!;
    expect(crase).toBeDefined();
    expect(crase.questoes).toBe(17);
    expect(crase.provas).toBe(15);
    expect(crase.separacaoCraseRegencia).toEqual({
      craseDireta: 7,
      regenciaMascarada: 3,
      outroAssuntoMascarada: 1,
      lacunas: 6,
    });
  });

  it("NUNCA_COBRADOS tem 14 itens: art. 274 e Regra de três saíram (caíram nas provas de 2024)", () => {
    expect(NUNCA_COBRADOS).toHaveLength(14);
    const pp = nuncaCobradosDaMateria("Direito Processual Penal").map((n) => n.artigo);
    expect(pp).toEqual(["Arts. 531, 533 a 537", "Arts. 541 a 548"]);
    const mat = nuncaCobradosDaMateria("Matemática").map((n) => n.artigo);
    expect(mat).toEqual(["MMC e MDC", "Equação do 2º grau", "Sistemas de medidas usuais"]);
    // Os dois viraram itens cobrados.
    expect(itensDaMateria("Direito Processual Penal").map((i) => i.artigo)).toContain(
      "Sujeitos do processo — Suspeição estendida aos serventuários (art. 274)",
    );
    expect(itensDaMateria("Matemática").map((i) => i.artigo)).toContain("Regra de três simples e composta");
  });

  it("itens novos de 2024: LIA arts. 13 e 16, Lei 10.261 art. 3º e Orientação Espacial e Temporal", () => {
    const item = (materia: string, artigo: string) =>
      itensDaMateria(materia).find((i) => i.artigo === artigo)!;
    expect(item("Direito Administrativo", "Art. 13 (declaração de bens)").provas).toBe(2); // + Oficial 2023 Q62 (ampliação 27/12/2026)
    expect(item("Direito Administrativo", "Art. 16 (indisponibilidade de bens)").provas).toBe(1);
    expect(item("Direito Administrativo", "Art. 3º (conceito de funcionário público)").provas).toBe(1);
    const orientacao = item("Raciocínio Lógico", "Orientação Espacial e Temporal");
    expect(orientacao.provas).toBe(2);
    expect(orientacao.questoes).toBe(2);
  });

  it("Direito Constitucional tem o art. 5º no topo (20 em 8 provas, ampliação 27/12/2026) e o art. 92 como raro (1 questão)", () => {
    const consti = itensDaMateria("Direito Constitucional");
    expect(consti[0]!.artigo).toContain("art. 5º");
    expect(consti[0]!.provas).toBe(8);
    expect(consti[0]!.questoes).toBe(20);
    const art92 = consti.find((i) => i.artigo.includes("art. 92"))!;
    expect(art92.provas).toBe(1);
    // Ampliação 27/12/2026 (Escrevente 2017 + Oficial 2023): arts.
    // 37–41 12→17, art. 12 6→7 (2017 Q47), art. 7º 5→6 (2017 Q46).
    expect(consti.find((i) => i.artigo.includes("arts. 37 a 41"))!.questoes).toBe(17);
    expect(consti.find((i) => i.artigo.includes("art. 7º"))!.questoes).toBe(6);
    expect(consti.find((i) => i.artigo.includes("art. 12"))!.questoes).toBe(7);
  });

  it("totais atualizados para a base de 6 provas Escrevente + Analista (2025) + 2024 oficial", () => {
    // Somas conferidas nos relatórios workspace/prova-2025/relatorio-2025.md,
    // workspace/prova-analista-2025/relatorio-analista-2025.md e
    // workspace/cadernos-vunesp/vunesp-2024-escrevente-oficial-mapeamento.md
    // e vunesp-2024-outras-provas-mapeamento.md.
    const item = (materia: string, artigo: string) =>
      itensDaMateria(materia).find((i) => i.artigo === artigo)!;
    // Português (questão por questão): 45 em 7 provas; + Oficial 2024 (12
    // Interpretação, 5 Sintaxe, 6 Significação, 4 Morfologia, 5 Noções
    // Gerais, 1 Pontuação, 1 Concordância, 2 Colocação, 1 Regência),
    // Assistente 2024 (6, 4, 0, 2, 0, 0, 1, 0, 1) e Psicólogo 2024
    // (6, 2, 1, 2, 0, 1, 1, 0, 1).
    expect(item("Língua Portuguesa", "Interpretação de Textos").questoes).toBe(69);
    expect(item("Língua Portuguesa", "Interpretação de Textos").provas).toBe(10);
    expect(item("Língua Portuguesa", "Sintaxe (concordância, regência e colocação)").questoes).toBe(50);
    expect(item("Língua Portuguesa", "Sintaxe (concordância, regência e colocação)").provas).toBe(10);
    expect(item("Língua Portuguesa", "Significação Contextual de Palavras e Expressões").questoes).toBe(29);
    expect(item("Língua Portuguesa", "Morfologia (classes de palavras)").questoes).toBe(26);
    expect(item("Língua Portuguesa", "Pontuação").questoes).toBe(9);
    expect(item("Língua Portuguesa", "Concordância verbal e nominal").questoes).toBe(12);
    expect(item("Língua Portuguesa", "Colocação pronominal").questoes).toBe(7);
    expect(item("Língua Portuguesa", "Regência verbal e nominal").questoes).toBe(7);
    // RL: dedução 23+3+4+3=33, sequências 15+1+1+1=18, negação 14+1=15, diagramas 9+1=10.
    expect(item("Raciocínio Lógico", "Dedução e estruturas lógicas").questoes).toBe(33);
    expect(item("Raciocínio Lógico", "Sequências numéricas e figurais").questoes).toBe(18);
    expect(item("Raciocínio Lógico", "Negação e equivalência").questoes).toBe(15);
    expect(item("Raciocínio Lógico", "Diagramas lógicos e conjuntos").questoes).toBe(10);
    // Matemática: porcentagem 7+2+2=11, média 7+1+1=9, geometria 6+1=7, razão 5+3=8.
    expect(item("Matemática", "Porcentagem e juros simples").questoes).toBe(11);
    expect(item("Matemática", "Média aritmética simples e ponderada").questoes).toBe(9);
    expect(item("Matemática", "Geometria (Pitágoras, área e volume)").questoes).toBe(7);
    expect(item("Matemática", "Razão e proporção").questoes).toBe(8);
    // Informática: Windows 17+1+1=19, Excel 14+2+1+1=18, Word 13+1+1=15,
    // Internet 11+2+1+1=15, correio 10+1=11, Teams 9+1=10, OneDrive 1+1+1=3.
    expect(item("Noções de Informática", "Windows e Explorador de Arquivos").questoes).toBe(19);
    expect(item("Noções de Informática", "Excel (fórmulas, funções e planilhas)").questoes).toBe(18);
    expect(item("Noções de Informática", "Word (edição e formatação de textos)").questoes).toBe(15);
    expect(item("Noções de Informática", "Internet e URL").questoes).toBe(15);
    expect(item("Noções de Informática", "Correio eletrônico (envio, anexos, Cc/Cco, spam)").questoes).toBe(11);
    expect(item("Noções de Informática", "MS Teams (chats, reuniões e equipes)").questoes).toBe(10);
    expect(item("Noções de Informática", "OneDrive (armazenamento e compartilhamento)").questoes).toBe(3);
    // Atualidades (recontagem questão por questão 27/12/2026 nos 28
    // contados): Internacional 13, Política 9, Saúde 3, Ciência 3 —
    // soma fecha os 28 e o empate 11 × 11 não existia.
    expect(item("Atualidades", "Internacional").questoes).toBe(13);
    expect(item("Atualidades", "Internacional").provas).toBe(7);
    expect(item("Atualidades", "Política nacional e Judiciário").questoes).toBe(9);
    expect(item("Atualidades", "Política nacional e Judiciário").provas).toBe(6);
    expect(item("Atualidades", "Saúde").questoes).toBe(3);
    expect(item("Atualidades", "Ciência e tecnologia").questoes).toBe(3);
    expect(item("Atualidades", "Ciência e tecnologia").provas).toBe(2);
    expect(itensDaMateria("Atualidades").map((i) => i.artigo)).toEqual([
      "Internacional",
      "Política nacional e Judiciário",
      "Saúde",
      "Ciência e tecnologia",
    ]);
    expect(
      itensDaMateria("Atualidades").reduce((soma, i) => soma + (i.questoes ?? 0), 0),
    ).toBe(28);
    // Direito Penal (correção 05/12/2026, contagem questão por questão):
    // fé pública 10q/6p, funcionário 5q/5p, 311-A 5q/5p, 307/308 5q/5p,
    // 339–347 6q/6p, 328–337 3q/3p. Improbidade 9º/11 3→7 (entram 2023 Q52,
    // 2024-09-08 Q51 e Q54, além das 5 já citadas), PcD 1º–13 3→5.
    // Processo Civil (correção 05/12/2026, contagem questão por questão,
    // entra a 2024-09-08 inteira e as de 2023/reaplicação que faltavam):
    // tutela 4→5, procedimento comum 4→7, recursos 4→6, JEC 5→7.
    expect(
      item("Direito Penal", "Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)").provas,
    ).toBe(8);
    expect(
      item("Direito Penal", "Crimes contra a Administração Pública — Funcionário contra a Administração (arts. 312 a 317)").provas,
    ).toBe(7);
    expect(
      item("Direito Penal", "Crimes contra a fé pública — Fraude em certames de interesse público (art. 311-A)").provas,
    ).toBe(5);
    expect(
      item("Direito Penal", "Crimes contra a fé pública — Falsa identidade e uso de documento alheio (arts. 307 e 308)").provas,
    ).toBe(5);
    expect(
      item("Direito Processual Civil", "Tutela provisória — Tutela de urgência e da evidência (arts. 294 a 311)").provas,
    ).toBe(6);
    expect(
      item("Direito Processual Civil", "Procedimento comum — Petição, julgamento e cumprimento de sentença (arts. 318 a 538)").provas,
    ).toBe(7);
    expect(
      item("Direito Processual Civil", "Recursos — Apelação, agravo interno e embargos de declaração (arts. 994 a 1026)").provas,
    ).toBe(8);
    expect(
      item("Direito Processual Civil", "Juizados Especiais Cíveis — Procedimento (Lei 9.099/1995, arts. 3º a 19)").provas,
    ).toBe(9);
    expect(item("Direito Administrativo", "Arts. 9º e 11 (atos de improbidade)").provas).toBe(9);
    expect(
      item("Estatuto da Pessoa com Deficiência", "Estatuto da Pessoa com Deficiência — Atendimento prioritário (arts. 1º a 13)").provas,
    ).toBe(5);
  });

  it("Estatuto PcD tem os dois blocos de artigos do edital (1º–13 e 34–38)", () => {
    const pcd = itensDaMateria("Estatuto da Pessoa com Deficiência");
    expect(pcd).toHaveLength(2);
    expect(pcd.map((i) => i.artigo)).toEqual([
      "Estatuto da Pessoa com Deficiência — Atendimento prioritário (arts. 1º a 13)",
      "Estatuto da Pessoa com Deficiência — Direito ao trabalho (arts. 34 a 38)",
    ]);
  });

  it("mantém todos os cobrados, ordenados do mais para o menos cobrado, com Top 7 por matéria", () => {
    // Português: 10 cobrados, ordenados por questões (69, 50, 29, 26, 17, 12, 12, 9, 7, 7).
    const port = itensDaMateria("Língua Portuguesa");
    expect(port).toHaveLength(10);
    expect(port.map((i) => i.artigo)).toEqual([
      "Interpretação de Textos",
      "Sintaxe (concordância, regência e colocação)",
      "Significação Contextual de Palavras e Expressões",
      "Morfologia (classes de palavras)",
      "Crase",
      "Noções Gerais de Compreensão e Interpretação de Texto",
      "Concordância verbal e nominal",
      "Pontuação",
      "Regência verbal e nominal",
      "Colocação pronominal",
    ]);
    expect(top7DaMateria("Língua Portuguesa").map((i) => i.artigo)).toEqual([
      "Interpretação de Textos",
      "Sintaxe (concordância, regência e colocação)",
      "Significação Contextual de Palavras e Expressões",
      "Morfologia (classes de palavras)",
      "Crase",
      "Noções Gerais de Compreensão e Interpretação de Texto",
      "Concordância verbal e nominal",
    ]);
    expect(ehTop7(port[0]!)).toBe(true);
    expect(ehTop7(port[6]!)).toBe(true);
    expect(ehTop7(port[7]!)).toBe(false);
    // Constitucional: art. 5º no topo; com 6 itens, o Top 7 cobre tudo — o art. 92 (6º, raro) entra.
    const consti = itensDaMateria("Direito Constitucional");
    expect(consti).toHaveLength(6);
    expect(top7DaMateria("Direito Constitucional")).toHaveLength(6);
    expect(ehTop7(consti.find((i) => i.artigo.includes("art. 92"))!)).toBe(true);
  });

  it("seção 'Artigos cobrados desta lei' na tela Leis: Direito Penal traz os 10 itens em ordem, com Top 7 certo", () => {
    // Ordem corrigida (05/12/2026): ordenado por questões e depois por
    // provas, com a contagem questão por questão — a ordem antiga punha os
    // 3 artigos de 1 questão primeiro porque os demais não tinham `questoes`.
    const penal = itensDaMateria("Direito Penal");
    expect(penal.map((i) => i.artigo)).toEqual([
      "Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)",
      "Crimes contra a Administração Pública — Contra a Administração da Justiça (arts. 339 a 347)",
      "Crimes contra a Administração Pública — Funcionário contra a Administração (arts. 312 a 317)",
      "Crimes contra a fé pública — Fraude em certames de interesse público (art. 311-A)",
      "Crimes contra a fé pública — Falsa identidade e uso de documento alheio (arts. 307 e 308)",
      "Crimes contra a Administração Pública — Particular contra a Administração (arts. 328 a 333 e 335 a 337)",
      "Crimes contra a Administração Pública — Particular contra a Administração: exploração de prestígio (art. 357)",
      "Crimes contra a Administração Pública — Funcionário contra a Administração: condescendência criminosa (art. 320)",
      "Crimes contra a Administração Pública — Funcionário contra a Administração: prevaricação (art. 319)",
      "Crimes contra a Administração Pública — Contra a Administração da Justiça: coação no curso do processo (art. 344)",
    ]);
    expect(top7DaMateria("Direito Penal").map((i) => i.artigo)).toEqual(
      penal.slice(0, 7).map((i) => i.artigo),
    );
    for (const item of penal.slice(0, 7)) expect(ehTop7(item)).toBe(true);
    for (const item of penal.slice(7)) expect(ehTop7(item)).toBe(false);
    expect(nuncaCobradosDaMateria("Direito Penal").map((n) => n.artigo)).toEqual([
      "Art. 359",
      "Arts. 322, 324 a 327",
    ]);
  });

  it("6 matérias têm lista de nunca cobrados; Português, Proc. Civil, PcD, RL, Atualidades e Legislação Interna não têm", () => {
    expect(materiasComNuncaCobrados().sort()).toEqual(
      [
        "Direito Administrativo",
        "Direito Constitucional",
        "Direito Penal",
        "Direito Processual Penal",
        "Matemática",
        "Noções de Informática",
      ].sort(),
    );
    for (const m of ["Língua Portuguesa", "Direito Processual Civil", "Estatuto da Pessoa com Deficiência", "Raciocínio Lógico", "Atualidades", "Legislação Interna"]) {
      expect(nuncaCobradosDaMateria(m)).toHaveLength(0);
    }
  });
});

describe("números dos artigos cobrados — sumário do Vade Mecum", () => {
  it("parser expande os formatos reais do arquivo", () => {
    expect([...numerosDoArtigo("Art. 320")]).toEqual([320]);
    expect([...numerosDoArtigo("Art. 311-A (fraude em certames)")]).toEqual([311]);
    expect([...numerosDoArtigo("Art. 382, §2º (produção antecipada de provas)")]).toEqual([382]);
    expect([...numerosDoArtigo("Arts. 307 e 308 (falsa identidade)")].sort((a, b) => a - b)).toEqual([
      307, 308,
    ]);
    const faixa = numerosDoArtigo("Arts. 293 a 305 (fé pública)");
    expect(faixa.size).toBe(13);
    expect(faixa.has(293)).toBe(true);
    expect(faixa.has(299)).toBe(true);
    expect(faixa.has(305)).toBe(true);
    expect(faixa.has(306)).toBe(false);
    expect(
      [...numerosDoArtigo("Arts. 328 a 333 e 335 a 337 (particular contra a Administração)")].sort(
        (a, b) => a - b,
      ),
    ).toEqual([328, 329, 330, 331, 332, 333, 335, 336, 337]);
    // Nomes hierárquicos (correção 05/12/2026): o artigo vem depois do
    // assunto grande, dentro do parêntese — o parser tem de achá-lo lá.
    const hierarquico = numerosDoArtigo(
      "Tutela provisória — Tutela de urgência e da evidência (arts. 294 a 311)",
    );
    expect(hierarquico.size).toBe(18);
    expect(hierarquico.has(294)).toBe(true);
    expect(hierarquico.has(311)).toBe(true);
    expect(hierarquico.has(312)).toBe(false);
    expect([
      ...numerosDoArtigo("Sujeitos do processo — Impedimento e suspeição (arts. 144 a 155)"),
    ].sort((a, b) => a - b)).toEqual([144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155]);
    expect([
      ...numerosDoArtigo("Juizados Especiais Cíveis — Procedimento (Lei 9.099/1995, arts. 3º a 19)"),
    ].sort((a, b) => a - b)).toEqual([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
    expect([...numerosDoArtigo("Provas — Produção antecipada de provas (art. 382, §2º)")]).toEqual([382]);
    expect([...numerosDoArtigo("Juizados Especiais da Fazenda Pública — Procedimento (Lei 12.153/2009)")]).toEqual([]);
    const mista = numerosDoArtigo("Arts. 60 a 83, 88 e 89");
    expect(mista.size).toBe(26);
    expect(mista.has(60)).toBe(true);
    expect(mista.has(83)).toBe(true);
    expect(mista.has(84)).toBe(false);
    expect(mista.has(88)).toBe(true);
    expect(mista.has(89)).toBe(true);
    expect(mista.has(90)).toBe(false);
    // Faixa com buraco (art. 323 e arts. 532/538 saíram da lista de nunca
    // cobrados em 30/11/2026): número solto + faixa.
    expect([...numerosDoArtigo("Arts. 322, 324 a 327")].sort((a, b) => a - b)).toEqual([
      322, 324, 325, 326, 327,
    ]);
    expect([...numerosDoArtigo("Arts. 531, 533 a 537")].sort((a, b) => a - b)).toEqual([
      531, 533, 534, 535, 536, 537,
    ]);
    const ordinal = numerosDoArtigo("Arts. 1º a 13 (atendimento prioritário)");
    expect(ordinal.size).toBe(13);
    expect(ordinal.has(1)).toBe(true);
    expect(ordinal.has(13)).toBe(true);
    expect(numerosDoArtigo("Lei nº 12.153/2009").size).toBe(0);
    expect(numerosDoArtigo("Interpretação de Textos").size).toBe(0);
    expect(numerosDoArtigo("Res. TJSP 963/2025 (eproc)").size).toBe(0);
    expect(numerosDoArtigo("Penas disciplinares (demissão; suspensão de até 90 dias)").size).toBe(0);
  });

  it("Direito Penal: Top 7 só com artigo exato evidenciado; faixa não expande (seção 19)", () => {
    const { top7, cobrados, niveis } = artigosCobradosDaMateria("Direito Penal");
    expect(top7.size).toBe(25);
    expect(cobrados.size).toBe(27);
    for (const n of ["293", "294", "295", "296", "297", "298", "299", "304", "305"]) expect(top7.has(n)).toBe(true);
    // Dentro da faixa 293–305 sem evidência individual: sem estrela
    // (o 295 entrou na ampliação 27/12/2026, Escrevente 2017 Q25).
    for (const n of ["300", "301", "302", "303"]) expect(top7.has(n)).toBe(false);
    for (const n of ["312", "313-A", "315", "316", "317"]) expect(top7.has(n)).toBe(true);
    // 313 e 314 nunca caíram sozinhos: faixa não os estrela.
    expect(top7.has("313")).toBe(false);
    expect(top7.has("314")).toBe(false);
    // Sufixo preservado: 311-A não vira 311.
    expect(top7.has("311-A")).toBe(true);
    expect(top7.has("311")).toBe(false);
    for (const n of ["307", "308", "336", "337", "339", "342", "344", "345", "347", "357"]) expect(top7.has(n)).toBe(true);
    for (const n of ["320", "319"]) {
      expect(top7.has(n)).toBe(false);
      expect(cobrados.has(n)).toBe(true);
      expect(niveis.get(n)).toBe(1);
    }
    for (let n = 322; n <= 327; n++) {
      expect(cobrados.has(String(n))).toBe(false);
      expect(niveis.has(String(n))).toBe(false);
    }
    expect(cobrados.has("359")).toBe(false);
    expect(niveis.get("344")).toBe(5);
    expect(niveis.get("293")).toBe(5);
    expect(niveis.get("312")).toBe(4);
    expect(niveis.get("311-A")).toBe(4);
    expect(niveis.get("307")).toBe(3);
    expect(niveis.get("357")).toBe(3);
    expect(niveis.has("328")).toBe(false);
  });

  it("marca é por lei: número de outra lei não vaza para a lei aberta", () => {
    // Administrativo mistura Improbidade (8.429) e Estatuto (10.261):
    // na lei aberta só entram os artigos dela.
    const improbidade = artigosCobradosDaMateriaNaLei(
      "Direito Administrativo",
      "LEI Nº 8.429/1992",
    );
    expect(improbidade.top7.has("9")).toBe(true);
    expect(improbidade.top7.has("11")).toBe(true);
    expect(improbidade.top7.has("287")).toBe(false);
    const estatuto = artigosCobradosDaMateriaNaLei(
      "Direito Administrativo",
      "Lei nº 10.261/1968",
    );
    // Processo disciplinar (2º) e penas (3º) não têm número no título:
    // os artigos exatos contados marcam no texto do Estatuto.
    for (const n of ["267-B", "282", "283", "287", "311", "314", "321"]) {
      expect(estatuto.top7.has(n)).toBe(true);
    }
    expect(estatuto.top7.has("267")).toBe(false);
    for (const n of []) {
    }
    for (const n of [256, 257, 259, 261, 30, 31, 60, 75]) {
      expect(estatuto.top7.has(String(n))).toBe(true);
    }
    expect(estatuto.top7.has("9")).toBe(false);
    expect(estatuto.top7.has("13")).toBe(false);
    expect(estatuto.niveis.get("287")).toBe(5);
    // Lei sem item contado: nada marcado, nada vazado.
    const outra = artigosCobradosDaMateriaNaLei("Direito Penal", "Lei nº 9.099/1995");
    expect(outra.top7.size).toBe(0);
    expect(outra.cobrados.size).toBe(0);
    expect(mesmaLei("Código Penal (DL 2.848/1940)", "CÓDIGO PENAL")).toBe(true);
    expect(mesmaLei("Código Penal (DL 2.848/1940)", "CÓDIGO DE PROCESSO PENAL")).toBe(false);
    expect(mesmaLei("Lei nº 9.099/1995 (JECrim)", "Lei 9.099/1995")).toBe(true);
    expect(mesmaLei("Lei nº 9.099/1995 (JEC)", "Lei nº 12.153/2009")).toBe(false);
  });

  it("cabeçalho oficial do Planalto casa com a lei contada (filtro Top 7, 25/12/2026)", () => {
    // A lei aberta traz o cabeçalho oficial, com milhar separado e
    // data por extenso — não o formato curto do item contado. Antes,
    // o conjunto vinha vazio e o filtro nem aparecia.
    const improbidade = artigosCobradosDaMateriaNaLei(
      "Direito Administrativo",
      "LEI Nº 8.429, DE 2 DE JUNHO DE 1992",
    );
    expect(improbidade.top7.has("9")).toBe(true);
    expect(improbidade.top7.has("287")).toBe(false);
    const estatuto = artigosCobradosDaMateriaNaLei(
      "Direito Administrativo",
      "LEI Nº 10.261, DE 28 DE OUTUBRO DE 1968",
    );
    expect(estatuto.top7.has("287")).toBe(true);
    expect(estatuto.top7.has("9")).toBe(false);
    const cpc = artigosCobradosDaMateriaNaLei(
      "Direito Processual Civil",
      "LEI Nº 13.105, DE 16 DE MARÇO DE 2015",
    );
    expect(cpc.top7.size).toBeGreaterThan(0);
    const cp = artigosCobradosDaMateriaNaLei(
      "Direito Penal",
      "DECRETO-LEI Nº 2.848, DE 7 DE DEZEMBRO DE 1940",
    );
    expect(cp.top7.has("312")).toBe(true);
    expect(cp.top7.has("1")).toBe(false);
    // Outra lei continua sem vazar número.
    const juizados = artigosCobradosDaMateriaNaLei(
      "Direito Penal",
      "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
    );
    expect(juizados.top7.size).toBe(0);
  });

  it("Legislação Interna e JEFP: tópico sem número marca os artigos exatos", () => {
    const normas = artigosCobradosDaMateriaNaLei(
      "Legislação Interna",
      "Normas da Corregedoria Geral da Justiça",
    );
    for (const n of ["49", "53", "54", "55", "1193", "1197-B", "1220", "1221", "1225", "1238"]) {
      expect(normas.top7.has(n)).toBe(true);
    }
    expect(normas.top7.has("1197")).toBe(false);
    for (const n of [6, 8, 9, 13, 15, 82, 84, 85, 91, 97, 108, 164, 167, 310, 315, 420]) {
      expect(normas.top7.has(String(n))).toBe(true);
    }
    // 182 ficou "Fora" no exemplo contado — não marca.
    expect(normas.cobrados.has("182")).toBe(false);
    expect(normas.niveis.get("54")).toBe(5);
    const res963 = artigosCobradosDaMateriaNaLei("Legislação Interna", "Resolução TJSP nº 963/2025");
    expect(res963.top7.has("11")).toBe(true);
    expect(res963.top7.has("54")).toBe(false);
    const jefp = artigosCobradosDaMateriaNaLei("Direito Processual Civil", "Lei nº 12.153/2009");
    for (const n of [2, 3, 7, 8, 18]) expect(jefp.top7.has(String(n))).toBe(true);
    expect(jefp.top7.has("318")).toBe(false);
  });

  it("Constitucional: Top 7 inclui o art. 92 (raro); Língua Portuguesa não tem números", () => {
    const { top7, cobrados, niveis } = artigosCobradosDaMateria("Direito Constitucional");
    expect(top7.has("5")).toBe(true);
    for (let n = 37; n <= 41; n++) expect(top7.has(String(n))).toBe(true);
    expect(top7.has("12")).toBe(true);
    expect(top7.has("7")).toBe(true);
    expect(top7.has("8")).toBe(true);
    expect(top7.has("92")).toBe(true);
    expect(niveis.get("92")).toBe(3);
    expect(cobrados.has("92")).toBe(true);
    const port = artigosCobradosDaMateria("Língua Portuguesa");
    expect(port.top7.size).toBe(0);
    expect(port.cobrados.size).toBe(0);
    expect(port.niveis.size).toBe(0);
  });

  it("seletor 'Ver só o Top 7': o filtro deixa passar só os artigos do Top 7 (mesma regra do painel)", () => {
    // A regra do painel é: soTop7 && !top7.has(referenciaArtigo(artigo)) → fora.
    const { top7 } = artigosCobradosDaMateria("Direito Penal");
    const passa = (referencia: string) =>
      top7.has(referenciaArtigo({ referencia, texto: "" } as ArtigoIntegral));
    expect(passa("Art. 320")).toBe(false); // cobrado, mas fora do Top 7 (8º)
    expect(passa("Art. 299")).toBe(true); // artigo exato evidenciado
    expect(passa("Art. 295")).toBe(true); // ampliação 27/12/2026: Escrevente 2017 Q25
    expect(passa("Art. 300")).toBe(false); // na faixa, sem evidência individual
    expect(passa("Art. 312")).toBe(true);
    expect(passa("Art. 313")).toBe(false); // nunca caiu sozinho
    expect(passa("Art. 311-A")).toBe(true); // sufixo preservado
    expect(passa("Art. 311")).toBe(false); // 311-A não marca o 311 puro
    expect(passa("Art. 307")).toBe(true); // cobrado, no Top 7 (5º item)
    expect(passa("Art. 357")).toBe(true); // cobrado, no Top 7 (7º item)
    expect(passa("Art. 359")).toBe(false); // nunca cobrado
    expect(passa("Art. 1º")).toBe(false);
  });
});

describe("casamento de matéria ignora caixa e apelidos (chaveMateria)", () => {
  it("\"DIREITO PENAL\" devolve o mesmo Top 7 que \"Direito Penal\" (25 artigos exatos, inclui 339)", () => {
    const canonico = artigosCobradosDaMateria("Direito Penal");
    const caixaAlta = artigosCobradosDaMateria("DIREITO PENAL");
    expect([...caixaAlta.top7].sort()).toEqual([...canonico.top7].sort());
    expect(caixaAlta.top7.size).toBe(25);
    expect(caixaAlta.top7.has("339")).toBe(true);
    expect([...caixaAlta.cobrados].sort()).toEqual([...canonico.cobrados].sort());
    expect(caixaAlta.cobrados.size).toBe(27);
  });

  it("\"DIREITO PENAL\" devolve os mesmos itens e nunca cobrados que \"Direito Penal\"", () => {
    expect(itensDaMateria("DIREITO PENAL")).toEqual(itensDaMateria("Direito Penal"));
    expect(itensDaMateria("DIREITO PENAL")).toHaveLength(10);
    expect(nuncaCobradosDaMateria("DIREITO PENAL")).toEqual(
      nuncaCobradosDaMateria("Direito Penal"),
    );
    expect(nuncaCobradosDaMateria("Direito Penal")).toHaveLength(2);
  });

  it("apelido: \"Português\" casa com \"Língua Portuguesa\"", () => {
    expect(itensDaMateria("Português")).toEqual(itensDaMateria("Língua Portuguesa"));
    expect(itensDaMateria("Português")).toHaveLength(10);
  });
});
describe("nível por posição — Top 7 é um só grupo, estrelas são subconjunto dele", () => {
  it("posição → nível: 1º–2º → 5★, 3º–4º → 4★, 5º–7º → 3★, fora → null", () => {
    expect(nivelTop7PorPosicao(0)).toBe(5);
    expect(nivelTop7PorPosicao(1)).toBe(5);
    expect(nivelTop7PorPosicao(2)).toBe(4);
    expect(nivelTop7PorPosicao(3)).toBe(4);
    expect(nivelTop7PorPosicao(4)).toBe(3);
    expect(nivelTop7PorPosicao(5)).toBe(3);
    expect(nivelTop7PorPosicao(6)).toBe(3);
    expect(nivelTop7PorPosicao(7)).toBeNull();
    expect(nivelTop7PorPosicao(-1)).toBeNull();
  });

  it("fora do Top 7: 2★ se questões ≥ 2 OU provas ≥ 2, senão 1★", () => {
    const item = (questoes: number | undefined, provas: number) =>
      ({ materia: "Direito Penal", bloco: "BLOCO II", lei: "x", artigo: "Art. 1", resumo: "x", provas, questoes }) as Parameters<typeof nivelForaTop7>[0];
    expect(nivelForaTop7(item(2, 1))).toBe(2);
    expect(nivelForaTop7(item(1, 2))).toBe(2);
    expect(nivelForaTop7(item(3, 5))).toBe(2);
    expect(nivelForaTop7(item(1, 1))).toBe(1);
    expect(nivelForaTop7(item(undefined, 1))).toBe(1);
    expect(nivelForaTop7(item(0, 0))).toBe(1);
  });

  it("nivelEstrelaDoItem combina posição e regra fora do Top 7", () => {
    const item = (questoes: number | undefined, provas: number) =>
      ({ materia: "Direito Penal", bloco: "BLOCO II", lei: "x", artigo: "Art. 1", resumo: "x", provas, questoes }) as Parameters<typeof nivelEstrelaDoItem>[0];
    expect(nivelEstrelaDoItem(item(1, 1), 0)).toBe(5);
    expect(nivelEstrelaDoItem(item(1, 1), 3)).toBe(4);
    expect(nivelEstrelaDoItem(item(1, 1), 6)).toBe(3);
    expect(nivelEstrelaDoItem(item(1, 1), 7)).toBe(1);
    expect(nivelEstrelaDoItem(item(1, 2), 7)).toBe(2);
    expect(nivelEstrelaDoItem(item(2, 1), 9)).toBe(2);
  });

  it("5★ e 4★ também SÃO Top 7, não um grupo separado", () => {
    // O 1º item (5★) e o 3º item (4★) estão no Top 7 — a estrela não
    // cria outro grupo: o conjunto é um só, do 1º ao 7º lugar.
    const penal = itensDaMateria("Direito Penal");
    expect(ehTop7(penal[0]!)).toBe(true);
    expect(nivelEstrelaDoItem(penal[0]!, 0)).toBe(5);
    expect(ehTop7(penal[2]!)).toBe(true);
    expect(nivelEstrelaDoItem(penal[2]!, 2)).toBe(4);
    expect(top7DaMateria("Direito Penal")).toHaveLength(7);
  });
});

describe("conjunto Top 7 por matéria — acréscimos verificados (lado VUNESP)", () => {
  it("Administrativo acrescenta os arts. 9 e 11 da Lei 8.429 (1º item, 5★ — correção 05/12/2026)", () => {
    // Correção 05/12/2026: com as contagens preenchidas (arts. 9º/11:
    // 10 questões em 7 provas; Processo disciplinar: 8 em 4), os arts.
    // 9º/11 sobem de 6º (3★) para 1º (5★) e os arts. 60/75 caem de 1º
    // (5★) para 6º (3★).
    const { top7, niveis } = artigosCobradosDaMateria("Direito Administrativo");
    expect(top7.has("9")).toBe(true);
    expect(top7.has("11")).toBe(true);
    expect(niveis.get("9")).toBe(5);
    expect(niveis.get("11")).toBe(5);
    expect(niveis.get("60")).toBe(3);
  });

  it("Administrativo corrigido (05/12/2026): ordem por questões contadas", () => {
    // Contagens preenchidas a partir das provas contadas (Escrevente
    // 2018, 2021, 2023-05-28, 2024-09-08, reaplicação 2024-11-24 e
    // 2025 + Oficial 2024): arts. 9º/11 10q/7p; Processo 8q/4p; Penas
    // 6q/3p; Representação 4q/4p; Reintegração 3q/3p; arts. 60/75 2q/1p;
    // art. 13, art. 16, art. 3º, art. 10 e art. 23 1q/1p cada.
    expect(top7DaMateria("Direito Administrativo").map((i) => i.artigo)).toEqual([
      "Arts. 9º e 11 (atos de improbidade)",
      "Processo disciplinar (procedimento, testemunhas, recursos e revisão)",
      "Penas disciplinares (demissão; suspensão de até 90 dias)",
      "Representação, indisponibilidade de bens e acordo de não persecução",
      "Provimento derivado — Reintegração (absolvição criminal por negativa de autoria)",
      "Arts. 60 e 75 (exercício e afastamento)",
      "Art. 13 (declaração de bens)",
    ]);
  });

  it("Processo Civil corrigido (05/12/2026): ordem por questões contadas", () => {
    // Ampliação 27/12/2026 (Escrevente 2017 + Oficial 2023): JEC
    // 9q/9p; atos 9q/8p; recursos 8q/8p; procedimento comum 8q/7p
    // (sem acréscimo); tutela 6q/6p; sujeitos 5q/5p; JEFP 5q/5p;
    // art. 382, §2º 1q/1p (fora do Top 7). A ordem do app é questões
    // e depois provas — dentro do Top 7 a posição interna muda.
    expect(top7DaMateria("Direito Processual Civil").map((i) => i.artigo)).toEqual([
      "Juizados Especiais Cíveis — Procedimento (Lei 9.099/1995, arts. 3º a 19)",
      "Atos processuais — Citação, intimação e prazos (arts. 188 a 275)",
      "Recursos — Apelação, agravo interno e embargos de declaração (arts. 994 a 1026)",
      "Procedimento comum — Petição, julgamento e cumprimento de sentença (arts. 318 a 538)",
      "Tutela provisória — Tutela de urgência e da evidência (arts. 294 a 311)",
      "Sujeitos do processo — Impedimento e suspeição (arts. 144 a 155)",
      "Juizados Especiais da Fazenda Pública — Procedimento (Lei 12.153/2009)",
    ]);
  });

  it("Penal acrescenta 307, 308 e 311-A (sufixo preservado)", () => {
    const { top7 } = artigosCobradosDaMateria("Direito Penal");
    expect(top7.has("307")).toBe(true);
    expect(top7.has("308")).toBe(true);
    expect(top7.has("311-A")).toBe(true);
    expect(top7.has("311")).toBe(false);
    expect(top7.size).toBe(25);
  });

  it("Constitucional acrescenta o art. 92", () => {
    const { top7 } = artigosCobradosDaMateria("Direito Constitucional");
    expect(top7.has("92")).toBe(true);
  });

  it("CPP: faixa processual não expande o filtro — só artigo exato evidenciado (seção 19)", () => {
    const { top7, niveis } = artigosCobradosDaMateria("Direito Processual Penal");
    // Antes: 236 números pela faixa. Ampliação 27/12/2026: 40
    // artigos exatos (entram 61, 62, 261, 353, 406, 616 e 622).
    expect(top7.size).toBe(40);
    for (const n of ["394", "395", "396", "397", "403", "406", "414", "421", "447", "448", "452", "367"]) expect(top7.has(n)).toBe(true);
    for (const n of ["61", "62", "261", "263", "265", "266", "274", "353", "581", "600", "616", "621", "622", "630", "654"]) expect(top7.has(n)).toBe(true);
    // Dentro das faixas sem evidência individual: sem estrela.
    for (const n of ["400", "500", "262", "264", "267", "574", "575", "667"]) expect(top7.has(n)).toBe(false);
    expect(niveis.get("274")).toBe(3);
    expect(niveis.get("394")).toBe(5);
  });

  it("CPC: faixa não expande; 144–155 só nos artigos exatos (seção 19)", () => {
    const { top7, niveis } = artigosCobradosDaMateria("Direito Processual Civil");
    // Ampliação 27/12/2026: entram 154, 219, 255 e 1.001 (38→42).
    expect(top7.size).toBe(42);
    for (const n of ["144", "145", "148", "152", "154", "155", "219", "255", "1001"]) {
      expect(top7.has(n)).toBe(true);
    }
    for (const n of ["144", "145", "148", "152", "154", "155"]) {
      expect(niveis.get(n)).toBe(3);
    }
    for (const n of ["146", "147", "149", "150", "151", "153", "318", "538", "994", "1026"]) {
      if (n === "1026") continue;
      expect(top7.has(n)).toBe(false);
    }
    expect(top7.has("1026")).toBe(true);
  });
});

describe("ordem corrigida do Top 7 (05/12/2026) — contagem questão por questão", () => {
  it("Direito Processual Penal: 394–497 no topo; art. 274 por último", () => {
    // Ampliação 27/12/2026: procedimento 15q/9p; JECrim e citação
    // 8q/8p; impedimento 7q/7p; recursos 7q/5p; acusado 5q/5p;
    // art. 274 1q/1p. Ordem do app: questões, depois provas.
    expect(top7DaMateria("Direito Processual Penal").map((i) => i.artigo)).toEqual([
      "Procedimento comum e Tribunal do Júri — Procedimento ordinário e sumário, júri e pronúncia (arts. 394 a 497)",
      "Juizados Especiais Criminais — Transação penal, suspensão condicional do processo e composição dos danos (Lei 9.099/1995, arts. 60 a 83, 88 e 89)",
      "Atos de comunicação — Citação e intimação do acusado (arts. 351 a 372)",
      "Sujeitos do processo — Impedimento e suspeição do juiz (arts. 251 a 258)",
      "Recursos e ações de impugnação — Recursos, revisão criminal e habeas corpus (arts. 574 a 667)",
      "Sujeitos do processo — Acusado e defensor (arts. 261 a 267)",
      "Sujeitos do processo — Suspeição estendida aos serventuários (art. 274)",
    ]);
  });

  it("Direito Constitucional: art. 5º, arts. 37–41, art. 12, art. 7º, art. 8º, art. 92", () => {
    const top7 = top7DaMateria("Direito Constitucional");
    expect(top7.map((i) => i.artigo)).toEqual([
      "Direitos e Garantias Fundamentais — Direitos e deveres individuais e coletivos (art. 5º)",
      "Administração Pública e servidores (arts. 37 a 41)",
      "Direitos da Nacionalidade (art. 12)",
      "Direitos Sociais — Direitos dos trabalhadores (art. 7º)",
      "Direitos Sociais — Sindicatos (art. 8º)",
      "Poder Judiciário — Órgãos do Poder Judiciário (art. 92)",
    ]);
    expect(top7.map((i) => i.questoes)).toEqual([20, 17, 7, 6, 2, 1]);
  });

  it("Legislação Interna: Sistema no topo; Res. 963 fecha o Top 7", () => {
    expect(top7DaMateria("Legislação Interna").map((i) => i.artigo)).toEqual([
      "Normas da Corregedoria — Sistema Informatizado Oficial e processo eletrônico",
      "Normas da Corregedoria — Correições — Correição ordinária (1 vez por ano)",
      "Normas da Corregedoria — Escrituração e ordem dos serviços",
      "Normas da Corregedoria — Consulta e carga dos autos; movimentação e conclusão",
      "Normas da Corregedoria — Mandados judiciais",
      "Normas da Corregedoria — Apuração preliminar e sindicância",
      "Res. TJSP 963/2025 (eproc)",
    ]);
    const sistema = itensDaMateria("Legislação Interna")[0]!;
    expect(sistema.questoes).toBe(11);
    expect(sistema.provas).toBe(6);
  });

  it("Estatuto da PcD: atendimento prioritário (6q) e trabalho (2q)", () => {
    const top7 = top7DaMateria("Estatuto da Pessoa com Deficiência");
    expect(top7.map((i) => i.artigo)).toEqual([
      "Estatuto da Pessoa com Deficiência — Atendimento prioritário (arts. 1º a 13)",
      "Estatuto da Pessoa com Deficiência — Direito ao trabalho (arts. 34 a 38)",
    ]);
    expect(top7.map((i) => i.questoes)).toEqual([6, 2]);
  });

  it("Matemática: Porcentagem, Média, Razão, Geometria, Sistema, Tabelas, Regra de três; Operações fora", () => {
    expect(top7DaMateria("Matemática").map((i) => i.artigo)).toEqual([
      "Porcentagem e juros simples",
      "Média aritmética simples e ponderada",
      "Razão e proporção",
      "Geometria (Pitágoras, área e volume)",
      "Sistema de equações do 1º grau",
      "Tabelas e gráficos",
      "Regra de três simples e composta",
    ]);
    const itens = itensDaMateria("Matemática");
    expect(itens).toHaveLength(8);
    expect(itens[7]!.artigo).toBe("Operações com números reais e equação do 1º grau");
    expect(itens[7]!.questoes).toBe(1);
  });
});

describe("mapa de cores por nível e selo TOP 7", () => {
  it("COR_ESTRELA: 5★ vermelho, 4★ preto (claro no escuro), 3★ dourado, 1–2★ azul claro", () => {
    expect(COR_ESTRELA[5]).toMatch(/red/);
    expect(COR_ESTRELA[4]).toMatch(/black/);
    expect(COR_ESTRELA[4]).toMatch(/dark:\S*white/);
    expect(COR_ESTRELA[3]).toMatch(/yellow/);
    expect(COR_ESTRELA[2]).toMatch(/sky/);
    expect(COR_ESTRELA[1]).toBe(COR_ESTRELA[2]);
    expect(Object.keys(COR_ESTRELA).sort()).toEqual(["1", "2", "3", "4", "5"]);
  });

  it("TOP7_LEITURA = 7 e a condição do selo cobre os 7 primeiros itens", () => {
    // Afirmação via camada de dados: o painel marca o selo TOP 7 quando
    // `indice < TOP7_LEITURA`. Não há harness de teste de componente
    // neste repo para afirmar o selo renderizado — ver relatório.
    expect(TOP7_LEITURA).toBe(7);
    const itens = itensDaMateria("Direito Penal");
    expect(itens.filter((_, indice) => indice < TOP7_LEITURA)).toHaveLength(7);
    expect(itens.filter((_, indice) => indice < TOP7_LEITURA)).toEqual(top7DaMateria("Direito Penal"));
  });
});

describe("rótulo honesto da seção de leitura (14/12/2026)", () => {
  it("matéria jurídica mantém 'Artigos cobrados desta lei' e coluna 'Artigo'", () => {
    for (const materia of [
      "Direito Constitucional",
      "Direito Administrativo",
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Processual Civil",
      "Legislação Interna",
      "Estatuto da Pessoa com Deficiência",
    ]) {
      expect(ehMateriaJuridica(materia)).toBe(true);
      expect(rotulosSecaoLeitura(materia)).toEqual({
        titulo: "Artigos cobrados desta lei — leia só isto",
        coluna: "Artigo",
      });
    }
  });

  it("matéria não jurídica mostra 'Assuntos mais cobrados do edital' e coluna 'Assunto'", () => {
    for (const materia of [
      "Língua Portuguesa",
      "Raciocínio Lógico",
      "Matemática",
      "Noções de Informática",
      "Atualidades",
    ]) {
      expect(ehMateriaJuridica(materia)).toBe(false);
      expect(rotulosSecaoLeitura(materia)).toEqual({
        titulo: "Assuntos mais cobrados do edital — leia só isto",
        coluna: "Assunto",
      });
    }
  });
});

describe("lista só da matéria selecionada, sem mistura (14/12/2026)", () => {
  it("itensDaMateria devolve só itens da própria matéria, nas 12 do edital", () => {
    for (const materia of MATERIAS_EDTAL) {
      const itens = itensDaMateria(materia);
      expect(itens.length).toBeGreaterThan(0);
      expect(itens.every((i) => i.materia === materia)).toBe(true);
    }
  });

  it("trocar a matéria troca a lista: Português não traz artigo de Penal e vice-versa", () => {
    const portugues = itensDaMateria("Língua Portuguesa").map((i) => i.artigo);
    const penal = itensDaMateria("Direito Penal").map((i) => i.artigo);
    expect(portugues).toContain("Interpretação de Textos");
    expect(penal).not.toContain("Interpretação de Textos");
    expect(portugues.some((a) => penal.includes(a))).toBe(false);
  });
});

describe("três partes da tela Leis: Leis, Áreas básicas e Redação (14/12/2026)", () => {
  it("as 12 matérias do edital se separam em 7 de lei e 5 básicas, sem mistura", () => {
    const grupos = agruparMateriasPorParte(MATERIAS_EDTAL);
    expect(grupos.leis).toEqual([
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Processual Civil",
      "Direito Constitucional",
      "Direito Administrativo",
      "Legislação Interna",
      "Estatuto da Pessoa com Deficiência",
    ]);
    expect(grupos.basicas).toEqual([
      "Língua Portuguesa",
      "Matemática",
      "Noções de Informática",
      "Raciocínio Lógico",
      "Atualidades",
    ]);
    expect(grupos.redacao).toEqual([]);
  });

  it("redação do edital entra na parte própria, não em Português", () => {
    expect(parteDaMateria("Redação")).toBe("redacao");
    expect(parteDaMateria("Prova Discursiva")).toBe("redacao");
    const grupos = agruparMateriasPorParte([...MATERIAS_EDTAL, "Redação"]);
    expect(grupos.redacao).toEqual(["Redação"]);
    expect(grupos.basicas).not.toContain("Redação");
  });

  it("matéria nova de outro edital é classificada na entrada", () => {
    // PC PE: Contabilidade e Estatística são básicas; legislação é lei.
    expect(parteDaMateria("Contabilidade Geral")).toBe("basicas");
    expect(parteDaMateria("Estatística")).toBe("basicas");
    expect(parteDaMateria("Legislação de Pernambuco")).toBe("leis");
    expect(rotulosSecaoLeitura("Contabilidade Geral").coluna).toBe("Assunto");
  });

  it("agrupar não repete matéria e mantém a ordem do edital", () => {
    const grupos = agruparMateriasPorParte([
      "Língua Portuguesa",
      "Direito Penal",
      "Língua Portuguesa",
    ]);
    expect(grupos.basicas).toEqual(["Língua Portuguesa"]);
    expect(grupos.leis).toEqual(["Direito Penal"]);
  });
});

describe("Lei 9.099/1995 — filtro Top 7 exato por matéria (classificação 25/12/2026)", () => {
  it("Processual Civil: filtro da 9.099 = exatamente {3, 8, 9, 12, 13, 16, 19}", () => {
    for (const nome of [
      "Lei nº 9.099/1995 (JEC)",
      "Lei nº 9.099/1995",
      "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
      "Juizados Especiais Cíveis e Criminais — Lei nº 9.099/1995",
    ]) {
      const { top7, cobrados } = artigosCobradosDaMateriaNaLei("Direito Processual Civil", nome);
      expect([...top7].sort((a, b) => Number(a) - Number(b))).toEqual([
        "3",
        "8",
        "9",
        "12",
        "13",
        "16",
        "19",
      ]);
      expect([...cobrados].sort((a, b) => Number(a) - Number(b))).toEqual([
        "3",
        "8",
        "9",
        "12",
        "13",
        "16",
        "19",
      ]);
      for (const fora of ["14", "30", "32", "48"]) expect(top7.has(fora)).toBe(false);
    }
  });

  it("Processual Penal: filtro da 9.099 = exatamente {60, 61, 62, 66, 74, 82, 89} (61 e 62 da ampliação 27/12/2026)", () => {
    const { top7 } = artigosCobradosDaMateriaNaLei(
      "Direito Processual Penal",
      "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
    );
    expect([...top7].sort((a, b) => Number(a) - Number(b))).toEqual([
      "60",
      "61",
      "62",
      "66",
      "74",
      "82",
      "89",
    ]);
    for (const fora of ["63", "69", "76", "83", "88"]) {
      expect(top7.has(fora)).toBe(false);
    }
  });

  it("CPC e CPP não recebem artigo da 9.099, e a 9.099 não recebe artigo do código", () => {
    const cpc = artigosCobradosDaMateriaNaLei(
      "Direito Processual Civil",
      "Código de Processo Civil (Lei 13.105/2015)",
    );
    for (const n of ["3", "8", "9", "12", "13", "16", "19"]) expect(cpc.top7.has(n)).toBe(false);
    const cpp = artigosCobradosDaMateriaNaLei(
      "Direito Processual Penal",
      "Código de Processo Penal (DL 3.689/1941)",
    );
    for (const n of ["60", "61", "62", "66", "74", "82", "89"]) expect(cpp.top7.has(n)).toBe(false);
    // E a faixa do código não entra na lei aberta 9.099.
    const jec = artigosCobradosDaMateriaNaLei("Direito Processual Civil", "Lei nº 9.099/1995");
    for (const n of ["144", "212", "300", "311", "382", "1026"]) {
      expect(jec.top7.has(n)).toBe(false);
    }
  });

  it("resumo do JECrim não promete o art. 76 e exemplo do JEC traz a letra/ressalva de 2018", () => {
    const jecrim = itensDaMateria("Direito Processual Penal").find((i) =>
      i.lei.includes("9.099"),
    )!;
    expect(jecrim.resumo).not.toContain("art. 76");
    expect(jecrim.resumo).toContain("art. 60");
    expect(jecrim.resumo).toContain("art. 89");
    const jec = itensDaMateria("Direito Processual Civil").find((i) => i.lei.includes("9.099"))!;
    expect(jec.exemplo).toContain("2018 Q39, gabarito C no caderno (oficial 2018 não localizado)");
    expect(jec.exemplo).not.toContain("gabarito OSCIP");
    // Evidência auditada do art. 3º, IV: 2024-09-08 Q43, gab. C (V1) —
    // prova + gabarito oficial, não Q39 gab. E.
    expect(jec.exemplo).toContain("2024-09-08 Q43, gabarito C na Versão 1 (art. 3º, IV");
    expect(jec.exemplo).not.toContain("Q39, gabarito E");
  });
});

describe("ampliação do acervo e recontagem (27/12/2026) — Escrevente 2017 + Oficial 2023", () => {
  const item = (materia: string, trecho: string) =>
    itensDaMateria(materia).find((i) => i.artigo.includes(trecho))!;
  const qp = (materia: string, trecho: string) => {
    const i = item(materia, trecho);
    return [i.questoes, i.provas];
  };

  it("contagens questões/provas do documento de recontagem, matéria por matéria", () => {
    // Processual Civil
    expect(qp("Direito Processual Civil", "Procedimento comum")).toEqual([8, 7]);
    expect(qp("Direito Processual Civil", "Juizados Especiais Cíveis")).toEqual([9, 9]);
    expect(qp("Direito Processual Civil", "Recursos —")).toEqual([8, 8]);
    expect(qp("Direito Processual Civil", "Atos processuais")).toEqual([9, 8]);
    expect(qp("Direito Processual Civil", "Tutela provisória")).toEqual([6, 6]);
    expect(qp("Direito Processual Civil", "Fazenda Pública")).toEqual([5, 5]);
    expect(qp("Direito Processual Civil", "Impedimento e suspeição (arts. 144")).toEqual([5, 5]);
    // Processual Penal
    expect(qp("Direito Processual Penal", "Tribunal do Júri")).toEqual([15, 9]);
    expect(qp("Direito Processual Penal", "Impedimento e suspeição do juiz")).toEqual([7, 7]);
    expect(qp("Direito Processual Penal", "Juizados Especiais Criminais")).toEqual([8, 8]);
    expect(qp("Direito Processual Penal", "Citação e intimação")).toEqual([8, 8]);
    expect(qp("Direito Processual Penal", "Recursos e ações")).toEqual([7, 5]);
    expect(qp("Direito Processual Penal", "Acusado e defensor")).toEqual([5, 5]);
    expect(qp("Direito Processual Penal", "Suspeição estendida")).toEqual([1, 1]);
    // Constitucional
    expect(qp("Direito Constitucional", "art. 5º")).toEqual([20, 8]);
    expect(qp("Direito Constitucional", "arts. 37 a 41")).toEqual([17, 8]);
    expect(qp("Direito Constitucional", "art. 12")).toEqual([7, 6]);
    expect(qp("Direito Constitucional", "art. 7º")).toEqual([6, 6]);
    expect(qp("Direito Constitucional", "art. 8º")).toEqual([2, 2]);
    expect(qp("Direito Constitucional", "art. 92")).toEqual([1, 1]);
    // Penal
    expect(qp("Direito Penal", "Falsidade documental")).toEqual([12, 8]);
    expect(qp("Direito Penal", "Administração da Justiça (arts. 339")).toEqual([9, 8]);
    expect(qp("Direito Penal", "Funcionário contra a Administração (arts. 312")).toEqual([7, 7]);
    // Administrativo
    expect(qp("Direito Administrativo", "Arts. 9º e 11")).toEqual([13, 9]);
    expect(qp("Direito Administrativo", "Processo disciplinar")).toEqual([9, 5]);
    expect(qp("Direito Administrativo", "Penas disciplinares")).toEqual([7, 4]);
    expect(qp("Direito Administrativo", "Representação, indisponibilidade")).toEqual([6, 5]);
    expect(qp("Direito Administrativo", "Arts. 60 e 75")).toEqual([3, 2]);
    expect(qp("Direito Administrativo", "Art. 13 (declaração")).toEqual([2, 2]);
    // Legislação Interna
    expect(qp("Legislação Interna", "Sistema Informatizado")).toEqual([11, 6]);
    expect(qp("Legislação Interna", "Correições")).toEqual([5, 5]);
    expect(qp("Legislação Interna", "Escrituração")).toEqual([5, 4]);
    // Atualidades (recontagem 27/12/2026): 13/9/3/3 nos 28 contados.
    expect(qp("Atualidades", "Internacional")).toEqual([13, 7]);
    expect(qp("Atualidades", "Política nacional")).toEqual([9, 6]);
    expect(qp("Atualidades", "Saúde")).toEqual([3, 2]);
    expect(qp("Atualidades", "Ciência e tecnologia")).toEqual([3, 2]);
  });

  it("filtro Top 7 mostra todos os artigos identificados novos, lei por lei", () => {
    const casos: [string, string, string[]][] = [
      ["Direito Processual Penal", "Lei nº 9.099/1995", ["61", "62"]],
      ["Direito Processual Civil", "Código de Processo Civil (Lei 13.105/2015)", ["154", "219", "255", "1001", "1021"]],
      ["Direito Processual Penal", "Código de Processo Penal (DL 3.689/1941)", ["253", "261", "353", "406", "616", "622"]],
      ["Direito Penal", "Código Penal (DL 2.848/1940)", ["295", "312", "342"]],
      ["Direito Administrativo", "Lei nº 8.429/1992", ["9", "13", "15"]],
      ["Direito Administrativo", "Lei nº 10.261/1968", ["57", "245", "248", "266"]],
      ["Legislação Interna", "Normas da Corregedoria Geral da Justiça", ["92", "1224", "1237", "1238"]],
    ];
    for (const [materia, lei, artigos] of casos) {
      const { top7 } = artigosCobradosDaMateriaNaLei(materia, lei);
      for (const n of artigos) expect(top7.has(n), `${lei} art. ${n}`).toBe(true);
    }
  });

  it("lacunas nomeadas no exemplo, sem inventar questão nem gabarito", () => {
    const sistema = item("Legislação Interna", "Sistema Informatizado");
    expect(sistema.exemplo).toContain("sem artigo identificado e não somaram");
    const representacao = item("Direito Administrativo", "Representação, indisponibilidade");
    expect(representacao.exemplo).toContain("redação anterior à Lei 14.230/2021");
    expect(representacao.exemplo).toContain("não constam no documento de recontagem");
    const jecrim = item("Direito Processual Penal", "Juizados Especiais Criminais");
    expect(jecrim.exemplo).toContain("arts. 61 e 62, caput — números das questões não constam");
    // Nenhum gabarito atribuído às questões novas sem gabarito no documento.
    expect(item("Direito Processual Civil", "Tutela provisória").exemplo).toContain(
      "Escrevente 2017 Q41 (art. 311, II",
    );
    expect(item("Direito Processual Civil", "Tutela provisória").exemplo).not.toContain("2017 Q41, gab");
  });
});

describe("filtro Top 7 — Administrativo e Legislação Interna completos (27/12/2026)", () => {
  const ordenados = (conjunto: Set<string>) =>
    [...conjunto].sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b));

  it("Lei 8.429/1992: filtro mostra todos os artigos identificados do Top 7", () => {
    const { top7, cobrados } = artigosCobradosDaMateriaNaLei(
      "Direito Administrativo",
      "LEI Nº 8.429, DE 2 DE JUNHO DE 1992",
    );
    expect(ordenados(top7)).toEqual(["1", "2", "7", "8", "9", "11", "12", "13", "15", "16", "17"]);
    // Fora do Top 7, cobrados sem estrela de Top 7: art. 10 e art. 23.
    expect(cobrados.has("10")).toBe(true);
    expect(cobrados.has("23")).toBe(true);
    expect(top7.has("10")).toBe(false);
    expect(top7.has("23")).toBe(false);
  });

  it("Lei 10.261/1968: filtro mostra todos os artigos identificados do Top 7", () => {
    const { top7, cobrados } = artigosCobradosDaMateriaNaLei(
      "Direito Administrativo",
      "LEI Nº 10.261, DE 28 DE OUTUBRO DE 1968",
    );
    expect(ordenados(top7)).toEqual([
      "30", "31", "57", "60", "75", "245", "248", "256", "257", "259", "261",
      "266", "267-B", "282", "283", "287", "311", "314", "321",
    ]);
    // Art. 3º cobrado fora do Top 7; art. 267 puro não herda o 267-B.
    expect(cobrados.has("3")).toBe(true);
    expect(top7.has("3")).toBe(false);
    expect(top7.has("267")).toBe(false);
  });

  it("Normas da Corregedoria: filtro mostra todos os 29 artigos identificados", () => {
    const { top7, cobrados } = artigosCobradosDaMateriaNaLei(
      "Legislação Interna",
      "Normas da Corregedoria Geral da Justiça",
    );
    expect(ordenados(top7)).toEqual([
      "6", "8", "9", "13", "15", "49", "53", "54", "55", "82", "84", "85", "91",
      "92", "97", "108", "164", "167", "310", "315", "420", "1193", "1197-B",
      "1220", "1221", "1224", "1225", "1237", "1238",
    ]);
    expect(top7.size).toBe(29);
    // Art. 182 ficou fora da contagem; 1197 puro não herda o 1197-B.
    expect(cobrados.has("182")).toBe(false);
    expect(top7.has("1197")).toBe(false);
  });

  it("Normas da Corregedoria: filtro visível mostra 29/29, com o art. 108 revogado", () => {
    const { top7, cobrados } = artigosCobradosDaMateriaNaLei(
      "Legislação Interna",
      "Normas da Corregedoria Geral da Justiça",
    );
    // Texto oficial do art. 108 (cobrado em 2021 Q63, revogado pelo
    // Provimento CG nº 27/2023); os demais entram vigentes.
    const artigos = [...top7].map((ref) => ({
      referencia: `Art. ${ref}`,
      texto:
        ref === "108"
          ? "Os mandados que devam ser cumpridos pelos oficiais de justiça serão distribuídos, na forma regulada pela Corregedoria Geral da Justiça, aos que estiverem lotados ou à disposição das respectivas comarcas ou varas. (Revogado pelo Provimento CG Nº 27/2023)"
          : "Texto vigente do artigo cobrado nas Normas da Corregedoria.",
      paragrafos:
        ref === "108"
          ? [
              "Parágrafo único. Os mandados de prisão não serão entregues aos oficiais de justiça, mas encaminhados ao Instituto de Identificação Ricardo Gumbleton Daunt - IIRGD. (Revogado pelo Provimento CG Nº 27/2023)",
            ]
          : [],
    }));
    const visiveis = limparRevogadosDaLeitura(artigos, cobrados).filter((a) =>
      cobrados.has(referenciaArtigo(a)),
    );
    expect(ordenados(new Set(visiveis.map(referenciaArtigo)))).toEqual(ordenados(top7));
    expect(visiveis).toHaveLength(29);
    const art108 = visiveis.find((a) => referenciaArtigo(a) === "108");
    expect(art108?.paragrafos[0]).toContain("IIRGD");
  });

  it("Res. 850 e Regimento: artigos cobrados identificados, fora do Top 7; LC 1.111 segue lacuna", () => {
    const res850 = artigosCobradosDaMateriaNaLei("Legislação Interna", "Resolução TJSP nº 850/2021");
    expect(ordenados(res850.cobrados)).toEqual(["3", "8"]);
    expect(res850.top7.size).toBe(0);
    expect(res850.niveis.get("8")).toBe(1);
    const regimento = artigosCobradosDaMateriaNaLei("Legislação Interna", "Regimento Interno do TJSP");
    expect(ordenados(regimento.cobrados)).toEqual(["134"]);
    expect(regimento.top7.size).toBe(0);
    const lc = artigosCobradosDaMateriaNaLei("Legislação Interna", "Lei Complementar nº 1.111/2010");
    expect(lc.top7.size).toBe(0);
    expect(lc.cobrados.size).toBe(0);
    const res963 = artigosCobradosDaMateriaNaLei("Legislação Interna", "Resolução TJSP nº 963/2025");
    expect(ordenados(res963.top7)).toEqual(["11"]);
  });
});
