import { describe, expect, it } from "vitest";
import {
  FONTE_CELSO_CUNHA,
  assuntosComRegra,
  regraGramaticaDoPar,
  regraGramaticaPorAssunto,
} from "./fonte-celso-cunha";

describe("fonte Celso Cunha", () => {
  it("cita a fonte exata, sem número de página", () => {
    expect(FONTE_CELSO_CUNHA).toBe(
      "Fonte: Nova Gramática do Português Contemporâneo, Celso Cunha.",
    );
  });

  it("Sintaxe começa por Concordância, Regência e Colocação", () => {
    expect(regraGramaticaPorAssunto("Concordância")?.assunto).toBe(
      "Concordância",
    );
    expect(regraGramaticaPorAssunto("Regência")?.assunto).toBe("Regência");
    expect(regraGramaticaPorAssunto("Colocação")?.assunto).toBe("Colocação");
    expect(regraGramaticaPorAssunto("Sintaxe")?.regra).toContain("C-R-C");
  });

  it("demais assuntos de gramática com conteúdo verificado", () => {
    expect(regraGramaticaPorAssunto("Crase")?.assunto).toBe("Crase");
    expect(regraGramaticaPorAssunto("Pontuação")?.assunto).toBe("Pontuação");
    expect(regraGramaticaPorAssunto("Morfologia")?.assunto).toBe(
      "Morfologia",
    );
    expect(regraGramaticaPorAssunto("Concordância Verbal")?.assunto).toBe(
      "Concordância",
    );
    expect(regraGramaticaPorAssunto("Colocação Pronominal")?.assunto).toBe(
      "Colocação",
    );
    expect(
      regraGramaticaPorAssunto("Crase e Regência Verbal e Nominal")?.assunto,
    ).toBe("Crase");
    expect(regraGramaticaPorAssunto("Pontuação — Emprego da Vírgula")?.assunto).toBe(
      "Pontuação",
    );
  });

  it("assunto sem regra verificada fica sem fonte, sem inventar", () => {
    expect(regraGramaticaPorAssunto("Interpretação de Textos")).toBeUndefined();
    expect(regraGramaticaPorAssunto("Significação das Palavras")).toBeUndefined();
    expect(regraGramaticaPorAssunto(undefined)).toBeUndefined();
    expect(regraGramaticaPorAssunto("")).toBeUndefined();
  });

  it("Pares de gramática da Fase 1 ganham a regra certa", () => {
    const pt = "Língua Portuguesa";
    expect(
      regraGramaticaDoPar({ titulo: "Crase direta — Escrevente 2023", materia: pt })
        ?.assunto,
    ).toBe("Crase");
    expect(
      regraGramaticaDoPar({ titulo: "Regência verbal — Contador 2025", materia: pt })
        ?.assunto,
    ).toBe("Regência");
    expect(
      regraGramaticaDoPar({ titulo: "Colocação pronominal — Contador 2025", materia: pt })
        ?.assunto,
    ).toBe("Colocação");
    expect(
      regraGramaticaDoPar({
        titulo: "Concordância verbal e nominal — ARSESP 2025",
        materia: pt,
      })?.assunto,
    ).toBe("Concordância");
    expect(
      regraGramaticaDoPar({ titulo: "Pontuação: dois-pontos e vírgula", materia: pt })
        ?.assunto,
    ).toBe("Pontuação");
    expect(
      regraGramaticaDoPar({ titulo: "Morfologia: flexão verbal e preposições", materia: pt })
        ?.assunto,
    ).toBe("Morfologia");
  });

  it("Par de outra matéria nunca ganha a fonte de gramática", () => {
    expect(
      regraGramaticaDoPar({
        titulo: "Concordância verbal — CF, art. 5º",
        materia: "Direito Constitucional",
      }),
    ).toBeUndefined();
    expect(
      regraGramaticaDoPar({
        titulo: "Interpretação de Textos: tese do autor",
        materia: "Língua Portuguesa",
      }),
    ).toBeUndefined();
  });

  it("lista os 7 assuntos com regra", () => {
    expect(assuntosComRegra()).toEqual([
      "Concordância",
      "Regência",
      "Colocação",
      "Crase",
      "Pontuação",
      "Morfologia",
      "Sintaxe",
    ]);
  });
});
