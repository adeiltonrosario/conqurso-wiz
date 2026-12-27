import { describe, expect, it } from "vitest";
import {
  calcularRelevanciaContada,
  MACROS_ESCREVENTE,
  macrosDoConcurso,
  relevanciaTopicoContada,
} from "./relevancia-contada";

/** Matérias do edital ativo (TJ-SP Escrevente, VUNESP), com os tópicos como estão cadastrados no app. */
const MATERIAS_ESCREVENTE = [
  {
    nome: "Língua Portuguesa",
    topicos: [
      "Interpretação de Textos",
      "Noções Gerais de Compreensão e Interpretação de Texto",
      "Significação Contextual de Palavras e Expressões",
      "Sinônimos e Antônimos",
      "Classes de Palavras",
      "Concordância Verbal e Nominal",
      "Regência Verbal e Nominal",
      "Colocação Pronominal",
      "Crase",
      "Pontuação",
      "Informações e Inferências",
    ],
  },
  { nome: "Direito Penal", topicos: ["Código Penal — artigos 293 a 305", "Código Penal — artigos 312 a 317"] },
  {
    nome: "Direito Processual Penal",
    topicos: ["Código de Processo Penal — artigos 251 a 258", "Lei nº 9.099/1995 — artigos 60 a 83"],
  },
  {
    nome: "Direito Processual Civil",
    topicos: [
      "Código de Processo Civil — artigos 144 a 155",
      "Código de Processo Civil — artigos 294 a 311",
      "Lei n.º 9.099 de 26.09.1995 (artigos 3º ao 19)",
    ],
  },
  {
    nome: "Direito Constitucional",
    topicos: [
      "Constituição Federal — Título II — Capítulo I",
      "Constituição Federal — Título II — Capítulo II",
      "Constituição Federal — Título II — Capítulo III",
      "Constituição Federal — Título III — Capítulo VII — Seção I",
      "Constituição Federal — Título III — Capítulo VII — Seção II",
      "Constituição Federal — artigo 92",
    ],
  },
  {
    nome: "Direito Administrativo",
    topicos: [
      "Estatuto dos Funcionários Públicos Civis do Estado de São Paulo (Lei n.º 10.261/68) — artigos 1º a 86; 171 a 175; 239 a 323.",
      "Lei n.º 10.261/68 — artigos 1º a 86",
      "Lei n.º 10.261/68 — artigos 171 a 175",
      "Lei n.º 10.261/68 — artigos 239 a 323",
      "Lei Federal n.º 8.429/92 (Lei de Improbidade Administrativa).",
    ],
  },
  {
    nome: "Legislação Interna",
    topicos: [
      "Res. TJSP 850/2021 (teletrabalho)",
      "Res. TJSP 963/2025 (eproc)",
      "Normas da Corregedoria Geral da Justiça",
    ],
  },
  { nome: "Atualidades", topicos: ["Política nacional", "Internacional", "Saúde"] },
  {
    nome: "Matemática",
    topicos: ["Equação do 2º grau", "Porcentagem e juros simples", "Média aritmética", "Geometria", "MMC e MDC"],
  },
  {
    nome: "Noções de Informática",
    topicos: ["MS-Windows 10", "MS-Excel", "MS-Word", "MS Teams", "OneDrive"],
  },
  {
    nome: "Raciocínio Lógico",
    topicos: ["Dedução e estruturas lógicas", "Sequências numéricas", "Negação e equivalência"],
  },
  {
    nome: "Estatuto da Pessoa com Deficiência",
    topicos: ["Lei nº 13.146/2015 — artigos 1º a 13", "Lei nº 13.146/2015 — artigos 34 a 38"],
  },
];

function relevanciaEscrevente() {
  return calcularRelevanciaContada("VUNESP", "Escrevente Técnico Judiciário", MATERIAS_ESCREVENTE);
}

describe("relevância contada por matéria — VUNESP Escrevente", () => {
  it("Português pesa 23,9% na prova", () => {
    const r = relevanciaEscrevente().find((x) => x.materia === "Língua Portuguesa")!;
    // 216 (9 provas antigas) + 16 (2025) = 232 em 970 questões (900 + 70)
    expect(r.relevancia).toBe(23.9);
    expect(r.questoes).toBe(232);
    expect(r.provas).toBe(10);
  });

  it("Informática: 125 questões em 9 provas (14,4%)", () => {
    const r = relevanciaEscrevente().find((x) => x.materia === "Noções de Informática")!;
    // 116 (8 provas antigas) + 9 (2025) = 125 em 870 questões (800 + 70)
    expect(r.questoes).toBe(125);
    expect(r.provas).toBe(9);
    expect(r.relevancia).toBe(14.4);
  });

  it("Direito Administrativo soma Improbidade + Lei 10.261 (alias do edital 2027)", () => {
    const r = relevanciaEscrevente().find((x) => x.materia === "Direito Administrativo")!;
    // 14 (Improbidade) + 19 (Lei 10.261) = 33 em 4 provas + 3 na 2025 = 36 em 5 provas = 7,7%
    // (correção 07/12/2026: Escrevente 2025 Adm 6→3, verificado na prova).
    expect(r.questoes).toBe(36);
    expect(r.provas).toBe(5);
    expect(r.relevancia).toBe(7.7);
  });

  it("Legislação Interna: 28 questões em 5 provas (6,0%) — Corregedoria + os 4 itens novos", () => {
    const r = relevanciaEscrevente().find((x) => x.materia === "Legislação Interna")!;
    // 20 (Corregedoria, 5 por prova em 4 provas) + 8 (2025: 4 itens novos + 4 Corregedoria) = 28 em 470 questões
    // (correção 07/12/2026: Escrevente 2025 LegInt 5→8, verificado na prova).
    expect(r.relevancia).toBe(6);
    expect(r.questoes).toBe(28);
    expect(r.provas).toBe(5);
  });

  it("todas as 12 matérias do edital voltam, com ou sem contagem", () => {
    expect(relevanciaEscrevente()).toHaveLength(12);
  });
});

describe("relevância contada por tópico — dentro da matéria", () => {
  it("Interpretação é 31,4% do Português", () => {
    expect(relevanciaTopicoContada("Língua Portuguesa", "Interpretação de Textos")).toBe(31.4);
  });

  it("art. 5º é o maior tópico do Constitucional (45%)", () => {
    const r = relevanciaEscrevente().find((x) => x.materia === "Direito Constitucional")!;
    const art5 = r.relevanciaTopicos["Constituição Federal — Título II — Capítulo I"];
    expect(art5).toBe(45);
    const demais = Object.values(r.relevanciaTopicos).filter((v) => v !== art5);
    for (const v of demais) expect(v).toBeLessThan(art5!);
    // Capítulo II (arts. 7º+8º) e Capítulo III (art. 12): 6 em 40 = 15%
    // (correção 05/12/2026: entram a 2024-09-08 Q46, art. 7º, e a 2023 Q51,
    // art. 12 — art. 5º segue o maior, 45%).
    expect(r.relevanciaTopicos["Constituição Federal — Título II — Capítulo II"]).toBe(15);
    expect(r.relevanciaTopicos["Constituição Federal — Título II — Capítulo III"]).toBe(15);
    expect(r.relevanciaTopicos["Constituição Federal — artigo 92"]).toBe(2.5);
  });

  it("Crase fica com 5,6% do Português (17 em 306)", () => {
    expect(relevanciaTopicoContada("Língua Portuguesa", "Crase")).toBe(5.6);
  });

  it("tópico sem contagem verificada fica undefined — não zero, não excluído", () => {
    const r = relevanciaEscrevente();
    const matematica = r.find((x) => x.materia === "Matemática")!;
    // Equação do 2º grau nunca foi identificada com certeza
    expect(matematica.relevanciaTopicos["Equação do 2º grau"]).toBeUndefined();
    expect(matematica.semContagem).toContain("Equação do 2º grau");
    expect(matematica.semContagem).toContain("MMC e MDC");
    // ...mas a matéria continua no resultado, com os tópicos contados
    // (correção 07/12/2026: Escrevente 2025 Mat 4→3, verificado na prova).
    expect(matematica.relevancia).toBe(5.7);
    expect(matematica.relevanciaTopicos["Porcentagem e juros simples"]).toBe(24.4);

    const legislacao = r.find((x) => x.materia === "Legislação Interna")!;
    // Os 4 itens novos caíram na 2025 (1 questão cada) e a Corregedoria
    // soma 26 em 30 — nada aqui fica sem contagem.
    expect(legislacao.relevanciaTopicos["Res. TJSP 850/2021 (teletrabalho)"]).toBe(3.3);
    expect(legislacao.relevanciaTopicos["Res. TJSP 963/2025 (eproc)"]).toBe(3.3);
    expect(legislacao.relevanciaTopicos["Normas da Corregedoria Geral da Justiça"]).toBe(86.7);
    expect(legislacao.semContagem).toHaveLength(0);
    expect(legislacao.relevancia).toBe(6);
  });

  it("Lei 10.261 arts. 239–323 pesa 59,6% do Administrativo; faixa 1–86 agora tem contagem; 171–175 segue sem", () => {
    const r = relevanciaEscrevente().find((x) => x.materia === "Direito Administrativo")!;
    expect(r.relevanciaTopicos["Lei n.º 10.261/68 — artigos 239 a 323"]).toBe(59.6);
    expect(r.relevanciaTopicos["Lei Federal n.º 8.429/92 (Lei de Improbidade Administrativa)."]).toBe(40.4);
    // Arts. 30, 60 e 75 cobrados na 2025 (Q36–Q38) + art. 3º na Oficial 2024 Q55: 4 em 52 = 7,7%
    expect(r.relevanciaTopicos["Lei n.º 10.261/68 — artigos 1º a 86"]).toBe(7.7);
    expect(r.relevanciaTopicos["Lei n.º 10.261/68 — artigos 171 a 175"]).toBeUndefined();
  });

  it("Orientação Espacial e Temporal tem regra nova (2 em 80 de RL)", () => {
    expect(relevanciaTopicoContada("Raciocínio Lógico", "Orientação Espacial e Temporal")).toBe(2.5);
  });
});

describe("macros diretos — o que estudar primeiro", () => {
  it("Bloco servidor: 13 a 14 por prova no formato antigo; 12 no Oficial 2024; 7 em 2025", () => {
    const macro = MACROS_ESCREVENTE.find((m) => m.id === "bloco-servidor")!;
    expect(macro.questoesPorProvaMin).toBe(7);
    expect(macro.questoesPorProvaMax).toBe(14);
    expect(macro.provas).toBe(6);
    expect(macro.pesoTexto).toBe("13 a 14 por prova no formato antigo; 12 no Oficial 2024; 7 em 2025 (11 com toda a Legislação Interna)");
    expect(macro.materias).toEqual(["Direito Administrativo", "Legislação Interna"]);
  });

  it("macros atualizados com a 2024: dedução 66, trio 52, sintaxe 48, interpretação 96, contas 26, noticiário 22", () => {
    const macro = (id: string) => MACROS_ESCREVENTE.find((m) => m.id === id)!;
    expect(macro("deducao-sequencias-negacao").questoes).toBe(66);
    expect(macro("deducao-sequencias-negacao").provas).toBe(10);
    expect(macro("trio-escritorio").questoes).toBe(52);
    expect(macro("trio-escritorio").provas).toBe(9);
    expect(macro("sintaxe-reescrita").questoes).toBe(48);
    expect(macro("sintaxe-reescrita").provas).toBe(9);
    expect(macro("interpretacao").questoes).toBe(96);
    expect(macro("interpretacao").provas).toBe(14);
    expect(macro("contas-matematica").questoes).toBe(26);
    expect(macro("contas-matematica").provas).toBe(9);
    expect(macro("noticiario").questoes).toBe(22);
    expect(macro("noticiario").provas).toBe(9);
    // Recontagem 27/12/2026: 22 = Internacional 13 + Política 9 (sem empate).
    expect(macro("noticiario").itens).toEqual([
      "Internacional — 13 questões",
      "Política nacional e Judiciário — 9 questões",
    ]);
    expect(macro("noticiario").pesoTexto).toBe("22 das 28 questões de Atualidades em 9 provas");
    expect(relevanciaTopicoContada("Atualidades", "Internacional")).toBe(46.4);
    expect(relevanciaTopicoContada("Atualidades", "Política nacional")).toBe(32.1);
    expect(relevanciaTopicoContada("Atualidades", "Saúde")).toBe(10.7);
    expect(relevanciaTopicoContada("Atualidades", "Ciência e tecnologia")).toBe(10.7);
    expect(macro("normas-corregedoria").provas).toBe(6);
    expect(macro("improbidade").provas).toBe(6);
    expect(macro("improbidade").questoesPorProvaMin).toBe(2);
    expect(macro("improbidade").questoesPorProvaMax).toBe(3);
    expect(macro("fe-publica-funcionario").questoes).toBe(10);
    expect(macro("pcd-prioritario-trabalho").questoes).toBe(8);
    expect(macro("pcd-prioritario-trabalho").provas).toBe(5);
    // Correção 05/12/2026: entra a 2024-09-08 Q40 (PDF oficial), antes fora da contagem.
    expect(macro("tutela-provisoria").questoes).toBe(5);
    expect(macro("tutela-provisoria").provas).toBe(5);
  });

  it("macros existem para as 12 matérias de Escrevente (sem inventar fora do escopo)", () => {
    const macros = macrosDoConcurso("VUNESP", "Escrevente Técnico Judiciário");
    expect(macros.length).toBeGreaterThanOrEqual(12);
    const materiasComMacro = new Set(macros.map((m) => m.materia));
    for (const m of MATERIAS_ESCREVENTE) {
      expect(materiasComMacro.has(m.nome)).toBe(true);
    }
    // Fora do escopo Escrevente, sem macro inventado
    expect(macrosDoConcurso("Instituto AOCP", "Investigador de Polícia Civil")).toEqual([]);
    expect(macrosDoConcurso(undefined, undefined)).toEqual([]);
  });

  it("FCC: Foque primeiro com macros contados em todos os cargos e matérias", () => {
    const casos = [
      ["FCC", "Técnico Judiciário — Área Administrativa"],
      ["FCC", "Analista Judiciário — Área Judiciária"],
      ["FCC", "Técnico Judiciário — Área de Tecnologia da Informação"],
    ] as const;
    for (const [banca, cargo] of casos) {
      const macros = macrosDoConcurso(banca, cargo);
      expect(macros.length).toBeGreaterThanOrEqual(8);
      // Ordenados do maior para o menor; Português lidera nos comuns.
      const pesos = macros.map((m) => m.questoes ?? 0);
      expect(pesos).toEqual([...pesos].sort((a, b) => b - a));
      expect(macros.some((m) => m.materia === "Língua Portuguesa")).toBe(true);
      expect(macros.every((m) => m.itens.length > 0 && m.pesoTexto.includes("contadas"))).toBe(true);
    }
    const tecnico = macrosDoConcurso("FCC", "Técnico Judiciário — Área Administrativa");
    expect(tecnico[0]!.materia).toBe("Língua Portuguesa");
    expect(tecnico[0]!.questoes).toBe(119); // interpretação 75 + reescrita 44
    expect(tecnico.some((m) => m.materia === "Gestão de Pessoas")).toBe(true);
    // Formato curto da VUNESP: descrição sem repetir título/total.
    const portugues = tecnico[0]!;
    expect(portugues.descricao).not.toContain("247");
    expect(portugues.descricao.length).toBeLessThan(90);
    expect(portugues.pesoTexto).toBe("119 das 247 questões contadas da matéria — 48%");
    const analista = macrosDoConcurso("FCC", "Analista Judiciário — Área Judiciária");
    expect(analista.some((m) => m.materia === "Direito Previdenciário")).toBe(true);
    const ti = macrosDoConcurso("FCC", "Técnico Judiciário — Área de Tecnologia da Informação");
    expect(ti.some((m) => m.titulo.includes("Programação"))).toBe(true);
  });

  it("Cebraspe: Foque primeiro contado nos dois cargos, sem assunto do outro cargo", () => {
    const agente = macrosDoConcurso("Cebraspe", "Agente de Polícia");
    const penal = macrosDoConcurso("Cebraspe", "Policial Penal do Estado");
    expect(agente.length).toBeGreaterThanOrEqual(8);
    expect(penal.length).toBeGreaterThanOrEqual(8);
    expect(agente[0]!.materia).toBe("Língua Portuguesa");
    expect(agente[0]!.questoes).toBe(26); // interpretação 13 + reescrita 13
    expect(agente.some((m) => m.materia === "Contabilidade Geral")).toBe(true);
    expect(agente.some((m) => m.materia === "Execução Penal")).toBe(false);
    expect(penal.some((m) => m.materia === "Execução Penal")).toBe(true);
    expect(penal.some((m) => m.materia === "Contabilidade Geral")).toBe(false);
    // Conformidade: assunto só do outro cargo não lidera aqui.
    expect(penal.every((m) => !m.titulo.includes("Inquérito policial"))).toBe(true);
    expect(penal.every((m) => !m.titulo.includes("Legislação penal especial"))).toBe(true);
    expect(agente.every((m) => !m.titulo.includes("Código Penitenciário"))).toBe(true);
    for (const macros of [agente, penal]) {
      const pesos = macros.map((m) => m.questoes ?? 0);
      expect(pesos).toEqual([...pesos].sort((a, b) => b - a));
      expect(macros.every((m) => m.descricao.length < 120 && m.pesoTexto.includes("contadas"))).toBe(true);
    }
  });

  it("Ações constitucionais e Crase mascarada existem com os pesos contados", () => {
    const acoes = MACROS_ESCREVENTE.find((m) => m.id === "acoes-constitucionais")!;
    expect(acoes.questoes).toBe(8);
    expect(acoes.materia).toBe("Direito Constitucional");
    const crase = MACROS_ESCREVENTE.find((m) => m.id === "crase-mascarada")!;
    expect(crase.questoes).toBe(17);
    expect(crase.provas).toBe(15);
  });
});
