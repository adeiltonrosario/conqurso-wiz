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

  it("FCC: leis dos artigos contados abrem (PPP, LOAS, passe livre, tratados, étnico-racial)", () => {
    const adm = leisDaMateriaEstudo("Direito Administrativo").map((l) => l.titulo);
    expect(adm.some((t) => t.includes("11.079/2004"))).toBe(true);
    expect(adm.some((t) => t.includes("11.107/2005"))).toBe(true);
    expect(adm.some((t) => t.includes("8.987/1995"))).toBe(true);
    expect(
      leisDaMateriaEstudo("Direito Previdenciário").some((l) => l.titulo.includes("8.742/1993")),
    ).toBe(true);
    expect(
      leisDaMateriaEstudo("Direitos da Pessoa com Deficiência").some((l) =>
        l.titulo.includes("8.899/1994"),
      ),
    ).toBe(true);
    const dh = leisDaMateriaEstudo("Direitos Humanos").map((l) => l.titulo);
    expect(dh.some((t) => t.includes("Pacto Internacional sobre Direitos Civis e Políticos"))).toBe(true);
    expect(dh.some((t) => t.includes("Protocolo de São Salvador"))).toBe(true);
    expect(dh.some((t) => t.includes("Estatuto de Roma"))).toBe(true);
    const etnico = leisDaMateriaEstudo(
      "Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero",
    );
    expect(etnico.length).toBeGreaterThan(0);
    expect(etnico.some((l) => l.titulo.includes("12.288/2010") && l.url?.startsWith("https://"))).toBe(true);
    // Lei baiana estadual: título e aviso, sem link inventado.
    expect(etnico.filter((l) => l.titulo.includes("Bahia")).every((l) => l.url === null && l.nota)).toBe(true);
  });

  it("lei estadual/local entra sem link inventado; matéria básica não tem lei", () => {
    const pe = leisDaMateriaEstudo("Legislação Estadual PE");
    expect(pe.length).toBeGreaterThan(0);
    expect(pe.every((l) => l.url === null && l.nota)).toBe(true);
    expect(leisDaMateriaEstudo("Língua Portuguesa")).toEqual([]);
    expect(leisDaMateriaEstudo("Informática")).toEqual([]);
  });
});
