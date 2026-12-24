import { describe, expect, it } from "vitest";
import { questoesPgeBaAssistente, type QuestaoFccAcervo } from "./questoes-pge-ba";
import { ANALISE_PGE_BA_ASSISTENTE, ehEstudoPgeBaAssistente } from "./analise-pge-ba";

const q = (p: Partial<QuestaoFccAcervo>): QuestaoFccAcervo => ({
  id: "X1",
  prova: "TRT 2ª 2025",
  ano: 2025,
  cargo: "Técnico Administrativo",
  numero: 1,
  materia: "Língua Portuguesa",
  assunto: null,
  enunciado: "e",
  alternativas: ["a"],
  gabarito: "A",
  ...p,
});

describe("questões FCC do Assistente PGE-BA", () => {
  it("só matéria do edital, renomeada; assunto de outro cargo fora", () => {
    const saida = questoesPgeBaAssistente([
      q({ id: "1" }),
      q({ id: "2", materia: "Direito do Trabalho" }),
      q({ id: "3", materia: "Direito Constitucional", assunto: "Nacionalidade" }),
      q({ id: "4", materia: "Noções de Direito Administrativo" }),
      q({ id: "4", materia: "Noções de Direito Administrativo" }),
      q({ id: "5", materia: "Informática" }),
    ]);
    expect(saida.map((x) => x.id)).toEqual(["1", "4", "5"]);
    expect(saida[1]!.materia).toBe("Direito Administrativo");
    expect(saida[2]!.materia).toBe("Noções de Tecnologia e Inteligência Artificial");
  });

  it("análise tem as 7 matérias do edital e só aparece neste estudo", () => {
    expect(ANALISE_PGE_BA_ASSISTENTE).toHaveLength(7);
    expect(
      ehEstudoPgeBaAssistente({ banca: "FCC", cargo: { nome: "E05 · Assistente de Procuradoria" } }),
    ).toBe(true);
    expect(
      ehEstudoPgeBaAssistente({ banca: "FCC", cargo: { nome: "Analista Judiciário" } }),
    ).toBe(false);
    expect(
      ehEstudoPgeBaAssistente({ banca: "VUNESP", cargo: { nome: "Assistente de Procuradoria" } }),
    ).toBe(false);
  });
});
