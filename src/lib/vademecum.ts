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
    // lei / código / constituição — o cabeçalho oficial traz a data por
    // extenso ("LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995"): capturar o
    // cabeçalho inteiro, senão o nome da lei aberta perde o ano e a
    // estrela dourada do inciso não resolve a lei (defeito 25/12/2026).
    "(?<lei>ATO\\s+DAS\\s+DISPOSI[ÇC][ÕO]ES\\s+CONSTITUCIONAIS\\s+TRANSIT[ÓO]RIAS|CONSTITUI[ÇC][ÃA]O\\s+(?:DA\\s+REP[ÚU]BLICA[^.\n]{0,60}|FEDERAL)|C[ÓO]DIGO\\s+(?:PENAL|DE\\s+PROCESSO\\s+PENAL|CIVIL|DE\\s+PROCESSO\\s+CIVIL|DE\\s+TR[ÂA]NSITO\\s+BRASILEIRO|TRIBUT[ÁA]RIO\\s+NACIONAL|ELEITORAL)|(?:DECRETO[-\\s]LEI|LEI\\s+COMPLEMENTAR|LEI)\\s+N?\\s*[º°o]?\\s*[\\d][\\d.]*(?:\\s*\\/\\s*\\d{2,4}|,\\s*DE\\s+\\d{1,2}\\s+DE\\s+[A-ZÇÃÕÁÉÍÓÚ]+\\s+DE\\s+\\d{4})?)",
    // hierarquia (maiúsculas e título: o texto salvo mistura as duas)
    "(?<titulo>(?:T[ÍI]TULO|T[íi]tulo)\\s+(?:[IVXLCDM]+|[ÚU]NICO)\\b[^§]{0,120}?(?=\\s+(?:CAP[ÍI]TULO|Cap[íi]tulo|SE[ÇC][ÃA]O|Se[çc][ãa]o|Art|ART|\\[\\[rubrica:)|$))",
    "(?<capitulo>(?:CAP[ÍI]TULO|Cap[íi]tulo)\\s+(?:[IVXLCDM]+|[ÚU]NICO)\\b[^§]{0,120}?(?=\\s+(?:SE[ÇC][ÃA]O|Se[çc][ãa]o|Art|ART|T[ÍI]TULO|T[íi]tulo|\\[\\[rubrica:)|$))",
    "(?<secao>(?:SE[ÇC][ÃA]O|Se[çc][ãa]o)\\s+(?:[IVXLCDM]+|[ÚU]NICA)\\b[^§]{0,100}?(?=\\s+(?:Art|ART|CAP[ÍI]TULO|Cap[íi]tulo|T[ÍI]TULO|T[íi]tulo|\\[\\[rubrica:)|$))",
    // artigo — também em maiúsculas e com espaço antes do ponto, formas
    // do texto salvo/PDF ("ART. 3º", "Art . 3º"); referência cruzada em
    // minúsculas ("art. 275") continua sem virar artigo.
    "(?<artigo>(?:Art(?:igo)?|ART(?:IGO)?)\\s*\\.?\\s*\\d+(?:\\.\\d+)*(?:\\s*[º°o](?![A-Za-zÀ-ú]))?(?:-[A-Z])?)",
  ].join("|"),
  "gu",
);

const RE_DIVISOR =
  /(?=§\s*\d+[º°o]?|Parágrafo\s+único|(?:^|\s)[IVXLCDM]{1,8}(?:-[A-Z])?\s*[-–—]\s*|(?:^|(?<=[;:]\s{0,3}))[IVXLCDM]{1,8}\s*(?:\.|\))\s|(?:^|\s)[a-z]\)\s)/gu;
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
  /(^|\n|(?<=[.;:)\]])\s*)([A-ZÁÉÍÓÚÂÊÔÃÕÇ][^\n.;:§()[\]]{2,130}?)(?=\s*\.?\s*(?:\([^)]*\)\s*)?(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)?\s*(?:\n\s*)?Art(?:igo)?\.?\s*\d)/g;
// Anotação da fonte que chega sem parênteses grudada na rubrica
// ("...de 2012) Vigência Falsidade ideológica Art. 299"): descarta a
// anotação quando a rubrica vem logo depois, com maiúscula. Título legítimo
// como "Vigência da lei" não é tocado (depois vem minúscula).
const RE_ANOTACAO_DA_FONTE =
  /^(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/;
const RE_HIERARQUIA_SOZINHA =
  /^(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o|SUBSE[ÇC][ÃA]O|LIVRO|PARTE)\s+([IVXLCDM]+|[ÚU]NIC[OA])\s*$/i;
// Sem \b: em regex ASCII, "certidão" tem fronteira antes do "o" final
// (ã é \W) e o título "Falsidade material de atestado ou certidão" era
// rejeitado como se terminasse no artigo "o".
const FIM_QUE_NAO_E_RUBRICA =
  /(?:^|\s)(o|a|os|as|um|uma|do|da|dos|das|no|na|nos|nas|ao|à|aos|às|pelo|pela|de|em|que|se|e)$/i;

function ehRubrica(frase: string, antes: string) {
  const palavras = frase.split(/\s+/);
  if (palavras.length > 20) return false;
  // Anotação da fonte sozinha nunca é título ("... (Redação dada ...) Vigência"
  // antes do Art. 298 do CP virava rubrica "Vigência").
  if (/^(Vigência|Regulamento|Produção de efeito|Mensagem de veto)$/.test(frase)) return false;
  if (/\d/.test(frase)) return false;
  if (FIM_QUE_NAO_E_RUBRICA.test(frase)) return false;
  if (/^(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o|PARTE|LIVRO|Art|Pena|Par[áa]grafo|Vide|Cap[íi]tulo|T[íi]tulo)\b/.test(frase))
    return false;
  // Inciso/alínea/§ do artigo anterior não é título do seguinte
  // ("VI - limitação de fim de semana" virava rubrica do art. 44 CP).
  if (/^(?:[IVXLCDM]{1,8}(?:-[A-Z])?\s*[-–—]|§|[a-z]\))/.test(frase)) return false;
  if (/\bque\b/i.test(frase)) return false;
  // Frase do artigo anterior, com verbo, não é título do seguinte
  // ("Aplica-se o disposto neste artigo aos servidores públicos").
  if (
    /\b(?:aplica-se|disp[õo]e|fica|ficam|ser[áa]|ser[ãa]o|s[ãa]o|deve|devem|pode|podem|cabe|compete|entra|vigora|revoga|altera|acrescenta|passa|considera-se|entende-se|equipara-se|incorre|omite|isenta|exclui|excluem|incide|concorre|comunicam|falsificar|apropriar-se|destruir|utilizar|prestar-se|atribuir-se)\b/i.test(
      frase,
    )
  )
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
      // Linha que continua a frase da linha acima ("...o Legislativo,
      // o Executivo e o / Judiciário." antes do Art. 3º CF) é fim de
      // sentença do artigo anterior, não título do seguinte.
      const linhaAcima = (linhas[j - 1] ?? "").trim();
      if (
        /[.;:]$/.test(limpa) &&
        /[a-záéíóúâêôãõç,]$/.test(linhaAcima) &&
        !/^(§|Pena\b|[IVXLCDM]{1,8}\s*[-–—])/.test(linhaAcima)
      )
        break;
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
      // Frase logo depois de "Art. N." é o caput do artigo, não título
      // do seguinte — sem esta guarda o artigo curto sumia do parse.
      if (/(?:Art(?:igo)?|ART(?:IGO)?)\s*\.?\s*\d+(?:\.\d+)*[º°]?\s*[.\-–—]?\s*$/.test(emLinhas.slice(0, offset)))
        return inteiro;
      const limpa = limpar(frase).replace(RE_ANOTACAO_DA_FONTE, "");
      // Fim de sentença do artigo anterior em linha própria
      // ("...o Legislativo, o Executivo e o / Judiciário. Art. 3º CF")
      // não é título do seguinte.
      const linhasAntes = emLinhas.slice(0, offset).split("\n").map((l) => l.trim()).filter(Boolean);
      const ultimaAntes = linhasAntes[linhasAntes.length - 1] ?? "";
      if (limpa.split(/\s+/).length <= 3 && /[a-záéíóúâêôãõç,]$/.test(ultimaAntes))
        return inteiro;
      if (!ehRubrica(limpa, emLinhas.slice(0, offset))) return inteiro;
      return `${prefixo}[[rubrica:${limpa}]]`;
    },
  );
}

/**
 * Reparo no artigo já parseado: no texto salvo na conta (CP, arts. 297 a
 * 301) o título do artigo seguinte continuava grudado no fim do artigo
 * anterior mesmo depois das correções no texto bruto — o formato salvo
 * (sem pontuação antes do título, com nota de rodapé, anotação da fonte
 * depois do título ou hierarquia colada) escapava das regexes acima.
 * Aqui a prova é o próprio artigo parseado: se o artigo seguinte está sem
 * rubrica (ou só com anotação da fonte, ex.: "Vigência") e o artigo atual
 * termina com uma frase curta de título, sem ponto final, ela muda de
 * lugar e vira a rubrica do seguinte. Artigo que termina em frase
 * completa (ponto final) nunca perde texto.
 */
const RE_ANOTACAO_SO_TITULO =
  /^(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)$/;
const INICIO_QUE_NAO_E_TITULO =
  /^(?:Pena|Par[áa]grafo|Vide|Artigo|Cap[íi]tulo|T[íi]tulo|Se[çc][ãa]o|Lei|Decreto|Constitui[çc][ãa]o|C[óo]digo|Rep[úu]blica|Uni[ãa]o|Estado|Munic[íi]pio|Poder|Supremo|Tribunal|Minist[ée]rio|Congresso|Senado|C[âa]mara|Presidente|Governador|O|A|Os|As|Um|Uma|Este|Esta|Estes|Estas|Isso|Quando|Se|Para|No|Na|Nos|Nas|Em|Do|Da|De|Ao|À|Pelo|Pela|Com|Sem|Ap[óo]s|Antes|Durante|Conforme|Segundo|Mediante)\b/;
const PALAVRA_DE_INSTITUICAO =
  /\b(?:Supremo|Tribunal|Rep[úu]blica|Uni[ãa]o|Munic[íi]pio|Minist[ée]rio|Congresso|Senado|C[âa]mara|Presidente|Governador|Constitui[çc][ãa]o|Decreto)\b/;
const VERBO_DE_FRASE =
  /\b(?:aplica-se|disp[õo]e|fica|ficam|ser[áa]|ser[ãa]o|s[ãa]o|deve|devem|pode|podem|cabe|compete|entra|vigora|revoga|altera|acrescenta|passa|considera-se|entende-se|equipara-se|incorre|omite|isenta|exclui|excluem|incide|concorre|comunicam|falsificar|apropriar-se|destruir|utilizar|prestar-se|atribuir-se)\b/i;
const RE_TITULO_NO_FIM =
  /\s([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+(?:,?\s+(?:de|do|da|dos|das|e|ou|em|no|na|nos|nas|ao|à|aos|às|para|por|pelo|pela|com|sem|[a-záéíóúâêôãõç]+|[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+)){1,19})\d*$/;

function tituloValido(frase: string) {
  const palavras = frase.split(/\s+/);
  if (palavras.length < 1 || palavras.length > 20) return false;
  if (frase.length > 140 || /\d/.test(frase) || frase.includes(" - ")) return false;
  if (!/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(frase)) return false;
  if (INICIO_QUE_NAO_E_TITULO.test(frase)) return false;
  if (PALAVRA_DE_INSTITUICAO.test(frase) || VERBO_DE_FRASE.test(frase)) return false;
  if (/\bque\b/i.test(frase)) return false;
  if (/\bque\b/i.test(frase)) return false;
  return ehRubrica(frase, "");
}

/** Título colado no fim de uma frase maior, sem pontuação antes dele. */
function tituloNoFimDaFrase(texto: string) {
  // Tenta cada começo com maiúscula, do primeiro ao último: a frase
  // inteira pode não ser título ("Nas mesmas penas incorre quem omite...
  // Falsificação de documento particular") e o título é só o rabo dela.
  const inicios = [...texto.matchAll(/\s(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+\s)/g)].map(
    (m) => m.index,
  );
  for (const inicio of inicios) {
    const m = RE_TITULO_NO_FIM.exec(texto.slice(inicio));
    if (!m || m.index !== 0) continue;
    const titulo = limpar(m[1]!);
    const palavras = titulo.split(/\s+/);
    // Duas palavras só com a segunda minúscula ("Falsidade ideológica");
    // três ou mais pedem preposição/conjunção ("Falsificação de documento
    // público", "Certidão ou atestado ideologicamente falso").
    if (palavras.length === 2 && !/^[a-záéíóúâêôãõç]/.test(palavras[1]!)) continue;
    if (
      palavras.length >= 3 &&
      !/\b(?:de|do|da|dos|das|ou|e|em|no|na|ao|à)\b/.test(titulo)
    )
      continue;
    if (!tituloValido(titulo)) continue;
    const restante = limpar(texto.slice(0, inicio));
    // Palavra única depois de artigo/preposição é fim da sentença
    // ("...o Legislativo, o Executivo e o Judiciário"), não título.
    if (palavras.length === 1 && /(?:^|\s)(?:o|a|os|as|e|de|do|da|dos|das|em|no|na)$/i.test(restante))
      continue;
    if (restante.length < 15) continue;
    return { restante, titulo };
  }
  return null;
}

type TituloDoFim = { restante: string; titulo: string; hierarquia?: string };

/** Separa hierarquia colada ("CAPÍTULO III DA FALSIDADE DOCUMENTAL …"). */
function separarHierarquia(candidato: string, restante: string): TituloDoFim | null {
  const m =
    /^(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o)\s+(?:[IVXLCDM]+|ÚNIC[OA])\b\s*(.*)$/i.exec(
      candidato,
    );
  if (!m) return null;
  const achado = tituloNoFimDaFrase(` ${m[2]!}`);
  if (!achado) {
    // Título de uma palavra só colado no fim da hierarquia em maiúsculas
    // ("... CONTRA A ADMINISTRAÇÃO EM GERAL Peculato", art. 312 do CP).
    const unica = /\s([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]{3,})$/.exec(candidato);
    if (unica && tituloValido(unica[1]!)) {
      const hierarquia = limpar(candidato.slice(0, unica.index));
      // Subtítulo em caixa mista ("TÍTULO I Dos Princípios Fundamentais")
      // é nome da hierarquia; só hierarquia em maiúsculas com título
      // grudado em caixa mista ("...EM GERAL Peculato") entrega a palavra.
      const depoisDoNumeral = hierarquia.replace(/^\S+\s+(?:[IVXLCDM]+|ÚNIC[OA])\b/i, "");
      const letras = depoisDoNumeral.replace(/[^A-Za-zÀ-ú]/g, "");
      const maiusculas = depoisDoNumeral.replace(/[^A-ZÀ-Ú]/g, "").length;
      if (letras.length > 3 && maiusculas / letras.length > 0.8) {
        return { restante, titulo: unica[1]!, hierarquia };
      }
    }
    return null;
  }
  const hierarquia = limpar(candidato.slice(0, candidato.length - achado.titulo.length));
  return { restante, titulo: achado.titulo, hierarquia };
}

function tituloDoFimDoSegmento(segmento: string, segmentoInteiro: boolean): TituloDoFim | null {
  // Anotação da fonte depois do título sai junto:
  // "Falsificação de documento particular (Redação dada …) Vigência".
  const s = limpar(segmento)
    .replace(/\s*\([^)]*\)\s*(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)?\s*$/, "")
    .replace(/\s+(?:Vigência|Regulamento|Produção de efeito|Mensagem de veto)\s*$/, "");
  // Frase completa, com ponto final, é texto do artigo — nunca título.
  if (!s || /[.;:]$/.test(s)) return null;

  // Título depois do ponto final da última frase do artigo anterior.
  const fronteiras = [...s.matchAll(/[.;]\s+|\)\s+/g)];
  const ultima = fronteiras[fronteiras.length - 1];
  if (ultima) {
    const candidato = limpar(s.slice(ultima.index + ultima[0].length)).replace(/\d+$/, "");
    const restante = limpar(s.slice(0, ultima.index + 1));
    const comHierarquia = separarHierarquia(candidato, restante);
    if (comHierarquia) return comHierarquia;
    if (tituloValido(candidato)) return { restante, titulo: candidato };
    // A última frase inteira não é título, mas o título pode vir colado
    // no fim dela, sem pontuação: "… é particular Falso reconhecimento …".
    const noFim = tituloNoFimDaFrase(s);
    if (noFim) return noFim;
    return null;
  }

  // Segmento inteiro é o título (parágrafo só com o título).
  if (segmentoInteiro && tituloValido(s.replace(/\d+$/, ""))) {
    return { restante: "", titulo: s.replace(/\d+$/, "") };
  }
  return tituloNoFimDaFrase(s);
}

function repararRubricas(leis: LeiDoPdf[]) {
  for (const lei of leis) {
    // Cabeçalho de capítulo com título de artigo grudado no fim
    // ("CAPÍTULO III DA FALSIDADE DOCUMENTAL Falsificação do selo...")
    // repetia o cabeçalho intercalado entre os artigos.
    const rubricasDaLei = [
      ...new Set(lei.artigos.map((a) => a.rubrica?.trim()).filter(Boolean) as string[]),
    ].sort((a, b) => b.length - a.length);
    for (const a of lei.artigos) {
      for (const campo of ["titulo", "capitulo_lei", "secao"] as const) {
        const valor = a[campo]?.trim();
        if (!valor) continue;
        for (const r of rubricasDaLei) {
          if (valor.length > r.length && valor.endsWith(` ${r}`)) {
            a[campo] = limpar(valor.slice(0, valor.length - r.length));
            break;
          }
        }
      }
    }
    for (const a of lei.artigos) {
      if (a.rubrica && RE_ANOTACAO_SO_TITULO.test(a.rubrica.trim())) delete a.rubrica;
      // Nome da lei grudado no título ("CÓDIGO PENAL Embriaguez", art. 28):
      // o título é só "Embriaguez", sobre o artigo certo.
      if (a.rubrica) {
        const semLei = a.rubrica.replace(
          /^(?:C[ÓO]DIGO\s+(?:PENAL|CIVIL|DE\s+PROCESSO\s+(?:PENAL|CIVIL))|CONSTITUI[ÇC][ÃA]O\s+FEDERAL)\s+/i,
          "",
        );
        if (semLei && semLei !== a.rubrica) a.rubrica = semLei;
      }
    }
    const rubricasVistas = new Set<string>();
    for (let i = 0; i + 1 < lei.artigos.length; i++) {
      const atual = lei.artigos[i]!;
      const proximo = lei.artigos[i + 1]!;
      if (atual.rubrica) rubricasVistas.add(atual.rubrica.trim());
      // Rubrica repetida de um artigo anterior é título errado herdado
      // (no CP salvo, arts. 297, 298, 300 e 301 exibiam o título do art.
      // 296, "Falsificação do selo ou sinal público"): o título grudado
      // no fim do artigo anterior é a prova mais forte e vence a repetida.
      const rubricaRepetida =
        !!proximo.rubrica && rubricasVistas.has(proximo.rubrica.trim());
      // Título engolido pela hierarquia do artigo seguinte.
      if (!proximo.rubrica || rubricaRepetida) {
        for (const campo of ["capitulo_lei", "secao", "titulo"] as const) {
          const valor = proximo[campo]?.trim();
          if (!valor) continue;
          const achado = separarHierarquia(valor, "");
          if (achado?.hierarquia) {
            proximo[campo] = achado.hierarquia;
            proximo.rubrica = achado.titulo;
            break;
          }
        }
      }
      // Só o caput ou o ÚLTIMO segmento entregam o título do seguinte
      // (formato salvo: título do 302 no fim do caput do 301). Título
      // no fim de inciso/§ do meio é sub-rubrica interna do próprio
      // artigo ("Embriaguez" antes do inciso II do art. 28 CP,
      // "Relevância da omissão" antes do § 2º do art. 13): roubá-la
      // punha o título sobre o artigo seguinte (02/01/2027).
      const paragrafos = atual.paragrafos ?? [];
      const segmentos: { indice: number; achado: TituloDoFim }[] = [];
      for (const s of [...new Set([paragrafos.length, 0])]) {
        const segmento = s === 0 ? atual.texto : paragrafos[s - 1]!;
        const achadoFim = tituloDoFimDoSegmento(segmento, s > 0);
        if (achadoFim && (s > 0 || achadoFim.restante))
          segmentos.push({ indice: s, achado: achadoFim });
      }
      if (!segmentos.length) {
        // Artigo sem título na lei (CP arts. 308 e 310): a rubrica
        // repetida de um artigo anterior não fica exibida como dele.
        if (proximo.rubrica && rubricasVistas.has(proximo.rubrica.trim())) delete proximo.rubrica;
        continue;
      }
      const repetidaAgora =
        !!proximo.rubrica && rubricasVistas.has(proximo.rubrica.trim());
      // Com rubrica própria já certa (única), só limpa o mesmo título
      // duplicado no anterior; subtítulo interno do artigo atual (ex.:
      // "Falsificação de cartão de crédito ou débito" no art. 298) não
      // vira título do seguinte.
      const escolhido =
        !proximo.rubrica || repetidaAgora
          ? segmentos[0]!
          : segmentos.find((s) => s.achado.titulo === proximo.rubrica);
      if (!escolhido) {
        if (proximo.rubrica && rubricasVistas.has(proximo.rubrica.trim())) delete proximo.rubrica;
        continue;
      }
      const { indice, achado } = escolhido;
      if (indice > 0) {
        atual.paragrafos = achado.restante
          ? paragrafos.map((p, j) => (j === indice - 1 ? achado.restante : p))
          : paragrafos.filter((_, j) => j !== indice - 1);
      } else {
        atual.texto = achado.restante;
      }
      proximo.rubrica = achado.titulo;
      if (achado.hierarquia && !proximo.capitulo_lei) {
        proximo.capitulo_lei = achado.hierarquia;
      }
    }
  }
}

/**
 * Reparo no artigo já parseado: artigo seguinte fundido dentro do
 * anterior no texto salvo (Lei 9.099: o art. 3º, com incisos I–IV e
 * § 1º, dentro do item "Art. 2º", sem item próprio — conferência ao
 * vivo de 25/12/2026). Só separa quando o cabeçalho do artigo
 * SEGUINTE aparece dentro do corpo com forma de cabeçalho (depois de
 * capítulo/seção, em maiúsculas ou com espaço antes do ponto) e ele
 * ainda não existe como item próprio: referência cruzada comum
 * ("art. 3º desta Lei") nunca vira artigo. Nada se perde nem duplica:
 * o texto antes fica no artigo atual, o resto vira o artigo seguinte,
 * na ordem legal.
 */
function separarArtigosFundidos(leis: LeiDoPdf[]) {
  const numeroDe = (referencia: string) => {
    const m = /(\d[\d.]*)/.exec(referencia);
    return m ? Number(m[1]!.replace(/\./g, "")) : NaN;
  };
  for (const lei of leis) {
    for (let i = 0; i < lei.artigos.length; i++) {
      const atual = lei.artigos[i]!;
      const numero = numeroDe(atual.referencia);
      if (Number.isNaN(numero)) continue;
      const seguinte = numero + 1;
      if (lei.artigos.some((a) => numeroDe(a.referencia) === seguinte)) continue;
      const cabecalho = new RegExp(
        `(?:^|\\s)((?:(?:CAP[ÍI]TULO|Cap[íi]tulo|SE[ÇC][ÃA]O|Se[çc][ãa]o)\\b[^§]{0,160}?\\s)?(?:ART(?:IGO)?|Art(?:igo)?)\\s*\\.?\\s*${seguinte}[º°]?\\s*[-–—:.]?\\s+)`,
      );
      const segmentos = [atual.texto, ...(atual.paragrafos ?? [])];
      let achado: { indice: number; antes: string; depois: string; prefixo: string } | null = null;
      for (let s = 0; s < segmentos.length && !achado; s++) {
        const segmento = segmentos[s]!;
        const m = cabecalho.exec(segmento);
        if (!m) continue;
        const prefixo = m[1]!;
        // Sem hierarquia antes, só forma inequívoca de cabeçalho:
        // maiúsculas ou espaço antes do ponto. "Art. N" comum no meio
        // da frase é referência cruzada e fica onde está.
        const comHierarquia = /^(?:CAP[ÍI]TULO|Cap[íi]tulo|SE[ÇC][ÃA]O|Se[çc][ãa]o)\b/.test(
          prefixo.trim(),
        );
        if (!comHierarquia && !/ART|Art\s+\./.test(prefixo)) continue;
        const depois = segmento.slice(m.index + m[0].length).trim();
        if (depois.length < 10) continue;
        if (/^(desta Lei|do Código|da Constituição|deste artigo)\b/i.test(depois)) continue;
        achado = {
          indice: s,
          antes: segmento.slice(0, m.index).trim(),
          depois,
          prefixo: prefixo.trim(),
        };
      }
      if (!achado) continue;
      const resto = segmentos.slice(achado.indice + 1);
      if (achado.indice === 0) {
        atual.texto = achado.antes;
        atual.paragrafos = [];
      } else {
        atual.paragrafos = segmentos
          .slice(1, achado.indice)
          .concat(achado.antes ? [achado.antes] : []);
      }
      const corpo = [achado.depois, ...resto].join(" ");
      const { texto: caput, paragrafos } = partirCorpo(corpo);
      const capitulo =
        /((?:CAP[ÍI]TULO|Cap[íi]tulo)\s+(?:[IVXLCDM]+|[ÚU]NICO)\b[^§]*?)(?=\s+(?:SE[ÇC][ÃA]O|Se[çc][ãa]o|Art|ART)\b|$)/.exec(
          achado.prefixo,
        )?.[1];
      const secao =
        /((?:SE[ÇC][ÃA]O|Se[çc][ãa]o)\s+(?:[IVXLCDM]+|[ÚU]NICA)\b[^§]*?)(?=\s+(?:Art|ART)\b|$)/.exec(
          achado.prefixo,
        )?.[1];
      const novoTitulo = atual.titulo;
      const novoCapitulo = capitulo ? limpar(capitulo) : atual.capitulo_lei;
      const novaSecao = secao ? limpar(secao) : atual.secao;
      lei.artigos.splice(i + 1, 0, {
        referencia: `Art. ${seguinte}${seguinte <= 9 ? "º" : ""}`,
        texto: caput,
        paragrafos,
        ...(novoTitulo ? { titulo: novoTitulo } : {}),
        ...(novoCapitulo ? { capitulo_lei: novoCapitulo } : {}),
        ...(novaSecao ? { secao: novaSecao } : {}),
      });
    }
  }
}

/**
 * Ordem legal na leitura integral (ordem do dono, 02/01/2027): artigo
 * fora de ordem, mesclado com vizinho ou repetido no texto salvo/oficial
 * (CF art. 77 entre 28 e 29; Lei 8.112 começando no art. 13 com 13+1º)
 * não pode aparecer assim. Dentro de cada lei: um bloco por referência
 * (fica a ocorrência mais completa), ordem numérica crescente com
 * sufixo de letra depois do número puro (311, 311-A, 312) e lacuna
 * nomeada onde falta número entre o primeiro e o último de uma lei
 * densa — nunca texto inventado. Lei parcial/esparsa (só artigos
 * cobrados) não ganha lacuna em massa.
 */
function chaveOrdemArtigo(referencia: string): [number, string] | null {
  const m = /(\d[\d.]*)(?:\s*-\s*([A-Z]))?/.exec(referencia);
  if (!m) return null;
  return [Number(m[1]!.replace(/\./g, "")), m[2] ?? ""];
}

function ordenarArtigos(leis: LeiDoPdf[]) {
  for (const lei of leis) {
    const porReferencia = new Map<string, ArtigoIntegral>();
    const semNumero: ArtigoIntegral[] = [];
    for (const a of lei.artigos) {
      const chave = chaveOrdemArtigo(a.referencia);
      if (!chave) { semNumero.push(a); continue; }
      const id = `${chave[0]}-${chave[1]}`;
      const anterior = porReferencia.get(id);
      const tamanho = (x: ArtigoIntegral) => x.texto.length + (x.paragrafos ?? []).join(" ").length;
      if (!anterior || tamanho(a) > tamanho(anterior)) {
        const completo = { ...a };
        if (!completo.rubrica && anterior?.rubrica) completo.rubrica = anterior.rubrica;
        porReferencia.set(id, completo);
      } else if (!anterior.rubrica && a.rubrica) {
        anterior.rubrica = a.rubrica;
      }
    }
    const ordenados = [...porReferencia.values()].sort((a, b) => {
      const ca = chaveOrdemArtigo(a.referencia)!;
      const cb = chaveOrdemArtigo(b.referencia)!;
      return ca[0] - cb[0] || ca[1].localeCompare(cb[1]);
    });
    if (ordenados.length >= 10) {
      const numeros = new Set(ordenados.map((a) => chaveOrdemArtigo(a.referencia)![0]));
      const primeiro = Math.min(...numeros);
      const ultimo = Math.max(...numeros);
      const faltantes = ultimo - primeiro + 1 - numeros.size;
      if (faltantes > 0 && faltantes <= (ultimo - primeiro + 1) * 0.3) {
        for (let n = primeiro; n <= ultimo; n++) {
          if (numeros.has(n)) continue;
          ordenados.push({
            referencia: `Art. ${n}${n <= 9 ? "º" : ""}`,
            texto: "Texto deste artigo não está no texto desta lei aberto no aplicativo — lacuna nomeada, sem inventar.",
            paragrafos: [],
          });
        }
        ordenados.sort((a, b) => chaveOrdemArtigo(a.referencia)![0] - chaveOrdemArtigo(b.referencia)![0]);
      }
    }
    lei.artigos = [...ordenados, ...semNumero];
  }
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
    fimMarcador: number;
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
      // Cabeçalho que cita outra lei antes do primeiro artigo
      // ("PUBLICAÇÃO CONSOLIDADA DA LEI Nº 8.112... DETERMINADA PELO
      // ART. 13 DA LEI Nº 9.527") não troca a identidade da lei aberta.
      if (!brutos.length && leiAtual) {
        // mantém a primeira lei do cabeçalho
      } else {
        leiAtual = limpar(g["lei"]);
        titulo = "";
        capitulo = "";
        secao = "";
        rubrica = "";
      }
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
      // Referência cruzada em maiúsculas no cabeçalho ("ART. 13 DA LEI
      // Nº 9.527" na publicação consolidada da Lei 8.112) não é artigo.
      if (/^\s+(?:DA|DO|DAS|DOS)\s+(?:LEI|DECRETO|CONSTITUI|C[ÓO]DIGO)/.test(texto.slice(m.index + m[0].length, m.index + m[0].length + 30))) {
        continue;
      }
      brutos.push({
        referencia: limpar(g["artigo"])
          .replace(/^Artigo/i, "Art.")
          .replace(/^ART(?:IGO)?\s*\.?\s*/i, "Art. ")
          .replace(/^Art\s*\.\s*/i, "Art. ")
          .replace(/^Art\s+/i, "Art. ")
          .replace(/\s+o$/, "º"),
        rubrica,
        inicio: m.index,
        fimMarcador: m.index + m[0].length,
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
    // Corpo a partir do fim do marcador real: "Art. 1 o" (Lei 8.112)
    // tem comprimento diferente da referência normalizada "Art. 1º" e
    // o "o" sobrava grudado no caput ("o Esta Lei institui...").
    const bruto = texto.slice(b.fimMarcador, fim);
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

  const comArtigos = leis.filter((l) => l.artigos.length > 0);
  // Bloco repetido no arquivo salvo (mesmo artigo, mesmo começo de texto)
  // duplicava a lista, inclusive no filtro Top 7. Fica uma ocorrência,
  // a mais completa, na posição da primeira.
  for (const lei of comArtigos) {
    const vistos = new Map<string, number>();
    const unicos: ArtigoIntegral[] = [];
    for (const a of lei.artigos) {
      const chave = `${a.referencia.replace(/[º°]/g, "")}|${limpar(a.texto).slice(0, 60).toLowerCase()}`;
      const anterior = vistos.get(chave);
      if (anterior === undefined) {
        vistos.set(chave, unicos.length);
        unicos.push(a);
        continue;
      }
      const guardado = unicos[anterior]!;
      const tamanho = (x: ArtigoIntegral) =>
        x.texto.length + (x.paragrafos ?? []).join(" ").length;
      if (tamanho(a) > tamanho(guardado)) {
        const completo = { ...a };
        if (!completo.rubrica && guardado.rubrica) completo.rubrica = guardado.rubrica;
        unicos[anterior] = completo;
      } else if (!guardado.rubrica && a.rubrica) {
        guardado.rubrica = a.rubrica;
      }
    }
    lei.artigos = unicos;
  }
  separarArtigosFundidos(comArtigos);
  repararRubricas(comArtigos);
  ordenarArtigos(comArtigos);
  return comArtigos;
}

export type ArtigoIndexado = { artigo: ArtigoIntegral; indice: number };
export type NoSecaoLei<T extends ArtigoIndexado = ArtigoIndexado> = {
  nome: string;
  artigos: T[];
};
export type NoCapituloLei<T extends ArtigoIndexado = ArtigoIndexado> = {
  nome: string;
  secoes: NoSecaoLei<T>[];
};
export type NoTituloLei<T extends ArtigoIndexado = ArtigoIndexado> = {
  nome: string;
  capitulos: NoCapituloLei<T>[];
};

/**
 * Agrupa em título → capítulo → seção só artigos CONSECUTIVOS, preservando
 * a ordem legal. Reaproveitar um nó de mesmo nome criado antes tirava o
 * artigo da ordem: no CP salvo, o art. 299 (único com o capítulo lido de
 * outro jeito) caía depois do art. 311-A, sob capítulo repetido. Nome
 * repetido em trecho não consecutivo abre nó novo, na posição dele.
 */
const RE_CHAVE_HIERARQUIA =
  /^(T[ÍI]TULO|CAP[ÍI]TULO|Se[çc][ãa]o|SUBSE[ÇC][ÃA]O)\s+([IVXLCDM]+|[ÚU]NIC[OA])\b/i;
function mesmaHierarquia(a: string, b: string) {
  if (a === b) return true;
  const ma = RE_CHAVE_HIERARQUIA.exec(a);
  const mb = RE_CHAVE_HIERARQUIA.exec(b);
  return !!ma && !!mb && ma[0].toUpperCase() === mb[0].toUpperCase();
}
function nomeMaisCompleto(atual: string, novo: string) {
  // Subtítulo em maiúsculas é o nome completo; título de artigo grudado
  // no fim (caixa mista) não entra no cabeçalho.
  const limpo = novo.replace(/\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+(?:\s+\S+)*$/, "");
  const candidato = limpo.length >= 12 ? limpo : novo;
  return candidato.length > atual.length ? candidato : atual;
}

export function montarArvoreLei<T extends ArtigoIndexado>(itens: T[]): NoTituloLei<T>[] {
  const titulos: NoTituloLei<T>[] = [];
  for (const item of itens) {
    const nomeTitulo = item.artigo.titulo?.trim() || "Dispositivos";
    const nomeCapitulo = item.artigo.capitulo_lei?.trim() || "";
    const nomeSecao = item.artigo.secao?.trim() || "";

    let titulo = titulos[titulos.length - 1];
    if (!titulo || !mesmaHierarquia(titulo.nome, nomeTitulo)) {
      titulo = { nome: nomeTitulo, capitulos: [] };
      titulos.push(titulo);
    } else {
      titulo.nome = nomeMaisCompleto(titulo.nome, nomeTitulo);
    }
    let capitulo = titulo.capitulos[titulo.capitulos.length - 1];
    if (!capitulo || !mesmaHierarquia(capitulo.nome, nomeCapitulo)) {
      capitulo = { nome: nomeCapitulo, secoes: [] };
      titulo.capitulos.push(capitulo);
    } else {
      capitulo.nome = nomeMaisCompleto(capitulo.nome, nomeCapitulo);
    }
    let secao = capitulo.secoes[capitulo.secoes.length - 1];
    if (!secao || !mesmaHierarquia(secao.nome, nomeSecao)) {
      secao = { nome: nomeSecao, artigos: [] };
      capitulo.secoes.push(secao);
    } else {
      secao.nome = nomeMaisCompleto(secao.nome, nomeSecao);
    }
    secao.artigos.push(item);
  }
  return titulos;
}

/** Número do artigo (para filtro por faixa, ex.: 312-327). */
export function numeroArtigo(a: ArtigoIntegral) {
  const n = /(\d[\d.]*)/.exec(a.referencia);
  return n ? Number(n[1]!.replace(/\./g, "")) : NaN;
}

/**
 * Referência exata do artigo com sufixo preservado ("311-A" não vira
 * "311") — chave da marcação/filtro Top 7 pela seção 19 do PRD.
 * Milhar com ponto ("1.197-B") normaliza para "1197-B".
 */
export function referenciaArtigo(a: ArtigoIntegral): string {
  const m = /art\.?\s*(\d[\d.]*)(?:\s*-\s*([A-Z]))?/i.exec(a.referencia);
  if (!m) return "";
  const numero = m[1]!.replace(/\./g, "");
  return m[2] ? `${numero}-${m[2].toUpperCase()}` : numero;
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

/**
 * Completa artigo ausente no texto salvo com o mesmo artigo do texto
 * oficial da MESMA lei (defeito 25/12/2026: a Lei 9.099 salva na conta
 * não tinha o art. 3º — capítulo II e direto o art. 4º — e o filtro
 * Top 7 mostrava 6 de 7). Só entra artigo que falta, na posição da
 * ordem oficial; artigo salvo nunca é sobrescrito nem duplicado, e o
 * dado salvo do usuário não é alterado — a completação é só de leitura.
 */
export function completarArtigosAusentes(
  salvos: ArtigoIntegral[],
  oficiais: ArtigoIntegral[],
  somente?: string[],
): { artigos: ArtigoIntegral[]; completados: string[] } {
  const presentes = new Set(salvos.map(referenciaArtigo));
  const alvo = somente ? new Set(somente) : null;
  // Oficial pode trazer o mesmo artigo em redação antiga/revogada e na
  // vigente (CPP art. 396 completado com texto que não é o caput atual,
  // 27/12/2026): fica a versão não revogada e mais completa, uma só.
  const porRef = new Map<string, ArtigoIntegral>();
  for (const a of oficiais) {
    const ref = referenciaArtigo(a);
    if (!ref || presentes.has(ref) || (alvo && !alvo.has(ref))) continue;
    const peso = (x: ArtigoIntegral) =>
      (/revogad|vetad/i.test(x.texto) ? 0 : 100000) +
      x.texto.length +
      (x.paragrafos ?? []).join(" ").length;
    const atual = porRef.get(ref);
    if (!atual || peso(a) > peso(atual)) porRef.set(ref, a);
  }
  const faltantes: ArtigoIntegral[] = [...porRef.values()];
  // Artigo do Top 7 fundido no anterior no texto oficial parseado
  // (cabeçalho de capítulo/seção grudado): extrai o trecho pelo
  // cabeçalho "Art. N" dentro do texto/parágrafos do artigo anterior.
  if (alvo) {
    const achados = new Set(faltantes.map(referenciaArtigo));
    for (const ref of alvo) {
      if (presentes.has(ref) || achados.has(ref)) continue;
      const num = ref.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      const cab = new RegExp(
        `(?:^|\\s)(?:ART(?:IGO)?|Art(?:igo)?)\\s*\\.?\\s*(?:${ref}|${num.replace(/\./g, "\\.")})[º°]?\\s*[-–—:.]?\\s+`,
      );
      for (const oficial of oficiais) {
        const segmentos = [oficial.texto, ...(oficial.paragrafos ?? [])];
        let extraido: ArtigoIntegral | null = null;
        for (let i = 0; i < segmentos.length && !extraido; i++) {
          const m = cab.exec(segmentos[i]!);
          if (!m) continue;
          const depois = segmentos[i]!.slice(m.index + m[0].length).trim();
          if (depois.length < 10) continue;
          // Referência cruzada ("nos termos do art. 396 deste Código",
          // "art. 396, parágrafo único") não é o artigo: caput começa
          // com maiúscula e não continua a citação.
          if (!/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ]/.test(depois)) continue;
          if (/^(desta Lei|do Código|da Constituição|deste artigo|parágrafo|caput|inciso)\b/i.test(depois)) continue;
          const corpo = [depois, ...segmentos.slice(i + 1)].join(" ");
          const { texto: caput, paragrafos } = partirCorpo(corpo);
          extraido = {
            referencia: `Art. ${num}${Number(ref) <= 9 ? "º" : ""}`,
            texto: caput,
            paragrafos,
            ...(oficial.titulo ? { titulo: oficial.titulo } : {}),
            ...(oficial.capitulo_lei ? { capitulo_lei: oficial.capitulo_lei } : {}),
            ...(oficial.secao ? { secao: oficial.secao } : {}),
          };
        }
        if (extraido) {
          faltantes.push(extraido);
          break;
        }
      }
    }
  }
  if (!faltantes.length) return { artigos: salvos, completados: [] };
  const artigos = [...salvos];
  const completados: string[] = [];
  const ordemOficial = new Map(oficiais.map((a, i) => [referenciaArtigo(a), i]));
  for (const oficial of faltantes) {
    const ref = referenciaArtigo(oficial);
    if (artigos.some((a) => referenciaArtigo(a) === ref)) continue;
    const posOficial = ordemOficial.get(ref) ?? (Number(ref) || 0);
    let destino = artigos.length;
    let achouAntecessor = false;
    for (let i = posOficial - 1; i >= 0; i--) {
      const refAnt = referenciaArtigo(oficiais[i]!);
      const idx = artigos.findIndex((a) => referenciaArtigo(a) === refAnt);
      if (idx >= 0) {
        destino = idx + 1;
        achouAntecessor = true;
        break;
      }
    }
    if (!achouAntecessor) {
      // Sem antecessor oficial presente: entra pela ordem numérica.
      const n = Number(ref.replace(/\D/g, ""));
      const idx = artigos.findIndex((a) => numeroArtigo(a) > n);
      destino = idx >= 0 ? idx : artigos.length;
    }
    artigos.splice(destino, 0, oficial);
    completados.push(ref);
  }
  return { artigos, completados };
}
