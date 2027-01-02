import { describe, expect, it } from "vitest";
import { parseQuestoesPorProva } from "./guia-top7";
import { notaDiferencaRelevancia } from "./relevancia-por-prova";

describe("relevância × tabela Por prova", () => {
  it("porcentagem 11×12: nota '+1 não identificada' não vira linha da tabela", () => {
    const exemplo =
      "2018 Q73 (C — lucro); 2021 Q71 (B) e Q73 (E); 2023 Q72 (C); 2024-09-08 Q73 (D); reaplicação Q73 (B); 2025 Q52 (E — 36% em 9 dias); Assistente 2024 Q67 (A); Psicólogo 2024 Q68 (E); Oficial 2024 Q83 (A); + 1 não identificada (a 11ª, citada no exemplo antigo como 'reap Q71 e Q74').";
    const linhas = parseQuestoesPorProva(exemplo);
    expect(linhas).toHaveLength(10);
    const nota = notaDiferencaRelevancia(11, linhas.length, "VUNESP");
    expect(nota).toContain("relevância conta 11 questões da banca VUNESP");
    expect(nota).toContain("1 questão contada sem texto exato");
  });

  it("Cebraspe interpretação 13×1: diferença explicada com motivo exato", () => {
    const nota = notaDiferencaRelevancia(13, 1, "Cebraspe");
    expect(nota).toContain("A tabela lista 1 questão");
    expect(nota).toContain("relevância conta 13 questões da banca Cebraspe");
    expect(nota).toContain("12 questões contadas sem texto exato");
    expect(nota).not.toContain("1 questões");
  });

  it("números batendo: sem nota", () => {
    expect(notaDiferencaRelevancia(12, 12)).toBeNull();
  });
});
