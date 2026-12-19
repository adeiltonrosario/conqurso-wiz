import { describe, expect, it } from "vitest";
import questoesTrt from "./questoes-trt.json";
import questoesAgente from "./questoes-cebraspe-agente.json";
import questoesPenal from "./questoes-cebraspe-penal.json";
import { parteDaMateriaEstudo } from "./estrutura-estudo";
import { comandoDaQuestao, fundamentoQuestao } from "./fundamento-questao";
import {
  anosPorProvaEstudo,
  artigoAssuntoPorProvaEstudo,
  filtrarOrdenarPorProvaEstudo,
  oQueFoiCobradoDiretoPorProvaEstudo,
  rotuloProvaQuestaoEstudo,
  type QuestaoPorProvaEstudo,
} from "./por-prova-estudo";

const todas = questoesTrt as QuestaoPorProvaEstudo[];
const CARGOS_FCC = ["Técnico Administrativo", "Analista Judiciário", "Técnico TI"] as const;

describe("Por prova FCC completa, mesma forma da VUNESP", () => {
  it("todos os cargos do acervo têm linhas em Leis e em Áreas básicas", () => {
    for (const cargo of CARGOS_FCC) {
      const doCargo = todas.filter((q) => q.cargo === cargo);
      expect(doCargo.length).toBeGreaterThan(0);
      expect(doCargo.filter((q) => parteDaMateriaEstudo(q.materia) === "leis").length).toBeGreaterThan(0);
      expect(doCargo.filter((q) => parteDaMateriaEstudo(q.materia) === "basicas").length).toBeGreaterThan(0);
      // Português (print VUNESP) aparece nos três cargos.
      expect(doCargo.filter((q) => q.materia === "Língua Portuguesa").length).toBeGreaterThan(0);
    }
    expect(todas).toHaveLength(1792);
  });

  it("filtro por ano e ordem mais novas ⇄ mais antigas, sem cortar linhas", () => {
    const tecnico = todas.filter((q) => q.cargo === "Técnico Administrativo");
    const anos = anosPorProvaEstudo(tecnico);
    expect(anos.length).toBeGreaterThan(1);
    expect(anos).toEqual([...anos].sort((a, b) => b - a));
    const todasLinhas = filtrarOrdenarPorProvaEstudo(tecnico, {
      materia: "Todas",
      ano: null,
      ordem: "decrescente",
    });
    expect(todasLinhas).toHaveLength(tecnico.length);
    expect(todasLinhas[0]!.ano).toBe(anos[0]);
    const antigas = filtrarOrdenarPorProvaEstudo(tecnico, {
      materia: "Língua Portuguesa",
      ano: anos[anos.length - 1]!,
      ordem: "crescente",
    });
    expect(antigas.length).toBeGreaterThan(0);
    expect(antigas.every((q) => q.materia === "Língua Portuguesa" && q.ano === anos[anos.length - 1])).toBe(true);
  });

  it("prova com cargo e ano sem duplicar; assunto nunca repete a matéria", () => {
    const q = todas.find((x) => x.cargo === "Técnico Administrativo" && x.materia === "Língua Portuguesa")!;
    const rotulo = rotuloProvaQuestaoEstudo(q);
    expect(rotulo).toContain("Técnico Administrativo");
    expect(rotulo).toContain(`Q${q.numero}`);
    expect(rotulo.split(String(q.ano))).toHaveLength(2);
    // Sem assunto classificado nem termo explícito: assunto específico
    // tirado da alternativa certa, nunca o título da matéria.
    const derivado = artigoAssuntoPorProvaEstudo({
      ...q, assunto: null, enunciado: "Assinale a alternativa.",
    }).texto;
    expect(derivado).not.toBe("—");
    expect(derivado).not.toBe(q.materia);
    // Com termo explícito no enunciado, subassunto dentro do título.
    expect(
      artigoAssuntoPorProvaEstudo({
        ...q,
        materia: "Matemática e Raciocínio Lógico",
        assunto: null,
        enunciado: "Uma fração do total foi vendida. Quanto resta?",
      }).texto,
    ).toBe("Frações");
  });

  it("Áreas básicas FCC: subassunto, comando e o que foi cobrado (print Matemática)", () => {
    for (const cargo of CARGOS_FCC) {
      const basicas = todas.filter(
        (q) => q.cargo === cargo && parteDaMateriaEstudo(q.materia) === "basicas",
      );
      expect(basicas.length).toBeGreaterThan(0);
      for (const q of basicas) {
        expect(comandoDaQuestao(q.enunciado).length).toBeGreaterThan(0);
        expect(fundamentoQuestao(q).length).toBeGreaterThan(0);
        expect(artigoAssuntoPorProvaEstudo(q).texto).not.toBe(q.materia);
      }
      const preenchidas = basicas.filter((q) => artigoAssuntoPorProvaEstudo(q).texto !== "—");
      expect(preenchidas.length).toBeGreaterThan(basicas.length / 4);
      // Matemática/RL presente e com subassunto em parte das linhas.
      const mat = basicas.filter((q) => /Matemática|Raciocínio/.test(q.materia));
      expect(mat.length).toBeGreaterThan(0);
      expect(mat.some((q) => artigoAssuntoPorProvaEstudo(q).texto !== "—")).toBe(true);
    }
  });

  it("print 19/12: assunto específico e explicação direta, sem genérico nem repetição", () => {
    const q31 = todas.find((q) => q.id === "TRT11-2024-Q31")!;
    const assunto = artigoAssuntoPorProvaEstudo(q31).texto;
    // Artigo cobrado na coluna, primeiro e com estrela, mesmo sem
    // citação na questão (ordem dele, 19/12/2026): art. 93, II, CF.
    expect(assunto.startsWith("art. 93, inciso II — Constituição Federal")).toBe(true);
    expect(artigoAssuntoPorProvaEstudo(q31).estrela).toBe(true);
    const q32 = todas.find((q) => q.id === "TRT11-2024-Q32")!;
    expect(artigoAssuntoPorProvaEstudo(q32).texto.startsWith(
      "art. 5º, inciso XIV — Constituição Federal",
    )).toBe(true);
    expect(assunto).toContain("Disposições gerais do Poder Judiciário");
    expect(assunto).toContain("promoção de magistrados por merecimento");
    expect(assunto).not.toContain("artigo não citado");
    const cobrado = oQueFoiCobradoDiretoPorProvaEstudo(q31);
    // Print 19/12 17:33: assunto é NOME DO TEMA, sem repetir a
    // alternativa; cobrado é só regra curta + troca, sem "Certa C".
    expect(assunto).toBe(
      "art. 93, inciso II — Constituição Federal · Disposições gerais do Poder Judiciário — promoção de magistrados por merecimento",
    );
    expect(assunto).not.toContain("dois anos");
    expect(cobrado).toBe(
      "Regra: dois anos de exercício na respectiva entrância e integrar o juiz a primeira quinta parte da lista de antiguidade desta. Confira nas erradas a troca de “somente”.",
    );
    expect(cobrado).not.toContain("Certa C");
    expect(cobrado).not.toContain("promoção de magistrados");
    expect(cobrado).not.toContain("O comando pede");
    expect(cobrado).not.toContain("Método:");
    expect(assunto).not.toContain("…");
    expect(cobrado).not.toContain("…");
    // Nenhuma linha de lei volta ao nome genérico, nem assunto/
    // cobrado longos repetindo a alternativa inteira.
    for (const q of todas.filter((x) => parteDaMateriaEstudo(x.materia) === "leis")) {
      const a = artigoAssuntoPorProvaEstudo(q).texto;
      const c = oQueFoiCobradoDiretoPorProvaEstudo(q);
      expect(a).not.toContain("artigo não citado");
      expect(a).not.toContain("…");
      expect(c).not.toContain("…");
      expect(a.length).toBeLessThanOrEqual(130);
      expect(c.length).toBeLessThanOrEqual(240);
      expect(c.startsWith("Regra: ")).toBe(true);
    }
  });

  it("Cebraspe também: assunto nome do tema e cobrado regra curta, sem repetir alternativa", () => {
    const cebraspe = [...questoesAgente, ...questoesPenal] as unknown as QuestaoPorProvaEstudo[];
    expect(cebraspe).toHaveLength(433);
    for (const q of cebraspe.filter((x) => parteDaMateriaEstudo(x.materia) === "leis")) {
      const a = artigoAssuntoPorProvaEstudo(q).texto;
      const c = oQueFoiCobradoDiretoPorProvaEstudo(q);
      expect(a.length).toBeLessThanOrEqual(130);
      expect(c.length).toBeLessThanOrEqual(240);
      expect(c.startsWith("Regra: ")).toBe(true);
      expect(c).not.toContain("Certa ");
      expect(a).not.toContain("…");
      expect(c).not.toContain("…");
    }
  });

  it("Leis FCC: artigo/lei citada, comando e o que foi cobrado em todas as linhas", () => {
    for (const cargo of CARGOS_FCC) {
      const leis = todas.filter(
        (q) => q.cargo === cargo && parteDaMateriaEstudo(q.materia) === "leis",
      );
      expect(leis.length).toBeGreaterThan(0);
      for (const q of leis) {
        expect(comandoDaQuestao(q.enunciado).length).toBeGreaterThan(0);
        expect(fundamentoQuestao(q).length).toBeGreaterThan(0);
        expect(artigoAssuntoPorProvaEstudo(q).texto).not.toBe(q.materia);
      }
      // Coluna Artigo/Assunto preenchida (artigo, assunto ou lei citada)
      // na maioria das linhas de lei de cada cargo, sem inventar artigo.
      const preenchidas = leis.filter((q) => artigoAssuntoPorProvaEstudo(q).texto !== "—");
      expect(preenchidas.length).toBeGreaterThan(leis.length / 4);
      // Artigo cobrado identificado (citação ou conteúdo conferido)
      // em parte relevante das linhas de lei de cada cargo.
      const comArtigo = leis.filter((q) => artigoAssuntoPorProvaEstudo(q).estrela);
      // TI: leis são quase só legislação/regimento local, sem artigo
      // federal identificável — cobertura cobrada nos cargos de lei.
      if (cargo !== "Técnico TI")
        expect(comArtigo.length).toBeGreaterThan(leis.length / 10);
    }
  });
});
