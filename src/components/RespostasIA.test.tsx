import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CartaoRespostaIA, RespostasIA } from "./RespostasIA";
import { criarRespostaIA } from "@/lib/respostas-ia";

describe("RespostasIA (seção na tela Padrões)", () => {
  it("mostra a seção com o botão de guardar e o estado vazio", () => {
    const html = renderToStaticMarkup(<RespostasIA />);
    expect(html).toContain("Respostas da IA para estudar");
    expect(html).toContain("Guardar resposta da IA");
    expect(html).toContain("Nenhuma resposta guardada ainda");
  });

  it("cartão da resposta abre o texto completo na mesma tela (expansor fechado)", () => {
    const resposta = criarRespostaIA(
      {
        titulo: "Aula de crase",
        materia: "Língua Portuguesa",
        texto: "Se o verbo pede 'a', o 'aquele' vira 'àquele'.",
      },
      new Date(2026, 11, 13).getTime(),
      "id-teste",
    );
    const html = renderToStaticMarkup(<CartaoRespostaIA resposta={resposta} />);
    // Fechado por padrão: <details> sem atributo open; tocar abre para ler.
    expect(html).toContain("<details");
    expect(html).not.toContain("<details open");
    expect(html).toContain("Aula de crase");
    expect(html).toContain("13/12/2026");
    expect(html).toContain("Toque para ler");
    // Texto completo presente para leitura ao abrir, com botão de apagar.
    expect(html).toContain("àquele");
    expect(html).toContain("Apagar resposta");
  });
});
