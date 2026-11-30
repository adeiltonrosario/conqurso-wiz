import { describe, expect, it } from "vitest";
import {
  CHECKLIST_ENTREGA,
  CONTEXTO_PROVAS,
  EXEMPLO_CASO,
  EXEMPLO_REDACAO,
  GUIA_CONCLUSAO,
  GUIA_DESENVOLVIMENTO,
  GUIA_INTRODUCAO,
  METODO_ESTUDO_DE_CASO,
} from "./guias-redacao";

function semVazio(lista: string[]): void {
  for (const item of lista) {
    expect(item.trim().length).toBeGreaterThan(0);
  }
}

describe("guias de redação", () => {
  it("os três guias de bloco têm título e itens", () => {
    for (const guia of [GUIA_INTRODUCAO, GUIA_DESENVOLVIMENTO, GUIA_CONCLUSAO]) {
      expect(guia.titulo.trim().length).toBeGreaterThan(0);
      expect(guia.itens.length).toBeGreaterThanOrEqual(3);
      semVazio(guia.itens);
    }
  });

  it("a introdução pede 1 parágrafo com contexto e tese", () => {
    const texto = GUIA_INTRODUCAO.itens.join(" ");
    expect(texto).toContain("1 parágrafo");
    expect(texto).toContain("tese");
  });

  it("o desenvolvimento pede 1 parágrafo por argumento, com exemplo", () => {
    const texto = GUIA_DESENVOLVIMENTO.itens.join(" ");
    expect(texto).toContain("1 parágrafo para cada argumento");
    expect(texto).toContain("exemplo");
  });

  it("a conclusão pede a retomada da tese e a proposta de intervenção", () => {
    const texto = GUIA_CONCLUSAO.itens.join(" ");
    expect(texto).toContain("Retome a tese");
    expect(texto).toContain("proposta de intervenção");
  });
});

describe("método do estudo de caso", () => {
  it("tem 4 passos, todos com título e texto", () => {
    expect(METODO_ESTUDO_DE_CASO).toHaveLength(4);
    for (const passo of METODO_ESTUDO_DE_CASO) {
      expect(passo.passo.trim().length).toBeGreaterThan(0);
      expect(passo.texto.trim().length).toBeGreaterThan(0);
    }
  });

  it("termina na resposta direta citando o artigo", () => {
    const ultimo = METODO_ESTUDO_DE_CASO[3]!;
    expect(ultimo.passo).toContain("Responda direto");
    expect(ultimo.passo).toContain("citando o artigo");
    expect(ultimo.texto).toContain("artigo que prova");
  });
});

describe("checklist antes de entregar", () => {
  it("pergunta se respondeu o que foi pedido, se citou o artigo e se a conclusão responde o caso", () => {
    const texto = CHECKLIST_ENTREGA.itens.join(" ");
    expect(texto).toContain("Respondi o que foi perguntado?");
    expect(texto).toContain("Citei o artigo?");
    expect(texto).toContain("conclusão responde o caso?");
    semVazio(CHECKLIST_ENTREGA.itens);
  });
});

describe("contexto das provas", () => {
  it("cobre PC-BA, Escrevente e Oficial, sem inventar formato", () => {
    expect(CONTEXTO_PROVAS).toHaveLength(3);
    const provas = CONTEXTO_PROVAS.map((c) => c.prova).join(" | ");
    expect(provas).toContain("PC-BA");
    expect(provas).toContain("Escrevente");
    expect(provas).toContain("Oficial de Justiça");
    const pcba = CONTEXTO_PROVAS[0]!;
    expect(pcba.texto).toContain("4 questões");
    expect(pcba.texto).toContain("70");
    expect(pcba.texto).toContain("não é redação de 35 linhas");
  });
});

describe("exemplo resolvido de redação", () => {
  it("tem tema, introdução, 2 parágrafos de desenvolvimento e conclusão", () => {
    expect(EXEMPLO_REDACAO.tema.trim().length).toBeGreaterThan(0);
    expect(EXEMPLO_REDACAO.introducao.trim().length).toBeGreaterThan(0);
    expect(EXEMPLO_REDACAO.desenvolvimento).toHaveLength(2);
    semVazio(EXEMPLO_REDACAO.desenvolvimento);
    expect(EXEMPLO_REDACAO.conclusao.trim().length).toBeGreaterThan(0);
  });

  it("a introdução traz a tese e a conclusão traz a proposta de intervenção", () => {
    expect(EXEMPLO_REDACAO.introducao).toContain("não se resolve só com mais policiamento");
    expect(EXEMPLO_REDACAO.conclusao).toContain("Cabe ao Estado");
  });

  it("tem comentário explicando cada parte", () => {
    expect(EXEMPLO_REDACAO.comentarios).toHaveLength(3);
    const partes = EXEMPLO_REDACAO.comentarios.map((c) => c.parte).join(" | ");
    expect(partes).toContain("Introdução");
    expect(partes).toContain("Desenvolvimento");
    expect(partes).toContain("Conclusão");
  });
});

describe("exemplo resolvido de estudo de caso", () => {
  it("o caso é uma falta da Lei 11.370/2009 e a resposta cita o artigo", () => {
    expect(EXEMPLO_CASO.caso.trim().length).toBeGreaterThan(0);
    expect(EXEMPLO_CASO.pergunta).toContain("falta disciplinar");
    expect(EXEMPLO_CASO.resposta.startsWith("Sim.")).toBe(true);
    expect(EXEMPLO_CASO.resposta).toContain("art. 90, I, a");
    expect(EXEMPLO_CASO.resposta).toContain("Lei nº 11.370/2009");
  });

  it("a análise aplica o artigo aos fatos, um por um", () => {
    expect(EXEMPLO_CASO.analise.length).toBeGreaterThanOrEqual(3);
    const texto = EXEMPLO_CASO.analise.join(" ");
    expect(texto).toContain("Fato 1");
    expect(texto).toContain("Fato 2");
    expect(texto).toContain("sem prévia autorização");
  });
});
