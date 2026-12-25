import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  AVISO_LEI_SEM_TEXTO_CONFERIDO,
  LACUNA_SEM_ARTIGO_CAPITULO,
  LACUNA_SEM_FRASE_MEMORIZAR,
  LACUNA_SEM_QUESTAO_CAPITULO,
  LACUNA_SEM_QUESTAO_REFORCO,
  casaCapitulo,
  montarCapituloResumidoEstudo,
  montarCapituloResumidoVunesp,
  questoesReaisParaReforco,
  type QuestaoRealParaCapitulo,
} from "./capitulo-resumido";
import { itensDaMateria, nuncaCobradosDaMateria } from "./leis-resumidas";

const ler = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

const questaoVunesp: QuestaoRealParaCapitulo = {
  id: "q1",
  prova: "TJ SP Escrevente",
  ano: 2025,
  numero: 43,
  gabarito: "C",
  materia: "Direito Penal",
  assunto: "Crimes contra a Administração Pública — Peculato (art. 312)",
  enunciado: "Sobre o crime de peculato, assinale a alternativa correta.",
  alternativas: ["a", "b", "c certa", "d", "e"],
  explicacoesErradas: ["A) troca o funcionário público por particular."],
};

describe("montador do capítulo resumido — VUNESP (item 1, 25/12/2026)", () => {
  const montado = montarCapituloResumidoVunesp({
    materia: "Direito Penal",
    capitulo: "Crimes contra a Administração Pública",
    banca: "VUNESP",
    cargo: "Escrevente",
    itens: itensDaMateria("Direito Penal"),
    nuncaCobrados: nuncaCobradosDaMateria("Direito Penal"),
    leis: [
      { titulo: "Código Penal — Decreto-Lei nº 2.848/1940", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" },
    ],
    questoes: [questaoVunesp],
  });

  it("monta as seções do dado contado, sem IA", () => {
    expect(montado.materia).toBe("Direito Penal");
    expect(montado.banca).toBe("VUNESP");
    expect(montado.cargo).toBe("Escrevente");
    expect(montado.baseLegal[0]?.url).toContain("planalto.gov.br");
    expect(montado.sintese.length).toBeGreaterThan(0);
    expect(montado.sintese[0]).toContain("Crimes contra a Administração Pública");
    expect(montado.artigos.length).toBeGreaterThan(0);
    expect(montado.artigos[0]?.comentario).toContain("Cobrado");
    // Sem texto transcrito guardado por artigo: lacuna, não invenção.
    expect(montado.artigos.every((a) => a.textoTranscrito === null)).toBe(true);
  });

  it("questão real do capítulo entra com prova/ano/número/gabarito/fundamento e pegadinha da errada", () => {
    expect(montado.questoes).toHaveLength(1);
    expect(montado.questoes[0]).toMatchObject({
      prova: "TJ SP Escrevente",
      ano: 2025,
      numero: 43,
      gabarito: "C",
    });
    expect(montado.questoes[0]?.fundamento.length).toBeGreaterThan(0);
    expect(montado.pegadinhas.join(" ")).toContain("troca o funcionário público");
  });

  it("capítulo sem casamento cai nas lacunas nomeadas, sem síntese inventada", () => {
    const vazio = montarCapituloResumidoVunesp({
      materia: "Direito Penal",
      capitulo: "Assunto que não existe no edital",
      banca: "VUNESP",
      cargo: "Escrevente",
      itens: itensDaMateria("Direito Penal"),
      nuncaCobrados: [],
      leis: [{ titulo: "Lei estadual sem link", url: null }],
      questoes: [],
    });
    expect(vazio.sintese).toEqual([]);
    expect(vazio.artigos).toEqual([]);
    expect(vazio.questoes).toEqual([]);
    expect(vazio.memorizar).toBeNull();
    expect(vazio.baseLegal[0]?.url).toBeNull();
  });

  it("frase para memorizar só quando guardada (guia aprovado)", () => {
    const comFrase = montarCapituloResumidoVunesp({
      materia: "Língua Portuguesa",
      capitulo: "Sintaxe (concordância, regência e colocação)",
      banca: "VUNESP",
      cargo: "Escrevente",
      itens: itensDaMateria("Língua Portuguesa"),
      nuncaCobrados: [],
      leis: [],
      questoes: [],
    });
    expect(comFrase.memorizar).toContain("C-R-C");
  });
});

describe("montador do capítulo resumido — Cebraspe/FCC (item 1)", () => {
  const montado = montarCapituloResumidoEstudo({
    materia: "Execução Penal",
    totalMateria: "40 questões contadas",
    assuntos: [{ assunto: "Progressão de regime", questoes: 12, provas: 4 }],
    capitulo: "Progressão de regime",
    banca: "CEBRASPE",
    cargo: "Policial Penal",
    artigosCobrados: [
      {
        rotulo: "Art. 112 — Lei de Execução Penal",
        questoes: 9,
        provas: 3,
        referencias: ["Policial Penal PE 2024 Q10"],
      },
    ],
    incisosDaLei: new Map([["112", [{ rotulo: "§ 3º" }]]]),
    leiAtiva: {
      titulo: "Lei de Execução Penal — Lei nº 7.210/1984",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l7210.htm",
    },
    questoesDoCapitulo: [
      {
        id: "q2",
        prova: "Policial Penal PE",
        ano: 2024,
        numero: 10,
        gabarito: "B",
        materia: "Execução Penal",
        assunto: "Progressão de regime",
        enunciado: "Assinale a alternativa correta sobre a progressão de regime.",
        alternativas: ["a", "b certa", "c", "d", "e"],
        trocaBanca: "troca o prazo de 16% por 20%",
      },
    ],
    textosTranscritos: { "112": "Art. 112. A pena privativa de liberdade será executada..." },
  });

  it("mesmas seções, conteúdo da banca: contagem, artigo, inciso ★, texto transcrito", () => {
    expect(montado.sintese.join(" ")).toContain("40 questões contadas");
    expect(montado.sintese.join(" ")).toContain("Progressão de regime — 12 questão(ões)");
    expect(montado.artigos[0]?.referencia).toContain("Art. 112");
    expect(montado.artigos[0]?.textoTranscrito).toContain("Art. 112.");
    expect(montado.artigos[0]?.incisosCobrados).toEqual(["art. 112, § 3º"]);
    expect(montado.pegadinhas.join(" ")).toContain("troca o prazo");
    expect(montado.questoes[0]?.gabarito).toBe("B");
    // Sem frase guardada Cebraspe/FCC: lacuna nomeada na tela.
    expect(montado.memorizar).toBeNull();
  });

  it("lei sem link conferido e sem artigo identificado: lacunas honestas", () => {
    const vazio = montarCapituloResumidoEstudo({
      materia: "Legislação de Pernambuco",
      assuntos: [],
      capitulo: "Estatuto do Servidor",
      banca: "CEBRASPE",
      cargo: "Agente de Polícia",
      artigosCobrados: [],
      incisosDaLei: new Map(),
      leiAtiva: { titulo: "Estatuto do Servidor de PE — Lei nº 6.123/1968", url: null },
      questoesDoCapitulo: [],
    });
    expect(vazio.baseLegal[0]?.url).toBeNull();
    expect(vazio.artigos).toEqual([]);
    expect(vazio.questoes).toEqual([]);
  });
});

describe("lacunas nomeadas — textos exatos da tela", () => {
  it("são os textos da prévia aprovada", () => {
    expect(LACUNA_SEM_QUESTAO_CAPITULO).toBe(
      "Sem questão contada deste capítulo nesta banca ainda.",
    );
    expect(LACUNA_SEM_ARTIGO_CAPITULO).toBe(
      "Artigo ainda não identificado nas questões contadas.",
    );
    expect(LACUNA_SEM_FRASE_MEMORIZAR).toBe(
      "Ainda sem frase para memorizar neste capítulo.",
    );
    expect(AVISO_LEI_SEM_TEXTO_CONFERIDO).toBe(
      "Texto integral ainda não conferido para esta lei.",
    );
    expect(LACUNA_SEM_QUESTAO_REFORCO).toBe(
      "Sem questão real desta matéria no acervo para reforçar.",
    );
  });

  it("componente desenha as seções nesta ordem, nas 3 bancas", () => {
    const comp = ler("src/components/CapituloResumido.tsx");
    const ordem = [
      "Base legal",
      "Síntese para leitura rápida",
      "Artigos essenciais",
      "Pegadinhas da banca",
      "Para memorizar",
      "Questões reais deste capítulo",
    ].map((titulo) => comp.indexOf(titulo));
    expect(ordem.every((i) => i >= 0)).toBe(true);
    expect([...ordem].sort((a, b) => a - b)).toEqual(ordem);
    expect(comp).toContain("LACUNA_SEM_QUESTAO_CAPITULO");
    expect(comp).toContain("LACUNA_SEM_ARTIGO_CAPITULO");
    expect(comp).toContain("LACUNA_SEM_FRASE_MEMORIZAR");
    expect(comp).toContain("AVISO_LEI_SEM_TEXTO_CONFERIDO");
  });
});

describe("destino do marcado/favorito — reforço real (item 2)", () => {
  const banco = [
    { id: "1", materia: "Direito Penal", assunto: "Peculato (art. 312)", enunciado: "peculato" },
    { id: "2", materia: "Direito Penal", assunto: "Furto (art. 155)", enunciado: "furto" },
    { id: "3", materia: "Direito Constitucional", assunto: "Art. 5º", enunciado: "direitos" },
  ];

  it("prefere questão real da matéria que casa com o foco marcado", () => {
    const reais = questoesReaisParaReforco(
      { materia: "Direito Penal" },
      ["Art. 312 — Peculato"],
      banco,
    );
    expect(reais[0]?.id).toBe("1");
    expect(reais.map((q) => q.id)).not.toContain("3");
  });

  it("sem questão real da matéria, devolve vazio (lacuna na tela)", () => {
    expect(
      questoesReaisParaReforco({ materia: "Direito Tributário" }, [], banco),
    ).toEqual([]);
  });

  it("casaCapitulo não casa por um termo só", () => {
    expect(casaCapitulo("Crimes contra a Administração Pública", "Crimes contra a pessoa")).toBe(false);
    expect(casaCapitulo("Crimes contra a Administração Pública", "Crimes contra a Administração Pública — Peculato (art. 312)")).toBe(true);
  });
});

describe("telas de Leis sem gerar e sem seletor trocável (itens 1–3)", () => {
  it("VUNESP: sem IA ao tocar, sem gerar, sem salvar resumo, cartão travado", () => {
    const leis = ler("src/routes/_authenticated/leis.tsx");
    expect(leis).not.toContain("resumirLei");
    expect(leis).not.toContain("gerarQuestoes");
    expect(leis).not.toContain("Gerar questões dos artigos marcados");
    expect(leis).not.toContain("Salvar resumo no acervo");
    expect(leis).not.toContain("as questões sairão só deles");
    expect(leis).not.toContain("FiltroConcurso");
    expect(leis).not.toContain('id="banca-lei"');
    expect(leis).toContain("montarCapituloResumidoVunesp");
    expect(leis).toContain("CartaoBancaCargoTravado");
    expect(leis).toContain("Reforçar com questões reais dos artigos marcados");
    expect(leis).toContain("registrarLeitura");
  });

  it("Cebraspe/FCC: mesmo componente, cartão travado, sem promessa de gerar", () => {
    const esboco = ler("src/components/LeisEstudoEsboco.tsx");
    expect(esboco).toContain("montarCapituloResumidoEstudo");
    expect(esboco).toContain("<CapituloResumido");
    expect(esboco).toContain("CartaoBancaCargoTravado");
    expect(esboco).not.toContain('id="banca-lei-estudo"');
    expect(esboco).not.toContain("gerar questões só do que você marcou");
    expect(esboco).not.toContain("favorita todos");
    expect(esboco).toContain(
      "Marque os artigos para reler e reforçar com questões reais desta banca.",
    );
    expect(esboco).toContain("Reforçar com questões reais dos artigos marcados");
  });

  it("Favoritos e Texto integral sem botão/promessa de gerar", () => {
    const favoritos = ler("src/components/Favoritos.tsx");
    expect(favoritos).not.toContain("Gerar questões dos favoritos");
    expect(favoritos).toContain("Reforçar com questões reais dos favoritos");
    const integral = ler("src/components/LeiIntegral.tsx");
    expect(integral).not.toContain("gerar questões só do que você marcou");
    expect(integral).not.toContain("favorita todos");
    expect(integral).toContain(
      "Marque os artigos para reler e reforçar com questões reais desta banca.",
    );
  });

  it("cartão travado diz banca, cargo e o caminho da troca", () => {
    const cartao = ler("src/components/CartaoBancaCargoTravado.tsx");
    // Mesmo texto das outras telas: fonte única textoEstudoAtivoTravado.
    expect(cartao).toContain("textoEstudoAtivoTravado");
    const fonte = ler("src/lib/estudo-ativo.ts");
    expect(fonte).toContain("Banca e cargo do estudo ativo:");
    expect(fonte).toContain("para trocar, vá em Hoje > Meu objetivo.");
  });

  it("resumirLei aposentado; gerarQuestoes continua para a inclusão", () => {
    const ai = ler("src/lib/ai.functions.ts");
    expect(ai).not.toContain("resumirLei");
    expect(ai).toContain("export const gerarQuestoes");
  });
});
