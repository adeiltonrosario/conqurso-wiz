import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ler = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("Modelo novo da tela, reversível (21/12/2026)", () => {
  it("padrão é o novo; voltar ao atual fica guardado no aparelho", () => {
    const lib = ler("src/lib/modelo-tela.ts");
    expect(lib).toContain('=== "atual" ? "atual" : "novo"');
    expect(lib).toContain("definirModeloTela");
  });

  it("menu superior com ☰ e engrenagem; rodapé só de ícones; inclusão na engrenagem", () => {
    const shell = ler("src/components/AppShell.tsx");
    expect(shell).toContain('aria-label="Sumário e filtros"');
    expect(shell).toContain('aria-label="Configurações e inclusão de conteúdo"');
    expect(shell).toContain('aria-label="Comandos"');
    expect(shell).toContain("Inclusão de conteúdo");
    expect(shell).toContain('to="/editais"');
    expect(shell).toContain('to="/inclusao"');
    expect(shell).toContain("Voltar ao modelo atual");
    expect(shell).toContain("EVENTO_SUMARIO_FILTROS");
  });

  it("sumário e filtros da lei abrem e fecham pelo ☰, sem duplicar comandos", () => {
    const lei = ler("src/components/LeiIntegral.tsx");
    expect(lei).toContain("EVENTO_SUMARIO_FILTROS");
    expect(lei).toContain("Sumário e filtros");
    expect(lei).toContain("sumarioAberto");
  });
  it("título de Leis menor, para ocupar menos espaço (21/12/2026)", () => {
    const shell = ler("src/components/AppShell.tsx");
    expect(shell).toContain("tituloPequeno");
    expect(shell).toContain("text-lg font-bold sm:text-xl");
    const leis = ler("src/routes/_authenticated/leis.tsx");
    expect(leis).toContain('tituloPequeno={parteAtiva === "leis"}');
    expect(leis).toContain("parteLeitura={parteAtiva}");
  });
});
