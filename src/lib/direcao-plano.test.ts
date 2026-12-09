import { describe, expect, it } from "vitest";
import {
  direcaoHoje,
  direcaoLeis,
  direcaoRevisar,
  direcaoTreinar,
  linhaParesDoDia,
  textoParesTreinar,
} from "./direcao-plano";
import { planoDia } from "./plano-vunesp";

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
  it("Leis e Treinar trazem a matéria do dia", () => {
    const dia = planoDia("2026-12-14")!;
    expect(direcaoLeis(dia)).toContain("Língua Portuguesa");
    expect(direcaoLeis(dia)).toContain("só o artigo cobrado");
    expect(direcaoTreinar(dia)).toContain("Língua Portuguesa");
    expect(direcaoTreinar(dia)).toContain("verde ou o vermelho");
  });

  it("sem dia, Leis e Treinar usam o texto aprovado sem a matéria", () => {
    expect(direcaoLeis(undefined)).toContain("assunto de hoje");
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
