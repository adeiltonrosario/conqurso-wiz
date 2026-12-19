import { describe, expect, it } from "vitest";
import { artigoDaQuestao, artigosCobradosDaMateria } from "./artigos-cobrados-banca";

const q = (over: Partial<Parameters<typeof artigosCobradosDaMateria>[0][number]>) => ({
  prova: "SERES/PE",
  ano: 2022,
  numero: 1,
  materia: "Execução Penal",
  assunto: null,
  enunciado: "",
  ...over,
});

describe("artigos cobrados por banca", () => {
  it("classifica pela contagem da banca, só citação explícita", () => {
    const artigos = artigosCobradosDaMateria(
      [
        q({ numero: 30, assunto: "Progressão de regime (art. 112, LEP)" }),
        q({ numero: 31, assunto: "Remição (art. 126, LEP)" }),
        q({ prova: "PC PE", ano: 2024, numero: 9, assunto: "Progressão (art. 112, LEP)" }),
        q({ numero: 32, assunto: "Falta grave sem artigo citado" }),
      ],
      "Execução Penal",
    );
    expect(artigos[0]).toMatchObject({
      rotulo: "Art. 112 — Lei de Execução Penal",
      questoes: 2,
      provas: 2,
    });
    expect(artigos).toHaveLength(2);
  });

  it("artigo com inciso/parágrafo citado, forma Constitucional VUNESP", () => {
    const cons = (enunciado: string) =>
      artigoDaQuestao(q({ materia: "Direito Constitucional", enunciado }));
    expect(cons("Nos termos do art. 5º, inciso LXVII, da Constituição Federal, é vedada a prisão civil.")).toBe(
      "art. 5º, inciso LXVII — Constituição Federal",
    );
    expect(cons("Conforme o inciso XXI do art. 37 da Constituição, a licitação é regra.")).toBe(
      "art. 37, inciso XXI — Constituição Federal",
    );
    expect(cons("Direitos sociais do trabalhador (art. 7º)")).toBe(
      "art. 7º — Constituição Federal",
    );
    expect(
      artigoDaQuestao(
        q({ materia: "Direito Penal", enunciado: "O art. 344, parágrafo único, do Código Penal aumenta a pena." }),
      ),
    ).toBe("art. 344, parágrafo único — Código Penal");
    // Sem citação explícita, nada inventado.
    expect(cons("Sobre nacionalidade, assinale a alternativa correta.")).toBeNull();
  });

  it("matéria sem artigo identificado devolve vazio, sem inventar", () => {
    expect(
      artigosCobradosDaMateria([q({ assunto: "Assunto sem artigo" })], "Execução Penal"),
    ).toEqual([]);
  });
});
