import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Questao } from "./ai.functions";
import { provasDoBanco, questoesDaProva } from "./prova-local";

function questao(parcial: Partial<Questao> & { id: string }): Questao {
  return {
    banca: "VUNESP",
    grupo: "Conhecimento Geral",
    materia: "Língua Portuguesa",
    enunciado: "Enunciado da questão.",
    alternativas: [
      { letra: "A", texto: "Alt A", correta: true, explicacao: "" },
      { letra: "B", texto: "Alt B", correta: false, explicacao: "" },
    ],
    explicacao: "",
    ...parcial,
  };
}

const BANCO: Questao[] = [
  questao({ id: "1", prova: "Escrevente TJ SP 2025", numero: 2 }),
  questao({ id: "2", prova: "Escrevente TJ SP 2025", numero: 1, materia: "Direito Penal" }),
  questao({ id: "3", prova: "Escrevente TJ SP 2024", numero: 1 }),
  questao({ id: "4" }), // sem prova de origem: não entra na lista
  questao({
    id: "5",
    prova: "Escrevente TJ SP 2024",
    numero: 2,
    alternativas: [
      { letra: "A", texto: "Alt A", correta: false, explicacao: "" },
      { letra: "B", texto: "Alt B", correta: false, explicacao: "" },
    ],
  }),
];

describe("Prova interativa VUNESP — tocar na prova abre a prova (23/12/2026)", () => {
  it("agrupa as provas do banco com contagem e gabarito", () => {
    const provas = provasDoBanco(BANCO);
    expect(provas.map((p) => p.nome)).toEqual([
      "Escrevente TJ SP 2024",
      "Escrevente TJ SP 2025",
    ]);
    expect(provas[0]!.questoes).toHaveLength(2);
    expect(provas[0]!.comGabarito).toBe(1);
    expect(provas[1]!.comGabarito).toBe(2);
  });

  it("abre as questões da prova tocada, na ordem da prova", () => {
    expect(questoesDaProva(BANCO, "Escrevente TJ SP 2025").map((q) => q.id)).toEqual([
      "2",
      "1",
    ]);
    expect(questoesDaProva(BANCO, null)).toEqual([]);
    expect(questoesDaProva(BANCO, "Prova que não existe")).toEqual([]);
  });

  it("na tela, a lista de provas é botão que abre — não texto parado", () => {
    const tela = readFileSync(
      join(process.cwd(), "src/routes/_authenticated/prova-interativa.tsx"),
      "utf8",
    );
    expect(tela).toContain("Provas reais deste acervo — toque para fazer a prova");
    expect(tela).toContain("onClick={() => abrirProva(p.chave)}");
    expect(tela).toContain('id="prova-aberta"');
    expect(tela).toContain("Trocar de prova");
    expect(tela).toContain("questoes={questoesProvaAberta}");
    // A lista antiga, só com o nome sem abrir, saiu.
    expect(tela).not.toContain("Provas no banco:");
  });
});
