import { describe, expect, it } from "vitest";
import { classeBotaoMenu, NAV } from "./AppShell";
import { ROTA_DA_TELA } from "@/lib/navegacao";

describe("Botões do cabeçalho (sem barra de menu)", () => {
  it("são 6 botões com ícone e nome, na ordem Hoje, Leis, Áreas básicas, Redação, Treinar, Revisar", () => {
    expect(NAV.map((item) => item.label)).toEqual([
      "Hoje",
      "Leis",
      "Áreas básicas",
      "Redação",
      "Treinar",
      "Revisar",
    ]);
    for (const item of NAV) {
      expect(item.icon).toBeTruthy();
      expect(ROTA_DA_TELA[item.tela]).toBeTruthy();
    }
  });

  it("tela atual fica verde do coach com letra escura; demais neutros com borda", () => {
    expect(classeBotaoMenu(true)).toContain("bg-[#dcfce7]");
    expect(classeBotaoMenu(true)).toContain("text-[#14532d]");
    expect(classeBotaoMenu(true)).toContain("font-bold");
    expect(classeBotaoMenu(false)).toContain("border-border");
    expect(classeBotaoMenu(false)).not.toContain("#dcfce7");
  });
});
