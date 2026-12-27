import { describe, expect, it } from "vitest";
import { CARDS_ARTIGOS, cardArtigoParaQuestao, imagemDoCardArtigo } from "./flashcards-artigos";

describe("flash cards de artigo com imagem", () => {
  it("arts. 294 e 300 com imagem na frente e artigo/regra/pena no verso", () => {
    expect(CARDS_ARTIGOS.map((c) => c.id)).toEqual(["artigo-294-cp", "artigo-300-cp"]);
    for (const card of CARDS_ARTIGOS) {
      expect(card.imagem).toMatch(/^\/flashcards\/artigo-\d+-cp\.webp$/);
      expect(card.resposta).toContain("Pena:");
      const q = cardArtigoParaQuestao(card);
      expect(q.materia).toBe("Direito Penal");
      expect(q.alternativas[0]?.correta).toBe(true);
      expect(imagemDoCardArtigo(q.id)?.imagem).toBe(card.imagem);
    }
  });
});
