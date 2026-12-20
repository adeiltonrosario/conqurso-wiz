import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Ordem do senhor em 20/12/2026: "Essa tela tem que sair" — a seção
// "Matérias deste cargo" não aparece em FCC, Cebraspe nem em todo o
// aplicativo. Trava os dois lugares onde ela estava: a tela Hoje do
// estudo ativo (PlanoEstudoAtivo) e Meus editais (editais.tsx).
describe("Matérias deste cargo saiu do aplicativo", () => {
  it("Hoje do estudo ativo não mostra a seção", () => {
    const fonte = readFileSync("src/components/PlanoEstudoAtivo.tsx", "utf8");
    expect(fonte).not.toContain("MateriasCargo");
    expect(fonte).not.toContain("Matérias deste cargo");
  });

  it("Meus editais não mostra a seção", () => {
    const fonte = readFileSync(
      "src/routes/_authenticated/editais.tsx",
      "utf8",
    );
    expect(fonte).not.toContain("MateriasCargo");
    expect(fonte).not.toContain("Matérias deste cargo");
  });
});
