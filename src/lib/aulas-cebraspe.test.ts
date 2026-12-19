import { describe, expect, it } from "vitest";
import { AULA_CEBRASPE_1, ehBancaCebraspe } from "./aulas-cebraspe";
describe("aula Cebraspe", () => {
  it("só banca Cebraspe", () => { expect(ehBancaCebraspe("CEBRASPE")).toBe(true); expect(ehBancaCebraspe("VUNESP")).toBe(false); expect(ehBancaCebraspe("FCC")).toBe(false); });
  it("áudio destino public/aulas", () => { expect(AULA_CEBRASPE_1.audio).toBe("/aulas/aula-cebraspe-1-conectivos-e-reescrita-voz-aria.mp3"); });
});
