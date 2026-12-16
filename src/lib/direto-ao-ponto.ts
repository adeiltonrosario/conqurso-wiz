/**
 * Direto ao ponto — lógica pura de leitura da questão.
 *
 * Separa o comando do texto-base guardado no enunciado e encontra o
 * parágrafo que o comando aponta ("3º parágrafo"), para destacar em
 * verde. Conservador de propósito: sem correspondência clara e
 * verificável no próprio enunciado, não separa nem destaca nada —
 * destaque inventado ensina o lugar errado.
 */

import { materiaEquivalente, type EditalEstado } from "./edital";
import { assuntoCanonico } from "./assunto-canonico";
import {
  itensDaMateria,
  nivelEstrelaDoItem,
  numerosDoArtigo,
  type ItemLeitura,
  type NivelEstrela,
} from "./leis-resumidas";
import type { Questao } from "./ai.functions";

export type QuestaoSeparada = {
  /** Parágrafos do texto-base (vazio quando não há texto separado). */
  texto: string[];
  /** Comando da questão, separado do texto. */
  comando: string;
  /** Texto longo o bastante para ficar oculto atrás do olho. */
  textoLongo: boolean;
  /** Índice (em `texto`) do parágrafo apontado pelo comando, ou null. */
  paragrafoDestacado: number | null;
  /** Trecho do comando que aponta o lugar ("3º parágrafo"), ou null. */
  termoApontado: string | null;
};

const INICIOS_DE_COMANDO =
  /^(assinale|marque|indique|aponte|de acordo|segundo|conforme|considerando|nos termos|em conformidade|está em conformidade|é correto|é incorreto|constitui|no \d|na \d|no primeiro|no segundo|no terceiro|no quarto|no quinto|no último|o texto|a frase|a alternativa|o sinal|a palavra|a expressão|o vocábulo|nessas condições|diante do texto|com base)/i;

function pareceComando(paragrafo: string): boolean {
  const p = paragrafo.trim();
  if (!p || p.length > 400) return false;
  if (INICIOS_DE_COMANDO.test(p)) return true;
  // Pergunta curta no fim do enunciado também é comando claro.
  if (p.endsWith("?") && p.length <= 300) return true;
  return false;
}

const ORDINAIS: Record<string, number> = {
  primeiro: 1,
  segundo: 2,
  terceiro: 3,
  quarto: 4,
  quinto: 5,
  sexto: 6,
  sétimo: 7,
  setimo: 7,
  oitavo: 8,
  nono: 9,
  décimo: 10,
  decimo: 10,
};

/** Parágrafo de instrução/título não conta como parágrafo do texto. */
function ehInstrucaoOuTitulo(paragrafo: string): boolean {
  const p = paragrafo.trim();
  if (/^(leia|considere) o texto/i.test(p)) return true;
  if (/^\[texto-base/i.test(p)) return true;
  // Título: curto, sem ponto final de frase.
  if (p.length <= 80 && !/[.!?:;]$/.test(p) && !p.includes(". ")) return true;
  return false;
}

function paragrafoApontado(
  comando: string,
  texto: string[],
): { indice: number; termo: string } | null {
  const corpo = texto
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => !ehInstrucaoOuTitulo(p));
  if (corpo.length === 0) return null;

  const numerico = comando.match(/(\d{1,2})\s*[ºo°]?\s*parágrafo/i);
  const porExtenso = comando.match(
    /(primeiro|segundo|terceiro|quarto|quinto|sexto|sétimo|setimo|oitavo|nono|décimo|decimo|último|ultimo)\s+parágrafo/i,
  );

  let numero: number | null = null;
  let termo: string | null = null;
  if (numerico) {
    numero = Number(numerico[1]);
    termo = numerico[0];
  } else if (porExtenso) {
    const palavra = (porExtenso[1] ?? "").toLowerCase();
    numero = palavra.startsWith("últim") || palavra.startsWith("ultim")
      ? corpo.length
      : (ORDINAIS[palavra] ?? null);
    termo = porExtenso[0];
  }
  if (!numero || !termo || numero < 1 || numero > corpo.length) return null;
  const alvo = corpo[numero - 1];
  if (!alvo) return null;
  return { indice: alvo.i, termo };
}

export function separarComando(enunciado: string): QuestaoSeparada {
  const paragrafos = enunciado
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  let texto: string[] = [];
  let comando = enunciado.trim();

  if (paragrafos.length >= 2) {
    const ultimo = paragrafos[paragrafos.length - 1] ?? "";
    if (pareceComando(ultimo)) {
      texto = paragrafos.slice(0, -1);
      comando = ultimo;
    }
  } else if (paragrafos.length === 1) {
    // Texto e comando na mesma massa, separados por quebra simples:
    // só separa se a última linha for comando claro e o resto for longo.
    const linhas = (paragrafos[0] ?? "").split(/\n/).map((l) => l.trim()).filter(Boolean);
    const ultima = linhas[linhas.length - 1] ?? "";
    if (linhas.length >= 3 && pareceComando(ultima)) {
      texto = linhas.slice(0, -1);
      comando = ultima;
    }
  }

  const tamanhoTexto = texto.join("\n\n").length;
  const textoLongo = texto.length > 0 && (tamanhoTexto > 600 || texto.length >= 3);
  const apontado = texto.length > 0 ? paragrafoApontado(comando, texto) : null;

  return {
    texto,
    comando,
    textoLongo,
    paragrafoDestacado: apontado?.indice ?? null,
    termoApontado: apontado?.termo ?? null,
  };
}

/**
 * Grifo das questões de lei (correção do dono, 16/12/2026): o comando
 * NÃO vai todo pintado; grifa-se só a linha que condiz com o artigo da
 * resposta. Dois níveis: manual conferido questão a questão (pega
 * sinônimo/paráfrase, mapa em grifos-lei.ts) e automático, quando um
 * trecho do comando casa com o texto conhecido do artigo.
 */
import { GRIFOS_LEI_MANUAIS, type GrifoLeiManual } from "./grifos-lei";

export type GrifoLei = {
  /** Trecho literal do comando a grifar, ou null sem grifo. */
  trecho: string | null;
  /** Artigo que decide (ex.: "art. 320 do Código Penal"), ou null. */
  artigo: string | null;
  /** Texto do artigo/inciso por extenso, quando conferido. */
  textoArtigo: string | null;
  origem: "manual" | "automatico" | null;
};

function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

type Token = { palavra: string; inicio: number; fim: number };

function tokens(s: string): Token[] {
  const out: Token[] = [];
  const re = /[\p{L}\p{N}]+/gu;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s)) !== null) {
    out.push({ palavra: normalizar(m[0]), inicio: m.index, fim: m.index + m[0].length });
  }
  return out;
}

/**
 * Maior sequência de palavras (≥5) do comando que aparece, na mesma
 * ordem, no texto do artigo — casamento igual/quase igual, sem acento
 * nem pontuação. Devolve o trecho literal do comando, ou null.
 */
export function grifoAutomatico(comando: string, textoArtigo: string): string | null {
  const a = tokens(comando);
  const b = tokens(textoArtigo).map((t) => t.palavra);
  if (a.length < 5 || b.length < 5) return null;
  let melhor: { inicio: number; fim: number; n: number } | null = null;
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      if (a[i]?.palavra !== b[j]) continue;
      let n = 0;
      while (a[i + n]?.palavra && a[i + n]?.palavra === b[j + n]) n++;
      if (n >= 5 && (!melhor || n > melhor.n)) {
        melhor = { inicio: a[i]?.inicio ?? 0, fim: a[i + n - 1]?.fim ?? 0, n };
      }
    }
  }
  return melhor ? comando.slice(melhor.inicio, melhor.fim) : null;
}

/** Chave estável: tira o prefixo do banco ("caderno:Q123" → "Q123"). */
function chaveQuestao(id: string): string {
  return id.replace(/^[a-z]+:/i, "");
}

export function resolverGrifoLei(questao: {
  id: string;
  comando: string;
  /** Parágrafos do caso concreto/texto, onde o grifo também pode cair. */
  texto?: string[];
  artigoGuardado?: string | null;
}): GrifoLei {
  const tudo = [questao.comando, ...(questao.texto ?? [])].join("\n\n");
  const manual: GrifoLeiManual | undefined =
    GRIFOS_LEI_MANUAIS[chaveQuestao(questao.id)] ??
    // Questão do acervo do dono (id desconhecido): casa pelo trecho
    // literal conferido, que só aparece naquela questão.
    Object.values(GRIFOS_LEI_MANUAIS).find(
      (g) => g.trecho && g.trecho.length >= 30 && tudo.includes(g.trecho),
    );
  if (manual) {
    const trecho =
      manual.trecho && tudo.includes(manual.trecho) ? manual.trecho : null;
    return {
      trecho,
      artigo: manual.artigo,
      textoArtigo: manual.textoArtigo,
      origem: trecho ? "manual" : null,
    };
  }
  // Automático: artigo guardado casa com texto de artigo já conferido
  // no mapa manual; grifa só se o comando repete a linha do artigo.
  const guardado = normalizar(questao.artigoGuardado ?? "");
  if (guardado) {
    for (const g of Object.values(GRIFOS_LEI_MANUAIS)) {
      if (!g.artigo || !g.textoArtigo) continue;
      const ref = normalizar(g.artigo);
      const numero = ref.match(/art (\d+)/)?.[1];
      if (!numero || !new RegExp(`\\b${numero}\\b`).test(guardado)) continue;
      const trecho = grifoAutomatico(questao.comando, g.textoArtigo);
      if (trecho) {
        return { trecho, artigo: g.artigo, textoArtigo: g.textoArtigo, origem: "automatico" };
      }
    }
  }
  return {
    trecho: null,
    artigo: questao.artigoGuardado?.trim() || null,
    textoArtigo: null,
    origem: null,
  };
}


/** Nomes da mesma matéria entre o edital e o acervo. */
const MATERIAS_MESMA: string[][] = [
  ["informática", "noções de informática"],
  ["língua portuguesa", "português"],
];

function mesmaMateria(a: string, b: string) {
  const x = a.trim().toLowerCase();
  const y = b.trim().toLowerCase();
  if (x === y) return true;
  if (materiaEquivalente(a, b)) return true;
  return MATERIAS_MESMA.some((grupo) => grupo.includes(x) && grupo.includes(y));
}

/**
 * Questões do Direto ao ponto. Regra do dono (16/12/2026):
 * "Independente do cargo o que manda é o assunto cobrado no edital
 * com nossas relevâncias, aqui é um treino de cada assunto como a
 * banca cobra e o usuario tem que ficar sabendo como resolver."
 * Logo: NENHUM filtro por cargo — questão de qualquer cargo entra,
 * desde que a matéria esteja no edital ativo. Banca: mantém o
 * comportamento atual (sem filtro de banca; o acervo mistura o que
 * já estava misturado). Só questões com gabarito.
 */
export function questoesDiretoAoPonto(
  _edital: EditalEstado,
  questoes: Questao[],
  materiaAtiva: string,
): Questao[] {
  if (!materiaAtiva) return [];
  return questoes.filter(
    (q) => mesmaMateria(q.materia, materiaAtiva) && q.alternativas.some((a) => a.correta),
  );
}

export type GrupoAssunto = {
  /** Nome do assunto (item do Top 7/relevância, ou grupo final). */
  assunto: string;
  /** Posição no ranking da matéria (1 = mais cobrado), ou null. */
  posicao: number | null;
  /** Estrelas da relevância contada, ou null sem dado. */
  estrelas: NivelEstrela | null;
  questoes: Questao[];
};

const PARADAS = new Set([
  "de", "da", "do", "das", "dos", "e", "em", "no", "na", "nos", "nas",
  "a", "o", "as", "os", "ao", "aos", "para", "com", "por", "art", "arts",
]);

function palavras(texto: string): string[] {
  return normalizar(texto)
    .split(" ")
    .filter((w) => w.length > 3 && !PARADAS.has(w) && !/^\d+$/.test(w));
}

/** Nome curto do item: antes do travessão/parêntese de artigos. */
function nomeCurto(item: ItemLeitura): string {
  return item.artigo.split(/\s+—\s+|\s+\(/)[0]?.trim() || item.artigo;
}

/**
 * Item da relevância (Top 7 e demais cobrados) a que a questão
 * pertence, ou null. Casamento conservador, nesta ordem: nome
 * canônico igual/contido; número de artigo dentro da faixa do item
 * (faixa mais específica vence); palavras distintivas em comum.
 */
function itemDaQuestao(q: Questao, itens: ItemLeitura[]): number | null {
  const canon = assuntoCanonico(q.materia, q.assunto) ?? "";
  const alvo = normalizar(canon);
  if (alvo) {
    for (let i = 0; i < itens.length; i++) {
      const item = itens[i]!;
      const nome = normalizar(item.artigo);
      const curto = normalizar(nomeCurto(item));
      if (alvo === nome || alvo === curto) return i;
    }
    for (let i = 0; i < itens.length; i++) {
      const item = itens[i]!;
      const nome = normalizar(item.artigo);
      const curto = normalizar(nomeCurto(item));
      if (
        (curto.length >= 5 && (alvo.includes(curto) || curto.includes(alvo))) ||
        (alvo.length >= 8 && nome.includes(alvo))
      ) {
        return i;
      }
    }
  }
  // Artigo que decide / faixa citada no assunto (lei): número dentro
  // da faixa do item; entre vários, a faixa menor (mais específica).
  const numeros = new Set<number>([
    ...numerosDoArtigo(q.artigo ?? ""),
    ...numerosDoArtigo(canon),
  ]);
  if (numeros.size > 0) {
    let melhor: { i: number; tamanho: number } | null = null;
    for (let i = 0; i < itens.length; i++) {
      const faixa = numerosDoArtigo(itens[i]!.artigo);
      if (faixa.size === 0) continue;
      if ([...numeros].some((n) => faixa.has(n))) {
        if (!melhor || faixa.size < melhor.tamanho) melhor = { i, tamanho: faixa.size };
      }
    }
    if (melhor) return melhor.i;
  }
  // Artigo conhecido fora de todas as faixas: não força pelo tema
  // (improbidade art. 12 não é o item "Arts. 9º e 11").
  if (numeros.size > 0) return null;
  // Palavras distintivas: pelo menos 2 em comum e metade do assunto.
  const doAssunto = palavras(canon);
  if (doAssunto.length >= 2) {
    let melhor: { i: number; comuns: number } | null = null;
    for (let i = 0; i < itens.length; i++) {
      const doItem = new Set(palavras(itens[i]!.artigo));
      const comuns = doAssunto.filter((w) => doItem.has(w)).length;
      if (comuns >= 2 && comuns * 2 >= doAssunto.length) {
        if (!melhor || comuns > melhor.comuns) melhor = { i, comuns };
      }
    }
    if (melhor) return melhor.i;
    // Palavra distintiva única: "Recursos Criminais" só casa com o
    // item de Recursos da matéria; se dois itens têm a palavra, não chuta.
    for (const w of doAssunto) {
      if (w.length < 5) continue;
      const donos = itens
        .map((item, i) => ({ i, tem: palavras(item.artigo).includes(w) }))
        .filter((d) => d.tem);
      if (donos.length === 1) return donos[0]!.i;
    }
  }
  return null;
}

/**
 * Lista organizada por ASSUNTO dentro da matéria, na ordem da
 * relevância contada (Top 7 primeiro, com estrelas). Questão cujo
 * assunto não casa com item da matéria vai para o grupo final
 * "Outros assuntos da matéria" — nunca escondida (matéria zerada
 * não volta). Dentro do assunto, a ordem de chegada se mantém.
 */
export function agruparPorAssunto(questoes: Questao[], materiaAtiva: string): GrupoAssunto[] {
  const itens = itensDaMateria(materiaAtiva);
  const grupos = new Map<number, Questao[]>();
  const outros: Questao[] = [];
  for (const q of questoes) {
    const i = itens.length > 0 ? itemDaQuestao(q, itens) : null;
    if (i === null) {
      outros.push(q);
    } else {
      const lista = grupos.get(i) ?? [];
      lista.push(q);
      grupos.set(i, lista);
    }
  }
  const ordenados: GrupoAssunto[] = [...grupos.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([i, lista]) => ({
      assunto: itens[i]!.artigo,
      posicao: i + 1,
      estrelas: nivelEstrelaDoItem(itens[i]!, i),
      questoes: lista,
    }));
  if (outros.length > 0) {
    ordenados.push({
      assunto: "Outros assuntos da matéria",
      posicao: null,
      estrelas: null,
      questoes: outros,
    });
  }
  return ordenados;
}
