import { describe, expect, it } from "vitest";
import {
  finalizarDiaEstudo,
  progressoDiaEstudo,
  type EstudoEdital,
} from "./plano-edital";

const estudo = {
  id: "estudo-fcc-08",
  banca: "FCC",
  cargo: { nome: "Técnico Judiciário — Área Administrativa" },
  materias: [],
  horasLiquidas: 2,
  plano: [
    {
      data: "2026-12-19",
      revisaoCurta: false,
      blocos: [
        { tipo: "Aprender", materia: "Língua Portuguesa", minutos: 30 },
        { tipo: "Praticar", materia: "Língua Portuguesa", minutos: 30 },
        { tipo: "Fixar", materia: "Língua Portuguesa", minutos: 30 },
        { tipo: "Gravar", materia: "Língua Portuguesa", minutos: 30 },
      ],
    },
  ],
  feitos: {},
} as unknown as EstudoEdital;

describe("Finalizar estudo do estudo ativo (FCC/Cebraspe)", () => {
  it("marca e desmarca só os blocos de hoje deste estudo", () => {
    expect(progressoDiaEstudo(estudo, "2026-12-19")).toEqual({
      feitas: 0,
      total: 4,
      concluido: false,
    });
    const feito = finalizarDiaEstudo(estudo, "2026-12-19");
    expect(progressoDiaEstudo(feito, "2026-12-19")).toEqual({
      feitas: 4,
      total: 4,
      concluido: true,
    });
    expect(progressoDiaEstudo(finalizarDiaEstudo(feito, "2026-12-19"), "2026-12-19").concluido).toBe(false);
    expect(finalizarDiaEstudo(estudo, "2030-01-01")).toBe(estudo);
  });
});
