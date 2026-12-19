import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Auditoria 19/12/2026 (FCC e Cebraspe, padrão VUNESP): texto inteiro
// sem corte — nada de "…" truncando assunto/explicação, nada de
// truncate/line-clamp nas telas de estudo. Mesmo esqueleto, conteúdo
// da banca, texto inteiro sem corte.
const libs = [
  "src/lib/por-prova-estudo.ts",
  "src/lib/fundamento-questao.ts",
  "src/lib/guia-top7.ts",
];
const telas = [
  "src/components/EstudoComoTjSp.tsx",
  "src/components/LeisEstudoEsboco.tsx",
  "src/components/QuestoesCebraspe.tsx",
  "src/routes/_authenticated/questoes.tsx",
  "src/routes/_authenticated/leis.tsx",
  "src/routes/_authenticated/analise-padroes.tsx",
];

describe("auditoria FCC/Cebraspe: texto inteiro sem corte", () => {
  for (const arquivo of libs) {
    it(`${arquivo} não trunca texto com reticências`, () => {
      const fonte = readFileSync(arquivo, "utf8");
      expect(fonte).not.toMatch(/slice\(0, [^)]*\)[^;]*…/);
    });
  }
  for (const arquivo of telas) {
    it(`${arquivo} sem truncate/line-clamp`, () => {
      const fonte = readFileSync(arquivo, "utf8");
      expect(fonte).not.toMatch(/className="[^"]*\b(truncate|line-clamp)/);
    });
  }
  it("Por prova quebra a linha nas células (assunto e explicação inteiros)", () => {
    const fonte = readFileSync("src/components/EstudoComoTjSp.tsx", "utf8");
    expect(fonte).toContain("whitespace-normal break-words py-1 pr-2");
  });
  it("Vade Mecum limpa ruído de cabeçalho da página da lei", () => {
    const fonte = readFileSync("src/lib/legislacao-consolidar.ts", "utf8");
    expect(fonte).toContain("RUIDO_CABECALHO");
  });
});
