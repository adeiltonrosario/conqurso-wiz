/**
 * Direto ao ponto — lógica pura de leitura da questão.
 *
 * Separa o comando do texto-base guardado no enunciado e encontra o
 * parágrafo que o comando aponta ("3º parágrafo"), para destacar em
 * verde. Conservador de propósito: sem correspondência clara e
 * verificável no próprio enunciado, não separa nem destaca nada —
 * destaque inventado ensina o lugar errado.
 */

import { cargoEquivalente, materiaEquivalente, type EditalEstado } from "./edital";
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
 * Questões do Direto ao ponto: matéria ativa + cargo equivalente, com
 * gabarito. NÃO filtra por tópico/assunto do edital — o assunto guardado
 * na questão é detalhado ("Administração Pública – Disposições Gerais e
 * Servidores Públicos") e não casa com o tópico resumido do edital, o
 * que zerava Constitucional (16/12/2026). Banca/cargo seguem a tela
 * Questões; as outras telas não mudam.
 */
export function questoesDiretoAoPonto(
  edital: EditalEstado,
  questoes: Questao[],
  materiaAtiva: string,
): Questao[] {
  if (!materiaAtiva) return [];
  const cargoAtivo = (edital.cargoAtivo ?? "").trim();
  return questoes.filter(
    (q) =>
      mesmaMateria(q.materia, materiaAtiva) &&
      cargoEquivalente(q.cargo ?? "", cargoAtivo) &&
      q.alternativas.some((a) => a.correta),
  );
}
