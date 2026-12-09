import { describe, expect, it } from "vitest";
import { LEITURA_RESUMIDA } from "./leis-resumidas";
import {
  GUIAS_DETALHADOS,
  guiaDetalhadoDe,
  parseTabelaPorProva,
  somaTabela,
} from "./guia-top7";

function item(artigo: string) {
  const achado = LEITURA_RESUMIDA.find((i) => i.artigo === artigo);
  if (!achado) throw new Error(`item não encontrado: ${artigo}`);
  return achado;
}

describe("guia-top7 — tabela por prova derivada do exemplo contado", () => {
  it("Sintaxe: tabela exata da prévia aprovada (10 provas, 49 listadas de 50)", () => {
    const linhas = parseTabelaPorProva(item("Sintaxe (concordância, regência e colocação)").exemplo);
    expect(linhas.map((l) => [l.prova, l.questoes])).toEqual([
      ["2018", 7],
      ["2021", 5],
      ["2023", 6],
      ["2024 (08/09)", 6],
      ["Reaplicação 2024", 8],
      ["2025", 3],
      ["Analista 2025", 2],
      ["Oficial 2024", 5],
      ["Assistente 2024", 4],
      ["Psicólogo 2024", 3],
    ]);
    expect(somaTabela(linhas)).toBe(49);
    expect(linhas[0]?.foco).toMatch(/reescrita/i);
    expect(linhas[0]?.foco).toMatch(/concordância/i);
  });

  it("Interpretação: 10 provas, contagens explícitas do exemplo", () => {
    const linhas = parseTabelaPorProva(item("Interpretação de Textos").exemplo);
    expect(linhas.map((l) => l.questoes)).toEqual([12, 12, 8, 8, 7, 4, 6, 12, 6, 6]);
  });

  it("exemplo narrativo agrupa as citações por prova sem inventar contagem", () => {
    const linhas = parseTabelaPorProva(
      "2018 Q25, gab. D — art. 305, supressão de documento; 2021 Q25, gab. B — art. 299, falsidade ideológica; 2023-05-28 Q29, gab. E — art. 311-A.",
    );
    expect(linhas.map((l) => [l.prova, l.questoes])).toEqual([
      ["2018", 1],
      ["2021", 1],
      ["2023", 1],
    ]);
    expect(linhas[0]?.foco).toMatch(/supressão de documento/i);
  });

  it("intervalo Q77–Q81 conta 5 questões, e questão repetida no trecho conta 1 vez", () => {
    const linhas = parseTabelaPorProva("2018 Q77–Q81 (ocultar extensões); 2021 Q77–Q80 (Área de Trabalho).");
    expect(linhas.map((l) => l.questoes)).toEqual([5, 4]);
  });

  it("questão marcada como 'Não conta' não entra na tabela", () => {
    const linhas = parseTabelaPorProva(
      "Escrevente 2025 Q20, gabarito E. Não conta: 2024-09-08 Q30 alt. E (art. 320 só como distrator).",
    );
    expect(linhas.map((l) => [l.prova, l.questoes])).toEqual([["Escrevente 2025", 1]]);
  });

  it("sem exemplo ou sem rótulo de prova, não há tabela", () => {
    expect(parseTabelaPorProva(undefined)).toEqual([]);
    expect(parseTabelaPorProva("1 por prova nos 5 PDFs, sempre mascarada.")).toEqual([]);
  });
});

describe("guia-top7 — guias detalhados aprovados", () => {
  it("só Sintaxe tem definições, 'como cai' e frase para gravar", () => {
    expect(Object.keys(GUIAS_DETALHADOS)).toEqual(["Sintaxe (concordância, regência e colocação)"]);
    const guia = guiaDetalhadoDe("Sintaxe (concordância, regência e colocação)");
    expect(guia?.definicoes.map((d) => d.nome)).toEqual(["Concordância", "Regência", "Colocação"]);
    expect(guia?.definicoes[0]?.exemplo).toContain("Faz cinco anos");
    expect(guia?.definicoes[1]?.exemplo).toContain("assistir ao jogo");
    expect(guia?.definicoes[2]?.exemplo).toContain("Diga-me");
    expect(guia?.fraseParaGravar).toContain("Sintaxe é C-R-C");
  });

  it("os demais itens do Top 7 não têm guia detalhado — bloco fica omitido, não inventado", () => {
    expect(guiaDetalhadoDe("Interpretação de Textos")).toBeUndefined();
    expect(guiaDetalhadoDe("Porcentagem e juros simples")).toBeUndefined();
    expect(guiaDetalhadoDe("Dedução e estruturas lógicas")).toBeUndefined();
  });
});
