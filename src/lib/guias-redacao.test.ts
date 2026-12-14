import { describe, expect, it } from "vitest";
import {
  CHECKLIST_ENTREGA,
  CONTEXTO_PROVAS,
  ESQUELETO_UNIVERSAL,
  EXEMPLO_CASO,
  EXEMPLO_REDACAO,
  EXEMPLOS_ESQUELETO_UNIVERSAL,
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

describe("esqueleto universal", () => {
  it("tem os comandos na ordem: manchete, Brasil, dois seja, fechamento, desenvolvimentos e conclusão", () => {
    const passos = ESQUELETO_UNIVERSAL.passos.map((p) => p.passo).join(" | ");
    expect(passos).toContain("Manchete");
    expect(passos).toContain("Transição para o Brasil");
    expect(passos).toContain("dois seja");
    expect(passos).toContain("Fechamento");
    expect(passos).toContain("1º seja");
    expect(passos).toContain("2º seja");
    expect(passos).toContain("Conclusão");
    const texto = ESQUELETO_UNIVERSAL.passos.map((p) => p.texto).join(" ");
    expect(texto).toContain("Diante da importância do tema, cabe uma análise mais aprofundada.");
    expect(texto).toContain("Assim, somente com");
    expect(texto).toContain("será possível");
  });

  it("a aula traz exemplo pronto logo abaixo de cada comando", () => {
    expect(ESQUELETO_UNIVERSAL.passos).toHaveLength(7);
    for (const passo of ESQUELETO_UNIVERSAL.passos) {
      expect(passo.exemplo?.trim().length).toBeGreaterThan(0);
      expect(passo.exemplo).toContain("Exemplo");
    }
  });

  it("traz os dois exemplos completos do arquivo, com as correções de digitação", () => {
    expect(EXEMPLOS_ESQUELETO_UNIVERSAL).toHaveLength(2);
    const [drogas, leitura] = EXEMPLOS_ESQUELETO_UNIVERSAL;
    expect(drogas!.tema).toContain("drogas entre jovens");
    expect(leitura!.tema).toContain("importância da leitura");
    for (const exemplo of EXEMPLOS_ESQUELETO_UNIVERSAL) {
      expect(exemplo.introducao).toContain("Seja pela");
      expect(exemplo.introducao).toContain(
        "Diante da importância do tema, cabe uma análise mais aprofundada.",
      );
      expect(exemplo.desenvolvimento).toHaveLength(2);
      semVazio(exemplo.desenvolvimento);
      expect(exemplo.comentarios).toHaveLength(3);
    }
    expect(drogas!.introducao).toContain("manchete preocupante");
    expect(drogas!.conclusao).toContain("Assim, somente com");
    expect(drogas!.conclusao).not.toContain("(podem)");
    expect(drogas!.conclusao).not.toContain("Assim, Somente");
    expect(leitura!.introducao).toContain("Entretanto, no Brasil,");
    expect(leitura!.conclusao).toContain("cultura da leitura");
    expect(leitura!.conclusao).not.toContain("cultura leitura");
  });
});
