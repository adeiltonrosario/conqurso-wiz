import { describe, expect, it } from "vitest";
import {
  agruparDiretoEstudo,
  grifoComandoEstudo,
  ondeRespostaEstudo,
  separarTextoComandoEstudo,
  type QuestaoDiretoEstudo,
} from "./direto-estudo";

const lei: QuestaoDiretoEstudo = {
  id: "cebraspe-1",
  prova: "SERES/PE",
  ano: 2022,
  cargo: "Policial Penal",
  numero: 52,
  materia: "Execução Penal",
  assunto: "Progressão de regime",
  enunciado:
    "Conforme o art. 112 da LEP, a progressão de regime do condenado primário por crime sem violência exige o cumprimento de",
  alternativas: ["10% da pena.", "16% da pena.", "20% da pena.", "25% da pena.", "30% da pena."],
  gabarito: "B",
};

describe("Direto ao ponto Cebraspe/FCC na forma do print da VUNESP", () => {
  it("assunto com posição e estrela na ordem contada da banca", () => {
    const grupos = agruparDiretoEstudo([lei], [
      { assunto: "Conselhos e fiscalização", questoes: 3 },
      { assunto: "Progressão de regime", questoes: 4 },
    ]);
    expect(grupos[0]?.posicao).toBe(2);
    expect(grupos[0]?.estrelas).toBe(5);
    expect(grupos[0]?.questoes).toHaveLength(1);
  });

  it("assunto fora da contagem vai para Outros, nunca some", () => {
    const grupos = agruparDiretoEstudo([{ ...lei, assunto: "Tema novo" }], []);
    expect(grupos[0]?.assunto).toBe("Outros assuntos da matéria");
    expect(grupos[0]?.posicao).toBeNull();
  });

  it("comando separado do caso e grifo só no que decide", () => {
    const separada = separarTextoComandoEstudo(
      "Tício foi condenado e cumpre pena em regime fechado há dois anos, sem falta grave registrada no período.\n\nConforme o art. 112 da LEP, a progressão exige o cumprimento de",
    );
    expect(separada.texto).toHaveLength(1);
    expect(separada.comando).toContain("art. 112");
    expect(grifoComandoEstudo(lei, separada.comando)).toContain("art. 112");
  });

  it("onde está a resposta traz artigo com estrela dentro da correta", () => {
    const onde = ondeRespostaEstudo(lei);
    expect(onde).toContain("Onde está a resposta: art. 112 — Lei de Execução Penal ★");
    expect(onde).toContain("O comando pede:");
  });

  it("sem citação, artigo identificado pelo conteúdo; sem frase conferida, não inventa", () => {
    // Progressão de regime sem citar o artigo: identificado conferido.
    const identificado = ondeRespostaEstudo({
      ...lei,
      enunciado: "A progressão de regime exige o cumprimento de",
    });
    expect(identificado).toContain("art. 112 — Lei de Execução Penal ★");
    const onde = ondeRespostaEstudo({
      ...lei,
      assunto: null,
      enunciado: "Sobre o tema, assinale a alternativa correta.",
      alternativas: ["a", "b", "c", "d", "e"],
      gabarito: "A",
    });
    expect(onde).not.toContain("art. 112");
    expect(onde).toContain("Onde está a resposta:");
  });
  it("Regimento Interno contado casa com o assunto detalhado da questão (FCC)", () => {
    const grupos = agruparDiretoEstudo(
      [{ ...lei, materia: "Legislação", assunto: "Regimento Interno do TRT (órgãos, competência, substituição, sessões, correição, férias, assessores)" }],
      [
        { assunto: "Regimento Interno do TRT da prova (local)", questoes: 38, provas: 17 },
        { assunto: "Lei nº 8.112/1990", questoes: 17, provas: 9 },
      ],
    );
    expect(grupos[0]?.posicao).toBe(1);
    expect(grupos[0]?.questoes).toHaveLength(1);
  });
});
