import { describe, expect, it } from "vitest";
import {
  direcaoHoje,
  direcaoLeis,
  direcaoRevisar,
  direcaoTreinar,
  linhaParesDoDia,
  linhaParesDoDiaComAula,
  paresDoFluxo,
  textoParesTreinar,
} from "./direcao-plano";
import { planoDia } from "./plano-vunesp";
import { aulaPrimeiro } from "./aulas-vunesp";

describe("direcao-plano — Hoje", () => {
  it("dia 1 (09/12) traz o número do dia, a fase e o assunto, com os 4 blocos", () => {
    const dia = planoDia("2026-12-09")!;
    expect(direcaoHoje(dia, "2026-12-09")).toContain("dia 1 do plano");
    expect(direcaoHoje(dia, "2026-12-09")).toContain("Fase 0 — Decisão");
    expect(direcaoHoje(dia, "2026-12-09")).toContain("Escrevente");
    expect(direcaoHoje(dia, "2026-12-09")).toContain("4 blocos");
    expect(direcaoHoje(dia, "2026-12-09")).toContain("Continuar de onde parou");
  });

  it("dia de pares (14/12) traz o assunto do dia", () => {
    const dia = planoDia("2026-12-14")!;
    expect(direcaoHoje(dia, "2026-12-14")).toContain("Língua Portuguesa");
  });

  it("dia de descanso não pede os 4 blocos", () => {
    const dia = planoDia("2026-12-13")!;
    expect(dia.tipo).toBe("descanso");
    expect(direcaoHoje(dia, "2026-12-13")).toContain("dia de descanso");
    expect(direcaoHoje(dia, "2026-12-13")).not.toContain("4 blocos");
  });

  it("fora do plano, avisa o período em vez de inventar o dia", () => {
    expect(direcaoHoje(undefined, "2026-12-01")).toContain("09/12/2026");
    expect(direcaoHoje(undefined, "2026-12-01")).toContain("14/03/2027");
  });
});

describe("direcao-plano — Leis, Treinar e Revisar", () => {
  it("em Leis, matéria básica do dia não entra no texto (21/12/2026)", () => {
    const dia = planoDia("2026-12-14")!;
    expect(direcaoLeis(dia, "leis")).not.toContain("Língua Portuguesa");
    expect(direcaoLeis(dia, "leis")).toContain("matéria de lei que escolher");
    expect(direcaoLeis(dia, "leis")).toContain("só o artigo cobrado");
    // Nas Áreas básicas, o assunto do dia entra; no Treinar, também.
    expect(direcaoLeis(dia, "basicas")).toContain("Língua Portuguesa");
    expect(direcaoTreinar(dia)).toContain("Língua Portuguesa");
    expect(direcaoTreinar(dia)).toContain("verde ou o vermelho");
  });

  it("em Leis, matéria de lei do dia entra no texto", () => {
    const dia = planoDia("2026-12-11")!;
    expect(dia.materia).toContain("Direito");
    expect(direcaoLeis(dia, "leis")).toContain(dia.materia!);
  });

  it("sem dia, Leis e Treinar usam o texto aprovado sem a matéria", () => {
    expect(direcaoLeis(undefined)).toContain("matéria de lei que escolher");
    expect(direcaoTreinar(undefined)).toContain("assunto de hoje");
  });

  it("Revisar é o texto aprovado", () => {
    expect(direcaoRevisar()).toContain("o que errou e o que marcou para gravar");
  });
});

describe("direcao-plano — Pares", () => {
  it("o texto acima da lista de Pares é o aprovado, palavra por palavra", () => {
    expect(textoParesTreinar()).toBe(
      `Prova em Pares — use agora, depois da aula e da leitura. Cada Par tem 2 questões parecidas para mostrar o truque da banca. Responda as duas, leia o "Para ler e gravar" e só depois vá para as questões soltas.`,
    );
  });

  it("dia de pares aponta os Pares de hoje pelo título", () => {
    const dia = planoDia("2026-12-14")!;
    expect(linhaParesDoDia(dia)).toContain("Par 1");
    expect(linhaParesDoDia(dia)).toContain("Par 2");
    expect(linhaParesDoDia(dia)).toContain("comece por eles no Fluxo do dia");
  });

  it("dia sem Par avisa que pula para as questões soltas, sem inventar Par", () => {
    const dia = planoDia("2026-12-09")!;
    expect(dia.pares ?? []).toHaveLength(0);
    expect(linhaParesDoDia(dia)).toContain("não traz Par deste assunto");
    expect(linhaParesDoDia(dia)).toContain("questões soltas");
  });
});

describe("direcao-plano — Par do Fluxo (correção 09/12)", () => {
  it("dia 1 (09/12, Decisão) indica o Par 1 da aula-amostra, com número e título", () => {
    const dia = planoDia("2026-12-09")!;
    expect(dia.pares ?? []).toHaveLength(0);
    const aula = aulaPrimeiro(dia)!;
    expect(aula.parId).toBe(1);
    expect(paresDoFluxo(dia, aula)).toEqual([{ deck: "fase1", parId: 1 }]);
    expect(linhaParesDoDiaComAula(dia, aula)).toContain(
      "Par 1 — Interpretação de Textos: tese do autor",
    );
  });

  it("dia de pares continua valendo os Pares do plano, não o da aula", () => {
    const dia = planoDia("2026-12-14")!;
    const aula = aulaPrimeiro(dia)!;
    expect(paresDoFluxo(dia, aula)).toEqual([
      { deck: "fase1", parId: 1 },
      { deck: "fase1", parId: 2 },
    ]);
  });

  it("dia de revisão não usa o Par da aula-amostra", () => {
    const dia = planoDia("2026-12-18")!;
    expect(dia.titulo).toContain("Revisão");
    expect(dia.pares ?? []).toHaveLength(0);
    expect(paresDoFluxo(dia, { deck: "fase1", parId: 1 })).toEqual([]);
    expect(linhaParesDoDiaComAula(dia, { deck: "fase1", parId: 1 })).toContain(
      "não traz Par deste assunto",
    );
  });

  it("dia de simulado não usa o Par da aula-amostra", () => {
    const dia = planoDia("2027-02-20")!;
    expect(dia.titulo).toContain("Simulado 1");
    expect(paresDoFluxo(dia, { deck: "fase1", parId: 1 })).toEqual([]);
  });

  it("a aula de gramática (parId 0) nunca vale como Par", () => {
    const dia = planoDia("2026-12-09")!;
    expect(paresDoFluxo(dia, { deck: "fase1", parId: 0 })).toEqual([]);
  });

  it("sem aula, o dia 1 continua avisando que não traz Par", () => {
    const dia = planoDia("2026-12-09")!;
    expect(paresDoFluxo(dia, undefined)).toEqual([]);
    expect(linhaParesDoDiaComAula(dia, undefined)).toContain(
      "não traz Par deste assunto",
    );
  });
});
