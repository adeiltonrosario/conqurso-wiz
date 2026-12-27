import { describe, expect, it } from "vitest";
import {
  contarClassificacaoIncisosVunesp,
  contarIncisosCobrados,
  evidenciasIncisosDoArtigo,
  incisosCobradosDoArtigo,
  incisosCobradosPorParagrafo,
  incisosTreinadosVarianteDoArtigo,
  marcacaoCobradosPorParagrafo,
  paragrafosCobradosDoArtigo,
  resolverLeiIncisos,
  temIncisosCobrados,
} from "./incisos-cobrados";
import { lerVadeMecum, referenciaArtigo } from "./vademecum";
import { artigosCobradosDaMateriaNaLei } from "./leis-resumidas";

const CF = "Constituição Federal de 1988";
const CP = "Código Penal (DL 2.848/1940)";
const CPC = "Código de Processo Civil (Lei 13.105/2015)";
const CPP = "Código de Processo Penal (DL 3.689/1941)";
const IMPROBIDADE = "Lei nº 8.429/1992 (Improbidade Administrativa)";
const ESTATUTO_SP = "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)";
const PCD = "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)";
const JEC = "Lei nº 9.099/1995 (JEC)";
const NORMAS = "Normas da Corregedoria Geral da Justiça (TJSP)";
const PROC_CIVIL = "Direito Processual Civil";
const PROC_PENAL = "Direito Processual Penal";

describe("incisosCobradosDoArtigo — contagens reconciliadas com o arquivo-fonte", () => {
  it("seção 19 + Top 7 27/12/2026 + ampliação do acervo: 86 incisos com estrela; variante e sem evidência separados", () => {
    // 75 + 8 de Administrativo + 3 das Normas da Corregedoria
    // (Top 7 Adm/Interna/Atualidades, 27/12/2026).
    expect(contarIncisosCobrados()).toEqual({ incisos: 86, artigos: 45, leis: 9 });
    expect(contarClassificacaoIncisosVunesp()).toEqual({
      mantidosOriginal: 86,
      treinadosVariante: 13,
      semEvidenciaVunesp: 33,
      paragrafosSemEvidenciaVunesp: 2,
      preservadosOutraBanca: 24,
    });
  });

  it("conta por lei só a original VUNESP; lei de outra banca não vaza", () => {
    const porLei = (lei: string, materia?: string) => {
      let total = 0;
      for (let n = 1; n <= 1100; n++)
        total += incisosCobradosDoArtigo(lei, n, "VUNESP", materia).length;
      return total;
    };
    expect(porLei(CF)).toBe(37);
    expect(porLei(CP)).toBe(1);
    expect(porLei(CPC)).toBe(14);
    expect(porLei(CPP)).toBe(9);
    expect(porLei("Lei 7.210/1984")).toBe(0);
    expect(porLei("Lei 8.069/1990")).toBe(0);
    expect(porLei(IMPROBIDADE)).toBe(8);
    expect(porLei(ESTATUTO_SP)).toBe(10);
    expect(porLei(NORMAS)).toBe(3);
    expect(porLei("Lei 11.370/2009")).toBe(0);
    expect(porLei("Lei 12.209/2011")).toBe(0);
    expect(porLei(PCD)).toBe(0);
    // Lei 9.099: 3 incisos, só na matéria da evidência (Processual Civil).
    expect(porLei(JEC, PROC_CIVIL)).toBe(3);
    expect(porLei(JEC, PROC_PENAL)).toBe(0);
    expect(porLei(JEC)).toBe(0);
  });

  it("nenhum rótulo de inciso se repete dentro do mesmo artigo", () => {
    const leis = [CF, CP, CPC, CPP, "Lei 7.210/1984", "Lei 8.069/1990", IMPROBIDADE, ESTATUTO_SP, "Lei 11.370/2009", "Lei 12.209/2011", PCD, JEC];
    for (const lei of leis) {
      for (let n = 1; n <= 1100; n++) {
        const rotulos = incisosCobradosDoArtigo(lei, n, "VUNESP", PROC_CIVIL);
        expect(new Set(rotulos).size).toBe(rotulos.length);
      }
    }
  });
});

describe("incisosCobradosDoArtigo — amostras", () => {
  it("CF art. 5º: estrela só na original; variante separada sem estrela", () => {
    expect(incisosCobradosDoArtigo(CF, 5)).toContain("XI"); // Top 7 Constitucional 27/12/2026 ampliou os provados
    expect(incisosTreinadosVarianteDoArtigo(CF, 5)).toEqual([
      "X",
      "XXXVIII, a–c",
      "XLV",
      "XLVII, c",
      "LXVIII",
      "LXIX",
    ]);
    expect(evidenciasIncisosDoArtigo(CF, 5)[0]).toEqual({
      rotulo: "XI",
      evidencia: "Escrevente 2025 Q31, gab. E",
    });
    // Outra banca não herda a estrela VUNESP.
    expect(incisosCobradosDoArtigo(CF, 5, "Cebraspe")).toEqual([]);
    expect(incisosCobradosDoArtigo(CF, 5, "FCC")).toEqual([]);
  });

  it("CP art. 312: só caput nas questões — nenhum inciso cobrado", () => {
    expect(incisosCobradosDoArtigo(CP, 312)).toEqual([]);
    expect(temIncisosCobrados(CP, 312)).toBe(false);
  });

  it("Lei 8.429/1992 art. 11: II, III e VI provados (VII era PC-BA, sem estrela)", () => {
    expect(incisosCobradosDoArtigo(IMPROBIDADE, 11)).toEqual(["II", "III", "VI"]);
    expect(paragrafosCobradosDoArtigo(IMPROBIDADE, 11)).toEqual(["§ 4º"]);
  });

  it("Lei 10.261/1968 art. 242: II e VII", () => {
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 242)).toEqual(["II", "VII"]);
  });

  it("CPP art. 252: I e III decidem na original (Top 7 Penal 27/12/2026)", () => {
    expect(incisosCobradosDoArtigo(CPP, 252)).toEqual(["I", "III"]);
    expect(temIncisosCobrados(CPP, 252)).toBe(true);
  });

  it("Lei 11.370/2009 é de outra banca: preservada, fora da tela VUNESP", () => {
    expect(incisosCobradosDoArtigo("Lei 11.370/2009", 3)).toEqual([]);
  });

  it("incisos pendurados em parágrafo carregam o parágrafo no rótulo", () => {
    expect(incisosCobradosDoArtigo(CF, 12)).toEqual(["I, a", "I, c", "II, a", "§ 3º, II", "§ 3º, VI"]);
    expect(incisosTreinadosVarianteDoArtigo(CF, 12)).toEqual(["II, b", "§ 4º, I"]);
    expect(incisosCobradosDoArtigo(CPP, 394)).toEqual(["§ 1º, II"]);
    expect(incisosTreinadosVarianteDoArtigo(CPP, 394)).toEqual(["§ 1º, I"]);
    expect(incisosCobradosDoArtigo(CP, 129)).toEqual([]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 75)).toEqual(["§ 2º, I", "§ 2º, II"]);
    expect(incisosCobradosDoArtigo(CF, 194)).toEqual([]);
    expect(incisosCobradosDoArtigo("Lei 11.370/2009", 90)).toEqual([]);
  });
});

describe("incisosCobradosDoArtigo — casos negativos (só em distrator NÃO entra)", () => {
  it("CF art. 5º não traz XXII, XXIII nem LXXII", () => {
    const rotulos = incisosCobradosDoArtigo(CF, 5);
    expect(rotulos).not.toContain("XXII");
    expect(rotulos).not.toContain("XXIII");
    expect(rotulos).not.toContain("LXXII");
  });

  it("CF art. 12 traz II, a e § 3º, VI provados; IV e V sem estrela (Top 7 Constitucional)", () => {
    const rotulos = incisosCobradosDoArtigo(CF, 12);
    expect(rotulos).toContain("II, a");
    expect(rotulos).toContain("§ 3º, VI");
    expect(rotulos).not.toContain("§ 3º, IV");
    expect(rotulos).not.toContain("§ 3º, V");
  });

  it("CF art. 37 não traz VIII nem IX", () => {
    const rotulos = incisosCobradosDoArtigo(CF, 37);
    expect(rotulos).not.toContain("VIII");
    expect(rotulos).not.toContain("IX");
  });

  it("CP art. 7º não traz I, a; CP art. 28 não traz II; CP art. 129 não traz § 2º, II nem § 2º, III", () => {
    expect(incisosCobradosDoArtigo(CP, 7)).not.toContain("I, a");
    expect(incisosCobradosDoArtigo(CP, 28)).not.toContain("II");
    expect(incisosCobradosDoArtigo(CP, 129)).not.toContain("§ 2º, II");
    expect(incisosCobradosDoArtigo(CP, 129)).not.toContain("§ 2º, III");
  });

  it("CP art. 293: inciso IV só em distrator — artigo sem inciso cobrado", () => {
    expect(incisosCobradosDoArtigo(CP, 293)).toEqual([]);
  });

  it("CPP art. 254 não traz III nem V", () => {
    const rotulos = incisosCobradosDoArtigo(CPP, 254);
    expect(rotulos).not.toContain("III");
    expect(rotulos).not.toContain("V");
  });

  it("CPC art. 504: inciso II só em distrator — artigo sem inciso cobrado", () => {
    expect(incisosCobradosDoArtigo(CPC, 504)).toEqual([]);
  });

  it("Lei 8.429 art. 10 não traz VI nem VIII", () => {
    const rotulos = incisosCobradosDoArtigo(IMPROBIDADE, 10);
    expect(rotulos).not.toContain("VI");
    expect(rotulos).not.toContain("VIII");
  });

  it("Lei 10.261 art. 242 não traz III nem VIII", () => {
    const rotulos = incisosCobradosDoArtigo(ESTATUTO_SP, 242);
    expect(rotulos).not.toContain("III");
    expect(rotulos).not.toContain("VIII");
  });

  it("ECA art. 101 não traz I nem III; art. 112 não traz III nem V", () => {
    expect(incisosCobradosDoArtigo("Lei 8.069/1990", 101)).not.toContain("I");
    expect(incisosCobradosDoArtigo("Lei 8.069/1990", 101)).not.toContain("III");
    expect(incisosCobradosDoArtigo("Lei 8.069/1990", 112)).not.toContain("III");
    expect(incisosCobradosDoArtigo("Lei 8.069/1990", 112)).not.toContain("V");
  });

  it("LEP art. 26 não traz II; Lei 9.455 art. 1º não traz § 4º, III; Lei 10.826 art. 2º não traz VIII", () => {
    expect(incisosCobradosDoArtigo("Lei 7.210/1984", 26)).not.toContain("II");
    expect(incisosCobradosDoArtigo("Lei 9.455/1997", 1)).toEqual([]);
    expect(incisosCobradosDoArtigo("Lei 10.826/2003", 2)).toEqual([]);
  });
});

describe("incisosCobradosDoArtigo — as 2 decisões de dupla seção e as promoções por negação", () => {
  it("CPP art. 394, § 1º, I: só variante — sem estrela; § 1º, II original mantém", () => {
    expect(incisosCobradosDoArtigo(CPP, 394)).not.toContain("§ 1º, I");
    expect(incisosTreinadosVarianteDoArtigo(CPP, 394)).toContain("§ 1º, I");
    expect(incisosCobradosDoArtigo(CPP, 394)).toContain("§ 1º, II");
  });

  it("Lei 13.146 art. 9º, VII: sem evidência VUNESP suficiente — sem estrela", () => {
    expect(incisosCobradosDoArtigo(PCD, 9)).toEqual([]);
  });

  it("CF art. 226, § 2º e CP art. 24, § 2º: evidência só PC-BA — sem estrela VUNESP", () => {
    expect(incisosCobradosDoArtigo(CF, 226)).toEqual([]);
    expect(paragrafosCobradosDoArtigo(CF, 226)).toEqual([]);
    expect(incisosCobradosDoArtigo(CP, 24)).toEqual([]);
    expect(paragrafosCobradosDoArtigo(CP, 24)).toEqual([]);
    expect(contarIncisosCobrados().incisos).toBe(86);
  });
});

describe("incisosCobradosDoArtigo — resolução do nome da lei e desconhecidos", () => {
  it("aceita o nome do cabeçalho do PDF (baseLegal do LeiIntegral) e a forma curta", () => {
    expect(incisosCobradosDoArtigo("CONSTITUIÇÃO FEDERAL", 5)).toEqual(incisosCobradosDoArtigo(CF, 5));
    expect(incisosCobradosDoArtigo("CÓDIGO PENAL", 296)).toEqual(["§ 1º, II"]);
    expect(incisosCobradosDoArtigo("CÓDIGO DE PROCESSO PENAL", 394)).toEqual(["§ 1º, II"]);
    expect(incisosCobradosDoArtigo("LEI Nº 8.429/1992", 11)).toEqual(["II", "III", "VI"]);
    expect(incisosCobradosDoArtigo("Lei nº 11.370/2009", 90)).toEqual(incisosCobradosDoArtigo("Lei 11.370/2009", 90));
    expect(resolverLeiIncisos("  constituição federal de 1988 ")).toBe(CF);
    expect(resolverLeiIncisos("Lei Orgânica da Polícia Civil do Estado da Bahia")).toBe("Lei 11.370/2009");
  });

  it("não confunde Código Penal com Código de Processo Penal", () => {
    expect(incisosCobradosDoArtigo("CÓDIGO PENAL", 6)).toEqual([]);
    expect(incisosCobradosDoArtigo("CÓDIGO DE PROCESSO PENAL", 6)).toEqual([]);
  });

  it("lei ou artigo desconhecido devolve [] (nada a estrelar, sem improvisar)", () => {
    expect(incisosCobradosDoArtigo("Lei 14.133/2021", 5)).toEqual([]);
    expect(incisosCobradosDoArtigo(CF, 93)).toEqual([]);
    expect(incisosCobradosDoArtigo("Lei inexistente", 1)).toEqual([]);
    expect(paragrafosCobradosDoArtigo("Lei inexistente", 1)).toEqual([]);
    expect(resolverLeiIncisos("Lei inexistente")).toBeNull();
  });

  it("não vaza o array interno (devolve cópia)", () => {
    const rotulos = incisosCobradosDoArtigo(CF, 5);
    rotulos.push("INVENTADO");
    expect(incisosCobradosDoArtigo(CF, 5)).not.toContain("INVENTADO");
  });
});

describe("incisosCobradosPorParagrafo — estrela dourada por parágrafo", () => {
  it("CF art. 5º: XI e XII provados; X e XXXVIII variante, sem estrela", () => {
    expect(
      incisosCobradosPorParagrafo(CF, 5, ["X - texto", "XI - texto", "XII - texto", "XXXVIII - texto"]),
    ).toEqual([false, true, true, false]);
  });

  it("CPP art. 394: § 1º sozinho e inciso I (variante) sem estrela; II original com", () => {
    expect(
      incisosCobradosPorParagrafo(CPP, 394, ["§ 1º - texto", "I - texto", "II - texto", "III - texto"]),
    ).toEqual([false, false, true, false]);
  });

  it("Lei 11.370 (outra banca): nada ganha estrela na VUNESP", () => {
    expect(
      incisosCobradosPorParagrafo("Lei 11.370/2009", 90, [
        "I - texto",
        "a) texto",
        "b) texto",
        "II - texto",
        "III - texto",
      ]),
    ).toEqual([false, false, false, false, false]);
  });

  it("CF art. 12: I, a e I, c originais com estrela; II, b variante sem", () => {
    expect(
      incisosCobradosPorParagrafo(CF, 12, [
        "I - texto",
        "a) texto",
        "b) texto",
        "c) texto",
        "II - texto",
        "a) texto",
        "b) texto",
      ]),
    ).toEqual([false, true, false, true, false, true, false]);
  });

  it("CF art. 194: evidência só PC-BA — sem estrela VUNESP", () => {
    expect(
      incisosCobradosPorParagrafo(CF, 194, ["Parágrafo único - texto", "I - texto", "II - texto"]),
    ).toEqual([false, false, false]);
  });

  it("CF art. 226, § 2º: sem evidência VUNESP — sem estrela", () => {
    expect(incisosCobradosPorParagrafo(CF, 226, ["§ 1º - texto", "§ 2º - texto"])).toEqual([
      false,
      false,
    ]);
  });

  it("texto de continuação sem marcador nunca ganha estrela", () => {
    expect(
      incisosCobradosPorParagrafo(IMPROBIDADE, 11, ["VI - texto", "texto corrido", "VII - texto"]),
    ).toEqual([true, false, false]);
  });

  it("artigo sem inciso cobrado ou lei desconhecida: tudo falso", () => {
    expect(incisosCobradosPorParagrafo(CP, 312, ["I - texto", "II - texto"])).toEqual([
      false,
      false,
    ]);
    expect(incisosCobradosPorParagrafo("Lei inexistente", 1, ["I - texto"])).toEqual([false]);
    expect(incisosCobradosPorParagrafo(CF, 5, [])).toEqual([]);
  });
});

describe("Lei 9.099/1995 — classificação aprovada em 25/12/2026 (dentro da matéria, fora do código)", () => {
  it("Civil: só art. 3º, III e IV e art. 8º, § 1º, III ganham estrela dourada", () => {
    expect(incisosCobradosDoArtigo(JEC, 3, "VUNESP", PROC_CIVIL)).toEqual(["III", "IV"]);
    expect(incisosCobradosDoArtigo(JEC, 8, "VUNESP", PROC_CIVIL)).toEqual(["§ 1º, III"]);
    for (const n of [4, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 30, 32, 48]) {
      expect(incisosCobradosDoArtigo(JEC, n, "VUNESP", PROC_CIVIL)).toEqual([]);
    }
    expect(evidenciasIncisosDoArtigo(JEC, 3, "VUNESP", PROC_CIVIL)).toEqual([
      { rotulo: "III", evidencia: "Escrevente 2023-05-28 Q43, gab. D" },
      { rotulo: "IV", evidencia: "Escrevente 2024-09-08 Q43, gab. C" },
    ]);
    expect(evidenciasIncisosDoArtigo(JEC, 8, "VUNESP", PROC_CIVIL)).toEqual([
      {
        rotulo: "§ 1º, III",
        evidencia: "Escrevente 2018 Q39, gab. C no caderno (oficial 2018 não localizado)",
      },
    ]);
  });

  it("parágrafos cobrados separados de inciso: 8º § 1º, 9º § 3º, 13 § 2º", () => {
    expect(paragrafosCobradosDoArtigo(JEC, 8, "VUNESP", PROC_CIVIL)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(JEC, 9, "VUNESP", PROC_CIVIL)).toEqual(["§ 3º"]);
    expect(paragrafosCobradosDoArtigo(JEC, 13, "VUNESP", PROC_CIVIL)).toEqual(["§ 2º"]);
  });

  it("não vaza para Processual Penal, CPC, CPP nem outra banca", () => {
    // Mesma lei aberta na outra matéria: nenhum inciso dourado.
    for (const n of [3, 8, 60, 66, 74, 82, 89]) {
      expect(incisosCobradosDoArtigo(JEC, n, "VUNESP", PROC_PENAL)).toEqual([]);
      expect(incisosCobradosDoArtigo("Lei nº 9.099/1995 (JECrim)", n, "VUNESP", PROC_PENAL)).toEqual(
        [],
      );
    }
    expect(paragrafosCobradosDoArtigo(JEC, 9, "VUNESP", PROC_PENAL)).toEqual([]);
    // Artigo de mesmo número no código não herda a estrela da 9.099.
    expect(incisosCobradosDoArtigo(CPC, 3, "VUNESP", PROC_CIVIL)).toEqual([]);
    expect(incisosCobradosDoArtigo(CPC, 8, "VUNESP", PROC_CIVIL)).toEqual([]);
    expect(incisosCobradosDoArtigo(CPP, 3, "VUNESP", PROC_PENAL)).toEqual([]);
    expect(incisosCobradosDoArtigo(CPP, 8, "VUNESP", PROC_PENAL)).toEqual([]);
    expect(incisosCobradosDoArtigo(JEC, 3, "Cebraspe", PROC_CIVIL)).toEqual([]);
    expect(incisosCobradosDoArtigo(JEC, 3, "FCC", PROC_CIVIL)).toEqual([]);
  });

  it("cabeçalho oficial e título do catálogo resolvem para a 9.099 na matéria certa", () => {
    expect(
      incisosCobradosDoArtigo(
        "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
        3,
        "VUNESP",
        PROC_CIVIL,
      ),
    ).toEqual(["III", "IV"]);
    expect(
      incisosCobradosDoArtigo(
        "Juizados Especiais Cíveis e Criminais — Lei nº 9.099/1995",
        8,
        "VUNESP",
        PROC_CIVIL,
      ),
    ).toEqual(["§ 1º, III"]);
    expect(resolverLeiIncisos("Lei nº 9.099/1995 (JECrim)")).toBe(JEC);
  });

  it("estrela por parágrafo do texto: marca só o inciso que decidiu", () => {
    expect(
      incisosCobradosPorParagrafo(
        JEC,
        3,
        ["I - texto", "II - texto", "III - texto", "IV - texto"],
        "VUNESP",
        PROC_CIVIL,
      ),
    ).toEqual([false, false, true, true]);
    expect(
      incisosCobradosPorParagrafo(
        JEC,
        8,
        ["§ 1º - texto", "I - texto", "II - texto", "III - texto", "§ 2º - texto"],
        "VUNESP",
        PROC_CIVIL,
      ),
    ).toEqual([true, false, false, true, false]);
    expect(
      incisosCobradosPorParagrafo(JEC, 3, ["III - texto", "IV - texto"], "VUNESP", PROC_PENAL),
    ).toEqual([false, false]);
  });

  it("texto integral salvo: estrela inline nos 3 incisos e filtro Civil com 7 artigos", () => {
    const texto = [
      "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
      "Art. 2º O processo orientar-se-á pelos critérios da oralidade e da celeridade.",
      "CAPÍTULO II",
      "DOS JUIZADOS ESPECIAIS CÍVEIS",
      "SEÇÃO I",
      "DA COMPETÊNCIA",
      "ART. 3º O Juizado Especial Cível tem competência para as causas de menor complexidade:",
      "I - causas até quarenta salários mínimos;",
      "II - causas enumeradas no Código de Processo Civil;",
      "III - a ação de despejo para uso próprio;",
      "IV - as ações possessórias sobre bens imóveis.",
      "§ 1º Compete ao Juizado promover a execução dos seus julgados.",
      "Art . 8º Não poderão ser partes o incapaz e o preso. § 1o Somente serão admitidas a propor ação: I. pessoas físicas capazes; II. microempresas; III. pessoas jurídicas qualificadas como OSCIP. § 2º O maior de dezoito anos poderá ser autor.",
      "Art. 9º Assistência por advogado. § 3º O mandato poderá ser verbal.",
      "Art. 12. Atos em horário noturno.",
      "Art. 13. Validade dos atos. § 2º Atos em outras comarcas por meio idôneo.",
      "Art. 14. Pedido escrito ou oral.",
      "Art. 16. Sessão de conciliação em quinze dias.",
      "Art. 19. Intimações por meio idôneo.",
      "Art. 30. Contestação oral ou escrita.",
      "Art. 32. Provas em audiência.",
      "Art. 48. Embargos de declaração.",
      "Art. 60. Competência do Juizado Especial Criminal.",
      "Art. 66. Citação pessoal do autor do fato.",
      "Art. 74. Composição dos danos civis.",
      "Art. 82. Apelação no Juizado Criminal.",
      "Art. 89. Suspensão condicional do processo.",
    ].join("\n");
    const lei = lerVadeMecum(texto)[0]!;
    const porRef = new Map(lei.artigos.map((a) => [referenciaArtigo(a), a]));
    // Filtro Civil sobre os artigos realmente parseados: exatamente 7.
    const { top7 } = artigosCobradosDaMateriaNaLei(PROC_CIVIL, lei.nome);
    expect(lei.artigos.map((a) => referenciaArtigo(a)).filter((n) => top7.has(n))).toEqual([
      "3",
      "8",
      "9",
      "12",
      "13",
      "16",
      "19",
    ]);
    const penal = artigosCobradosDaMateriaNaLei(PROC_PENAL, lei.nome).top7;
    expect(lei.artigos.map((a) => referenciaArtigo(a)).filter((n) => penal.has(n))).toEqual([
      "60",
      "66",
      "74",
      "82",
      "89",
    ]);
    // Estrela dourada inline, com o nome da lei como o parser entrega.
    expect(
      incisosCobradosPorParagrafo(
        lei.nome,
        3,
        porRef.get("3")!.paragrafos ?? [],
        "VUNESP",
        PROC_CIVIL,
      ),
    ).toEqual([false, false, true, true, false]);
    const marcas8 = incisosCobradosPorParagrafo(
      lei.nome,
      8,
      porRef.get("8")!.paragrafos ?? [],
      "VUNESP",
      PROC_CIVIL,
    );
    expect(marcas8.filter(Boolean)).toHaveLength(2); // § 1º e § 1º, III
    expect(
      incisosCobradosPorParagrafo(
        lei.nome,
        3,
        porRef.get("3")!.paragrafos ?? [],
        "VUNESP",
        PROC_PENAL,
      ),
    ).toEqual([false, false, false, false, false]);
    // Nome truncado sem ano também resolve (forma antiga do parser).
    expect(resolverLeiIncisos("LEI Nº 9.099")).toBe(JEC);
    expect(incisosCobradosDoArtigo("LEI Nº 9.099", 3, "VUNESP", PROC_CIVIL)).toEqual(["III", "IV"]);
  });
});

describe("marcacaoCobradosPorParagrafo — parágrafo cobrado separado do inciso dourado", () => {
  it("Lei 9.099 Civil: art. 9º § 3º e art. 13 § 2º são parágrafo; art. 3º III/IV e art. 8º § 1º III são inciso", async () => {
    const { marcacaoCobradosPorParagrafo } = await import("./incisos-cobrados");
    const JEC = "Lei nº 9.099/1995 (JEC)";
    const CIVIL = "Direito Processual Civil";
    expect(
      marcacaoCobradosPorParagrafo(JEC, 9, ["§ 3º O mandato poderá ser verbal."], "VUNESP", CIVIL),
    ).toEqual(["paragrafo"]);
    expect(
      marcacaoCobradosPorParagrafo(JEC, 13, ["§ 2º A prática de atos poderá ser solicitada."], "VUNESP", CIVIL),
    ).toEqual(["paragrafo"]);
    expect(
      marcacaoCobradosPorParagrafo(
        JEC,
        3,
        ["III - a ação de despejo para uso próprio;", "IV - as ações possessórias."],
        "VUNESP",
        CIVIL,
      ),
    ).toEqual(["inciso", "inciso"]);
    expect(
      marcacaoCobradosPorParagrafo(
        JEC,
        8,
        ["§ 1º Somente serão admitidas:", "III - as pessoas jurídicas qualificadas."],
        "VUNESP",
        CIVIL,
      ),
    ).toEqual(["paragrafo", "inciso"]);
  });
});

describe("Top 7 Processual Civil — todos marcados e visíveis no filtro (27/12/2026)", () => {
  it("incisos cobrados do CPC e das leis 9.099/12.153, divergências corrigidas", () => {
    expect(incisosCobradosDoArtigo(CPC, 332)).toEqual(["IV"]);
    expect(incisosCobradosDoArtigo(CPC, 997)).toEqual(["§ 2º, III"]);
    expect(incisosCobradosDoArtigo(CPC, 1012)).toEqual(["§ 1º, V"]);
    expect(incisosCobradosDoArtigo(CPC, 215)).toEqual(["I"]);
    expect(incisosCobradosDoArtigo(CPC, 244)).toEqual(["IV"]);
    expect(incisosCobradosDoArtigo(CPC, 231)).toEqual(["IX"]);
    expect(incisosCobradosDoArtigo(CPC, 152)).toEqual(["III"]);
    expect(incisosCobradosDoArtigo(CPC, 148)).toEqual(["II"]);
    expect(incisosCobradosDoArtigo(CPC, 145)).toEqual(["I"]);
    expect(incisosCobradosDoArtigo(CPC, 144)).toEqual(["III"]);
    expect(incisosCobradosDoArtigo(CPC, 155)).toEqual(["II"]);
    // Divergências: 311 II (2017 Q41) e IV provados, I fora; 505, I
    // fora; 356 é § 5º, não inciso II.
    expect(incisosCobradosDoArtigo(CPC, 311)).toEqual(["II", "IV"]);
    expect(incisosCobradosDoArtigo(CPC, 505)).toEqual([]);
    expect(incisosCobradosDoArtigo(CPC, 356)).toEqual([]);
    expect(paragrafosCobradosDoArtigo(CPC, 356)).toEqual(["§ 5º"]);
    expect(paragrafosCobradosDoArtigo(CPC, 334)).toEqual(["§ 10º"]);
    expect(paragrafosCobradosDoArtigo(CPC, 304)).toEqual(["§ 1º", "§ 3º"]);
    expect(incisosCobradosDoArtigo("Lei nº 12.153/2009", 2, "VUNESP", PROC_CIVIL)).toEqual(["§ 1º, I"]);
    expect(paragrafosCobradosDoArtigo("Lei nº 12.153/2009", 13, "VUNESP", PROC_CIVIL)).toEqual(["§ 6º"]);
    expect(incisosCobradosDoArtigo(JEC, 3, "VUNESP", PROC_CIVIL)).toEqual(["III", "IV"]);
  });

  it("filtro Ver só o Top 7 mostra todos os artigos identificados de cada lei", () => {
    const cpc = artigosCobradosDaMateriaNaLei(PROC_CIVIL, CPC).top7;
    for (const n of ["144","145","148","152","154","155","212","215","219","231","235","244","255","272","300","304","308","311","325","332","334","356","453","528","529","997","998","1001","1004","1012","1021","1026"])
      expect(cpc.has(n), `CPC art. ${n}`).toBe(true);
    expect(cpc.has("505")).toBe(false);
    const jec = artigosCobradosDaMateriaNaLei(PROC_CIVIL, "Lei nº 9.099/1995").top7;
    for (const n of ["3","8","9","12","13","16","19"]) expect(jec.has(n), `9.099 art. ${n}`).toBe(true);
    const jefp = artigosCobradosDaMateriaNaLei(PROC_CIVIL, "Lei nº 12.153/2009").top7;
    for (const n of ["2","3","7","8","13","18"]) expect(jefp.has(n), `12.153 art. ${n}`).toBe(true);
  });
});

describe("Top 7 Processual Penal — todos marcados e visíveis no filtro (27/12/2026)", () => {
  it("incisos cobrados do CPP, divergências corrigidas, parágrafos da Lei 9.099 penal", () => {
    expect(incisosCobradosDoArtigo(CPP, 252)).toEqual(["I", "III"]);
    expect(incisosCobradosDoArtigo(CPP, 254)).toEqual(["I", "IV"]);
    expect(incisosCobradosDoArtigo(CPP, 394)).toEqual(["§ 1º, II"]);
    expect(incisosCobradosDoArtigo(CPP, 395)).toEqual(["I"]);
    expect(incisosCobradosDoArtigo(CPP, 397)).toEqual(["IV"]);
    expect(incisosCobradosDoArtigo(CPP, 581)).toEqual(["VIII"]);
    expect(incisosCobradosDoArtigo(CPP, 621)).toEqual(["III"]);
    // Divergências: variante sem estrela.
    expect(incisosTreinadosVarianteDoArtigo(CPP, 394)).toEqual(["§ 1º, I"]);
    expect(incisosTreinadosVarianteDoArtigo(CPP, 397)).toEqual(["I"]);
    expect(incisosTreinadosVarianteDoArtigo(CPP, 254)).toEqual(["II"]);
    // Parágrafos cobrados, marca separada do inciso dourado.
    expect(paragrafosCobradosDoArtigo(CPP, 362)).toEqual(["parágrafo único"]);
    expect(paragrafosCobradosDoArtigo(CPP, 403)).toEqual(["§ 3º"]);
    expect(paragrafosCobradosDoArtigo(CPP, 414)).toEqual(["parágrafo único"]);
    expect(paragrafosCobradosDoArtigo(CPP, 448)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(CPP, 265)).toEqual(["§ 3º"]);
    // Lei 9.099 parte penal: parágrafo só em Processual Penal.
    expect(paragrafosCobradosDoArtigo(JEC, 60, "VUNESP", PROC_PENAL)).toEqual(["parágrafo único"]);
    expect(paragrafosCobradosDoArtigo(JEC, 89, "VUNESP", PROC_PENAL)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(JEC, 60, "VUNESP", PROC_CIVIL)).toEqual([]);
    expect(incisosCobradosDoArtigo(JEC, 60, "VUNESP", PROC_PENAL)).toEqual([]);
  });

  it("filtro Ver só o Top 7 mostra todos os artigos identificados do CPP e da Lei 9.099", () => {
    const cpp = artigosCobradosDaMateriaNaLei(PROC_PENAL, CPP).top7;
    for (const n of ["252","253","254","255","261","263","265","266","274","351","353","358","362","367","368","394","395","396","397","403","406","414","421","447","448","452","581","600","616","621","622","630","654"])
      expect(cpp.has(n), `CPP art. ${n}`).toBe(true);
    const jecrim = artigosCobradosDaMateriaNaLei(PROC_PENAL, "Lei nº 9.099/1995").top7;
    for (const n of ["60","61","62","66","74","82","89"]) expect(jecrim.has(n), `9.099 art. ${n}`).toBe(true);
  });
});

describe("Top 7 Constitucional — marcados e visíveis no filtro (27/12/2026)", () => {
  it("incisos provados e divergências corrigidas", () => {
    expect(incisosCobradosDoArtigo(CF, 5)).toContain("LXX, a–b");
    expect(incisosCobradosDoArtigo(CF, 12)).toEqual(["I, a", "I, c", "II, a", "§ 3º, II", "§ 3º, VI"]);
    expect(incisosCobradosDoArtigo(CF, 37)).toContain("XIII");
    expect(incisosCobradosDoArtigo(CF, 8)).toEqual(["VIII"]);
    expect(incisosCobradosDoArtigo(CF, 92)).toEqual(["I-A", "II"]);
    expect(paragrafosCobradosDoArtigo(CF, 41)).toEqual(["§ 3º"]);
  });
  it("filtro mostra todos os artigos do Top 7 Constitucional", () => {
    const cf = artigosCobradosDaMateriaNaLei("Direito Constitucional", CF).top7;
    for (const n of ["5","7","8","12","37","38","39","40","41","92"])
      expect(cf.has(n), `CF art. ${n}`).toBe(true);
  });
});

describe("estrela inline CF 37 XI/XIII e 92 I-A (27/12/2026)", () => {
  it("marca I-A e incisos sem espaço depois do traço", async () => {
    const { marcacaoCobradosPorParagrafo } = await import("./incisos-cobrados");
    expect(marcacaoCobradosPorParagrafo(CF, 37, ["XI -a remuneração não excederá o subsídio;", "XIII -é vedada a vinculação;"], "VUNESP", "Direito Constitucional")).toEqual(["inciso", "inciso"]);
    expect(marcacaoCobradosPorParagrafo(CF, 92, ["I - o Supremo;", "I-A - o Conselho Nacional de Justiça;", "II - o Superior;"], "VUNESP", "Direito Constitucional")).toEqual([null, "inciso", "inciso"]);
  });
});

describe("art. 5º XLII/XLIII/XLIV marcados a pedido do senhor (27/12/2026)", () => {
  it("XLIII é cobrado provado; XLII/XLIV são marca pessoal, fora da contagem", async () => {
    const { incisosCobradosDoArtigo, incisosMarcadosPeloSenhorDoArtigo, marcacaoCobradosPorParagrafo, contarIncisosCobrados } =
      await import("./incisos-cobrados");
    const cobrados = incisosCobradosDoArtigo(CF, 5, "VUNESP", "Direito Constitucional");
    expect(cobrados).toContain("XLIII");
    expect(cobrados).not.toContain("XLII");
    expect(cobrados).not.toContain("XLIV");
    expect(incisosMarcadosPeloSenhorDoArtigo(CF, 5, "VUNESP", "Direito Constitucional")).toEqual(["XLII", "XLIV"]);
    expect(
      marcacaoCobradosPorParagrafo(CF, 5, [
        "XLII - a prática do racismo constitui crime inafiançável;",
        "XLIII - a lei considerará crimes inafiançáveis;",
        "XLIV - constitui crime inafiançável a ação de grupos armados;",
      ], "VUNESP", "Direito Constitucional"),
    ).toEqual(["senhor", "inciso", "senhor"]);
    // Contagem de cobrados não cresce com a marca pessoal.
    expect(contarIncisosCobrados("VUNESP").incisos).toBe(86);
  });
});

describe("ampliação do acervo (27/12/2026) — incisos e parágrafos novos provados", () => {
  it("incisos novos com evidência prova/ano/questão do documento, sem gabarito inventado", () => {
    expect(incisosCobradosDoArtigo(CPC, 311)).toEqual(["II", "IV"]);
    expect(evidenciasIncisosDoArtigo(CPC, 311)).toContainEqual({
      rotulo: "II",
      evidencia: "Escrevente 2017 Q41",
    });
    expect(incisosCobradosDoArtigo(CPC, 154)).toEqual(["IV"]);
    expect(evidenciasIncisosDoArtigo(CPC, 154)).toEqual([
      { rotulo: "IV", evidencia: "Oficial 2023 Q40" },
    ]);
    expect(incisosCobradosDoArtigo(CF, 5)).toContain("LXXI");
    expect(incisosCobradosDoArtigo(CF, 5)).toContain("XXXI");
    expect(evidenciasIncisosDoArtigo(CF, 5)).toContainEqual({
      rotulo: "LXXI",
      evidencia: "Escrevente 2017 Q45",
    });
    expect(evidenciasIncisosDoArtigo(CF, 5)).toContainEqual({
      rotulo: "XXXI",
      evidencia: "Oficial 2023 Q48",
    });
    expect(evidenciasIncisosDoArtigo(CF, 12)).toContainEqual({
      rotulo: "I, a",
      evidencia: "Escrevente 2017 Q47",
    });
    expect(incisosCobradosDoArtigo(CF, 7)).toContain("XXVIII");
    expect(evidenciasIncisosDoArtigo(CF, 7)).toContainEqual({
      rotulo: "XXVIII",
      evidencia: "Escrevente 2017 Q46",
    });
    expect(incisosCobradosDoArtigo(CF, 37)).toContain("VII");
    expect(incisosCobradosDoArtigo(CF, 37)).toContain("XVI, b");
    expect(incisosCobradosDoArtigo(CF, 38)).toEqual(["III", "V"]);
    // Sem questão no documento, a evidência nomeia a lacuna.
    const ev37 = evidenciasIncisosDoArtigo(CF, 37).find((e) => e.rotulo === "VII")!;
    expect(ev37.evidencia).toContain("questão não consta no documento");
    expect(ev37.evidencia).not.toContain("gab.");
    expect(incisosCobradosDoArtigo(IMPROBIDADE, 9)).toEqual(["I", "II", "VIII"]);
    expect(evidenciasIncisosDoArtigo(IMPROBIDADE, 9)).toContainEqual({
      rotulo: "II",
      evidencia: "Oficial 2023 Q60",
    });
    expect(
      evidenciasIncisosDoArtigo(IMPROBIDADE, 9).find((e) => e.rotulo === "VIII")!.evidencia,
    ).toContain("Escrevente 2017 Q56; Oficial 2023 Q61");
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 266)).toEqual(["I"]);
    expect(evidenciasIncisosDoArtigo(ESTATUTO_SP, 266)).toEqual([
      { rotulo: "I", evidencia: "Escrevente 2017 Q55" },
    ]);
    // Reforços: VIII do art. 8º e IV do CPP 397 ganham a prova nova.
    expect(evidenciasIncisosDoArtigo(CF, 8)[0]!.evidencia).toContain("Oficial 2023 Q50");
    expect(evidenciasIncisosDoArtigo(CPP, 397)[0]!.evidencia).toContain("Escrevente 2017 Q34");
  });

  it("parágrafos novos provados, separados do inciso dourado", () => {
    expect(paragrafosCobradosDoArtigo(CPC, 272)).toEqual(["§ 1º", "§ 2º"]);
    expect(paragrafosCobradosDoArtigo(CPP, 406)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(CF, 39)).toEqual(["§ 7º", "§ 9º"]);
    expect(paragrafosCobradosDoArtigo(CP, 296)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(CP, 312)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(CP, 342)).toEqual(["§ 2º"]);
    // Parágrafo cobrado não vira inciso.
    expect(incisosCobradosDoArtigo(CPP, 406)).toEqual([]);
    expect(incisosCobradosDoArtigo(CP, 342)).toEqual([]);
  });

  it("estrela dourada acende nos incisos novos e só neles", () => {
    expect(
      incisosCobradosPorParagrafo(CPC, 311, ["I - texto", "II - texto", "III - texto", "IV - texto"]),
    ).toEqual([false, true, false, true]);
    expect(incisosCobradosPorParagrafo(CPC, 154, ["III - texto", "IV - texto"])).toEqual([
      false,
      true,
    ]);
    expect(
      incisosCobradosPorParagrafo(IMPROBIDADE, 9, ["I - texto", "II - texto", "VIII - texto", "IX - texto"]),
    ).toEqual([true, true, true, false]);
    expect(
      incisosCobradosPorParagrafo(CF, 5, ["XXX - texto", "XXXI - texto", "LXX - texto", "LXXI - texto"]),
    ).toEqual([false, true, false, true]);
  });
});

describe("Top 7 Administrativo e Legislação Interna (27/12/2026)", () => {
  it("Administrativo: 8 incisos provados ganham estrela, com evidência", () => {
    expect(incisosCobradosDoArtigo(IMPROBIDADE, 12)).toEqual(["I", "III"]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 256)).toEqual(["IV"]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 257)).toEqual(["IV", "V"]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 259)).toEqual(["I"]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 261)).toEqual(["II"]);
    expect(evidenciasIncisosDoArtigo(ESTATUTO_SP, 257)).toEqual([
      { rotulo: "IV", evidencia: "Escrevente 2023-05-28 Q55, gab. E (Versão 3)" },
      { rotulo: "V", evidencia: "Escrevente 2023-05-28 Q56, gab. C (Versão 3)" },
    ]);
    // Conferem os que já tinham estrela; 242 fora dos itens contados
    // segue marcado (divergência mantida nomeada).
    expect(incisosCobradosDoArtigo(IMPROBIDADE, 9)).toEqual(["I", "II", "VIII"]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 266)).toEqual(["I"]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 242)).toEqual(["II", "VII"]);
  });

  it("Administrativo: parágrafos provados são marca separada, nunca inciso", () => {
    expect(paragrafosCobradosDoArtigo(IMPROBIDADE, 1)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(IMPROBIDADE, 12)).toEqual(["§ 3º"]);
    expect(paragrafosCobradosDoArtigo(IMPROBIDADE, 16)).toEqual(["§ 6º", "§ 9º"]);
    expect(paragrafosCobradosDoArtigo(IMPROBIDADE, 23)).toEqual(["§ 5º"]);
    expect(paragrafosCobradosDoArtigo(ESTATUTO_SP, 60)).toEqual(["§ 1º", "§ 4º"]);
    expect(paragrafosCobradosDoArtigo(ESTATUTO_SP, 282)).toEqual(["§ 3º"]);
    expect(paragrafosCobradosDoArtigo(ESTATUTO_SP, 283)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(ESTATUTO_SP, 287)).toEqual(["§ 2º"]);
    // Art. 17, § 4º/§ 7º: redação revogada — sem marca no texto atual.
    expect(paragrafosCobradosDoArtigo(IMPROBIDADE, 17)).toEqual([]);
    // Art. 13, § 3º só em distrator: sem marca.
    expect(paragrafosCobradosDoArtigo(IMPROBIDADE, 13)).toEqual([]);
    expect(incisosCobradosDoArtigo(IMPROBIDADE, 16)).toEqual([]);
  });

  it("artigo com sufixo não marca o artigo puro: 267-B, § 2º ≠ art. 267", () => {
    expect(paragrafosCobradosDoArtigo(ESTATUTO_SP, "267-B")).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(ESTATUTO_SP, 267)).toEqual([]);
    expect(paragrafosCobradosDoArtigo(ESTATUTO_SP, "1.197-B")).toEqual([]);
  });

  it("Normas da Corregedoria: entrada nova, 3 incisos provados com evidência", () => {
    expect(incisosCobradosDoArtigo(NORMAS, 82)).toEqual(["IV"]);
    expect(incisosCobradosDoArtigo(NORMAS, 85)).toEqual(["§ 1º, II"]);
    expect(incisosCobradosDoArtigo(NORMAS, 15)).toEqual(["I"]);
    expect(evidenciasIncisosDoArtigo(NORMAS, 82)).toEqual([
      { rotulo: "IV", evidencia: "Escrevente reaplicação 2024-11-24 Q61, gab. E (Versão 4)" },
    ]);
    // Art. 15, II e III sem estrela limpa (sindicância só em alternativa).
    expect(incisosCobradosDoArtigo(NORMAS, 15)).not.toContain("II");
    expect(incisosCobradosDoArtigo(NORMAS, 15)).not.toContain("III");
    // Outra banca não herda.
    expect(incisosCobradosDoArtigo(NORMAS, 82, "Cebraspe")).toEqual([]);
    expect(incisosCobradosDoArtigo(NORMAS, 82, "FCC")).toEqual([]);
  });

  it("Normas da Corregedoria: parágrafos provados; mandados do Oficial sem marca", () => {
    expect(paragrafosCobradosDoArtigo(NORMAS, 6)).toEqual(["§ 1º", "§ 4º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 15)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 49)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 54)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 55)).toEqual(["§ 3º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 84)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 85)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 91)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 108)).toEqual(["parágrafo único"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 164)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 1220)).toEqual(["parágrafo único"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 1221)).toEqual(["§ 1º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 1224)).toEqual(["§ 2º"]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 1238)).toEqual(["§ 3º"]);
    // Oficial 2024 (outro cargo): sem marca, divergência mantida.
    expect(paragrafosCobradosDoArtigo(NORMAS, 310)).toEqual([]);
    expect(paragrafosCobradosDoArtigo(NORMAS, 315)).toEqual([]);
  });

  it("Normas da Corregedoria: aliases resolvem para a mesma entrada", () => {
    for (const nome of [
      "Normas da Corregedoria Geral da Justiça (TJSP)",
      "Normas da Corregedoria Geral da Justiça",
      "Normas da Corregedoria Geral de Justiça",
      "Normas da Corregedoria Geral de Justiça, Tomo I",
      "Normas da Corregedoria",
    ]) {
      expect(resolverLeiIncisos(nome), nome).toBe(NORMAS);
      expect(incisosCobradosDoArtigo(nome, 82), nome).toEqual(["IV"]);
    }
  });

  it("marcação por parágrafo: inciso dourado e parágrafo cobrado separados", () => {
    // Normas: 82, IV, 85, § 1º, II e 15, I são inciso dourado;
    // a linha do § 1º do art. 85 é parágrafo cobrado, marca separada.
    expect(
      marcacaoCobradosPorParagrafo(NORMAS, 82, ["I - texto", "II - texto", "III - texto", "IV - texto"]),
    ).toEqual([null, null, null, "inciso"]);
    expect(
      marcacaoCobradosPorParagrafo(NORMAS, 85, ["§ 1º - texto", "I - texto", "II - texto", "III - texto"]),
    ).toEqual(["paragrafo", null, "inciso", null]);
    expect(
      marcacaoCobradosPorParagrafo(NORMAS, 15, ["I - texto", "II - texto", "III - texto", "§ 1º - texto"]),
    ).toEqual(["inciso", null, null, "paragrafo"]);
    expect(
      incisosCobradosPorParagrafo(NORMAS, 85, ["§ 1º - texto", "I - texto", "II - texto", "III - texto"]),
    ).toEqual([true, false, true, false]);
    expect(
      incisosCobradosPorParagrafo(ESTATUTO_SP, 257, ["IV - texto", "V - texto", "VI - texto"]),
    ).toEqual([true, true, false]);
  });
  it("Res. 850/963 e Regimento: caput/parágrafo cobrados, sem inciso inventado", () => {
    expect(paragrafosCobradosDoArtigo("Resolução TJSP nº 850/2021", 8)).toEqual(["§ 2º"]);
    expect(resolverLeiIncisos("Resolução nº 963/2025")).toBe("Res. TJSP nº 963/2025");
    expect(resolverLeiIncisos("Regimento Interno do Tribunal de Justiça de São Paulo")).toBe(
      "Regimento Interno do TJSP",
    );
    expect(incisosCobradosDoArtigo("Res. TJSP nº 850/2021", 3)).toEqual([]);
    expect(paragrafosCobradosDoArtigo("Res. TJSP nº 850/2021", 8, "FCC")).toEqual([]);
  });
});
