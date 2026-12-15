import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AnotarAlertaErro } from "./AlertaErro";

describe("AnotarAlertaErro (campo depois de responder)", () => {
  it("ao errar, o formulário já vem aberto com as duas perguntas", () => {
    const html = renderToStaticMarkup(<AnotarAlertaErro chave="par-f1:1:Q1" errou />);
    expect(html).toContain(
      "Qual foi a peladinha da questão que você errou? Onde você deveria ter olhado?",
    );
    expect(html).toContain("Qual foi a peladinha?");
    expect(html).toContain("Onde você deveria ter olhado?");
    expect(html).toContain("Salvar alerta");
  });

  it("ao acertar, fica só o botão para anotar se quiser", () => {
    const html = renderToStaticMarkup(<AnotarAlertaErro chave="par-f1:1:Q1" errou={false} />);
    expect(html).toContain("Anotar a peladinha para lembrar");
    expect(html).not.toContain("Salvar alerta");
  });
});
