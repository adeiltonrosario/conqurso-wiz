import { describe, expect, it } from "vitest";
import {
  alternativaExibida,
  chaveAlternativaColada,
  definirAlternativaColada,
  parseAlternativasColadas,
  removerAlternativaColada,
  validarAlternativaColada,
  type AlternativasColadas,
} from "./alternativas-coladas";

const item = {
  materia: "Língua Portuguesa",
  lei: "Edital 2027, Anexo VIII — Bloco I, item 1",
  artigo: "Interpretação de Textos",
};
const linha = { prova: "2018", questao: "Q06" };

describe("alternativas-coladas (colar, salvar na nuvem, editar, apagar)", () => {
  it("chave estável identifica a linha: matéria + lei + artigo + prova + questão", () => {
    const chave = chaveAlternativaColada(item, linha);
    expect(chave).toBe(
      "Língua Portuguesa|Edital 2027, Anexo VIII — Bloco I, item 1|Interpretação de Textos|2018|Q06",
    );
    // Mesma linha, mesma chave; questão ou matéria diferente, chave diferente.
    expect(chaveAlternativaColada(item, linha)).toBe(chave);
    expect(chaveAlternativaColada(item, { prova: "2018", questao: "Q07" })).not.toBe(chave);
    expect(chaveAlternativaColada({ ...item, materia: "Atualidades" }, linha)).not.toBe(chave);
    expect(chaveAlternativaColada(item, { prova: "2021", questao: "Q06" })).not.toBe(chave);
  });

  it("valida o texto colado: vazio não salva", () => {
    expect(validarAlternativaColada("  ")).toMatch(/cole/i);
    expect(validarAlternativaColada("Texto da alternativa")).toBeNull();
  });

  it("salvar grava aparando espaços e carimbando a data; editar substitui a mesma linha", () => {
    const chave = chaveAlternativaColada(item, linha);
    let mapa: AlternativasColadas = {};
    mapa = definirAlternativaColada(mapa, chave, "  Primeira versão  ", 1000);
    expect(mapa[chave]).toEqual({ texto: "Primeira versão", atualizadoEm: 1000 });
    mapa = definirAlternativaColada(mapa, chave, "Versão corrigida", 2000);
    expect(Object.keys(mapa)).toHaveLength(1);
    expect(mapa[chave]).toEqual({ texto: "Versão corrigida", atualizadoEm: 2000 });
  });

  it("apagar remove só a linha apagada e não muta o mapa original", () => {
    const chaveA = chaveAlternativaColada(item, linha);
    const chaveB = chaveAlternativaColada(item, { prova: "2021", questao: "Q06" });
    const mapa = definirAlternativaColada(
      definirAlternativaColada({}, chaveA, "A", 1000),
      chaveB,
      "B",
      1000,
    );
    const semA = removerAlternativaColada(mapa, chaveA);
    expect(semA[chaveA]).toBeUndefined();
    expect(semA[chaveB]?.texto).toBe("B");
    expect(mapa[chaveA]?.texto).toBe("A");
    expect(removerAlternativaColada(mapa, "inexistente")).toEqual(mapa);
  });

  it("texto colado pelo dono tem prioridade sobre a transcrição automática", () => {
    const automatica = { texto: "Transcrição do acervo", origem: "exemplo do assunto — X" };
    expect(alternativaExibida({ texto: "Colado por ele", atualizadoEm: 1 }, automatica)).toEqual({
      texto: "Colado por ele",
      origem: null,
      colada: true,
    });
    expect(alternativaExibida(undefined, automatica)).toEqual({ ...automatica, colada: false });
    expect(alternativaExibida(undefined, null)).toBeNull();
    expect(alternativaExibida({ texto: "  ", atualizadoEm: 1 }, automatica)).toEqual({
      ...automatica,
      colada: false,
    });
  });

  it("parse do gravado descarta registros malformados (ida e volta da nuvem)", () => {
    const chave = chaveAlternativaColada(item, linha);
    const mapa = definirAlternativaColada({}, chave, "Texto salvo", 1234);
    expect(parseAlternativasColadas(JSON.stringify(mapa))).toEqual(mapa);
    expect(parseAlternativasColadas(null)).toEqual({});
    expect(parseAlternativasColadas("não é json")).toEqual({});
    expect(parseAlternativasColadas("[]")).toEqual({});
    expect(
      parseAlternativasColadas(
        JSON.stringify({
          boa: { texto: "ok", atualizadoEm: 1 },
          semTexto: { atualizadoEm: 1 },
          vazia: { texto: "  ", atualizadoEm: 1 },
          semData: { texto: "ok" },
        }),
      ),
    ).toEqual({ boa: { texto: "ok", atualizadoEm: 1 } });
  });
});
