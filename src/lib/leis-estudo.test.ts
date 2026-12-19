import { describe, expect, it } from "vitest";
import { leisDaMateriaEstudo } from "./leis-estudo";

describe("leis para ler das outras bancas — mesmo esboço VUNESP", () => {
  it("Cebraspe: Penal, CPP, Constitucional, Administrativo e Execução têm lei para ler", () => {
    expect(leisDaMateriaEstudo("Direito Penal")[0]?.titulo).toContain("Código Penal");
    expect(leisDaMateriaEstudo("Direito Processual Penal")[0]?.titulo).toContain(
      "Código de Processo Penal",
    );
    expect(leisDaMateriaEstudo("Direito Constitucional")[0]?.titulo).toContain("Constituição");
    expect(leisDaMateriaEstudo("Execução Penal")[0]?.titulo).toContain("Execução Penal");
    expect(leisDaMateriaEstudo("Direito Administrativo").length).toBeGreaterThan(2);
    for (const materia of ["Direito Penal", "Execução Penal", "Legislação Especial"]) {
      expect(leisDaMateriaEstudo(materia).every((l) => l.url?.startsWith("https://"))).toBe(true);
    }
  });

  it("FCC/TRT: Trabalho, Civil e Processo Civil têm lei para ler", () => {
    expect(leisDaMateriaEstudo("Direito do Trabalho")[0]?.titulo).toContain("Trabalho");
    expect(leisDaMateriaEstudo("Direito Processual do Trabalho")[0]?.titulo).toContain("Trabalho");
    expect(leisDaMateriaEstudo("Direito Civil")[0]?.titulo).toContain("Código Civil");
    expect(leisDaMateriaEstudo("Direito Processual Civil")[0]?.titulo).toContain(
      "Código de Processo Civil",
    );
    expect(leisDaMateriaEstudo("Legislação").length).toBeGreaterThan(0);
    expect(leisDaMateriaEstudo("Direitos da Pessoa com Deficiência")[0]?.titulo).toContain(
      "Inclusão",
    );
  });

  it("lei estadual/local entra sem link inventado; matéria básica não tem lei", () => {
    const pe = leisDaMateriaEstudo("Legislação Estadual PE");
    expect(pe.length).toBeGreaterThan(0);
    expect(pe.every((l) => l.url === null && l.nota)).toBe(true);
    expect(leisDaMateriaEstudo("Língua Portuguesa")).toEqual([]);
    expect(leisDaMateriaEstudo("Informática")).toEqual([]);
  });
});
