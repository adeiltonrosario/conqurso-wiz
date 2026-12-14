import { describe, expect, it } from "vitest";
import {
  AUDIO_MODELO_UNIVERSAL,
  AUDIO_ROUPA_DE_TRIBUNAL,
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
  MODELOS_ROUPA_DE_TRIBUNAL,
  TROCAS_DO_SEJA,
  destacarComandos,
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

describe("comandos em negrito", () => {
  it("negrita o comando e deixa o preenchimento normal", () => {
    const texto = destacarComandos(
      "Seja pela vulnerabilidade social, seja pela ausência de políticas, o problema continua a avançar. Diante da importância do tema, cabe uma análise mais aprofundada.",
    );
    expect(texto).toContain("{{negrito|Seja pela}} vulnerabilidade social");
    expect(texto).toContain("{{negrito|seja pela}} ausência de políticas");
    expect(texto).toContain("{{negrito|o problema continua a avançar}}");
    expect(texto).toContain(
      "{{negrito|Diante da importância do tema, cabe uma análise mais aprofundada}}",
    );
    expect(texto).not.toContain("{{negrito|vulnerabilidade");
  });

  it("negrita os comandos de tribunal sem negritar duas vezes", () => {
    const texto = destacarComandos(
      "Constata-se a crescente incidência de drogas. Seja em razão da vulnerabilidade, seja em virtude da ausência de políticas, o problema persiste. Diante do exposto, é imprescindível que o Poder Público aja. Assim, somente mediante atuação integrada entre Estado, escola e família será possível enfrentar o problema.",
    );
    expect(texto).toContain("{{negrito|Constata-se a crescente incidência de}} drogas");
    expect(texto).toContain("{{negrito|Seja em razão da}} vulnerabilidade");
    expect(texto).toContain("{{negrito|seja em virtude da}} ausência");
    expect(texto).toContain("{{negrito|Diante do exposto, é imprescindível que o Poder Público}}");
    expect(texto).toContain(
      "{{negrito|Assim, somente mediante atuação integrada entre Estado, escola e família será possível}}",
    );
    expect(texto).not.toContain("{{negrito|{{negrito|");
    // já marcado não muda
    expect(destacarComandos("{{negrito|Além disso}}, texto")).toBe("{{negrito|Além disso}}, texto");
  });

  it("todos os passos da aula e dos exemplos têm comando em negrito", () => {
    for (const passo of ESQUELETO_UNIVERSAL.passos) {
      expect(destacarComandos(passo.texto)).toContain("{{negrito|");
      expect(destacarComandos(passo.exemplo ?? "")).toContain("{{negrito|");
    }
    for (const exemplo of EXEMPLOS_ESQUELETO_UNIVERSAL) {
      expect(destacarComandos(exemplo.introducao)).toContain("{{negrito|Seja pela}}");
    }
  });
});

describe("roupa de tribunal", () => {
  it("são 3 modelos: tema-problema, tema-valor e tema-jurídico, cada um com exemplo completo", () => {
    expect(MODELOS_ROUPA_DE_TRIBUNAL).toHaveLength(3);
    const titulos = MODELOS_ROUPA_DE_TRIBUNAL.map((m) => m.titulo).join(" | ");
    expect(titulos).toContain("Tema-problema");
    expect(titulos).toContain("Tema-valor");
    expect(titulos).toContain("Tema-jurídico");
    for (const modelo of MODELOS_ROUPA_DE_TRIBUNAL) {
      expect(modelo.passos).toHaveLength(7);
      for (const passo of modelo.passos) {
        expect(passo.exemplo?.trim().length).toBeGreaterThan(0);
        expect(destacarComandos(passo.texto)).toContain("{{negrito|");
      }
      expect(modelo.exemplo.desenvolvimento).toHaveLength(2);
      expect(modelo.exemplo.comentarios).toHaveLength(3);
      expect(modelo.exemplo.introducao).toContain(
        "Diante da relevância da matéria, impõe-se análise aprofundada.",
      );
      expect(modelo.exemplo.conclusao).toContain("somente mediante atuação integrada");
      expect(modelo.exemplo.conclusao).toContain("será possível");
    }
  });

  it("tema-problema é o exemplo das drogas mostrado ao dono", () => {
    const drogas = MODELOS_ROUPA_DE_TRIBUNAL[0]!.exemplo;
    expect(drogas.tema).toContain("drogas entre jovens");
    expect(drogas.introducao).toContain("Constata-se a crescente incidência");
    expect(drogas.introducao).toContain("No cenário nacional, tal fenômeno igualmente se verifica");
    expect(drogas.introducao).toContain("Seja em razão da vulnerabilidade social");
    expect(drogas.introducao).toContain("seja em virtude da ausência de políticas públicas");
    expect(drogas.conclusao).toContain("é imprescindível que o Poder Público");
  });

  it("tema-valor mantém o conteúdo da leitura; tema-jurídico é o acesso à Justiça", () => {
    const leitura = MODELOS_ROUPA_DE_TRIBUNAL[1]!.exemplo;
    expect(leitura.introducao).toContain("É incontroverso que a leitura");
    expect(leitura.introducao).toContain("No cenário nacional, tal realidade não se consolida plenamente");
    expect(leitura.conclusao).toContain("cultura da leitura");
    const juridico = MODELOS_ROUPA_DE_TRIBUNAL[2]!.exemplo;
    expect(juridico.introducao).toContain("À luz da Constituição Federal");
    expect(juridico.introducao).toContain("o acesso à Justiça constitui garantia fundamental");
    expect(juridico.conclusao).toContain("impõe-se, portanto, a adoção de medidas pelo Estado");
  });

  it("traz as trocas do seja, com a principal primeiro", () => {
    expect(TROCAS_DO_SEJA).toHaveLength(4);
    expect(TROCAS_DO_SEJA[0]!.forma).toContain("seja em razão de");
    expect(TROCAS_DO_SEJA[0]!.forma).toContain("seja em virtude de");
    const formas = TROCAS_DO_SEJA.map((t) => t.forma).join(" | ");
    expect(formas).toContain("quer por");
    expect(formas).toContain("tanto por");
    expect(formas).toContain("em decorrência de");
  });
});

describe("áudios das aulas de redação", () => {
  it("são dois áudios separados, um por aula, em public/aulas no padrão das outras aulas", () => {
    expect(AUDIO_MODELO_UNIVERSAL.audio).toBe("/aulas/redacao-modelo-universal-voz-aria.mp3");
    expect(AUDIO_ROUPA_DE_TRIBUNAL.audio).toBe("/aulas/redacao-roupa-de-tribunal-voz-aria.mp3");
    expect(AUDIO_MODELO_UNIVERSAL.audio).not.toBe(AUDIO_ROUPA_DE_TRIBUNAL.audio);
  });

  it("rótulos dizem qual aula é e a descrição diz o que será ouvido", () => {
    expect(AUDIO_MODELO_UNIVERSAL.titulo).toBe("Modelo universal");
    expect(AUDIO_MODELO_UNIVERSAL.duracao).toBe("7min09s");
    expect(AUDIO_MODELO_UNIVERSAL.frase).toContain("Manchete, Brasil, dois seja");
    expect(AUDIO_ROUPA_DE_TRIBUNAL.titulo).toBe("Roupa de tribunal");
    expect(AUDIO_ROUPA_DE_TRIBUNAL.duracao).toBe("7min39s");
    expect(AUDIO_ROUPA_DE_TRIBUNAL.frase).toBe("Mesmo esqueleto, roupa de tribunal.");
    expect(AUDIO_MODELO_UNIVERSAL.rotulo).toContain("Áudio — Modelo universal");
    expect(AUDIO_ROUPA_DE_TRIBUNAL.rotulo).toContain("Áudio — Roupa de tribunal");
    for (const aula of [AUDIO_MODELO_UNIVERSAL, AUDIO_ROUPA_DE_TRIBUNAL]) {
      expect(aula.descricao).toContain("comandos um por vez");
      expect(aula.descricao).toContain("onde cada comando entra");
      expect(aula.descricao).toContain("redação montada lida inteira");
    }
  });
});
