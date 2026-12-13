import { describe, expect, it } from "vitest";
import {
  QUESTOES_CADERNO_MUSE_5,
  TOTAL_CADERNO_MUSE_5,
  materiasComTreino5,
  questoesPendentes5,
  questoesPorMateria5,
  questoesTreinaveis5,
} from "./caderno-muse-5";
import { QUESTOES_CADERNO_MUSE } from "./caderno-muse";
import { QUESTOES_CADERNO_MUSE_2 } from "./caderno-muse-2";
import { QUESTOES_CADERNO_MUSE_3 } from "./caderno-muse-3";
import { QUESTOES_CADERNO_MUSE_4 } from "./caderno-muse-4";
import type { EditalEstado } from "./edital";
import { daCadernoMuse5, questoesDoCaderno5 } from "./prova-local";

/** Gabarito oficial confirmado por questão (letra na ordem extraída). */
const GABARITOS: Record<string, string> = {
  Q4457247: "D",
  Q4196192: "D",
  Q3223266: "A",
  Q3209206: "C",
  Q2521816: "D",
  Q2114352: "E",
  Q2107559: "D",
  Q1886755: "A",
  Q1871485: "B",
  Q1721378: "C",
  Q4364464: "C",
  Q4197575: "D",
  Q4201194: "C",
  Q4189611: "B",
  Q2253430: "D",
  Q2099886: "D",
  Q2102791: "D",
  Q1743558: "C",
  Q3264262: "C",
  Q3244915: "D",
};

const EDITAL_VAZIO = { texto: "", materias: [], cargos: [], bancas: [] } as unknown as EditalEstado;

describe("treino caderno muse 5 — Matemática (extração 13/12/2026)", () => {
  it("tem as 20 novas, todas treináveis, nenhuma pendente", () => {
    expect(TOTAL_CADERNO_MUSE_5).toBe(20);
    expect(QUESTOES_CADERNO_MUSE_5).toHaveLength(20);
    expect(questoesTreinaveis5()).toHaveLength(20);
    expect(questoesPendentes5()).toHaveLength(0);
    expect(materiasComTreino5()).toEqual(["Matemática"]);
    expect(questoesPorMateria5("Matemática")).toHaveLength(20);
  });

  it("conta por assunto do Top 7: Razão e proporção 10, Regra de três 10", () => {
    const porAssunto = (assunto: string) =>
      QUESTOES_CADERNO_MUSE_5.filter((q) => q.assunto === assunto).length;
    expect(porAssunto("Razão e proporção")).toBe(10);
    expect(porAssunto("Regra de três simples e composta")).toBe(10);
  });

  it("não repete questão dos Cadernos Muse 1–4 nem código dentro do caderno", () => {
    const ids = QUESTOES_CADERNO_MUSE_5.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    const anteriores = new Set(
      [
        ...QUESTOES_CADERNO_MUSE,
        ...QUESTOES_CADERNO_MUSE_2,
        ...QUESTOES_CADERNO_MUSE_3,
        ...QUESTOES_CADERNO_MUSE_4,
      ].map((q) => q.id),
    );
    for (const id of ids) expect(anteriores.has(id)).toBe(false);
  });

  it("cada questão: 5 alternativas, 1 correta no gabarito oficial, fonte registrada", () => {
    for (const q of QUESTOES_CADERNO_MUSE_5) {
      expect(q.id).toMatch(/^Q\d+$/);
      expect(q.materia).toBe("Matemática");
      expect(q.alternativas).toHaveLength(5);
      const corretas = q.alternativas
        .map((a, i) => (a.correta ? "ABCDE"[i] : null))
        .filter(Boolean);
      expect(corretas).toEqual([GABARITOS[q.id]]);
      expect(q.gabaritoFonte).toContain(q.id);
      expect(q.enunciado.length).toBeGreaterThan(10);
    }
  });

  it("converte para o formato padrão com prefixo caderno5: e origem própria", () => {
    const convertidas = questoesDoCaderno5(EDITAL_VAZIO);
    expect(convertidas).toHaveLength(20);
    for (const q of convertidas) {
      expect(q.id.startsWith("caderno5:Q")).toBe(true);
      expect(q.origem).toBe("Caderno Muse 5");
      expect(q.materia).toBe("Matemática");
      expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
    }
    const uma = daCadernoMuse5(EDITAL_VAZIO, QUESTOES_CADERNO_MUSE_5[0]!);
    expect(uma.id).toBe("caderno5:Q4457247");
    expect(uma.assunto).toBe("Razão e proporção");
  });
});
