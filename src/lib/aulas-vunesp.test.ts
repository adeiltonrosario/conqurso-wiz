import { describe, expect, it } from "vitest";
import { AULAS_VUNESP, aulaDoDia, aulaDoPar, aulaPrimeiro } from "./aulas-vunesp";
import { planoDia } from "./plano-vunesp";

describe("aulas-vunesp — amostra", () => {
  it("só há uma aula: a amostra do Par 1 (as demais só depois da aprovação)", () => {
    expect(AULAS_VUNESP).toHaveLength(1);
    const aula = AULAS_VUNESP[0]!;
    expect(aula.deck).toBe("fase1");
    expect(aula.parId).toBe(1);
    expect(aula.assunto).toContain("tese do autor");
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
