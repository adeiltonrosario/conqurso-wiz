import { describe, expect, it } from "vitest";
import {
  ANALISE_CEBRASPE_COMUNS,
  ANALISE_CEBRASPE_ESPECIFICOS_AGENTE,
  ANALISE_CEBRASPE_ESPECIFICOS_PENAL,
  COMO_BANCA_COBRA_CEBRASPE,
  ehEstudoPcPeAgente,
  ehEstudoPolicialPenal,
} from "./analise-cebraspe";
import questoesAgente from "./questoes-cebraspe-agente.json";
import questoesPenal from "./questoes-cebraspe-penal.json";

describe("análise contada Cebraspe Agente + Penal", () => {
  it("comuns juntas: interpretação e reescrita lideram Português com 13/4", () => {
    const pt = ANALISE_CEBRASPE_COMUNS.find((m) => m.materia === "Língua Portuguesa")!;
    expect(pt.total).toContain("41");
    expect(pt.assuntos[0]).toEqual({
      assunto: "Interpretação/compreensão de texto",
      questoes: 13,
      provas: 4,
    });
    const cpp = ANALISE_CEBRASPE_COMUNS.find((m) => m.materia === "Direito Processual Penal")!;
    expect(cpp.assuntos[0]!.questoes).toBe(11);
  });

  it("específicas separadas: Agente tem conta, Penal tem cadeia", () => {
    expect(ANALISE_CEBRASPE_ESPECIFICOS_AGENTE.map((m) => m.materia)).toEqual([
      "Contabilidade Geral",
      "Estatística",
      "Raciocínio Lógico",
    ]);
    const penal = ANALISE_CEBRASPE_ESPECIFICOS_PENAL.map((m) => m.materia);
    expect(penal[0]).toBe("Execução Penal");
    expect(penal.join(" ")).not.toContain("Contabilidade");
    expect(ANALISE_CEBRASPE_ESPECIFICOS_PENAL[0]!.total).toContain("10");
  });

  it("como a banca cobra traz questão real dos dois cargos", () => {
    const texto = COMO_BANCA_COBRA_CEBRASPE.exemplo.linhas.join(" ");
    expect(texto).toContain("PC PE 2024 Q15");
    expect(texto).toContain("SERES 2022 Q32");
    expect(texto).toContain("SERES 2022 Q40");
    expect(COMO_BANCA_COBRA_CEBRASPE.lacuna).toContain("uma prova só");
  });

  it("bancos de treino: 280 Agente e 153 Penal (ampliação filtro Cebraspe 2022–2026), sem anulada nem RL no Penal", () => {
    expect(questoesAgente).toHaveLength(280);
    expect(questoesPenal).toHaveLength(153);
    for (const q of [...questoesAgente, ...questoesPenal]) {
      expect(["A", "B", "C", "D", "E"]).toContain(q.gabarito);
      expect(q.alternativas).toHaveLength(5);
    }
    expect(questoesPenal.some((q) => q.materia.includes("Raciocínio"))).toBe(false);
    expect(questoesPenal.some((q) => q.prova.includes("SERES") && [18, 19, 41].includes(q.numero))).toBe(false);
  });

  it("só aparece nos estudos Cebraspe certos", () => {
    expect(
      ehEstudoPcPeAgente({ banca: "Cebraspe", cargo: { nome: "Agente de Polícia" } }),
    ).toBe(true);
    expect(
      ehEstudoPcPeAgente({ banca: "Cebraspe", cargo: { nome: "Policial Penal" } }),
    ).toBe(false);
    expect(
      ehEstudoPolicialPenal({ banca: "Cebraspe", cargo: { nome: "Policial Penal" } }),
    ).toBe(true);
    expect(
      ehEstudoPolicialPenal({ banca: "VUNESP", cargo: { nome: "Policial Penal" } }),
    ).toBe(false);
  });
});
