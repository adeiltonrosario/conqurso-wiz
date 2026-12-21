/**
 * Parser local (sem IA) do texto extraído de um PDF de Vade Mecum.
 * Quebra o texto em leis → título → capítulo → seção → artigos, preservando a redação literal.
 */
import type { ArtigoIntegral } from "./ai.functions";

export type LeiDoPdf = {
  nome: string;
  artigos: ArtigoIntegral[];
};

const RE_MARCADOR = new RegExp(
  [
    // título do artigo (rubrica), marcado por extrairRubricas
    "(?<rubrica>\\[\\[rubrica:[^\\]]+\\]\\])",
    // lei / código / constituição
    "(?<lei>CONSTITUI[ÇC][ÃA]O\\s+(?:DA\\s+REP[ÚU]BLICA[^.]{0,60}|FEDERAL)|C[ÓO]DIGO\\s+(?:PENAL|DE\\s+PROCESSO\\s+PENAL|CIVIL|DE\\s+PROCESSO\\s+CIVIL|DE\\s+TR[ÂA]NSITO\\s+BRASILEIRO|TRIBUT[ÁA]RIO\\s+NACIONAL|ELEITORAL)|(?:DECRETO[-\\s]LEI|LEI\\s+COMPLEMENTAR|LEI)\\s+N?[º°o]?\\s*[\\d][\\d.]*(?:\\s*\\/\\s*\\d{2,4})?)",
    // hierarquia
    "(?<titulo>T[ÍI]TULO\\s+(?:[IVXLCDM]+|[ÚU]NICO)\\b[^§]{0,120}?(?=\\s+(?:CAP[ÍI]TULO|Se[çc][ãa]o|Art|\\[\\[rubrica:)|$))",
    "(?<capitulo>CAP[ÍI]TULO\\s+(?:[IVXLCDM]+|[ÚU]NICO)\\b[^§]{0,120}?(?=\\s+(?:Se[çc][ãa]o|Art|T[ÍI]TULO|\\[\\[rubrica:)|$))",
    "(?<secao>Se[çc][ãa]o\\s+(?:[IVXLCDM]+|[ÚU]NICA)\\b[^§]{0,100}?(?=\\s+(?:Art|CAP[ÍI]TULO|T[ÍI]TULO|\\[\\[rubrica:)|$))",
    // artigo
    "(?<artigo>Art(?:igo)?\\.?\\s*\\d+[º°]?(?:-[A-Z])?)",
  ].join("|"),
  "gu",
);

const RE_DIVISOR =
  /(?=§\s*\d+[º°]?|Parágrafo\s+único|(?:^|\s)[IVXLCDM]{1,8}\s*[-–—]\s|(?:^|\s)[a-z]\)\s)/gu;
// Incisos romanos vão além de 5 letras (CF, art. 5º: XXXVIII, LXVIII,
// LXXVII) — com {1,5} eles não separavam e ficavam grudados no inciso
// anterior, sem estrela dourada própria.

/** Marca inserida na extração do PDF para localizar a página de cada trecho. */
const RE_PAGINA = /\[\[p:(\d+)\]\]/g;

/** Recorta o texto do PDF entre duas páginas (usa o mapa edital → Vade Mecum). */
export function fatiarPorPaginas(texto: string, de: number, ate: number): string {
  let inicio = -1;
  let fim = texto.length;
  RE_PAGINA.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = RE_PAGINA.exec(texto))) {
    const pagina = Number(m[1]);
    if (inicio < 0 && pagina >= de) inicio = m.index;
    if (pagina > ate) {
      fim = m.index;
      break;
    }
  }
  if (inicio < 0) return "";
  return texto.slice(inicio, fim);
}

/** Remove as marcas de página antes de exibir/parsear o texto legal. */
export function semMarcasDePagina(texto: string) {
  return texto.replace(/\[\[p:\d+\]\]/g, " ");
}

function limpar(s: string) {
  return s.replace(/\s+/g, " ").trim();
}

/** Separa o caput dos parágrafos, incisos e alíneas, mantendo a numeração original. */
function partirCorpo(corpo: string) {
  const partes = corpo
    .split(RE_DIVISOR)
    .map(limpar)
    .filter((p) => p.length > 0);
  const [caput = "", ...resto] = partes;
  return { texto: caput, paragrafos: resto };
}

/**
 * Título do artigo (rubrica): frase curta que a lei põe ANTES do "Art. N"
 * (ex.: "Falso reconhecimento de firma ou letra" antes do art. 300 do CP).
 * Sem separar, ela fica grudada no fim do artigo anterior. Aqui ela vira
 * marca [[rubrica:...]] para o parser ligá-la ao artigo seguinte.
 * Guardas para não roubar texto: subtítulo de capítulo/seção (linha logo
 * após TÍTULO/CAPÍTULO/Seção ou tudo em maiúsculas) e referência cruzada
 * ("Aplica-se o disposto no Art. ..." termina em artigo/preposição).
 */
// No texto salvo da lei o título pode vir colado no ponto final do artigo
// anterior, sem espaço ("sexta parte.Falso reconhecimento de firma ou letra
// Art. 300"), por isso o espaço após a pontuação (e antes do "Art.") é
// opcional aqui.
const RE_CANDIDATA_RUBRICA =
  /(^|\n|(?<=[.;:)\]])\s*)([A-ZÁÉÍÓÚÂÊÔÃÕÇ][^\n.;:§()[\]]{2,70}?)(?=\s*\.?\s*(?:\([^)]*\)\s*)?(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)?\s*(?:\n\s*)?Art(?:igo)?\.?\s*\d)/g;
// Anotação da fonte que chega sem parênteses grudada na rubrica
// ("...de 2012) Vigência Falsidade ideológica Art. 299"): descarta a
// anotação quando a rubrica vem logo depois, com maiúscula. Título legítimo
// como "Vigência da lei" não é tocado (depois vem minúscula).
const RE_ANOTACAO_DA_FONTE =
  /^(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/;
const RE_HIERARQUIA_SOZINHA =
  /^(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o|SUBSE[ÇC][ÃA]O|LIVRO|PARTE)\s+([IVXLCDM]+|[ÚU]NIC[OA])\s*$/i;
const FIM_QUE_NAO_E_RUBRICA =
  /\b(o|a|os|as|um|uma|do|da|dos|das|no|na|nos|nas|ao|à|aos|às|pelo|pela|de|em|que|se|e)$/i;

function ehRubrica(frase: string, antes: string) {
  const palavras = frase.split(/\s+/);
  if (palavras.length > 16) return false;
  // Anotação da fonte sozinha nunca é título ("... (Redação dada ...) Vigência"
  // antes do Art. 298 do CP virava rubrica "Vigência").
  if (/^(Vigência|Regulamento|Produção de efeito|Mensagem de veto)$/.test(frase)) return false;
  if (/\d/.test(frase)) return false;
  if (FIM_QUE_NAO_E_RUBRICA.test(frase)) return false;
  if (/^(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o|PARTE|LIVRO|Art|Pena|Par[áa]grafo|Vide|Cap[íi]tulo|T[íi]tulo)\b/.test(frase))
    return false;
  // Subtítulo de hierarquia costuma vir todo em maiúsculas; rubrica, não.
  const letras = frase.replace(/[^A-Za-zÀ-ú]/g, "");
  const maiusculas = frase.replace(/[^A-ZÀ-Ú]/g, "").length;
  if (letras.length > 3 && maiusculas / letras.length > 0.8) return false;
  // Linha logo depois de "CAPÍTULO III" sozinho é o subtítulo do capítulo.
  const linhasAntes = antes.split("\n").map((l) => l.trim()).filter(Boolean);
  const ultima = linhasAntes[linhasAntes.length - 1] ?? "";
  if (RE_HIERARQUIA_SOZINHA.test(ultima)) return false;
  return true;
}

const RE_LINHA_ARTIGO = /^\s*Art(?:igo)?\.?\s*(?:\d|$)/;
const RE_ANOTACAO_SOZINHA =
  /^(?:\([^)]*\)\s*)?(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)?$/;
const RE_ANOTACAO_NO_FIM =
  /\s*(?:\([^)]*\)\s*)?(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)\s*$|\s*\([^)]*\)\s*$/;

/**
 * No texto do Planalto o título quebra em linhas e a anotação da fonte vem
 * DEPOIS dele, na mesma linha:
 *   Falsificação
 *   de documento particular (Redação dada pela Lei nº 12.737, de 2012) Vigência
 *   Art. 298 -
 *   Falso reconhecimento de
 *   firma ou letra
 *   Art. 300 - ...
 * A frase achatada não alcança esse formato (e pegava só o "Vigência").
 * Aqui, olhando as linhas logo acima do "Art. N", as linhas curtas sem
 * pontuação de frase viram a rubrica; linha de capítulo/subtítulo (toda em
 * maiúsculas), fragmento do artigo anterior (termina em ponto) e anotação
 * sozinha param a coleta.
 */
function extrairRubricasEmLinhas(texto: string) {
  const linhas = texto.split("\n");
  const saida = [...linhas];
  for (let i = 0; i < linhas.length; i++) {
    if (!RE_LINHA_ARTIGO.test(linhas[i]!)) continue;
    const coletadas: { indice: number; texto: string }[] = [];
    let j = i - 1;
    for (; j >= 0 && coletadas.length < 3; j--) {
      const bruta = linhas[j]!.trim();
      if (!bruta) continue;
      if (RE_ANOTACAO_SOZINHA.test(bruta)) continue;
      const limpa = limpar(bruta.replace(RE_ANOTACAO_NO_FIM, ""));
      if (!limpa) continue;
      // Fragmento do artigo anterior termina em pontuação de frase; título
      // com ponto final só entra se for curto e sem vírgula.
      if (/[.;:]$/.test(limpa)) {
        if (
          coletadas.length === 0 &&
          limpa.endsWith(".") &&
          !limpa.includes(",") &&
          limpa.split(/\s+/).length <= 9 &&
          /^[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(limpa)
        ) {
          coletadas.unshift({ indice: j, texto: limpa.replace(/\.$/, "") });
        }
        break;
      }
      if (limpa.length > 90 || /\d/.test(limpa)) break;
      if (/^(§|Pena\b|Par[áa]grafo\b|[IVXLCDM]{1,8}\s*[-–—]|[a-z]\))/.test(limpa)) break;
      if (RE_HIERARQUIA_SOZINHA.test(limpa)) break;
      const letras = limpa.replace(/[^A-Za-zÀ-ú]/g, "");
      const maiusculas = limpa.replace(/[^A-ZÀ-Ú]/g, "").length;
      if (letras.length > 3 && maiusculas / letras.length > 0.8) break;
      coletadas.unshift({ indice: j, texto: limpa });
    }
    if (!coletadas.length) continue;
    const frase = limpar(coletadas.map((c) => c.texto).join(" ")).replace(
      RE_ANOTACAO_DA_FONTE,
      "",
    );
    if (!/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(frase)) continue;
    if (!ehRubrica(frase, linhas.slice(0, coletadas[0]!.indice).join("\n"))) continue;
    saida[coletadas[0]!.indice] = `[[rubrica:${frase}]]`;
    for (const c of coletadas.slice(1)) saida[c.indice] = "";
  }
  return saida.join("\n");
}

function extrairRubricas(texto: string) {
  const emLinhas = extrairRubricasEmLinhas(texto);
  return emLinhas.replace(
    RE_CANDIDATA_RUBRICA,
    (inteiro, prefixo: string, frase: string, offset: number) => {
      const limpa = limpar(frase).replace(RE_ANOTACAO_DA_FONTE, "");
      if (!ehRubrica(limpa, emLinhas.slice(0, offset))) return inteiro;
      return `${prefixo}[[rubrica:${limpa}]]`;
    },
  );
}

export function lerVadeMecum(textoBruto: string): LeiDoPdf[] {
  const texto = extrairRubricas(semMarcasDePagina(textoBruto.replace(/\r/g, "")));
  const leis: LeiDoPdf[] = [];

  let leiAtual = "";
  let titulo = "";
  let capitulo = "";
  let secao = "";
  let rubrica = "";

  type Bruto = {
    referencia: string;
    rubrica: string;
    inicio: number;
    lei: string;
    titulo: string;
    capitulo: string;
    secao: string;
  };
  const brutos: Bruto[] = [];
  const cortes: number[] = [];

  RE_MARCADOR.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = RE_MARCADOR.exec(texto))) {
    const g = m.groups ?? {};
    if (g["rubrica"]) {
      rubrica = limpar(g["rubrica"].replace(/^\[\[rubrica:|\]\]$/g, ""));
    } else if (g["lei"]) {
      leiAtual = limpar(g["lei"]);
      titulo = "";
      capitulo = "";
      secao = "";
      rubrica = "";
    } else if (g["titulo"]) {
      titulo = limpar(g["titulo"]);
      capitulo = "";
      secao = "";
    } else if (g["capitulo"]) {
      capitulo = limpar(g["capitulo"]);
      secao = "";
    } else if (g["secao"]) {
      secao = limpar(g["secao"]);
    } else if (g["artigo"]) {
      brutos.push({
        referencia: limpar(g["artigo"])
          .replace(/^Artigo/i, "Art.")
          .replace(/^Art\s/i, "Art. "),
        rubrica,
        inicio: m.index,
        lei: leiAtual || "Legislação anexada",
        titulo,
        capitulo,
        secao,
      });
      rubrica = "";
    }
    cortes.push(m.index);
  }

  let proximoCorte = 0;
  const mapa = new Map<string, LeiDoPdf>();
  for (const b of brutos) {
    // O corpo do artigo vai até o próximo marcador (artigo, seção, capítulo, título ou lei).
    while (proximoCorte < cortes.length && cortes[proximoCorte]! <= b.inicio) proximoCorte++;
    const fim = cortes[proximoCorte] ?? texto.length;
    const bruto = texto.slice(b.inicio + b.referencia.length, fim);
    const corpo = bruto.replace(/^\s*[.\-–—º°]*\s*/u, "");
    if (limpar(corpo).length < 3) continue;

    const { texto: caput, paragrafos } = partirCorpo(corpo);
    let lei = mapa.get(b.lei);
    if (!lei) {
      lei = { nome: b.lei, artigos: [] };
      mapa.set(b.lei, lei);
      leis.push(lei);
    }
    lei.artigos.push({
      referencia: b.referencia,
      ...(b.rubrica ? { rubrica: b.rubrica } : {}),
      texto: caput,
      paragrafos,
      titulo: b.titulo,
      capitulo_lei: b.capitulo,
      secao: b.secao,
    });
  }

  return leis.filter((l) => l.artigos.length > 0);
}

/** Número do artigo (para filtro por faixa, ex.: 312-327). */
export function numeroArtigo(a: ArtigoIntegral) {
  const n = /(\d+)/.exec(a.referencia);
  return n ? Number(n[1]) : NaN;
}

/** Faixa digitada pelo candidato: "312-327" ou "312". */
export function lerFaixa(valor: string): [number, number] | null {
  const m = /^\s*(\d+)\s*(?:[-–a]\s*(\d+))?\s*$/i.exec(valor);
  if (!m) return null;
  const de = Number(m[1]);
  const ate = m[2] ? Number(m[2]) : de;
  return [Math.min(de, ate), Math.max(de, ate)];
}

/** Filtra os artigos pelo capítulo do edital, comparando com a hierarquia da lei. */
export function artigosDoCapitulo(artigos: ArtigoIntegral[], capitulo: string) {
  const termos = capitulo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 3);
  if (!termos.length) return artigos;

  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const encontrados = artigos.filter((a) => {
    const alvo = norm(`${a.titulo ?? ""} ${a.capitulo_lei ?? ""} ${a.secao ?? ""}`);
    return termos.every((t) => alvo.includes(t));
  });
  return encontrados.length ? encontrados : artigos;
}

function semAcento(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Palavras genéricas de edital que não servem para casar artigos. */
const GENERICAS = new Set([
  "artigo",
  "artigos",
  "aspectos",
  "aspecto",
  "conceito",
  "conceitos",
  "geral",
  "gerais",
  "geralidades",
  "nocoes",
  "noticia",
  "sobre",
  "demais",
  "outros",
  "outras",
  "disposicoes",
  "seus",
  "suas",
  "para",
  "pelo",
  "pela",
  "como",
  "seguintes",
  "respectivos",
  "correlatos",
  "correlatas",
  "materia",
  "materias",
  "assunto",
  "assuntos",
  "tema",
  "temas",
  "legislacao",
  "constituicao",
  "codigo",
  "decreto",
  "aplicacao",
  "estudo",
  "parte",
  "titulo",
  "capitulo",
  "secao",
  "livro",
]);

/** Palavras significativas de um assunto do edital. */
function termosDoAssunto(assunto: string) {
  return semAcento(assunto)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 3 && !GENERICAS.has(t) && !/^\d+$/.test(t));
}

/**
 * Artigos ligados aos assuntos (tópicos) de uma matéria do edital, sem IA.
 * Um assunto casa com o artigo quando alguma de suas palavras significativas
 * aparece na hierarquia da lei (título/capítulo/seção) ou no texto do artigo.
 */
export function artigosDosAssuntos(
  artigos: ArtigoIntegral[],
  assuntos: string[],
): { artigos: ArtigoIntegral[]; assuntosCasados: number } {
  const listas = assuntos.map(termosDoAssunto).filter((termos) => termos.length > 0);
  if (!listas.length) return { artigos: [], assuntosCasados: 0 };

  const casados = new Set<number>();
  const encontrados = artigos.filter((a) => {
    const alvo = semAcento(
      `${a.titulo ?? ""} ${a.capitulo_lei ?? ""} ${a.secao ?? ""} ${a.rubrica ?? ""} ${a.texto} ${(a.paragrafos ?? []).join(" ")}`,
    );
    let bate = false;
    listas.forEach((termos, i) => {
      if (termos.some((t) => alvo.includes(t))) {
        casados.add(i);
        bate = true;
      }
    });
    return bate;
  });

  return { artigos: encontrados, assuntosCasados: casados.size };
}
