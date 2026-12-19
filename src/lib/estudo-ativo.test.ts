import { describe, expect, it } from "vitest";
import { estudoDoSeletor, modoHoje, nomeBancaCanonico } from "./estudo-ativo";
import type { EstudoEdital } from "./plano-edital";

function estudo(banca: string, nome: string, dataProva: string): EstudoEdital {
  return {
    id: nome,
    criadoEm: 0,
    concurso: null,
    banca,
    vagas: null,
    dataProva,
    turno: null,
    duracao: null,
    cidadeProva: null,
    questoes: 60,
    alternativas: 5,
    discursiva: "redacao",
    inscricoesAte: null,
    taxa: null,
    taxaAte: null,
    cargo: { id: nome, nome } as EstudoEdital["cargo"],
    materias: [],
    horasLiquidas: 2,
    plano: [],
    feitos: {},
  };
}

const ESTUDOS = [
  estudo("Cebraspe", "Agente de Polícia", "07/03/2027"),
  estudo("Cebraspe", "Policial Penal do Estado", "21/03/2027"),
  estudo("FCC", "Técnico Judiciário – Área Administrativa", "16/05/2027"),
];

describe("estudo ativo da tela Hoje", () => {
  it("banca unica normalizada e Policial Penal casa", () => {
    expect(nomeBancaCanonico("CEBRASPE")).toBe("Cebraspe");
    expect(nomeBancaCanonico("CESPE/CEBRASPE")).toBe("Cebraspe");
    expect(estudoDoSeletor(ESTUDOS, "Cebraspe", "Policial Penal do Estado")?.dataProva).toBe("21/03/2027");
  });

  it("AGENTE DE POLÍCIA/CEBRASPE do seletor casa com o estudo salvo", () => {
    const e = estudoDoSeletor(ESTUDOS, "CEBRASPE", "AGENTE DE POLÍCIA");
    expect(e?.cargo.nome).toBe("Agente de Polícia");
    expect(e?.dataProva).toBe("07/03/2027");
    expect(modoHoje(ESTUDOS, "CEBRASPE", "AGENTE DE POLÍCIA").modo).toBe("estudo");
  });

  it("Policial Penal não mistura com Agente na mesma banca", () => {
    expect(estudoDoSeletor(ESTUDOS, "CESPE/CEBRASPE", "POLICIAL PENAL")?.dataProva).toBe(
      "21/03/2027",
    );
  });

  it("só banca Cebraspe, sem cargo: não adivinha entre dois estudos", () => {
    expect(estudoDoSeletor(ESTUDOS, "CEBRASPE", "")).toBeNull();
    expect(modoHoje(ESTUDOS, "CEBRASPE", "").modo).toBe("sem-estudo");
  });

  it("voltar para VUNESP/Escrevente restaura o TJ SP", () => {
    expect(modoHoje(ESTUDOS, "VUNESP", "ESCREVENTE TÉCNICO JUDICIÁRIO").modo).toBe("tj-sp");
    expect(modoHoje(ESTUDOS, "", "").modo).toBe("tj-sp");
  });

  it("banca sem estudo salvo não mostra o plano VUNESP", () => {
    expect(modoHoje(ESTUDOS, "FGV", "ANALISTA").modo).toBe("sem-estudo");
  });
});

import { telaBloqueadaParaEstudoAtivo } from "./estudo-ativo";
describe("anti-vazamento de banca", () => {
  it("com estudo Cebraspe ativo, telas do TJ SP ficam bloqueadas", () => {
    for (const rota of ["/leis", "/questoes", "/prova-interativa", "/analise-padroes", "/direto-ao-ponto", "/revisao", "/redacao"])
      expect(telaBloqueadaParaEstudoAtivo(rota, "estudo")).toBe(true);
    expect(telaBloqueadaParaEstudoAtivo("/trilha", "estudo")).toBe(false);
    expect(telaBloqueadaParaEstudoAtivo("/editais", "estudo")).toBe(false);
    expect(telaBloqueadaParaEstudoAtivo("/leis", "tj-sp")).toBe(false);
  });
});

import { nomesUnicos, opcaoDoValor } from "./estudo-ativo";
describe("seletor sem duplicar cargo/banca", () => {
  it("AGENTE DE POLÍCIA e Agente de Polícia viram um só, grafia legível", () => {
    expect(nomesUnicos(["AGENTE DE POLÍCIA", "Policial Penal do Estado", "Agente de Polícia"]))
      .toEqual(["Agente de Polícia", "Policial Penal do Estado"]);
    expect(nomesUnicos(["CEBRASPE", "Cebraspe", "CESPE/CEBRASPE"].map(nomeBancaCanonico))).toEqual(["Cebraspe"]);
    expect(opcaoDoValor(["Agente de Polícia"], "AGENTE DE POLICIA")).toBe("Agente de Polícia");
  });
});
