import { describe, expect, it } from "vitest";
import {
  QUESTOES_CADERNO_MUSE_4,
  TOTAL_CADERNO_MUSE_4,
  materiasComTreino4,
  questoesPendentes4,
  questoesPorMateria4,
  questoesTreinaveis4,
} from "./caderno-muse-4";
import { QUESTOES_CADERNO_MUSE } from "./caderno-muse";
import type { EditalEstado } from "./edital";
import { daCadernoMuse4, questoesDoCaderno4 } from "./prova-local";

/** Repetidas da extração: já estavam no Caderno Muse 1, não entram de novo. */
const REPETIDAS_FORA = ["Q3777330", "Q3777331", "Q3777332"];

/** Gabarito oficial confirmado por questão (letra na ordem extraída). */
const GABARITOS: Record<string, string> = {
  Q3769048: "E",
  Q3774642: "A",
  Q3769050: "E",
  Q3782822: "E",
  Q3769045: "A",
  Q3769049: "D",
  Q3774647: "C",
  Q3769044: "C",
  Q3775256: "A",
  Q3779097: "C",
  Q3769031: "B",
  Q3774644: "C",
  Q3774641: "D",
  Q3515188: "D",
  Q3548357: "D",
  Q3543277: "D",
  Q3543346: "A",
};

const EDITAL_VAZIO = { texto: "", materias: [], cargos: [], bancas: [] } as unknown as EditalEstado;

describe("treino caderno muse 4 — Raciocínio Lógico (extração 13/12/2026)", () => {
  it("tem as 17 novas, todas treináveis, nenhuma pendente", () => {
    expect(TOTAL_CADERNO_MUSE_4).toBe(17);
    expect(QUESTOES_CADERNO_MUSE_4).toHaveLength(17);
    expect(questoesTreinaveis4()).toHaveLength(17);
    expect(questoesPendentes4()).toHaveLength(0);
    expect(materiasComTreino4()).toEqual(["Raciocínio Lógico"]);
    expect(questoesPorMateria4("Raciocínio Lógico")).toHaveLength(17);
  });

  it("conta por assunto do Top 7: Dedução 4, Sequências 3, Negação 3, Diagramas 3, Orientação 4", () => {
    const porAssunto = (assunto: string) =>
      QUESTOES_CADERNO_MUSE_4.filter((q) => q.assunto === assunto).length;
    expect(porAssunto("Dedução e estruturas lógicas")).toBe(4);
    expect(porAssunto("Sequências numéricas e figurais")).toBe(3);
    expect(porAssunto("Negação e equivalência")).toBe(3);
    expect(porAssunto("Diagramas lógicos e conjuntos")).toBe(3);
    expect(porAssunto("Orientação Espacial e Temporal")).toBe(4);
  });

  it("não repete questão do Caderno Muse 1 nem código dentro do caderno", () => {
    const ids = QUESTOES_CADERNO_MUSE_4.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    const idsMuse1 = new Set(QUESTOES_CADERNO_MUSE.map((q) => q.id));
    for (const id of ids) expect(idsMuse1.has(id)).toBe(false);
    for (const repetida of REPETIDAS_FORA) {
      expect(ids).not.toContain(repetida);
      expect(idsMuse1.has(repetida)).toBe(true);
    }
  });

  it("cada questão: 5 alternativas, 1 correta no gabarito oficial, fonte registrada", () => {
    for (const q of QUESTOES_CADERNO_MUSE_4) {
      expect(q.id).toMatch(/^Q\d+$/);
      expect(q.materia).toBe("Raciocínio Lógico");
      expect(q.alternativas).toHaveLength(5);
      const corretas = q.alternativas
        .map((a, i) => (a.correta ? "ABCDE"[i] : null))
        .filter(Boolean);
      expect(corretas).toEqual([GABARITOS[q.id]]);
      expect(q.gabaritoFonte).toContain(q.id);
      expect(q.enunciado.length).toBeGreaterThan(10);
    }
  });

  it("converte para o formato padrão com prefixo caderno4: e origem própria", () => {
    const convertidas = questoesDoCaderno4(EDITAL_VAZIO);
    expect(convertidas).toHaveLength(17);
    for (const q of convertidas) {
      expect(q.id.startsWith("caderno4:Q")).toBe(true);
      expect(q.origem).toBe("Caderno Muse 4");
      expect(q.materia).toBe("Raciocínio Lógico");
      expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
    }
    const uma = daCadernoMuse4(EDITAL_VAZIO, QUESTOES_CADERNO_MUSE_4[0]!);
    expect(uma.id).toBe("caderno4:Q3769048");
    expect(uma.assunto).toBe("Dedução e estruturas lógicas");
  });
});
