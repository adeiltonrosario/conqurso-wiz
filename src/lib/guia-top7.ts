/**
 * Guia organizado do Top 7 — mesma ordem da prévia de Sintaxe aprovada
 * pelo senhor Adeilton (09/12/2026), aplicada a todos os itens do Top 7:
 *
 *   1. Título + texto curto do que é cobrado (o `resumo` do item)
 *   2. Relevância (quantas questões em quantas provas)
 *   3. Definições dos subtemas, cada uma com um exemplo curto
 *   4. "Como cai na prova" (o jeito que a banca cobra)
 *   5. Tabela por prova (prova, quantidade, o que mais caiu)
 *   6. Frase para gravar no fim
 *
 * REGRA: só entram dados que já existem no aplicativo. As definições,
 * o "como cai" e a frase para gravar só existem no registro
 * `GUIAS_DETALHADOS` — hoje só Sintaxe tem esse registro, porque foi
 * o único aprovado pelo senhor com esse conteúdo. Os demais itens
 * ficam sem esses blocos (o componente omite o bloco) em vez de
 * inventar definição, exemplo ou frase. A tabela por prova é DERIVADA
 * do campo `exemplo` já contado em `leis-resumidas.ts`: nas matérias
 * de Língua Portuguesa o exemplo já traz "ano: N questões"; nas
 * demais, a tabela conta as citações de questão (Q..) agrupadas por
 * prova. A soma da tabela pode ficar abaixo do total contado quando
 * o exemplo cita questões sem número ("+ 2 não identificadas") ou
 * quando uma questão vale para dois itens — nesses casos o componente
 * mostra a diferença, sem arredondar.
 */

export type DefinicaoSubtema = {
  nome: string;
  definicao: string;
  exemplo: string;
};

export type GuiaDetalhado = {
  definicoes: DefinicaoSubtema[];
  comoCai: string;
  fraseParaGravar: string;
  /** Nota que já estava no exemplo contado, abaixo da tabela (ex.: a questão que falta). */
  notaTabela?: string | undefined;
};

/**
 * Guias com definições, "como cai" e frase para gravar aprovados.
 * Chave = `artigo` exato do item em LEITURA_RESUMIDA.
 * Hoje só Sintaxe — os demais itens não têm esse conteúdo nos dados.
 */
export const GUIAS_DETALHADOS: Record<string, GuiaDetalhado> = {
  "Sintaxe (concordância, regência e colocação)": {
    definicoes: [
      {
        nome: "Concordância",
        definicao: "O verbo concorda com o sujeito; o adjetivo concorda com o nome.",
        exemplo: "“Faz cinco anos” — e não “Fazem cinco anos”.",
      },
      {
        nome: "Regência",
        definicao: "Qual preposição o verbo ou o nome pede.",
        exemplo: "“assistir ao jogo”, “visar ao cargo”.",
      },
      {
        nome: "Colocação",
        definicao: "Onde fica o pronome: antes, no meio ou depois do verbo.",
        exemplo: "“Diga-me” — e não “Me diga” no início da frase.",
      },
    ],
    comoCai:
      "A banca reescreve uma frase certa de outro jeito. O senhor julga se ela mantém o mesmo sentido e segue a norma-padrão. A troca é de um detalhe só: um número, uma preposição ou a posição do pronome.",
    fraseParaGravar:
      "Sintaxe é C-R-C: Concorda, Rege, Coloca. Na reescrita, a VUNESP troca só um detalhe.",
    notaTabela:
      "Lista soma 49 questões únicas. Falta 1 para os 50 — candidatas: 2023 Q24, 08/09 Q21 ou reaplicação Q19.",
  },
};

export function guiaDetalhadoDe(artigo: string): GuiaDetalhado | undefined {
  return GUIAS_DETALHADOS[artigo];
}

export type LinhaTabelaPorProva = {
  prova: string;
  questoes: number;
  foco: string;
};

/** Rótulo de prova normalizado para exibição. */
function rotuloProva(rotulo: string): string {
  if (rotulo === "2024-09-08" || rotulo === "08/09") return "2024 (08/09)";
  if (rotulo === "2024-11-24" || rotulo.startsWith("Reaplicação") || rotulo === "reaplicação")
    return "Reaplicação 2024";
  if (rotulo === "2023-05-28") return "2023";
  return rotulo;
}

/**
 * Rótulos de prova que aparecem no `exemplo`, do mais específico para
 * o mais genérico (a ordem evita que "Escrevente 2025" vire "2025").
 */
const ROTULOS_PROVA =
  /(Reaplicação 2024(?:-11-24)?|reaplicação|Analista 2025|Oficial 2024|Assistente 2024|Psicólogo 2024|Escrevente 2025|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2025|2024)/g;

/** Corta as cláusulas "Não conta(m): ..." — questões citadas ali não valem. */
function semNaoConta(texto: string): string {
  return texto.replace(/Não contam?:[^.]*\.(?=\s+[A-Z]|$)/g, "");
}

/** Conta as questões citadas num trecho: intervalos Q77–Q81 valem o tamanho do intervalo. */
function contarCitacoes(trecho: string): number {
  const numeros = new Set<number>();
  const intervalos = trecho.matchAll(/Q(\d+)\s*(?:–|-)\s*Q(\d+)/g);
  for (const m of intervalos) {
    const inicio = Number(m[1] ?? 0);
    const fim = Number(m[2] ?? 0);
    for (let n = inicio; n <= fim; n++) numeros.add(n);
  }
  const avulsas = trecho.matchAll(/Q(\d+)/g);
  for (const m of avulsas) {
    const n = m[1];
    if (n !== undefined) numeros.add(Number(n));
  }
  return numeros.size;
}

/** Descritores curtos dentro do parêntese de um segmento "ano: N (...)". */
function focoDeSegmentoListado(segmento: string): string {
  const dentro = segmento.match(/\(([^)]*)\)/);
  const conteudo = dentro?.[1];
  if (!conteudo) return "—";
  const partes = conteudo
    .split(/,\s*/)
    .map((p) => (p.replace(/^Q\d+\s+[A-E]\s+/, "").split(" — ")[0] ?? "").trim())
    .flatMap((p) => p.split(" + ").map((x) => x.trim()))
    .map((p) => p.replace(/\s*\([^)]*\)\s*/g, "").trim())
    .filter((p) => p.length > 1);
  const unicos = [...new Set(partes)].slice(0, 3);
  if (unicos.length === 0) return "—";
  return unicos.map((u, i) => (i === 0 ? u.charAt(0).toUpperCase() + u.slice(1) : u)).join(", ");
}

/** Foco de um trecho narrativo: o que vem depois do primeiro travessão. */
function focoDeTrechoNarrativo(trecho: string): string {
  const apos = trecho.split("—")[1] ?? trecho;
  const limpo = (apos
    .replace(/Q\d+[^,;.]*/g, "")
    .replace(/^\s*(art\.|arts\.)\s*[^,;]*,?\s*/i, "")
    .replace(/^[\s,;:.]+/, "")
    .split(/[;,]/)[0] ?? "").trim();
  if (limpo.length < 3) return "—";
  const curto = limpo.length > 60 ? `${limpo.slice(0, 57).trimEnd()}…` : limpo;
  return curto.charAt(0).toUpperCase() + curto.slice(1);
}

/**
 * Tabela por prova derivada do `exemplo` contado do item.
 * - Segmento "ano: N (...)" (Língua Portuguesa): usa o N explícito.
 * - Demais: conta as citações de questão agrupadas por prova.
 * Devolve [] quando o exemplo não permite agrupar por prova.
 */
export function parseTabelaPorProva(exemplo: string | undefined): LinhaTabelaPorProva[] {
  if (!exemplo) return [];
  // A nota final "(Total listado: ...)" é reconciliação, não citação de questão.
  const texto = semNaoConta(exemplo).split("(Total listado:")[0] ?? "";
  const marcadores = [...texto.matchAll(ROTULOS_PROVA)];
  if (marcadores.length === 0) return [];
  const linhas: LinhaTabelaPorProva[] = [];
  for (let i = 0; i < marcadores.length; i++) {
    const m = marcadores[i];
    if (!m) continue;
    const inicio = (m.index ?? 0) + m[0].length;
    const fim = marcadores[i + 1]?.index ?? texto.length;
    const trecho = texto.slice(inicio, fim);
    const explicito = trecho.match(/^\s*:\s*(\d+)/);
    const questoes = explicito ? Number(explicito[1]) : contarCitacoes(trecho);
    if (questoes === 0) continue;
    const prova = rotuloProva(m[0]);
    const foco = explicito ? focoDeSegmentoListado(trecho) : focoDeTrechoNarrativo(trecho);
    const ja = linhas.find((l) => l.prova === prova);
    if (ja) {
      ja.questoes += questoes;
    } else {
      linhas.push({ prova, questoes, foco });
    }
  }
  return linhas;
}

export function somaTabela(linhas: LinhaTabelaPorProva[]): number {
  return linhas.reduce((s, l) => s + l.questoes, 0);
}
