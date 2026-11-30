import { describe, expect, it } from "vitest";
import {
  RODADAS_EXISTE_OU_INVENTADO,
  bancasExamesComRodadas,
  bancaExameDaBancaAtual,
  casaComAssunto,
  casaComTexto,
  embaralharItens,
  rodadasDaBanca,
  rodadasParaSecao,
  type RodadaExisteOuInventado,
} from "./existe-ou-inventado";

function porId(id: string): RodadaExisteOuInventado {
  const r = RODADAS_EXISTE_OU_INVENTADO.find((x) => x.id === id);
  if (!r) throw new Error(`rodada ${id} não encontrada`);
  return r;
}

describe("rodadas — estrutura dos dados", () => {
  it("tem 6 rodadas: 3 VUNESP e 3 AOCP", () => {
    expect(RODADAS_EXISTE_OU_INVENTADO).toHaveLength(6);
    expect(RODADAS_EXISTE_OU_INVENTADO.filter((r) => r.banca === "VUNESP")).toHaveLength(3);
    expect(RODADAS_EXISTE_OU_INVENTADO.filter((r) => r.banca === "AOCP")).toHaveLength(3);
  });

  it("ids únicos e toda rodada com banca, exame, cargo, matéria e assunto", () => {
    const ids = RODADAS_EXISTE_OU_INVENTADO.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of RODADAS_EXISTE_OU_INVENTADO) {
      expect(r.banca.trim()).not.toBe("");
      expect(r.exame.trim()).not.toBe("");
      expect(r.cargo.trim()).not.toBe("");
      expect(r.materia.trim()).not.toBe("");
      expect(r.assunto.trim()).not.toBe("");
      expect(r.lei.trim()).not.toBe("");
      expect(r.artigoRef.trim()).not.toBe("");
      expect(r.artigoEscrito.length).toBeGreaterThan(0);
      expect(r.artigoEscrito.every((l) => l.trim().length > 0)).toBe(true);
      expect(r.palavrasChave.length).toBeGreaterThan(0);
      expect(r.gatilhoLei.trim()).not.toBe("");
      expect(r.gatilhoMarcadores.length).toBeGreaterThan(0);
    }
  });

  it("todo item tem texto, peladinha e onde olhar; inventado tem fonte", () => {
    for (const r of RODADAS_EXISTE_OU_INVENTADO) {
      const ids = r.itens.map((i) => i.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const item of r.itens) {
        expect(item.texto.trim()).not.toBe("");
        expect(item.peladinha.trim()).not.toBe("");
        expect(item.ondeOlhar.trim()).not.toBe("");
        if (item.inventado) {
          expect(item.fonte?.trim() ?? "").not.toBe("");
        }
      }
    }
  });

  it("contagens por rodada (reais + inventados)", () => {
    const contagem = (r: RodadaExisteOuInventado) => ({
      reais: r.itens.filter((i) => !i.inventado).length,
      inventados: r.itens.filter((i) => i.inventado).length,
    });
    expect(contagem(porId("vunesp-remedios-constitucionais-art5"))).toEqual({
      reais: 5,
      inventados: 3,
    });
    expect(contagem(porId("vunesp-proibicoes-funcionario-art242"))).toEqual({
      reais: 7,
      inventados: 3,
    });
    expect(contagem(porId("vunesp-impedimento-juiz-art252"))).toEqual({
      reais: 4,
      inventados: 4,
    });
    expect(contagem(porId("aocp-estrutura-art8"))).toEqual({ reais: 4, inventados: 4 });
    expect(contagem(porId("aocp-principios-art3"))).toEqual({ reais: 5, inventados: 4 });
    expect(contagem(porId("aocp-faltas-art90"))).toEqual({ reais: 8, inventados: 4 });
  });

  it("frase de gravar em todas, exceto Princípios (dono ainda não definiu)", () => {
    for (const r of RODADAS_EXISTE_OU_INVENTADO) {
      if (r.id === "aocp-principios-art3") {
        expect(r.fraseGravar).toBeUndefined();
      } else {
        expect(r.fraseGravar?.trim() ?? "").not.toBe("");
      }
    }
  });
});

describe("bancas e exames", () => {
  it("lista os dois pares banca/exame, VUNESP primeiro", () => {
    expect(bancasExamesComRodadas()).toEqual([
      { banca: "VUNESP", exame: "TJ SP" },
      { banca: "AOCP", exame: "PC-BA" },
    ]);
  });

  it("banca atual do app vira banca/exame da modalidade; sem banca, VUNESP", () => {
    expect(bancaExameDaBancaAtual("INSTITUTO AOCP")).toEqual({ banca: "AOCP", exame: "PC-BA" });
    expect(bancaExameDaBancaAtual("VUNESP")).toEqual({ banca: "VUNESP", exame: "TJ SP" });
    expect(bancaExameDaBancaAtual("")).toEqual({ banca: "VUNESP", exame: "TJ SP" });
    expect(bancaExameDaBancaAtual(undefined)).toEqual({ banca: "VUNESP", exame: "TJ SP" });
  });

  it("rodadasDaBanca separa VUNESP de AOCP", () => {
    expect(rodadasDaBanca("VUNESP", "TJ SP").map((r) => r.id)).toEqual([
      "vunesp-remedios-constitucionais-art5",
      "vunesp-proibicoes-funcionario-art242",
      "vunesp-impedimento-juiz-art252",
    ]);
    expect(rodadasDaBanca("AOCP", "PC-BA").map((r) => r.id)).toEqual([
      "aocp-estrutura-art8",
      "aocp-principios-art3",
      "aocp-faltas-art90",
    ]);
    expect(rodadasDaBanca("FCC", "DPE")).toEqual([]);
  });
});

describe("casamento com o assunto da questão", () => {
  it("casa por palavra-chave, sem acento", () => {
    expect(
      casaComAssunto("Remédios constitucionais", porId("vunesp-remedios-constitucionais-art5")),
    ).toBe(true);
    expect(
      casaComAssunto("Proibições do funcionário", porId("vunesp-proibicoes-funcionario-art242")),
    ).toBe(true);
    expect(casaComAssunto("Impedimento e suspeição", porId("vunesp-impedimento-juiz-art252"))).toBe(
      true,
    );
    expect(casaComAssunto("Estrutura organizacional", porId("aocp-estrutura-art8"))).toBe(true);
    expect(casaComAssunto("Princípios institucionais", porId("aocp-principios-art3"))).toBe(true);
    expect(casaComAssunto("Faltas disciplinares", porId("aocp-faltas-art90"))).toBe(true);
  });

  it("não casa com assunto de outra matéria", () => {
    expect(casaComAssunto("Crase", porId("vunesp-remedios-constitucionais-art5"))).toBe(false);
    expect(casaComAssunto("", porId("aocp-faltas-art90"))).toBe(false);
  });

  it("a palavra-chave é ampla de propósito — quem desambigua é matéria+banca na seção", () => {
    // "Princípios da Administração Pública" casa por "princip" no nível do
    // assunto; na seção, a matéria (Direito Administrativo) e a banca
    // impedem que a rodada PC-BA (Legislação Estadual, AOCP) apareça.
    expect(
      casaComAssunto("Princípios da Administração Pública", porId("aocp-principios-art3")),
    ).toBe(true);
    expect(
      rodadasParaSecao({
        banca: "VUNESP",
        exame: "TJ SP",
        materia: "Direito Administrativo",
        assunto: "Princípios da Administração Pública",
        questoes: [],
      }),
    ).toEqual([]);
  });

  it("texto da questão casa pela âncora da lei + marcador", () => {
    expect(
      casaComTexto(
        "A Lei 11.370/2009, art. 8º, prevê os Órgãos de Gestão Estratégica.",
        porId("aocp-estrutura-art8"),
      ),
    ).toBe(true);
    expect(
      casaComTexto(
        "A respeito das ações constitucionais (art. 5º), assinale a alternativa correta. habeas corpus",
        porId("vunesp-remedios-constitucionais-art5"),
      ),
    ).toBe(true);
    // Só a lei, sem marcador do assunto, não basta.
    expect(
      casaComTexto("A Lei 11.370/2009 trata da Polícia Civil.", porId("aocp-faltas-art90")),
    ).toBe(false);
    // Só o marcador, sem a lei, não basta.
    expect(
      casaComTexto(
        "O juiz não poderá exercer jurisdição no processo.",
        porId("vunesp-impedimento-juiz-art252"),
      ),
    ).toBe(false);
  });
});

describe("rodadasParaSecao — Treinar > Questões", () => {
  const semQuestoes: { enunciado: string; alternativas: { texto: string }[] }[] = [];

  it("sem assunto ('Todos'), vêm todas as rodadas da matéria+banca", () => {
    expect(
      rodadasParaSecao({
        banca: "VUNESP",
        exame: "TJ SP",
        materia: "Direito Constitucional",
        assunto: null,
        questoes: semQuestoes,
      }).map((r) => r.id),
    ).toEqual(["vunesp-remedios-constitucionais-art5"]);
    expect(
      rodadasParaSecao({
        banca: "AOCP",
        exame: "PC-BA",
        materia: "Legislação Estadual",
        assunto: null,
        questoes: semQuestoes,
      }).map((r) => r.id),
    ).toEqual(["aocp-estrutura-art8", "aocp-principios-art3", "aocp-faltas-art90"]);
  });

  it("com assunto, só a rodada daquele assunto", () => {
    expect(
      rodadasParaSecao({
        banca: "VUNESP",
        exame: "TJ SP",
        materia: "Direito Administrativo",
        assunto: "Proibições do funcionário",
        questoes: semQuestoes,
      }).map((r) => r.id),
    ).toEqual(["vunesp-proibicoes-funcionario-art242"]);
    expect(
      rodadasParaSecao({
        banca: "AOCP",
        exame: "PC-BA",
        materia: "Legislação Estadual",
        assunto: "Faltas disciplinares",
        questoes: semQuestoes,
      }).map((r) => r.id),
    ).toEqual(["aocp-faltas-art90"]);
  });

  it("assunto só com o nome da lei casa pelo texto das questões exibidas", () => {
    const questoes = [
      {
        enunciado: "A Lei 11.370/2009, art. 8º, II, prevê os Órgãos de Gestão Estratégica.",
        alternativas: [{ texto: "Órgãos de Gestão Estratégica" }],
      },
    ];
    expect(
      rodadasParaSecao({
        banca: "AOCP",
        exame: "PC-BA",
        materia: "Legislação Estadual",
        assunto: "Lei 11.370/2009",
        questoes,
      }).map((r) => r.id),
    ).toEqual(["aocp-estrutura-art8"]);
  });

  it("não mostra rodada de outra banca nem de outra matéria", () => {
    // TJ SP, Legislação Interna, assunto de faltas: a rodada de faltas é AOCP.
    expect(
      rodadasParaSecao({
        banca: "VUNESP",
        exame: "TJ SP",
        materia: "Legislação Interna",
        assunto: "Faltas disciplinares",
        questoes: semQuestoes,
      }),
    ).toEqual([]);
    // Matéria sem rodada.
    expect(
      rodadasParaSecao({
        banca: "VUNESP",
        exame: "TJ SP",
        materia: "Língua Portuguesa",
        assunto: null,
        questoes: semQuestoes,
      }),
    ).toEqual([]);
    // Assunto sem rodada na matéria.
    expect(
      rodadasParaSecao({
        banca: "VUNESP",
        exame: "TJ SP",
        materia: "Direito Constitucional",
        assunto: "Crase",
        questoes: semQuestoes,
      }),
    ).toEqual([]);
  });
});

describe("embaralharItens", () => {
  it("devolve os mesmos itens, em outra ordem possível, sem mudar o original", () => {
    const itens = [1, 2, 3, 4, 5, 6, 7, 8];
    const embaralhados = embaralharItens(itens);
    expect([...embaralhados].sort()).toEqual(itens);
    expect(embaralhados).not.toBe(itens);
    expect(itens).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
