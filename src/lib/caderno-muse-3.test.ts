import { describe, expect, it } from "vitest";
import {
  QUESTOES_CADERNO_MUSE_3,
  TOTAL_CADERNO_MUSE_3,
  materiasComTreino3,
  questoesPendentes3,
  questoesPorMateria3,
  questoesTreinaveis3,
} from "./caderno-muse-3";
import { embaralharAlternativasCadernoMuse } from "./caderno-muse";
import type { EditalEstado } from "./edital";
import { daCadernoMuse3 } from "./prova-local";
import { paraLinha, paraQuestao } from "./questoes-banco.functions";

/** As 2 pendentes: gabarito não visível no Qconcursos. */
const PENDENTES_ESPERADAS = [
  "Q3759798", // CPC — expropriação executiva, lote 02
  "Q3759805", // CPC — prazos recursais, lote 02
];

/** As 3 do CNJ do lote 04 ficaram FORA (decisão pendente do dono). */
const CNJ_FORA = ["Q3350294", "Q3350295", "Q3350296"];

/** Edital vazio (sem matérias ativas): nada é filtrado. */
const EDITAL_VAZIO = { texto: "", materias: [], cargos: [], bancas: [] } as unknown as EditalEstado;

describe("treino caderno muse 3 — as 47 dos lotes 01–03 (VUNESP 2025)", () => {
  it("tem as 47: 45 treináveis e 2 pendentes", () => {
    expect(TOTAL_CADERNO_MUSE_3).toBe(47);
    expect(QUESTOES_CADERNO_MUSE_3).toHaveLength(47);
    expect(questoesTreinaveis3()).toHaveLength(45);
    expect(questoesPendentes3()).toHaveLength(2);
    expect(
      questoesPendentes3()
        .map((q) => q.id)
        .sort(),
    ).toEqual([...PENDENTES_ESPERADAS].sort());
  });

  it("não tem código duplicado e as do CNJ (lote 04) ficaram fora", () => {
    const ids = QUESTOES_CADERNO_MUSE_3.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of QUESTOES_CADERNO_MUSE_3) {
      expect(q.id).toMatch(/^Q\d+$/);
      expect(q.ano).toBe(2025);
      expect(q.gabaritoFonte.length).toBeGreaterThan(10);
    }
    for (const cnj of CNJ_FORA) {
      expect(ids).not.toContain(cnj);
    }
  });

  it("conta por matéria: 21 CPP, 25 CPC (23 treináveis), 1 LegInt", () => {
    const porMateria = (materia: string) =>
      QUESTOES_CADERNO_MUSE_3.filter((q) => q.materia === materia).length;
    expect(porMateria("Direito Processual Penal")).toBe(21);
    expect(porMateria("Direito Processual Civil")).toBe(25);
    expect(porMateria("Legislação Interna")).toBe(1);
    expect(questoesPorMateria3("Direito Processual Penal")).toHaveLength(21);
    expect(questoesPorMateria3("Direito Processual Civil")).toHaveLength(23);
    expect(questoesPorMateria3("Legislação Interna")).toHaveLength(1);
    expect(materiasComTreino3()).toEqual([
      "Direito Processual Penal",
      "Direito Processual Civil",
      "Legislação Interna",
    ]);
  });

  it("toda treinável tem enunciado + 4 ou 5 alternativas + 1 correta por texto e insight", () => {
    for (const q of questoesTreinaveis3()) {
      expect(q.enunciado.trim().length).toBeGreaterThan(10);
      // Lote 02 (Juiz Substituto) tem 4 alternativas; lotes 01 e 03 têm 5.
      expect(q.alternativas.length === 4 || q.alternativas.length === 5).toBe(true);
      expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
      expect(q.insight.length).toBeGreaterThan(50);
      expect(q.motivoPendente).toBeNull();
      for (const a of q.alternativas) {
        expect(a.texto.trim().length).toBeGreaterThan(0);
        expect(a.porQue).toBeNull();
      }
    }
    // Lote 01 (MPE-SP) e lote 03 (Paulínia) têm 5 alternativas.
    expect(
      QUESTOES_CADERNO_MUSE_3.filter((q) => q.prova.includes("Analista Jurídico")).every(
        (q) => q.alternativas.length === 5,
      ),
    ).toBe(true);
    expect(
      QUESTOES_CADERNO_MUSE_3.filter((q) => q.prova.includes("Paulínia")).every(
        (q) => q.alternativas.length === 5,
      ),
    ).toBe(true);
    // Lote 02 (Juiz Substituto) tem 4 alternativas, inclusive a de LegInt.
    expect(
      QUESTOES_CADERNO_MUSE_3.filter((q) => q.prova.includes("Juiz Substituto")).every(
        (q) => q.alternativas.length === 4,
      ),
    ).toBe(true);
    expect(QUESTOES_CADERNO_MUSE_3.find((q) => q.id === "Q3759879")!.alternativas).toHaveLength(4);
  });

  it("toda pendente tem motivo e não entra no treino", () => {
    for (const q of questoesPendentes3()) {
      expect(q.motivoPendente).not.toBeNull();
      expect(q.motivoPendente!.length).toBeGreaterThan(10);
    }
    const treinaveis = questoesTreinaveis3().map((q) => q.id);
    for (const p of PENDENTES_ESPERADAS) {
      expect(treinaveis).not.toContain(p);
    }
  });

  it("Q3759798 e Q3759805 não têm gabarito atribuído (não visível no site)", () => {
    for (const id of PENDENTES_ESPERADAS) {
      const q = QUESTOES_CADERNO_MUSE_3.find((x) => x.id === id)!;
      expect(q.status).toBe("pendente");
      expect(q.alternativas.filter((a) => a.correta)).toHaveLength(0);
      expect(q.motivoPendente).toMatch(/não visível/i);
    }
  });

  it("Q3759879 é a única de Legislação Interna, com o artigo do Provimento CSM", () => {
    const q = QUESTOES_CADERNO_MUSE_3.find((x) => x.id === "Q3759879")!;
    expect(q.materia).toBe("Legislação Interna");
    expect(q.assunto).toBe("Legislação dos Tribunais de Justiça (TJs)");
    expect(q.artigo).toBe("Provimento CSM nº 2.762/2024, art. 4º");
    expect(q.status).toBe("treinavel");
    expect(q.alternativas.find((a) => a.correta)!.texto).toContain("dignidade do cargo");
  });

  it("artigo só existe quando o enunciado ou o fundamento citado diz o artigo", () => {
    const comArtigo = QUESTOES_CADERNO_MUSE_3.filter((q) => q.artigo !== null);
    expect(comArtigo.map((q) => q.id).sort()).toEqual(
      [
        "Q3616279",
        "Q3759879",
        "Q3776963",
        "Q3776964",
        "Q3776967",
        "Q3776968",
        "Q3776969",
        "Q3776970",
      ].sort(),
    );
    expect(QUESTOES_CADERNO_MUSE_3.find((q) => q.id === "Q3616279")!.artigo).toBe("CPP, art. 382");
    expect(QUESTOES_CADERNO_MUSE_3.find((q) => q.id === "Q3776963")!.artigo).toBe(
      "CPC, art. 932, parágrafo único",
    );
  });

  it("embaralhar (reuso do Caderno Muse) troca a ordem sem mudar o texto nem o gabarito", () => {
    const q5 = questoesTreinaveis3().find((x) => x.alternativas.length === 5)!;
    const embaralhadas5 = embaralharAlternativasCadernoMuse(q5);
    expect(embaralhadas5).toHaveLength(5);
    expect(embaralhadas5.map((a) => a.letra)).toEqual(["A", "B", "C", "D", "E"]);
    expect(embaralhadas5.map((a) => a.texto).sort()).toEqual(
      q5.alternativas.map((a) => a.texto).sort(),
    );
    expect(embaralhadas5.filter((a) => a.correta)).toHaveLength(1);
    expect(embaralhadas5.find((a) => a.correta)!.texto).toBe(
      q5.alternativas.find((a) => a.correta)!.texto,
    );
    // Com 4 alternativas, o embaralhamento usa só A–D.
    const q4 = questoesTreinaveis3().find((x) => x.alternativas.length === 4)!;
    const embaralhadas4 = embaralharAlternativasCadernoMuse(q4);
    expect(embaralhadas4).toHaveLength(4);
    expect(embaralhadas4.map((a) => a.letra)).toEqual(["A", "B", "C", "D"]);
    expect(embaralhadas4.filter((a) => a.correta)).toHaveLength(1);
  });

  it("conversão semente → linha preserva artigo e ano, sem inventar cargo", () => {
    const original = QUESTOES_CADERNO_MUSE_3.find((q) => q.id === "Q3776963")!;
    const convertida = daCadernoMuse3(EDITAL_VAZIO, original);
    expect(convertida.id).toBe("caderno3:Q3776963");
    expect(convertida.origem).toBe("Caderno Muse 3");
    expect(convertida.banca).toBe("VUNESP");
    expect(convertida.cargo).toBeUndefined();
    expect(convertida.artigo).toBe("CPC, art. 932, parágrafo único");
    expect(convertida.ano).toBe(2025);
    expect(convertida.explicacao).toBe(original.insight);
    const linha = paraLinha(convertida, "usuario-teste");
    expect(linha.cargo).toBeNull();
    expect(linha.artigo).toBe("CPC, art. 932, parágrafo único");
    expect(linha.ano).toBe(2025);
    expect(linha.origem).toBe("Caderno Muse 3");
    const deVolta = paraQuestao(linha);
    expect(deVolta.cargo).toBeUndefined();
    expect(deVolta.artigo).toBe("CPC, art. 932, parágrafo único");
    expect(deVolta.ano).toBe(2025);
    expect(deVolta.alternativas.filter((a) => a.correta)).toHaveLength(1);
    // Gabarito casado pelo texto, não pela letra.
    expect(deVolta.alternativas.find((a) => a.correta)!.texto).toBe(
      original.alternativas.find((a) => a.correta)!.texto,
    );
  });

  it("conversão de questão com 4 alternativas mantém as 4", () => {
    const original = QUESTOES_CADERNO_MUSE_3.find((q) => q.id === "Q3759879")!;
    const convertida = daCadernoMuse3(EDITAL_VAZIO, original);
    expect(convertida.id).toBe("caderno3:Q3759879");
    expect(convertida.alternativas).toHaveLength(4);
    expect(convertida.alternativas.map((a) => a.letra)).toEqual(["A", "B", "C", "D"]);
    expect(convertida.alternativas.filter((a) => a.correta)).toHaveLength(1);
  });
});
