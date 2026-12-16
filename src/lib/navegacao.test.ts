import { describe, expect, it } from "vitest";
import { ABAS_REVISAR, ABAS_TREINAR, PARTE_DA_TELA, ROTA_DA_TELA, telaDaRota } from "./navegacao";
import { parteDaMateria } from "./leis-resumidas";

describe("telaDaRota", () => {
  it("Hoje é / e /trilha", () => {
    expect(telaDaRota("/")).toBe("hoje");
    expect(telaDaRota("/trilha")).toBe("hoje");
  });

  it("Leis, Áreas básicas e Redação são as três partes de /leis", () => {
    expect(telaDaRota("/leis")).toBe("leis");
    expect(telaDaRota("/leis", "leis")).toBe("leis");
    expect(telaDaRota("/leis", "basicas")).toBe("basicas");
    expect(telaDaRota("/leis", "redacao")).toBe("redacao");
    expect(telaDaRota("/leis?parte=basicas")).toBe("basicas");
    expect(telaDaRota("/leis?parte=redacao")).toBe("redacao");
    // Parte desconhecida cai em Leis, nunca em botão errado.
    expect(telaDaRota("/leis", "outra")).toBe("leis");
  });

  it("link do fluxo só com ?materia= abre a parte certa (semana de Português, de lei e de redação)", () => {
    expect(telaDaRota("/leis", parteDaMateria("Língua Portuguesa"))).toBe("basicas");
    expect(telaDaRota("/leis", parteDaMateria("Direito Penal"))).toBe("leis");
    expect(telaDaRota("/leis", parteDaMateria("Redação"))).toBe("redacao");
  });

  it("tela de treino de redação marca o botão Redação", () => {
    expect(telaDaRota("/redacao")).toBe("redacao");
  });

  it("Treinar junta Questões, Prova e Padrões", () => {
    expect(telaDaRota("/questoes")).toBe("treinar");
    expect(telaDaRota("/prova-interativa")).toBe("treinar");
    expect(telaDaRota("/analise-padroes")).toBe("treinar");
  });

  it("Revisar junta Revisão, Cards e Explicação prompt", () => {
    expect(telaDaRota("/revisao")).toBe("revisar");
    expect(telaDaRota("/flashcards")).toBe("revisar");
    expect(telaDaRota("/explicacao-prompt")).toBe("revisar");
  });

  it("Incluir e Auth não pertencem a nenhum botão do menu", () => {
    expect(telaDaRota("/inclusao")).toBeNull();
    expect(telaDaRota("/auth")).toBeNull();
  });

  it("rota desconhecida não pertence a nenhuma tela", () => {
    expect(telaDaRota("/nao-existe")).toBeNull();
  });
});

describe("abas dos grupos", () => {
  it("Treinar tem Questões, Prova e Padrões, e o menu leva para /questoes", () => {
    expect(ABAS_TREINAR.map((a) => a.to)).toEqual(["/questoes", "/prova-interativa", "/analise-padroes", "/direto-ao-ponto"]);
    expect(ROTA_DA_TELA.treinar).toBe("/questoes");
  });

  it("Revisar tem Revisão, Cards e Explicação prompt, e o menu leva para /revisao", () => {
    expect(ABAS_REVISAR.map((a) => a.to)).toEqual(["/revisao", "/flashcards", "/explicacao-prompt"]);
    expect(ROTA_DA_TELA.revisar).toBe("/revisao");
  });

  it("Hoje leva para /trilha", () => {
    expect(ROTA_DA_TELA.hoje).toBe("/trilha");
  });

  it("Leis, Áreas básicas e Redação levam para /leis, cada um com a sua parte", () => {
    expect(ROTA_DA_TELA.leis).toBe("/leis");
    expect(ROTA_DA_TELA.basicas).toBe("/leis");
    expect(ROTA_DA_TELA.redacao).toBe("/leis");
    expect(PARTE_DA_TELA).toEqual({ leis: "leis", basicas: "basicas", redacao: "redacao" });
  });
});
