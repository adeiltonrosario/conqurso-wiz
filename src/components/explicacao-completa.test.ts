import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Padrão único (19/12/2026): explicação completa — comando, método e
// erro de cada errada — em Questões, Prova e Direto ao ponto, todas
// as bancas. Nada de só "Errada. Gabarito X".
const arquivos = [
  "src/components/QuestoesTrt.tsx",
  "src/components/QuestoesCebraspe.tsx",
  "src/components/EstudoComoTjSp.tsx",
];

describe("explicação completa em Questões, Prova e Direto ao ponto", () => {
  for (const arquivo of arquivos) {
    it(`${arquivo} mostra fundamentoQuestao ao responder`, () => {
      const fonte = readFileSync(arquivo, "utf8");
      expect(fonte).toContain("fundamentoQuestao(q)");
      expect(fonte).toContain("Explicação completa");
      expect(fonte).not.toContain("olhe onde a banca trocou o detalhe");
    });
  }
});
