import { describe, expect, it } from "vitest";
import type { Questao } from "./ai.functions";
import type { Acervo } from "./acervo";
import { questoesTreinaveis } from "./caderno-muse";
import { questoesTreinaveis2 } from "./caderno-muse-2";
import { questoesTreinaveis3 } from "./caderno-muse-3";
import type { EditalEstado } from "./edital";
import { questaoPermitida } from "./edital";
import { top5DaMateria } from "./leis-resumidas";
import { DECK_FASE1, DECK_FASE2 } from "./pares-estrategicos";
import {
  bancoLocal,
  bancoSimulado,
  daCadernoMuse,
  daCadernoMuse2,
  daCadernoMuse3,
  editalDoCargo,
  ehDoCaderno,
  ehDoCaderno2,
  ehDoCaderno3,
  materiaUnicaDoPar,
  montarProvaLocal,
  montarSimulado,
  questoesDoCaderno,
  questoesDoCaderno2,
  questoesDoCaderno3,
  stemDaQuestao,
} from "./prova-local";
import { temGabarito } from "./questoes-pdf";
import { DISTRIBUICAO_SIMULADO_ESCREVENTE } from "./plano-vunesp";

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
    // 53 treináveis, 52 enunciados distintos: Q2537612/Q2537614 são o
    // mesmo enunciado registrado duas vezes — conta uma (23/12/2026).
    expect(doCaderno2).toHaveLength(52);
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

describe("Caderno Muse 3 no banco", () => {
  it("converte questão treinável para o formato padrão, com artigo e sem cargo", () => {
    const original = questoesTreinaveis3().find((q) => q.id === "Q3776963")!;
    const q = daCadernoMuse3(EDITAL_VAZIO, original);
    expect(q.id).toBe("caderno3:Q3776963");
    expect(q.banca).toBe("VUNESP");
    expect(q.materia).toBe(original.materia);
    expect(q.enunciado).toBe(original.enunciado);
    expect(q.alternativas).toHaveLength(5);
    expect(q.alternativas.map((a) => a.letra)).toEqual(["A", "B", "C", "D", "E"]);
    expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
    expect(q.explicacao).toBe(original.insight);
    expect(q.explicacao.length).toBeGreaterThan(0);
    expect(q.origem).toBe("Caderno Muse 3");
    expect(q.cargo).toBeUndefined();
    expect(q.artigo).toBe("CPC, art. 932, parágrafo único");
    expect(q.ano).toBe(2025);
  });

  it("converte questão com 4 alternativas mantendo as 4", () => {
    const original = questoesTreinaveis3().find((q) => q.id === "Q3759879")!;
    const q = daCadernoMuse3(EDITAL_VAZIO, original);
    expect(q.id).toBe("caderno3:Q3759879");
    expect(q.alternativas).toHaveLength(4);
    expect(q.alternativas.map((a) => a.letra)).toEqual(["A", "B", "C", "D"]);
    expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
    expect(q.artigo).toBe("Provimento CSM nº 2.762/2024, art. 4º");
  });

  it("questoesDoCaderno3 traz as 45 treináveis", () => {
    const lista = questoesDoCaderno3(EDITAL_VAZIO);
    expect(lista).toHaveLength(45);
    expect(lista.every((q) => q.id.startsWith("caderno3:"))).toBe(true);
    expect(lista.every((q) => q.enunciado.trim().length > 10)).toBe(true);
    expect(lista.every((q) => q.cargo === undefined)).toBe(true);
    expect(lista.every((q) => q.banca === "VUNESP")).toBe(true);
  });

  it("bancoLocal inclui o Caderno Muse 3", () => {
    const banco = bancoLocal(EDITAL_VAZIO, ACERVO_VAZIO);
    const doCaderno3 = banco.filter(ehDoCaderno3);
    expect(doCaderno3).toHaveLength(45);
    expect(banco.some((q) => q.id === "caderno3:Q3776963")).toBe(true);
    expect(banco.some((q) => q.id === "caderno3:Q3759879")).toBe(true);
  });

  it("ehDoCaderno3 distingue o prefixo do Muse 1 e do Muse 2", () => {
    expect(ehDoCaderno3(questao({ id: "caderno3:Q1" }))).toBe(true);
    expect(ehDoCaderno3(questao({ id: "caderno:Q1" }))).toBe(false);
    expect(ehDoCaderno3(questao({ id: "caderno2:Q1" }))).toBe(false);
    expect(ehDoCaderno3(questao({ id: "pdf:prova.pdf:1" }))).toBe(false);
  });

  it("bancoLocal com o edital do Oficial traz as 45 do Caderno Muse 3 (LegInt conta como Legislação Especial)", () => {
    // CPP e CPC estão no edital do Oficial também; sem cargo, valem para
    // os dois cargos, como o Muse 1. A de Legislação Interna (Q3759879)
    // entra como Legislação Especial: decisão do dono, 07/12/2026 — é
    // assunto da matéria (normas internas do TJ-SP, Corregedoria,
    // Provimento CSM nº 2.762/2024), o mesmo conjunto de questões que a
    // relevância contada mostra nas duas matérias.
    const banco = bancoLocal(editalDoCargo("Oficial de Justiça"), ACERVO_VAZIO);
    expect(banco.filter(ehDoCaderno3)).toHaveLength(45);
    expect(banco.some((q) => q.id === "caderno3:Q3759879")).toBe(true);
    expect(banco.some((q) => q.id === "caderno3:Q3776963")).toBe(true);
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

  it("Legislação Interna casa com Legislação Especial (alias aprovado pelo dono, 07/12/2026)", () => {
    // Escrevente tem "Legislação Interna"; Oficial tem "Legislação
    // Especial" — o mesmo conjunto de questões do TJ SP. O alias vale
    // nos dois sentidos, desde que seja assunto da matéria.
    const legInt = { materia: "Legislação Interna" };
    expect(questaoPermitida(editalDoCargo("Oficial de Justiça"), legInt)).toBe(true);
    expect(questaoPermitida(editalDoCargo("Escrevente Técnico Judiciário"), legInt)).toBe(true);
    const legEsp = { materia: "Legislação Especial" };
    expect(questaoPermitida(editalDoCargo("Escrevente Técnico Judiciário"), legEsp)).toBe(true);
    expect(questaoPermitida(editalDoCargo("Oficial de Justiça"), legEsp)).toBe(true);
  });

  it("bancoLocal com o edital do Oficial não traz o Caderno Muse 2", () => {
    const banco = bancoLocal(editalComCargo("Oficial de Justiça"), ACERVO_VAZIO);
    expect(banco.filter(ehDoCaderno2)).toHaveLength(0);
    expect(banco.some((q) => q.id === "caderno2:Q3769021")).toBe(false);
  });

  it("bancoLocal com o edital do Escrevente traz as 53 do Caderno Muse 2", () => {
    const banco = bancoLocal(editalComCargo("Escrevente Técnico Judiciário"), ACERVO_VAZIO);
    // 52 enunciados distintos das 53 treináveis (duplicado Q2537612/14).
    expect(banco.filter(ehDoCaderno2)).toHaveLength(52);
  });
});

describe("montarProvaLocal — Top 7 por número de artigo", () => {
  const ADM = "Direito Administrativo";

  it("casa o Top 7 pelo artigo cobrado, não pelo rótulo do assunto", () => {
    const banco = [
      ...Array.from({ length: 16 }, (_, i) =>
        questao({ id: `art9-${i}`, materia: ADM, artigo: "Art. 9º", assunto: "Outro Assunto" }),
      ),
      ...Array.from({ length: 10 }, (_, i) =>
        questao({ id: `art999-${i}`, materia: ADM, artigo: "Art. 999", assunto: "Outro Assunto" }),
      ),
    ];
    const prova = montarProvaLocal(banco, ADM, 20);
    expect(prova.questoes).toHaveLength(20);
    // Art. 9º está no Top 7 de Administrativo (item 1: arts. 9º e 11);
    // art. 999 nunca foi cobrado.
    expect(prova.questoes.filter((q) => q.artigo === "Art. 9º")).toHaveLength(15);
    expect(prova.questoes.filter((q) => q.artigo === "Art. 999")).toHaveLength(5);
    expect(prova.faltam).toBe(0);
  });

  it("casa o Top 7 pelo rótulo quando não há número de artigo (Português)", () => {
    const banco = [
      questao({ id: "par", assunto: "Interpretação de Textos: tese do autor" }),
      questao({ id: "out", assunto: "Outro Assunto" }),
    ];
    const prova = montarProvaLocal(banco, MATERIA, 2);
    expect(prova.questoes[0]?.id).toBe("par");
    expect(prova.questoes).toHaveLength(2);
  });
});

describe("mapa par → matéria única (simulado)", () => {
  const MATERIAS_ESCREVENTE = [
    "Língua Portuguesa",
    "Direito Administrativo",
    "Direito Constitucional",
    "Direito Penal",
    "Direito Processual Penal",
    "Raciocínio Lógico",
    "Noções de Informática",
    "Matemática",
    "Legislação Interna",
    "Direito Processual Civil",
    "Atualidades",
    "Estatuto da Pessoa com Deficiência",
  ];

  it("todos os 71 pares caem numa matéria única do Escrevente", () => {
    for (const deck of [DECK_FASE1, DECK_FASE2]) {
      for (const par of deck.pares) {
        const materia = materiaUnicaDoPar(par);
        expect(materia).not.toContain(" e ");
        expect(MATERIAS_ESCREVENTE).toContain(materia);
      }
    }
  });

  it("casos que a banca confunde: Lei 10.261 vai para Legislação Interna", () => {
    const par = (deck: typeof DECK_FASE1, id: number) => deck.pares.find((p) => p.id === id)!;
    expect(materiaUnicaDoPar(par(DECK_FASE1, 26))).toBe("Legislação Interna");
    expect(materiaUnicaDoPar(par(DECK_FASE1, 41))).toBe("Legislação Interna");
    expect(materiaUnicaDoPar(par(DECK_FASE1, 23))).toBe("Direito Administrativo");
    expect(materiaUnicaDoPar(par(DECK_FASE1, 17))).toBe("Direito Constitucional");
    expect(materiaUnicaDoPar(par(DECK_FASE1, 27))).toBe("Direito Penal");
    expect(materiaUnicaDoPar(par(DECK_FASE1, 33))).toBe("Direito Processual Penal");
    expect(materiaUnicaDoPar(par(DECK_FASE1, 39))).toBe("Direito Processual Civil");
    expect(materiaUnicaDoPar(par(DECK_FASE1, 44))).toBe("Estatuto da Pessoa com Deficiência");
    expect(materiaUnicaDoPar(par(DECK_FASE2, 1))).toBe("Noções de Informática");
    expect(materiaUnicaDoPar(par(DECK_FASE2, 13))).toBe("Raciocínio Lógico");
    expect(materiaUnicaDoPar(par(DECK_FASE2, 19))).toBe("Matemática");
  });

  it("stemDaQuestao agrupa original e variantes do mesmo enunciado", () => {
    expect(stemDaQuestao(questao({ id: "par-f1:1:Q1" }))).toBe("par-f1:1:Q1");
    expect(stemDaQuestao(questao({ id: "par-f1:1:Q1-a" }))).toBe("par-f1:1:Q1");
    expect(stemDaQuestao(questao({ id: "par-f2:13:Q25-d" }))).toBe("par-f2:13:Q25");
    expect(stemDaQuestao(questao({ id: "caderno:Q3777318" }))).toBe("caderno:Q3777318");
  });
});

describe("bancoSimulado", () => {
  it("traz as 353 versões reais dos pares, só VUNESP com gabarito", () => {
    const banco = bancoSimulado(EDITAL_VAZIO, ACERVO_VAZIO);
    const pares = banco.filter((q) => q.id.startsWith("par-"));
    expect(pares).toHaveLength(353);
    expect(pares.every((q) => !q.id.includes("V-Q"))).toBe(true);
    expect(banco.every((q) => q.banca === "VUNESP")).toBe(true);
    expect(banco.every((q) => temGabarito(q))).toBe(true);
    expect(banco.every((q) => !q.materia.includes(" e "))).toBe(true);
    expect(banco.length).toBeGreaterThan(400);
  });

  it("versão de par entra com a matéria única e o artigo da leitura", () => {
    const banco = bancoSimulado(EDITAL_VAZIO, ACERVO_VAZIO);
    const par26 = banco.filter((q) => q.id.startsWith("par-f1:26:"));
    expect(par26.length).toBeGreaterThan(0);
    expect(par26.every((q) => q.materia === "Legislação Interna")).toBe(true);
    expect(par26.every((q) => q.artigo?.includes("60"))).toBe(true);
  });
});

describe("montarSimulado", () => {
  const DIST = { "Língua Portuguesa": 4, "Matemática": 2 };

  function bancoSimples(): Questao[] {
    return [
      ...Array.from({ length: 4 }, (_, i) => questao({ id: `pt-${i}`, assunto: T(0) })),
      ...Array.from({ length: 4 }, (_, i) => questao({ id: `pt-out-${i}`, assunto: "Outro Assunto" })),
      ...Array.from({ length: 3 }, (_, i) =>
        questao({ id: `mat-${i}`, materia: "Matemática", assunto: "Outro Assunto" }),
      ),
    ];
  }

  it("respeita a distribuição por matéria", () => {
    const s = montarSimulado(bancoSimples(), DIST, new Set());
    expect(s.questoes).toHaveLength(6);
    expect(s.porMateria["Língua Portuguesa"]).toEqual({ escolhidas: 4, alvo: 4, faltam: 0 });
    expect(s.porMateria["Matemática"]).toEqual({ escolhidas: 2, alvo: 2, faltam: 0 });
    expect(s.faltam).toBe(0);
    expect(s.stemsRepetidos).toEqual([]);
  });

  it("não repete id de questão já usada e completa com as que restam", () => {
    const s = montarSimulado(bancoSimples(), DIST, new Set(["pt-0", "pt-1", "mat-0"]));
    expect(s.questoes.map((q) => q.id)).not.toContain("pt-0");
    expect(s.questoes.map((q) => q.id)).not.toContain("pt-1");
    expect(s.questoes.map((q) => q.id)).not.toContain("mat-0");
    expect(s.questoes).toHaveLength(6);
    expect(s.faltam).toBe(0);
  });

  it("não coloca duas versões do mesmo enunciado no mesmo simulado", () => {
    const banco = [
      questao({ id: "par-f1:1:Q1", materia: "Matemática", assunto: "Outro Assunto" }),
      questao({ id: "par-f1:1:Q1-a", materia: "Matemática", assunto: "Outro Assunto" }),
    ];
    const s = montarSimulado(banco, { "Matemática": 2 }, new Set());
    expect(s.questoes).toHaveLength(1);
    expect(s.questoes[0]?.id).toBe("par-f1:1:Q1");
    expect(s.faltam).toBe(1);
    expect(s.porMateria["Matemática"]).toEqual({ escolhidas: 1, alvo: 2, faltam: 1 });
  });

  it("admite outra versão do mesmo enunciado só no fallback, e registra o stem repetido", () => {
    const banco = [
      questao({ id: "par-f1:1:Q1", materia: "Matemática", assunto: "Outro Assunto" }),
      questao({ id: "par-f1:1:Q1-a", materia: "Matemática", assunto: "Outro Assunto" }),
      questao({ id: "mat-out", materia: "Matemática", assunto: "Outro Assunto" }),
    ];
    const s = montarSimulado(
      banco,
      { "Matemática": 2 },
      new Set(["par-f1:1:Q1"]),
      new Set(["par-f1:1:Q1"]),
    );
    expect(s.questoes).toHaveLength(2);
    expect(s.questoes.map((q) => q.id)).toContain("par-f1:1:Q1-a");
    expect(s.questoes.map((q) => q.id)).not.toContain("par-f1:1:Q1");
    expect(s.stemsRepetidos).toEqual(["par-f1:1:Q1"]);
    expect(s.faltam).toBe(0);
  });

  it("só monta questões VUNESP com gabarito", () => {
    const banco = [
      questao({ id: "vunesp", materia: "Matemática", assunto: "Outro Assunto" }),
      questao({ id: "fcc", banca: "FCC", materia: "Matemática", assunto: "Outro Assunto" }),
      semGabarito({ id: "sem-gab", materia: "Matemática", assunto: "Outro Assunto" }),
    ];
    const s = montarSimulado(banco, { "Matemática": 3 }, new Set());
    expect(s.questoes.map((q) => q.id)).toEqual(["vunesp"]);
    expect(s.faltam).toBe(2);
  });

  it("reporta as vagas sem versão por matéria", () => {
    const s = montarSimulado(bancoSimples(), { "Língua Portuguesa": 20, "Matemática": 2 }, new Set());
    expect(s.porMateria["Língua Portuguesa"]).toEqual({ escolhidas: 8, alvo: 20, faltam: 12 });
    expect(s.porMateria["Matemática"]).toEqual({ escolhidas: 2, alvo: 2, faltam: 0 });
    expect(s.faltam).toBe(12);
  });
});

describe("montarSimulado — distribuição de 80 (Escrevente)", () => {
  /** Banco completo: enunciados distintos de sobra em cada matéria. */
  function bancoCompleto(): Questao[] {
    const lista: Questao[] = [];
    let i = 0;
    for (const [materia, alvo] of Object.entries(DISTRIBUICAO_SIMULADO_ESCREVENTE)) {
      for (let k = 0; k < alvo * 3 + 2; k += 1) {
        lista.push(questao({ id: `fix-${i}`, materia }));
        i += 1;
      }
    }
    return lista;
  }

  /** Encadeia os 3 simulados como a página faz (S2 e S3 veem o que S1 usou). */
  function encadear(banco: Questao[]) {
    const usados = new Set<string>();
    const stems = new Set<string>();
    const simulados = [];
    for (let n = 0; n < 3; n += 1) {
      const s = montarSimulado(banco, DISTRIBUICAO_SIMULADO_ESCREVENTE, usados, stems);
      simulados.push(s);
      for (const q of s.questoes) {
        usados.add(q.id);
        stems.add(stemDaQuestao(q));
      }
    }
    return simulados;
  }

  it("com banco completo, os 3 simulados têm 80 questões, sem faltas nem repetições", () => {
    const [s1, s2, s3] = encadear(bancoCompleto());
    for (const s of [s1, s2, s3]) {
      expect(s!.questoes).toHaveLength(80);
      expect(s!.faltam).toBe(0);
      expect(s!.stemsRepetidos).toEqual([]);
      const ids = s!.questoes.map((q) => q.id);
      expect(new Set(ids).size).toBe(ids.length);
      const stems = s!.questoes.map((q) => stemDaQuestao(q));
      expect(new Set(stems).size).toBe(stems.length);
      expect(s!.questoes.every((q) => q.banca === "VUNESP" && temGabarito(q))).toBe(true);
      for (const [materia, alvo] of Object.entries(DISTRIBUICAO_SIMULADO_ESCREVENTE)) {
        expect(s!.porMateria[materia]).toEqual({ escolhidas: alvo, alvo, faltam: 0 });
      }
    }
    const todosIds = [s1, s2, s3].flatMap((s) => s!.questoes.map((q) => q.id));
    expect(new Set(todosIds).size).toBe(240);
  });

  it("com o banco atual, reporta as faltas por matéria em vez de falhar", () => {
    // Banco de hoje: CPP 36 versões/18 vagas, CPC 40/21, LegInt 13/15.
    // O Caderno Muse 3 (lotes 01–03) fechou CPP e CPC; só Legislação
    // Interna segue curta — as 2 versões que faltam serão extraídas
    // antes de 20/02; quando entrarem, os 3 simulados passam a 80/80/80
    // e este teste muda.
    const banco = bancoSimulado(EDITAL_VAZIO, ACERVO_VAZIO);
    const [s1, s2, s3] = encadear(banco);
    expect(s1!.questoes).toHaveLength(80);
    expect(s1!.faltam).toBe(0);
    expect(s2!.questoes).toHaveLength(79);
    expect(s2!.faltam).toBe(1);
    expect(s2!.porMateria["Legislação Interna"]).toEqual({ escolhidas: 4, alvo: 5, faltam: 1 });
    expect(s3!.questoes).toHaveLength(77);
    expect(s3!.faltam).toBe(3);
    expect(s3!.porMateria["Direito Processual Penal"]).toEqual({
      escolhidas: 6,
      alvo: 6,
      faltam: 0,
    });
    expect(s3!.porMateria["Direito Processual Civil"]).toEqual({
      escolhidas: 7,
      alvo: 7,
      faltam: 0,
    });
    expect(s3!.porMateria["Legislação Interna"]).toEqual({ escolhidas: 2, alvo: 5, faltam: 3 });
    // Totais nos 3 simulados: CPP 18/18, CPC 21/21, LegInt 11/15.
    const escolhidas = (materia: string) =>
      [s1, s2, s3].reduce((s, sim) => s + (sim!.porMateria[materia]?.escolhidas ?? 0), 0);
    expect(escolhidas("Direito Processual Penal")).toBe(18);
    expect(escolhidas("Direito Processual Civil")).toBe(21);
    expect(escolhidas("Legislação Interna")).toBe(11);
    for (const s of [s1, s2, s3]) {
      const ids = s!.questoes.map((q) => q.id);
      expect(new Set(ids).size).toBe(ids.length);
      const stems = s!.questoes.map((q) => stemDaQuestao(q));
      expect(new Set(stems).size).toBe(stems.length);
    }
    const todosIds = [s1, s2, s3].flatMap((s) => s!.questoes.map((q) => q.id));
    expect(new Set(todosIds).size).toBe(todosIds.length);
  });
});
