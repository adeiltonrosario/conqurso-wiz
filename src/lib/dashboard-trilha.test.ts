import { describe, expect, it } from "vitest";
import {
  resumoDashboard,
  sequenciaDiasEstudados,
  topDesempenho,
} from "./dashboard-trilha";
import type { HistoricoRevisao } from "./revisao";
import type { Tarefa, Trilha } from "./trilha";

function tarefa(data: string, concluida: boolean, materia = "Português"): Tarefa {
  return {
    id: `${data}-${materia}`,
    data,
    materia,
    topico: "Tópico",
    rota: "/questoes",
    minutos: 30,
    concluida,
  };
}

function trilha(tarefas: Tarefa[], dataProva = "2027-03-14"): Trilha {
  return { cargo: "Escrevente", banca: "VUNESP", dataProva, tarefas, ultimoPonto: null };
}

function historico(
  linhas: { materia: string; acertos: number; erros: number }[],
): HistoricoRevisao {
  const cards: HistoricoRevisao["cards"] = {};
  linhas.forEach(({ materia, acertos, erros }, i) => {
    cards[`q${i}`] = {
      questao: {
        id: `q${i}`,
        banca: "VUNESP",
        grupo: "Conhecimento Específico",
        materia,
        enunciado: `Enunciado q${i}`,
        alternativas: [
          { letra: "A", texto: "A", correta: true, explicacao: "" },
          { letra: "B", texto: "B", correta: false, explicacao: "" },
        ],
        explicacao: "",
      },
      materia,
      acertos,
      erros,
      facilidade: 2.5,
      intervalo: 1,
      sequencia: 0,
      ultimaRevisao: 0,
      proximaRevisao: 0,
    };
  });
  return { cards };
}

describe("sequenciaDiasEstudados", () => {
  it("conta os dias seguidos até hoje", () => {
    const tarefas = [
      tarefa("2026-12-03", true),
      tarefa("2026-12-04", true),
      tarefa("2026-12-05", true),
    ];
    expect(sequenciaDiasEstudados(tarefas, "2026-12-05")).toBe(3);
  });

  it("vale ontem quando hoje ainda não estudou", () => {
    const tarefas = [tarefa("2026-12-04", true), tarefa("2026-12-05", false)];
    expect(sequenciaDiasEstudados(tarefas, "2026-12-05")).toBe(1);
  });

  it("quebra quando há um dia sem estudo no meio", () => {
    const tarefas = [
      tarefa("2026-12-01", true),
      tarefa("2026-12-02", true),
      // 03 sem estudo
      tarefa("2026-12-04", true),
      tarefa("2026-12-05", true),
    ];
    expect(sequenciaDiasEstudados(tarefas, "2026-12-05")).toBe(2);
  });

  it("é 0 sem tarefa concluída e sem estudo hoje nem ontem", () => {
    expect(sequenciaDiasEstudados([], "2026-12-05")).toBe(0);
    expect(
      sequenciaDiasEstudados([tarefa("2026-12-01", true)], "2026-12-05"),
    ).toBe(0);
  });
});

describe("topDesempenho", () => {
  it("traz as 3 matérias com mais questões e a mais fraca", () => {
    const h = historico([
      { materia: "Português", acertos: 11, erros: 1 },
      { materia: "Direito Penal", acertos: 2, erros: 8 },
      { materia: "Matemática", acertos: 4, erros: 4 },
      { materia: "Informática", acertos: 1, erros: 0 },
    ]);
    const { top3, maisFraca } = topDesempenho(h);
    expect(top3.map((m) => m.materia)).toEqual([
      "Português",
      "Direito Penal",
      "Matemática",
    ]);
    expect(maisFraca).toBe("Direito Penal");
  });

  it("só soma o estudo ativo: outro estudo e antigo sem estudo ficam fora", () => {
    const h = historico([{ materia: "Português", acertos: 5, erros: 5 }]);
    const base = h.cards["q0"]!;
    h.cards["agente"] = {
      ...base, materia: "Fraca do Agente", acertos: 0, erros: 9,
      questao: { ...base.questao, id: "agente", banca: "Cebraspe", estudo: "estudo-agente", materia: "Fraca do Agente" },
    };
    h.cards["antigo"] = {
      ...base, materia: "Antiga Cebraspe", acertos: 0, erros: 9,
      questao: { ...base.questao, id: "antigo", banca: "Cebraspe", materia: "Antiga Cebraspe" },
    };
    const { top3, maisFraca } = topDesempenho(h);
    expect(top3.map((m) => m.materia)).toEqual(["Português"]);
    expect(maisFraca).toBe("Português");
  });

  it("não inventa desempenho sem histórico", () => {
    const { top3, maisFraca } = topDesempenho({ cards: {} });
    expect(top3).toEqual([]);
    expect(maisFraca).toBeNull();
  });
});

describe("resumoDashboard", () => {
  it("resume dias, tarefas de hoje, progresso e sequência", () => {
    const t = trilha([
      tarefa("2026-12-05", true),
      tarefa("2026-12-05", false),
      tarefa("2026-12-04", true),
    ]);
    const r = resumoDashboard(t, "2026-12-05");
    expect(r.tarefasHoje).toEqual({ feitas: 1, total: 2 });
    expect(r.progresso).toEqual({ feitas: 2, total: 3, taxa: 2 / 3 });
    expect(r.sequencia).toBe(2);
  });

  it("dias até a prova é null sem data definida", () => {
    const r = resumoDashboard(trilha([], ""), "2026-12-05");
    expect(r.diasAteProva).toBeNull();
    expect(r.progresso).toEqual({ feitas: 0, total: 0, taxa: 0 });
  });
});
