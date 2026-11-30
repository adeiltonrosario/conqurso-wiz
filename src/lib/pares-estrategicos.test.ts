import { describe, expect, it } from "vitest";
import {
  contagemPares,
  embaralharComSemente,
  extrairNumerosArtigo,
  incisosQueDecidem,
  versaoParaQuestao,
} from "./pares-estrategicos";
import { PARES_V4 } from "./prova-estrategica-v4";

function todasAsStrings(valor: unknown, saida: string[] = []): string[] {
  if (typeof valor === "string") saida.push(valor);
  else if (Array.isArray(valor)) {
    for (const item of valor) todasAsStrings(item, saida);
  } else if (valor && typeof valor === "object") {
    for (const item of Object.values(valor)) todasAsStrings(item, saida);
  }
  return saida;
}

describe("deck v4 (Prova Estratégica)", () => {
  it("tem 38 pares, ids 1..38, em ordem", () => {
    expect(PARES_V4).toHaveLength(38);
    expect(PARES_V4.map((p) => p.id)).toEqual(
      Array.from({ length: 38 }, (_, i) => i + 1),
    );
  });

  it("tem 58 questões reais (Q1..Q58), 18 de treino e 191 blocos", () => {
    const contagem = contagemPares();
    expect(contagem).toEqual({
      pares: 38,
      questoesReais: 58,
      treino: 18,
      versoes: 191,
    });
    const reais = PARES_V4.flatMap((p) => p.questoes).filter((q) => !q.treino);
    expect(reais.map((q) => q.id).sort()).toEqual(
      Array.from({ length: 58 }, (_, i) => `Q${i + 1}`).sort(),
    );
  });

  it("cada par tem leitura, insight e 2 questões", () => {
    for (const par of PARES_V4) {
      expect(par.leitura.length, `Par ${par.id} sem leitura`).toBeGreaterThan(0);
      expect(par.insight.length, `Par ${par.id} sem insight`).toBeGreaterThan(0);
      expect(par.questoes, `Par ${par.id}`).toHaveLength(2);
    }
  });

  it("cada versão tem 5 alternativas e exatamente 1 correta", () => {
    for (const par of PARES_V4) {
      for (const questao of par.questoes) {
        for (const versao of questao.versoes) {
          expect(versao.alternativas, `${par.id} ${versao.id}`).toHaveLength(5);
          const corretas = versao.alternativas.filter((a) => a.correta);
          expect(corretas, `${par.id} ${versao.id}`).toHaveLength(1);
          expect(versao.gabarito, `${par.id} ${versao.id}`).toBe(
            corretas[0]!.letra.toUpperCase(),
          );
          // O "Por quê:" pode começar direto em "(a)" (intro vazia, ex.: Q4);
          // o que não pode faltar são os 5 segmentos por alternativa.
          expect(
            Object.keys(versao.porquePorAlternativa).sort(),
            `${par.id} ${versao.id}`,
          ).toEqual(["a", "b", "c", "d", "e"]);
          expect(
            versao.porquePorAlternativa[versao.gabarito.toLowerCase()]?.length,
            `${par.id} ${versao.id}`,
          ).toBeGreaterThan(0);
        }
      }
    }
  });

  it("o gabarito da versão original bate com o do cabeçalho", () => {
    for (const par of PARES_V4) {
      for (const questao of par.questoes) {
        if (questao.treino || !questao.gabaritoOriginal) continue;
        const original = questao.versoes.find((v) => v.tipo === "original");
        expect(original?.gabarito, `${par.id} ${questao.id}`).toBe(
          questao.gabaritoOriginal.toUpperCase(),
        );
      }
    }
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

  it("nenhuma string guardada tem **, crase ou ${ (o Marcado lê {{negrito|...}})", () => {
    for (const par of PARES_V4) {
      for (const texto of todasAsStrings(par)) {
        expect(texto, `Par ${par.id}`).not.toContain("**");
        expect(texto, `Par ${par.id}`).not.toContain("`");
        expect(texto, `Par ${par.id}`).not.toContain("${");
      }
    }
  });

  it("as marcas {{negrito|...}} estão balanceadas", () => {
    for (const par of PARES_V4) {
      for (const texto of todasAsStrings(par)) {
        const abre = (texto.match(/\{\{/g) ?? []).length;
        const fecha = (texto.match(/\}\}/g) ?? []).length;
        expect(abre, `Par ${par.id}: ${texto.slice(0, 80)}`).toBe(fecha);
      }
    }
  });
});

describe("inciso que decide (★)", () => {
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
  it("vira Questao do app com banca AOCP e gabarito da versão", () => {
    const par = PARES_V4.find((p) => p.id === 6)!;
    const questao = par.questoes[0]!;
    const versao = questao.versoes[0]!;
    const q = versaoParaQuestao(par, questao, versao, "Conhecimento Específico");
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
