import { describe, expect, it } from "vitest";
import type { Questao } from "./ai.functions";
import type { HistoricoRevisao } from "./revisao";
import {
  fraseParaGravar,
  parseEstadoResponderHoje,
  selecionarResponderHoje,
} from "./responder-hoje";

function questao(id: string, materia: string, assunto = "Assunto A", banca = "VUNESP"): Questao {
  return {
    id,
    banca,
    grupo: "Conhecimento Geral",
    materia,
    assunto,
    enunciado: `Enunciado ${id}`,
    alternativas: [
      { letra: "A", texto: "certa", correta: true, explicacao: "" },
      { letra: "B", texto: "errada", correta: false, explicacao: "" },
    ],
    explicacao: "",
  };
}

const LEIS = [
  "Direito Penal",
  "Direito Processual Penal",
  "Direito Processual Civil",
  "Direito Constitucional",
  "Direito Administrativo",
  "Legislação Interna",
];

function poolCompleto(): Questao[] {
  const pool: Questao[] = [];
  for (let i = 0; i < 10; i++) pool.push(questao(`pt-${i}`, "Língua Portuguesa", "Crase"));
  for (const materia of LEIS) {
    for (let i = 0; i < 3; i++) pool.push(questao(`${materia}-${i}`, materia));
  }
  return pool;
}

const SEM_HISTORICO: HistoricoRevisao = { cards: {} };

function selecionar(pool: Questao[], historico: HistoricoRevisao = SEM_HISTORICO) {
  return selecionarResponderHoje({
    pool,
    banca: "VUNESP",
    estudoId: "tj-sp",
    materiaBasica: "Língua Portuguesa",
    assuntoDia: "Revisão de crase e regência",
    materiasLeis: LEIS,
    historico,
    semente: "tj-sp:2026-12-25",
  });
}

describe("selecionarResponderHoje", () => {
  it("monta 7 da básica do assunto do dia + 7 de Leis, uma de cada matéria", () => {
    const selecao = selecionar(poolCompleto());
    const basica = selecao.itens.filter((i) => i.parte === "basica");
    const leis = selecao.itens.filter((i) => i.parte === "leis");
    expect(basica).toHaveLength(7);
    expect(basica.every((i) => i.questao.assunto === "Crase")).toBe(true);
    expect(leis).toHaveLength(7);
    expect(new Set(leis.map((i) => i.questao.materia)).size).toBe(6);
    expect(selecao.faltam.basica).toBe(0);
    expect(selecao.faltam.leis).toBe(0);
  });

  it("sem erro anterior, a revisão é lacuna honesta, não preenchida", () => {
    const selecao = selecionar(poolCompleto());
    expect(selecao.faltam.revisao).toBe(1);
    expect(selecao.notas.join(" ")).toMatch(/erro anterior/i);
    expect(selecao.itens).toHaveLength(14);
  });

  it("revisão traz o erro anterior dele e questão acertada não volta", () => {
    const pool = poolCompleto();
    const historico: HistoricoRevisao = {
      cards: {
        "pt-0": {
          questao: pool[0]!,
          materia: "Língua Portuguesa",
          acertos: 1,
          erros: 0,
          facilidade: 2.5,
          intervalo: 1,
          sequencia: 1,
          ultimaRevisao: 10,
          proximaRevisao: 20,
        },
        "Direito Penal-0": {
          questao: pool.find((q) => q.id === "Direito Penal-0")!,
          materia: "Direito Penal",
          acertos: 0,
          erros: 2,
          facilidade: 2,
          intervalo: 0,
          sequencia: 0,
          ultimaRevisao: 10,
          proximaRevisao: 20,
        },
      },
    };
    const selecao = selecionar(pool, historico);
    expect(selecao.itens.some((i) => i.questao.id === "pt-0")).toBe(false);
    const revisao = selecao.itens.filter((i) => i.parte === "revisao");
    expect(revisao).toHaveLength(1);
    expect(revisao[0]?.questao.id).toBe("Direito Penal-0");
    expect(selecao.itens).toHaveLength(15);
  });

  it("não mistura banca: questão de outra banca fica fora", () => {
    const pool = [
      ...poolCompleto(),
      questao("fcc-1", "Língua Portuguesa", "Crase", "FCC"),
    ];
    const selecao = selecionar(pool);
    expect(selecao.itens.some((i) => i.questao.id === "fcc-1")).toBe(false);
  });

  it("acervo curto vira lacuna dita, sem preencher com outra matéria", () => {
    const pool = [questao("pt-1", "Língua Portuguesa", "Crase")];
    const selecao = selecionar(pool);
    expect(selecao.itens).toHaveLength(1);
    expect(selecao.faltam).toEqual({ basica: 6, leis: 7, revisao: 1 });
    expect(selecao.notas.join(" ")).toMatch(/Direito Penal/);
  });

  it("mesma semente, mesma seleção; semente de outro dia gira", () => {
    const pool = poolCompleto();
    const a = selecionar(pool).itens.map((i) => i.questao.id);
    const b = selecionar(pool).itens.map((i) => i.questao.id);
    expect(a).toEqual(b);
  });
});

describe("estado do dia", () => {
  it("parse tolera lixo e mantém o dia válido", () => {
    expect(parseEstadoResponderHoje("não é json")).toEqual({});
    const estado = parseEstadoResponderHoje(
      JSON.stringify({
        "tj-sp:2026-12-25": {
          ids: ["a"],
          partes: ["basica"],
          respostas: { a: "A" },
          indice: 0,
          concluido: true,
        },
        lixo: 42,
      }),
    );
    expect(estado["tj-sp:2026-12-25"]?.respostas).toEqual({ a: "A" });
    expect(estado["lixo"]).toBeUndefined();
  });

  it("frase para gravar nomeia as matérias dos erros", () => {
    expect(fraseParaGravar([])).toMatch(/sem errar/);
    const frase = fraseParaGravar([
      { questao: questao("x", "Direito Penal"), parte: "leis" },
    ]);
    expect(frase).toMatch(/Direito Penal/);
  });
});

describe("erro anterior por estudo — regra única (25/12/2026)", () => {
  function cardErro(q: Questao): HistoricoRevisao["cards"][string] {
    return {
      questao: q, materia: q.materia, acertos: 0, erros: 2, facilidade: 2,
      intervalo: 0, sequencia: 0, ultimaRevisao: 10, proximaRevisao: 20,
    };
  }

  it("erro antigo sem estudo de outra banca não entra no TJ SP", () => {
    const antigoCebraspe = questao("antigo-ceb", "Direito Penal", "Assunto A", "Cebraspe");
    const historico: HistoricoRevisao = { cards: { "antigo-ceb": cardErro(antigoCebraspe) } };
    const selecao = selecionar(poolCompleto(), historico);
    expect(selecao.itens.some((i) => i.questao.id === "antigo-ceb")).toBe(false);
    expect(selecao.faltam.revisao).toBe(1);
  });

  it("erro VUNESP sem carimbo entra no TJ; carimbado de outro estudo, não", () => {
    const vunesp = questao("erro-vunesp", "Direito Penal");
    const outro = { ...questao("erro-outro", "Direito Penal"), estudo: "estudo-agente" };
    const historico: HistoricoRevisao = {
      cards: { "erro-vunesp": cardErro(vunesp), "erro-outro": cardErro(outro) },
    };
    const selecao = selecionar(poolCompleto(), historico);
    const revisao = selecao.itens.filter((i) => i.parte === "revisao");
    expect(revisao.map((i) => i.questao.id)).toEqual(["erro-vunesp"]);
  });
});
