import { describe, expect, it } from "vitest";
import { lerVadeMecum } from "./vademecum";

describe("lerVadeMecum — incisos romanos longos separam", () => {
  it("CF art. 5º: XXXVIII, LXVIII e LXXVII viram parágrafos próprios (não ficam grudados no inciso anterior)", () => {
    const texto = [
      "CONSTITUIÇÃO FEDERAL",
      "Art. 5º Todos são iguais perante a lei. X - texto do inciso X. XI - texto do inciso XI. LXVIII - texto do LXVIII. LXXVII - texto do LXXVII.",
    ].join("\n");
    const leis = lerVadeMecum(texto);
    expect(leis).toHaveLength(1);
    const artigo = leis[0]!.artigos[0]!;
    expect(artigo.referencia).toBe("Art. 5º");
    expect(artigo.paragrafos).toEqual([
      "X - texto do inciso X.",
      "XI - texto do inciso XI.",
      "LXVIII - texto do LXVIII.",
      "LXXVII - texto do LXXVII.",
    ]);
  });
});
