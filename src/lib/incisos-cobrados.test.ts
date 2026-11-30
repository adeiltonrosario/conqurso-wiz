import { describe, expect, it } from "vitest";
import {
  contarIncisosCobrados,
  incisosCobradosDoArtigo,
  incisosCobradosPorParagrafo,
  paragrafosCobradosDoArtigo,
  resolverLeiIncisos,
  temIncisosCobrados,
} from "./incisos-cobrados";

const CF = "Constituição Federal de 1988";
const CP = "Código Penal (DL 2.848/1940)";
const CPC = "Código de Processo Civil (Lei 13.105/2015)";
const CPP = "Código de Processo Penal (DL 3.689/1941)";
const IMPROBIDADE = "Lei nº 8.429/1992 (Improbidade Administrativa)";
const ESTATUTO_SP = "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)";
const PCD = "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)";

describe("incisosCobradosDoArtigo — contagens reconciliadas com o arquivo-fonte", () => {
  it("soma 90 incisos distintos cobrados (o Resumo do arquivo diz 103 — ver divergência no cabeçalho do módulo; o número não foi forçado)", () => {
    expect(contarIncisosCobrados()).toEqual({ incisos: 90, artigos: 39, leis: 11 });
  });

  it("conta por lei: CF 28, CP 11, CPC 4, CPP 12, LEP 3, ECA 6, 8.429 6, 10.261 4, 11.370 14, 12.209 1, 13.146 1", () => {
    const porLei = (lei: string) => {
      let total = 0;
      for (let n = 1; n <= 1100; n++) total += incisosCobradosDoArtigo(lei, n).length;
      return total;
    };
    expect(porLei(CF)).toBe(28);
    expect(porLei(CP)).toBe(11);
    expect(porLei(CPC)).toBe(4);
    expect(porLei(CPP)).toBe(12);
    expect(porLei("Lei 7.210/1984")).toBe(3);
    expect(porLei("Lei 8.069/1990")).toBe(6);
    expect(porLei(IMPROBIDADE)).toBe(6);
    expect(porLei(ESTATUTO_SP)).toBe(4);
    expect(porLei("Lei 11.370/2009")).toBe(14);
    expect(porLei("Lei 12.209/2011")).toBe(1);
    expect(porLei(PCD)).toBe(1);
  });

  it("nenhum rótulo de inciso se repete dentro do mesmo artigo", () => {
    const leis = [CF, CP, CPC, CPP, "Lei 7.210/1984", "Lei 8.069/1990", IMPROBIDADE, ESTATUTO_SP, "Lei 11.370/2009", "Lei 12.209/2011", PCD];
    for (const lei of leis) {
      for (let n = 1; n <= 1100; n++) {
        const rotulos = incisosCobradosDoArtigo(lei, n);
        expect(new Set(rotulos).size).toBe(rotulos.length);
      }
    }
  });
});

describe("incisosCobradosDoArtigo — amostras", () => {
  it("CF art. 5º: os 11 remédios e garantias cobrados", () => {
    expect(incisosCobradosDoArtigo(CF, 5)).toEqual([
      "X",
      "XI",
      "XXXVIII",
      "XLV",
      "XLVII",
      "LXIV",
      "LXVIII",
      "LXIX",
      "LXX",
      "LXXIII",
      "LXXVII",
    ]);
  });

  it("CP art. 312: só caput nas questões — nenhum inciso cobrado", () => {
    expect(incisosCobradosDoArtigo(CP, 312)).toEqual([]);
    expect(temIncisosCobrados(CP, 312)).toBe(false);
  });

  it("Lei 8.429/1992 art. 11: VI e VII", () => {
    expect(incisosCobradosDoArtigo(IMPROBIDADE, 11)).toEqual(["VI", "VII"]);
  });

  it("Lei 10.261/1968 art. 242: II e VII", () => {
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 242)).toEqual(["II", "VII"]);
  });

  it("CPP art. 252: incisos I–IV só em distrator — nenhum inciso cobrado", () => {
    expect(incisosCobradosDoArtigo(CPP, 252)).toEqual([]);
    expect(temIncisosCobrados(CPP, 252)).toBe(false);
  });

  it("Lei 11.370/2009 art. 3º: VIII cobrado por negação", () => {
    expect(incisosCobradosDoArtigo("Lei 11.370/2009", 3)).toEqual(["VIII"]);
  });

  it("incisos pendurados em parágrafo carregam o parágrafo no rótulo", () => {
    expect(incisosCobradosDoArtigo(CF, 12)).toEqual(["I, c", "II, b", "§ 3º, IV", "§ 3º, V", "§ 3º, VII", "§ 4º, I"]);
    expect(incisosCobradosDoArtigo(CPP, 394)).toEqual(["§ 1º, I", "§ 1º, II"]);
    expect(incisosCobradosDoArtigo(CP, 129)).toEqual(["§ 1º, IV", "§ 2º, I", "§ 2º, IV"]);
    expect(incisosCobradosDoArtigo(ESTATUTO_SP, 75)).toEqual(["§ 2º, I", "§ 2º, II"]);
    expect(incisosCobradosDoArtigo(CF, 194)).toEqual(["parágrafo único, I"]);
    expect(incisosCobradosDoArtigo("Lei 11.370/2009", 90)).toEqual([
      "I, a",
      "II",
      "III",
      "IV",
      "V",
      "VI",
      "XXIII",
      "XXVI",
    ]);
  });
});

describe("incisosCobradosDoArtigo — casos negativos (só em distrator NÃO entra)", () => {
  it("CF art. 5º não traz XXII, XXIII nem LXXII", () => {
    const rotulos = incisosCobradosDoArtigo(CF, 5);
    expect(rotulos).not.toContain("XXII");
    expect(rotulos).not.toContain("XXIII");
    expect(rotulos).not.toContain("LXXII");
  });

  it("CF art. 12 não traz II, a nem § 3º, VI", () => {
    const rotulos = incisosCobradosDoArtigo(CF, 12);
    expect(rotulos).not.toContain("II, a");
    expect(rotulos).not.toContain("§ 3º, VI");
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
  it("CPP art. 394, § 1º, I: cobrado (gabarito no Par 35) mesmo aparecendo como distrator no Par 33", () => {
    expect(incisosCobradosDoArtigo(CPP, 394)).toContain("§ 1º, I");
  });

  it("Lei 13.146 art. 9º, VII: cobrado (só consta como cobrado no corpo do arquivo)", () => {
    expect(incisosCobradosDoArtigo(PCD, 9)).toEqual(["VII"]);
  });

  it("CF art. 226, § 2º e CP art. 24, § 2º: parágrafos cobrados por negação, fora da contagem de incisos", () => {
    expect(incisosCobradosDoArtigo(CF, 226)).toEqual([]);
    expect(paragrafosCobradosDoArtigo(CF, 226)).toEqual(["§ 2º"]);
    expect(incisosCobradosDoArtigo(CP, 24)).toEqual([]);
    expect(paragrafosCobradosDoArtigo(CP, 24)).toEqual(["§ 2º"]);
    expect(contarIncisosCobrados().incisos).toBe(90);
  });
});

describe("incisosCobradosDoArtigo — resolução do nome da lei e desconhecidos", () => {
  it("aceita o nome do cabeçalho do PDF (baseLegal do LeiIntegral) e a forma curta", () => {
    expect(incisosCobradosDoArtigo("CONSTITUIÇÃO FEDERAL", 5)).toEqual(incisosCobradosDoArtigo(CF, 5));
    expect(incisosCobradosDoArtigo("CÓDIGO PENAL", 296)).toEqual(["I", "II", "§ 1º, II"]);
    expect(incisosCobradosDoArtigo("CÓDIGO DE PROCESSO PENAL", 394)).toEqual(["§ 1º, I", "§ 1º, II"]);
    expect(incisosCobradosDoArtigo("LEI Nº 8.429/1992", 11)).toEqual(["VI", "VII"]);
    expect(incisosCobradosDoArtigo("Lei nº 11.370/2009", 90)).toEqual(incisosCobradosDoArtigo("Lei 11.370/2009", 90));
    expect(resolverLeiIncisos("  constituição federal de 1988 ")).toBe(CF);
    expect(resolverLeiIncisos("Lei Orgânica da Polícia Civil do Estado da Bahia")).toBe("Lei 11.370/2009");
  });

  it("não confunde Código Penal com Código de Processo Penal", () => {
    expect(incisosCobradosDoArtigo("CÓDIGO PENAL", 6)).toEqual([]);
    expect(incisosCobradosDoArtigo("CÓDIGO DE PROCESSO PENAL", 6)).toEqual(["I"]);
  });

  it("lei ou artigo desconhecido devolve [] (nada a estrelar, sem improvisar)", () => {
    expect(incisosCobradosDoArtigo("Lei 14.133/2021", 5)).toEqual([]);
    expect(incisosCobradosDoArtigo(CF, 92)).toEqual([]);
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
  it("CF art. 5º: marca X, XI e XXXVIII; XII fica sem estrela", () => {
    expect(
      incisosCobradosPorParagrafo(CF, 5, ["X - texto", "XI - texto", "XII - texto", "XXXVIII - texto"]),
    ).toEqual([true, true, false, true]);
  });

  it("CPP art. 394: o § 1º sozinho não ganha estrela; ganham os incisos I e II dele", () => {
    expect(
      incisosCobradosPorParagrafo(CPP, 394, ["§ 1º - texto", "I - texto", "II - texto", "III - texto"]),
    ).toEqual([false, true, true, false]);
  });

  it("Lei 11.370 art. 90: o inciso I sozinho não ganha estrela; ganha a alínea a dele (e os incisos II e III)", () => {
    expect(
      incisosCobradosPorParagrafo("Lei 11.370/2009", 90, [
        "I - texto",
        "a) texto",
        "b) texto",
        "II - texto",
        "III - texto",
      ]),
    ).toEqual([false, true, false, true, true]);
  });

  it("CF art. 12: alíneas cobradas I, c e II, b; as demais alíneas ficam sem estrela", () => {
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
    ).toEqual([false, false, false, true, false, false, true]);
  });

  it("CF art. 194: inciso I do parágrafo único ganha estrela; o parágrafo único sozinho não", () => {
    expect(
      incisosCobradosPorParagrafo(CF, 194, ["Parágrafo único - texto", "I - texto", "II - texto"]),
    ).toEqual([false, true, false]);
  });

  it("CF art. 226, § 2º: parágrafo nu cobrado por negação ganha estrela", () => {
    expect(incisosCobradosPorParagrafo(CF, 226, ["§ 1º - texto", "§ 2º - texto"])).toEqual([
      false,
      true,
    ]);
  });

  it("texto de continuação sem marcador nunca ganha estrela", () => {
    expect(
      incisosCobradosPorParagrafo(IMPROBIDADE, 11, ["VI - texto", "texto corrido", "VII - texto"]),
    ).toEqual([true, false, true]);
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
