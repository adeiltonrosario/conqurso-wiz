import { describe, expect, it } from "vitest";
import type { EditalEstado } from "./edital";
import { leisDoDiaDoEstudo } from "./tempo-lei-edital";
import { diaVazio } from "./tempo-estudo";
import type { EstudoEdital } from "./plano-edital";

const estudo = (banca: string, materias: string[]) =>
  ({
    id: "estudo-cargo",
    banca,
    cargo: { id: "Cargo", codigo: "", nome: "Cargo", discursiva: null, turno: null },
    materias: materias.map((nome, i) => ({
      id: String(i),
      nome,
      grupo: "Conhecimentos Específicos",
      topicos: [],
    })),
  }) as unknown as EstudoEdital;

const edital = (banca: string, materias: string[]): EditalEstado =>
  ({
    bancaAtiva: banca,
    cargoAtivo: "Cargo",
    materias: materias.map((nome, i) => ({
      id: String(i),
      nome,
      grupo: "Conhecimento Específico",
      topicos: [],
      banca,
      cargo: "Cargo",
    })),
  }) as unknown as EditalEstado;

describe("tempo por lei só do estudo ativo", () => {
  it("FCC Técnico: lei fora do edital não aparece herdada", () => {
    const dia = diaVazio("2027-01-02");
    dia.porLei = {
      "LEI Nº 13.105, DE 16 DE MARÇO DE 2015": 600,
      "Código Penal": 300,
      "Lei nº 8.112/1990": 120,
      "Constituição Federal": 60,
    };
    const leis = leisDoDiaDoEstudo(
      dia,
      edital("FCC", ["Direito Constitucional", "Direito Administrativo"]),
      [estudo("FCC", ["Direito Constitucional", "Direito Administrativo"])],
    );
    const nomes = leis.map((l) => l.lei).join(" | ");
    expect(nomes).not.toContain("13.105");
    expect(nomes).not.toContain("Código Penal");
    expect(leis.length).toBe(2);
  });

  it("mesma lei com nome/caixa diferente soma numa linha só", () => {
    const dia = diaVazio("2027-01-02");
    dia.porLei = { "Código Penal": 100, "CÓDIGO PENAL — Decreto-Lei nº 2.848/1940": 50 };
    const leis = leisDoDiaDoEstudo(dia, edital("Cebraspe", ["Direito Penal"]), [
      estudo("Cebraspe", ["Direito Penal"]),
    ]);
    expect(leis).toHaveLength(1);
    expect(leis[0]!.segundos).toBe(150);
  });

  it("banca sem estudo salvo não herda lei de outra banca", () => {
    const dia = diaVazio("2027-01-02");
    dia.porLei = { "Código Penal": 100 };
    expect(leisDoDiaDoEstudo(dia, edital("FCC", []), [])).toEqual([]);
  });
});
