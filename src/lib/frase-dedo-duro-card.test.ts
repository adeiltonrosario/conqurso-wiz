import { describe, expect, it } from "vitest";
import { CARDS_ARTIGOS } from "./flashcards-artigos";
import { chaveFraseDedoDuro } from "./frase-dedo-duro";
import { chaveDedoDuroAssunto } from "./frase-dedo-duro-basicas";
import {
  chaveFraseDoCard,
  coberturaFraseCards,
  fraseConferidaDoCard,
  identidadeFraseDoCard,
} from "./frase-dedo-duro-card";

const card = (id: string) => {
  const achado = CARDS_ARTIGOS.find((c) => c.id === id);
  if (!achado) throw new Error(`card ${id} não existe`);
  return achado;
};

describe("frase do dedo-duro no topo do flashcard", () => {
  it("card do art. 293 CP mostra a frase conferida com ele", () => {
    expect(fraseConferidaDoCard(card("artigo-293-cp"))).toBe(
      "FAFAPAPU falsificou 293 papéis públicos de 2 a 8 anos",
    );
  });

  it("edição compartilhada: a chave do card é a mesma do artigo na lei", () => {
    expect(chaveFraseDoCard(card("artigo-293-cp"))).toBe(
      chaveFraseDedoDuro("Direito Penal", "Código Penal (DL 2.848/1940)", "Art. 293"),
    );
    // Card de inciso usa a frase e a chave do artigo (CF art. 5º, XI).
    expect(fraseConferidaDoCard(card("artigo-5-xi-cf"))).toContain("TODOSIGUAIS guardou 5");
    expect(chaveFraseDoCard(card("artigo-5-xi-cf"))).toBe(
      chaveFraseDedoDuro("Direito Constitucional", "Constituição Federal", "Art. 5º"),
    );
  });

  it("lei vizinha não vaza: CPP 368 tem frase, CP 368 não herda; CPC 311 ≠ Lei 10.261 art. 311", () => {
    expect(fraseConferidaDoCard(card("artigo-368-cpp"))).toContain("ROGATORIA citou 368");
    expect(identidadeFraseDoCard(card("artigo-368-cpp"))).toMatchObject({
      materia: "Direito Processual Penal",
    });
    const cp368 = {
      ...card("artigo-293-cp"),
      id: "artigo-368-cp",
      artigo: "Art. 368 do Código Penal",
    };
    expect(fraseConferidaDoCard(cp368)).toBeNull();
    expect(fraseConferidaDoCard(card("artigo-311-cpc"))).toContain("TUTELAEVIDENCIA provou 311");
    expect(chaveFraseDoCard(card("artigo-311-cpc"))).not.toBe(
      chaveFraseDedoDuro("Direito Administrativo", "Lei 10.261/1968", "Art. 311"),
    );
  });

  it("Lei 9.099 civil ≠ penal: mesma lei, matéria decide a frase", () => {
    expect(fraseConferidaDoCard(card("artigo-74-caput-lei-9099"))).toContain(
      "COMPOSICAO homologou 74",
    );
    expect(fraseConferidaDoCard(card("artigo-16-caput-lei-9099"))).toContain(
      "SESSAOCONCILIACAO designou 16",
    );
    expect(chaveFraseDoCard(card("artigo-74-caput-lei-9099"))).not.toBe(
      chaveFraseDoCard(card("artigo-16-caput-lei-9099")),
    );
  });

  it("lacuna nomeada: Lei 13.146 e Normas da Corregedoria sem frase montada, chave própria editável", () => {
    expect(fraseConferidaDoCard(card("artigo-4-lei-13146"))).toBeNull();
    expect(chaveFraseDoCard(card("artigo-4-lei-13146"))).toBe(
      chaveFraseDedoDuro("Estatuto da Pessoa com Deficiência", "Lei 13.146/2015", "Art. 4º"),
    );
    expect(fraseConferidaDoCard(card("artigo-310-normas-corregedoria"))).toBeNull();
  });

  it("card de Atualidades usa a frase do assunto da área básica, mesma chave", () => {
    const atualidades = card("atualidades-1-internacional");
    expect(fraseConferidaDoCard(atualidades)).toContain("INTERNACIONAL leu 1 tese");
    expect(chaveFraseDoCard(atualidades)).toBe(
      chaveDedoDuroAssunto("VUNESP", "Atualidades", "Internacional", "frase"),
    );
  });

  it("cobertura: todo card tem frase ou lacuna nomeada, nenhum fora", () => {
    const cobertura = coberturaFraseCards(CARDS_ARTIGOS);
    expect(cobertura.total).toBe(323);
    expect(cobertura.comFrase + cobertura.lacuna).toBe(323);
    expect(cobertura.comFrase).toBeGreaterThan(0);
    expect(cobertura.lacuna).toBeGreaterThan(0);
    for (const grupo of Object.values(cobertura.porMateria)) {
      expect(grupo.comFrase + grupo.lacuna).toBe(grupo.total);
    }
  });
});
