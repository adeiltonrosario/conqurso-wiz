import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  agruparProvasReais,
  comIdsEstaveisQuestoesEstudo,
  distribuicaoSimuladoDoEstudo,
  ehDeckDePares,
  filtrarBancoDaBanca,
  montarProva20DoEstudo,
  montarSimuladoDoEstudo,
  textoColetaProva,
  textoFaltaProva20,
  totalSimuladoDoEstudo,
  type QuestaoProvaEstudo,
} from "./prova-local";
import { textoSemParesDaBanca, totalParesVunesp } from "./pares-estrategicos";
import { bancaDoEstudoAtivo, textoEstudoAtivoTravado } from "./estudo-ativo";

function q(parcial: Partial<QuestaoProvaEstudo> & { id: string }): QuestaoProvaEstudo {
  return {
    materia: "Língua Portuguesa",
    assunto: "Interpretação de texto",
    prova: "PC PE 2024",
    ano: 2024,
    cargo: "Agente de Polícia",
    numero: 1,
    banca: "Cebraspe",
    gabarito: "A",
    ...parcial,
  };
}

describe("Prova do estudo — só acervo da banca (defeito 5, 25/12/2026)", () => {
  it("questão de outra banca não entra; banca não declarada não é outra banca", () => {
    const banco = [
      q({ id: "1", banca: "VUNESP" }),
      q({ id: "2", banca: "FCC" }),
      q({ id: "3", banca: "FUNDATEC" }),
      q({ id: "4", banca: "" }),
    ];
    expect(filtrarBancoDaBanca(banco, "VUNESP").map((x) => x.id)).toEqual(["1", "4"]);
    expect(filtrarBancoDaBanca(banco, "Cebraspe").map((x) => x.id)).toEqual(["4"]);
  });

  it("Provas reais agrupadas por banca+prova+ano+cargo, sem deck de pares, coleta nomeada", () => {
    const questoes = [
      q({ id: "1", numero: 2 }),
      q({ id: "2", numero: 1 }),
      q({ id: "3", cargo: "Escrivão de Polícia" }),
      q({ id: "4", banca: "FCC", prova: "TRT 18ª 2023", ano: 2023 }),
      q({ id: "par-f1:1:Q1", banca: "Cebraspe", prova: "Prova Estratégica VUNESP Fase 1" }),
      q({ id: "5", prova: "SERES/PE 2022", ano: 2022, cargo: "Policial Penal" }),
      q({ id: "6", prova: "" }),
    ];
    const grupos = agruparProvasReais(questoes, "Cebraspe", (x) => Boolean(x.gabarito));
    expect(grupos.map((g) => g.rotulo)).toEqual([
      "Cebraspe · PC PE 2024 · Agente de Polícia",
      "Cebraspe · PC PE 2024 · Escrivão de Polícia",
      "Cebraspe · SERES/PE 2022 · Policial Penal",
    ]);
    expect(grupos[0]!.questoes.map((x) => x.id)).toEqual(["2", "1"]);
    expect(grupos[0]!.textoColeta).toBe("2 questões coletadas desta prova no acervo");
    expect(grupos[2]!.textoColeta).toBe("1 questão coletada desta prova no acervo");
    expect(textoColetaProva(1)).toBe("1 questão coletada desta prova no acervo");
  });

  it("Prova de 20 monta da matéria com Top 7 da própria banca e declara a falta", () => {
    const questoes = [
      ...Array.from({ length: 10 }, (_, i) =>
        q({ id: `top-${i}`, assunto: "Crase", numero: i + 1 }),
      ),
      ...Array.from({ length: 4 }, (_, i) =>
        q({ id: `outra-${i}`, assunto: "Pontuação", numero: i + 1 }),
      ),
      q({ id: "penal-1", materia: "Direito Penal", assunto: "Crase" }),
    ];
    const montada = montarProva20DoEstudo(questoes, "Língua Portuguesa", ["Crase"], 20);
    expect(montada.questoes).toHaveLength(14);
    expect(montada.faltam).toBe(6);
    expect(montada.textoFalta).toBe(
      "14 de 20 — faltam 6 questões desta matéria no acervo desta banca.",
    );
    // 3/4 das vagas (15) seriam do Top 7; com 10 do Top 7, elas vêm primeiro.
    expect(montada.questoes.slice(0, 10).every((x) => x.assunto === "Crase")).toBe(true);
    expect(textoFaltaProva20(20)).toBe("");
    expect(textoFaltaProva20(19)).toBe(
      "19 de 20 — falta 1 questão desta matéria no acervo desta banca.",
    );
  });

  it("pares: VUNESP 71; Cebraspe/FCC lacuna nomeada exata", () => {
    expect(totalParesVunesp()).toBe(71);
    expect(textoSemParesDaBanca("Cebraspe")).toBe(
      "Ainda sem pares Cebraspe no acervo. Os pares existentes são da VUNESP (TJ SP) e não aparecem neste estudo.",
    );
    expect(textoSemParesDaBanca("FCC")).toBe(
      "Ainda sem pares FCC no acervo. Os pares existentes são da VUNESP (TJ SP) e não aparecem neste estudo.",
    );
  });
});

describe("Simulado completo do estudo — formato do edital, faltas declaradas", () => {
  it("total: edital guardado manda; sem ele, formato conhecido do cargo", () => {
    expect(
      totalSimuladoDoEstudo({ banca: "FCC", cargoNome: "Técnico Judiciário", questoesEdital: 70 }),
    ).toEqual({ total: 70, fonte: "edital" });
    expect(totalSimuladoDoEstudo({ banca: "Cebraspe", cargoNome: "Agente de Polícia" })?.total).toBe(60);
    expect(totalSimuladoDoEstudo({ banca: "Cebraspe", cargoNome: "Policial Penal" })?.total).toBe(60);
    expect(
      totalSimuladoDoEstudo({ banca: "FCC", cargoNome: "Assistente de Procuradoria" })?.total,
    ).toBe(100);
    expect(
      totalSimuladoDoEstudo({ banca: "FCC", cargoNome: "Técnico Judiciário — Área Administrativa" })
        ?.total,
    ).toBe(60);
    expect(
      totalSimuladoDoEstudo({ banca: "FCC", cargoNome: "Analista Judiciário" })?.total,
    ).toBe(60);
    // Cargo sem formato confirmado: não inventa total.
    expect(totalSimuladoDoEstudo({ banca: "FCC", cargoNome: "Cargo Novo" })).toBeNull();
  });

  it("distribuição proporcional à contagem fecha o total, mínimo 1 por matéria", () => {
    const d = distribuicaoSimuladoDoEstudo(
      [
        { materia: "Língua Portuguesa", peso: 41 },
        { materia: "Direito Penal", peso: 35 },
        { materia: "Ética", peso: 0 },
      ],
      60,
    );
    expect(Object.values(d).reduce((s, n) => s + n, 0)).toBe(60);
    expect(d["Ética"]).toBe(1);
    expect(d["Língua Portuguesa"]!).toBeGreaterThan(d["Direito Penal"]!);
  });

  it("monta do acervo do estudo, sem repetir, com falta por matéria", () => {
    const questoes = [
      ...Array.from({ length: 8 }, (_, i) => q({ id: `pt-${i}`, numero: i + 1 })),
      ...Array.from({ length: 3 }, (_, i) =>
        q({ id: `pen-${i}`, materia: "Direito Penal", numero: i + 1 }),
      ),
    ];
    const s = montarSimuladoDoEstudo(
      questoes,
      { "Língua Portuguesa": 10, "Direito Penal": 5 },
      { "Língua Portuguesa": ["Interpretação de texto"] },
    );
    expect(s.questoes).toHaveLength(11);
    expect(new Set(s.questoes.map((x) => x.id)).size).toBe(11);
    expect(s.porMateria["Língua Portuguesa"]).toEqual({ escolhidas: 8, alvo: 10, faltam: 2 });
    expect(s.porMateria["Direito Penal"]).toEqual({ escolhidas: 3, alvo: 5, faltam: 2 });
    expect(s.faltam).toBe(4);
  });
});

describe("Seletor travado e fonte única de banca (defeito 3)", () => {
  it("texto exato do cartão travado; padrão TJ SP sem escolha", () => {
    expect(textoEstudoAtivoTravado("VUNESP", "Escrevente")).toBe(
      "Banca e cargo do estudo ativo: VUNESP · Escrevente — para trocar, vá em Hoje > Meu objetivo.",
    );
    expect(textoEstudoAtivoTravado("CEBRASPE", "Agente de Polícia")).toBe(
      "Banca e cargo do estudo ativo: Cebraspe · Agente de Polícia — para trocar, vá em Hoje > Meu objetivo.",
    );
    expect(textoEstudoAtivoTravado("", "")).toBe(
      "Banca e cargo do estudo ativo: VUNESP · Escrevente — para trocar, vá em Hoje > Meu objetivo.",
    );
    expect(bancaDoEstudoAtivo("")).toBe("VUNESP");
    expect(bancaDoEstudoAtivo("Fundação Carlos Chagas")).toBe("FCC");
  });

  it("as 5 telas fora de Leis/Hoje usam o cartão travado, sem banca prevista", () => {
    const telas = [
      "src/routes/_authenticated/questoes.tsx",
      "src/routes/_authenticated/prova-interativa.tsx",
      "src/routes/_authenticated/direto-ao-ponto.tsx",
      "src/routes/_authenticated/analise-padroes.tsx",
      "src/components/EditalMaterias.tsx",
    ];
    for (const tela of telas) {
      const fonte = readFileSync(join(process.cwd(), tela), "utf8");
      expect(fonte, tela).toContain("FiltroConcurso");
      expect(fonte, tela).toContain("travado");
      expect(fonte, tela).not.toContain("useBancaPrevista");
    }
  });

  it("rótulo padrão não chama outra banca de PC-BA", () => {
    for (const arquivo of [
      "src/components/ProvaEmPares.tsx",
      "src/routes/_authenticated/prova-interativa.tsx",
    ]) {
      const fonte = readFileSync(join(process.cwd(), arquivo), "utf8");
      expect(fonte, arquivo).not.toContain("PC-BA (AOCP)");
      expect(fonte, arquivo).not.toContain("Prova em pares (PC-BA)");
    }
  });

  it("mesmos 3 cartões na mesma ordem no estudo Cebraspe/FCC e na VUNESP", () => {
    const estudo = readFileSync(
      join(process.cwd(), "src/components/EstudoComoTjSp.tsx"),
      "utf8",
    );
    const ordem = ["Prova de 20 questões", "Prova em pares", "Simulado completo"].map((r) =>
      estudo.indexOf(`rotulo: "${r}"`),
    );
    expect(ordem.every((i) => i >= 0)).toBe(true);
    expect(ordem).toEqual([...ordem].sort((a, b) => a - b));
    expect(estudo).toContain("Só objetivas — redação fora.");
    expect(estudo).toContain("Provas reais deste acervo — toque para fazer a prova");
  });
});

describe("Questão Cebraspe sem id não quebra a aba Prova (conferência 25/12/2026)", () => {
  // Dado real do acervo: 103 das 280 questões do Agente e 97 das 153
  // do Penal não têm id no JSON. A aba Prova quebrava em
  // ehDeckDePares (q.id.startsWith de undefined).
  const semId = (parcial: Record<string, unknown>) =>
    ({
      prova: "PC PE 2024",
      ano: 2024,
      cargo: "Agente de Polícia",
      numero: 1,
      materia: "Direito Penal",
      assunto: "Crimes contra a pessoa",
      banca: "Cebraspe",
      gabarito: "A",
      ...parcial,
    }) as QuestaoProvaEstudo;

  it("ehDeckDePares e agruparProvasReais aceitam questão sem id", () => {
    expect(ehDeckDePares({ prova: "PC PE 2024" })).toBe(false);
    const grupos = agruparProvasReais(
      [semId({ numero: 2 }), semId({ numero: 1 }), q({ id: "AG-1", numero: 3 })],
      "Cebraspe",
      (x) => Boolean(x.gabarito),
    );
    expect(grupos).toHaveLength(1);
    expect(grupos[0]!.questoes).toHaveLength(3);
  });

  it("id estável nasce de prova+ano+cargo+número+matéria, sem colidir", () => {
    const entrada = [
      semId({ numero: 1 }),
      semId({ numero: 1 }), // repetida no acervo: sufixo, sem colidir
      semId({ numero: 2, prova: "SERES/PE 2022", ano: 2022, cargo: "Policial Penal" }),
      q({ id: "AG-PCPE2024-Q01", numero: 3 }),
    ];
    const saida = comIdsEstaveisQuestoesEstudo(entrada);
    expect(saida.every((x) => x.id)).toBe(true);
    expect(new Set(saida.map((x) => x.id)).size).toBe(saida.length);
    expect(saida[3]!.id).toBe("AG-PCPE2024-Q01"); // id existente não muda
    // Estável: rodar de novo na mesma entrada dá os mesmos ids.
    expect(comIdsEstaveisQuestoesEstudo(entrada).map((x) => x.id)).toEqual(
      saida.map((x) => x.id),
    );
    // E a montagem inteira da aba Prova roda com esse dado:
    const prova20 = montarProva20DoEstudo(saida, "Direito Penal", [], 20);
    expect(prova20.questoes.length).toBeGreaterThan(0);
    const simulado = montarSimuladoDoEstudo(saida, { "Direito Penal": 60 }, {});
    expect(simulado.porMateria["Direito Penal"]!.faltam).toBeGreaterThan(0);
  });

  it("acervo real Cebraspe (Agente e Penal) monta Prova, pares e simulado 60", async () => {
    const agente = (await import("./questoes-cebraspe-agente.json")).default as never[];
    const penal = (await import("./questoes-cebraspe-penal.json")).default as never[];
    for (const acervo of [agente, penal]) {
      const questoes = comIdsEstaveisQuestoesEstudo(acervo as QuestaoProvaEstudo[]);
      expect(questoes.every((x) => x.id)).toBe(true);
      expect(new Set(questoes.map((x) => x.id)).size).toBe(questoes.length);
      const grupos = agruparProvasReais(questoes, "Cebraspe", (x) => Boolean(x.gabarito));
      expect(grupos.length).toBeGreaterThan(0);
      expect(grupos.every((g) => g.banca === "Cebraspe")).toBe(true);
      const materias = [...new Set(questoes.map((x) => x.materia))];
      const distribuicao = distribuicaoSimuladoDoEstudo(
        materias.map((materia) => ({
          materia,
          peso: questoes.filter((x) => x.materia === materia).length,
        })),
        60,
      );
      const simulado = montarSimuladoDoEstudo(questoes, distribuicao, {});
      expect(simulado.questoes.length).toBeGreaterThan(0);
      expect(simulado.questoes.length + simulado.faltam).toBe(60);
    }
  });

  it("cargo gravado em maiúsculas aparece como nas outras telas", () => {
    expect(textoEstudoAtivoTravado("VUNESP", "ESCREVENTE")).toBe(
      "Banca e cargo do estudo ativo: VUNESP · Escrevente — para trocar, vá em Hoje > Meu objetivo.",
    );
    expect(textoEstudoAtivoTravado("Cebraspe", "POLICIAL PENAL DO ESTADO")).toContain(
      "Cebraspe · Policial Penal do Estado —",
    );
    expect(textoEstudoAtivoTravado("FCC", "Técnico Judiciário — Área Administrativa")).toContain(
      "FCC · Técnico Judiciário — Área Administrativa —",
    );
  });
});
