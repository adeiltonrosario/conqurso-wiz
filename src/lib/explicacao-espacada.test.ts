import { describe, expect, it } from "vitest";
import type { Questao } from "./ai.functions";
import {
  assuntosAgendados,
  assuntosVencidos,
  avancarCiclo,
  criarAssuntoDificil,
  explicacaoCurta,
  parseEstadoExplicacaoEspacada,
  questaoDoAssuntoDificil,
  reiniciarCiclo,
} from "./explicacao-espacada";

function questao(parcial: Partial<Questao>): Questao {
  return {
    id: "q1",
    banca: "VUNESP",
    grupo: "Conhecimento Geral",
    materia: "Língua Portuguesa",
    assunto: "Crase",
    enunciado: "Assinale a frase correta.",
    alternativas: [
      { letra: "A", texto: "à milhões", correta: false, explicacao: "" },
      { letra: "B", texto: "a milhões", correta: true, explicacao: "" },
    ],
    explicacao: "Milhões é masculino: a sem crase.",
    ...parcial,
  };
}

describe("explicação espaçada — assunto difícil", () => {
  it("marca para hoje e avança 3 e 7 dias até encerrar", () => {
    const a = criarAssuntoDificil("tj-sp", "Língua Portuguesa", "crase", "2026-12-25");
    expect(a.proximaData).toBe("2026-12-25");
    const b = avancarCiclo(a, "2026-12-25");
    expect(b).toMatchObject({ etapa: 1, proximaData: "2026-12-28" });
    const c = avancarCiclo(b, "2026-12-28");
    expect(c).toMatchObject({ etapa: 2, proximaData: "2027-01-04" });
    expect(avancarCiclo(c, "2027-01-04").aprendido).toBe(true);
  });

  it("ainda difícil reinicia o espaçamento para hoje", () => {
    const a = criarAssuntoDificil("tj-sp", "Língua Portuguesa", "crase", "2026-12-25");
    const b = avancarCiclo(a, "2026-12-25");
    expect(reiniciarCiclo(b, "2026-12-28")).toMatchObject({
      etapa: 0,
      proximaData: "2026-12-28",
      aprendido: false,
    });
  });

  it("vencidos e agendados só do estudo ativo, sem aprendidos", () => {
    const hoje = criarAssuntoDificil("tj-sp", "Língua Portuguesa", "crase", "2026-12-25");
    const outro = criarAssuntoDificil("outro", "Língua Portuguesa", "crase", "2026-12-25");
    const futuro = avancarCiclo(
      criarAssuntoDificil("tj-sp", "Matemática", "fração", "2026-12-25"),
      "2026-12-25",
    );
    const aprendido = { ...hoje, id: "x", aprendido: true };
    const estado = [hoje, outro, futuro, aprendido];
    expect(assuntosVencidos(estado, "tj-sp", "2026-12-25")).toEqual([hoje]);
    expect(assuntosAgendados(estado, "tj-sp", "2026-12-25")).toEqual([futuro]);
  });

  it("pega questão real do assunto e da banca; outra banca não entra", () => {
    const pool = [
      questao({ id: "fcc", banca: "FCC" }),
      questao({ id: "vunesp" }),
      questao({ id: "outro-assunto", assunto: "Concordância" }),
    ];
    const achado = questaoDoAssuntoDificil(pool, "VUNESP", "Língua Portuguesa", "crase");
    expect(achado?.questao.id).toBe("vunesp");
    expect(achado?.doAssunto).toBe(true);
    expect(explicacaoCurta(achado?.questao ?? null)).toContain("sem crase");
  });

  it("sem questão do assunto cai para a matéria; sem matéria, lacuna", () => {
    const pool = [questao({ assunto: "Concordância", explicacao: "" })];
    const achado = questaoDoAssuntoDificil(pool, "VUNESP", "Língua Portuguesa", "crase");
    expect(achado?.doAssunto).toBe(false);
    expect(explicacaoCurta(achado?.questao ?? null)).toBe("");
    expect(questaoDoAssuntoDificil(pool, "VUNESP", "Direito Penal", "peculato")).toBeNull();
  });

  it("parse tolera lixo e mantém registros válidos", () => {
    expect(parseEstadoExplicacaoEspacada(null)).toEqual([]);
    expect(parseEstadoExplicacaoEspacada("lixo")).toEqual([]);
    const a = criarAssuntoDificil("tj-sp", "Língua Portuguesa", "crase", "2026-12-25");
    expect(parseEstadoExplicacaoEspacada(JSON.stringify([a, { id: 1 }]))).toEqual([a]);
  });
});
