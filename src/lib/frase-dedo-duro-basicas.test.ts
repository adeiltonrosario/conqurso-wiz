import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  chaveDedoDuroAssunto,
  contagemDedoDuroBasicas,
  dedoDuroAssuntoConferido,
} from "./frase-dedo-duro-basicas";
import { itensDaMateria } from "./leis-resumidas";

const BASICAS = ["Língua Portuguesa", "Matemática", "Noções de Informática", "Raciocínio Lógico", "Atualidades"];

describe("dedo-duro nas Áreas básicas — frase + dicas do assunto", () => {
  it("30 assuntos do Top 7 contado VUNESP, cada um com frase e dicas", () => {
    const { assuntos, dicas } = contagemDedoDuroBasicas();
    expect(assuntos).toBe(30);
    expect(dicas).toBeGreaterThanOrEqual(120);
    for (const materia of BASICAS) {
      const top7 = itensDaMateria(materia).slice(0, 7);
      for (const item of top7) {
        const c = dedoDuroAssuntoConferido("VUNESP", materia, item.artigo);
        expect(c, `${materia} — ${item.artigo}`).not.toBeNull();
        expect(c!.frase).toMatch(/\d/);
        expect(c!.dicas.length).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it("exemplos aprovados na prévia: Crase e Negação", () => {
    const crase = dedoDuroAssuntoConferido("VUNESP", "Língua Portuguesa", "Crase");
    expect(crase?.frase).toContain("CRASEJUNTOU juntou 2 vogais iguais");
    expect(crase?.dicas.join(" ")).toContain("Antes de verbo: nunca");
    const neg = dedoDuroAssuntoConferido("VUNESP", "Raciocínio Lógico", "Negação e equivalência");
    expect(neg?.frase).toContain("NEGATODO negou 1 todo e virou algum não");
    expect(neg?.dicas.join(" ")).toContain("Todo → algum não");
  });

  it("outra banca e assunto fora do Top 7 são lacuna, nunca frase herdada", () => {
    expect(dedoDuroAssuntoConferido("Cebraspe", "Língua Portuguesa", "Crase")).toBeNull();
    expect(dedoDuroAssuntoConferido("FCC", "Raciocínio Lógico", "Negação e equivalência")).toBeNull();
    expect(dedoDuroAssuntoConferido("VUNESP", "Matemática", "Operações com números reais e equação do 1º grau")).toBeNull();
    expect(dedoDuroAssuntoConferido("VUNESP", "Língua Portuguesa", "Pontuação")).toBeNull();
  });

  it("chave da alteração separa banca, matéria, assunto e parte", () => {
    const f = chaveDedoDuroAssunto("VUNESP", "Língua Portuguesa", "Crase", "frase");
    const d = chaveDedoDuroAssunto("VUNESP", "Língua Portuguesa", "Crase", "dicas");
    expect(f).not.toBe(d);
    expect(f).toContain("basicas|vunesp|lingua portuguesa|crase|frase");
  });

  it("componente nomeia lacuna, tem selo/restaurar e não chama IA", () => {
    const comp = readFileSync("src/components/FraseDedoDuroAssunto.tsx", "utf8");
    expect(comp).toContain("Dicas do assunto");
    expect(comp).toContain("Frase do dedo-duro ainda não montada — tocar para escrever");
    expect(comp).toContain("Dicas do assunto ainda não montadas");
    expect(comp).toContain("(alterado pelo senhor)");
    expect(comp).toContain("Restaurar padrão");
    expect(comp).toContain("stopPropagation");
    expect(comp).not.toMatch(/ai\.functions|gerarComIa|useChat|invoke\(/);
    const leis = readFileSync("src/routes/_authenticated/leis.tsx", "utf8");
    expect(leis).toContain('parte === "basicas"');
    expect(leis).toContain("FraseDedoDuroAssunto");
    const estudo = readFileSync("src/components/EstudoComoTjSp.tsx", "utf8");
    expect(estudo).toContain("FraseDedoDuroAssunto");
  });
});
