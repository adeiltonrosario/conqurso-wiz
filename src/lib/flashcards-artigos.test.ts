import { describe, expect, it } from "vitest";
import { CARDS_ARTIGOS, cardArtigoParaQuestao, imagemDoCardArtigo } from "./flashcards-artigos";

describe("flash cards de artigo com imagem", () => {
  it("Top 7 Penal VUNESP: 40 artigos, sem o revogado 346", () => {
    expect(CARDS_ARTIGOS).toHaveLength(272);
    const ids = CARDS_ARTIGOS.map((c) => c.id);
    expect(new Set(ids).size).toBe(272);
    expect(ids).not.toContain("artigo-346-cp");
    for (const esperado of ["artigo-294-cp", "artigo-296-cp", "artigo-300-cp", "artigo-311-a-cp", "artigo-312-cp", "artigo-344-cp", "artigo-357-cp", "artigo-144-cpc"]) {
      expect(ids).toContain(esperado);
    }
  });

  it("imagem na frente e artigo/regra/pena no verso", () => {
    for (const card of CARDS_ARTIGOS) {
      expect(card.imagem).toMatch(/^\/flashcards\/[\da-z-]+\.webp$/);
      expect(card.resposta.length).toBeGreaterThan(20);
      const q = cardArtigoParaQuestao(card);
      expect(["Direito Penal","Direito Processual Civil","Direito Processual Penal","Direito Administrativo","Direito Constitucional","Legislação Interna","Atualidades","Estatuto da Pessoa com Deficiência"]).toContain(q.materia);
      expect(q.alternativas[0]?.correta).toBe(true);
      expect(imagemDoCardArtigo(q.id)?.imagem).toBe(card.imagem);
    }
  });
});
