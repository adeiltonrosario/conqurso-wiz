import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { macrosDoConcurso } from "@/lib/relevancia-contada";

// Ressalva 19/12/2026: "Foque primeiro" não apareceu no Hoje da FCC.
// Causa: a tela Hoje (/trilha) não é tela bloqueada, então nunca monta
// o EstudoComoTjSp onde o bloco estava — só o PlanoEstudoAtivo. O
// bloco virou componente próprio e entra no Hoje do estudo ativo.
describe("Foque primeiro no Hoje do estudo ativo (FCC)", () => {
  it("Hoje (/trilha) mostra FoquePrimeiro com banca/cargo do estudo ativo", () => {
    const fonte = readFileSync("src/routes/_authenticated/trilha.tsx", "utf8");
    expect(fonte).toContain('from "@/components/FoquePrimeiro"');
    expect(fonte).toContain(
      "<FoquePrimeiro banca={estudoAtivo.banca ?? bancaSel} cargoNome={estudoAtivo.cargo.nome} />",
    );
  });

  it("EstudoComoTjSp usa o mesmo componente, sem bloco duplicado", () => {
    const fonte = readFileSync("src/components/EstudoComoTjSp.tsx", "utf8");
    expect(fonte).toContain("<FoquePrimeiro banca={banca} cargoNome={cargoNome} />");
    expect(fonte).not.toContain("macrosDoConcurso(banca, cargoNome)");
  });

  it("componente só aparece com macros contados daquela banca/cargo", () => {
    const fonte = readFileSync("src/components/FoquePrimeiro.tsx", "utf8");
    expect(fonte).toContain("Detalhamento do edital — Foque primeiro");
    expect(fonte).toContain("if (macros.length === 0) return null;");
    // FCC nos 3 cargos do acervo tem macros; banca sem contagem, não.
    expect(macrosDoConcurso("FCC", "Técnico Judiciário — Área Administrativa").length).toBeGreaterThanOrEqual(8);
    expect(macrosDoConcurso("FCC", "Analista Judiciário — Área Judiciária").length).toBeGreaterThanOrEqual(8);
    expect(macrosDoConcurso("FCC", "Técnico Judiciário — Área de Tecnologia da Informação").length).toBeGreaterThanOrEqual(8);
    expect(macrosDoConcurso("Cebraspe", "Policial Penal do Estado")).toEqual([]);
  });
});
