import { describe, expect, it } from "vitest";
import { audioAulasVolante, rotuloAulasVolante } from "./aulas-volante";
import {
  AULA_GRAMATICA_5_TEMAS,
  AULA_PAR1_INTERPRETACAO,
  aulaPrimeiro,
  type AulaVunesp,
} from "./aulas-vunesp";
import { planoDia } from "./plano-vunesp";

function aulaFake(parcial: Partial<AulaVunesp>): AulaVunesp {
  return {
    id: "aula-fake",
    deck: "fase1",
    parId: 0,
    materia: "Língua Portuguesa",
    assunto: "Crase",
    audio: "/aulas/aula-crase-voz-aria.mp3",
    duracaoAudio: "3min50s",
    vozes: [
      {
        id: "aria",
        rotulo: "Aria",
        audio: "/aulas/aula-crase-voz-aria.mp3",
        duracaoAudio: "3min50s",
      },
    ],
    conceito: "c",
    diaADia: "d",
    tabela: [],
    pegadinha: "p",
    verificacao: "v?",
    respostaVerificacao: "r",
    base: [],
    fraseGravar: "f",
    ...parcial,
  };
}

describe("aulas-volante — botão único do volante (ordem do dono, 11/12/2026)", () => {
  it("o rótulo diz o assunto do dia: 'Aulas volante — Crase'", () => {
    expect(rotuloAulasVolante(aulaFake({ assunto: "Crase" }))).toBe("Aulas volante — Crase");
    expect(
      rotuloAulasVolante(aulaFake({ assunto: "Improbidade Administrativa — arts. 9º e 11" })),
    ).toBe("Aulas volante — Improbidade Administrativa — arts. 9º e 11");
  });

  it("o toque toca o áudio da aula do dia, na voz da Ária", () => {
    const aula = aulaFake({});
    expect(audioAulasVolante(aula)).toEqual({
      audio: "/aulas/aula-crase-voz-aria.mp3",
      duracaoAudio: "3min50s",
      rotuloVoz: "Aria",
    });
    // Aula com duas vozes (a amostra): o volante toca a Ária, não o palhaço.
    expect(audioAulasVolante(AULA_PAR1_INTERPRETACAO)).toEqual({
      audio: "/aulas/aula-par1-interpretacao-tese-do-autor-voz-aria.mp3",
      duracaoAudio: "3min40s",
      rotuloVoz: "Aria",
    });
  });

  it("aula do dia sem áudio (gramática, só texto) → null, sem reprodução falsa", () => {
    expect(audioAulasVolante(AULA_GRAMATICA_5_TEMAS)).toBeNull();
    expect(rotuloAulasVolante(AULA_GRAMATICA_5_TEMAS)).toContain("Aulas volante — ");
  });

  it("no dia da Crase (12/12), o botão é da Crase e toca o áudio dela", () => {
    const aula = aulaPrimeiro(planoDia("2026-12-12")!)!;
    expect(rotuloAulasVolante(aula)).toBe("Aulas volante — Crase");
    expect(audioAulasVolante(aula)?.audio).toBe("/aulas/aula-crase-voz-aria.mp3");
  });

  it("no dia da Improbidade (11/12), o botão é da Improbidade", () => {
    const aula = aulaPrimeiro(planoDia("2026-12-11")!)!;
    expect(rotuloAulasVolante(aula)).toBe(
      "Aulas volante — Improbidade Administrativa — arts. 9º e 11",
    );
    expect(audioAulasVolante(aula)?.audio).toBe("/aulas/aula-improbidade-arts-9-e-11-voz-aria.mp3");
  });
});
