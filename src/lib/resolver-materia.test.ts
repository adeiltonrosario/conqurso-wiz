import { describe, expect, it } from "vitest";
import { resolverMateria, resolverNomeMateria } from "./resolver-materia";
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

  it("Legislação Interna ≡ Legislação Especial (alias do dono, 07/12/2026)", () => {
    const oficial = editalCom(materia("Legislação Especial", "Conhecimento Específico"));
    expect(resolverMateria(oficial, "Legislação Interna")).toBe("Legislação Especial");
    const escrevente = editalCom(materia("Legislação Interna", "Conhecimento Específico"));
    expect(resolverMateria(escrevente, "Legislação Especial")).toBe("Legislação Interna");
  });

  it("edital vazio (primeira renderização, antes de carregar) não resolve CPP, Matemática e LegInt — por isso a tela de questões precisa sincronizar a matéria do link depois que o edital carrega", () => {
    const vazio = editalCom();
    expect(resolverMateria(vazio, "Direito Processual Penal")).toBeUndefined();
    expect(resolverMateria(vazio, "Direito Processual Civil")).toBeUndefined();
    expect(resolverMateria(vazio, "Matemática")).toBeUndefined();
    expect(resolverMateria(vazio, "Legislação Interna")).toBeUndefined();
    expect(resolverMateria(vazio, "Estatuto da Pessoa com Deficiência")).toBeUndefined();
    // As que estão nas listas padrão resolvem mesmo vazio — e caem certas.
    expect(resolverMateria(vazio, "Língua Portuguesa")).toBe("Língua Portuguesa");
    expect(resolverMateria(vazio, "Direito Administrativo")).toBe("Direito Administrativo");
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

describe("resolverNomeMateria (link do Foque primeiro FCC/Cebraspe)", () => {
  it("macro Gestão de Pessoas → Noções de Gestão de Pessoas das questões", () => {
    expect(
      resolverNomeMateria(["Todas", "Noções de Gestão de Pessoas"], "Gestão de Pessoas"),
    ).toBe("Noções de Gestão de Pessoas");
  });

  it("macro Legislação Estadual PE → Legislação Estadual de Pernambuco", () => {
    expect(
      resolverNomeMateria(["Legislação Estadual de Pernambuco"], "Legislação Estadual PE"),
    ).toBe("Legislação Estadual de Pernambuco");
  });

  it("variantes FCC: PcD e Gestão de Pessoas do Analista", () => {
    expect(
      resolverNomeMateria(
        ["Noções sobre Direitos das Pessoas com Deficiência"],
        "Direitos da Pessoa com Deficiência",
      ),
    ).toBe("Noções sobre Direitos das Pessoas com Deficiência");
    expect(
      resolverNomeMateria(["Gestão / Administração Pública"], "Gestão de Pessoas"),
    ).toBe("Gestão / Administração Pública");
  });

  it("exato vence e nada casa → undefined (fica em Todas)", () => {
    expect(resolverNomeMateria(["Direito Penal", "Direito Processual Penal"], "Direito Penal")).toBe(
      "Direito Penal",
    );
    expect(resolverNomeMateria(["Língua Portuguesa"], "Física")).toBeUndefined();
    expect(resolverNomeMateria(["Língua Portuguesa"], undefined)).toBeUndefined();
  });
});
