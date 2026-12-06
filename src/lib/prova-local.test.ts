import { describe, expect, it } from "vitest";
import type { Questao } from "./ai.functions";
import type { Acervo } from "./acervo";
import { questoesTreinaveis } from "./caderno-muse";
import { questoesTreinaveis2 } from "./caderno-muse-2";
import type { EditalEstado } from "./edital";
import { questaoPermitida } from "./edital";
import { top5DaMateria } from "./leis-resumidas";
import {
  bancoLocal,
  daCadernoMuse,
  daCadernoMuse2,
  editalDoCargo,
  ehDoCaderno,
  ehDoCaderno2,
  montarProvaLocal,
  questoesDoCaderno,
  questoesDoCaderno2,
} from "./prova-local";

const MATERIA = "Língua Portuguesa";
/** Nomes dos 5 itens mais cobrados da matéria, na ordem contada. */
const TOP5 = top5DaMateria(MATERIA).map((t) => t.artigo);
/** Nome do item i do Top 7 (falha se o dado contado mudar de forma). */
const T = (i: number): string => {
  const nome = TOP5[i];
  if (!nome) throw new Error(`Top 7 de ${MATERIA} sem item ${i}`);
  return nome;
};

function questao(parcial: Partial<Questao> & { id: string }): Questao {
  return {
    banca: "VUNESP",
    grupo: "Conhecimento Geral",
    materia: MATERIA,
    enunciado: "Enunciado da questão.",
    alternativas: [
      { letra: "A", texto: "Alt A", correta: true, explicacao: "" },
      { letra: "B", texto: "Alt B", correta: false, explicacao: "" },
      { letra: "C", texto: "Alt C", correta: false, explicacao: "" },
      { letra: "D", texto: "Alt D", correta: false, explicacao: "" },
      { letra: "E", texto: "Alt E", correta: false, explicacao: "" },
    ],
    explicacao: "",
    ...parcial,
  };
}

/** Questão sem gabarito (nenhuma alternativa correta). */
function semGabarito(parcial: Partial<Questao> & { id: string }): Questao {
  const q = questao(parcial);
  return { ...q, alternativas: q.alternativas.map((a) => ({ ...a, correta: false })) };
}

const ehTop5 = (q: Questao) =>
  !!q.assunto && TOP5.some((t) => t.toLowerCase() === q.assunto?.toLowerCase());

/** Edital vazio (sem matérias ativas): nada é filtrado. */
const EDITAL_VAZIO = { texto: "", materias: [], cargos: [], bancas: [] } as unknown as EditalEstado;
const ACERVO_VAZIO = {
  questoes: [],
  leis: "",
  gramatica: [],
  provas: [],
  edital: [],
  simulado: [],
  extraidas: [],
} as unknown as Acervo;

describe("montarProvaLocal — prioridade ao Top 7", () => {
  it("monta 20 com 15 do Top 7 e 5 dos outros", () => {
    const banco = [
      ...Array.from({ length: 8 }, (_, i) => questao({ id: `t5a-${i}`, assunto: T(0) })),
      ...Array.from({ length: 8 }, (_, i) => questao({ id: `t5b-${i}`, assunto: T(1) })),
      ...Array.from({ length: 10 }, (_, i) =>
        questao({ id: `out-${i}`, assunto: "Outro Assunto" }),
      ),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 20);
    expect(prova.questoes).toHaveLength(20);
    expect(prova.questoes.filter(ehTop5)).toHaveLength(15);
    expect(prova.questoes.filter((q) => !ehTop5(q))).toHaveLength(5);
    expect(prova.faltam).toBe(0);
    expect(prova.disponiveis).toBe(26);
  });

  it("completa com os outros quando o Top 7 é curto", () => {
    const banco = [
      ...Array.from({ length: 8 }, (_, i) => questao({ id: `t5-${i}`, assunto: T(0) })),
      ...Array.from({ length: 20 }, (_, i) =>
        questao({ id: `out-${i}`, assunto: "Outro Assunto" }),
      ),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 20);
    expect(prova.questoes).toHaveLength(20);
    expect(prova.questoes.filter(ehTop5)).toHaveLength(8);
    expect(prova.questoes.filter((q) => !ehTop5(q))).toHaveLength(12);
    expect(prova.faltam).toBe(0);
  });

  it("volta ao Top 7 quando os outros são curtos", () => {
    const banco = [
      ...Array.from({ length: 20 }, (_, i) => questao({ id: `t5-${i}`, assunto: T(0) })),
      ...Array.from({ length: 3 }, (_, i) => questao({ id: `out-${i}`, assunto: "Outro Assunto" })),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 20);
    expect(prova.questoes).toHaveLength(20);
    expect(prova.questoes.filter(ehTop5)).toHaveLength(17);
    expect(prova.questoes.filter((q) => !ehTop5(q))).toHaveLength(3);
  });

  it("mostra as que tem quando o banco é curto", () => {
    const banco = [
      ...Array.from({ length: 7 }, (_, i) => questao({ id: `t5-${i}`, assunto: T(0) })),
      ...Array.from({ length: 5 }, (_, i) => questao({ id: `out-${i}`, assunto: "Outro Assunto" })),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 20);
    expect(prova.questoes).toHaveLength(12);
    expect(prova.faltam).toBe(8);
    expect(prova.disponiveis).toBe(12);
  });

  it("Top 7 sem gabarito passa na frente de outros com gabarito", () => {
    const banco = [
      ...Array.from({ length: 16 }, (_, i) => semGabarito({ id: `t5-${i}`, assunto: T(0) })),
      ...Array.from({ length: 10 }, (_, i) =>
        questao({ id: `out-${i}`, assunto: "Outro Assunto" }),
      ),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 20);
    expect(prova.questoes.filter(ehTop5)).toHaveLength(15);
    expect(prova.semGabarito).toBe(15);
  });

  it("faz rodízio por assunto dentro do Top 7", () => {
    const banco = [
      ...Array.from({ length: 10 }, (_, i) => questao({ id: `a-${i}`, assunto: T(0) })),
      ...Array.from({ length: 2 }, (_, i) => questao({ id: `b-${i}`, assunto: T(1) })),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 5);
    expect(prova.questoes).toHaveLength(5);
    expect(prova.questoes.filter((q) => q.assunto === T(1))).toHaveLength(2);
  });

  it("casa o Top 7 sem maiúsculas e sem acentos", () => {
    const banco = [
      questao({ id: "t5", assunto: "interpretacao de textos" }),
      questao({ id: "out", assunto: "Outro Assunto" }),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 2);
    expect(prova.questoes[0]?.id).toBe("t5");
    expect(prova.questoes).toHaveLength(2);
  });
});

describe("Caderno Muse no banco", () => {
  it("converte questão treinável para o formato padrão", () => {
    const original = questoesTreinaveis()[0]!;
    const q = daCadernoMuse(EDITAL_VAZIO, original);
    expect(q.id).toBe(`caderno:${original.id}`);
    expect(q.banca).toBe("VUNESP");
    expect(q.materia).toBe(original.materia);
    expect(q.enunciado).toBe(original.enunciado);
    expect(q.alternativas).toHaveLength(5);
    expect(q.alternativas.map((a) => a.letra)).toEqual(["A", "B", "C", "D", "E"]);
    expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
    expect(q.explicacao).toBe(original.insight);
    expect(q.explicacao.length).toBeGreaterThan(0);
  });

  it("questoesDoCaderno traz as 103 treináveis", () => {
    const lista = questoesDoCaderno(EDITAL_VAZIO);
    expect(lista).toHaveLength(103);
    expect(lista.every((q) => q.id.startsWith("caderno:"))).toBe(true);
    expect(lista.every((q) => q.enunciado.trim().length > 10)).toBe(true);
  });

  it("questoesDoCaderno com o edital do Escrevente traz as 103, sem cargo inventado", () => {
    const lista = questoesDoCaderno(editalDoCargo("Escrevente Técnico Judiciário"));
    expect(lista).toHaveLength(103);
    expect(lista.every((q) => q.id.startsWith("caderno:"))).toBe(true);
    expect(lista.every((q) => !q.id.startsWith("caderno2:"))).toBe(true);
    expect(lista.every((q) => q.cargo === undefined)).toBe(true);
    expect(lista.every((q) => q.enunciado.trim().length > 10)).toBe(true);
    expect(lista.every((q) => q.alternativas.filter((a) => a.correta).length === 1)).toBe(true);
  });

  it("bancoLocal inclui o Caderno Muse", () => {
    const banco = bancoLocal(EDITAL_VAZIO, ACERVO_VAZIO);
    const doCaderno = banco.filter(ehDoCaderno);
    expect(doCaderno).toHaveLength(103);
    expect(banco.some((q) => q.id === "caderno:Q3777318")).toBe(true);
  });

  it("ehDoCaderno distingue o prefixo", () => {
    expect(ehDoCaderno(questao({ id: "caderno:Q1" }))).toBe(true);
    expect(ehDoCaderno(questao({ id: "pdf:prova.pdf:1" }))).toBe(false);
    expect(ehDoCaderno(questao({ id: "acervo:abc" }))).toBe(false);
  });

  it("daCadernoMuse devolve o artigo quando determinado", () => {
    const original = questoesTreinaveis()[0]!;
    const semArtigo = daCadernoMuse(EDITAL_VAZIO, original);
    expect(semArtigo.artigo).toBeUndefined();
    const comArtigo = daCadernoMuse(EDITAL_VAZIO, { ...original, artigo: "Art. 320" });
    expect(comArtigo.artigo).toBe("Art. 320");
  });
});

describe("Importação do Caderno Muse para a nuvem", () => {
  /** A mesma regra do botão no Treinar: só envia as que ainda não estão na nuvem. */
  function faltandoNaNuvem(idsNaNuvem: string[]): Questao[] {
    return questoesDoCaderno(editalDoCargo("Escrevente Técnico Judiciário")).filter(
      (q) => !idsNaNuvem.includes(q.id),
    );
  }

  it("com a nuvem vazia, faltam as 103 treináveis", () => {
    expect(faltandoNaNuvem([])).toHaveLength(103);
  });

  it("não reenvia as que já estão na nuvem", () => {
    const todas = questoesDoCaderno(editalDoCargo("Escrevente Técnico Judiciário"));
    const presentes = todas.slice(0, 3).map((q) => q.id);
    const faltando = faltandoNaNuvem(presentes);
    expect(faltando).toHaveLength(100);
    expect(faltando.some((q) => presentes.includes(q.id))).toBe(false);
  });

  it("com tudo na nuvem, não falta nenhuma", () => {
    const todas = questoesDoCaderno(editalDoCargo("Escrevente Técnico Judiciário"));
    expect(faltandoNaNuvem(todas.map((q) => q.id))).toHaveLength(0);
  });
});

describe("Caderno Muse 2 no banco", () => {
  it("converte questão treinável para o formato padrão, com cargo e artigo", () => {
    const original = questoesTreinaveis2().find((q) => q.id === "Q3769021")!;
    const q = daCadernoMuse2(EDITAL_VAZIO, original);
    expect(q.id).toBe("caderno2:Q3769021");
    expect(q.banca).toBe("VUNESP");
    expect(q.materia).toBe(original.materia);
    expect(q.enunciado).toBe(original.enunciado);
    expect(q.alternativas).toHaveLength(5);
    expect(q.alternativas.map((a) => a.letra)).toEqual(["A", "B", "C", "D", "E"]);
    expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
    expect(q.explicacao).toBe(original.insight);
    expect(q.explicacao.length).toBeGreaterThan(0);
    expect(q.origem).toBe("Caderno Muse 2");
    expect(q.cargo).toBe("Escrevente Técnico Judiciário");
    expect(q.artigo).toBe("Art. 9º");
    expect(q.ano).toBe(2025);
  });

  it("usa a banca da questão (nem todas são VUNESP)", () => {
    const atualidades = questoesTreinaveis2().find((q) => q.id === "Q4303841")!;
    expect(daCadernoMuse2(EDITAL_VAZIO, atualidades).banca).toBe("UNIOESTE");
    const fcc = questoesTreinaveis2().find((q) => q.id === "Q2235424")!;
    expect(daCadernoMuse2(EDITAL_VAZIO, fcc).banca).toBe("FCC");
  });

  it("questoesDoCaderno2 traz as 53 treináveis", () => {
    const lista = questoesDoCaderno2(EDITAL_VAZIO);
    expect(lista).toHaveLength(53);
    expect(lista.every((q) => q.id.startsWith("caderno2:"))).toBe(true);
    expect(lista.every((q) => q.enunciado.trim().length > 10)).toBe(true);
    expect(lista.every((q) => q.cargo === "Escrevente Técnico Judiciário")).toBe(true);
  });

  it("bancoLocal inclui o Caderno Muse 2", () => {
    const banco = bancoLocal(EDITAL_VAZIO, ACERVO_VAZIO);
    const doCaderno2 = banco.filter(ehDoCaderno2);
    expect(doCaderno2).toHaveLength(53);
    expect(banco.some((q) => q.id === "caderno2:Q3769021")).toBe(true);
  });

  it("ehDoCaderno2 distingue o prefixo do Muse 1", () => {
    expect(ehDoCaderno2(questao({ id: "caderno2:Q1" }))).toBe(true);
    expect(ehDoCaderno2(questao({ id: "caderno:Q1" }))).toBe(false);
    expect(ehDoCaderno2(questao({ id: "pdf:prova.pdf:1" }))).toBe(false);
  });

  it("editalDoCargo monta o edital do cargo a partir de EDITAIS_MATERIAS", () => {
    const escrevente = editalDoCargo("Escrevente Técnico Judiciário");
    expect(escrevente.cargoAtivo).toBe("Escrevente Técnico Judiciário");
    expect(escrevente.bancaAtiva).toBe("VUNESP");
    expect(escrevente.materias.map((m) => m.nome)).toHaveLength(12);
    expect(escrevente.materias.map((m) => m.nome)).toContain("Direito Administrativo");
    const oficial = editalDoCargo("Oficial de Justiça");
    expect(oficial.materias.map((m) => m.nome)).toHaveLength(13);
    expect(oficial.materias.map((m) => m.nome)).toContain("Direito Civil");
  });
});

describe("filtro por cargo — questaoPermitida", () => {
  /** Edital restrito com as 3 matérias do Caderno Muse 2, para um cargo. */
  function editalComCargo(cargo: string): EditalEstado {
    return {
      texto: "",
      materias: [
        {
          id: "m1",
          nome: "Direito Administrativo",
          grupo: "Conhecimento Específico",
          topicos: [],
          banca: "VUNESP",
          cargo,
        },
        {
          id: "m2",
          nome: "Direito Constitucional",
          grupo: "Conhecimento Específico",
          topicos: [],
          banca: "VUNESP",
          cargo,
        },
        {
          id: "m3",
          nome: "Atualidades",
          grupo: "Conhecimento Geral",
          topicos: [],
          banca: "VUNESP",
          cargo,
        },
      ],
      cargos: [cargo],
      bancas: ["VUNESP"],
      bancaAtiva: "VUNESP",
      cargoAtivo: cargo,
    };
  }

  it("questão do Escrevente passa no edital do Escrevente e não no do Oficial", () => {
    const q = { materia: "Direito Administrativo", cargo: "Escrevente Técnico Judiciário" };
    expect(
      questaoPermitida(editalComCargo("Escrevente Técnico Judiciário"), q),
    ).toBe(true);
    expect(questaoPermitida(editalComCargo("Oficial de Justiça"), q)).toBe(false);
  });

  it("questão sem cargo vale para os dois cargos", () => {
    const q = { materia: "Direito Administrativo" };
    expect(questaoPermitida(editalComCargo("Escrevente Técnico Judiciário"), q)).toBe(true);
    expect(questaoPermitida(editalComCargo("Oficial de Justiça"), q)).toBe(true);
  });

  it("bancoLocal com o edital do Oficial não traz o Caderno Muse 2", () => {
    const banco = bancoLocal(editalComCargo("Oficial de Justiça"), ACERVO_VAZIO);
    expect(banco.filter(ehDoCaderno2)).toHaveLength(0);
    expect(banco.some((q) => q.id === "caderno2:Q3769021")).toBe(false);
  });

  it("bancoLocal com o edital do Escrevente traz as 53 do Caderno Muse 2", () => {
    const banco = bancoLocal(editalComCargo("Escrevente Técnico Judiciário"), ACERVO_VAZIO);
    expect(banco.filter(ehDoCaderno2)).toHaveLength(53);
  });
});
