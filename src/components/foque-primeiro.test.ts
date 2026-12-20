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

  it("VUNESP usa a mesma caixa, sem bloco duplicado no EditalRelevancia", () => {
    const fonte = readFileSync("src/components/EditalRelevancia.tsx", "utf8");
    expect(fonte).toContain("<MacrosFoquePrimeiro macros={macros} />");
    expect(fonte).not.toContain("Foque primeiro — macros contados das provas");
  });

  it("componente só aparece com macros contados daquela banca/cargo", () => {
    const fonte = readFileSync("src/components/FoquePrimeiro.tsx", "utf8");
    // Mesmo esboço da VUNESP (20/12/2026): Detalhamento do edital +
    // caixa "Foque primeiro — macros contados das provas" com
    // "Ir para questões" em cada macro, sem itens repetidos.
    expect(fonte).toContain("Detalhamento do edital");
    expect(fonte).toContain("Foque primeiro — macros contados das provas");
    expect(fonte).toContain("Ir para questões");
    expect(fonte).not.toContain("macro.itens");
    expect(fonte).toContain("if (macros.length === 0) return null;");
    // FCC nos 3 cargos do acervo tem macros; banca sem contagem, não.
    expect(macrosDoConcurso("FCC", "Técnico Judiciário — Área Administrativa").length).toBeGreaterThanOrEqual(8);
    expect(macrosDoConcurso("FCC", "Analista Judiciário — Área Judiciária").length).toBeGreaterThanOrEqual(8);
    expect(macrosDoConcurso("FCC", "Técnico Judiciário — Área de Tecnologia da Informação").length).toBeGreaterThanOrEqual(8);
    // Cebraspe também tem macros contados, no mesmo esboço.
    expect(macrosDoConcurso("Cebraspe", "Policial Penal do Estado").length).toBeGreaterThanOrEqual(8);
    expect(macrosDoConcurso("Cebraspe", "Agente de Polícia").length).toBeGreaterThanOrEqual(8);
    expect(macrosDoConcurso("Instituto AOCP", "Investigador")).toEqual([]);
  });
});
