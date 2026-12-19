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
