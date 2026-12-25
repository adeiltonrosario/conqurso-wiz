import { describe, expect, it } from "vitest";
import type { EditalEstado } from "./edital";
import {
  MARCADOR_ASSUNTO,
  MARCADOR_MATERIA,
  PROMPT_AULA_APROFUNDADA,
  PROMPT_DIREITO_LINHA_POR_LINHA,
  PROMPT_LEGISLACAO_INTERNA,
  PROMPT_LEITURA_RESUMIDA_CAPITULO,
  PROMPT_MATEMATICA_CONCEITO_PURO,
  PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES,
  PROMPT_MATEMATICA_TECELA,
  PROMPT_MENTOR,
  montarTextoParaCopiar,
  opcoesAssunto,
  substituirAssunto,
  substituirMateria,
} from "./prompt-mentor";

const EDITAL: EditalEstado = {
  texto: "",
  materias: [
    {
      id: "1",
      nome: "Língua Portuguesa",
      grupo: "Conhecimento Geral",
      topicos: ["Crase", "Interpretação de texto"],
      banca: "VUNESP",
      cargo: "Escrevente",
    },
    {
      id: "2",
      nome: "Direito Administrativo",
      grupo: "Conhecimento Específico",
      topicos: ["Crase", "Improbidade Administrativa"],
      banca: "VUNESP",
      cargo: "Escrevente",
    },
  ],
  cargos: ["Escrevente"],
  bancas: ["VUNESP"],
  bancaAtiva: "VUNESP",
  cargoAtivo: "Escrevente",
};

describe("PROMPT_MENTOR (texto exato do arquivo)", () => {
  it("tem um só [ASSUNTO] e os trechos do modelo", () => {
    expect(PROMPT_MENTOR.split(MARCADOR_ASSUNTO).length - 1).toBe(1);
    expect(PROMPT_MENTOR).toContain("Preciso aprender **[ASSUNTO]** com clareza");
    expect(PROMPT_MENTOR).toContain("Atue como um mentor de estudos focado em andragogia");
    expect(PROMPT_MENTOR).toContain("Na Rota do Dia a Dia (Exemplos práticos)");
    expect(PROMPT_MENTOR).toContain("Tabela de Decisão / Resumo Visual");
    expect(PROMPT_MENTOR).toContain("Alerta de Pegadinha / Erro Comum");
    expect(PROMPT_MENTOR).toContain("1 pergunta rápida de verificação");
  });
});

describe("PROMPT_AULA_APROFUNDADA (padrão do dono, 11/12/2026)", () => {
  it("tem [MATERIA] e [ASSUNTO] e as regras do padrão aprofundado", () => {
    expect(PROMPT_AULA_APROFUNDADA.split(MARCADOR_MATERIA).length - 1).toBe(1);
    expect(PROMPT_AULA_APROFUNDADA.split(MARCADOR_ASSUNTO).length - 1).toBe(1);
    expect(PROMPT_AULA_APROFUNDADA).toContain("Monte uma AULA APROFUNDADA");
    expect(PROMPT_AULA_APROFUNDADA).toContain(
      "Use exatamente 2 questões reais da banca, de 2 provas diferentes",
    );
    expect(PROMPT_AULA_APROFUNDADA).toContain("Mapa das 2 questões");
    expect(PROMPT_AULA_APROFUNDADA).toContain(
      "o que a banca usou para confundir e qual foi o termo usado para isso",
    );
    expect(PROMPT_AULA_APROFUNDADA).toContain("Um áudio por aula, nunca emendado");
    expect(PROMPT_AULA_APROFUNDADA).toContain("Nada vai para o aplicativo sem a minha aprovação");
  });

  it("substituirMateria troca [MATERIA]; vazia ou 'Todas' mantém o marcador", () => {
    expect(substituirMateria(PROMPT_AULA_APROFUNDADA, "Língua Portuguesa")).toContain(
      "MATÉRIA: Língua Portuguesa",
    );
    expect(substituirMateria(PROMPT_AULA_APROFUNDADA, "")).toBe(PROMPT_AULA_APROFUNDADA);
    expect(substituirMateria(PROMPT_AULA_APROFUNDADA, "Todas")).toBe(PROMPT_AULA_APROFUNDADA);
    // Matéria + assunto juntos, como na tela de Padrões.
    const pronto = substituirAssunto(
      substituirMateria(PROMPT_AULA_APROFUNDADA, "Língua Portuguesa"),
      "Concordância nominal",
    );
    expect(pronto).toContain("ASSUNTO: Concordância nominal");
    expect(pronto).not.toContain(MARCADOR_MATERIA);
    expect(pronto).not.toContain(MARCADOR_ASSUNTO);
  });
});

describe("substituirAssunto", () => {
  it("substitui todas as ocorrências e mantém o negrito", () => {
    expect(substituirAssunto("aprender [ASSUNTO] e rever [ASSUNTO]", "Crase")).toBe(
      "aprender Crase e rever Crase",
    );
    expect(substituirAssunto(PROMPT_MENTOR, "Crase")).toContain("Preciso aprender **Crase**");
    expect(substituirAssunto(PROMPT_MENTOR, "Crase")).not.toContain(MARCADOR_ASSUNTO);
  });

  it("assunto vazio mantém o marcador; sem marcador não muda nada", () => {
    expect(substituirAssunto(PROMPT_MENTOR, "")).toBe(PROMPT_MENTOR);
    expect(substituirAssunto(PROMPT_MENTOR, "   ")).toBe(PROMPT_MENTOR);
    expect(substituirAssunto("sem marcador", "Crase")).toBe("sem marcador");
  });

  it("remove espaços do assunto", () => {
    expect(substituirAssunto("tema [ASSUNTO]", "  Crase  ")).toBe("tema Crase");
  });
});

describe("montarTextoParaCopiar", () => {
  it("só o prompt quando não há prova", () => {
    expect(montarTextoParaCopiar(PROMPT_MENTOR, "Crase")).toBe(
      substituirAssunto(PROMPT_MENTOR, "Crase"),
    );
    expect(montarTextoParaCopiar(PROMPT_MENTOR, "Crase", "")).toBe(
      substituirAssunto(PROMPT_MENTOR, "Crase"),
    );
  });

  it("prompt + prova, separados por linha em branco", () => {
    const texto = montarTextoParaCopiar(PROMPT_MENTOR, "Crase", "Q1. Texto da prova…");
    expect(texto).toContain("Preciso aprender **Crase**");
    expect(texto).toContain("Q1. Texto da prova…");
    expect(texto.indexOf("Q1. Texto da prova…")).toBeGreaterThan(
      texto.indexOf("meu entendimento."),
    );
  });

  it("prompt + prova + gabarito, com o gabarito no fim", () => {
    const texto = montarTextoParaCopiar(PROMPT_MENTOR, "Crase", "Q1. …", "1-A, 2-C");
    expect(texto).toContain("Gabarito:\n1-A, 2-C");
    expect(texto.endsWith("Gabarito:\n1-A, 2-C")).toBe(true);
  });
});

describe("opcoesAssunto", () => {
  it("tópicos da matéria escolhida, na ordem do edital", () => {
    expect(opcoesAssunto(EDITAL, "Língua Portuguesa")).toEqual(["Crase", "Interpretação de texto"]);
    expect(opcoesAssunto(EDITAL, "Direito Administrativo")).toEqual([
      "Crase",
      "Improbidade Administrativa",
    ]);
  });

  it("com 'Todas', a união sem repetir", () => {
    expect(opcoesAssunto(EDITAL, "Todas")).toEqual([
      "Crase",
      "Interpretação de texto",
      "Improbidade Administrativa",
    ]);
    expect(opcoesAssunto(EDITAL, "")).toEqual(opcoesAssunto(EDITAL, "Todas"));
  });

  it("matéria desconhecida ou edital sem matérias → vazio", () => {
    expect(opcoesAssunto(EDITAL, "Matemática")).toEqual([]);
    expect(opcoesAssunto({ ...EDITAL, materias: [] }, "Todas")).toEqual([]);
  });
});

describe("PROMPT_LEGISLACAO_INTERNA", () => {
  it("é o prompt de Legislação Interna / Normas da Corregedoria, com elenco e punições", () => {
    expect(PROMPT_LEGISLACAO_INTERNA).toContain("Legislação Interna");
    expect(PROMPT_LEGISLACAO_INTERNA).toContain("Normas da Corregedoria");
    expect(PROMPT_LEGISLACAO_INTERNA).toContain("Transportadora Carga de AUTOS & Lida");
    for (const nome of [
      "Dr. Leonardo Neves",
      "Antônio Marcos",
      "Tiagão",
      "Adeilton",
      "Ana GG",
      "Rafa boleiro",
      "Comunicação STI Gerencial",
    ]) {
      expect(PROMPT_LEGISLACAO_INTERNA).toContain(nome);
    }
    expect(PROMPT_LEGISLACAO_INTERNA).toContain("PUNIÇÃO");
    expect(PROMPT_LEGISLACAO_INTERNA).toContain("repreensão, suspensão, demissão");
  });
});

describe("PROMPT_MATEMATICA_TECELA", () => {
  it("é o prompt de Matemática da tecelã: linha por linha, frações e comparação", () => {
    expect(PROMPT_MATEMATICA_TECELA).toContain("Matemática");
    expect(PROMPT_MATEMATICA_TECELA).toContain("tecelã ensina a filha a tecer uma roupa");
    expect(PROMPT_MATEMATICA_TECELA).toContain("[COLE AQUI A QUESTÃO COMPLETA, COM AS ALTERNATIVAS]");
    expect(PROMPT_MATEMATICA_TECELA).toContain("receita conhecida");
    expect(PROMPT_MATEMATICA_TECELA).toContain("Fração é novelo cortado");
    expect(PROMPT_MATEMATICA_TECELA).toContain("quem gastou mais ou menos");
  });
});

describe("PROMPT_MATEMATICA_CONCEITO_PURO", () => {
  it("é o modelo conceito puro do dono: simplificar, inteiro em fração e o que falta", () => {
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("conceito puro de fração");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("simplifique, dividindo cima e baixo pelo mesmo número");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("Diga a simplificação em voz alta");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("Vírgula não é barra");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("Razão compara parte com parte (7/5)");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("fração do total compara parte com inteiro (7/12)");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("o que falta para chegar ao inteiro");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("partes somam o inteiro");
    expect(PROMPT_MATEMATICA_CONCEITO_PURO).toContain("Não cite meu nome");
  });
});

describe("PROMPT_LEITURA_RESUMIDA_CAPITULO", () => {
  it("é o modelo do dono (25/12/2026): só leitura, estrutura única, sem inventar", () => {
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain(
      "Você é professor de legislação para concursos públicos brasileiros.",
    );
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain(
      "É só leitura: NÃO gere questões, NÃO gere simulado e NÃO faça pergunta de verificação.",
    );
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("Matéria: [MATÉRIA]");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("Capítulo / tópico do edital: [CAPÍTULO]");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("Banca: [BANCA]");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("Cargo: [CARGO]");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain(
      "Resuma APENAS o capítulo/tópico pedido.",
    );
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain(
      "Contagem só de prova real contada. Nunca estime relevância.",
    );
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("1. Síntese para leitura rápida");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("2. Artigos essenciais");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("3. Pegadinhas da banca");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("4. Para memorizar");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain("5. Questões reais deste capítulo");
    expect(PROMPT_LEITURA_RESUMIDA_CAPITULO).toContain(
      '"Regra de ouro: [a regra do capítulo em uma frase]."',
    );
  });
});

describe("PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES", () => {
  it("é o modelo linha por linha do dono: trecho/pegar/fazer, partes (k), porcentagem reversa e resumo", () => {
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "lendo o enunciado linha por linha como se estivesse riscando a prova com uma caneta",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      '- Trecho: "[copie a frase ou parte dela]"',
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "- O que pegar: [número, razão ou palavra-chave]",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "- O que fazer agora: [a conta ou ação imediata]",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "1. Ache o total e a razão de cada grupo (respeitando a ordem pedida).",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "2. Calcule o valor de 1 parte (total ÷ soma das partes).",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "mostre o atalho de soma direta; se forem diferentes, multiplique antes de somar",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "4. Monte a fração na ordem solicitada e simplifique até a forma irredutível.",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "porcentagem reversa, subtraia (ou some) de 100%, tire a vírgula quando ajudar e faça a divisão direta",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "Ao final, entregue um resumo de 1 linha para revisão.",
    );
    expect(PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES).toContain(
      "Questão: [COLE O ENUNCIADO AQUI]",
    );
  });
});

describe("PROMPT_DIREITO_LINHA_POR_LINHA", () => {
  it("é o modelo de Direito do dono: trecho/pegar/fazer, filtro das alternativas e regra de ouro", () => {
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "Resolva esta questão de Direito passo a passo, lendo o enunciado linha por linha como se estivesse riscando a prova com uma caneta",
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      '- Trecho: "[copie a frase ou parte dela]"',
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "- O que pegar: [verbo de comando, sujeito/qualidade do agente, instituto jurídico, competência, prazo, requisito ou exceção]",
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "- O que fazer agora: [regra legal aplicável, enquadramento na matéria e o que já dá para descartar ou confirmar]",
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      '1. Destaque as palavras absolutas ou de exceção ("somente", "apenas", "sempre", "nunca", "salvo", "exceto", "em qualquer hipótese", "dispensa", "independe", "imprescindível").',
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "2. Identifique a pegadinha clássica da banca",
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "3. Aponte o erro específico de cada alternativa incorreta e confirme o motivo da correta.",
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "4. Cite o artigo exato da Constituição Federal, código ou lei aplicável",
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "Ao final, entregue uma regra de ouro em 1 linha para revisão rápida.",
    );
    expect(PROMPT_DIREITO_LINHA_POR_LINHA).toContain(
      "Questão: [COLE O ENUNCIADO E AS ALTERNATIVAS AQUI]",
    );
  });
});

import { PRD_PADRAO_UNICO, substituirBancaCargo } from "./prompt-mentor";
describe("padrão único todas as bancas", () => {
  it("substitui banca e cargo do estudo ativo", () => {
    expect(substituirBancaCargo("[CARGO]/[BANCA]", "Cebraspe", "Agente de Polícia")).toBe(
      "Agente de Polícia/Cebraspe",
    );
    expect(PRD_PADRAO_UNICO).toContain("todas as bancas");
  });
});
