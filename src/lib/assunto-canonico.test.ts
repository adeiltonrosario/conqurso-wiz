import { describe, expect, it } from "vitest";

import { assuntoCanonico } from "./assunto-canonico";
import { assuntosComQuestoes } from "./questoes-pdf";
import type { Questao } from "./ai.functions";

function questao(materia: string, assunto?: string): Questao {
  return {
    id: `${materia}-${assunto ?? "sem-assunto"}`,
    banca: "VUNESP",
    grupo: "Conhecimento Geral",
    materia,
    ...(assunto ? { assunto } : {}),
    enunciado: "Enunciado de teste",
    alternativas: [],
    explicacao: "",
  } as Questao;
}

describe("assuntoCanonico", () => {
  it("unifica os três rótulos de Sequências no nome do Top 7", () => {
    for (const rotulo of ["Sequências", "Sequências Lógico-Matemáticas", "Sequências numéricas"]) {
      expect(assuntoCanonico("Raciocínio Lógico", rotulo)).toBe(
        "Sequências numéricas e figurais",
      );
    }
    // O nome canônico em si não muda.
    expect(assuntoCanonico("Raciocínio Lógico", "Sequências numéricas e figurais")).toBe(
      "Sequências numéricas e figurais",
    );
  });

  it("casa sem depender de acento, caixa ou pontuação", () => {
    expect(assuntoCanonico("raciocinio logico", "  sequencias numericas ")).toBe(
      "Sequências numéricas e figurais",
    );
  });

  it("só funde dentro da mesma matéria", () => {
    expect(assuntoCanonico("Matemática", "Sequências")).toBe("Sequências");
    expect(assuntoCanonico(undefined, "Sequências")).toBe("Sequências");
  });

  it("rótulo sem sinônimo conhecido volta como veio", () => {
    expect(assuntoCanonico("Raciocínio Lógico", "Probabilidade")).toBe("Probabilidade");
    expect(assuntoCanonico("Raciocínio Lógico", undefined)).toBeUndefined();
    expect(assuntoCanonico("Raciocínio Lógico", "  ")).toBeUndefined();
  });

  it("unifica sinônimos evidentes das outras matérias no nome do Top 7", () => {
    expect(assuntoCanonico("Raciocínio Lógico", "Diagramas de Venn / conjuntos")).toBe(
      "Diagramas lógicos e conjuntos",
    );
    expect(assuntoCanonico("Língua Portuguesa", "Significação das Palavras")).toBe(
      "Significação Contextual de Palavras e Expressões",
    );
    expect(assuntoCanonico("Matemática", "Sistema Linear")).toBe(
      "Sistema de equações do 1º grau",
    );
    expect(assuntoCanonico("Noções de Informática", "MS-Excel 2016 — Fórmulas")).toBe(
      "Excel (fórmulas, funções e planilhas)",
    );
    expect(assuntoCanonico("Direito Constitucional", "Servidores Públicos")).toBe(
      "Administração Pública e servidores (arts. 37 a 41)",
    );
  });
});

describe("assuntosComQuestoes (filtro Assunto do edital)", () => {
  it("mostra um botão só para Sequências, com as 3 questões juntas", () => {
    const questoes = [
      questao("Raciocínio Lógico", "Sequências Lógico-Matemáticas"),
      questao("Raciocínio Lógico", "Sequências numéricas"),
      questao("Raciocínio Lógico", "Sequências"),
    ];
    expect(assuntosComQuestoes(questoes)).toEqual([
      { assunto: "Sequências numéricas e figurais", total: 3 },
    ]);
  });

  it("mantém assuntos diferentes separados e ignora questão sem assunto", () => {
    const questoes = [
      questao("Raciocínio Lógico", "Sequências"),
      questao("Raciocínio Lógico", "Probabilidade"),
      questao("Raciocínio Lógico"),
    ];
    expect(assuntosComQuestoes(questoes)).toEqual([
      { assunto: "Sequências numéricas e figurais", total: 1 },
      { assunto: "Probabilidade", total: 1 },
    ]);
  });
});
