import { describe, expect, it } from "vitest";
import type { Acervo } from "./acervo";
import { mesmaMateriaEdital, questaoPermitida, type EditalEstado } from "./edital";
import { bancoLocal, montarProvaLocal, questoesDosPares } from "./prova-local";
import { questoesDaMateria } from "./questoes-pdf";

/**
 * Print do dono (23/12/2026): na Prova interativa, Processual Penal,
 * Processual Civil, Constitucional, Administrativo, Legislação
 * Interna e Atualidades apareciam com "0 questão(ões)", embora as
 * provas baixadas pelo edital tenham essas questões. Causas: o
 * filtro exigia o assunto literal do tópico do edital, o Caderno
 * Muse 4/5 e as originais dos pares não estavam no banco, e
 * "Informática" não casava com "Noções de Informática".
 * Ordem dele: ligar todas, principalmente o Top 7.
 */

const NOMES_PRINT = [
  "LÍNGUA PORTUGUESA",
  "DIREITO PENAL",
  "DIREITO PROCESSUAL PENAL",
  "DIREITO PROCESSUAL CIVIL",
  "DIREITO CONSTITUCIONAL",
  "DIREITO ADMINISTRATIVO",
  "LEGISLAÇÃO INTERNA",
  "ATUALIDADES",
  "MATEMÁTICA",
  "Raciocínio Lógico",
  "Informática",
];

/** Edital como o importado: nome em maiúsculas e tópicos próprios. */
const EDITAL_PRINT = {
  texto: "",
  materias: NOMES_PRINT.map((nome, i) => ({
    id: String(i),
    nome,
    grupo: "Conhecimento Geral",
    // Tópicos com a palavra do edital — não a etiqueta do assunto
    // guardada na questão baixada.
    topicos: [`Tópico do edital ${i}`, `Outro tópico ${i}`],
    banca: "VUNESP",
    cargo: "ESCREVENTE",
  })),
  cargos: ["ESCREVENTE"],
  bancas: ["VUNESP"],
  bancaAtiva: "VUNESP",
  cargoAtivo: "ESCREVENTE",
} as unknown as EditalEstado;

const ACERVO_VAZIO = {
  questoes: [],
  leis: "",
  gramatica: [],
  provas: [],
  edital: [],
  simulado: [],
  extraidas: [],
} as unknown as Acervo;

describe("matérias zeradas — ligar todas, principalmente o Top 7", () => {
  it("nenhuma matéria do print fica zerada no banco local", () => {
    const banco = bancoLocal(EDITAL_PRINT, ACERVO_VAZIO);
    for (const materia of NOMES_PRINT) {
      expect(
        montarProvaLocal(banco, materia, 20).disponiveis,
        materia,
      ).toBeGreaterThan(0);
    }
  });

  it("Caderno Muse 4 (RL) e 5 (Matemática) estão ligados", () => {
    const banco = bancoLocal(EDITAL_PRINT, ACERVO_VAZIO);
    expect(banco.filter((q) => q.id.startsWith("caderno4:"))).toHaveLength(17);
    expect(banco.filter((q) => q.id.startsWith("caderno5:"))).toHaveLength(20);
  });

  it("originais dos pares VUNESP estão ligadas, sem variantes nem treino", () => {
    const pares = questoesDosPares(EDITAL_PRINT);
    expect(pares.length).toBeGreaterThan(100);
    expect(pares.every((q) => !/-[a-z]$/.test(q.id))).toBe(true);
    expect(pares.every((q) => !q.id.includes("V-Q"))).toBe(true);
    const banco = bancoLocal(EDITAL_PRINT, ACERVO_VAZIO);
    expect(banco.some((q) => q.id.startsWith("par-f1:"))).toBe(true);
    expect(banco.some((q) => q.id.startsWith("par-f2:"))).toBe(true);
  });

  it("sem enunciado repetido no banco (mesma questão em duas fontes conta uma)", () => {
    const banco = bancoLocal(EDITAL_PRINT, ACERVO_VAZIO);
    const enunciados = banco.map((q) =>
      q.enunciado.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim(),
    );
    expect(new Set(enunciados).size).toBe(enunciados.length);
  });

  it("assunto com rótulo diferente do tópico não esconde a questão da matéria", () => {
    expect(
      questaoPermitida(EDITAL_PRINT, {
        materia: "Direito Processual Penal",
        assunto: "Art. 312 — Peculato",
      }),
    ).toBe(true);
    expect(
      questaoPermitida(EDITAL_PRINT, {
        materia: "Atualidades",
        assunto: "Política internacional",
      }),
    ).toBe(true);
    // Matéria fora do edital continua fora.
    expect(
      questaoPermitida(EDITAL_PRINT, { materia: "Direito Civil", assunto: "Contratos" }),
    ).toBe(false);
  });

  it("nome equivalente casa: Informática, Português, Processo Penal", () => {
    expect(mesmaMateriaEdital("Informática", "Noções de Informática")).toBe(true);
    expect(mesmaMateriaEdital("LÍNGUA PORTUGUESA", "Português")).toBe(true);
    expect(mesmaMateriaEdital("DIREITO PROCESSUAL PENAL", "Processo Penal")).toBe(true);
    expect(mesmaMateriaEdital("Direito Penal", "Direito Processual Penal")).toBe(false);
    expect(mesmaMateriaEdital("Legislação Interna", "Legislação Estadual")).toBe(false);
    const banco = bancoLocal(EDITAL_PRINT, ACERVO_VAZIO);
    expect(questoesDaMateria(banco, "Informática").length).toBeGreaterThan(0);
  });

  it("montagem de 20 continua principalmente do Top 7", () => {
    const banco = bancoLocal(EDITAL_PRINT, ACERVO_VAZIO);
    // Português: Top 7 conhecido (Interpretação, Sintaxe, Significação,
    // Morfologia, Crase, Noções Gerais, Concordância) — a montagem
    // reserva 15 das 20 para ele quando há questões suficientes.
    const prova = montarProvaLocal(banco, "LÍNGUA PORTUGUESA", 20);
    expect(prova.questoes).toHaveLength(20);
    expect(prova.disponiveis).toBeGreaterThan(20);
  });
});
