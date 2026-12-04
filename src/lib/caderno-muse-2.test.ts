import { describe, expect, it } from "vitest";
import {
  QUESTOES_CADERNO_MUSE_2,
  TOTAL_CADERNO_MUSE_2,
  materiasComTreino2,
  questoesPendentes2,
  questoesPorMateria2,
  questoesTreinaveis2,
} from "./caderno-muse-2";
import { embaralharAlternativasCadernoMuse } from "./caderno-muse";
import type { EditalEstado } from "./edital";
import { daCadernoMuse2 } from "./prova-local";
import { paraLinha, paraQuestao } from "./questoes-banco.functions";

/** As 2 pendentes: gabarito não confirmado e duplicata. */
const PENDENTES_ESPERADAS = [
  "Q1841100", // Constitucional C15 — gabarito só em vídeo, não confirmado
  "Q3109778", // Constitucional C7 — duplicata exata da Q3457999 (C3)
];

/** Edital vazio (sem matérias ativas): nada é filtrado. */
const EDITAL_VAZIO = { texto: "", materias: [], cargos: [], bancas: [] } as unknown as EditalEstado;

describe("treino caderno muse 2 — as 55 extraídas do Qconcursos", () => {
  it("tem as 55: 53 treináveis e 2 pendentes", () => {
    expect(TOTAL_CADERNO_MUSE_2).toBe(55);
    expect(QUESTOES_CADERNO_MUSE_2).toHaveLength(55);
    expect(questoesTreinaveis2()).toHaveLength(53);
    expect(questoesPendentes2()).toHaveLength(2);
    expect(questoesPendentes2().map((q) => q.id).sort()).toEqual([...PENDENTES_ESPERADAS].sort());
  });

  it("não tem código duplicado e todas são do cargo Escrevente", () => {
    const ids = QUESTOES_CADERNO_MUSE_2.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of QUESTOES_CADERNO_MUSE_2) {
      expect(q.id).toMatch(/^Q\d+$/);
      expect(q.cargo).toBe("Escrevente Técnico Judiciário");
      expect(q.banca.trim().length).toBeGreaterThan(0);
      expect(q.gabaritoFonte.length).toBeGreaterThan(10);
    }
  });

  it("conta por matéria: 7 Atualidades, 21 Administrativo, 27 Constitucional", () => {
    const porMateria = (materia: string) =>
      QUESTOES_CADERNO_MUSE_2.filter((q) => q.materia === materia).length;
    expect(porMateria("Atualidades")).toBe(7);
    expect(porMateria("Direito Administrativo")).toBe(21);
    expect(porMateria("Direito Constitucional")).toBe(27);
    expect(questoesPorMateria2("Atualidades")).toHaveLength(7);
    expect(questoesPorMateria2("Direito Administrativo")).toHaveLength(21);
    expect(questoesPorMateria2("Direito Constitucional")).toHaveLength(25);
    expect(materiasComTreino2()).toEqual([
      "Atualidades",
      "Direito Administrativo",
      "Direito Constitucional",
    ]);
  });

  it("toda treinável tem enunciado + 4 ou 5 alternativas + 1 correta por texto e insight", () => {
    for (const q of questoesTreinaveis2()) {
      expect(q.enunciado.trim().length).toBeGreaterThan(10);
      // Atualidades (outras bancas) tem 4 alternativas; Direito tem 5.
      expect(q.alternativas.length === 4 || q.alternativas.length === 5).toBe(true);
      expect(q.alternativas.filter((a) => a.correta)).toHaveLength(1);
      expect(q.insight.length).toBeGreaterThan(50);
      expect(q.motivoPendente).toBeNull();
      for (const a of q.alternativas) {
        expect(a.texto.trim().length).toBeGreaterThan(0);
        expect(a.porQue === null || a.porQue.trim().length > 10).toBe(true);
      }
    }
    expect(
      questoesPorMateria2("Atualidades").every(
        (q) => q.alternativas.length === 4 || q.alternativas.length === 5,
      ),
    ).toBe(true);
    // Q4303841 tem 5 (A e E idênticas); as outras 6 de Atualidades têm 4.
    expect(
      QUESTOES_CADERNO_MUSE_2.find((q) => q.id === "Q4303841")!.alternativas,
    ).toHaveLength(5);
    expect(
      questoesPorMateria2("Direito Administrativo").every((q) => q.alternativas.length === 5),
    ).toBe(true);
    expect(
      questoesPorMateria2("Direito Constitucional").every((q) => q.alternativas.length === 5),
    ).toBe(true);
  });

  it("toda pendente tem motivo e não entra no treino", () => {
    for (const q of questoesPendentes2()) {
      expect(q.motivoPendente).not.toBeNull();
      expect(q.motivoPendente!.length).toBeGreaterThan(10);
    }
    const treinaveis = questoesTreinaveis2().map((q) => q.id);
    for (const p of PENDENTES_ESPERADAS) {
      expect(treinaveis).not.toContain(p);
    }
  });

  it("Q1841100 não tem gabarito atribuído (só em vídeo)", () => {
    const q = QUESTOES_CADERNO_MUSE_2.find((x) => x.id === "Q1841100")!;
    expect(q.status).toBe("pendente");
    expect(q.alternativas.filter((a) => a.correta)).toHaveLength(0);
    expect(q.motivoPendente).toMatch(/v.deo/i);
  });

  it("Q3109778 é a duplicata da Q3457999 e só a original treina", () => {
    const dup = QUESTOES_CADERNO_MUSE_2.find((x) => x.id === "Q3109778")!;
    const original = QUESTOES_CADERNO_MUSE_2.find((x) => x.id === "Q3457999")!;
    expect(dup.status).toBe("pendente");
    expect(dup.motivoPendente).toContain("Q3457999");
    expect(original.status).toBe("treinavel");
    expect(dup.enunciado).toBe(original.enunciado);
    expect(dup.alternativas.map((a) => a.texto)).toEqual(
      original.alternativas.map((a) => a.texto),
    );
  });

  it("classificação Top 7 (treináveis): 30 com 5★, 6 com 1★, 17 sem contagem", () => {
    const nivel = (n: number) => questoesTreinaveis2().filter((q) => q.nivelTop7 === n).length;
    expect(nivel(5)).toBe(30);
    expect(nivel(4)).toBe(0);
    expect(nivel(3)).toBe(0);
    expect(nivel(2)).toBe(0);
    expect(nivel(1)).toBe(6);
    expect(nivel(0)).toBe(17);
    // Constitucional: todas as 25 treináveis são 5★ (Arts. 37 a 41).
    expect(questoesPorMateria2("Direito Constitucional").every((q) => q.nivelTop7 === 5)).toBe(
      true,
    );
    // Improbidade: 5 com 5★ (arts. 9º e 11), 6 com 1★, 10 sem contagem.
    const improbidade = questoesPorMateria2("Direito Administrativo");
    expect(improbidade.filter((q) => q.nivelTop7 === 5)).toHaveLength(5);
    expect(improbidade.filter((q) => q.nivelTop7 === 1)).toHaveLength(6);
    expect(improbidade.filter((q) => q.nivelTop7 === 0)).toHaveLength(10);
    // Atualidades: nenhuma casa com o Top 7 — todas sem contagem.
    expect(questoesPorMateria2("Atualidades").every((q) => q.nivelTop7 === 0)).toBe(true);
  });

  it("embaralhar (reuso do Caderno Muse) troca a ordem sem mudar o texto nem o gabarito", () => {
    const q = questoesTreinaveis2().find((x) => x.alternativas.length === 5)!;
    const embaralhadas = embaralharAlternativasCadernoMuse(q);
    expect(embaralhadas).toHaveLength(5);
    expect(embaralhadas.map((a) => a.letra)).toEqual(["A", "B", "C", "D", "E"]);
    expect(embaralhadas.map((a) => a.texto).sort()).toEqual(
      q.alternativas.map((a) => a.texto).sort(),
    );
    expect(embaralhadas.filter((a) => a.correta)).toHaveLength(1);
    expect(embaralhadas.find((a) => a.correta)!.texto).toBe(
      q.alternativas.find((a) => a.correta)!.texto,
    );
  });

  it("conversão semente → linha preserva cargo, artigo, ano e porQue", () => {
    const original = QUESTOES_CADERNO_MUSE_2.find((q) => q.id === "Q3769021")!;
    const convertida = daCadernoMuse2(EDITAL_VAZIO, original);
    expect(convertida.id).toBe("caderno2:Q3769021");
    expect(convertida.origem).toBe("Caderno Muse 2");
    expect(convertida.banca).toBe("VUNESP");
    expect(convertida.cargo).toBe("Escrevente Técnico Judiciário");
    expect(convertida.artigo).toBe("Art. 9º");
    expect(convertida.ano).toBe(2025);
    expect(convertida.explicacao).toBe(original.insight);
    const linha = paraLinha(convertida, "usuario-teste");
    expect(linha.cargo).toBe("Escrevente Técnico Judiciário");
    expect(linha.artigo).toBe("Art. 9º");
    expect(linha.ano).toBe(2025);
    expect(linha.origem).toBe("Caderno Muse 2");
    const deVolta = paraQuestao(linha);
    expect(deVolta.cargo).toBe("Escrevente Técnico Judiciário");
    expect(deVolta.artigo).toBe("Art. 9º");
    expect(deVolta.ano).toBe(2025);
    expect(deVolta.alternativas.filter((a) => a.correta)).toHaveLength(1);
    // Gabarito casado pelo texto, não pela letra.
    expect(deVolta.alternativas.find((a) => a.correta)!.texto).toBe(
      original.alternativas.find((a) => a.correta)!.texto,
    );
    // porQue atravessa a nuvem intacto (vira explicacao e volta).
    expect(deVolta.alternativas.find((a) => a.correta)!.explicacao).toBe(
      original.alternativas.find((a) => a.correta)!.porQue,
    );
  });

  it("paraQuestao usa o ano da coluna e só adivinha do nome como fallback", () => {
    const base = {
      id: "caderno2:Q1",
      prova: "VUNESP — 2024 — TJ-SP — Escrevente",
      numero: null,
      banca: "VUNESP",
      grupo: null,
      materia: "Direito Constitucional",
      assunto: "Art. 37",
      enunciado: "Enunciado?",
      alternativas: [],
      explicacao: "",
      origem: "Caderno Muse 2",
      favorita: false,
      cargo: "Escrevente Técnico Judiciário",
      artigo: "Art. 37",
      ano: 2025,
    };
    expect(paraQuestao(base).ano).toBe(2025);
    expect(paraQuestao({ ...base, ano: null }).ano).toBe(2024);
  });
});
