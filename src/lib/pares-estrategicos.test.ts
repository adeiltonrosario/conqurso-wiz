import { describe, expect, it } from "vitest";
import {
  DECK_FASE1,
  DECK_FASE2,
  DECK_V4,
  blocosLeituraSemFrase,
  contagemPares,
  decksDaBanca,
  embaralharComSemente,
  extrairNumerosArtigo,
  fraseDeGravarDoPar,
  incisosQueDecidem,
  parConcluido,
  respostasCertasDoPar,
  versaoParaQuestao,
  type ParEstrategico,
} from "./pares-estrategicos";
import { PARES_V4 } from "./prova-estrategica-v4";
import { PARES_FASE1 } from "./vunesp-fase1";
import { PARES_FASE2 } from "./vunesp-fase2";

function todasAsStrings(valor: unknown, saida: string[] = []): string[] {
  if (typeof valor === "string") saida.push(valor);
  else if (Array.isArray(valor)) {
    for (const item of valor) todasAsStrings(item, saida);
  } else if (valor && typeof valor === "object") {
    for (const item of Object.values(valor)) todasAsStrings(item, saida);
  }
  return saida;
}

/** Checagens estruturais que valem para os três decks. */
function checarDeck(pares: ParEstrategico[], nome: string) {
  for (const par of pares) {
    expect(par.leitura.length, `${nome} Par ${par.id} sem leitura`).toBeGreaterThan(0);
    expect(par.insight.length, `${nome} Par ${par.id} sem insight`).toBeGreaterThan(0);
    expect(par.questoes, `${nome} Par ${par.id}`).toHaveLength(2);
    for (const questao of par.questoes) {
      for (const versao of questao.versoes) {
        expect(versao.alternativas, `${nome} ${par.id} ${versao.id}`).toHaveLength(5);
        const corretas = versao.alternativas.filter((a) => a.correta);
        expect(corretas, `${nome} ${par.id} ${versao.id}`).toHaveLength(1);
        expect(versao.gabarito, `${nome} ${par.id} ${versao.id}`).toBe(
          corretas[0]!.letra.toUpperCase(),
        );
        // O "Por quê:" pode começar direto em "(a)" (intro vazia);
        // o que não pode faltar são os 5 segmentos por alternativa.
        expect(
          Object.keys(versao.porquePorAlternativa).sort(),
          `${nome} ${par.id} ${versao.id}`,
        ).toEqual(["a", "b", "c", "d", "e"]);
        expect(
          versao.porquePorAlternativa[versao.gabarito.toLowerCase()]?.length,
          `${nome} ${par.id} ${versao.id}`,
        ).toBeGreaterThan(0);
      }
    }
    for (const texto of todasAsStrings(par)) {
      expect(texto, `${nome} Par ${par.id}`).not.toContain("**");
      expect(texto, `${nome} Par ${par.id}`).not.toContain("`");
      expect(texto, `${nome} Par ${par.id}`).not.toContain("${");
      const abre = (texto.match(/\{\{/g) ?? []).length;
      const fecha = (texto.match(/\}\}/g) ?? []).length;
      expect(abre, `${nome} Par ${par.id}: ${texto.slice(0, 80)}`).toBe(fecha);
    }
  }
  for (const par of pares) {
    for (const questao of par.questoes) {
      if (questao.treino || !questao.gabaritoOriginal) continue;
      const original = questao.versoes.find((v) => v.tipo === "original");
      expect(original?.gabarito, `${nome} ${par.id} ${questao.id}`).toBe(
        questao.gabaritoOriginal.toUpperCase(),
      );
    }
  }
}

describe("deck v4 (Prova Estratégica)", () => {
  it("tem 38 pares, ids 1..38, em ordem", () => {
    expect(PARES_V4).toHaveLength(38);
    expect(PARES_V4.map((p) => p.id)).toEqual(
      Array.from({ length: 38 }, (_, i) => i + 1),
    );
  });

  it("tem 58 questões reais (Q1..Q58), 18 de treino e 191 blocos", () => {
    const contagem = contagemPares(PARES_V4);
    expect(contagem).toEqual({
      pares: 38,
      questoesReais: 58,
      treino: 18,
      versoesReais: 173,
      versoesTreino: 18,
      versoes: 191,
    });
    const reais = PARES_V4.flatMap((p) => p.questoes).filter((q) => !q.treino);
    expect(reais.map((q) => q.id).sort()).toEqual(
      Array.from({ length: 58 }, (_, i) => `Q${i + 1}`).sort(),
    );
  });

  it("estrutura válida (leitura, insight, 2 questões, 5 alternativas, Por quê:)", () => {
    checarDeck(PARES_V4, "v4");
  });

  it("a variante vira a certa na letra do seu id", () => {
    for (const par of PARES_V4) {
      for (const questao of par.questoes) {
        for (const versao of questao.versoes) {
          if (versao.tipo !== "variante") continue;
          const letra = versao.id.split("-").at(-1)!;
          expect(versao.gabarito, `${par.id} ${versao.id}`).toBe(
            letra.toUpperCase(),
          );
        }
      }
    }
  });

  it("Q44 tem só 2 versões (as penas das outras alternativas não existem)", () => {
    const q44 = PARES_V4.flatMap((p) => p.questoes).find((q) => q.id === "Q44");
    expect(q44?.versoes.map((v) => v.id)).toEqual(["Q44", "Q44-c"]);
  });
});

describe("deck VUNESP Fase 1", () => {
  it("tem 45 pares, ids 1..45, em ordem", () => {
    expect(PARES_FASE1).toHaveLength(45);
    expect(PARES_FASE1.map((p) => p.id)).toEqual(
      Array.from({ length: 45 }, (_, i) => i + 1),
    );
  });

  it("tem 87 questões reais (Q1..Q87), 3 de treino e 206 blocos", () => {
    const contagem = contagemPares(PARES_FASE1);
    expect(contagem).toEqual({
      pares: 45,
      questoesReais: 87,
      treino: 3,
      versoesReais: 201,
      versoesTreino: 5,
      versoes: 206,
    });
    const reais = PARES_FASE1.flatMap((p) => p.questoes).filter((q) => !q.treino);
    expect(reais.map((q) => q.id).sort()).toEqual(
      Array.from({ length: 87 }, (_, i) => `Q${i + 1}`).sort(),
    );
    expect(
      PARES_FASE1.flatMap((p) => p.questoes)
        .filter((q) => q.treino)
        .map((q) => q.id)
        .sort(),
    ).toEqual(["V-Q47", "V-Q82", "V-Q83"]);
  });

  it("marcas: 36 [AMBOS] + 9 [ESCREVENTE] + 0 [OFICIAL]", () => {
    const marcas = PARES_FASE1.map((p) => p.marca);
    expect(marcas.filter((m) => m === "AMBOS")).toHaveLength(36);
    expect(marcas.filter((m) => m === "ESCREVENTE")).toHaveLength(9);
    expect(marcas.filter((m) => m === "OFICIAL")).toHaveLength(0);
    expect(marcas.filter((m) => m === undefined)).toHaveLength(0);
  });

  it("estrutura válida (leitura, insight, 2 questões, 5 alternativas, Por quê:)", () => {
    checarDeck(PARES_FASE1, "fase1");
  });

  it("Q70: a 'Variante b)' tem a alternativa D como correta (rótulo ≠ letra)", () => {
    // No arquivo: "**Variante b)** — Q70 com a alternativa D como correta".
    // O rótulo é só o nome da versão; vale o negrito.
    const par = PARES_FASE1.find((p) => p.id === 36)!;
    const q70 = par.questoes.find((q) => q.id === "Q70")!;
    expect(q70.versoes.map((v) => [v.id, v.gabarito])).toEqual([
      ["Q70", "C"],
      ["Q70-a", "A"],
      ["Q70-b", "D"],
    ]);
  });
});

describe("deck VUNESP Fase 2", () => {
  it("tem 26 pares, ids 1..26, em ordem", () => {
    expect(PARES_FASE2).toHaveLength(26);
    expect(PARES_FASE2.map((p) => p.id)).toEqual(
      Array.from({ length: 26 }, (_, i) => i + 1),
    );
  });

  it("tem 52 questões reais (Q1..Q52), 0 de treino e 152 blocos", () => {
    const contagem = contagemPares(PARES_FASE2);
    expect(contagem).toEqual({
      pares: 26,
      questoesReais: 52,
      treino: 0,
      versoesReais: 152,
      versoesTreino: 0,
      versoes: 152,
    });
    const reais = PARES_FASE2.flatMap((p) => p.questoes).filter((q) => !q.treino);
    expect(reais.map((q) => q.id).sort()).toEqual(
      Array.from({ length: 52 }, (_, i) => `Q${i + 1}`).sort(),
    );
  });

  it("marcas: todos os 26 pares [AMBOS]", () => {
    expect(PARES_FASE2.map((p) => p.marca)).toEqual(
      Array.from({ length: 26 }, () => "AMBOS"),
    );
  });

  it("estrutura válida (leitura, insight, 2 questões, 5 alternativas, Por quê:)", () => {
    checarDeck(PARES_FASE2, "fase2");
  });

  it("Q22 e Q50 têm 2 versões e Q52 tem 1 (variante ensinaria regra falsa)", () => {
    const todas = PARES_FASE2.flatMap((p) => p.questoes);
    expect(todas.find((q) => q.id === "Q22")?.versoes).toHaveLength(2);
    expect(todas.find((q) => q.id === "Q50")?.versoes).toHaveLength(2);
    expect(todas.find((q) => q.id === "Q52")?.versoes).toHaveLength(1);
  });

  it("Par 1, Q1: gabarito B mantido, com a divergência registrada", () => {
    const par = PARES_FASE2.find((p) => p.id === 1)!;
    const q1 = par.questoes.find((q) => q.id === "Q1")!;
    const original = q1.versoes.find((v) => v.tipo === "original")!;
    expect(original.gabarito).toBe("B");
    expect(original.atencao ?? "").toContain("divergência registrada");
    expect(original.atencao ?? "").toContain("B");
  });

  it("variantes numeradas trazem a correta da (correta: X)", () => {
    const par = PARES_FASE2.find((p) => p.id === 1)!;
    const q1 = par.questoes.find((q) => q.id === "Q1")!;
    expect(q1.versoes.map((v) => [v.id, v.rotulo, v.gabarito])).toEqual([
      ["Q1", "Forma A", "B"],
      ["Q1-1", "Variante 1", "E"],
      ["Q1-2", "Variante 2", "A"],
    ]);
  });
});

describe("inciso que decide (★) — decks VUNESP", () => {
  it("Fase 1, Par 17: CF, art. 5º → LXVIII, LXIX, LXX, LXXIII, LXXVII", () => {
    const par = PARES_FASE1.find((p) => p.id === 17)!;
    const decide = incisosQueDecidem(par);
    const art5 = decide.find((d) => d.artigo.includes("5º"));
    expect(art5?.incisos).toEqual(
      expect.arrayContaining(["LXVIII", "LXIX", "LXX", "LXXIII", "LXXVII"]),
    );
  });

  it("Fase 1, Par 41: Lei 10.261/1968, art. 242 → II, VII", () => {
    const par = PARES_FASE1.find((p) => p.id === 41)!;
    const decide = incisosQueDecidem(par);
    const art242 = decide.find((d) => d.artigo.includes("242"));
    expect(art242?.incisos).toEqual(expect.arrayContaining(["II", "VII"]));
  });

  it("Fase 2, Par 1: leitura de método não tem inciso — nada inventado", () => {
    const par = PARES_FASE2.find((p) => p.id === 1)!;
    expect(incisosQueDecidem(par)).toEqual([]);
  });

  it("Fase 1, Par 1: regra de Português não tem inciso — nada inventado", () => {
    const par = PARES_FASE1.find((p) => p.id === 1)!;
    expect(incisosQueDecidem(par)).toEqual([]);
  });
});

describe("decksDaBanca", () => {
  it("AOCP/PC-BA fora da tela dos estudos atuais, dado guardado (25/12/2026)", () => {
    expect(decksDaBanca("AOCP")).toEqual([]);
    expect(decksDaBanca("aocp")).toEqual([]);
    // O deck v4 não foi apagado: os 38 pares continuam no dado.
    expect(PARES_V4).toHaveLength(38);
  });

  it("VUNESP → Fase 1 + Fase 2", () => {
    expect(decksDaBanca("VUNESP").map((d) => d.id)).toEqual(["fase1", "fase2"]);
  });

  it("Cebraspe/FCC → nenhum deck (lacuna nomeada, sem variante inventada)", () => {
    expect(decksDaBanca("Cebraspe")).toEqual([]);
    expect(decksDaBanca("FCC")).toEqual([]);
    expect(decksDaBanca("")).toEqual([]);
  });
});

describe("inciso que decide (★) — deck v4", () => {
  it("Par 6: Lei 11.370/2009, art. 3º → VIII (indivisibilidade)", () => {
    const par = PARES_V4.find((p) => p.id === 6)!;
    const decide = incisosQueDecidem(par);
    const art3 = decide.find((d) => d.artigo.startsWith("art. 3º"));
    expect(art3?.incisos).toContain("VIII");
  });

  it("Par 23: art. 8º → I–IV e art. 19 → V", () => {
    const par = PARES_V4.find((p) => p.id === 23)!;
    const decide = incisosQueDecidem(par);
    const art8 = decide.find((d) => d.artigo.startsWith("art. 8º"));
    expect(art8?.incisos).toEqual(expect.arrayContaining(["I", "II", "III", "IV"]));
    const art19 = decide.find((d) => d.artigo.startsWith("art. 19"));
    expect(art19?.incisos).toContain("V");
  });

  it("Par 12: CF, art. 226 → § 2º (parágrafo, promoção por negação)", () => {
    const par = PARES_V4.find((p) => p.id === 12)!;
    const decide = incisosQueDecidem(par);
    const art226 = decide.find((d) => d.artigo.includes("226"));
    expect(art226?.incisos).toContain("§ 2º");
  });

  it("Par 1: Lei 13.303/2016 não tem incisos cobrados — nada inventado", () => {
    const par = PARES_V4.find((p) => p.id === 1)!;
    expect(incisosQueDecidem(par)).toEqual([]);
  });
});

describe("extrairNumerosArtigo", () => {
  it.each([
    ["art. 3º", [3]],
    ["arts. 312 a 317", [312, 313, 314, 315, 316, 317]],
    ["art. 24 (caput, §2º e §3º)", [24]],
    ["art. 121-A (feminicídio)", [121]],
    ["Art. 1º, §2º a §6º", [1]],
    ["art. 90, I, a", [90]],
    ["", []],
  ])("%s → %s", (artigo, esperado) => {
    expect(extrairNumerosArtigo(artigo)).toEqual(esperado);
  });
});

describe("versaoParaQuestao", () => {
  it("v4 vira Questao do app com banca AOCP e gabarito da versão", () => {
    const par = PARES_V4.find((p) => p.id === 6)!;
    const questao = par.questoes[0]!;
    const versao = questao.versoes[0]!;
    const q = versaoParaQuestao(DECK_V4, par, questao, versao, "Conhecimento Específico");
    expect(q.id).toBe(`par-v4:6:${versao.id}`);
    expect(q.banca).toBe("AOCP");
    expect(q.materia).toBe(par.materia);
    expect(q.alternativas).toHaveLength(5);
    expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
    expect(q.alternativas.find((a) => a.correta)?.letra.toUpperCase()).toBe(
      versao.gabarito,
    );
    expect(q.explicacao).toBe(versao.porque);
  });

  it("Fase 1 vira Questao do app com banca VUNESP e id par-f1", () => {
    const par = PARES_FASE1.find((p) => p.id === 17)!;
    const questao = par.questoes[0]!;
    const versao = questao.versoes[0]!;
    const q = versaoParaQuestao(DECK_FASE1, par, questao, versao, "Conhecimento Específico");
    expect(q.id).toBe(`par-f1:17:${versao.id}`);
    expect(q.banca).toBe("VUNESP");
    expect(q.origem).toBe("Prova Estratégica VUNESP Fase 1 · TJ SP");
    expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
  });
});

describe("embaralharComSemente", () => {
  it("é determinístico e uma permutação", () => {
    const base = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(embaralharComSemente(base, 7)).toEqual(embaralharComSemente(base, 7));
    expect([...embaralharComSemente(base, 7)].sort((a, b) => a - b)).toEqual(base);
    expect(embaralharComSemente(base, 7)).not.toEqual(
      embaralharComSemente(base, 8),
    );
  });
});

describe("Para ler e gravar", () => {
  function alts(correta: string) {
    return (["a", "b", "c", "d", "e"] as const).map((letra) => ({
      letra,
      texto: `Texto ${letra}`,
      correta: letra === correta,
      ...(letra === correta ? { glosa: `Sentido ${letra}` } : {}),
    }));
  }

  function parSintetico(): ParEstrategico {
    return {
      id: 99,
      titulo: "Sintético",
      bloco: "Bloco 1",
      materia: "Língua Portuguesa",
      leitura: [
        {
          lei: "Lei 1/2000",
          artigo: "art. 1º",
          titulo: "",
          texto: "Texto do artigo.",
        },
        { lei: "Frase", artigo: "", titulo: "", texto: "Frase de gravar sintética." },
      ],
      insight: "Insight sintético.",
      questoes: [
        {
          id: "Q1",
          forma: "A",
          treino: false,
          fonte: "Fonte",
          gabaritoOriginal: "A",
          versoes: [
            {
              id: "Q1",
              rotulo: "Forma A",
              tipo: "original",
              enunciado: "Enunciado 1",
              alternativas: alts("a"),
              gabarito: "A",
              porque: "",
              porquePorAlternativa: { a: "", b: "", c: "", d: "", e: "" },
            },
            {
              id: "Q1-a",
              rotulo: "Variante a)",
              tipo: "variante",
              enunciado: "Enunciado 1a",
              alternativas: alts("a"),
              gabarito: "A",
              porque: "",
              porquePorAlternativa: { a: "", b: "", c: "", d: "", e: "" },
            },
          ],
        },
        {
          id: "Q2",
          forma: "A",
          treino: false,
          fonte: "Fonte",
          gabaritoOriginal: "B",
          versoes: [
            {
              id: "Q2",
              rotulo: "Forma A",
              tipo: "original",
              enunciado: "Enunciado 2",
              alternativas: alts("b"),
              gabarito: "B",
              porque: "",
              porquePorAlternativa: { a: "", b: "", c: "", d: "", e: "" },
            },
          ],
        },
      ],
    };
  }

  it("v4 Par 6: as respostas certas são Q10 (a) e V-Q10 (c), com a glosa", () => {
    const par = PARES_V4.find((p) => p.id === 6)!;
    expect(respostasCertasDoPar(par)).toEqual([
      {
        questaoId: "Q10",
        letra: "a",
        texto: "Divisibilidade institucional e da investigação",
        glosa:
          "divisibilidade é o que pode ser dividido; o princípio da lei é o contrário, a indivisibilidade (art. 3º, VIII): a instituição e a investigação funcionam como um todo só.",
      },
      {
        questaoId: "V-Q10",
        letra: "c",
        texto: "Interdisciplinaridade da investigação",
        glosa:
          "interdisciplinaridade da investigação: princípio institucional (art. 3º, IX); \"divisibilidade\" é a troca da banca (o princípio é a indivisibilidade); centralização, autonomia funcional e sigilo funcional não constam do art. 3º.",
      },
    ]);
  });

  it("Fase 1 Par 1: Q1 (b) e Q2 (d); Fase 2 Par 1: Q1 (b) e Q2 (a)", () => {
    const f1 = PARES_FASE1.find((p) => p.id === 1)!;
    expect(respostasCertasDoPar(f1).map((r) => [r.questaoId, r.letra])).toEqual([
      ["Q1", "b"],
      ["Q2", "d"],
    ]);
    expect(respostasCertasDoPar(f1)[0]!.texto).toMatch(/^contrária a elas/);
    const f2 = PARES_FASE2.find((p) => p.id === 1)!;
    expect(respostasCertasDoPar(f2).map((r) => [r.questaoId, r.letra])).toEqual([
      ["Q1", "b"],
      ["Q2", "a"],
    ]);
    expect(respostasCertasDoPar(f2)[0]!.texto).toMatch(/^Temp \(expandida\)/);
  });

  it("toda resposta certa dos 3 decks tem letra, texto e glosa", () => {
    for (const pares of [PARES_V4, PARES_FASE1, PARES_FASE2]) {
      for (const par of pares) {
        for (const certa of respostasCertasDoPar(par)) {
          expect(certa.letra).toMatch(/^[a-e]$/);
          expect(certa.texto.length).toBeGreaterThan(0);
          expect(certa.glosa?.length ?? 0).toBeGreaterThan(0);
        }
      }
    }
  });

  it("todo par dos 3 decks tem frase de gravar (escrita nos documentos-fonte)", () => {
    for (const pares of [PARES_V4, PARES_FASE1, PARES_FASE2]) {
      for (const par of pares) {
        const frase = fraseDeGravarDoPar(par);
        expect(frase).toBeDefined();
        expect(frase!.length).toBeGreaterThan(0);
        expect(frase).toMatch(/\.$/);
        expect(blocosLeituraSemFrase(par)).toHaveLength(par.leitura.length - 1);
      }
    }
  });

  it("frase de gravar: extrai do bloco 'Frase' (lei ou título)", () => {
    const par = parSintetico();
    expect(fraseDeGravarDoPar(par)).toBe("Frase de gravar sintética.");
    expect(blocosLeituraSemFrase(par)).toHaveLength(1);
    expect(blocosLeituraSemFrase(par)[0]!.lei).toBe("Lei 1/2000");

    const porTitulo: ParEstrategico = {
      ...par,
      leitura: [
        { lei: "Método", artigo: "", titulo: "Frase", texto: "Frase pelo título." },
      ],
    };
    expect(fraseDeGravarDoPar(porTitulo)).toBe("Frase pelo título.");
    expect(blocosLeituraSemFrase(porTitulo)).toHaveLength(0);

    const semFrase: ParEstrategico = { ...par, leitura: [par.leitura[0]!] };
    expect(fraseDeGravarDoPar(semFrase)).toBeUndefined();
  });

  it("parConcluido: só quando todas as versões têm resposta", () => {
    const par = parSintetico();
    expect(parConcluido(par, {}, "par-teste")).toBe(false);
    expect(parConcluido(par, { "par-teste:99:Q1": "a" }, "par-teste")).toBe(false);
    expect(
      parConcluido(
        par,
        {
          "par-teste:99:Q1": "a",
          "par-teste:99:Q1-a": "a",
          "par-teste:99:Q2": "b",
        },
        "par-teste",
      ),
    ).toBe(true);
    expect(
      parConcluido(
        par,
        {
          "par-outro:99:Q1": "a",
          "par-outro:99:Q1-a": "a",
          "par-outro:99:Q2": "b",
        },
        "par-teste",
      ),
    ).toBe(false);
  });
});
