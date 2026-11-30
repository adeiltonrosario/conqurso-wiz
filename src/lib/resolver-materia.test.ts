import { describe, expect, it } from "vitest";
import { resolverMateria } from "./resolver-materia";
import type { EditalEstado, MateriaEdital } from "./edital";

const materia = (nome: string, grupo: "Conhecimento Geral" | "Conhecimento Específico"): MateriaEdital => ({
  id: nome,
  nome,
  grupo,
  topicos: [],
  banca: "VUNESP",
  cargo: "Escrevente",
});

const editalCom = (...materias: MateriaEdital[]): EditalEstado => ({
  texto: "",
  materias,
  cargos: ["Escrevente"],
  bancas: ["VUNESP"],
  bancaAtiva: "VUNESP",
  cargoAtivo: "Escrevente",
});

describe("resolverMateria", () => {
  it("nome exato → a matéria do edital", () => {
    const edital = editalCom(
      materia("Direito Administrativo", "Conhecimento Específico"),
      materia("Direito Penal", "Conhecimento Específico"),
    );
    expect(resolverMateria(edital, "Direito Administrativo")).toBe("Direito Administrativo");
  });

  it("ignora maiúsculas/minúsculas e espaços", () => {
    const edital = editalCom(materia("Direito Administrativo", "Conhecimento Específico"));
    expect(resolverMateria(edital, "  direito administrativo ")).toBe("Direito Administrativo");
  });

  it("nome do link contém o nome do edital: Noções de Informática → Informática", () => {
    const edital = editalCom(
      materia("Língua Portuguesa", "Conhecimento Geral"),
      materia("Informática", "Conhecimento Geral"),
    );
    expect(resolverMateria(edital, "Noções de Informática")).toBe("Informática");
  });

  it("nome do edital contém o nome do link: Administrativo → Direito Administrativo", () => {
    const edital = editalCom(materia("Direito Administrativo", "Conhecimento Específico"));
    expect(resolverMateria(edital, "Administrativo")).toBe("Direito Administrativo");
  });

  it("não confunde Direito Penal com Direito Processual Penal", () => {
    const edital = editalCom(materia("Direito Processual Penal", "Conhecimento Específico"));
    expect(resolverMateria(edital, "Direito Penal")).toBeUndefined();
  });

  it("exato vence o contido quando os dois existem", () => {
    const edital = editalCom(
      materia("Direito Penal", "Conhecimento Específico"),
      materia("Direito Processual Penal", "Conhecimento Específico"),
    );
    expect(resolverMateria(edital, "Direito Penal")).toBe("Direito Penal");
    expect(resolverMateria(edital, "Direito Processual Penal")).toBe("Direito Processual Penal");
  });

  it("nada casa → undefined (não inventa matéria)", () => {
    const edital = editalCom(materia("Língua Portuguesa", "Conhecimento Geral"));
    expect(resolverMateria(edital, "Física Quântica")).toBeUndefined();
  });

  it("vazio ou ausente → undefined", () => {
    const edital = editalCom(materia("Língua Portuguesa", "Conhecimento Geral"));
    expect(resolverMateria(edital, "")).toBeUndefined();
    expect(resolverMateria(edital, undefined)).toBeUndefined();
    expect(resolverMateria(edital, null)).toBeUndefined();
  });
});
