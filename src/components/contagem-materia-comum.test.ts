import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Defeito 19/12/2026: Top 7 da CLT publicado listou só 3 artigos.
// Causa: a tela recebia só as questões filtradas do cargo (Técnico),
// mas matéria comum conta junta entre cargos (regra dele, 19/12/2026:
// comum junta sem recontar duplicado, específica separada por cargo).
// A contagem de artigos usa o conjunto completo da banca; treino e
// Por prova seguem só com as questões do cargo.
describe("Contagem de artigos com matéria comum junta", () => {
  it("FCC carrega o acervo TRT completo só para a contagem", () => {
    const fonte = readFileSync("src/components/ConteudoEstudoAtivo.tsx", "utf8");
    expect(fonte).toContain("carregarQuestoesContagem={async () =>");
    expect(fonte).toContain('(await import("@/lib/questoes-trt.json")).default as never');
    // Treino continua filtrado pelo cargo do estudo.
    expect(fonte).toContain("todas.filter((q) => q.cargo === cargoAcervo)");
  });

  it("Cebraspe conta Agente + Policial Penal juntos, sem recontar duplicado", () => {
    const fonte = readFileSync("src/components/ConteudoEstudoAtivo.tsx", "utf8");
    expect(fonte).toContain("questoes-cebraspe-agente.json");
    expect(fonte).toContain("questoes-cebraspe-penal.json");
    expect(fonte).toContain("vistas.has(chave)");
    expect(fonte).not.toContain("vistas.has(q.id)");
  });

  it("EstudoComoTjSp passa a contagem ao esboço de Leis e ao Top 7 da matéria", () => {
    const fonte = readFileSync("src/components/EstudoComoTjSp.tsx", "utf8");
    expect(fonte).toContain("questoesContagem={contagemConformes}");
    expect(fonte).toContain(
      "<Top7Materia materia={m} banca={banca} questoes={contagemConformes} mostrarArtigos />",
    );
    // Por prova segue só com as questões do cargo.
    expect(fonte).toContain(
      "<TabelaPorProva questoes={questoesConformes.filter((q) => parteDaMateriaEstudo(q.materia) === \"leis\")} />",
    );
  });

  it("esboço de Leis conta o Top 7 desta lei no conjunto completo", () => {
    const fonte = readFileSync("src/components/LeisEstudoEsboco.tsx", "utf8");
    expect(fonte).toContain(
      "artigosCobradosDaLei(questoesContagem ?? questoes, materia.materia, leiAtiva.titulo, banca)",
    );
  });
});
