import { describe, expect, it } from "vitest";
import {
  ABAS_TREINAR_ESTUDO,
  PARTES_ESTUDO,
  nivelEstrelaAssunto,
  parteDaMateriaEstudo,
} from "./estrutura-estudo";
import { ehEstudoTrt01 } from "./analise-trt";

describe("estrutura igual ao TJ SP", () => {
  it("6 botões com os mesmos nomes do menu", () => {
    expect(PARTES_ESTUDO.map((p) => p.label)).toEqual([
      "Hoje",
      "Leis",
      "Áreas básicas",
      "Redação",
      "Treinar",
      "Revisar",
    ]);
    expect(ABAS_TREINAR_ESTUDO).toEqual(["Questões", "Prova", "Padrões", "Direto ao ponto"]);
  });
  it("Leis e Áreas básicas separadas", () => {
    expect(parteDaMateriaEstudo("Direito Penal")).toBe("leis");
    expect(parteDaMateriaEstudo("Execução Penal")).toBe("leis");
    expect(parteDaMateriaEstudo("Língua Portuguesa")).toBe("basicas");
    expect(parteDaMateriaEstudo("Contabilidade Geral")).toBe("basicas");
    // Ética é código/decreto: Leis, não Áreas básicas (correção 19/12/2026).
    expect(parteDaMateriaEstudo("Ética no Serviço Público")).toBe("leis");
    expect(parteDaMateriaEstudo("Código de Ética dos Servidores do TRT 15ª Região")).toBe("leis");
    expect(parteDaMateriaEstudo("Regimento Interno do TRT 15ª Região")).toBe("leis");
    expect(parteDaMateriaEstudo("Direitos Humanos")).toBe("leis");
    expect(parteDaMateriaEstudo("Legislação Especial")).toBe("leis");
    expect(parteDaMateriaEstudo("Noções de Google Workspace")).toBe("basicas");
    expect(parteDaMateriaEstudo("Gestão de Pessoas")).toBe("basicas");
    // Específicos de TI não são lei (cargo 09 FCC).
    expect(parteDaMateriaEstudo("Conhecimentos Específicos")).toBe("basicas");
    expect(
      parteDaMateriaEstudo("Conhecimentos Específicos — Tecnologia da Informação"),
    ).toBe("basicas");
  });
  it("estrelas Top 7 pela posição", () => {
    expect([0, 1, 2, 3, 4, 6].map((i) => nivelEstrelaAssunto(i, 9))).toEqual([5, 5, 4, 4, 3, 3]);
  });
  it("cargo 01 Analista reconhecido", () => {
    expect(
      ehEstudoTrt01({ banca: "FCC", cargo: { nome: "Analista Judiciário – Área Judiciária" } }),
    ).toBe(true);
  });
});
