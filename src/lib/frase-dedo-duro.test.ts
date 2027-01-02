import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  FRASES_DEDO_DURO_PENAL,
  FRASES_DEDO_DURO_CPP,
  FRASES_DEDO_DURO_CPC,
  FRASES_DEDO_DURO_CF,
  FRASES_DEDO_DURO_LEI_8429,
  FRASES_DEDO_DURO_LEI_10261,
  FRASES_DEDO_DURO_JECRIM_9099,
  FRASES_DEDO_DURO_JECIVEL_9099,
  FRASES_DEDO_DURO_JEFP_12153,
  chaveFraseDedoDuro,
  definirFraseDedoDuro,
  fraseConferida,
  mesclarFraseDedoDuro,
  parseFraseDedoDuro,
  restaurarFraseDedoDuro,
} from "./frase-dedo-duro";

describe("frase do dedo-duro — preenchida só onde montada", () => {
  it("Top 7 de Penal: 40 frases, 346 revogado fora", () => {
    expect(Object.keys(FRASES_DEDO_DURO_PENAL)).toHaveLength(40);
    expect(FRASES_DEDO_DURO_PENAL["346"]).toBeUndefined();
    expect(FRASES_DEDO_DURO_PENAL["296"]).toBe("FAFASELO alterou 296 sinais da sexta parte");
    expect(FRASES_DEDO_DURO_PENAL["316"]).toContain("exigiu 316");
    expect(FRASES_DEDO_DURO_PENAL["333"]).toContain("corrupção ativa");
  });
  it("art. 296 e 312 abrem preenchidos na forma real do texto salvo", () => {
    // Nome cru do PDF oficial e nome do catálogo são a mesma lei.
    for (const lei of [
      "DECRETO-LEI Nº 2.848, DE 7 DE DEZEMBRO DE 1940",
      "CÓDIGO PENAL",
      "Código Penal (DL 2.848/1940)",
    ]) {
      expect(fraseConferida("Direito Penal", lei, "Art. 296")).toContain("FAFASELO");
      expect(fraseConferida("Direito Penal", lei, "Art. 312")).toContain("FUPOAPDE");
    }
  });
  it("outra lei, outra matéria e revogado são lacuna, nunca frase de outra lei", () => {
    expect(fraseConferida("Direito Penal", "CÓDIGO DE PROCESSO PENAL", "Art. 312")).toBeNull();
    expect(fraseConferida("Direito Processual Penal", "Código Penal", "Art. 312")).toBeNull();
    expect(fraseConferida("Direito Constitucional", "Constituição Federal", "Art. 1º")).toBeNull();
    expect(fraseConferida("Direito Penal", "Código Penal", "Art. 121")).toBeNull();
    expect(fraseConferida("Direito Penal", "Código Penal", "Art. 312", true)).toBeNull();
  });
});

describe("frase do dedo-duro — alteração do dono e lápide", () => {
  it("chave casa pela identidade da lei em qualquer forma do nome", () => {
    expect(
      chaveFraseDedoDuro(
        "Direito Penal",
        "DECRETO-LEI Nº 2.848, DE 7 DE DEZEMBRO DE 1940",
        "Art. 296",
      ),
    ).toBe(chaveFraseDedoDuro("Direito Penal", "Código Penal", "Art. 296"));
  });
  it("restaurar grava lápide e a fusão não ressuscita", () => {
    const chave = chaveFraseDedoDuro("Direito Penal", "Código Penal", "Art. 296");
    const editado = definirFraseDedoDuro({}, chave, "minha frase", 100);
    const restaurado = restaurarFraseDedoDuro(editado, chave, 200);
    expect(mesclarFraseDedoDuro(restaurado, editado)[chave]?.apagado).toBe(true);
    expect(mesclarFraseDedoDuro(editado, restaurado)[chave]?.apagado).toBe(true);
  });
  it("parse descarta registro malformado", () => {
    expect(parseFraseDedoDuro('{"a":{"frase":1,"atualizadoEm":1}}')).toEqual({});
    expect(parseFraseDedoDuro(null)).toEqual({});
  });
});

describe("frase do dedo-duro — conta, cabeçalho e sem IA ao tocar", () => {
  it("chave própria na sincronização e em estado_estudo", () => {
    const sync = readFileSync(new URL("./sync.ts", import.meta.url), "utf8");
    const funcoes = readFileSync(new URL("./sync.functions.ts", import.meta.url), "utf8");
    expect(sync).toContain('"frase-dedo-duro"');
    expect(funcoes).toContain('"frase-dedo-duro"');
  });
  it("componente não chama IA, não dispara o cartão e nomeia a lacuna", () => {
    const comp = readFileSync(
      new URL("../components/FraseDedoDuroArtigo.tsx", import.meta.url),
      "utf8",
    );
    expect(comp).not.toMatch(/ai\.functions|gerar|invoke|fetch\(/i);
    expect(comp).toContain("stopPropagation");
    expect(comp).toContain("Frase do dedo-duro ainda não montada — tocar para escrever");
    expect(comp).toContain("(alterado pelo senhor)");
    expect(comp).toContain("Restaurar padrão");
    expect(comp).toContain("#fef9c3");
    expect(comp).toContain("#713f12");
  });
  it("faixa entra no cabeçalho do artigo com a identidade da lei", () => {
    const lei = readFileSync(new URL("../components/LeiIntegral.tsx", import.meta.url), "utf8");
    expect(lei).toContain("<FraseDedoDuroArtigo");
    expect(lei).toContain("lei={identidadeLei}");
  });
});
describe("frase do dedo-duro — CPP, CPC, Constitucional e Administrativo", () => {
  it("113 frases novas contadas, revogado fora", () => {
    const total = [FRASES_DEDO_DURO_CPP, FRASES_DEDO_DURO_JECRIM_9099, FRASES_DEDO_DURO_CPC, FRASES_DEDO_DURO_JECIVEL_9099, FRASES_DEDO_DURO_JEFP_12153, FRASES_DEDO_DURO_CF, FRASES_DEDO_DURO_LEI_8429, FRASES_DEDO_DURO_LEI_10261].reduce((n, m) => n + Object.keys(m).length, 0);
    expect(total).toBe(113);
    expect(FRASES_DEDO_DURO_LEI_8429["15"]).toBeUndefined();
  });
  it("um artigo de cada matéria abre preenchido com nome cru de PDF", () => {
    expect(fraseConferida("Direito Processual Penal", "DECRETO-LEI Nº 3.689, DE 3 DE OUTUBRO DE 1941", "Art. 368")).toContain("ROGATORIA");
    expect(fraseConferida("Direito Processual Civil", "LEI Nº 13.105, DE 16 DE MARÇO DE 2015", "Art. 311")).toContain("TUTELAEVIDENCIA");
    expect(fraseConferida("Direito Constitucional", "CONSTITUIÇÃO DA REPÚBLICA FEDERATIVA DO BRASIL DE 1988", "Art. 37")).toContain("ADMINISTRAPUBLICA");
    expect(fraseConferida("Direito Administrativo", "LEI Nº 8.429, DE 2 DE JUNHO DE 1992", "Art. 9º")).toContain("ENRIQUECIMENTO");
    expect(fraseConferida("Direito Administrativo", "LEI Nº 10.261, DE 28 DE OUTUBRO DE 1968", "Art. 266")).toContain("AFASTAPREVENTIVO");
  });
  it("lei vizinha não vaza: CPP ≠ CP ≠ CPC, 9.099 civil ≠ penal", () => {
    expect(fraseConferida("Direito Penal", "CÓDIGO DE PROCESSO PENAL", "Art. 368")).toBeNull();
    expect(fraseConferida("Direito Processual Penal", "Código Penal", "Art. 296")).toBeNull();
    expect(fraseConferida("Direito Processual Civil", "CÓDIGO DE PROCESSO PENAL", "Art. 311")).toBeNull();
    expect(fraseConferida("Direito Processual Penal", "Lei 9.099/1995", "Art. 3º")).toBeNull();
    expect(fraseConferida("Direito Processual Civil", "Lei 9.099/1995", "Art. 60")).toBeNull();
    expect(fraseConferida("Direito Processual Penal", "Lei 9.099/1995", "Art. 60")).toContain("CONEXAOJECRIM");
    expect(fraseConferida("Direito Processual Civil", "Lei 9.099/1995", "Art. 3º")).toContain("DESPEJOPOSSESSORIA");
    expect(fraseConferida("Direito Administrativo", "Lei 8.429/1992", "Art. 266")).toBeNull();
    expect(fraseConferida("Direito Processual Civil", "Código de Processo Civil", "Art. 1.026")).toContain("EMBARGOPROTELATORIO");
    expect(fraseConferida("Direito Administrativo", "Lei 10.261/1968", "Art. 267-B")).toContain("RECONHECEFATOS");
  });
});
