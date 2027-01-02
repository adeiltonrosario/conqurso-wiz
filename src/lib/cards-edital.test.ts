import { describe, expect, it } from "vitest";
import type { EditalEstado } from "./edital";
import { CARDS_ARTIGOS } from "./flashcards-artigos";
import { cardsArtigosDoEdital, materiasDoBanco } from "./cards-edital";
import { telaBloqueadaParaEstudoAtivo } from "./estudo-ativo";

/**
 * Regra do dono (02/01/2027): card/lei comum entra em qualquer
 * banca se o assunto está no edital do cargo; vazamento é assunto
 * fora do edital. Auditoria: Cebraspe Agente 545 cards com
 * Legislação Interna 29 e Processual Civil 77; Policial Penal e
 * FCC 706 com Legislação Interna 38.
 */
const edital = (banca: string, cargo: string, nomes: string[]) =>
  ({
    texto: "",
    materias: nomes.map((nome, i) => ({
      id: String(i),
      nome,
      grupo: "Conhecimento Específico",
      topicos: [],
      banca,
      cargo,
    })),
    cargos: [cargo],
    bancas: [banca],
    bancaAtiva: banca,
    cargoAtivo: cargo,
  }) as unknown as EditalEstado;

const ESCRVENTE = edital("VUNESP", "ESCREVENTE", [
  "LÍNGUA PORTUGUESA",
  "DIREITO PENAL",
  "DIREITO PROCESSUAL PENAL",
  "DIREITO PROCESSUAL CIVIL",
  "DIREITO CONSTITUCIONAL",
  "DIREITO ADMINISTRATIVO",
  "LEGISLAÇÃO INTERNA",
  "ATUALIDADES",
  "Estatuto da Pessoa com Deficiência",
  "MATEMÁTICA",
  "Raciocínio Lógico",
  "Informática",
]);

const AGENTE = edital("Cebraspe", "Agente de Polícia", [
  "Língua Portuguesa",
  "Direito Penal",
  "Direito Processual Penal",
  "Estatística",
  "Direito Constitucional",
  "Informática",
  "Contabilidade",
  "Raciocínio Lógico",
  "Direito Administrativo",
  "Legislação Estadual de Pernambuco",
]);

const PENAL = edital("Cebraspe", "Policial Penal do Estado", [
  "Língua Portuguesa",
  "Direito Processual Penal",
  "Direito Penal",
  "Direito Constitucional",
  "Informática",
  "Execução Penal",
  "Direito Administrativo",
  "Legislação Estadual de Pernambuco",
  "Ética",
  "Legislação Especial",
  "Direitos Humanos",
]);

const TECNICO = edital("FCC", "Técnico Judiciário – Área Administrativa", [
  "Língua Portuguesa",
  "Direito Constitucional",
  "Direito Administrativo",
  "Noções de Legislação",
  "Gestão de Pessoas",
  "Administração",
  "Arquivologia",
  "Informática",
  "Raciocínio Lógico e Matemática",
]);

const materiasDe = (e: EditalEstado) => [
  ...new Set(cardsArtigosDoEdital(e, CARDS_ARTIGOS).map((c) => c.materia ?? "Direito Penal")),
];

describe("cards pelo edital do cargo ativo", () => {
  it("VUNESP Escrevente intacto: 323 cards, 293 e 296 dentro", () => {
    const cards = cardsArtigosDoEdital(ESCRVENTE, CARDS_ARTIGOS);
    expect(cards).toHaveLength(323);
    expect(cards.map((c) => c.id)).toContain("artigo-293-cp");
    expect(cards.map((c) => c.id)).toContain("artigo-296-cp");
  });

  it("Cebraspe Agente: comum dentro fica, fora do edital sai", () => {
    const cards = cardsArtigosDoEdital(AGENTE, CARDS_ARTIGOS);
    expect(materiasDe(AGENTE).sort()).toEqual([
      "Direito Administrativo",
      "Direito Constitucional",
      "Direito Penal",
      "Direito Processual Penal",
    ]);
    // 40 Penal + 49 Proc. Penal + 22 Constitucional + 73 Administrativo
    expect(cards).toHaveLength(184);
    expect(materiasDe(AGENTE)).not.toContain("Legislação Interna");
    expect(materiasDe(AGENTE)).not.toContain("Direito Processual Civil");
  });

  it("Policial Penal: Legislação Especial dele não traz Legislação Interna TJ SP", () => {
    const cards = cardsArtigosDoEdital(PENAL, CARDS_ARTIGOS);
    expect(materiasDe(PENAL)).not.toContain("Legislação Interna");
    expect(cards).toHaveLength(184);
  });

  it("FCC Técnico: só Constitucional e Administrativo dos cards comuns", () => {
    const cards = cardsArtigosDoEdital(TECNICO, CARDS_ARTIGOS);
    expect(materiasDe(TECNICO).sort()).toEqual([
      "Direito Administrativo",
      "Direito Constitucional",
    ]);
    expect(cards).toHaveLength(95);
  });

  it("matéria não duplica por caixa: DIREITO PENAL + Direito Penal = uma só", () => {
    const materias = materiasDoBanco(AGENTE, [
      "DIREITO PENAL",
      "Direito Penal",
      "LÍNGUA PORTUGUESA",
      "Língua Portuguesa",
      "Português",
    ]);
    expect(materias).toHaveLength(2);
    expect(materias.find((m) => m.chave === "penal")?.total).toBe(2);
    expect(materias.find((m) => m.chave === "portugues")?.total).toBe(3);
    expect(materias.find((m) => m.chave === "penal")?.nome).toBe("Direito Penal");
  });

  it("aba Cards não é bloqueada pelo estudo ativo: mostra cards, não Revisão", () => {
    expect(telaBloqueadaParaEstudoAtivo("/flashcards", "estudo")).toBe(false);
    expect(telaBloqueadaParaEstudoAtivo("/revisao", "estudo")).toBe(true);
  });
});
