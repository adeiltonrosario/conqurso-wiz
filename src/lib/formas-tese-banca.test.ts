import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { TESE_CEBRASPE, TESE_FCC, cartaoTeseDaBanca } from "./formas-tese-banca";

describe("formas de pedir a tese por banca (19/12/2026)", () => {
  it("Cebraspe e FCC têm cartão próprio; VUNESP não usa este", () => {
    expect(cartaoTeseDaBanca("Cebraspe")?.banca).toBe("Cebraspe");
    expect(cartaoTeseDaBanca("CEBRASPE")?.banca).toBe("Cebraspe");
    expect(cartaoTeseDaBanca("FCC")?.banca).toBe("FCC");
    expect(cartaoTeseDaBanca("VUNESP")).toBeNull();
  });

  it("toda forma tem comando literal, grifo dentro dele, exemplo real e contagem", () => {
    for (const cartao of [TESE_CEBRASPE, TESE_FCC]) {
      expect(cartao.formas.length).toBeGreaterThanOrEqual(6);
      for (const f of cartao.formas) {
        expect(f.comando.toLowerCase()).toContain(f.grifo.toLowerCase());
        expect(f.exemplo).toMatch(/Q\d+/);
        expect(f.vezes).toBeGreaterThanOrEqual(1);
      }
      expect(cartao.frase).toContain("tese");
    }
  });

  it("formas achadas nas questões reais de cada banca", () => {
    const ceb = TESE_CEBRASPE.formas.map((f) => f.grifo.toLowerCase()).join(" | ");
    expect(ceb).toContain("posição assumida pelo autor");
    expect(ceb).toContain("perspectiva do autor");
    const fcc = TESE_FCC.formas.map((f) => f.grifo.toLowerCase()).join(" | ");
    expect(fcc).toContain("autor considera");
    expect(fcc).toContain("alerta, sobretudo, contra");
    // Depreende-se é a forma mais repetida da FCC nos comandos contados.
    const mais = [...TESE_FCC.formas].sort((a, b) => b.vezes - a.vezes)[0];
    expect(mais?.grifo).toBe("Depreende-se");
  });

  it("cartão entra em Padrões de cada estudo, no mesmo esboço da VUNESP", () => {
    const estudo = readFileSync("src/components/EstudoComoTjSp.tsx", "utf8");
    // 23/12/2026: tese é o primeiro cartão do carrossel com seta
    // para as outras matérias e assuntos, em todo o aplicativo.
    expect(estudo).toContain("cartaoTese={<CartaoFormasTeseBanca banca={banca} />}");
    const cartao = readFileSync("src/components/CartaoFormasTeseBanca.tsx", "utf8");
    expect(cartao).toContain("Formas de pedir a tese — Interpretação");
    expect(cartao).toContain("Onde a tese mora:");
  });
});
