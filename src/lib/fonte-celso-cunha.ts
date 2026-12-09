/**
 * Celso Cunha como FONTE DE EXPLICAÇÃO das questões de Língua
 * Portuguesa do Treinar — aprovado pelo senhor Adeilton (09/12/2026).
 *
 * O QUE É: abaixo da explicação da questão ("Por quê:" / peladinha),
 * uma regra curta aplicada àquela questão, com a fonte escrita:
 * "Fonte: Nova Gramática do Português Contemporâneo, Celso Cunha."
 *
 * O QUE NÃO É: o livro NÃO está no aplicativo. Não há PDF baixado,
 * não há trecho copiado do livro e não há número de página citado.
 * Cada regra abaixo é escrita com as nossas palavras, a partir do
 * conteúdo já aprovado e verificado no aplicativo:
 * - as definições de Sintaxe do Top 7 (`guia-top7.ts` — Concordância,
 *   Regência e Colocação, com a frase "Sintaxe é C-R-C");
 * - a leitura e o insight dos Pares VUNESP Fase 1 (`vunesp-fase1.ts` —
 *   Par 9 Crase, Par 12 Regência, Par 13 Colocação, Par 14
 *   Concordância, Par 15 Pontuação, Par 16 Morfologia);
 * - a contagem de Crase em `leis-resumidas.ts` (17 em 15 provas;
 *   crase mascarada em regência).
 *
 * REGRA DE OURO: se o assunto da questão não tem regra verificada
 * aqui, a função devolve `undefined` e a fonte NÃO aparece — a
 * questão fica só com a explicação que já tinha. Nunca inventar
 * regra, trecho ou página do livro.
 */

export const FONTE_CELSO_CUNHA =
  "Fonte: Nova Gramática do Português Contemporâneo, Celso Cunha.";

export type RegraGramatica = {
  /** Assunto da regra, como aparece no Top 7 / no assunto da questão. */
  assunto: string;
  /** Regra curta, em nossas palavras, aplicada à questão. */
  regra: string;
};

const REGRAS: RegraGramatica[] = [
  {
    assunto: "Concordância",
    regra:
      "O verbo concorda com o sujeito em número e pessoa; o adjetivo concorda com o nome em gênero e número. Para acertar, localize o sujeito antes de olhar o verbo: a banca troca um número ou um gênero só. Dois casos escondidos: o verbo “haver”, no sentido de “existir”, é impessoal e não vai para o plural (“haja”, não “hajam”); com o “se” apassivador, o verbo concorda com o sujeito (“Buscam-se meios”, não “Busca-se meios”).",
  },
  {
    assunto: "Regência",
    regra:
      "Cada verbo ou nome pede a sua preposição: “assistir ao jogo”, “visar ao cargo”. A troca da banca é a preposição — um “a” por “em”, ou a falta dela. Leia o verbo e pergunte qual preposição ele pede antes de olhar as alternativas.",
  },
  {
    assunto: "Colocação",
    regra:
      "O pronome átono fica antes do verbo (próclise), no meio (mesóclise) ou depois (ênclise). No início da frase, não se começa com pronome átono: “Diga-me”, não “Me diga”. A banca troca só a posição do pronome.",
  },
  {
    assunto: "Crase",
    regra:
      "Crase é a fusão da preposição “a” com o artigo “a”: só há crase quando a regência pede “a” E a palavra seguinte admite o artigo feminino. E a crase pode vir mascarada: o enunciado fala de regência, mas a troca está no “à” das alternativas.",
  },
  {
    assunto: "Pontuação",
    regra:
      "Dois-pontos introduzem o que foi anunciado antes: explicação, detalhamento, enumeração ou citação. A vírgula pode marcar a omissão (elipse) do verbo. A banca troca um sinal só — e o sentido muda junto.",
  },
  {
    assunto: "Morfologia",
    regra:
      "O tempo verbal diz quando e como a ação acontece: o pretérito imperfeito descreve uma rotina no passado (“era”, “olhava”); o perfeito conclui a ação. E cada preposição tem o seu sentido: “por” e “de” podem indicar causa.",
  },
  {
    assunto: "Sintaxe",
    regra:
      "Sintaxe é C-R-C: Concorda, Rege, Coloca. Na reescrita, a VUNESP troca só um detalhe: um número, uma preposição ou a posição do pronome.",
  },
];

/** Normaliza para comparar sem acento e sem diferença de maiúscula. */
function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/**
 * Regra de gramática para um assunto (título de Par ou `assunto` da
 * questão). Devolve `undefined` quando o assunto não tem regra
 * verificada — Interpretação e Significação, por exemplo, não têm
 * regra de gramática aqui e ficam sem a fonte.
 */
export function regraGramaticaPorAssunto(
  assunto: string | undefined,
): RegraGramatica | undefined {
  if (!assunto) return undefined;
  const texto = normalizar(assunto);
  if (texto.includes("crase")) return REGRAS[3];
  if (texto.includes("regencia")) return REGRAS[1];
  if (texto.includes("colocacao")) return REGRAS[2];
  if (texto.includes("concordancia")) return REGRAS[0];
  if (texto.includes("pontuacao")) return REGRAS[4];
  if (texto.includes("morfologia")) return REGRAS[5];
  if (texto.includes("sintaxe")) return REGRAS[6];
  return undefined;
}

/**
 * Regra de gramática para um Par Estratégico, pelo título do par.
 * Só vale para Língua Portuguesa: Par de outra matéria nunca ganha
 * a fonte de gramática, mesmo que o título tenha palavra parecida.
 */
export function regraGramaticaDoPar(par: {
  titulo: string;
  materia: string;
}): RegraGramatica | undefined {
  if (normalizar(par.materia) !== "lingua portuguesa") return undefined;
  return regraGramaticaPorAssunto(par.titulo);
}

/** Todos os assuntos de gramática que já têm regra verificada. */
export function assuntosComRegra(): string[] {
  return REGRAS.map((r) => r.assunto);
}
