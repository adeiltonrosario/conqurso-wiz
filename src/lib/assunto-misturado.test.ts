import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

import { assuntoCorrigido, corrigirAssuntoMisturado } from "./assunto-canonico";

/** Questão real do print do dono (23/12/2026), resumida sem mudar os temas. */
const LAVAGEM = {
  materia: "DIREITO PENAL",
  assunto: "Código Penal — artigos 293 a 305",
  titulo: "DIREITO PENAL · Código Penal — artigos 293 a 305 · VUNESP · 2024",
  banca: "VUNESP",
  ano: 2024,
  enunciado:
    "Caio foi condenado pelo crime de lavagem de dinheiro, por ter ocultado e dissimulado a natureza de dinheiro proveniente de crimes de roubo qualificado. Houve a causa de aumento da Lei de Lavagem de Dinheiro, por organização criminosa e forma reiterada, e a continuidade delitiva pela multiplicidade de atos de lavagem. O Tribunal afastou a causa de aumento por organização criminosa, pois os fatos foram antes da Lei nº 12.850/2013, mantendo a reiteração e a continuidade delitiva na lavagem de dinheiro.",
};

describe("assunto misturado (23/12/2026)", () => {
  it("lavagem de dinheiro sai debaixo dos artigos 293 a 305", () => {
    const q = corrigirAssuntoMisturado(LAVAGEM);
    expect(q.assunto).toBe("Lavagem de dinheiro (Lei nº 9.613/1998)");
    expect(q.titulo).toBe(
      "DIREITO PENAL · Lavagem de dinheiro (Lei nº 9.613/1998) · VUNESP · 2024",
    );
  });

  it("questão certa da faixa não muda", () => {
    const q = {
      ...LAVAGEM,
      enunciado:
        "Nos termos do art. 299 do Código Penal, inserir declaração falsa em documento público configura falsidade ideológica.",
    };
    expect(corrigirAssuntoMisturado(q)).toBe(q);
  });

  it("faixa com artigo citado só fora dela: assunto errado sai, sem inventar", () => {
    const q = {
      ...LAVAGEM,
      enunciado: "O art. 312 do Código Penal pune o peculato do funcionário público.",
    };
    const corrigida = corrigirAssuntoMisturado(q);
    expect(corrigida.assunto).toBeUndefined();
    expect(corrigida.titulo).toBe("DIREITO PENAL · VUNESP · 2024");
  });

  it("assunto temático citando lei especial como exemplo fica", () => {
    expect(
      assuntoCorrigido({
        materia: "Direito Constitucional",
        assunto: "Direitos e garantias fundamentais (art. 5º)",
        enunciado: "A Lei Maria da Penha protege a mulher em situação de violência doméstica.",
      }),
    ).toBe("Direitos e garantias fundamentais (art. 5º)");
  });

  it("importação não carimba o tópico escolhido em todas as questões", () => {
    const questApi = readFileSync("src/components/QuestoesQuestApi.tsx", "utf8");
    expect(questApi).toContain("const ass = q.assuntoApi?.trim() || undefined;");
    expect(questApi).not.toContain("topico ||");
    const porLink = readFileSync("src/components/QuestoesPorLink.tsx", "utf8");
    expect(porLink).not.toContain("const assunto = topico || q.assunto;");
  });

  it("correção ligada nas telas do banco (todo o aplicativo)", () => {
    for (const arquivo of [
      "src/lib/prova-local.ts",
      "src/routes/_authenticated/questoes.tsx",
      "src/routes/_authenticated/direto-ao-ponto.tsx",
      "src/routes/_authenticated/analise-padroes.tsx",
    ]) {
      expect(readFileSync(arquivo, "utf8"), arquivo).toContain(
        ".map(corrigirAssuntoMisturado)",
      );
    }
  });
});
