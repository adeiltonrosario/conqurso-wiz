import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  chaveAlvoTop7,
  corDaPosicaoTop7,
  estrelasDaPosicaoTop7,
  idAlvoTop7,
  posicaoTop7DoAlvo,
  rotuloCobradoTop7,
} from "./classificacao-top7";

const ler = (p: string) => readFileSync(p, "utf8");

describe("classificar no Top 7 pelo menu inferior (23/12/2026)", () => {
  it("estrelas da prévia aprovada: 1º–2º 5★, 3º–4º 4★, 5º 3★, 6º 2★, 7º 1★", () => {
    expect([1, 2, 3, 4, 5, 6, 7].map(estrelasDaPosicaoTop7)).toEqual([5, 5, 4, 4, 3, 2, 1]);
    expect(corDaPosicaoTop7(1)).toContain("mark-red");
    expect(corDaPosicaoTop7(3)).toContain("black");
    expect(corDaPosicaoTop7(5)).toContain("mark-yellow");
    expect(corDaPosicaoTop7(7)).toContain("sky");
  });

  it("posição salva é lida do registro sincronizado, por banca e matéria", () => {
    const alvo = {
      id: idAlvoTop7("VUNESP", "Direito Penal", "artigo", "Código Penal|Art. 312"),
      tipo: "artigo" as const,
      titulo: "Art. 312 — Peculato",
    };
    const anotacoes = {
      [chaveAlvoTop7(alvo)]: {
        texto: "",
        lei: "Código Penal",
        referencia: alvo.titulo,
        atualizadoEm: 1,
        posicaoTop7: 1,
      },
    };
    expect(posicaoTop7DoAlvo(anotacoes, alvo)).toBe(1);
    expect(posicaoTop7DoAlvo({}, alvo)).toBe(0);
    // Mesmo artigo em outra banca é outra classificação.
    const outra = { ...alvo, id: idAlvoTop7("FCC", "Direito Penal", "artigo", "Código Penal|Art. 312") };
    expect(posicaoTop7DoAlvo(anotacoes, outra)).toBe(0);
  });

  it("cobrado continua junto; sem contagem, lacuna honesta", () => {
    expect(
      rotuloCobradoTop7({
        id: "x",
        tipo: "assunto",
        titulo: "Crase",
        cobrado: "17 questão(ões) em 15 prova(s)",
      }),
    ).toBe("Cobrado: 17 questão(ões) em 15 prova(s)");
    expect(rotuloCobradoTop7({ id: "x", tipo: "artigo", titulo: "Art. 1" })).toContain(
      "sem contagem",
    );
  });

  it("painel e botão ficam no menu inferior (rodapé), não no cartão", () => {
    const shell = ler("src/components/AppShell.tsx");
    expect(shell).toContain('aria-label="Classificar no Top 7"');
    expect(shell).toContain("★ Classificar no Top 7");
    expect(shell).toContain("rotuloCobradoTop7(alvoTop7)");
    expect(shell).toContain("salvarPosicaoTop7");
    // O painel vive dentro do footer do modelo novo.
    const footer = shell.slice(shell.indexOf("<footer"));
    expect(footer).toContain("Classificar no Top 7");
  });

  it("tocar no artigo ou assunto seleciona em todas as bancas", () => {
    for (const arquivo of [
      "src/components/LeiIntegral.tsx", // artigo VUNESP
      "src/components/LeisEstudoEsboco.tsx", // artigo FCC/Cebraspe
      "src/components/EstudoComoTjSp.tsx", // artigo e assunto FCC/Cebraspe
      "src/routes/_authenticated/leis.tsx", // artigo e assunto VUNESP
      "src/components/EditalRelevancia.tsx", // detalhamento
    ]) {
      const fonte = ler(arquivo);
      expect(fonte, arquivo).toContain("cliqueSelecionaTop7(alvoTop7)");
      expect(fonte, arquivo).toContain("SeloClassificacaoTop7");
      expect(fonte, arquivo).toContain("cobrado:");
    }
  });
});
