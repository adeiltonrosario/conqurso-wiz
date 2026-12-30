import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  PERGUNTA_MAE_PENAL,
  chavePerguntaMae,
  definirPerguntaMae,
  mesclarPerguntaMae,
  modeloDaMateria,
  numeroDaReferencia,
  parsePerguntaMae,
  restaurarPerguntaMae,
  valoresConferidos,
} from "./pergunta-mae";

describe("pergunta-mãe — modelo por matéria", () => {
  it("Penal: quem/verbo/objeto/detalhe/pena", () => {
    expect(modeloDaMateria("Direito Penal").campos.map((c) => c.id)).toEqual([
      "quem",
      "verbo",
      "objeto",
      "detalhe",
      "pena",
    ]);
  });
  it("Constitucional, Processo e Administrativo têm o miolo próprio", () => {
    expect(modeloDaMateria("Direito Constitucional").id).toBe("constitucional");
    expect(modeloDaMateria("Direito Processual Civil").id).toBe("processo");
    expect(modeloDaMateria("Direito Processual Penal").id).toBe("processo");
    expect(modeloDaMateria("Direito Administrativo").id).toBe("administrativo");
    expect(modeloDaMateria("Legislação Interna").id).toBe("administrativo");
    expect(modeloDaMateria("Direito Civil").id).toBe("direito");
  });
});

describe("pergunta-mãe — preenchido só onde conferido", () => {
  it("Top 7 de Penal: 40 artigos, 346 revogado fora", () => {
    expect(Object.keys(PERGUNTA_MAE_PENAL)).toHaveLength(40);
    expect(PERGUNTA_MAE_PENAL["346"]).toBeUndefined();
    expect(PERGUNTA_MAE_PENAL["312"]?.["pena"]).toContain("2 a 12");
    expect(PERGUNTA_MAE_PENAL["316"]?.["verbo"]).toContain("EXIGIR");
    expect(PERGUNTA_MAE_PENAL["317"]?.["verbo"]).toContain("SOLICITAR");
    expect(PERGUNTA_MAE_PENAL["333"]?.["verbo"]).toContain("OFERECER");
  });
  it("art. 312 do Código Penal vem preenchido; outra matéria é lacuna", () => {
    expect(valoresConferidos("Direito Penal", "Código Penal", "Art. 312")?.["quem"]).toContain(
      "funcionário",
    );
    expect(
      valoresConferidos("Direito Constitucional", "Constituição Federal", "Art. 37"),
    ).toBeNull();
    expect(valoresConferidos("Direito Penal", "Código Penal", "Art. 121")).toBeNull();
    expect(valoresConferidos("Direito Processual Penal", "Código Penal", "Art. 312")).toBeNull();
  });
  it("número da referência preserva sufixo", () => {
    expect(numeroDaReferencia("Art. 311-A")).toBe("311-A");
    expect(numeroDaReferencia("Artigo 37")).toBe("37");
  });
});

describe("pergunta-mãe — alteração do dono e lápide", () => {
  it("restaurar grava lápide e a fusão não ressuscita", () => {
    const chave = chavePerguntaMae("Direito Penal", "Código Penal", "Art. 312");
    const editado = definirPerguntaMae({}, chave, { verbo: "pegar" }, 100);
    const restaurado = restaurarPerguntaMae(editado, chave, 200);
    const fundido = mesclarPerguntaMae(restaurado, editado);
    expect(fundido[chave]?.apagado).toBe(true);
    const deVolta = mesclarPerguntaMae(editado, restaurado);
    expect(deVolta[chave]?.apagado).toBe(true);
  });
  it("parse descarta registro malformado", () => {
    expect(parsePerguntaMae('{"a":{"valores":{"quem":1},"atualizadoEm":1}}')).toEqual({});
    expect(parsePerguntaMae(null)).toEqual({});
  });
});

describe("pergunta-mãe — conta e sem IA ao tocar", () => {
  it("chave própria na sincronização e em estado_estudo", () => {
    const sync = readFileSync(new URL("./sync.ts", import.meta.url), "utf8");
    const funcoes = readFileSync(new URL("./sync.functions.ts", import.meta.url), "utf8");
    expect(sync).toContain('"pergunta-mae"');
    expect(funcoes).toContain('"pergunta-mae"');
  });
  it("componente não chama IA", () => {
    const comp = readFileSync(
      new URL("../components/PerguntaMaeArtigo.tsx", import.meta.url),
      "utf8",
    );
    expect(comp).not.toMatch(/ai\.functions|gerar|invoke|fetch\(/i);
    expect(comp).toContain("Pergunta-mãe — leitura guiada");
    expect(comp).toContain("Resgate sem olhar");
    expect(comp).toContain("Restaurar padrão");
    expect(comp).toContain("(alterado pelo senhor)");
  });
});
