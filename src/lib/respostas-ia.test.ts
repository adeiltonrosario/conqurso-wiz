import { describe, expect, it } from "vitest";
import {
  MATERIAS_RESPOSTAS_IA,
  adicionarRespostaIA,
  agruparRespostasPorMateria,
  criarRespostaIA,
  parseRespostasIA,
  removerRespostaIA,
  validarRespostaIA,
  type RespostaIA,
} from "./respostas-ia";

const base = { titulo: "Aula de crase", materia: "Língua Portuguesa", texto: "Texto da IA" };

describe("respostas-ia (guardar/listar/abrir/apagar)", () => {
  it("oferece as 12 matérias do edital de Escrevente", () => {
    expect(MATERIAS_RESPOSTAS_IA).toHaveLength(12);
    expect(MATERIAS_RESPOSTAS_IA[0]).toBe("Língua Portuguesa");
    expect(MATERIAS_RESPOSTAS_IA).toContain("Direito Constitucional");
    expect(MATERIAS_RESPOSTAS_IA).toContain("Atualidades");
  });

  it("valida o formulário: título, matéria e texto são obrigatórios", () => {
    expect(validarRespostaIA(base)).toBeNull();
    expect(validarRespostaIA({ ...base, titulo: "  " })).toMatch(/título/i);
    expect(validarRespostaIA({ ...base, materia: "" })).toMatch(/matéria/i);
    expect(validarRespostaIA({ ...base, texto: "   " })).toMatch(/cole/i);
  });

  it("cria a resposta aparando espaços e carimbando a data", () => {
    const r = criarRespostaIA(
      { titulo: "  Crase  ", materia: " Língua Portuguesa ", texto: "  àquele  " },
      1_700_000_000_000,
      "id-1",
    );
    expect(r).toEqual({
      id: "id-1",
      titulo: "Crase",
      materia: "Língua Portuguesa",
      texto: "àquele",
      criadoEm: 1_700_000_000_000,
    });
  });

  it("guardar acrescenta sem duplicar o mesmo id; apagar remove pelo id", () => {
    const a = criarRespostaIA(base, 1000, "a");
    const b = criarRespostaIA({ ...base, titulo: "Outra" }, 2000, "b");
    let lista: RespostaIA[] = [];
    lista = adicionarRespostaIA(lista, a);
    lista = adicionarRespostaIA(lista, b);
    lista = adicionarRespostaIA(lista, a); // mesmo id não duplica
    expect(lista.map((r) => r.id)).toEqual(["b", "a"]);
    lista = removerRespostaIA(lista, "b");
    expect(lista.map((r) => r.id)).toEqual(["a"]);
    expect(removerRespostaIA(lista, "inexistente")).toEqual(lista);
  });

  it("lista agrupada por matéria na ordem do edital, mais recente primeiro", () => {
    const lista = [
      criarRespostaIA({ ...base, materia: "Atualidades", titulo: "Notícia" }, 3000, "1"),
      criarRespostaIA({ ...base, titulo: "Crase antiga" }, 1000, "2"),
      criarRespostaIA({ ...base, titulo: "Crase nova" }, 2000, "3"),
      criarRespostaIA({ ...base, materia: "Direito Penal", titulo: "Peculato" }, 4000, "4"),
    ];
    const grupos = agruparRespostasPorMateria(lista);
    expect(grupos.map((g) => g.materia)).toEqual([
      "Língua Portuguesa",
      "Direito Penal",
      "Atualidades",
    ]);
    expect(grupos[0]!.itens.map((r) => r.titulo)).toEqual(["Crase nova", "Crase antiga"]);
  });

  it("matéria fora da lista do edital vai para o fim, sem sumir", () => {
    const lista = [
      criarRespostaIA({ ...base, materia: "Psicologia" }, 1000, "1"),
      criarRespostaIA(base, 2000, "2"),
    ];
    expect(agruparRespostasPorMateria(lista).map((g) => g.materia)).toEqual([
      "Língua Portuguesa",
      "Psicologia",
    ]);
  });

  it("parse do gravado descarta registros malformados e lixo", () => {
    const boa = criarRespostaIA(base, 1000, "a");
    expect(parseRespostasIA(JSON.stringify([boa, { id: 1 }, null, "x"]))).toEqual([boa]);
    expect(parseRespostasIA(null)).toEqual([]);
    expect(parseRespostasIA("não é json")).toEqual([]);
    expect(parseRespostasIA("{}")).toEqual([]);
  });
});
