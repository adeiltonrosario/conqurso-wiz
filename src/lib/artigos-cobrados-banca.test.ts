import { describe, expect, it } from "vitest";
import { artigosCobradosDaMateria } from "./artigos-cobrados-banca";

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

  it("matéria sem artigo identificado devolve vazio, sem inventar", () => {
    expect(
      artigosCobradosDaMateria([q({ assunto: "Assunto sem artigo" })], "Execução Penal"),
    ).toEqual([]);
  });
});
