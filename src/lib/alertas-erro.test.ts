import { describe, expect, it } from "vitest";
import {
  chaveAlertaPar,
  chaveAlertaQuestao,
  definirAlertaErro,
  parseAlertasErro,
  removerAlertaErro,
  textoAlertaErro,
  validarAlertaErro,
  type AlertasErro,
} from "./alertas-erro";

describe("alertas-erro (alerta do meu erro acima da questão)", () => {
  it("chave do par é a mesma para original e variantes (sem a versão)", () => {
    const chave = chaveAlertaPar("par-f1", 1, "Q1");
    expect(chave).toBe("par-f1:1:Q1");
    // Outra questão do mesmo par e outro par têm chave diferente.
    expect(chaveAlertaPar("par-f1", 1, "Q2")).not.toBe(chave);
    expect(chaveAlertaPar("par-f1", 2, "Q1")).not.toBe(chave);
    expect(chaveAlertaPar("par-f2", 1, "Q1")).not.toBe(chave);
  });

  it("questão de par na revisão volta para a chave do par (tira a variante)", () => {
    // Id gravado na revisão: prefixo:par:versão (Q1 original, Q1-a variante).
    expect(chaveAlertaQuestao("par-f1:1:Q1")).toBe(chaveAlertaPar("par-f1", 1, "Q1"));
    expect(chaveAlertaQuestao("par-f1:1:Q1-a")).toBe(chaveAlertaPar("par-f1", 1, "Q1"));
    expect(chaveAlertaQuestao("par-f1:1:Q1-b")).toBe(chaveAlertaPar("par-f1", 1, "Q1"));
  });

  it("questão solta usa o id; sem id, o enunciado normalizado", () => {
    expect(chaveAlertaQuestao("muse-123")).toBe("q:muse-123");
    expect(chaveAlertaQuestao("muse-123")).toBe(chaveAlertaQuestao("muse-123"));
    expect(chaveAlertaQuestao("muse-124")).not.toBe(chaveAlertaQuestao("muse-123"));
    expect(chaveAlertaQuestao("", "  Qual é a   tese? ")).toBe(
      chaveAlertaQuestao(undefined, "qual é a tese?"),
    );
  });

  it("valida: peladinha e onde olhar vazios não salva; um dos dois basta", () => {
    expect(validarAlertaErro("  ", "")).toMatch(/peladinha/i);
    expect(validarAlertaErro("Confundi a tese", "")).toBeNull();
    expect(validarAlertaErro("", "Na conclusão")).toBeNull();
  });

  it("salvar grava aparando espaços e carimbando; editar substitui a mesma questão", () => {
    const chave = chaveAlertaPar("par-f1", 1, "Q1");
    let mapa: AlertasErro = {};
    mapa = definirAlertaErro(mapa, chave, "  Confundi a tese  ", " Depois do mas ", 1000);
    expect(mapa[chave]).toEqual({
      peladinha: "Confundi a tese",
      ondeOlhar: "Depois do mas",
      atualizadoEm: 1000,
    });
    mapa = definirAlertaErro(mapa, chave, "Outra peladinha", "Na conclusão", 2000);
    expect(Object.keys(mapa)).toHaveLength(1);
    expect(mapa[chave]?.peladinha).toBe("Outra peladinha");
  });

  it("apagar remove só o alerta apagado e não muta o mapa original", () => {
    const chaveA = chaveAlertaQuestao("a");
    const chaveB = chaveAlertaQuestao("b");
    const mapa = definirAlertaErro(
      definirAlertaErro({}, chaveA, "A", "", 1000),
      chaveB,
      "B",
      "",
      1000,
    );
    const semA = removerAlertaErro(mapa, chaveA);
    expect(semA[chaveA]).toBeUndefined();
    expect(semA[chaveB]?.peladinha).toBe("B");
    expect(mapa[chaveA]?.peladinha).toBe("A");
    expect(removerAlertaErro(mapa, "inexistente")).toEqual(mapa);
  });

  it("texto do alerta acima da questão: Da última vez + Olhe aqui", () => {
    expect(
      textoAlertaErro({
        peladinha: "confundi a tese com a ideia derrubada",
        ondeOlhar: "na conclusão, depois do mas",
        atualizadoEm: 1,
      }),
    ).toBe(
      "⚠️ Da última vez: confundi a tese com a ideia derrubada. Olhe aqui: na conclusão, depois do mas.",
    );
    expect(textoAlertaErro({ peladinha: "só a peladinha", ondeOlhar: "", atualizadoEm: 1 })).toBe(
      "⚠️ Da última vez: só a peladinha.",
    );
    expect(textoAlertaErro({ peladinha: "", ondeOlhar: "só onde olhar", atualizadoEm: 1 })).toBe(
      "⚠️ Olhe aqui: só onde olhar.",
    );
    expect(textoAlertaErro(undefined)).toBeNull();
    expect(textoAlertaErro({ peladinha: " ", ondeOlhar: "", atualizadoEm: 1 })).toBeNull();
  });

  it("parse do gravado descarta registros malformados (ida e volta da nuvem)", () => {
    const chave = chaveAlertaPar("par-f1", 1, "Q1");
    const mapa = definirAlertaErro({}, chave, "Peladinha", "Onde olhar", 1234);
    expect(parseAlertasErro(JSON.stringify(mapa))).toEqual(mapa);
    expect(parseAlertasErro(null)).toEqual({});
    expect(parseAlertasErro("não é json")).toEqual({});
    expect(parseAlertasErro("[]")).toEqual({});
    expect(
      parseAlertasErro(
        JSON.stringify({
          boa: { peladinha: "ok", ondeOlhar: "", atualizadoEm: 1 },
          vazia: { peladinha: " ", ondeOlhar: "", atualizadoEm: 1 },
          semData: { peladinha: "ok", ondeOlhar: "" },
          semCampos: { atualizadoEm: 1 },
        }),
      ),
    ).toEqual({ boa: { peladinha: "ok", ondeOlhar: "", atualizadoEm: 1 } });
  });
});
