import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AssuntosTop7Expansor, assuntosTop7DaMateria } from "./PainelIncidencia";

describe("AssuntosTop7Expansor (seção Mesma banca, outros cargos)", () => {
  it("matéria conhecida mostra o expansor fechado com assuntos e estrelas", () => {
    const html = renderToStaticMarkup(<AssuntosTop7Expansor materia="Língua Portuguesa" />);
    expect(html).toContain("Assuntos cobrados (Top 7)");
    // Fechado por padrão: <details> sem atributo open.
    expect(html).toContain("<details");
    expect(html).not.toContain("<details open");
    // Assuntos específicos com relevância em estrelas e contagem.
    expect(html).toContain("5★");
    expect(html).toContain("Interpretação de Textos");
    expect(html).toContain("69 questões em 10 provas");
  });

  it("ordena por questões contadas (desc), no máximo 7, estrelas pela posição", () => {
    const assuntos = assuntosTop7DaMateria("Direito Penal");
    expect(assuntos.length).toBeLessThanOrEqual(7);
    const questoes = assuntos.map((a) => a.item.questoes ?? 0);
    expect(questoes).toEqual([...questoes].sort((a, b) => b - a));
    expect(assuntos.map((a) => a.nivel)).toEqual([5, 5, 4, 4, 3, 3, 3]);
    // Artigo/faixa de artigos cobrados vem do campo `artigo`.
    expect(assuntos[0]!.item.artigo).toContain("arts. 293 a 305");
  });

  it("casa nomes de matéria da seção com LEITURA_RESUMIDA", () => {
    for (const materia of [
      "Língua Portuguesa",
      "Noções de Informática",
      "Legislação Interna",
      "Raciocínio Lógico",
      "Direito Constitucional",
    ]) {
      expect(assuntosTop7DaMateria(materia).length, materia).toBeGreaterThan(0);
    }
  });

  it("matéria sem itens contados não mostra expansor", () => {
    expect(assuntosTop7DaMateria("Psicologia")).toEqual([]);
    const html = renderToStaticMarkup(<AssuntosTop7Expansor materia="Psicologia" />);
    expect(html).toBe("");
  });
});
