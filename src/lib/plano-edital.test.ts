import { describe, expect, it } from "vitest";
import {
  compactarEstudosJson,
  criarEstudo,
  parseEstudos,
  salvarEstudos,
  serializarEstudos,
} from "./plano-edital";
import type { EditalLido } from "./leitor-edital";

const edital = {
  concurso: "Policial Penal PE",
  banca: "Cebraspe",
  vagas: "700",
  dataProva: "21/03/2027",
  turno: "tarde",
  duracao: "4h30",
  cidadeProva: null,
  questoes: 60,
  alternativas: 5,
  discursiva: "redacao",
  inscricoesAte: "04/01/2027",
  taxa: "R$ 250",
  taxaAte: "06/01/2027",
  cargos: [],
  materias: [],
  semGaveta: [],
} as unknown as EditalLido;

const cargo = { id: "c1", nome: "Policial Penal do Estado" } as never;
const materias = [
  { nome: "Execução Penal", topicos: [] },
  { nome: "Direito Penal", topicos: [] },
] as never[];

describe("plano de outra banca cria e inicia sem estourar o armazenamento", () => {
  it("guardado compacto: sem o plano inteiro, leitura remonta os dias", () => {
    const estudo = criarEstudo(edital, cargo, materias, 3, "2026-12-19");
    expect(estudo.plano.length).toBeGreaterThan(80);
    const json = serializarEstudos([estudo]);
    expect(json).not.toContain('"blocos"');
    expect(json.length).toBeLessThan(JSON.stringify([estudo]).length / 3);
    const lidos = parseEstudos(json);
    expect(lidos).toHaveLength(1);
    expect(lidos[0]!.plano).toEqual(estudo.plano);
    expect(lidos[0]!.planoInicio).toBe("2026-12-19");
  });

  it("JSON antigo da nuvem (com plano) compacta e continua legível", () => {
    const estudo = criarEstudo(edital, cargo, materias, 2, "2026-12-19");
    const antigo = JSON.stringify([estudo]);
    const compacto = compactarEstudosJson(antigo);
    expect(compacto.length).toBeLessThan(antigo.length / 3);
    expect(parseEstudos(compacto)[0]!.plano).toEqual(estudo.plano);
  });

  it("armazenamento cheio: salvarEstudos retorna false, sem fingir sucesso", () => {
    const estudo = criarEstudo(edital, cargo, materias, 2, "2026-12-19");
    const janela = globalThis as { window?: unknown };
    const anterior = janela.window;
    janela.window = {
      localStorage: {
        setItem() {
          throw new Error("QuotaExceededError");
        },
        getItem: () => null,
      },
      dispatchEvent: () => true,
    };
    try {
      expect(salvarEstudos([estudo])).toBe(false);
    } finally {
      janela.window = anterior;
    }
  });
});
