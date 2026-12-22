import { describe, expect, it } from "vitest";
import {
  ehLinkReal,
  leiDoConcurso,
  leiTemTextoSalvo,
  materiasAtivas,
  materiasComLeis,
  questaoPermitida,
  repararBloco3Escrevente,
  todasAsMaterias,
  topicoPermitido,
  type EditalEstado,
  type LinkLei,
  type MateriaEdital,
} from "./edital";

const lei = (patch: Partial<LinkLei>): LinkLei => ({
  id: "l1",
  titulo: "Lei n.º 9.099/95",
  url: "https://www.planalto.gov.br/ccivil_03/leis/l9099.htm",
  ...patch,
});

describe("leiTemTextoSalvo", () => {
  it("anexo presente no acervo → salvo", () => {
    expect(leiTemTextoSalvo(lei({ anexo: "Lei n.º 9.099/95" }), ["lei n.º 9.099/95"])).toBe(true);
  });

  it("anexo ausente mas título casa com o salvo → salvo", () => {
    expect(
      leiTemTextoSalvo(lei({ anexo: undefined }), ["lei n.º 9.099/95 — juizados especiais"]),
    ).toBe(true);
  });

  it("anexo ausente mas número casa com o salvo → salvo", () => {
    expect(
      leiTemTextoSalvo(lei({ titulo: "Lei 12.153/2009", anexo: undefined }), ["lei121532009.pdf"]),
    ).toBe(true);
  });

  it("nada casa → não salvo", () => {
    expect(leiTemTextoSalvo(lei({ anexo: undefined }), ["código penal"])).toBe(false);
  });

  it("anexo aponta para arquivo que não existe mais → não salvo", () => {
    expect(leiTemTextoSalvo(lei({ anexo: "CF88_Livro_EC91_2016.pdf" }), ["código penal"])).toBe(
      false,
    );
  });

  it("lei só com PDF (url acervo:) sem texto correspondente → não salvo", () => {
    expect(
      leiTemTextoSalvo(lei({ url: "acervo:Normas CGJ.pdf", anexo: "Normas CGJ.pdf" }), [
        "código penal",
      ]),
    ).toBe(false);
  });
});

describe("ehLinkReal", () => {
  it("https → link real", () => {
    expect(ehLinkReal("https://www.planalto.gov.br/ccivil_03/leis/l9099.htm")).toBe(true);
  });

  it("http → link real", () => {
    expect(ehLinkReal("http://exemplo.com/lei.htm")).toBe(true);
  });

  it("acervo: → não é link", () => {
    expect(ehLinkReal("acervo:Normas CGJ.pdf")).toBe(false);
  });

  it("vazio → não é link", () => {
    expect(ehLinkReal("")).toBe(false);
  });
});

describe("repararBloco3Escrevente", () => {
  const materia = (patch: Partial<MateriaEdital>): MateriaEdital => ({
    id: patch.id ?? "m1",
    nome: patch.nome ?? "Atualidades",
    grupo: patch.grupo ?? "Conhecimento Geral",
    bloco: patch.bloco ?? "BLOCO III",
    topicos: patch.topicos ?? ["t1"],
    banca: patch.banca ?? "VUNESP",
    cargo: patch.cargo ?? "ESCREVENTE",
  });

  const estado = (materias: MateriaEdital[]): EditalEstado => ({
    texto: "",
    materias,
    cargos: ["ESCREVENTE"],
    bancas: ["VUNESP"],
    bancaAtiva: "VUNESP",
    cargoAtivo: "ESCREVENTE",
  });

  it("Escrevente sem RL e sem Informática → acrescenta as duas no BLOCO III", () => {
    const antes = estado([
      materia({ id: "a1", nome: "Atualidades", topicos: ["t1", "t2"] }),
      materia({ id: "a2", nome: "Matemática", topicos: ["t1"] }),
    ]);
    const depois = repararBloco3Escrevente(antes);
    expect(depois).not.toBe(antes);
    expect(depois.materias).toHaveLength(4);
    const rl = depois.materias.find((m) => m.nome === "Raciocínio Lógico");
    expect(rl?.bloco).toBe("BLOCO III");
    expect(rl?.grupo).toBe("Conhecimento Geral");
    expect(rl?.banca).toBe("VUNESP");
    expect(rl?.cargo).toBe("ESCREVENTE");
    expect(rl?.topicos).toEqual([
      "Estruturas lógicas",
      "Lógicas de argumentação",
      "Diagramas lógicos",
      "Sequências",
    ]);
    const info = depois.materias.find((m) => m.nome === "Informática");
    expect(info?.bloco).toBe("BLOCO III");
    expect(info?.topicos).toHaveLength(7);
    expect(info?.topicos[0]).toContain("MS-Windows 10");
    expect(info?.topicos[6]).toContain("OneDrive");
    // o que já existia não muda
    expect(depois.materias[0]?.nome).toBe("Atualidades");
    expect(depois.materias[1]?.nome).toBe("Matemática");
  });

  it("RL da Cebraspe (Agente) não conta: cria o registro de Escrevente sem tocar no outro", () => {
    const antes = estado([
      materia({ id: "a1", nome: "Atualidades" }),
      materia({
        id: "c1",
        nome: "Raciocínio Lógico",
        bloco: "BLOCO I",
        banca: "CEBRASPE",
        cargo: "AGENTE DE POLÍCIA",
        topicos: ["tópico da PC PE"],
      }),
    ]);
    const depois = repararBloco3Escrevente(antes);
    const rls = depois.materias.filter((m) => m.nome === "Raciocínio Lógico");
    expect(rls).toHaveLength(2);
    expect(rls.find((m) => m.banca === "CEBRASPE")?.topicos).toEqual(["tópico da PC PE"]);
    expect(rls.find((m) => m.banca === "VUNESP")?.bloco).toBe("BLOCO III");
    expect(rls.find((m) => m.banca === "VUNESP")?.cargo).toBe("ESCREVENTE");
  });

  it("edital completo → devolve o mesmo estado, sem mudança", () => {
    const antes = estado([
      materia({ id: "a1", nome: "Atualidades" }),
      materia({ id: "a2", nome: "Raciocínio Lógico" }),
      materia({ id: "a3", nome: "Informática" }),
    ]);
    expect(repararBloco3Escrevente(antes)).toBe(antes);
  });

  it("sem Escrevente guardado → não inventa edital", () => {
    const antes = estado([
      materia({
        id: "c1",
        nome: "Raciocínio Lógico",
        bloco: "BLOCO I",
        banca: "CEBRASPE",
        cargo: "AGENTE DE POLÍCIA",
      }),
    ]);
    expect(repararBloco3Escrevente(antes)).toBe(antes);
  });

  it("só falta uma → acrescenta só ela", () => {
    const antes = estado([
      materia({ id: "a1", nome: "Atualidades" }),
      materia({ id: "a2", nome: "Informática", topicos: ["Windows"] }),
    ]);
    const depois = repararBloco3Escrevente(antes);
    expect(depois.materias).toHaveLength(3);
    expect(depois.materias.find((m) => m.nome === "Raciocínio Lógico")).toBeDefined();
    expect(depois.materias.find((m) => m.nome === "Informática")?.topicos).toEqual(["Windows"]);
  });
});

describe("topicoPermitido — mesmo nome de matéria em vários registros (banca/cargo)", () => {
  const materia = (patch: Partial<MateriaEdital>): MateriaEdital => ({
    id: patch.id ?? "m1",
    nome: patch.nome ?? "Língua Portuguesa",
    grupo: patch.grupo ?? "Conhecimento Geral",
    bloco: patch.bloco ?? "BLOCO I",
    topicos: patch.topicos ?? ["Crase"],
    banca: patch.banca ?? "VUNESP",
    cargo: patch.cargo ?? "ESCREVENTE",
  });

  // Sem banca/cargo selecionados (como na sessão do senhor): todos os
  // registros valem, como no aplicativo.
  const estado = (materias: MateriaEdital[]): EditalEstado => ({
    texto: "",
    materias,
    cargos: ["ESCREVENTE", "OFICIAL DE JUSTIÇA"],
    bancas: ["VUNESP"],
    bancaAtiva: "",
    cargoAtivo: "",
  });

  const doisRegistros = estado([
    materia({
      id: "oficial",
      nome: "Língua Portuguesa",
      cargo: "OFICIAL DE JUSTIÇA",
      topicos: ["Crase", "Regência", "Colocação Pronominal"],
    }),
    materia({
      id: "escrevente",
      nome: "Língua Portuguesa",
      cargo: "ESCREVENTE",
      topicos: ["Interpretação de Textos", "Crase", "Sintaxe"],
    }),
  ]);

  it("assunto só no segundo registro → permitido (era o erro do Detalhamento)", () => {
    expect(topicoPermitido(doisRegistros, "Língua Portuguesa", "Interpretação de Textos")).toBe(
      true,
    );
    expect(topicoPermitido(doisRegistros, "Língua Portuguesa", "Sintaxe")).toBe(true);
  });

  it("assunto só no primeiro registro → continua permitido", () => {
    expect(topicoPermitido(doisRegistros, "Língua Portuguesa", "Colocação Pronominal")).toBe(
      true,
    );
  });

  it("assunto em nenhum registro → não permitido", () => {
    expect(topicoPermitido(doisRegistros, "Língua Portuguesa", "Morfologia")).toBe(false);
  });

  it("questão de Interpretação de Textos → permitida (o link do Detalhamento abre)", () => {
    expect(
      questaoPermitida(doisRegistros, {
        materia: "Língua Portuguesa",
        assunto: "Interpretação de Textos",
      }),
    ).toBe(true);
  });
});

describe("materiasAtivas — lei de outra banca não aparece no estudo atual", () => {
  const materia = (patch: Partial<MateriaEdital>): MateriaEdital => ({
    id: patch.id ?? "m1",
    nome: patch.nome ?? "Direito Penal",
    grupo: patch.grupo ?? "Conhecimento Específico",
    bloco: patch.bloco ?? "BLOCO I",
    topicos: patch.topicos ?? ["Crimes contra a Administração Pública"],
    banca: patch.banca,
    cargo: patch.cargo,
    leis: patch.leis,
  });

  const clt: LinkLei = {
    id: "clt",
    titulo: "Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943",
    url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm",
    anexo: "CLT.pdf",
  };
  const cp: LinkLei = {
    id: "cp",
    titulo: "Código Penal — Decreto-Lei nº 2.848/1940",
    url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
    anexo: "CodigoPenal.pdf",
  };

  const materias = [
    materia({ id: "penal", nome: "Direito Penal", banca: "VUNESP", cargo: "ESCREVENTE", leis: [cp] }),
    materia({
      id: "trabalho",
      nome: "Direito do Trabalho",
      banca: "FCC",
      cargo: "08 · Técnico Judiciário — Área Administrativa",
      topicos: ["Contrato de trabalho"],
      leis: [clt],
    }),
    materia({
      id: "execucao",
      nome: "Execução Penal",
      banca: "CEBRASPE",
      cargo: "POLICIAL PENAL",
      topicos: ["Progressão de regime"],
    }),
  ];

  const estado = (bancaAtiva: string, cargoAtivo = ""): EditalEstado => ({
    texto: "",
    materias,
    cargos: ["ESCREVENTE"],
    bancas: ["VUNESP", "FCC", "CEBRASPE"],
    bancaAtiva,
    cargoAtivo,
  });

  it("sem banca selecionada, o estudo é o TJ SP: só VUNESP, nada de Trabalho/CLT", () => {
    const semSelecao = estado("");
    expect(materiasAtivas(semSelecao).map((m) => m.nome)).toEqual(["Direito Penal"]);
    expect(todasAsMaterias(semSelecao)).not.toContain("Direito do Trabalho");
    expect(materiasComLeis(semSelecao).flatMap((m) => (m.leis ?? []).map((l) => l.titulo))).toEqual([
      cp.titulo,
    ]);
    expect(leiDoConcurso(semSelecao, "CLT.pdf")).toBe(false);
    expect(leiDoConcurso(semSelecao, "CodigoPenal.pdf")).toBe(true);
  });

  it("VUNESP/Escrevente selecionado: FCC e Cebraspe ficam fora", () => {
    expect(materiasAtivas(estado("VUNESP", "ESCREVENTE")).map((m) => m.nome)).toEqual([
      "Direito Penal",
    ]);
  });

  it("matéria sem banca com CLT não vaza quando já há matérias da banca em estudo", () => {
    const comSemBanca: EditalEstado = {
      ...estado("VUNESP", "ESCREVENTE"),
      materias: [
        ...materias,
        materia({ id: "sembanca", nome: "Direito do Trabalho", leis: [clt] }),
      ],
    };
    expect(materiasAtivas(comSemBanca).map((m) => m.id)).toEqual(["penal"]);
    expect(leiDoConcurso(comSemBanca, "CLT.pdf")).toBe(false);
  });

  it("no estudo FCC, Trabalho/CLT aparece — é a banca dele", () => {
    expect(materiasAtivas(estado("FCC")).map((m) => m.nome)).toEqual(["Direito do Trabalho"]);
  });

  it("edital legado sem banca em nenhuma matéria continua valendo", () => {
    const legado: EditalEstado = {
      texto: "",
      materias: [materia({ id: "penal", nome: "Direito Penal", leis: [cp] })],
      cargos: [],
      bancas: [],
      bancaAtiva: "VUNESP",
      cargoAtivo: "ESCREVENTE",
    };
    expect(materiasAtivas(legado).map((m) => m.nome)).toEqual(["Direito Penal"]);
  });
});
