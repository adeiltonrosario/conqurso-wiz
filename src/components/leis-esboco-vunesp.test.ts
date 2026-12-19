import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const esboco = readFileSync(new URL("./LeisEstudoEsboco.tsx", import.meta.url), "utf8");
const estudo = readFileSync(new URL("./EstudoComoTjSp.tsx", import.meta.url), "utf8");

describe("Leis das outras bancas no esboço da VUNESP (print 19/12/2026)", () => {
  it("tem matérias, leis no edital, Banca, capítulo com chips e Ler capítulo resumido", () => {
    for (const trecho of [
      "Matérias com leis no edital",
      "Banca",
      "Capítulo / tópico do edital",
      "Ler capítulo resumido",
      "Detalhamento do edital",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });

  it("tem Texto integral (Vade Mecum) com assuntos, seletor, abrir novamente e filtros", () => {
    for (const trecho of [
      "Texto integral (Vade Mecum)",
      "Assuntos da matéria (★)",
      "Abrir a lei novamente",
      "Todos os artigos",
      "★★★ Mais importantes",
      "★ Com estrelas",
      "Com minhas explicações",
      "desta matéria",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });

  it("conteúdo é da banca: Top 7 e artigos cobrados contados, sem área nova de lista", () => {
    expect(estudo).toContain("LeisEstudoEsboco");
    expect(estudo).not.toContain("LeisParaLer");
    expect(estudo).not.toContain("<details");
    expect(esboco).toContain("artigosCobradosDaMateria");
    expect(esboco).toContain("cobrado na {banca}");
    for (const trecho of ["Sumário — Top 7", "Minha importância", "Ocultar", "Favoritar", "Minha explicação", "Eye", "Heart"]) {
      expect(esboco).toContain(trecho);
    }
  });
});
