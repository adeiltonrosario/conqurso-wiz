import { describe, expect, it } from "vitest";
import { alternativaCorretaDaQuestao } from "./alternativa-correta";
import { parseQuestoesPorProva, type LinhaQuestaoPorProva } from "./guia-top7";
import { LEITURA_RESUMIDA } from "./leis-resumidas";

function item(artigo: string) {
  const achado = LEITURA_RESUMIDA.find((i) => i.artigo === artigo);
  if (!achado) throw new Error(`item não encontrado: ${artigo}`);
  return achado;
}

function linha(
  artigo: string,
  prova: string,
  questao: string,
): LinhaQuestaoPorProva {
  const achada = parseQuestoesPorProva(item(artigo).exemplo).find(
    (l) => l.prova === prova && l.questao === questao,
  );
  if (!achada) throw new Error(`linha não encontrada: ${artigo} ${prova} ${questao}`);
  return achada;
}

describe("alternativa correta transcrita (pedido do dono, 14/12/2026)", () => {
  it("casa prova + questão + gabarito e transcreve o texto do acervo", () => {
    const interpretacao = item("Interpretação de Textos");
    const q01 = linha("Interpretação de Textos", "Oficial 2024", "Q01");
    expect(q01.gabarito).toBe("D");
    expect(alternativaCorretaDaQuestao(interpretacao, q01)?.texto).toMatch(
      /^evidenciar descobertas nas profundezas do oceano/,
    );
    expect(alternativaCorretaDaQuestao(interpretacao, q01)?.origem).toBeNull();

    const crase = item("Crase");
    const q04 = linha("Crase", "2021", "Q04");
    expect(q04.gabarito).toBe("A");
    expect(alternativaCorretaDaQuestao(crase, q04)?.texto).toBe("pessoa que o esconde.");
  });

  it("outra prova pelo assunto: exemplo rotulado com a origem (autorização do dono)", () => {
    // Escrevente 2018 Q06 (tese do autor) não está no acervo; recebe
    // exemplo de Interpretação de outra prova VUNESP, com origem.
    const q06 = linha("Interpretação de Textos", "2018", "Q06");
    const alt = alternativaCorretaDaQuestao(item("Interpretação de Textos"), q06);
    expect(alt?.texto).toBeTruthy();
    expect(alt?.origem).toMatch(/^exemplo do assunto — /);
  });

  it("lacuna honesta: assunto sem exemplo no acervo fica sem transcrição", () => {
    // Morfologia não tem questão de outra prova no acervo.
    const q04 = linha("Morfologia (classes de palavras)", "2018", "Q04");
    expect(
      alternativaCorretaDaQuestao(item("Morfologia (classes de palavras)"), q04),
    ).toBeNull();
  });

  it("gabarito divergente por versão não transcreve nesta leva", () => {
    // Reaplicação 2024 Q10: a linha contou gab. D; o Par 16 traz a
    // mesma questão com gabarito original B (outra versão da prova).
    const q10 = linha("Morfologia (classes de palavras)", "Reaplicação 2024", "Q10");
    expect(q10.gabarito).toBe("D");
    expect(
      alternativaCorretaDaQuestao(item("Morfologia (classes de palavras)"), q10),
    ).toBeNull();
  });

  it("fontes em conflito não transcrevem (ambiguidade não se resolve chutando)", () => {
    // Reaplicação 2024 Q24, gab. B nas duas fontes, mas o Par 10 traz
    // "O rapaz mostrava-se cioso da atuação…" e o Treino de Crase traz
    // "demonstrar proficiência em relação às redes sociais." — textos
    // diferentes para a mesma prova+questão+gabarito: fica "—".
    const q24 = linha("Crase", "Reaplicação 2024", "Q24");
    expect(q24.gabarito).toBe("B");
    expect(alternativaCorretaDaQuestao(item("Crase"), q24)).toBeNull();
  });

  it("matéria fora da leva fica sem transcrição (matéria por matéria)", () => {
    const penal = LEITURA_RESUMIDA.find((i) => i.materia === "Direito Penal");
    if (!penal) throw new Error("item de Penal não encontrado");
    const linhas = parseQuestoesPorProva(penal.exemplo);
    expect(linhas.length).toBeGreaterThan(0);
    for (const l of linhas) {
      expect(alternativaCorretaDaQuestao(penal, l)).toBeNull();
    }
  });

  it("cobertura de Língua Portuguesa: 43 de 244 (15 da própria prova + 28 exemplos do assunto)", () => {
    const portugues = LEITURA_RESUMIDA.filter((i) => i.materia === "Língua Portuguesa");
    let total = 0;
    let daProva = 0;
    let exemplos = 0;
    const textosExemplo = new Set<string>();
    for (const itemPt of portugues) {
      for (const l of parseQuestoesPorProva(itemPt.exemplo)) {
        total++;
        const alt = alternativaCorretaDaQuestao(itemPt, l);
        if (alt?.origem === null) daProva++;
        else if (alt) {
          exemplos++;
          // Cada questão do acervo serve de exemplo uma única vez.
          expect(textosExemplo.has(alt.texto)).toBe(false);
          textosExemplo.add(alt.texto);
          expect(alt.origem).toMatch(/^exemplo do assunto — /);
        }
      }
    }
    expect(total).toBe(244);
    expect(daProva).toBe(15);
    expect(exemplos).toBe(28);
  });
});
