import { describe, expect, it } from "vitest";
import { MODELOS_REDACAO } from "./acervo";
import { ehEsqueletoUniversal, gerarRedacaoLocal } from "./redacao-local";

function semMarcas(texto: string): string {
  return texto.replace(/\{\{(azul|vermelho|amarelo)\|([^}]*)\}\}/g, "$2");
}

describe("modelo esqueleto universal", () => {
  it("é o primeiro modelo do seletor, sem retirar os demais", () => {
    expect(MODELOS_REDACAO).toHaveLength(5);
    expect(MODELOS_REDACAO[0]).toContain("Esqueleto universal");
    expect(MODELOS_REDACAO.join(" | ")).toContain("Padrão banca");
    expect(ehEsqueletoUniversal(MODELOS_REDACAO[0]!)).toBe(true);
    expect(ehEsqueletoUniversal(MODELOS_REDACAO[1]!)).toBe(false);
  });

  it("monta introdução em 4 partes, 2 desenvolvimentos e conclusão no esqueleto", () => {
    const r = gerarRedacaoLocal("o aumento do uso de drogas entre jovens", MODELOS_REDACAO[0]!);
    const intro = semMarcas(r.introducao);
    expect(intro).toContain("manchete preocupante");
    expect(intro).toContain("essa realidade se mostra também no Brasil");
    expect(intro).toContain("Seja pela [causa 1], seja pela [causa 2]");
    expect(intro).toContain("Diante da importância do tema, cabe uma análise mais aprofundada.");
    expect(r.desenvolvimento).toHaveLength(2);
    expect(semMarcas(r.desenvolvimento[0]!)).toContain("[Causa 1] é um dos elementos centrais");
    expect(semMarcas(r.desenvolvimento[0]!)).toContain("Como consequência");
    expect(semMarcas(r.desenvolvimento[1]!)).toContain("Outro fator determinante é [causa 2]");
    expect(semMarcas(r.desenvolvimento[1]!)).toContain("o que demonstra");
    const conclusao = semMarcas(r.conclusao);
    expect(conclusao).toContain("Diante do exposto");
    expect(conclusao).toContain("Assim, somente com");
    expect(conclusao).toContain("será possível");
    // conectivos grifados como nos outros modelos
    expect(r.introducao).toContain("{{");
  });

  it("os outros modelos continuam como estavam", () => {
    const r = gerarRedacaoLocal("segurança pública", MODELOS_REDACAO[1]!);
    expect(semMarcas(r.introducao)).toContain("No cenário contemporâneo");
    expect(semMarcas(r.introducao)).not.toContain("Seja pela");
  });
});
