/**
 * Importador de legislação consolidada (sem IA).
 * 1) Remove do HTML todo trecho tachado (<strike>, <del>, <s>, line-through).
 * 2) Organiza o texto por dispositivo (artigo, §, inciso, alínea, item),
 *    descarta dispositivos revogados e redações repetidas, sem reescrever nada.
 */

export type RelatorioLei = {
  artigosIdentificados: number;
  artigosImportados: number;
  revogados: number;
  tachados: number;
  duplicacoes: number;
  duvidas: string[];
};

const TAGS_TACHADO = ["strike", "del", "s"];

/** Remove um elemento inteiro (com aninhamento) a partir da posição da tag de abertura. */
function fimDoElemento(html: string, inicio: number, tag: string) {
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "gi");
  re.lastIndex = inicio;
  let nivel = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    if (m[0].endsWith("/>")) continue;
    nivel += m[1] ? -1 : 1;
    if (nivel === 0) return re.lastIndex;
  }
  return html.length;
}

const RE_ARTIGO_TEXTO = /Art(?:igo)?\.?\s*(\d[\d.]*)(?:\s*-\s*([A-Z]))?/i;

function referenciaDoTrecho(texto: string): string {
  const m = RE_ARTIGO_TEXTO.exec(texto);
  if (!m) return "";
  const numero = m[1]!.replace(/\./g, "");
  return m[2] ? `${numero}-${m[2].toUpperCase()}` : numero;
}

/**
 * Retira do HTML todo conteúdo tachado. Devolve o HTML limpo e quantos
 * trechos saíram. Artigo cobrado revogado depois da prova
 * (`manterArtigos`, ex.: art. 108 das Normas da Corregedoria, cobrado
 * em 2021 e revogado pelo Provimento CG nº 27/2023) NÃO sai: o texto
 * oficial tachado é a única fonte dele e a completação do Top 7 nunca
 * o trazia — filtro com 28 dos 29 identificados (27/12/2026). Os
 * parágrafos/incisos tachados desse artigo ficam junto; tachado de
 * qualquer outro artigo continua fora.
 */
export function removerTachados(
  html: string,
  manterArtigos: ReadonlySet<string> = new Set(),
): { html: string; tachados: number } {
  let tachados = 0;
  let saida = html;
  const abertura =
    /<(strike|del|s)\b[^>]*>|<([a-z][a-z0-9]*)\b[^>]*style\s*=\s*["'][^"']*line-through[^"']*["'][^>]*>/i;
  let contextoArtigo = "";
  let ultimoIndice = 0;
  for (let guarda = 0; guarda < 20000; guarda++) {
    const m = abertura.exec(saida);
    if (!m) break;
    const tag = (m[1] ?? m[2] ?? "").toLowerCase();
    const fim = fimDoElemento(saida, m.index, tag);
    const trecho = saida.slice(m.index, fim);
    const textoTrecho = trecho.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (manterArtigos.size) {
      // Artigo vigente imediatamente antes deste tachado (contexto).
      const antes = saida
        .slice(ultimoIndice, m.index)
        .replace(/<\/(p|div|li|tr|h[1-6])>/gi, "\n")
        .replace(/<[^>]+>/g, " ");
      // Só cabeçalho de artigo no começo da linha muda o contexto;
      // referência cruzada no meio do texto ("c/c art. 420") não.
      for (const achado of antes.matchAll(
        /(?:^|\n)\s*Art(?:igo)?\.?\s*(\d[\d.]*)(?:\s*-\s*([A-Z]))?/gi,
      )) {
        const numero = achado[1]!.replace(/\./g, "");
        contextoArtigo = achado[2] ? `${numero}-${achado[2].toUpperCase()}` : numero;
      }
    }
    const artigoDoTrecho = /^\s*Art(?:igo)?\.?\s*\d/i.test(textoTrecho)
      ? referenciaDoTrecho(textoTrecho)
      : "";
    const manter =
      manterArtigos.size > 0 &&
      (artigoDoTrecho
        ? manterArtigos.has(artigoDoTrecho)
        : manterArtigos.has(contextoArtigo));
    if (artigoDoTrecho) contextoArtigo = artigoDoTrecho;
    if (manter) {
      // Desembrulha o tachado e mantém o texto oficial como está.
      const desembrulhado =
        "\n" +
        trecho
          .replace(/<\/?(strike|del|s)\b[^>]*>/gi, "")
          .replace(/<([a-z][a-z0-9]*)\b[^>]*style\s*=\s*["'][^"']*line-through[^"']*["'][^>]*>/gi, "")
          .replace(/<\/span>/gi, "") +
        "\n";
      saida = saida.slice(0, m.index) + desembrulhado + saida.slice(fim);
      ultimoIndice = m.index + desembrulhado.length;
      continue;
    }
    if (/[A-Za-zÀ-ú0-9]/.test(textoTrecho)) tachados++;
    // Mantém a quebra de bloco para não colar dispositivos vizinhos.
    const bloco = /^(p|div|li|tr|td|table)$/.test(tag) || TAGS_TACHADO.includes(tag) ? "\n" : " ";
    saida = saida.slice(0, m.index) + bloco + saida.slice(fim);
    ultimoIndice = m.index + bloco.length;
  }
  return { html: saida, tachados };
}

type Tipo = "estrutura" | "artigo" | "paragrafo" | "inciso" | "alinea" | "item" | "texto";

// "Artigo 1° -" por extenso (Lei 10.261/1968 SP, Normas da
// Corregedoria): sem o "igo" nenhum artigo era identificado e o texto
// oficial não abria (27/12/2026).
const RE_ARTIGO = /^Art(?:igo)?\.?\s*(\d+(?:\.\d+)*)\s*[º°o]?\s*(-\s*[A-Z]+)?(?![A-Za-z0-9])/i;
const RE_PARAGRAFO = /^(§\s*(\d+)\s*[º°o]?(-\s*[A-Z]+)?|Par[áa]grafo\s+[úu]nico)/i;
const RE_INCISO = /^([IVXLC]+)(-[A-Z])?\s*[-–—]\s*/;
const RE_ALINEA = /^([a-z])(-[A-Z])?\s*\)\s*/;
const RE_ITEM = /^(\d+)\s*[.)]\s*(?=[A-Za-zÀ-ú])/;
const RE_ESTRUTURA = /^(T[ÍI]TULO|CAP[ÍI]TULO|SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O|LIVRO|PARTE)\b/i;

function classificar(linha: string): { tipo: Tipo; id: string; rotulo: string } {
  let m = RE_ARTIGO.exec(linha);
  if (m) return { tipo: "artigo", id: (m[1]!.replace(/\./g, "") + (m[2] ?? "").replace(/\s/g, "")).toUpperCase(), rotulo: m[0] };
  m = RE_PARAGRAFO.exec(linha);
  if (m) return { tipo: "paragrafo", id: m[2] ? m[2] + (m[3] ?? "").replace(/\s/g, "") : "unico", rotulo: m[0] };
  m = RE_INCISO.exec(linha);
  if (m) return { tipo: "inciso", id: m[1]! + (m[2] ?? ""), rotulo: m[0] };
  m = RE_ALINEA.exec(linha);
  if (m) return { tipo: "alinea", id: m[1]! + (m[2] ?? ""), rotulo: m[0] };
  m = RE_ITEM.exec(linha);
  if (m) return { tipo: "item", id: m[1]!, rotulo: m[0] };
  if (RE_ESTRUTURA.test(linha)) return { tipo: "estrutura", id: "", rotulo: "" };
  return { tipo: "texto", id: "", rotulo: "" };
}

/** Dispositivo cujo conteúdo é só a nota de revogação: "II - (Revogado pela Lei ...)". */
export function ehRevogado(linha: string, rotulo: string) {
  if (!/revogad/i.test(linha)) return false;
  const corpo = linha
    .slice(rotulo.length)
    .replace(/\([^)]*\)/g, "")
    .replace(/[\s.;:–—ºª°-]/g, "");
  return corpo === "" || /^revogad[oa]s?$/i.test(corpo);
}

const NIVEL: Record<string, number> = { artigo: 1, paragrafo: 2, inciso: 3, alinea: 4, item: 5 };

/** Consolida o texto já sem tachados. Nunca altera a redação de uma linha. */
const RUIDO_CABECALHO =
  /^(presidência da república|casa civil|subchefia para assuntos jurídicos|senado federal|lexml( brasil)?|diário oficial( da união)?|texto compilado|mensagem de veto|vigência|regulamento|conversão da medida provisória.*|este texto não substitui o publicado.*)$/i;

export function consolidarTexto(
  texto: string,
  tachados = 0,
  manterArtigos: ReadonlySet<string> = new Set(),
): { texto: string; relatorio: RelatorioLei } {
  const linhas = texto
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => !RUIDO_CABECALHO.test(l));
  const saida: (string | null)[] = [];
  const posicao = new Map<string, number>();
  const artigosVistos = new Set<string>();
  const artigosVigentes = new Set<string>();
  const duvidas: string[] = [];
  let revogados = 0;
  let duplicacoes = 0;
  // caminho atual: [artigo, paragrafo, inciso, alinea, item]
  const caminho: string[] = ["", "", "", "", "", ""];
  let pularAte = 0; // nível revogado cujos filhos devem ser descartados
  let algumArtigo = false;

  for (const linha of linhas) {
    if (!linha) {
      if (saida[saida.length - 1] !== "") saida.push("");
      continue;
    }
    const c = classificar(linha);
    if (c.tipo === "estrutura") {
      pularAte = 0;
      saida.push(linha);
      continue;
    }
    if (c.tipo === "texto") {
      if (pularAte) continue;
      saida.push(linha);
      continue;
    }
    // Incisos/alíneas antes do primeiro artigo são ementa/preâmbulo.
    if (!algumArtigo && c.tipo !== "artigo") {
      saida.push(linha);
      continue;
    }
    const nivel = NIVEL[c.tipo]!;
    if (pularAte && nivel > pularAte) continue;
    pularAte = 0;
    caminho[nivel] = c.id;
    for (let i = nivel + 1; i < caminho.length; i++) caminho[i] = "";
    if (c.tipo === "artigo") {
      algumArtigo = true;
      artigosVistos.add(c.id);
    }
    const chave = caminho.slice(1, nivel + 1).join("|");

    if (ehRevogado(linha, c.rotulo)) {
      revogados++;
      const anterior = posicao.get(chave);
      // Artigo cobrado revogado depois da prova fica (ver
      // removerTachados): sem redação vigente do mesmo dispositivo,
      // a linha revogada é o texto oficial dele. Se já há redação
      // vigente, ela manda e a revogada não a apaga.
      if (manterArtigos.has(caminho[1]!)) {
        if (anterior === undefined) {
          posicao.set(chave, saida.length);
          saida.push(linha);
          if (c.tipo === "artigo") artigosVigentes.add(c.id);
        }
        continue;
      }
      pularAte = nivel;
      if (anterior !== undefined) saida[anterior] = null;
      posicao.delete(chave);
      continue;
    }

    const anterior = posicao.get(chave);
    if (anterior !== undefined) {
      duplicacoes++;
      // A última redação na página é a vigente: ocupa o lugar da antiga.
      if (saida[anterior] !== linha) saida[anterior] = linha;
      continue;
    }
    posicao.set(chave, saida.length);
    saida.push(linha);
    if (c.tipo === "artigo") artigosVigentes.add(c.id);
  }

  if (!algumArtigo) duvidas.push("Nenhum artigo foi identificado na página.");
  const final = saida
    .filter((l): l is string => l !== null)
    .filter((l, i, arr) => l !== "" || arr[i - 1] !== "")
    .join("\n")
    .trim();

  return {
    texto: final,
    relatorio: {
      artigosIdentificados: artigosVistos.size,
      artigosImportados: artigosVigentes.size,
      revogados,
      tachados,
      duplicacoes,
      duvidas,
    },
  };
}
