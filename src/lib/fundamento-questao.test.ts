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

describe("print 19/12 — redação alternativa correção gramatical", () => {
  it("liga ao comando e nomeia erro de cada errada", () => {
    const f = fundamentoQuestao({
      materia: "Língua Portuguesa",
      assunto: null,
      enunciado:
        "A redação alternativa de um comentário baseado em trecho do texto, em que se mantém a correção gramatical, está em:",
      alternativas: [
        "Caberiam explorar com mais profundidade. os malefícios advindos do ultraprocessamento dos alimentos, das transformações genéticas e das radiações eletromagnéticas.",
        "Tanto os objetivos desejáveis como os caminhos para alcançá-los deveriam ser debatidos por jornalistas, influenciadores e meios de comunicação social.",
        "Como existem entre ambas, relação de dependência mútua, devem ser resgatadas simultaneamente a terra e a humanidade.",
        "Pouco se explora os efeitos adversos do ultraprocessamento dos alimentos, o mesmo ocorrendo com as transformações genéticas e as radiações eletromagnéticas.",
        "Dizem que não se tratariam apenas de pessoas desavisadas aquelas que vem abrindo atualmente, a caixa de Pandora.",
      ],
      gabarito: "B",
    });
    expect(f).toContain("correção gramatical");
    expect(f).toContain("A) cai em");
    expect(f).toContain("minúscula");
    expect(f).toContain("D) cai em");
    expect(f).toContain("apassivadora");
    expect(f).toContain("E) cai em");
    expect(f).toContain("vêm");
    expect(f).not.toContain("Em Língua Portuguesa, o que decide");
    expect(f).not.toContain("muda o elemento que decide");
  });
});

describe("método completo todas as bancas", () => {
  it("traz método do elemento central em questão geral Cebraspe/FCC", () => {
    const f = fundamentoQuestao({
      materia: "Direito Penal", assunto: "Peculato",
      enunciado: "Segundo o Código Penal, o funcionário público que se apropria de bem público de que tem a posse em razão do cargo comete",
      alternativas: ["peculato.", "concussão.", "corrupção passiva.", "prevaricação.", "advocacia administrativa."],
      gabarito: "A",
    });
    expect(f).toContain("elemento central");
    expect(f).toContain("Elimine uma a uma");
  });
});
