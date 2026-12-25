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

describe("regra única de pertencimento — Revisar por estudo (25/12/2026)", () => {
  const TJ = { estudoId: "tj-sp", banca: "VUNESP" };
  const AGENTE = { estudoId: "estudo-agente", banca: "Cebraspe" };
  const PENAL = { estudoId: "estudo-penal", banca: "Cebraspe" };
  const TRT08 = { estudoId: "estudo-trt08", banca: "FCC" };

  function carimbado(id: string, banca: string, estudo: string, materia = "Português") {
    const c = card(id, banca, materia);
    return { ...c, questao: { ...c.questao, estudo } };
  }

  it("carimbado pertence só ao seu estudo; outro estudo da mesma banca fica fora", async () => {
    const { cardPertenceAoEstudo } = await import("./revisao");
    expect(cardPertenceAoEstudo(carimbado("a", "Cebraspe", "estudo-agente"), AGENTE)).toBe(true);
    expect(cardPertenceAoEstudo(carimbado("a", "Cebraspe", "estudo-agente"), PENAL)).toBe(false);
    expect(cardPertenceAoEstudo(carimbado("a", "Cebraspe", "estudo-agente"), TJ)).toBe(false);
    expect(cardPertenceAoEstudo(carimbado("t", "FCC", "estudo-trt01"), TRT08)).toBe(false);
  });

  it("antigo sem carimbo: VUNESP pertence ao Escrevente (único estudo VUNESP); Cebraspe/FCC sem carimbo não pertence a nenhum", async () => {
    const { cardPertenceAoEstudo, leituraPertenceAoEstudo } = await import("./revisao");
    expect(cardPertenceAoEstudo(card("v", "VUNESP", "Português"), TJ)).toBe(true);
    expect(cardPertenceAoEstudo(card("c", "Cebraspe", "Português"), AGENTE)).toBe(false);
    expect(cardPertenceAoEstudo(card("c", "Cebraspe", "Português"), PENAL)).toBe(false);
    expect(cardPertenceAoEstudo(card("f", "FCC", "Português"), TRT08)).toBe(false);
    expect(cardPertenceAoEstudo(card("s", "", "Português"), TJ)).toBe(false);
    // Leitura antiga do TJ não tinha banca nem estudo; a de Cebraspe/FCC
    // sempre gravou banca+estudo, então sem carimbo ela é ambígua.
    expect(leituraPertenceAoEstudo({}, TJ)).toBe(true);
    expect(leituraPertenceAoEstudo({ banca: "VUNESP" }, TJ)).toBe(true);
    expect(leituraPertenceAoEstudo({ banca: "Cebraspe" }, AGENTE)).toBe(false);
    expect(leituraPertenceAoEstudo({ banca: "Cebraspe", estudoId: "estudo-penal" }, AGENTE)).toBe(false);
    expect(leituraPertenceAoEstudo({ banca: "Cebraspe", estudoId: "estudo-penal" }, PENAL)).toBe(true);
  });

  it("fila, resumo, vencidas e matéria mais fraca só do estudo ativo", () => {
    const h = historico([
      carimbado("a1", "Cebraspe", "estudo-agente", "Fraca Agente"),
      carimbado("p1", "Cebraspe", "estudo-penal", "Fraca Penal"),
      card("c-antigo", "Cebraspe", "Antiga Sem Estudo"),
      card("v1", "VUNESP", "Português"),
    ]);
    expect(filaDeHoje(h, null, "Cebraspe", "estudo-agente").map((c) => c.questao.id)).toEqual(["a1"]);
    expect(filaDeHoje(h, null, "Cebraspe", "estudo-penal").map((c) => c.questao.id)).toEqual(["p1"]);
    expect(filaDeHoje(h, null, "VUNESP", "tj-sp").map((c) => c.questao.id)).toEqual(["v1"]);
    expect(resumoPorMateria(h, "Cebraspe", "estudo-agente").map((m) => m.materia)).toEqual(["Fraca Agente"]);
    expect(materiaMaisFraca(h, "Cebraspe", "estudo-penal")).toBe("Fraca Penal");
    // Sem estudo salvo (estudoId "") nada entra: não mistura por banca.
    expect(filaDeHoje(h, null, "Cebraspe", "")).toEqual([]);
  });

  it("histórico antigo da banca: sem carimbo e ambíguo, fora dos números, sem apagar", async () => {
    const { historicoAntigoDaBanca } = await import("./revisao");
    const h = historico([
      carimbado("a1", "Cebraspe", "estudo-agente"),
      card("c-antigo", "Cebraspe", "Antiga"),
      card("f-antigo", "FCC", "Antiga FCC"),
      card("v1", "VUNESP", "Português"),
      card("s1", "", "Sem Banca"),
    ]);
    expect(historicoAntigoDaBanca(h, AGENTE).map((c) => c.questao.id).sort()).toEqual(["c-antigo", "s1"]);
    expect(historicoAntigoDaBanca(h, TRT08).map((c) => c.questao.id).sort()).toEqual(["f-antigo", "s1"]);
    // No TJ, VUNESP sem carimbo é do Escrevente: antigo é só o sem banca.
    expect(historicoAntigoDaBanca(h, TJ).map((c) => c.questao.id)).toEqual(["s1"]);
  });

  it("reforço pega só questão real da banca/matéria, fora do histórico do estudo", async () => {
    const { selecionarReforcoReal } = await import("./revisao");
    const real = (id: string, banca: string, materia: string) => ({
      ...questao(id, banca, materia),
      alternativas: [
        { letra: "A", texto: "certa", correta: true, explicacao: "" },
        { letra: "B", texto: "errada", correta: false, explicacao: "" },
      ],
    });
    const pool = [
      real("r1", "VUNESP", "Língua Portuguesa"),
      real("r2", "FCC", "Língua Portuguesa"),
      real("r3", "VUNESP", "Matemática"),
      real("r4", "VUNESP", "Língua Portuguesa"),
    ];
    const h = historico([card("r4", "VUNESP", "Língua Portuguesa")]);
    expect(selecionarReforcoReal(pool, "Língua Portuguesa", h, TJ).map((q) => q.id)).toEqual(["r1"]);
    expect(selecionarReforcoReal(pool, "Direito Penal", h, TJ)).toEqual([]);
  });

  it("resumo do dia só conta o estudo ativo", () => {
    const dia = new Date(2026, 11, 25, 10, 0).getTime();
    const h = historico([
      { ...card("v", "VUNESP", "M"), ultimaRevisao: dia, sequencia: 1 },
      { ...carimbado("a", "Cebraspe", "estudo-agente", "M"), ultimaRevisao: dia, sequencia: 0 },
      { ...card("c", "Cebraspe", "M"), ultimaRevisao: dia, sequencia: 0 },
    ]);
    expect(resumoRespostasDoDia(h, "2026-12-25", TJ)).toEqual({ revisadas: 1, certas: 1, erradas: 0 });
    expect(resumoRespostasDoDia(h, "2026-12-25", AGENTE)).toEqual({ revisadas: 1, certas: 0, erradas: 1 });
  });
});
