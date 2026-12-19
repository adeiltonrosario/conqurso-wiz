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
    expect(f).toContain("O comando pede:"); expect(f).toContain("a errada");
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

describe("print 19/12 13:48 — o autor alerta, sobretudo, contra", () => {
  it("começa pelo comando, sem nome da matéria, erro de cada errada", () => {
    const f = fundamentoQuestao({
      materia: "Língua Portuguesa",
      assunto: null,
      enunciado:
        "Existe uma sinergia entre todas essas dimensões.\nEis aqui a caixa de Pandora.\n(Adaptado de: André Francisco Pilon. Disponível em: https://jornal.usp.br. Acesso em 06/2025)\n\nPor meio da frase Eis aqui a caixa de Pandora, o autor alerta, sobretudo, contra",
      alternativas: [
        "a propensão em buscar explicar os dilemas do presente por meio dos mitos gregos.",
        "a crítica excessiva aos recursos da tecnologia, os quais poderiam dirimir problemas ambientais e sociais.",
        "a falta de regulamentação das mídias nas redes sociais.",
        "a tendência instintiva que impele o indivíduo a alterar as leis naturais do meio ambiente.",
        "as ações que ignoram a proteção à saúde das pessoas e dos ecossistemas.",
      ],
      gabarito: "E",
    });
    expect(f.startsWith("O comando pede:")).toBe(true);
    expect(f).toContain("o autor alerta, sobretudo, contra");
    expect(f).toContain("contra o quê o autor alerta");
    expect(f).toContain("ações que ignoram a proteção à saúde das pessoas e dos ecossistemas");
    expect(f).not.toContain("Língua Portuguesa");
    expect(f).not.toContain("Adaptado de");
    for (const letra of ["A", "B", "C", "D"])
      expect(f).toContain(`${letra}) aponta`);
    expect(f).toContain("mitos gregos");
    expect(f).toContain("redes sociais");
  });
});
