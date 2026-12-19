import { describe, expect, it } from "vitest";
import {
  assuntoConformeEdital,
  materiasConformeEdital,
  questaoConformeEdital,
} from "./conformidade-edital";

const editalPenal = [
  { nome: "Execução Penal", topicos: ["Progressão de regime", "Remição da pena", "Falta grave"] },
  { nome: "Noções de Direito Penal", topicos: ["Crimes contra a administração pública"] },
];

describe("Top 7 conforme o edital do cargo", () => {
  it("matéria fora do edital sai; assunto fora dos tópicos sai", () => {
    const filtradas = materiasConformeEdital(
      [
        {
          materia: "Execução Penal",
          total: "10 questões",
          assuntos: [
            { assunto: "Progressão de regime e remição", questoes: 4 },
            { assunto: "Prescrição da pretensão punitiva", questoes: 2 },
          ],
        },
        {
          materia: "Contabilidade",
          total: "25 questões",
          assuntos: [{ assunto: "Balanço patrimonial", questoes: 9 }],
        },
      ],
      editalPenal,
    );
    expect(filtradas.map((m) => m.materia)).toEqual(["Execução Penal"]);
    expect(filtradas[0]!.assuntos.map((a) => a.assunto)).toEqual([
      "Progressão de regime e remição",
    ]);
  });

  it("artigo só entra por questão de assunto do edital", () => {
    expect(
      questaoConformeEdital(
        { materia: "Execução Penal", assunto: "Falta grave e disciplina" },
        editalPenal,
      ),
    ).toBe(true);
    expect(
      questaoConformeEdital(
        { materia: "Execução Penal", assunto: "Prescrição intercorrente" },
        editalPenal,
      ),
    ).toBe(false);
    expect(
      questaoConformeEdital({ materia: "Contabilidade", assunto: "Balanço" }, editalPenal),
    ).toBe(false);
  });

  it("questão sem assunto classificado vale pela matéria do edital (Por prova do Técnico FCC não fica 0 linhas)", () => {
    const editalTecnico = [
      { nome: "Língua Portuguesa", topicos: ["Interpretação de texto", "Gramática"] },
      { nome: "Noções de Direito Constitucional", topicos: ["Direitos e garantias fundamentais"] },
    ];
    // 528 das 530 questões do Técnico Administrativo estão sem assunto.
    expect(
      questaoConformeEdital({ materia: "Língua Portuguesa", assunto: null }, editalTecnico),
    ).toBe(true);
    expect(
      questaoConformeEdital(
        { materia: "Noções de Direito Constitucional", assunto: null },
        editalTecnico,
      ),
    ).toBe(true);
    // Matéria fora do edital continua fora, mesmo sem assunto.
    expect(questaoConformeEdital({ materia: "Contabilidade", assunto: null }, editalTecnico)).toBe(
      false,
    );
    // Assunto conhecido e fora dos tópicos continua fora.
    expect(
      questaoConformeEdital(
        { materia: "Língua Portuguesa", assunto: "Prescrição intercorrente" },
        editalTecnico,
      ),
    ).toBe(false);
  });

  it("sem tópicos lidos vale a matéria; sem edital, nada some", () => {
    expect(assuntoConformeEdital("Qualquer assunto", [])).toBe(true);
    const materias = [{ materia: "Penal", total: "1", assuntos: [] }];
    expect(materiasConformeEdital(materias, [])).toEqual(materias);
  });
});
