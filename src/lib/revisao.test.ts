import { describe, expect, it } from "vitest";
import {
  bancaDoCard,
  bancasDoHistorico,
  filaDeHoje,
  materiaMaisFraca,
  proximaData,
  resumoPorMateria,
  resumoRespostasDoDia,
  type CardRevisao,
  type HistoricoRevisao,
} from "./revisao";
import type { Questao } from "./ai.functions";

function questao(id: string, banca: string, materia: string): Questao {
  return {
    id,
    banca,
    grupo: "Conhecimento Geral",
    materia,
    enunciado: `Enunciado ${id}`,
    alternativas: [{ letra: "A", texto: "x", correta: true, explicacao: "" }],
    explicacao: "",
  };
}

function card(
  id: string,
  banca: string,
  materia: string,
  overrides: Partial<CardRevisao> = {},
): CardRevisao {
  return {
    questao: questao(id, banca, materia),
    materia,
    acertos: 0,
    erros: 1,
    facilidade: 2.5,
    intervalo: 0,
    sequencia: 0,
    ultimaRevisao: 0,
    // Vencido por padrão.
    proximaRevisao: 0,
    ...overrides,
  };
}

function historico(cards: CardRevisao[]): HistoricoRevisao {
  return { cards: Object.fromEntries(cards.map((c, i) => [`c${i}`, c])) };
}

describe("filtro por concurso (banca)", () => {
  const h = historico([
    card("a1", "AOCP", "Legislação Extravagante", { acertos: 9, erros: 1 }),
    card("a2", "AOCP", "Legislação Extravagante", { acertos: 0, erros: 2 }),
    card("v1", "VUNESP", "Língua Portuguesa", { acertos: 8, erros: 2 }),
    card("v2", "VUNESP", "LÍNGUA PORTUGUESA", { acertos: 0, erros: 5 }),
    card("v3", "", "Direito Administrativo", { acertos: 0, erros: 1 }),
  ]);

  it("bancaDoCard usa a banca da questão; sem banca cai em 'Sem banca'", () => {
    expect(bancaDoCard(card("x", "AOCP", "M"))).toBe("AOCP");
    expect(bancaDoCard(card("x", "  ", "M"))).toBe("Sem banca");
  });

  it("bancasDoHistorico só lista bancas dos estudos, sem repetir", () => {
    // AOCP e "Sem banca" são questão solta do acervo: não viram filtro.
    expect(bancasDoHistorico(h)).toEqual(["VUNESP"]);
  });

  it("filaDeHoje só traz os vencidos da banca pedida; sem filtro traz todos", () => {
    // A fila ordena por erros (mais erros primeiro).
    expect(filaDeHoje(h, null, "AOCP").map((c) => c.questao.id)).toEqual(["a2", "a1"]);
    expect(filaDeHoje(h, null, "VUNESP").map((c) => c.questao.id)).toEqual(["v2", "v1"]);
    expect(filaDeHoje(h).map((c) => c.questao.id)).toEqual(["v2", "a2", "v1", "a1", "v3"]);
    expect(filaDeHoje(h, null, "FCC")).toEqual([]);
  });

  it("filaDeHoje respeita o vencimento dentro do filtro", () => {
    const futuro = historico([
      card("a1", "AOCP", "M", { proximaRevisao: Date.now() + 60_000 }),
      card("v1", "VUNESP", "M"),
    ]);
    expect(filaDeHoje(futuro, null, "AOCP")).toEqual([]);
    expect(filaDeHoje(futuro, null, "VUNESP").map((c) => c.questao.id)).toEqual(["v1"]);
  });

  it("resumoPorMateria só soma a banca pedida", () => {
    const resumo = resumoPorMateria(h, "AOCP");
    expect(resumo).toHaveLength(1);
    expect(resumo[0]).toMatchObject({ materia: "Legislação Extravagante", total: 2 });
    expect(resumoPorMateria(h, "FCC")).toEqual([]);
  });

  it("proximaData e materiaMaisFraca respeitam o filtro", () => {
    const futuro = Date.now() + 60_000;
    const hh = historico([
      card("a1", "AOCP", "Fraca", { proximaRevisao: futuro, acertos: 0, erros: 3 }),
      card("v1", "VUNESP", "Forte", { proximaRevisao: futuro + 60_000, acertos: 9, erros: 1 }),
    ]);
    expect(proximaData(hh, "AOCP")).toBe(futuro);
    expect(proximaData(hh, "VUNESP")).toBe(futuro + 60_000);
    expect(proximaData(hh, "FCC")).toBeNull();
    expect(materiaMaisFraca(hh, "AOCP")).toBe("Fraca");
    expect(materiaMaisFraca(hh, "VUNESP")).toBe("Forte");
    expect(materiaMaisFraca(hh, "FCC")).toBeNull();
  });
});

describe("resumo por matéria normalizado", () => {
  it("caixa alta e espaços não dividem a mesma matéria; exibe o rótulo mais frequente", () => {
    const h = historico([
      card("p1", "VUNESP", "Língua Portuguesa", { acertos: 8, erros: 2 }),
      card("p2", "VUNESP", "LÍNGUA PORTUGUESA", { acertos: 0, erros: 5 }),
      card("p3", "VUNESP", "  língua   portuguesa ", { acertos: 5, erros: 0 }),
    ]);
    const resumo = resumoPorMateria(h);
    expect(resumo).toHaveLength(1);
    expect(resumo[0]).toMatchObject({
      materia: "Língua Portuguesa",
      total: 3,
      acertos: 13,
      erros: 7,
      vencidos: 3,
    });
  });

  it("matérias diferentes continuam separadas, ordenadas da mais fraca para a mais forte", () => {
    const h = historico([
      card("f1", "AOCP", "Forte", { acertos: 9, erros: 1 }),
      card("f2", "AOCP", "Fraca", { acertos: 0, erros: 4 }),
    ]);
    const resumo = resumoPorMateria(h);
    expect(resumo.map((m) => m.materia)).toEqual(["Fraca", "Forte"]);
  });
});

describe("resumoRespostasDoDia — respostas do dia (09/12/2026)", () => {
  // Datas locais (o aparelho conta o dia à meia-noite local).
  const dia9 = new Date(2026, 11, 9, 10, 0).getTime();
  const dia8 = new Date(2026, 11, 8, 18, 30).getTime();

  it("só conta os cartões com última revisão no dia; sequencia > 0 é acerto", () => {
    const h = historico([
      card("a", "VUNESP", "M", { ultimaRevisao: dia9, sequencia: 2, acertos: 2, erros: 0 }),
      card("b", "VUNESP", "M", { ultimaRevisao: dia9, sequencia: 0, acertos: 0, erros: 1 }),
      card("c", "VUNESP", "M", { ultimaRevisao: dia8, sequencia: 3, acertos: 3, erros: 0 }),
      card("d", "VUNESP", "M", { ultimaRevisao: 0, sequencia: 0 }),
    ]);
    expect(resumoRespostasDoDia(h, "2026-12-09")).toEqual({
      revisadas: 2,
      certas: 1,
      erradas: 1,
    });
    expect(resumoRespostasDoDia(h, "2026-12-08")).toEqual({
      revisadas: 1,
      certas: 1,
      erradas: 0,
    });
    expect(resumoRespostasDoDia(h, "2026-12-10")).toEqual({
      revisadas: 0,
      certas: 0,
      erradas: 0,
    });
  });
});

describe("revisar do estudo novo — mesmo padrão TJ SP, sem misturar (19/12/2026)", () => {
  it("Agente e Penal são Cebraspe mas históricos separados por estudo", async () => {
    const { questaoRealParaRevisao } = await import("./revisao");
    const base = { prova: "PC PE 2024", ano: 2024, cargo: "Agente", numero: 1, materia: "Português", assunto: null, enunciado: "E", alternativas: ["a", "b"], gabarito: "A" };
    const qa = questaoRealParaRevisao({ ...base, id: "q1" }, "Cebraspe", "estudo-agente");
    const qp = questaoRealParaRevisao({ ...base, id: "q1" }, "Cebraspe", "estudo-penal");
    expect(qa.id).not.toBe(qp.id);
    expect(qa.alternativas[0]).toMatchObject({ letra: "A", correta: true });
    const h = historico([
      { ...card("x", "Cebraspe", "Português"), questao: qa },
      { ...card("y", "Cebraspe", "Português"), questao: qp },
      card("v", "VUNESP", "Português"),
    ]);
    expect(filaDeHoje(h, null, "Cebraspe", "estudo-agente")).toHaveLength(1);
    expect(resumoPorMateria(h, "cebraspe", "estudo-penal")[0]?.total).toBe(1);
    expect(resumoPorMateria(h, "Cebraspe", "estudo-agente")[0]?.vencidos).toBe(1);
  });
});
