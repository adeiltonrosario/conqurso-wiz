/**
 * Direto ao ponto — lógica pura de leitura da questão.
 *
 * Separa o comando do texto-base guardado no enunciado e encontra o
 * parágrafo que o comando aponta ("3º parágrafo"), para destacar em
 * verde. Conservador de propósito: sem correspondência clara e
 * verificável no próprio enunciado, não separa nem destaca nada —
 * destaque inventado ensina o lugar errado.
 */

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
