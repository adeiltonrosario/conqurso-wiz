import { describe, expect, it } from "vitest";
import { leiturasDoEstudo, questoesReforcoLeitura } from "./reforco-leitura-estudo";
import type { Leitura } from "./leituras";

const leitura = (over: Partial<Leitura>): Leitura => ({
  id: "x",
  materia: "Execução Penal",
  capitulo: "Lei de Execução Penal",
  baseLegal: "Lei nº 7.210/1984",
  resumo: "",
  lidoEm: 1,
  questoesGeradas: 0,
  focos: [],
  ...over,
});

describe("reforço das leis que você leu (FCC/Cebraspe)", () => {
  it("leitura de outro estudo/banca não mistura", () => {
    const lista = [
      leitura({ id: "a", banca: "Cebraspe", estudoId: "penal" }),
      leitura({ id: "b", banca: "FCC", estudoId: "trt08" }),
      leitura({ id: "c" }),
    ];
    expect(leiturasDoEstudo(lista, "Cebraspe", "penal").map((l) => l.id)).toEqual(["a"]);
    expect(leiturasDoEstudo(lista, "FCC", "trt08").map((l) => l.id)).toEqual(["b"]);
  });

  it("reforço só com questões reais da matéria lida, até 5, sem repetir", () => {
    const questoes = [
      { id: "1", materia: "Execução Penal" },
      { id: "1", materia: "Execução Penal" },
      { id: "2", materia: "Direito Penal" },
      { id: "3", materia: "Língua Portuguesa" },
      ...Array.from({ length: 6 }, (_, i) => ({ id: `e${i}`, materia: "Execução Penal" })),
    ];
    const reforco = questoesReforcoLeitura(leitura({}), questoes);
    expect(reforco).toHaveLength(5);
    expect(new Set(reforco.map((q) => q.id)).size).toBe(5);
    expect(reforco.every((q) => q.materia !== "Língua Portuguesa")).toBe(true);
  });
});
