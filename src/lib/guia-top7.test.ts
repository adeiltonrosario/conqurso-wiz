import { describe, expect, it } from "vitest";
import { LEITURA_RESUMIDA } from "./leis-resumidas";
import {
  GUIAS_DETALHADOS,
  anoDaProva,
  anosDasLinhas,
  artigoParaExibicao,
  assuntoCurto,
  comandoDaQuestao,
  comoAcertarQuestao,
  filtrarOrdenarLinhas,
  guiaDetalhadoDe,
  nomeProvaComCargo,
  parseQuestoesPorProva,
  parseTabelaPorProva,
  somaTabela,
  subassuntoDaQuestao,
  type LinhaQuestaoPorProva,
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
  it("Falsidade documental: as 12 questões do exemplo (10 + ampliação 2017/Oficial 2023), com gabarito e artigo", () => {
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
      // Ampliação 27/12/2026: sem gabarito no documento — coluna vazia.
      ["Escrevente 2017", "Q25", null, "art. 295"],
      ["Oficial 2023", "Q27", null, "art. 296, § 2º"],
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
    // 5 antigas + 2 da ampliação 27/12/2026 (2017 Q26 e Oficial 2023 Q28).
    expect(linhas).toHaveLength(7);
    expect(linhas.some((l) => l.prova === "Escrevente 2015")).toBe(false);
    expect(linhas.at(-2)).toMatchObject({ prova: "Escrevente 2017", questao: "Q26", artigo: "art. 312, § 2º" });
    expect(linhas.at(-1)).toMatchObject({ prova: "Oficial 2023", questao: "Q28", artigo: "art. 312, caput" });
  });

  it("sem exemplo ou sem citação de questão, não há tabela — a tela mostra o texto como estava", () => {
    expect(parseQuestoesPorProva(undefined)).toEqual([]);
    expect(parseQuestoesPorProva("1 por prova nos 5 PDFs, sempre mascarada.")).toEqual([]);
  });
});

describe("guia-top7 — colunas da tabela Por prova (desenho aprovado 14/12/2026)", () => {
  it("Prova com cargo + ano, nunca só o ano", () => {
    expect(nomeProvaComCargo("2018")).toBe("Escrevente TJ SP 2018");
    expect(nomeProvaComCargo("2024 (08/09)")).toBe("Escrevente TJ SP 2024 (08/09)");
    expect(nomeProvaComCargo("Reaplicação 2024")).toBe("Escrevente TJ SP 2024 (reaplicação)");
    expect(nomeProvaComCargo("Escrevente 2025")).toBe("Escrevente TJ SP 2025");
    expect(nomeProvaComCargo("Oficial 2024")).toBe("Oficial de Justiça TJ SP 2024");
    expect(nomeProvaComCargo("Escrevente 2017")).toBe("Escrevente TJ SP 2017");
    expect(nomeProvaComCargo("Oficial 2023")).toBe("Oficial de Justiça TJ SP 2023");
    expect(nomeProvaComCargo("Analista 2025")).toBe("Analista de Sistemas TJ SP 2025");
    expect(nomeProvaComCargo("Assistente 2024")).toBe("Assistente Social TJ SP 2024");
    expect(nomeProvaComCargo("Psicólogo 2024")).toBe("Psicólogo TJ SP 2024");
    expect(nomeProvaComCargo("")).toBe("—");
  });

  it("em Leis, artigo + inciso com estrela; parágrafo/caput sem estrela", () => {
    expect(artigoParaExibicao("art. 5º, LXVII")).toEqual({ texto: "art. 5º, LXVII", inciso: true });
    expect(artigoParaExibicao("art. 293, IV").inciso).toBe(true);
    expect(artigoParaExibicao("art. 296, §1º, II").inciso).toBe(true);
    expect(artigoParaExibicao("art. 305")).toEqual({ texto: "art. 305", inciso: false });
    expect(artigoParaExibicao("art. 54, §2º);")).toEqual({ texto: "art. 54, §2º", inciso: false });
    expect(artigoParaExibicao("art. 311-A, caput").inciso).toBe(false);
    expect(artigoParaExibicao("art. 345, parágrafo único").inciso).toBe(false);
    expect(artigoParaExibicao("")).toEqual({ texto: "—", inciso: false });
  });

  it("comando em resumo simples sobre o assunto — Penal e Português da prévia aprovada", () => {
    const penal = item("Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)");
    const linhasPenal = parseQuestoesPorProva(penal.exemplo);
    expect(comandoDaQuestao(penal, linhasPenal[1]!)).toBe(
      "Pediu o crime de indicar outra pessoa como condutora",
    );
    expect(comandoDaQuestao(penal, linhasPenal[0]!)).toBe(
      "Pediu o que a lei diz sobre supressão de documento",
    );

    const sintaxe = item("Sintaxe (concordância, regência e colocação)");
    const linhasSintaxe = parseQuestoesPorProva(sintaxe.exemplo);
    expect(comandoDaQuestao(sintaxe, linhasSintaxe[0]!)).toBe(
      "Pediu a reescrita que mantém o sentido e a norma-padrão",
    );
    expect(comandoDaQuestao(sintaxe, linhasSintaxe[1]!)).toBe(
      "Pediu a frase com a concordância correta",
    );
    expect(comandoDaQuestao(sintaxe, linhasSintaxe[2]!)).toBe(
      "Pediu a colocação correta do pronome na frase",
    );
  });

  it("assunto preenchido nas Áreas básicas (coluna Assunto)", () => {
    expect(assuntoCurto("Sintaxe (concordância, regência e colocação)")).toBe("Sintaxe");
    expect(assuntoCurto("Dedução e estruturas lógicas")).toBe("Dedução e estruturas lógicas");
    expect(assuntoCurto("Windows e Explorador de Arquivos")).toBe("Windows e Explorador de Arquivos");
  });

  it("sem dado suficiente, comando é null — Raciocínio Lógico e Informática vazios não inventam", () => {
    const deducao = item("Dedução e estruturas lógicas");
    const linhas = parseQuestoesPorProva(deducao.exemplo);
    expect(comandoDaQuestao(deducao, linhas[0]!)).toBeNull();
    const windows = item("Windows e Explorador de Arquivos");
    const linhasWindows = parseQuestoesPorProva(windows.exemplo);
    expect(comandoDaQuestao(windows, linhasWindows[0]!)).toBeNull();
    expect(comandoDaQuestao(windows, linhasWindows[1]!)).toMatch(/Pediu sobre ocultar extensões/);
  });

  it("todas as linhas de todas as matérias têm prova com cargo e comando ou lacuna honesta", () => {
    for (const itemLeitura of LEITURA_RESUMIDA) {
      for (const linha of parseQuestoesPorProva(itemLeitura.exemplo)) {
        const nome = nomeProvaComCargo(linha.prova);
        expect(nome).not.toMatch(/^\d{4}$/);
        const comando = comandoDaQuestao(itemLeitura, linha);
        if (comando !== null) expect(comando).toMatch(/^Pediu[ ,]/);
      }
    }
  });
});

describe("guia-top7 — 'o que foi cobrado' mostra como acertar (pedido do dono, 14/12/2026)", () => {
  it("tese do autor: Escrevente TJ SP 2018 Q06 procura a alternativa que repete a tese", () => {
    const interp = item("Interpretação de Textos");
    const q06 = parseQuestoesPorProva(interp.exemplo).find(
      (l) => l.prova === "2018" && l.questao === "Q06",
    )!;
    expect(q06.gabarito).toBe("B");
    expect(comandoDaQuestao(interp, q06)).toBe("Pediu, do texto, tese do autor");
    expect(comoAcertarQuestao(interp, q06)).toBe(
      "Ler a conclusão, achar a tese e marcar a alternativa que a repete",
    );
  });

  it("Leis: Penal procura o crime/pena do artigo, preservando o detalhe da conduta", () => {
    const penal = item("Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)");
    const linhas = parseQuestoesPorProva(penal.exemplo);
    expect(comoAcertarQuestao(penal, linhas[1]!)).toBe(
      "Conferir no art. 299 o crime e a pena e marcar a alternativa igual à lei: falsidade ideológica (indicar outra pessoa como condutora)",
    );
    expect(comoAcertarQuestao(penal, linhas[0]!)).toMatch(
      /^Conferir no art\. 305 o crime e a pena e marcar a alternativa igual à lei: supressão de documento/,
    );
  });

  it("Áreas básicas: Sintaxe/reescrita procura a reescrita que mantém o sentido", () => {
    const sintaxe = item("Sintaxe (concordância, regência e colocação)");
    const linhas = parseQuestoesPorProva(sintaxe.exemplo);
    expect(comoAcertarQuestao(sintaxe, linhas[0]!)).toBe(
      "Comparar com a frase original e marcar a reescrita que mantém o sentido e a norma-padrão",
    );
    expect(comoAcertarQuestao(sintaxe, linhas[1]!)).toBe(
      "Achar o sujeito, conferir a forma do verbo e marcar a frase com a concordância certa",
    );
  });

  it("sem dado suficiente, como acertar é null — lacuna honesta, sem inventar", () => {
    const deducao = item("Dedução e estruturas lógicas");
    const linhas = parseQuestoesPorProva(deducao.exemplo);
    expect(comoAcertarQuestao(deducao, linhas[0]!)).toBeNull();
    const windows = item("Windows e Explorador de Arquivos");
    const linhasWindows = parseQuestoesPorProva(windows.exemplo);
    expect(comoAcertarQuestao(windows, linhasWindows[0]!)).toBeNull();
    expect(comoAcertarQuestao(windows, linhasWindows[1]!)).toMatch(
      /^Marcar a função\/comando certo de ocultar extensões/,
    );
  });

  it("todas as linhas: como acertar é ação (conferir/marcar/eliminar) ou lacuna honesta, sem duplicar o comando", () => {
    for (const itemLeitura of LEITURA_RESUMIDA) {
      for (const linha of parseQuestoesPorProva(itemLeitura.exemplo)) {
        const como = comoAcertarQuestao(itemLeitura, linha);
        const comando = comandoDaQuestao(itemLeitura, linha);
        if (como !== null) {
          expect(como).toMatch(
            /^(Conferir|Comparar|Achar|Ler|Eliminar|Testar|Trocar|Preencher|Passar|Resumir|Voltar|Montar|Marcar|Negar|Desenhar)/,
          );
          expect(como).not.toBe(comando);
        } else {
          expect(comando).toBeNull();
        }
      }
    }
  });
});

describe("guia-top7 — filtro por ano + ordem decrescente/crescente (pedido do dono, 14/12/2026)", () => {
  const linha = (prova: string, questao: string): LinhaQuestaoPorProva => ({
    prova,
    questao,
    gabarito: null,
    artigo: "",
    cobrou: "",
  });

  it("ano da prova sai do rótulo, em todos os formatos contados", () => {
    expect(anoDaProva("2018")).toBe(2018);
    expect(anoDaProva("2024 (08/09)")).toBe(2024);
    expect(anoDaProva("Reaplicação 2024")).toBe(2024);
    expect(anoDaProva("Escrevente 2025")).toBe(2025);
    expect(anoDaProva("Oficial 2024")).toBe(2024);
    expect(anoDaProva("")).toBeNull();
  });

  it("anos derivados dos dados, mais novo primeiro, sem ano inventado (nada de 2026)", () => {
    const sintaxe = item("Sintaxe (concordância, regência e colocação)");
    const anos = anosDasLinhas(parseQuestoesPorProva(sintaxe.exemplo));
    expect(anos).toEqual([2025, 2024, 2023, 2021, 2018]);
    expect(anos).not.toContain(2026);
    // Em todas as matérias, todo ano do filtro existe de verdade nas linhas.
    for (const itemLeitura of LEITURA_RESUMIDA) {
      const linhas = parseQuestoesPorProva(itemLeitura.exemplo);
      for (const ano of anosDasLinhas(linhas)) {
        expect(linhas.some((l) => anoDaProva(l.prova) === ano)).toBe(true);
        expect(ano).toBeLessThanOrEqual(2025);
      }
    }
  });

  it("filtro por ano mostra só as questões daquele ano; Todas mostra tudo", () => {
    const sintaxe = item("Sintaxe (concordância, regência e colocação)");
    const linhas = parseQuestoesPorProva(sintaxe.exemplo);
    const so2021 = filtrarOrdenarLinhas(linhas, 2021, "decrescente");
    expect(so2021.length).toBeGreaterThan(0);
    expect(so2021.every((l) => anoDaProva(l.prova) === 2021)).toBe(true);
    expect(filtrarOrdenarLinhas(linhas, null, "decrescente")).toHaveLength(linhas.length);
    expect(filtrarOrdenarLinhas(linhas, 2026, "decrescente")).toEqual([]);
  });

  it("ordem decrescente é o padrão (mais novas primeiro) e crescente inverte", () => {
    const linhas = [
      linha("2018", "Q05"),
      linha("2024 (08/09)", "Q02"),
      linha("2021", "Q10"),
      linha("Reaplicação 2024", "Q13"),
      linha("2023", "Q03"),
    ];
    expect(
      filtrarOrdenarLinhas(linhas, null, "decrescente").map((l) => l.questao),
    ).toEqual(["Q02", "Q13", "Q03", "Q10", "Q05"]);
    expect(
      filtrarOrdenarLinhas(linhas, null, "crescente").map((l) => l.questao),
    ).toEqual(["Q05", "Q10", "Q03", "Q02", "Q13"]);
    // A lista original não é alterada.
    expect(linhas.map((l) => l.questao)).toEqual(["Q05", "Q02", "Q10", "Q13", "Q03"]);
  });

  it("ordem vale junto com o filtro, sem perder nem duplicar linha", () => {
    for (const itemLeitura of LEITURA_RESUMIDA) {
      const linhas = parseQuestoesPorProva(itemLeitura.exemplo);
      for (const ordem of ["decrescente", "crescente"] as const) {
        const exibidas = filtrarOrdenarLinhas(linhas, null, ordem);
        expect(exibidas).toHaveLength(linhas.length);
        const anos = exibidas.map((l) => anoDaProva(l.prova) ?? 0);
        const ordenados = [...anos].sort((a, b) => (ordem === "decrescente" ? b - a : a - b));
        expect(anos).toEqual(ordenados);
      }
    }
  });
});

describe("Oficial de Justiça 2024 — informações incluídas (pedido do dono, 14/12/2026)", () => {
  it("Interpretação e Noções Gerais do Oficial 2024 têm comando e como acertar, sem branco", () => {
    for (const artigo of [
      "Interpretação de Textos",
      "Noções Gerais de Compreensão e Interpretação de Texto",
    ]) {
      const it_ = item(artigo);
      const oficial = parseQuestoesPorProva(it_.exemplo).filter((l) => l.prova === "Oficial 2024");
      expect(oficial.length).toBeGreaterThan(0);
      for (const l of oficial) {
        expect(l.gabarito, `${artigo} ${l.questao} gabarito`).not.toBeNull();
        expect(l.cobrou, `${artigo} ${l.questao} cobrou`).not.toBe("");
        expect(comandoDaQuestao(it_, l), `${artigo} ${l.questao} comando`).not.toBeNull();
        expect(comoAcertarQuestao(it_, l), `${artigo} ${l.questao} como acertar`).not.toBeNull();
      }
    }
    const interp = item("Interpretação de Textos");
    const q01 = parseQuestoesPorProva(interp.exemplo).find(
      (l) => l.prova === "Oficial 2024" && l.questao === "Q01",
    );
    expect(q01?.cobrou).toBe("objetivo do texto");
    expect(comandoDaQuestao(interp, q01!)).toBe("Pediu, do texto, objetivo do texto");
  });

  it("Colocação e Regência do Oficial 2024 ganham o gabarito já contado em Sintaxe", () => {
    const coloc = parseQuestoesPorProva(item("Colocação pronominal").exemplo).filter(
      (l) => l.prova === "Oficial 2024",
    );
    expect(coloc.map((l) => [l.questao, l.gabarito])).toEqual([
      ["Q11", "A"],
      ["Q20", "B"],
    ]);
    const reg = parseQuestoesPorProva(item("Regência verbal e nominal").exemplo).filter(
      (l) => l.prova === "Oficial 2024",
    );
    expect(reg.map((l) => [l.questao, l.gabarito])).toEqual([["Q16", "D"]]);
  });
});

describe("guia-top7 — subassunto dentro do título + o que fazer (pedido do dono, 14/12/2026)", () => {
  it("Sintaxe Q04/2025: Assunto é o subassunto da questão, nunca repete o título", () => {
    const sintaxe = item("Sintaxe (concordância, regência e colocação)");
    const linhas = parseQuestoesPorProva(sintaxe.exemplo);
    const q04 = linhas.find((l) => l.prova === "2025" && l.questao === "Q04")!;
    expect(q04.gabarito).toBe("C");
    expect(subassuntoDaQuestao(sintaxe, q04)).toBe("Concordância + regência + colocação");
    expect(comandoDaQuestao(sintaxe, q04)).toBe(
      "Pediu a frase correta conferindo concordância, regência e colocação",
    );
    expect(comoAcertarQuestao(sintaxe, q04)).toBe(
      "Conferir sujeito e verbo, a preposição pedida e a posição do pronome; marcar a frase que acerta os três",
    );
    // Linha só de regência dentro de Sintaxe → Assunto "Regência".
    const regencia = linhas.find((l) => l.cobrou === "regência")!;
    expect(subassuntoDaQuestao(sintaxe, regencia)).toBe("Regência");
    expect(comoAcertarQuestao(sintaxe, regencia)).toBe(
      "Conferir a preposição que o verbo ou o nome pede e marcar a frase com a regência certa",
    );
    // Descritor genérico igual ao título não vira subassunto inventado.
    const generica = linhas.find((l) => l.cobrou === "sintaxe")!;
    expect(subassuntoDaQuestao(sintaxe, generica)).toBeNull();
  });

  it("Leis: como acertar diz o que fazer no artigo, sem repetir só o assunto", () => {
    const penal = item("Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)");
    const linhas = parseQuestoesPorProva(penal.exemplo);
    expect(subassuntoDaQuestao(penal, linhas[1]!)).toBeNull();
    expect(comoAcertarQuestao(penal, linhas[1]!)).toMatch(
      /^Conferir no art\. 299 o crime e a pena e marcar/,
    );
  });

  it("lacuna honesta: sem descritor, subassunto é null — Raciocínio Lógico vazio não inventa", () => {
    const deducao = item("Dedução e estruturas lógicas");
    const linhas = parseQuestoesPorProva(deducao.exemplo);
    expect(subassuntoDaQuestao(deducao, linhas[0]!)).toBeNull();
    expect(comoAcertarQuestao(deducao, linhas[0]!)).toBeNull();
  });

  it("todas as linhas das básicas: subassunto nunca repete o título do cartão", () => {
    for (const itemLeitura of LEITURA_RESUMIDA) {
      const titulo = assuntoCurto(itemLeitura.artigo).toLowerCase();
      for (const linha of parseQuestoesPorProva(itemLeitura.exemplo)) {
        const sub = subassuntoDaQuestao(itemLeitura, linha);
        if (sub !== null) expect(sub.toLowerCase()).not.toBe(titulo);
      }
    }
  });
});
