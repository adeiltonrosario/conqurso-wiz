/**
 * Limpeza local (sem IA) do texto legal vindo do PDF: dispositivos revogados/vetados
 * e restos de cabeçalho/rodapé do Vade Mecum.
 */

const RE_REVOGADO = /\(\s*(revogad[oa]s?|vetad[oa]s?|suprimid[oa]s?)\b/i;

/**
 * Dispositivo marcado como revogado, vetado ou suprimido (texto tachado
 * no PDF). A nota só revoga o dispositivo inteiro: parágrafo revogado
 * dentro de artigo vigente NÃO apaga o artigo — o art. 1º da Lei
 * 8.429/1992 tem o parágrafo único revogado e §§ vigentes, e sumia do
 * filtro Top 7 como lacuna (27/12/2026). Classe inteira.
 */
export function ehRevogado(texto: string) {
  const t = (texto ?? "").trim();
  if (!t) return false;
  const nota = RE_REVOGADO.exec(t);
  if (!nota) {
    // "Art. 5º Revogado." sem parênteses, quando é praticamente o texto todo.
    return /^(revogad[oa]s?|vetad[oa]s?)\b/i.test(t) && t.length < 80;
  }
  // Caput vigente antes do primeiro subdispositivo (§/parágrafo/inciso):
  // a nota que vem depois é do subdispositivo, não do artigo.
  const sub = /\n?\s*(§|Par[áa]grafo\s+(?:[úu]nico|\d)|[IVXLC]+\s*[-–—]\s)/.exec(t);
  if (sub && sub.index > 0) {
    const caput = t.slice(0, sub.index);
    if (!RE_REVOGADO.test(caput) && caput.replace(/\([^)]*\)/g, "").trim().length > 30)
      return false;
  }
  // Texto vigente substancial depois da nota (ex.: §§ incluídos após o
  // parágrafo revogado): o dispositivo segue vivo.
  const depois = t
    .slice(nota.index)
    .replace(/\([^)]*\)/g, " ")
    .replace(/[\s.;:–—ºª°-]/g, "");
  if (depois.length > 60) return false;
  return true;
}

const RUIDO: RegExp[] = [
  /\[\[p:\d+\]\]/g,
  /https?:\/\/\S+/gi,
  /www\.\S+/gi,
  /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g, // CNPJ
  /\bvade\s*mecum\b/gi,
  /\beditora\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][\wÁ-ú]*/g,
  /\bsaraiva\b|\bjuspodivm\b|\brideel\b|\bforense\b|\bmanole\b/gi,
  /\bimpresso\s+no\s+brasil\b/gi,
  /\bISBN[\s:]*[\d-]+/gi,
  /\bp[áa]g(?:ina)?\.?\s*\d+\b/gi,
  // frase de licença do e-book ("O conteúdo deste livro eletrônico é licenciado para ... civil e criminal")
  /o\s+conte[úu]do\s+deste\s+livro\s+eletr[ôo]nico[\s\S]{0,400}?responsabiliza[çc][ãa]o\s+civil\s+e\s+criminal\.?/gi,
  // sites soltos no meio do texto (ex.: gran.com.br)
  /\b[\w-]+\.(?:com\.br|com|net|org)\b/gi,
  // "Última Atualização: agosto/2026"
  /[úu]ltima\s+atualiza[çc][ãa]o\s*:?\s*[\wç]+\s*\/\s*\d{4}/gi,
  // "LEI N. 13.869, DE ... DE" incompleta no rodapé é mantida (faz parte do texto legal)
];

/** Pares de mojibake (texto latin-1 lido como UTF-8) que aparecem nas leis oficiais. */
const MOJIBAKE: [RegExp, string][] = [
  [/Ã¡/g, "á"], [/Ã /g, "à"], [/Ã¢/g, "â"], [/Ã£/g, "ã"], [/Ã¤/g, "ä"],
  [/Ã©/g, "é"], [/Ã¨/g, "è"], [/Ãª/g, "ê"],
  [/Ã­/g, "í"], [/Ã¬/g, "ì"], [/Ã®/g, "î"],
  [/Ã³/g, "ó"], [/Ã²/g, "ò"], [/Ã´/g, "ô"], [/Ãµ/g, "õ"], [/Ã¶/g, "ö"],
  [/Ãº/g, "ú"], [/Ã¹/g, "ù"], [/Ã»/g, "û"], [/Ã¼/g, "ü"],
  [/Ã§/g, "ç"], [/Ã±/g, "ñ"],
  [/Ã\u0081/g, "Á"], [/Ã€/g, "À"], [/Ã‚/g, "Â"], [/Ãƒ/g, "Ã"],
  [/Ã‰/g, "É"], [/ÃŠ/g, "Ê"], [/Ã\u008d/g, "Í"],
  [/Ã“/g, "Ó"], [/Ã”/g, "Ô"], [/Ã•/g, "Õ"],
  [/Ãš/g, "Ú"], [/Ã‡/g, "Ç"],
  [/Âº/g, "º"], [/Âª/g, "ª"], [/Â§/g, "§"], [/Â°/g, "°"], [/Â/g, ""],
  [/â€“/g, "–"], [/â€”/g, "—"], [/â€œ/g, '"'], [/â€\u009d/g, '"'],
  [/â€™/g, "'"], [/â€˜/g, "'"], [/â€¦/g, "…"],
];

/**
 * Palavras jurídicas frequentes que chegaram sem a letra acentuada (texto já salvo
 * antes da correção do leitor). Só casa a palavra inteira, para não estragar outras.
 */
const PALAVRAS: [string, string][] = [
  ["cdigo", "código"], ["prescrio", "prescrição"], ["ao", ""], ["aes", "ações"],
  ["funo", "função"], ["execuo", "execução"], ["deciso", "decisão"], ["sesso", "sessão"],
  ["pblico", "público"], ["pblica", "pública"], ["pblicos", "públicos"], ["pblicas", "públicas"],
  ["jurdico", "jurídico"], ["jurdica", "jurídica"], ["rgo", "órgão"], ["rgos", "órgãos"],
  ["nico", "único"], ["pargrafo", "parágrafo"], ["perodo", "período"], ["prprio", "próprio"],
  ["prpria", "própria"], ["matria", "matéria"], ["crdito", "crédito"], ["dbito", "débito"],
  ["mdico", "médico"], ["sade", "saúde"], ["poltica", "política"], ["contedo", "conteúdo"],
  ["ttulo", "título"], ["captulo", "capítulo"], ["seo", "seção"], ["ru", "réu"],
  ["petio", "petição"], ["citao", "citação"], ["intimao", "intimação"], ["audincia", "audiência"],
  ["sentena", "sentença"], ["recurso", "recurso"], ["ofcio", "ofício"], ["servio", "serviço"],
  ["servios", "serviços"], ["exerccio", "exercício"], ["benefcio", "benefício"], ["indcio", "indício"],
  ["ndio", "índio"], ["polcia", "polícia"], ["justia", "justiça"], ["licitao", "licitação"],
  ["administrao", "administração"], ["constituio", "constituição"], ["legislao", "legislação"],
  ["informao", "informação"], ["obrigao", "obrigação"], ["condio", "condição"],
  ["disposies", "disposições"], ["condies", "condições"], ["infraes", "infrações"],
  ["infrao", "infração"], ["aplicao", "aplicação"], ["situao", "situação"], ["relao", "relação"],
];
const MAPA_PALAVRAS = new Map(PALAVRAS.filter(([, b]) => b).map(([a, b]) => [a, b]));

function restaurarPalavras(texto: string) {
  return texto.replace(/[A-Za-z]{2,}/g, (p) => {
    const certo = MAPA_PALAVRAS.get(p.toLowerCase());
    if (!certo) return p;
    if (p === p.toUpperCase()) return certo.toUpperCase();
    if (p[0] === p[0]!.toUpperCase()) return certo[0]!.toUpperCase() + certo.slice(1);
    return certo;
  });
}

/** Repara acentos danificados por leitura em codificação errada, sem apagar letras. */
export function corrigirCodificacao(texto: string) {
  let saida = (texto ?? "").normalize("NFC");
  if (!saida) return saida;
  if (/Ã[\u0080-\u00bf]|Â[\u0080-\u00bf]|â€/.test(saida)) {
    for (const [re, sub] of MOJIBAKE) saida = saida.replace(re, sub);
  }
  // Caractere de erro dentro de palavra: tenta recompor a palavra conhecida.
  saida = saida.replace(/[A-Za-zÀ-ú]*\uFFFD+[A-Za-zÀ-ú\uFFFD]*/g, (p) => {
    const sem = p.replace(/\uFFFD/g, "");
    const certo = MAPA_PALAVRAS.get(sem.toLowerCase());
    if (!certo) return p;
    return sem === sem.toUpperCase() ? certo.toUpperCase() : certo;
  });
  return restaurarPalavras(saida);
}

/** Referência exata do artigo ("1.197-B" → "1197-B"), como no filtro Top 7. */
export function referenciaLimpezaArtigo(referencia: string): string {
  const m = /art(?:igo)?\.?\s*(\d[\d.]*)(?:\s*-\s*([A-Z]))?/i.exec(referencia ?? "");
  if (!m) return "";
  const numero = m[1]!.replace(/\./g, "");
  return m[2] ? `${numero}-${m[2].toUpperCase()}` : numero;
}

/**
 * Limpeza da leitura sem apagar artigo cobrado revogado depois da prova.
 * O art. 108 das Normas da Corregedoria foi cobrado no Escrevente 2021
 * (Q63, parágrafo único) e revogado pelo Provimento CG nº 27/2023: a
 * limpeza escondia o artigo e o filtro Top 7 mostrava 28 dos 29
 * identificados, sem lacuna nomeada (27/12/2026). Classe inteira:
 * artigo do conjunto cobrado (`manterRefs`) fica visível com a nota de
 * revogação do texto oficial, e os parágrafos dele também (o parágrafo
 * único é o que decide a questão); revogado fora do cobrado continua
 * escondido, como antes.
 */
export function limparRevogadosDaLeitura<
  T extends { referencia: string; texto: string; paragrafos?: string[] },
>(artigos: T[], manterRefs: ReadonlySet<string>): T[] {
  const saida: T[] = [];
  for (const a of artigos) {
    const revogado = ehRevogado(a.texto);
    const manter = manterRefs.has(referenciaLimpezaArtigo(a.referencia));
    if (revogado && !manter) continue;
    saida.push({
      ...a,
      texto: limparRuidoLei(a.texto),
      paragrafos: (a.paragrafos ?? [])
        .filter((p) => (revogado && manter) || !ehRevogado(p))
        .map(limparRuidoLei),
    });
  }
  return saida;
}

/** Remove o lixo de rodapé/cabeçalho que sobra no texto extraído do PDF. */
export function limparRuidoLei(texto: string) {
  let saida = corrigirCodificacao(texto ?? "");
  for (const re of RUIDO) saida = saida.replace(re, " ");
  return saida
    // número de página solto entre espaços
    .replace(/\s+\d{1,4}\s+(?=[A-ZÁÉÍÓÚ§(]|$)/g, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.;:])/g, "$1")
    .trim();
}
