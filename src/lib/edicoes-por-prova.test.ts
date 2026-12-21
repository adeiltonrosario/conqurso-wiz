import { describe, expect, it } from "vitest";
import {
  chaveEdicaoPorProva,
  definirEdicaoPorProva,
  parseEdicoesPorProva,
  mesclarEdicoesPorProva,
  removerEdicaoPorProva,
  textoExibidoPorProva,
  validarEdicaoPorProva,
} from "./edicoes-por-prova";
import { readFileSync } from "node:fs";

describe("edições das colunas Por prova (pedido 20/12/2026)", () => {
  it("chave junta linha e campo, sem misturar colunas", () => {
    expect(chaveEdicaoPorProva("Mat|Lei|Art|Prova|Q52", "comando")).toBe(
      "Mat|Lei|Art|Prova|Q52|comando",
    );
    expect(chaveEdicaoPorProva("Mat|Lei|Art|Prova|Q52", "artigo-assunto")).not.toBe(
      chaveEdicaoPorProva("Mat|Lei|Art|Prova|Q52", "comando"),
    );
  });

  it("texto do dono tem prioridade; apagar volta o original", () => {
    let mapa = definirEdicaoPorProva({}, "linha|comando", "  comando dele  ", 1);
    expect(textoExibidoPorProva(mapa["linha|comando"], "automático")).toEqual({
      texto: "comando dele",
      editado: true,
    });
    mapa = removerEdicaoPorProva(mapa, "linha|comando", 2);
    expect(textoExibidoPorProva(mapa["linha|comando"], "automático")).toEqual({
      texto: "automático",
      editado: false,
    });
    expect(textoExibidoPorProva(undefined, null)).toBeNull();
  });

  it("apagar não ressuscita da nuvem: lápide mais nova manda na fusão", () => {
    const nuvem = definirEdicaoPorProva({}, "linha|comando", "texto dele", 1);
    const aparelho = removerEdicaoPorProva(nuvem, "linha|comando", 5);
    const fundido = mesclarEdicoesPorProva(aparelho, nuvem);
    expect(textoExibidoPorProva(fundido["linha|comando"], "automático")).toEqual({
      texto: "automático",
      editado: false,
    });
    // E edição mais nova na nuvem continua mandando.
    const nuvemNova = definirEdicaoPorProva({}, "linha|comando", "novo", 9);
    expect(mesclarEdicoesPorProva(aparelho, nuvemNova)["linha|comando"]?.texto).toBe("novo");
    const sync = readFileSync("src/lib/sync.ts", "utf8");
    expect(sync).toContain("mesclarEdicoesPorProva");
    expect(sync).toContain("liberarEspacoLocal");
    const leituras = readFileSync("src/lib/leituras.ts", "utf8");
    expect(leituras).toContain("slice(0, 1500)");
  });

  it("valida vazio e descarta registro malformado da nuvem", () => {
    expect(validarEdicaoPorProva("  ")).toBeTruthy();
    expect(validarEdicaoPorProva("ok")).toBeNull();
    expect(
      parseEdicoesPorProva(
        JSON.stringify({ a: { texto: "x", atualizadoEm: 1 }, b: { texto: "" }, c: 3 }),
      ),
    ).toEqual({ a: { texto: "x", atualizadoEm: 1 } });
    expect(parseEdicoesPorProva("não-json")).toEqual({});
  });

  it("sincroniza na nuvem da conta e as duas tabelas editam as colunas", () => {
    const sync = readFileSync("src/lib/sync.ts", "utf8");
    const funcoes = readFileSync("src/lib/sync.functions.ts", "utf8");
    expect(sync).toContain('"edicoes-por-prova"');
    expect(funcoes).toContain('"edicoes-por-prova"');
    for (const arquivo of ["src/components/GuiaTop7.tsx", "src/components/EstudoComoTjSp.tsx"]) {
      const fonte = readFileSync(arquivo, "utf8");
      for (const campo of ["artigo-assunto", "comando", "o-que-foi-cobrado"]) {
        expect(fonte, `${arquivo} ${campo}`).toContain(`campo="${campo}"`);
      }
    }
  });
});
