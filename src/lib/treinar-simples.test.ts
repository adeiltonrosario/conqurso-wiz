import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ler = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("Treinar simples e direta (21/12/2026)", () => {
  const questoes = ler("src/routes/_authenticated/questoes.tsx");

  it('"Para onde ir", buscar por link e banco de questões ficam ocultos nos bastidores', () => {
    const bastidores = questoes.indexOf("Bastidores — para onde ir");
    expect(bastidores).toBeGreaterThan(-1);
    // Fechado por padrão: <details> sem "open".
    expect(questoes).not.toContain("<details open");
    // Os três blocos existem, dentro dos bastidores (nada apagado).
    for (const bloco of [
      '<DirecaoPlano tela="treinar"',
      "<QuestoesPorLink",
      "Banco de questões",
      "Importar Caderno Muse 4 para a nuvem",
      "Importar Caderno Muse 5 para a nuvem",
    ]) {
      expect(questoes.indexOf(bloco)).toBeGreaterThan(bastidores);
    }
    // Os bastidores fecham antes do seletor de Conhecimento.
    expect(questoes.indexOf("</details>")).toBeLessThan(
      questoes.indexOf('aria-label="Conhecimento"'),
    );
  });

  it("Conhecimento Geral e Específico num único botão seletor", () => {
    expect(questoes).toContain('aria-label="Conhecimento"');
    expect(questoes).toContain("value={grupo}");
    expect(questoes).toContain("{GRUPOS.map((g) => (");
    expect(questoes).toContain("<option key={g} value={g}>");
    // Os dois botões lado a lado saíram.
    expect(questoes).not.toContain("flex-1 rounded-lg border px-3 py-2 text-xs font-semibold");
  });

  it("o bloco da questão fica mantido, com alerta do erro", () => {
    expect(questoes).toContain("function CartaoQuestao");
    expect(questoes).toContain("<AlertaErroAcima");
    expect(questoes).toContain('id="questoes-soltas"');
  });
});
