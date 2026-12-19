import { describe, expect, it } from "vitest";
import { fundamentoQuestao } from "./fundamento-questao";

describe("fundamentoQuestao — O que foi cobrado específico", () => {
  it("traz a regra da certa e a troca da errada mais parecida", () => {
    const f = fundamentoQuestao({
      materia: "Legislação Estadual PE",
      assunto: "Estatuto do funcionário PE — reintegração",
      enunciado: "Suponha que a demissão tenha sido considerada ilegal. Nesse caso, o funcionário será",
      alternativas: [
        "readmitido, sem ressarcimento.",
        "reintegrado, com o ressarcimento das vantagens ligadas ao cargo.",
        "reintegrado, sem o ressarcimento das vantagens ligadas ao cargo.",
        "aproveitado em outro cargo.",
        "reconduzido ao cargo anterior.",
      ],
      gabarito: "B",
    });
    expect(f).toContain("reintegrado, com o ressarcimento");
    expect(f).toContain("C)");
    expect(f).not.toContain("repete a regra do assunto");
  });

  it("comando que pede a incorreta é dito", () => {
    const f = fundamentoQuestao({
      materia: "Direito Penal",
      assunto: "Crimes contra a administração",
      enunciado: "Assinale a alternativa incorreta.",
      alternativas: ["a", "b", "c", "d", "e"],
      gabarito: "A",
    });
    expect(f).toContain("pede a errada");
  });

  it("sem alternativa legível, lacuna honesta", () => {
    expect(
      fundamentoQuestao({
        materia: "X",
        assunto: null,
        enunciado: "?",
        alternativas: ["", "", "", "", ""],
        gabarito: "A",
      }),
    ).toContain("—");
  });
});
