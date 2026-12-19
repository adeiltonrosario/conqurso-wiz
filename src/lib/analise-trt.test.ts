import { describe, expect, it } from "vitest";
import {
  ANALISE_TRT_COMUNS,
  ANALISE_TRT_ESPECIFICOS_08,
  COMO_BANCA_COBRA_TRT,
  ehEstudoTrt08,
} from "./analise-trt";

describe("análise contada TRT/FCC", () => {
  it("comuns juntas: interpretação lidera Português com 75/20", () => {
    const pt = ANALISE_TRT_COMUNS.find((m) => m.materia === "Língua Portuguesa")!;
    expect(pt.assuntos[0]).toEqual({
      assunto: "Interpretação/compreensão de texto",
      questoes: 75,
      provas: 20,
    });
  });

  it("específicos só do cargo 08, sem Civil do Analista", () => {
    const nomes = ANALISE_TRT_ESPECIFICOS_08.map((m) => m.materia);
    expect(nomes).toContain("Direito do Trabalho");
    expect(nomes.join(" ")).not.toContain("Civil");
    const consti = ANALISE_TRT_ESPECIFICOS_08[0]!;
    expect(consti.assuntos.find((a) => a.assunto === "Nacionalidade")).toEqual({
      assunto: "Nacionalidade",
      questoes: 6,
      provas: 6,
    });
  });

  it("como a banca cobra traz par 2025 e frase de gravar", () => {
    expect(COMO_BANCA_COBRA_TRT.exemplo.linhas.join(" ")).toContain("Q23");
    expect(COMO_BANCA_COBRA_TRT.exemplo.linhas.join(" ")).toContain("Q22");
    expect(COMO_BANCA_COBRA_TRT.exemplo.frase).toContain("Quinze naturaliza");
  });

  it("só aparece no estudo TRT 08 FCC", () => {
    expect(
      ehEstudoTrt08({
        banca: "FCC",
        cargo: { codigo: "08", nome: "Técnico Judiciário – Área Administrativa" },
      }),
    ).toBe(true);
    expect(
      ehEstudoTrt08({ banca: "Cebraspe", cargo: { codigo: "", nome: "Agente de Polícia" } }),
    ).toBe(false);
    expect(
      ehEstudoTrt08({
        banca: "FCC",
        cargo: { codigo: "01", nome: "Analista Judiciário – Área Judiciária" },
      }),
    ).toBe(false);
  });
});

import { ANALISE_TRT_ESPECIFICOS_09, cargoFccDoAcervo, ehEstudoTrt09 } from "./analise-trt";

describe("FCC todos os cargos do acervo no padrão aprovado", () => {
  it("reconhece 08, 01 e 09 e rejeita cargo FCC fora do acervo", () => {
    expect(cargoFccDoAcervo({ banca: "FCC", cargo: { nome: "Técnico Judiciário — Área Administrativa" } })).toBe("08");
    expect(cargoFccDoAcervo({ banca: "FCC", cargo: { nome: "Analista Judiciário — Área Judiciária" } })).toBe("01");
    expect(cargoFccDoAcervo({ banca: "FCC", cargo: { nome: "Técnico Judiciário — Área de Tecnologia da Informação" } })).toBe("09");
    expect(cargoFccDoAcervo({ banca: "FCC", cargo: { nome: "Analista Judiciário — Área Administrativa" } })).toBeNull();
    expect(ehEstudoTrt09({ banca: "Cebraspe", cargo: { nome: "Técnico Judiciário — Tecnologia da Informação" } })).toBe(false);
  });
  it("específicos TI contados: programação lidera, backup fora do Top 7", () => {
    const assuntos = ANALISE_TRT_ESPECIFICOS_09[0]!.assuntos;
    expect(assuntos[0]).toEqual({ assunto: "Programação e desenvolvimento web", questoes: 74, provas: 10 });
    expect(assuntos).toHaveLength(6);
    expect(assuntos.some((a) => a.assunto.includes("Backup"))).toBe(false);
  });
});

describe("assuntos mais cobrados do edital em todas as matérias FCC", () => {
  it("nenhuma matéria comum ou específica sem assuntos", async () => {
    const { ANALISE_TRT_COMUNS, ANALISE_TRT_ESPECIFICOS_01, ANALISE_TRT_ESPECIFICOS_08, ANALISE_TRT_ESPECIFICOS_09 } =
      await import("./analise-trt");
    for (const m of [
      ...ANALISE_TRT_COMUNS,
      ...ANALISE_TRT_ESPECIFICOS_01,
      ...ANALISE_TRT_ESPECIFICOS_08,
      ...ANALISE_TRT_ESPECIFICOS_09,
    ]) {
      expect(m.assuntos.length, m.materia).toBeGreaterThan(0);
    }
  });
});
