import { describe, expect, it } from "vitest";
import { corrigirCodificacao, ehRevogado } from "./limpeza-lei";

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

describe("corrigirCodificacao — palavra acentuada não duplica letra", () => {
  it("'Parágrafo único' não vira 'Parágrafo úúnico'", () => {
    expect(corrigirCodificacao("Parágrafo único. Texto vigente.")).toContain("Parágrafo único");
    expect(corrigirCodificacao("Parágrafo único. Texto vigente.")).not.toContain("úúnico");
  });
});
