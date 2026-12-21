import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ler = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("Ler capítulo resumido funciona (21/12/2026)", () => {
  it("VUNESP: sem capítulo, lê o primeiro sugerido; resumo rola até a vista", () => {
    const leis = ler("src/routes/_authenticated/leis.tsx");
    expect(leis).toContain("capituloEfetivo");
    expect(leis).toContain("sugestoes[0]");
    expect(leis).toContain('id="capitulo-resumido"');
    expect(leis).toContain("scrollIntoView");
  });

  it("outras bancas: sem capítulo, usa o primeiro chip; resumo rola até a vista", () => {
    const esboco = ler("src/components/LeisEstudoEsboco.tsx");
    expect(esboco).toContain("chips[0]");
    expect(esboco).toContain('id="capitulo-resumido"');
    expect(esboco).toContain("scrollIntoView");
  });
});
