import { describe, expect, it } from "vitest";
import {
  AULAS_VUNESP,
  AULA_GRAMATICA_5_TEMAS,
  aulaDoDia,
  aulaDoPar,
  aulaGramaticaDoDia,
  aulaPrimeiro,
} from "./aulas-vunesp";
import { planoDia } from "./plano-vunesp";

describe("aulas-vunesp — amostra", () => {
  it("há duas aulas: a amostra do Par 1 e a de gramática (5 temas)", () => {
    expect(AULAS_VUNESP).toHaveLength(2);
    const aula = AULAS_VUNESP[0]!;
    expect(aula.deck).toBe("fase1");
    expect(aula.parId).toBe(1);
    expect(aula.assunto).toContain("tese do autor");
    expect(AULAS_VUNESP[1]).toBe(AULA_GRAMATICA_5_TEMAS);
  });

  it("a aula tem as 4 partes + exatamente 1 pergunta de verificação com resposta", () => {
    const aula = AULAS_VUNESP[0]!;
    expect(aula.conceito.trim().length).toBeGreaterThan(0);
    expect(aula.diaADia.trim().length).toBeGreaterThan(0);
    expect(aula.tabela).toHaveLength(3);
    for (const linha of aula.tabela) {
      expect(linha.comando.trim().length).toBeGreaterThan(0);
      expect(linha.procure.trim().length).toBeGreaterThan(0);
      expect(linha.certa.trim().length).toBeGreaterThan(0);
      expect(linha.elimine.trim().length).toBeGreaterThan(0);
    }
    expect(aula.pegadinha.trim().length).toBeGreaterThan(0);
    expect(aula.verificacao.trim().length).toBeGreaterThan(0);
    expect(aula.respostaVerificacao.trim().length).toBeGreaterThan(0);
    expect(aula.fraseGravar.trim().length).toBeGreaterThan(0);
  });

  it("o áudio é o arquivo da amostra, em public/aulas (v2, com os comandos)", () => {
    const aula = AULAS_VUNESP[0]!;
    expect(aula.audio).toBe("/aulas/aula-par1-interpretacao-tese-do-autor.mp3");
    expect(aula.duracaoAudio).toBe("3min48s");
  });

  it("a aula tem as duas vozes, mesmo roteiro, com durações conferidas", () => {
    const aula = AULAS_VUNESP[0]!;
    expect(aula.vozes).toHaveLength(2);
    expect(aula.vozes[0]).toMatchObject({
      id: "palhaco",
      rotulo: "Palhaço",
      audio: "/aulas/aula-par1-interpretacao-tese-do-autor.mp3",
      duracaoAudio: "3min48s",
    });
    expect(aula.vozes[1]).toMatchObject({
      id: "aria",
      rotulo: "Aria",
      audio: "/aulas/aula-par1-interpretacao-tese-do-autor-voz-aria.mp3",
      duracaoAudio: "3min40s",
    });
    // O áudio padrão é o da 1ª voz (palhaço).
    expect(aula.audio).toBe(aula.vozes[0]!.audio);
    expect(aula.duracaoAudio).toBe(aula.vozes[0]!.duracaoAudio);
  });

  it("a base é só questão real da VUNESP, com prova, gabarito e troca", () => {
    const aula = AULAS_VUNESP[0]!;
    expect(aula.base).toHaveLength(2);
    expect(aula.base[0]).toMatchObject({
      prova: expect.stringContaining("VUNESP 2025"),
      gabarito: "B",
    });
    expect(aula.base[1]).toMatchObject({
      prova: expect.stringContaining("VUNESP 2025"),
      gabarito: "D",
    });
    for (const item of aula.base) {
      expect(item.questao.trim().length).toBeGreaterThan(0);
      expect(item.troca.trim().length).toBeGreaterThan(0);
    }
  });

  it("aulaDoPar resolve só o Par 1; aulaDoDia resolve 14/12 e nada nos outros dias", () => {
    expect(aulaDoPar("fase1", 1)?.id).toBe(AULAS_VUNESP[0]!.id);
    expect(aulaDoPar("fase1", 2)).toBeUndefined();
    expect(aulaDoPar("fase2", 1)).toBeUndefined();
    expect(aulaDoDia(planoDia("2026-12-14")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    expect(aulaDoDia(planoDia("2026-12-15")!)).toBeUndefined();
    expect(aulaDoDia(planoDia("2026-12-13")!)).toBeUndefined();
  });

  it("aulaPrimeiro: a do dia quando há; senão, a primeira aula (a amostra) — decisão do dono, 07/12/2026", () => {
    // 14/12 tem aula: é a do dia.
    expect(aulaPrimeiro(planoDia("2026-12-14")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    // 09/12 (Fase 0, Decisão, dia 1 após o reset) e 15/12 não têm aula: entra a primeira (a amostra).
    expect(aulaPrimeiro(planoDia("2026-12-09")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    expect(aulaPrimeiro(planoDia("2026-12-15")!)?.id).toBe(AULAS_VUNESP[0]!.id);
  });
});

describe("aulas-vunesp — gramática, 5 temas (aprovada 09/12/2026)", () => {
  it("tem os 5 temas, nesta ordem, cada um com as 4 partes", () => {
    const aula = AULA_GRAMATICA_5_TEMAS;
    expect(aula.materia).toBe("Língua Portuguesa");
    expect(aula.assunto).toBe("Gramática — os 5 temas que mais caem");
    expect(aula.temas).toHaveLength(5);
    expect(aula.temas!.map((t) => t.titulo)).toEqual([
      "1. A função do QUE",
      "2. O uso da VÍRGULA",
      "3. O uso do PRONOME",
      "4. As funções do SE",
      "5. O pronome relativo QUE",
    ]);
    for (const tema of aula.temas!) {
      expect(tema.conceito.trim().length).toBeGreaterThan(0);
      expect(tema.diaADia.trim().length).toBeGreaterThan(0);
      expect(tema.tabela.length).toBeGreaterThanOrEqual(2);
      for (const linha of tema.tabela) {
        expect(linha.comando.trim().length).toBeGreaterThan(0);
        expect(linha.procure.trim().length).toBeGreaterThan(0);
        expect(linha.certa.trim().length).toBeGreaterThan(0);
        expect(linha.elimine.trim().length).toBeGreaterThan(0);
      }
      expect(tema.pegadinha.trim().length).toBeGreaterThan(0);
    }
  });

  it("frase para gravar, verificação e fonte são as aprovadas", () => {
    const aula = AULA_GRAMATICA_5_TEMAS;
    expect(aula.fraseGravar).toBe(
      "QUE — VÍRGULA — PRONOME — SE — RELATIVO: a banca cobra o que liga, o que separa e o que concorda.",
    );
    expect(aula.verificacao).toContain("Precisa-se de funcionários");
    expect(aula.respostaVerificacao).toContain("B — Índice de indeterminação do sujeito");
    expect(aula.respostaVerificacao).toContain("transitivo indireto");
    expect(aula.fonte).toContain("Celso Cunha");
    expect(aula.fonte).toContain("Nova Gramática do Português Contemporâneo");
  });

  it("só texto, sem áudio — o áudio fica para depois da aprovação dele", () => {
    const aula = AULA_GRAMATICA_5_TEMAS;
    expect(aula.audio).toBe("");
    expect(aula.duracaoAudio).toBe("");
    expect(aula.vozes).toHaveLength(0);
  });

  it("sem base da banca inventada: base vazia, sem questão, prova ou gabarito", () => {
    expect(AULA_GRAMATICA_5_TEMAS.base).toHaveLength(0);
  });

  it("aulaGramaticaDoDia: Semana 2 de Língua Portuguesa; nada nos outros dias", () => {
    // Semana 2 — Crase, Regência e Sintaxe: 21 a 24/12 (pares) e 25–26/12 (revisão).
    for (const data of ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24", "2026-12-25", "2026-12-26"]) {
      expect(aulaGramaticaDoDia(planoDia(data)!)?.id).toBe(AULA_GRAMATICA_5_TEMAS.id);
    }
    // Dia de descanso da Semana 2 não tem aula.
    expect(aulaGramaticaDoDia(planoDia("2026-12-27")!)).toBeUndefined();
    // Semana 1 (Interpretação) e Semana 3 (Constitucional/Administrativo) não têm.
    expect(aulaGramaticaDoDia(planoDia("2026-12-14")!)).toBeUndefined();
    expect(aulaGramaticaDoDia(planoDia("2026-12-28")!)).toBeUndefined();
  });

  it("aulaPrimeiro: a de gramática nos dias de gramática; a amostra nos demais", () => {
    expect(aulaPrimeiro(planoDia("2026-12-21")!)?.id).toBe(AULA_GRAMATICA_5_TEMAS.id);
    expect(aulaPrimeiro(planoDia("2026-12-25")!)?.id).toBe(AULA_GRAMATICA_5_TEMAS.id);
    expect(aulaPrimeiro(planoDia("2026-12-14")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    expect(aulaPrimeiro(planoDia("2026-12-15")!)?.id).toBe(AULAS_VUNESP[0]!.id);
  });
});
