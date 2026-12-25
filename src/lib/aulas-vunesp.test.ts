import { describe, expect, it } from "vitest";
import {
  AULAS_VUNESP,
  AULA_CONCORDANCIA,
  AULA_CONCORDANCIA_NOMINAL_APROFUNDADA,
  AULA_CONECTIVOS_E_IDEIA_CENTRAL,
  AULA_CRASE,
  AULA_GRAMATICA_5_TEMAS,
  AULA_IMPROBIDADE_ARTS_9_E_11,
  AULA_MATEMATICA_TECELA_CONCEITO_PURO,
  AULA_MATEMATICA_TECELA_REGRA_DE_TRES,
  AULA_MORFOLOGIA,
  AULA_NOCOES_GERAIS_INTERPRETACAO,
  AULA_PAR1_INTERPRETACAO,
  AULA_REVISAO_CRASE_E_REGENCIA,
  AULA_SEQUENCIA_LOGICA_APROFUNDADA,
  AULA_SIGNIFICACAO_CONTEXTUAL,
  AULA_SINTAXE,
  aulaDoDia,
  aulaDoPar,
  aulaEspecificaDoDia,
  aulaGramaticaDoDia,
  aulaPrimeiro,
} from "./aulas-vunesp";
import { planoDia } from "./plano-vunesp";
import { PARES_FASE1 } from "./vunesp-fase1";

describe("aulas-vunesp — amostra", () => {
  it("há quinze aulas: a amostra, a de gramática, as 8 do lote de 11/12/2026, a de Sequência Lógica, a da tecelã, a de Conectivos Pares 7 e 8, a Revisão de crase e regência e a Tecelã conceito puro", () => {
    expect(AULAS_VUNESP).toHaveLength(15);
    const aula = AULAS_VUNESP[0]!;
    expect(aula.deck).toBe("fase1");
    expect(aula.parId).toBe(1);
    expect(aula.assunto).toContain("tese do autor");
    expect(AULAS_VUNESP[1]).toBe(AULA_GRAMATICA_5_TEMAS);
    // IDs únicos, sem repetir aula.
    expect(new Set(AULAS_VUNESP.map((a) => a.id)).size).toBe(AULAS_VUNESP.length);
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
    // 14/12 tem aula: é a do dia (Par 1).
    expect(aulaPrimeiro(planoDia("2026-12-14")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    // 09/12 (Fase 0, Decisão, dia 1 após o reset) não tem aula própria: entra a primeira (a amostra).
    expect(aulaPrimeiro(planoDia("2026-12-09")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    // 15/12 ganhou a aula de Significação no lote de 11/12/2026.
    expect(aulaPrimeiro(planoDia("2026-12-15")!)?.id).toBe(AULA_SIGNIFICACAO_CONTEXTUAL.id);
  });
});

describe("aulas-vunesp — leitura real + como cheguei (Par 1, aprovado 09/12/2026)", () => {
  it("a leitura é o editorial COMPLETO da Q1, reutilizado de vunesp-fase1.ts — nunca redigido nem resumido", () => {
    const aula = AULA_PAR1_INTERPRETACAO;
    const q1 = PARES_FASE1[0]!.questoes[0]!;
    const original = q1.versoes.find((v) => v.tipo === "original")!;
    const enunciado = original.enunciado;
    const inicio = enunciado.indexOf("Choque de realidade na Polônia");
    const fimFonte = enunciado.indexOf("\n(Editorial.");
    expect(inicio).toBeGreaterThanOrEqual(0);
    expect(fimFonte).toBeGreaterThan(inicio);
    // O texto da aula é exatamente o editorial do enunciado, sem a linha da fonte.
    expect(aula.leituraTexto!.texto).toBe(enunciado.slice(inicio, fimFonte));
    expect(aula.leituraTexto!.titulo).toBe("Choque de realidade na Polônia");
    expect(aula.leituraTexto!.fonte).toBe(
      "(Editorial. https://www.estadao.com.br/opiniao, 12.09.2025. Adaptado)",
    );
    // Texto completo: título + 5 parágrafos, com as frases que decidem a Q1.
    expect(aula.leituraTexto!.texto).toContain("19 drones russos penetraram o espaço aéreo da Polônia");
    expect(aula.leituraTexto!.texto).toContain("A guerra da Rússia está escalando, não acabando");
    expect(aula.leituraTexto!.texto).toContain("Reagir com firmeza já não é escalar, é dissuadir");
  });

  it("como cheguei à resposta: os 3 passos aprovados da Q1, gabarito B, e o fechamento", () => {
    const como = AULA_PAR1_INTERPRETACAO.comoCheguei!;
    expect(como.questao).toBe("Q1, gabarito B");
    expect(como.passos).toHaveLength(3);
    expect(como.passos[0]!.titulo).toBe("Passo 1 — Leia a conclusão primeiro");
    expect(como.passos[0]!.texto).toContain("fraqueza é um convite à agressão");
    expect(como.passos[0]!.texto).toContain("A tese é reagir com firmeza");
    expect(como.passos[1]!.titulo).toBe("Passo 2 — Localize a frase que decide");
    expect(como.passos[1]!.texto).toContain("A guerra da Rússia está escalando, não acabando");
    expect(como.passos[1]!.texto).toContain("Quem escala a violência é a Rússia");
    expect(como.passos[2]!.titulo).toBe("Passo 3 — Elimine a troca da banca");
    expect(como.passos[2]!.texto).toContain("países-membros da Otan que escalam a violência");
    expect(como.passos[2]!.texto).toContain("troca o agente");
    expect(como.fechamento).toBe(
      "Leia o texto, ache a frase da tese, e confira quem faz a ação antes de olhar as alternativas.",
    );
  });

  it("só ADICIONOU: Conceito Essencial e os demais modelos continuam intactos", () => {
    const aula = AULA_PAR1_INTERPRETACAO;
    expect(aula.conceito).toContain("leia a conclusão antes de olhar as alternativas");
    expect(aula.diaADia).toContain("passageiro");
    expect(aula.tabela).toHaveLength(3);
    expect(aula.pegadinha).toContain("Q1, gabarito B");
    expect(aula.pegadinha).toContain("Q2, gabarito D");
    expect(aula.verificacao).toContain("ao contrário da ideia predominante");
    expect(aula.respostaVerificacao).toBe("É a ideia que ele derruba. A tese é a nova.");
    expect(aula.fraseGravar).toBe(
      "Procure a conclusão para a posição do autor; a ideia predominante refutada não é a tese dele.",
    );
    expect(aula.base).toHaveLength(2);
    expect(aula.base[0]!.gabarito).toBe("B");
  });

  it("a aula de gramática não ganha as seções (só o Par 1 tem texto real)", () => {
    expect(AULA_GRAMATICA_5_TEMAS.leituraTexto).toBeUndefined();
    expect(AULA_GRAMATICA_5_TEMAS.comoCheguei).toBeUndefined();
  });

  it("áudios das seções (aprovado 09/12/2026): Aria lê o texto, o palhaço explica — sem misturar as vozes", () => {
    const aula = AULA_PAR1_INTERPRETACAO;
    expect(aula.leituraTexto!.audio).toBe("/aulas/aula-par1-leitura-texto-voz-aria.mp3");
    expect(aula.leituraTexto!.voz).toBe("Aria");
    expect(aula.leituraTexto!.duracaoAudio).toBe("3min12s");
    expect(aula.comoCheguei!.audio).toBe(
      "/aulas/aula-par1-explicacao-como-cheguei-voz-palhaco.mp3",
    );
    expect(aula.comoCheguei!.voz).toBe("Palhaço");
    expect(aula.comoCheguei!.duracaoAudio).toBe("50s");
    // Os dois áudios da aula inteira (mesmo roteiro, troca de voz) não mudam.
    expect(aula.vozes).toHaveLength(2);
    expect(aula.vozes[0]!.id).toBe("palhaco");
    expect(aula.vozes[1]!.id).toBe("aria");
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

  it("aulaPrimeiro: a de gramática nos dias de gramática sem aula específica; a amostra nos demais", () => {
    // 21/12 continua da gramática; 25/12 é a Revisão de crase e regência (aprovada em 24/12/2026).
    expect(aulaPrimeiro(planoDia("2026-12-21")!)?.id).toBe(AULA_GRAMATICA_5_TEMAS.id);
    expect(aulaPrimeiro(planoDia("2026-12-25")!)?.id).toBe(AULA_REVISAO_CRASE_E_REGENCIA.id);
    expect(aulaPrimeiro(planoDia("2026-12-14")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    expect(aulaPrimeiro(planoDia("2026-12-15")!)?.id).toBe(AULA_SIGNIFICACAO_CONTEXTUAL.id);
  });
});

describe("aulas-vunesp — lote de 11/12/2026 (8 aulas com áudio da Ária)", () => {
  const LOTE = [
    AULA_IMPROBIDADE_ARTS_9_E_11,
    AULA_CRASE,
    AULA_SIGNIFICACAO_CONTEXTUAL,
    AULA_NOCOES_GERAIS_INTERPRETACAO,
    AULA_CONCORDANCIA_NOMINAL_APROFUNDADA,
    AULA_MATEMATICA_TECELA_REGRA_DE_TRES,
  AULA_MORFOLOGIA,
    AULA_SINTAXE,
    AULA_CONCORDANCIA,
  ];

  it("cada aula do lote tem as 4 partes, verificação com resposta, frase e base", () => {
    for (const aula of LOTE) {
      expect(aula.conceito.trim().length, aula.id).toBeGreaterThan(0);
      expect(aula.diaADia.trim().length, aula.id).toBeGreaterThan(0);
      expect(aula.tabela.length, aula.id).toBeGreaterThanOrEqual(2);
      for (const linha of aula.tabela) {
        expect(linha.comando.trim().length, aula.id).toBeGreaterThan(0);
        expect(linha.procure.trim().length, aula.id).toBeGreaterThan(0);
        expect(linha.certa.trim().length, aula.id).toBeGreaterThan(0);
        expect(linha.elimine.trim().length, aula.id).toBeGreaterThan(0);
      }
      expect(aula.pegadinha.trim().length, aula.id).toBeGreaterThan(0);
      expect(aula.verificacao.trim().length, aula.id).toBeGreaterThan(0);
      expect(aula.respostaVerificacao.trim().length, aula.id).toBeGreaterThan(0);
      expect(aula.fraseGravar.trim().length, aula.id).toBeGreaterThan(0);
      expect(aula.base.length, aula.id).toBeGreaterThan(0);
      for (const item of aula.base) {
        expect(item.questao.trim().length, aula.id).toBeGreaterThan(0);
        expect(item.prova.trim().length, aula.id).toBeGreaterThan(0);
        expect(item.gabarito.trim().length, aula.id).toBeGreaterThan(0);
        expect(item.troca.trim().length, aula.id).toBeGreaterThan(0);
      }
    }
  });

  it("cada aula do lote tem um áudio só, voz da Ária, em public/aulas", () => {
    for (const aula of LOTE) {
      expect(aula.vozes, aula.id).toHaveLength(1);
      expect(aula.vozes[0]!.id, aula.id).toBe("aria");
      expect(aula.vozes[0]!.rotulo, aula.id).toBe("Aria");
      expect(aula.audio, aula.id).toBe(aula.vozes[0]!.audio);
      expect(aula.audio.startsWith("/aulas/"), aula.id).toBe(true);
      expect(aula.audio.endsWith("-voz-aria.mp3"), aula.id).toBe(true);
      expect(aula.duracaoAudio, aula.id).toBe(aula.vozes[0]!.duracaoAudio);
      expect(aula.duracaoAudio, aula.id).toMatch(/^\d+min\d{2}s$/);
    }
  });

  it("a aprofundada tem 2 temas, um por questão de prova diferente", () => {
    const aula = AULA_CONCORDANCIA_NOMINAL_APROFUNDADA;
    expect(aula.temas).toHaveLength(2);
    const titulos = aula.temas!.map((t) => t.titulo).join(" | ");
    expect(titulos).toContain("Escrevente");
    expect(titulos).toContain("ARSESP");
    for (const tema of aula.temas!) {
      expect(tema.conceito.trim().length).toBeGreaterThan(0);
      expect(tema.diaADia.trim().length).toBeGreaterThan(0);
      // Uma linha da tabela por alternativa (a–e).
      expect(tema.tabela).toHaveLength(5);
      expect(tema.pegadinha.trim().length).toBeGreaterThan(0);
    }
    expect(aula.base).toHaveLength(2);
    expect(aula.base.map((b) => b.gabarito).sort()).toEqual(["A", "B"]);
    expect(aula.duracaoAudio).toBe("13min52s");
  });

  it("aulaEspecificaDoDia: cada aula no dia do seu assunto", () => {
    expect(aulaEspecificaDoDia(planoDia("2026-12-11")!)?.id).toBe(AULA_IMPROBIDADE_ARTS_9_E_11.id);
    expect(aulaEspecificaDoDia(planoDia("2026-12-12")!)?.id).toBe(AULA_CRASE.id);
    for (const data of ["2026-12-15", "2026-12-16"]) {
      expect(aulaEspecificaDoDia(planoDia(data)!)?.id).toBe(AULA_SIGNIFICACAO_CONTEXTUAL.id);
    }
    expect(aulaEspecificaDoDia(planoDia("2026-12-17")!)?.id).toBe(
      AULA_CONECTIVOS_E_IDEIA_CENTRAL.id,
    );
    expect(aulaEspecificaDoDia(planoDia("2026-12-18")!)?.id).toBe(
      AULA_NOCOES_GERAIS_INTERPRETACAO.id,
    );
    expect(aulaEspecificaDoDia(planoDia("2026-12-23")!)?.id).toBe(
      AULA_CONCORDANCIA_NOMINAL_APROFUNDADA.id,
    );
    expect(aulaEspecificaDoDia(planoDia("2026-12-24")!)?.id).toBe(AULA_MORFOLOGIA.id);
    expect(aulaEspecificaDoDia(planoDia("2026-12-25")!)?.id).toBe(AULA_REVISAO_CRASE_E_REGENCIA.id);
    expect(aulaEspecificaDoDia(planoDia("2026-12-26")!)?.id).toBe(AULA_CONCORDANCIA.id);
    // Semana 7 (Raciocínio Lógico): Sequência lógica aprofundada em 25/01/2027.
    expect(aulaEspecificaDoDia(planoDia("2027-01-25")!)?.id).toBe(
      AULA_SEQUENCIA_LOGICA_APROFUNDADA.id,
    );
    // Dias sem aula específica: nada.
    for (const data of ["2026-12-09", "2026-12-10", "2026-12-14", "2026-12-19", "2026-12-21"]) {
      expect(aulaEspecificaDoDia(planoDia(data)!)).toBeUndefined();
    }
    // Domingo de descanso não tem aula.
    expect(aulaEspecificaDoDia(planoDia("2026-12-13")!)).toBeUndefined();
    expect(aulaEspecificaDoDia(planoDia("2026-12-27")!)).toBeUndefined();
  });

  it("aulaPrimeiro: específica vence gramática e Par; gramática mantém 21 e 22/12", () => {
    // Semana 2: 21 e 22/12 gramática; 23 aprofundada; 24 Morfologia; 25 Revisão de crase e regência; 26 Concordância.
    expect(aulaPrimeiro(planoDia("2026-12-21")!)?.id).toBe(AULA_GRAMATICA_5_TEMAS.id);
    expect(aulaPrimeiro(planoDia("2026-12-22")!)?.id).toBe(AULA_GRAMATICA_5_TEMAS.id);
    expect(aulaPrimeiro(planoDia("2026-12-23")!)?.id).toBe(
      AULA_CONCORDANCIA_NOMINAL_APROFUNDADA.id,
    );
    expect(aulaPrimeiro(planoDia("2026-12-24")!)?.id).toBe(AULA_MORFOLOGIA.id);
    expect(aulaPrimeiro(planoDia("2026-12-25")!)?.id).toBe(AULA_REVISAO_CRASE_E_REGENCIA.id);
    expect(aulaPrimeiro(planoDia("2026-12-26")!)?.id).toBe(AULA_CONCORDANCIA.id);
    // Semana 0 e 1: Improbidade, Crase, Significação, Noções Gerais.
    expect(aulaPrimeiro(planoDia("2026-12-11")!)?.id).toBe(AULA_IMPROBIDADE_ARTS_9_E_11.id);
    expect(aulaPrimeiro(planoDia("2026-12-12")!)?.id).toBe(AULA_CRASE.id);
    expect(aulaPrimeiro(planoDia("2026-12-18")!)?.id).toBe(AULA_NOCOES_GERAIS_INTERPRETACAO.id);
    // Dia sem aula própria continua com a amostra (quebra-galho).
    expect(aulaPrimeiro(planoDia("2026-12-10")!)?.id).toBe(AULAS_VUNESP[0]!.id);
    expect(aulaPrimeiro(planoDia("2026-12-19")!)?.id).toBe(AULAS_VUNESP[0]!.id);
  });
});

describe("aulas-vunesp — Sequência Lógica aprofundada (aprovada 11/12/2026)", () => {
  it("tem 2 temas, um por questão de prova diferente, com tabela de 5 linhas", () => {
    const aula = AULA_SEQUENCIA_LOGICA_APROFUNDADA;
    expect(aula.materia).toBe("Raciocínio Lógico");
    expect(aula.deck).toBe("fase2");
    expect(aula.temas).toHaveLength(2);
    const titulos = aula.temas!.map((t) => t.titulo).join(" | ");
    expect(titulos).toContain("2024");
    expect(titulos).toContain("2025");
    for (const tema of aula.temas!) {
      expect(tema.conceito.trim().length).toBeGreaterThan(0);
      expect(tema.diaADia.trim().length).toBeGreaterThan(0);
      // Uma linha da tabela por alternativa (a–e).
      expect(tema.tabela).toHaveLength(5);
      expect(tema.pegadinha.trim().length).toBeGreaterThan(0);
    }
    expect(aula.tabela).toHaveLength(10);
    expect(aula.base).toHaveLength(2);
    expect(aula.base[0]!.gabarito).toContain("31");
    expect(aula.base[1]!.gabarito).toContain("301");
    expect(aula.fraseGravar).toContain("Ache o bloco, ache o primeiro");
  });

  it("um áudio só, voz da Ária, 14min38s, em public/aulas", () => {
    const aula = AULA_SEQUENCIA_LOGICA_APROFUNDADA;
    expect(aula.vozes).toHaveLength(1);
    expect(aula.vozes[0]!.id).toBe("aria");
    expect(aula.audio).toBe("/aulas/aula-sequencia-logica-aprofundada-voz-aria.mp3");
    expect(aula.duracaoAudio).toBe("14min38s");
  });

  it("aulaPrimeiro em 25/01/2027 é a de Sequência Lógica (Semana 7 — Raciocínio Lógico)", () => {
    expect(aulaPrimeiro(planoDia("2027-01-25")!)?.id).toBe(
      AULA_SEQUENCIA_LOGICA_APROFUNDADA.id,
    );
  });
});

describe("aula da tecelã — Matemática, regra de três", () => {
  it("está na biblioteca, com áudio da Aria e ligada a 03/02/2027 (Semana 8, Par 23)", () => {
    expect(AULAS_VUNESP).toContain(AULA_MATEMATICA_TECELA_REGRA_DE_TRES);
    expect(AULA_MATEMATICA_TECELA_REGRA_DE_TRES.materia).toBe("Matemática");
    expect(AULA_MATEMATICA_TECELA_REGRA_DE_TRES.audio).toBe(
      "/aulas/matematica-tecela-regra-de-tres-voz-aria.mp3",
    );
    expect(AULA_MATEMATICA_TECELA_REGRA_DE_TRES.duracaoAudio).toBe("5min42s");
    expect(aulaEspecificaDoDia(planoDia("2027-02-03")!)?.id).toBe(
      AULA_MATEMATICA_TECELA_REGRA_DE_TRES.id,
    );
    expect(AULA_MATEMATICA_TECELA_REGRA_DE_TRES.fraseGravar).toContain("receita, ritmo e pergunta");
  });
});

describe("aula Revisão de crase e regência (aprovada em 24/12/2026)", () => {
  it("está na biblioteca, áudio único nas duas vozes, ligada a 25/12/2026", () => {
    expect(AULAS_VUNESP).toContain(AULA_REVISAO_CRASE_E_REGENCIA);
    expect(AULA_REVISAO_CRASE_E_REGENCIA.materia).toBe("Língua Portuguesa");
    expect(AULA_REVISAO_CRASE_E_REGENCIA.audio).toBe(
      "/aulas/aula-revisao-crase-e-regencia-vozes-ijireh-e-aria.mp3",
    );
    expect(AULA_REVISAO_CRASE_E_REGENCIA.duracaoAudio).toBe("6min24s");
    expect(AULA_REVISAO_CRASE_E_REGENCIA.vozes).toHaveLength(1);
    expect(AULA_REVISAO_CRASE_E_REGENCIA.vozes[0]!.rotulo).toBe("IJirêh e Aria");
    expect(AULA_REVISAO_CRASE_E_REGENCIA.vozes[0]!.audio).toBe(
      AULA_REVISAO_CRASE_E_REGENCIA.audio,
    );
    expect(aulaEspecificaDoDia(planoDia("2026-12-25")!)?.id).toBe(
      AULA_REVISAO_CRASE_E_REGENCIA.id,
    );
    expect(aulaPrimeiro(planoDia("2026-12-25")!)?.id).toBe(
      AULA_REVISAO_CRASE_E_REGENCIA.id,
    );
    // Sintaxe continua na biblioteca (lista do fone), só saiu do dia 25/12.
    expect(AULAS_VUNESP).toContain(AULA_SINTAXE);
    expect(AULA_REVISAO_CRASE_E_REGENCIA.fraseGravar).toContain(
      "Julgue a regência primeiro",
    );
    expect(AULA_REVISAO_CRASE_E_REGENCIA.base.length).toBeGreaterThan(0);
  });
});

describe("aula Tecelã — conceito puro de fração (modelo do dono, 25/12/2026)", () => {
  it("está na biblioteca, Matemática, áudio único Aria 5min55s, sem dia próprio", () => {
    expect(AULAS_VUNESP).toContain(AULA_MATEMATICA_TECELA_CONCEITO_PURO);
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.materia).toBe("Matemática");
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.assunto).toBe("Tecelã — conceito puro de fração");
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.audio).toBe(
      "/aulas/matematica-tecela-conceito-puro-fracao-voz-aria.mp3",
    );
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.duracaoAudio).toBe("5min55s");
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.vozes).toHaveLength(1);
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.vozes[0]!.id).toBe("aria");
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.conceito).toContain("simplifique");
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.conceito).toContain("7/12");
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.base).toHaveLength(3);
    expect(AULA_MATEMATICA_TECELA_CONCEITO_PURO.fraseGravar).toContain(
      "partes somam o inteiro",
    );
  });
});
