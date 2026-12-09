import { describe, expect, it } from "vitest";
import { LEITURA_RESUMIDA } from "./leis-resumidas";
import {
  GUIAS_DETALHADOS,
  guiaDetalhadoDe,
  parseQuestoesPorProva,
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
  it("só Sintaxe tem definições, e só Sintaxe e Falsidade têm 'como cai' e frase para gravar", () => {
    expect(Object.keys(GUIAS_DETALHADOS)).toEqual([
      "Sintaxe (concordância, regência e colocação)",
      "Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)",
    ]);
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

describe("guia-top7 — tabela por questão dos Artigos cobrados", () => {
  it("Falsidade documental: as 10 questões do exemplo aprovado, com gabarito e artigo", () => {
    const linhas = parseQuestoesPorProva(
      item("Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)").exemplo,
    );
    expect(linhas.map((l) => [l.prova, l.questao, l.gabarito, l.artigo])).toEqual([
      ["2018", "Q25", "D", "art. 305"],
      ["2021", "Q25", "B", "art. 299"],
      ["2021", "Q26", "C", "art. 294"],
      ["2021", "Q27", "D", "art. 304"],
      ["2023", "Q25", "A", "arts. 297, 298 e 299"],
      ["2024 (08/09)", "Q25", "B", "art. 294"],
      ["2024 (08/09)", "Q26", "D", "art. 297"],
      ["Escrevente 2025", "Q17", "D", "art. 293, IV"],
      ["Reaplicação 2024", "Q25", "E", "art. 296, §1º, II"],
      ["Reaplicação 2024", "Q26", "A", "art. 297"],
    ]);
    expect(linhas[0]?.cobrou).toMatch(/supressão de documento/i);
    expect(linhas[1]?.cobrou).toMatch(/falsidade ideológica/i);
    expect(linhas[4]?.cobrou).toMatch(/falsidade material/i);
    expect(linhas[7]?.cobrou).toMatch(/cautela de penhor/i);
    // Código Qconcursos (Q + 7 dígitos) não vira questão.
    expect(linhas.some((l) => l.questao === "Q3252493")).toBe(false);
  });

  it("Falsidade: 'como cai' e frase para gravar da prévia aprovada", () => {
    const guia = guiaDetalhadoDe(
      "Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)",
    );
    expect(guia?.comoCai).toContain("falsidade material (autenticidade) e ideológica (conteúdo)");
    expect(guia?.fraseParaGravar).toBe("Falsidade material é o documento; ideológica é o conteúdo.");
    expect(guia?.definicoes).toEqual([]);
  });

  it("questão anulada entra sem gabarito e sem artigo inventado", () => {
    const linhas = parseQuestoesPorProva(
      item("Crimes contra a Administração Pública — Contra a Administração da Justiça (arts. 339 a 347)").exemplo,
    );
    const anulada = linhas.find((l) => l.questao === "Q30" && l.prova === "2021");
    expect(anulada?.gabarito).toBeNull();
    expect(anulada?.cobrou).toMatch(/ANULADA/i);
    expect(linhas.map((l) => l.questao)).toContain("Q29");
  });

  it("formato listado: Sintaxe tem 49 linhas, com gabarito e descritor do que foi cobrado", () => {
    const linhas = parseQuestoesPorProva(
      item("Sintaxe (concordância, regência e colocação)").exemplo,
    );
    expect(linhas).toHaveLength(49);
    expect(linhas[0]).toEqual({
      prova: "2018",
      questao: "Q05",
      gabarito: "C",
      artigo: "",
      cobrou: "reescrita",
    });
    expect(linhas.filter((l) => l.prova === "Reaplicação 2024")).toHaveLength(8);
  });

  it("formato listado: Interpretação usa o foco na mesma posição da questão", () => {
    const linhas = parseQuestoesPorProva(item("Interpretação de Textos").exemplo);
    expect(linhas).toHaveLength(81);
    expect(linhas[0]).toEqual({
      prova: "2018",
      questao: "Q01",
      gabarito: "B",
      artigo: "",
      cobrou: "formas linguísticas da novela",
    });
  });

  it("Crase: forma '(A — ...)' dá gabarito e o que foi cobrado", () => {
    const linhas = parseQuestoesPorProva(
      LEITURA_RESUMIDA.find((i) => i.artigo.includes("Crase"))?.exemplo,
    );
    expect(linhas.length).toBeGreaterThan(0);
    const direta = linhas.find((l) => l.prova === "2021" && l.questao === "Q04");
    expect(direta?.gabarito).toBe("A");
    expect(direta?.cobrou).toMatch(/substituição/i);
  });

  it("questão 'Fora do escopo, não contada' não entra na tabela", () => {
    const linhas = parseQuestoesPorProva(
      item("Crimes contra a Administração Pública — Funcionário contra a Administração (arts. 312 a 317)").exemplo,
    );
    expect(linhas).toHaveLength(5);
    expect(linhas.some((l) => l.prova === "Escrevente 2015")).toBe(false);
    expect(linhas.at(-1)).toEqual({
      prova: "Escrevente 2025",
      questao: "Q19",
      gabarito: "C",
      artigo: "art. 313-A",
      cobrou: expect.stringMatching(/inserção de dados falsos/i),
    });
  });

  it("sem exemplo ou sem citação de questão, não há tabela — a tela mostra o texto como estava", () => {
    expect(parseQuestoesPorProva(undefined)).toEqual([]);
    expect(parseQuestoesPorProva("1 por prova nos 5 PDFs, sempre mascarada.")).toEqual([]);
  });
});
