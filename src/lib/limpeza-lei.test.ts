import { describe, expect, it } from "vitest";
import { ehRevogado, limparRevogadosDaLeitura } from "./limpeza-lei";

describe("ehRevogado — nota de subdispositivo não apaga o artigo vigente", () => {
  it("art. 1º da Lei 8.429: parágrafo único revogado, §§ vigentes — artigo fica", () => {
    const art1 =
      "O sistema de responsabilização por atos de improbidade administrativa tutelará a probidade na organização do Estado e no exercício de suas funções. " +
      "Parágrafo único. (Revogado). (Redação dada pela Lei nº 14.230, de 2021) " +
      "§ 1º Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 desta Lei. " +
      "§ 2º Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito.";
    expect(ehRevogado(art1)).toBe(false);
  });
  it("artigo inteiro revogado continua fora", () => {
    expect(
      ehRevogado(
        "Os agentes públicos de qualquer nível ou hierarquia são obrigados a velar pela estrita observância dos princípios de legalidade. (Revogado pela Lei nº 14.230, de 2021)",
      ),
    ).toBe(true);
    expect(ehRevogado("(Revogado).")).toBe(true);
  });
  it("parágrafo/inciso revogado sozinho continua fora", () => {
    expect(ehRevogado("Parágrafo único. (Revogado).")).toBe(true);
    expect(ehRevogado("II - (Revogado pela Lei nº 1/2000)")).toBe(true);
  });
  it("caput vigente com último parágrafo revogado fica", () => {
    expect(
      ehRevogado(
        "Caput vigente com texto substancial do artigo que continua valendo para o estudo. § 1º Texto vigente. § 2º (Revogado).",
      ),
    ).toBe(false);
  });
});

describe("limparRevogadosDaLeitura — cobrado revogado depois da prova fica", () => {
  const artigos = [
    {
      referencia: "Art. 107",
      texto:
        "Os mandados serão entregues ou encaminhados aos encarregados das diligências mediante a respectiva carga. (Revogado pelo Provimento CG Nº 27/2023)",
      paragrafos: [],
    },
    {
      referencia: "Art. 108",
      texto:
        "Os mandados que devam ser cumpridos pelos oficiais de justiça serão distribuídos, na forma regulada pela Corregedoria Geral da Justiça, aos que estiverem lotados ou à disposição das respectivas comarcas ou varas. (Revogado pelo Provimento CG Nº 27/2023)",
      paragrafos: [
        "Parágrafo único. Os mandados de prisão não serão entregues aos oficiais de justiça, mas encaminhados ao Instituto de Identificação Ricardo Gumbleton Daunt - IIRGD. (Revogado pelo Provimento CG Nº 27/2023)",
      ],
    },
    {
      referencia: "Art. 111",
      texto: "A lavratura de ofícios observará as regras de escrituração.",
      paragrafos: ["I - texto vigente do inciso;", "II - (Revogado pelo Provimento CG Nº 1/2020)"],
    },
  ];

  it("art. 108 das Normas fica com o parágrafo único que decide; 107 revogado fora do cobrado sai", () => {
    const visiveis = limparRevogadosDaLeitura(artigos, new Set(["108", "111"]));
    expect(visiveis.map((a) => a.referencia)).toEqual(["Art. 108", "Art. 111"]);
    expect(visiveis[0]?.paragrafos[0]).toContain("IIRGD");
    expect(visiveis[0]?.texto).toContain("Revogado pelo Provimento CG Nº 27/2023");
    // Parágrafo revogado de artigo vigente continua escondido.
    expect(visiveis[1]?.paragrafos).toEqual(["I - texto vigente do inciso;"]);
  });

  it("sem o artigo no conjunto cobrado, o revogado continua escondido", () => {
    const visiveis = limparRevogadosDaLeitura(artigos, new Set());
    expect(visiveis.map((a) => a.referencia)).toEqual(["Art. 111"]);
  });
});
