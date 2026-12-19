import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MateriasCargo } from "./MateriasCargo";

describe("Matérias deste cargo expansíveis", () => {
  it("matéria é botão que abre (aria-expanded), com nº de tópicos", () => {
    const html = renderToStaticMarkup(
      <MateriasCargo
        materias={[
          {
            id: "m1",
            nome: "Execução Penal",
            grupo: "Conhecimentos Específicos",
            topicos: [
              { id: "t1", numero: "1", titulo: "Progressão de regime", nivel: 1 },
              { id: "t2", numero: "1.1", titulo: "Requisitos", nivel: 2 },
            ],
          },
        ]}
      />,
    );
    expect(html).toContain("Matérias deste cargo");
    expect(html).toContain("<button");
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("Execução Penal — 2 tópicos");
  });
});
