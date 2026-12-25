/**
 * Top 7 por banca (ordem de Adeilton, 19/12/2026): "o que vai
 * classificar se direito penal um artigo é 1 no top 7 da vunesp esse
 * mesmo assunto é 5 na fcc ou cebraspe" + "aplique e mostre dentro do
 * aplicativo de acordo com a banca esses assuntos e esses artigos de
 * cada lei".
 *
 * A lei é a mesma; quem classifica é a contagem das provas daquela
 * banca. O artigo cobrado sai da citação explícita no
 * assunto/enunciado/alternativa certa e, sem citação, da
 * IDENTIFICAÇÃO conferida pelo conteúdo da alternativa certa
 * (ordem de Adeilton, 19/12/2026: "aqui foi cobrado algum artigo da
 * lei? então era para estar aqui" — coluna Artigo/Assunto): frase
 * literal/distintiva da lei na alternativa certa aponta o artigo
 * dela (ex.: promoção de magistrados por merecimento = art. 93,
 * inciso II, da Constituição; acesso à informação e sigilo da
 * fonte = art. 5º, inciso XIV). Sem frase conferida que identifique,
 * nada é inventado: a tela mostra só o assunto.
 */

export type QuestaoParaArtigo = {
  /** Banca de origem comprovada; sem banca, não sustenta Top 7 (seção 19). */
  banca?: string | undefined;
  cargo?: string | undefined;
  prova: string;
  ano: number;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas?: string[];
  gabarito?: string;
};

export type ArtigoCobrado = {
  /** Ex.: "Art. 112 da Lei de Execução Penal". */
  rotulo: string;
  questoes: number;
  provas: number;
  referencias: string[];
};

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Questão só conta para a banca pedida se a origem for comprovada. */
function daBanca(q: QuestaoParaArtigo, banca?: string): boolean {
  if (!banca) return true;
  return (q.banca ?? "").trim().toUpperCase() === banca.trim().toUpperCase();
}

/** Referência rastreável da evidência: prova, cargo, questão e gabarito. */
export function referenciaEvidencia(q: QuestaoParaArtigo): string {
  const prova = q.prova.includes(String(q.ano)) ? q.prova : `${q.prova} ${q.ano}`;
  const cargo = q.cargo ? ` · ${q.cargo}` : "";
  const gab = q.gabarito ? ` · gab. ${q.gabarito}` : "";
  return `${prova}${cargo} Q${q.numero}${gab}`;
}

/** Lei do artigo pela sigla citada ou, sem sigla, pela matéria da questão. */
function leiDoArtigo(sigla: string | undefined, materia: string): string | null {
  const s = norm(sigla ?? "");
  if (s.includes("lep") || s.includes("execucao")) return "Lei de Execução Penal";
  if (s === "cp" || s.includes("codigo penal")) return "Código Penal";
  if (s === "cpp") return "Código de Processo Penal";
  if (s === "cpc") return "Código de Processo Civil";
  if (s === "clt") return "CLT";
  if (s === "cf" || s.includes("constituicao")) return "Constituição Federal";
  if (s.includes("8.112") || s.includes("8112")) return "Lei nº 8.112/1990";
  const m = norm(materia);
  if (m.includes("execucao penal")) return "Lei de Execução Penal";
  if (m.includes("processual penal") || m.includes("processo penal"))
    return "Código de Processo Penal";
  if (m.includes("direito penal") || m === "penal") return "Código Penal";
  if (m.includes("constitucional")) return "Constituição Federal";
  if (m.includes("processual do trabalho") || m.includes("direito do trabalho")) return "CLT";
  if (m.includes("processual civil")) return "Código de Processo Civil";
  if (m.includes("direito civil")) return "Código Civil";
  return null;
}

/**
 * Artigos cobrados de uma matéria, na ordem da banca: mais questões
 * primeiro; empate, mais provas; depois número do artigo.
 * Citação explícita "art. N" ou artigo identificado pelo conteúdo
 * conferido da alternativa certa.
 */
/** Matéria comum conta junta: "Noções de Direito do Trabalho" (Técnico)
 *  e "Direito do Trabalho" (Analista) são a mesma matéria da banca. */
const materiaCanonica = (materia: string) =>
  norm(materia).replace(/^nocoes (de|do|da|dos|das) /, "");

/**
 * Rótulos dos artigos cobrados numa questão — mesma regra da
 * contagem: citação explícita no assunto/enunciado (todas) ou, sem
 * citação, o artigo identificado pelo conteúdo conferido da
 * alternativa certa. Sem nenhum, lista vazia: lacuna honesta.
 */
export function rotulosArtigosDaQuestao(q: QuestaoParaArtigo): string[] {
  const texto = `${q.assunto ?? ""} ${q.enunciado}`;
  const rotulos: string[] = [];
  for (const m of texto.matchAll(
    /\bart(?:igo)?\.?\s*(\d{1,4})(?:\s*-\s*([A-Z]))?\s*[ºo]?(?:\s*,\s*(?:da|do|de)\s+|\s+d[ao]\s+|\s*,\s*|\s+)?(LEP|CPP|CPC|CLT|CF|CP|Código Penal|Constituição(?: Federal)?|Lei (?:nº\s*)?8\.112(?:\/1990)?)?/gi,
  )) {
    const numero = Number(m[1]);
    if (!numero) continue;
    // Faixa citada ("arts. 101 a 105", "art. 312 a 317") organiza a
    // leitura, mas não evidencia artigo individual (seção 19).
    const depois = texto.slice((m.index ?? 0) + m[0].length, (m.index ?? 0) + m[0].length + 12);
    if (/^\s*a\s+\d/.test(depois)) continue;
    const lei = leiDoArtigo(m[3], q.materia);
    if (!lei) continue;
    const rotulo = `Art. ${numero}${m[2] ? `-${m[2].toUpperCase()}` : ""} — ${lei}`;
    if (!rotulos.includes(rotulo)) rotulos.push(rotulo);
  }
  if (rotulos.length === 0) {
    const identificado = artigoIdentificadoDaQuestao(q);
    const m = identificado?.match(/^art\. (\d+(?:-[A-Z])?)º?(?:,.*)? — (.+)$/);
    if (m) rotulos.push(`Art. ${m[1]} — ${m[2]}`);
  }
  return rotulos;
}

/** Questões da matéria (comum junta) ligadas a um artigo cobrado. */
export function questoesDoArtigoCobrado<T extends QuestaoParaArtigo>(
  questoes: T[],
  materia: string,
  rotulo: string,
  banca?: string,
): T[] {
  const alvo = materiaCanonica(materia);
  return questoes.filter(
    (q) =>
      daBanca(q, banca) &&
      materiaCanonica(q.materia) === alvo &&
      rotulosArtigosDaQuestao(q).includes(rotulo),
  );
}

/** Questões da matéria contada, com a matéria comum junta. */
export function questoesDaMateriaContada<T extends QuestaoParaArtigo>(
  questoes: T[],
  materia: string,
  banca?: string,
): T[] {
  const alvo = materiaCanonica(materia);
  return questoes.filter((q) => daBanca(q, banca) && materiaCanonica(q.materia) === alvo);
}

export function artigosCobradosDaMateria(
  questoes: QuestaoParaArtigo[],
  materia: string,
  banca?: string,
): ArtigoCobrado[] {
  const mapa = new Map<string, { questoes: number; provas: Set<string>; referencias: string[]; numero: number }>();
  for (const q of questoesDaMateriaContada(questoes, materia, banca)) {
    for (const rotulo of rotulosArtigosDaQuestao(q)) {
      const numero = Number(rotulo.match(/Art\. (\d+)/)?.[1] ?? 0);
      const atual = mapa.get(rotulo) ?? {
        questoes: 0,
        provas: new Set<string>(),
        referencias: [],
        numero,
      };
      atual.questoes += 1;
      atual.provas.add(`${q.prova} ${q.ano}`);
      atual.referencias.push(referenciaEvidencia(q));
      mapa.set(rotulo, atual);
    }
  }
  return [...mapa.entries()]
    .map(([rotulo, v]) => ({
      rotulo,
      questoes: v.questoes,
      provas: v.provas.size,
      referencias: v.referencias,
      numero: v.numero,
    }))
    .sort((a, b) => b.questoes - a.questoes || b.provas - a.provas || a.numero - b.numero || a.rotulo.localeCompare(b.rotulo))
    .map(({ numero: _numero, ...resto }) => resto);
}

/**
 * Top 7 DESTA lei (print CLT, 19/12/2026: "Quais são os artigos top 7
 * dessa lei?"): só artigos da lei aberta entram — artigo da
 * Constituição cobrado em Direito do Trabalho não é artigo da CLT e
 * não pode ocupar lugar nem acender estrela no texto da CLT.
 */
/**
 * Se a lei de um rótulo contado ("CLT", "Constituição Federal",
 * "Lei nº 11.079/2004", tratado pelo nome) é a lei aberta na tela.
 * Marca é por número E lei: artigo de outra lei não acende estrela
 * no texto desta.
 */
export function leiCorrespondeTitulo(leiDoRotulo: string, tituloLei: string): boolean {
  const titulo = norm(tituloLei);
  const lei = norm(leiDoRotulo);
  if (!lei || !titulo) return false;
  if (lei === titulo) return true;
  if (lei === "clt")
    return titulo.includes("consolidacao das leis do trabalho") || titulo === "clt";
  if (lei === "constituicao federal") return titulo.includes("constituicao");
  if (lei === "codigo civil") return titulo.includes("codigo civil");
  if (lei === "codigo de processo civil") return titulo.includes("codigo de processo civil");
  if (lei === "codigo penal") return titulo.includes("codigo penal") && !titulo.includes("processo");
  if (lei === "codigo de processo penal") return titulo.includes("codigo de processo penal");
  if (lei === "lei de execucao penal") return titulo.includes("execucao penal");
  const numeroLei = lei.match(/lei (?:nº\s*)?([\d.]+)\/(\d{4})/);
  if (numeroLei) {
    // Título oficial por extenso: "Lei nº 8.112, de 11 de dezembro de
    // 1990" é a mesma lei de "Lei nº 8.112/1990" — casa número E ano,
    // sem confundir com outra lei de mesmo artigo (14.133 ≠ 8.112).
    const numero = numeroLei[1]!.replace(/\./g, "");
    const tituloSemPonto = titulo.replace(/(\d)\.(\d{3})/g, "$1$2");
    return (
      new RegExp(`\\b${numero}\\b`).test(tituloSemPonto) &&
      tituloSemPonto.includes(numeroLei[2]!)
    );
  }
  return titulo.includes(lei);
}

export function artigosCobradosDaLei(
  questoes: QuestaoParaArtigo[],
  materia: string,
  tituloLei: string,
  banca?: string,
): ArtigoCobrado[] {
  return artigosCobradosDaMateria(questoes, materia, banca).filter((a) =>
    leiCorrespondeTitulo(a.rotulo.split(" — ").slice(1).join(" — "), tituloLei),
  );
}

/** Inciso/parágrafo cobrado de um artigo, contado das questões da banca. */
export type IncisoCobradoBanca = {
  /** Rótulo no formato da estrela dourada: "XIV", "§ 3º, V", "I, i", "§ 1º". */
  rotulo: string;
  questoes: number;
  provas: number;
  /** Evidência rastreável: prova · cargo Qn · gab. X. */
  referencias: string[];
};

/**
 * Incisos cobrados DESTA lei na contagem da banca (23/12/2026, FCC:
 * "Faça isso na fcc" + "e os incisos tambem"): o inciso sai da
 * citação explícita da questão ou do artigo identificado pelo
 * conteúdo conferido da certa — a mesma fonte da contagem de
 * artigos. Sem inciso identificado, nada é inventado. Artigo do
 * ADCT fica fora: ele não é o artigo de mesmo número da CF.
 * Chave: número do artigo com sufixo ("611-A"), como no texto.
 */
export function incisosCobradosDaLei(
  questoes: QuestaoParaArtigo[],
  materia: string,
  tituloLei: string,
  banca?: string,
): Map<string, IncisoCobradoBanca[]> {
  const mapa = new Map<
    string,
    Map<string, { questoes: number; provas: Set<string>; referencias: string[] }>
  >();
  for (const q of questoesDaMateriaContada(questoes, materia, banca)) {
    const identificado = artigoDaQuestao(q);
    if (!identificado || /ADCT/i.test(identificado)) continue;
    const m = identificado.match(
      /^art\. (\d+(?:-[A-Z])?)º?(?:, (.+?))? — (.+)$/,
    );
    if (!m?.[2]) continue;
    if (!leiCorrespondeTitulo(m[3]!, tituloLei)) continue;
    const detalhe = m[2];
    let rotulo: string | null = null;
    const paragInciso = detalhe.match(/^§ (\d+)º, inciso ([IVXLCDM]+)$/);
    const incisoAlinea = detalhe.match(/^inciso ([IVXLCDM]+), alínea ([a-z])$/);
    const inciso = detalhe.match(/^inciso ([IVXLCDM]+)$/);
    const paragrafo = detalhe.match(/^§ (\d+)º$/);
    if (paragInciso) rotulo = `§ ${paragInciso[1]}º, ${paragInciso[2]}`;
    else if (incisoAlinea) rotulo = `${incisoAlinea[1]}, ${incisoAlinea[2]}`;
    else if (inciso) rotulo = inciso[1]!;
    else if (paragrafo) rotulo = `§ ${paragrafo[1]}º`;
    else if (/^parágrafo único$/.test(detalhe)) rotulo = "parágrafo único";
    else if (/^alínea ([a-z])$/.test(detalhe))
      rotulo = `alínea ${detalhe.match(/^alínea ([a-z])$/)![1]}`;
    else if (/^caput$/.test(detalhe)) rotulo = "caput";
    if (!rotulo) continue;
    const porArtigo = mapa.get(m[1]!) ?? new Map();
    const atual = porArtigo.get(rotulo) ?? {
      questoes: 0,
      provas: new Set<string>(),
      referencias: [],
    };
    atual.questoes += 1;
    atual.provas.add(`${q.prova} ${q.ano}`);
    atual.referencias.push(referenciaEvidencia(q));
    porArtigo.set(rotulo, atual);
    mapa.set(m[1]!, porArtigo);
  }
  return new Map(
    [...mapa.entries()].map(([artigo, porRotulo]) => [
      artigo,
      [...porRotulo.entries()]
        .map(([rotulo, v]) => ({ rotulo, questoes: v.questoes, provas: v.provas.size, referencias: v.referencias }))
        .sort((a, b) => b.questoes - a.questoes || b.provas - a.provas),
    ]),
  );
}

/** Ordinal só até o art. 9º; do 10 em diante, número seco (art. 37). */
function rotuloNumeroArtigo(numero: number): string {
  return numero <= 9 ? `${numero}º` : `${numero}`;
}

/**
 * Artigo citado explicitamente numa questão (assunto/enunciado), com
 * inciso/parágrafo quando a própria questão cita — forma do print
 * Constitucional VUNESP: artigo + inciso que decide com ★ na tabela
 * Por prova. Sem citação explícita, null: inciso não é inventado.
 * Formas aceitas: "art. 5º, inciso LXVII", "art. 37, XXI",
 * "inciso XXI do art. 37", "art. 7º, § 2º", "art. 344, parágrafo único".
 */
export function artigoDaQuestao(q: QuestaoParaArtigo): string | null {
  return artigoCitadoDaQuestao(q) ?? artigoIdentificadoDaQuestao(q);
}

function artigoCitadoDaQuestao(q: QuestaoParaArtigo): string | null {
  const certa = alternativaCertaTexto(q);
  const texto = `${q.assunto ?? ""} ${q.enunciado} ${certa}`;
  // Faixa citada no assunto (ex.: Constituição de PE, artigos 101 a 105-B).
  const faixa = texto.match(/artigos\s+(\d+)\s+a\s+(\d+(?:-[A-Z])?)/i);
  if (faixa && /pernambuco/i.test(texto))
    return `arts. ${faixa[1]} a ${faixa[2]} — Constituição do Estado de Pernambuco`;
  const sigla =
    "(LEP|CPP|CPC|CLT|CF|CP|Código Penal|Constituição(?: Federal)?|Lei (?:nº\\s*)?8\\.112(?:/1990)?)?";
  // Inciso antes do artigo: "inciso XXI do art. 37 da Constituição".
  const antes = texto.match(
    new RegExp(
      `\\binciso\\s+([IVXLCDM]{1,7})\\b[^.]{0,30}?\\bart(?:igo)?\\.?\\s*(\\d{1,4})(?:\\s*-\\s*([A-Z]))?\\s*[ºo]?(?:\\s*,\\s*(?:da|do|de)\\s+|\\s+d[ao]\\s+|\\s*,\\s*|\\s+)?${sigla}`,
      "i",
    ),
  );
  if (antes?.[2]) {
    const lei = leiDoArtigo(antes[4], q.materia);
    if (lei) return `art. ${rotuloNumeroArtigo(Number(antes[2]))}${antes[3] ? `-${antes[3].toUpperCase()}` : ""}, inciso ${antes[1]!.toUpperCase()} — ${lei}`;
  }
  const m = texto.match(
    new RegExp(
      `\\bart(?:igo)?\\.?\\s*(\\d{1,4})(?:\\s*-\\s*([A-Z]))?\\s*[ºo]?(?:\\s*,\\s*(?:inciso\\s+([IVXLCDM]{1,7})\\b|§\\s*(\\d{1,2})\\s*[ºo]?|(par[áa]grafo [úu]nico)|([IVXLCDM]{1,7})\\b))?(?:\\s*,\\s*(?:da|do|de)\\s+|\\s+d[ao]\\s+|\\s*,\\s*|\\s+)?${sigla}`,
      "i",
    ),
  );
  if (!m?.[1]) return null;
  // Faixa citada não evidencia artigo individual (seção 19).
  const depois = texto.slice((m.index ?? 0) + m[0].length, (m.index ?? 0) + m[0].length + 12);
  if (/^\s*a\s+\d/.test(depois)) return null;
  const lei = leiDoArtigo(m[7], q.materia);
  if (!lei) return null;
  const inciso = m[3] ?? m[6];
  const detalhe = inciso
    ? `, inciso ${inciso.toUpperCase()}`
    : m[4]
      ? `, § ${Number(m[4])}º`
      : m[5]
        ? ", parágrafo único"
        : "";
  return `art. ${rotuloNumeroArtigo(Number(m[1]))}${m[2] ? `-${m[2].toUpperCase()}` : ""}${detalhe} — ${lei}`;
}

/**
 * Artigo IDENTIFICADO pelo conteúdo conferido da alternativa certa
 * (sem citação explícita na questão). Cada regra é uma frase
 * literal ou distintiva da lei: só entra artigo quando a frase da
 * alternativa certa (ou, nas regras marcadas "tudo", do enunciado)
 * é a do próprio artigo — conferido, nunca chute por tema vago.
 * Ordem: regra específica antes da genérica do mesmo assunto.
 */
type GrupoRegra =
  | "cf" | "trabalho" | "penal" | "cpp" | "lep" | "adm"
  | "civil" | "cpc" | "leg" | "pcd" | "dh" | "prev" | "trib";

function gruposDaMateria(materia: string): Set<GrupoRegra> {
  const m = norm(materia);
  if (m.includes("regimento interno") || m.includes("codigo de etica dos servidores do trt"))
    return new Set();
  if (m.includes("legislacao estadual")) return new Set();
  if (m.includes("execucao penal")) return new Set(["lep", "penal", "cpp"]);
  if (m.includes("processual penal") || m.includes("processo penal"))
    return new Set(["cpp", "penal"]);
  if (m.includes("legislacao especial")) return new Set(["penal", "adm"]);
  if (m.includes("direito penal") || m === "penal") return new Set(["penal"]);
  if (m.includes("trabalho")) return new Set(["trabalho", "cf"]);
  if (m.includes("processual civil") || m.includes("processo civil"))
    return new Set(["cpc", "civil"]);
  if (m.includes("direito civil")) return new Set(["civil"]);
  if (m.includes("constitucional")) return new Set(["cf"]);
  if (m.includes("administrativo") || m.includes("administracao"))
    return new Set(["cf", "adm", "leg"]);
  if (m.includes("deficiencia")) return new Set(["pcd", "cf"]);
  if (m.includes("direitos humanos")) return new Set(["dh", "cf"]);
  if (m.includes("previdenciario") || m.includes("previdencia"))
    return new Set(["prev", "cf"]);
  if (m.includes("tributario")) return new Set(["trib", "cf"]);
  if (m.includes("etica")) return new Set(["cf", "adm"]);
  if (m.includes("legislacao")) return new Set(["leg", "cf", "adm"]);
  return new Set();
}

function alternativaCertaTexto(q: QuestaoParaArtigo): string {
  if (!q.alternativas || !q.gabarito) return "";
  const i = "ABCDE".indexOf(q.gabarito.toUpperCase());
  return i >= 0 ? (q.alternativas[i] ?? "") : "";
}

// [grupo, frase distintiva (texto sem acento), artigo, campo]
type RegraArtigo = [GrupoRegra, RegExp, string, ("certa" | "tudo")?];
const REGRAS_ARTIGO: RegraArtigo[] = [
  // ---------- Constituição Federal ----------
  ["cf", /promocao de magistrados por merecimento|primeira quinta parte da lista de antiguidade/, "art. 93, inciso II — Constituição Federal"],
  ["cf", /acesso a informacao e resguardado o sigilo da fonte/, "art. 5º, inciso XIV — Constituição Federal"],
  ["cf", /protecao dos dados pessoais, inclusive nos meios digitais/, "art. 5º, inciso LXXIX — Constituição Federal"],
  ["cf", /casa e asilo inviolavel/, "art. 5º, inciso XI — Constituição Federal"],
  ["cf", /racismo constitui crime inafiancavel e imprescritivel|pratica do racismo/, "art. 5º, inciso XLII — Constituição Federal"],
  ["cf", /ninguem sera submetido a tortura/, "art. 5º, inciso III — Constituição Federal"],
  ["cf", /habeas data/, "art. 5º, inciso LXXII — Constituição Federal", "tudo"],
  ["cf", /mandado de seguranca coletivo/, "art. 5º, inciso LXX — Constituição Federal", "tudo"],
  ["cf", /acao popular/, "art. 5º, inciso LXXIII — Constituição Federal", "tudo"],
  ["cf", /mandado de injuncao/, "art. 5º, inciso LXXI — Constituição Federal", "tudo"],
  ["cf", /habeas corpus, quando o coator for tribunal superior/, "art. 102, inciso I, alínea i — Constituição Federal"],
  ["cf", /aprovar sumula que|sumula vinculante|reiteradas decisoes sobre materia constitucional/, "art. 103-A — Constituição Federal"],
  ["cf", /vedada a edicao de medida provisoria|medida provisoria sobre a organizacao do poder judiciario/, "art. 62, § 1º — Constituição Federal"],
  ["cf", /trabalho noturno, perigoso ou insalubre/, "art. 7º, inciso XXXIII — Constituição Federal"],
  ["cf", /cargos privativos de brasileiro nato|privativo de brasileiro nato/, "art. 12, § 3º — Constituição Federal"],
  ["cf", /brasileir[oa]s? nat[oa]s?|naturalizad|naturalizar|nacionalidade brasileira|perda da nacionalidade/, "art. 12 — Constituição Federal", "tudo"],
  ["cf", /segundo mandato consecutivo.{0,80}reele|reeleicao.{0,40}segundo mandato/, "art. 14, § 5º — Constituição Federal", "tudo"],
  ["cf", /(obrigatorio|facultativo) para [a-z]|voto (e )?obrigatorio para|alistamento eleitoral e o voto/, "art. 14, § 1º — Constituição Federal"],
  ["cf", /reeleit[oa].{0,60}unico periodo subsequente|renunciar ao mandato.{0,60}seis meses antes do pleito/, "art. 14, § 5º — Constituição Federal"],
  ["cf", /idade minima de (trinta e cinco|trinta|vinte e um|dezoito) anos/, "art. 14, § 3º, inciso VI — Constituição Federal", "tudo"],
  ["cf", /privados de direitos se se recusarem a cumprir prestacao alternativa|conviccao religiosa, filosofica ou politica/, "art. 5º, inciso VIII — Constituição Federal"],
  ["cf", /inadimplemento (seja )?voluntario e inescusavel|prisao civil por divida|depositario infiel/, "art. 5º, inciso LXVII — Constituição Federal", "tudo"],
  ["cf", /nenhum brasileiro sera extraditado|extradicao de brasileiro/, "art. 5º, inciso LI — Constituição Federal"],
  ["cf", /extradicao de estrangeiro por crime politico ou de opiniao/, "art. 5º, inciso LII — Constituição Federal"],
  ["cf", /intimidade, a vida privada, a honra e a imagem|indenizacao pelo dano material ou moral decorrente de sua violacao/, "art. 5º, inciso X — Constituição Federal"],
  ["cf", /iminente perigo publico.{0,80}propriedade particular|usar de propriedade particular, assegurando.{0,40}indenizacao ulterior/, "art. 5º, inciso XXV — Constituição Federal"],
  ["cf", /desapropriacao por necessidade ou utilidade publica.{0,80}justa e previa indenizacao/, "art. 5º, inciso XXIV — Constituição Federal"],
  ["cf", /propriedade atendera a sua funcao social/, "art. 5º, inciso XXIII — Constituição Federal"],
  ["cf", /ninguem podera ser compelido a associar-se|liberdade de associacao/, "art. 5º, inciso XX — Constituição Federal"],
  ["cf", /reunir-se pacificamente, sem armas/, "art. 5º, inciso XVI — Constituição Federal"],
  ["cf", /sigilo da correspondencia|comunicacoes telefonicas.{0,60}ordem judicial/, "art. 5º, inciso XII — Constituição Federal"],
  ["cf", /ninguem sera privado da liberdade ou de seus bens sem o devido processo legal/, "art. 5º, inciso LIV — Constituição Federal"],
  ["cf", /contraditorio e ampla defesa/, "art. 5º, inciso LV — Constituição Federal"],
  ["cf", /ninguem sera considerado culpado ate o transito em julgado/, "art. 5º, inciso LVII — Constituição Federal"],
  ["cf", /nao havera juizo ou tribunal de excecao/, "art. 5º, inciso XXXVII — Constituição Federal"],
  ["cf", /direito adquirido, ao ato juridico perfeito e a coisa julgada/, "art. 5º, inciso XXXVI — Constituição Federal"],
  ["cf", /lei penal nao retroagira, salvo para beneficiar o reu/, "art. 5º, inciso XL — Constituição Federal"],
  ["cf", /nao havera penas de morte|penas de carater perpetuo|trabalhos forcados|banimento|penas crueis/, "art. 5º, inciso XLVII — Constituição Federal"],
  ["cf", /decimo terceiro salario|13º? salario com base na remuneracao integral/, "art. 7º, inciso VIII — Constituição Federal"],
  ["cf", /remuneracao do servico extraordinario superior, no minimo, em (cinquenta por cento|50%)/, "art. 7º, inciso XVI — Constituição Federal"],
  ["cf", /licenca a gestante, sem prejuizo do emprego e do salario, com a duracao de cento e vinte dias|licenca-maternidade de 120 dias/, "art. 7º, inciso XVIII — Constituição Federal"],
  ["cf", /aviso previo proporcional ao tempo de servico/, "art. 7º, inciso XXI — Constituição Federal"],
  ["cf", /fundo de garantia do tempo de servico/, "art. 7º, inciso III — Constituição Federal"],
  ["cf", /seguro-desemprego/, "art. 7º, inciso II — Constituição Federal"],
  ["cf", /salario minimo, fixado em lei, nacionalmente unificado/, "art. 7º, inciso IV — Constituição Federal"],
  ["cf", /irredutibilidade do salario/, "art. 7º, inciso VI — Constituição Federal"],
  ["cf", /duracao do trabalho normal nao superior a oito horas diarias e quarenta e quatro semanais/, "art. 7º, inciso XIII — Constituição Federal"],
  ["cf", /repouso semanal remunerado, preferencialmente aos domingos/, "art. 7º, inciso XV — Constituição Federal"],
  ["cf", /prazo prescricional de cinco anos, ate o limite de dois anos apos a extincao do contrato/, "art. 7º, inciso XXIX — Constituição Federal"],
  ["cf", /representante dos empregados.{0,60}empresas de mais de duzentos empregados|eleicao de um representante.{0,60}mais de duzentos empregados/, "art. 11 — Constituição Federal"],
  ["cf", /direito de greve, competindo aos trabalhadores decidir/, "art. 9º — Constituição Federal"],
  ["cf", /livre a associacao profissional ou sindical|liberdade sindical/, "art. 8º — Constituição Federal"],
  ["cf", /estavel apos tres anos de efetivo exercicio|estabilidade apos (tres|3) anos/, "art. 41 — Constituição Federal"],
  ["cf", /insuscetivel de readaptacao|servidor.{0,40}readaptad/, "art. 37, § 13 — Constituição Federal"],
  ["cf", /invalidada a demissao do servidor estavel.{0,80}reintegrado|ocupante da vaga.{0,60}reconduzido ao cargo de origem/, "art. 41, § 2º — Constituição Federal"],
  ["cf", /compatibilidade de horarios.{0,80}vantagens de (sua|seu) (funcao|cargo)|mandato eletivo.{0,60}servidor/, "art. 38 — Constituição Federal"],
  ["cf", /acumulacao remunerada de cargos publicos|acumular (dois )?cargos publicos/, "art. 37, inciso XVI — Constituição Federal", "tudo"],
  ["cf", /investidura em cargo ou emprego publico depende de aprovacao previa em concurso publico/, "art. 37, inciso II — Constituição Federal"],
  ["cf", /prazo de validade do concurso publico sera de ate dois anos/, "art. 37, inciso III — Constituição Federal"],
  ["cf", /principios de legalidade, impessoalidade, moralidade, publicidade e eficiencia/, "art. 37, caput — Constituição Federal"],
  ["cf", /obras, servicos, compras e alienacoes serao contratados mediante processo de licitacao publica/, "art. 37, inciso XXI — Constituição Federal"],
  ["cf", /pessoas juridicas de direito publico.{0,80}responderao pelos danos que seus agentes|responsabilidade civil (objetiva )?do estado/, "art. 37, § 6º — Constituição Federal", "tudo"],
  ["cf", /atos de improbidade administrativa importarao a suspensao dos direitos politicos|indisponibilidade dos bens e o ressarcimento ao erario/, "art. 37, § 4º — Constituição Federal"],
  ["cf", /contratacao por tempo determinado para atender a necessidade temporaria de excepcional interesse publico/, "art. 37, inciso IX — Constituição Federal"],
  ["cf", /competencia privativa da uniao|compete privativamente a uniao legislar/, "art. 22 — Constituição Federal", "tudo"],
  ["cf", /compete a uniao, aos estados e ao distrito federal legislar concorrentemente|competencia (legislativa )?concorrente/, "art. 24 — Constituição Federal", "tudo"],
  ["cf", /legislar sobre assuntos de interesse local/, "art. 30, inciso I — Constituição Federal"],
  ["cf", /explorar, diretamente ou mediante autorizacao, concessao ou permissao, os servicos de telecomunicacoes/, "art. 21, inciso XI — Constituição Federal"],
  ["cf", /nao sera objeto de deliberacao a proposta de emenda tendente a abolir|emenda tendente a abolir/, "art. 60, § 4º — Constituição Federal"],
  ["cf", /constituicao podera ser emendada mediante proposta|nao podera ser emendada na vigencia de intervencao federal/, "art. 60 — Constituição Federal"],
  ["cf", /iniciativa das leis complementares e ordinarias cabe a qualquer membro/, "art. 61 — Constituição Federal"],
  ["cf", /suspenso de suas funcoes.{0,80}prazo de cento e oitenta dias|julgamento perante o senado federal.{0,60}presidente da republica/, "art. 86 — Constituição Federal"],
  ["cf", /crime de responsabilidade.{0,60}presidente da republica|ato do presidente da republica que atente contra/, "art. 85 — Constituição Federal", "tudo"],
  ["cf", /sao orgaos do poder judiciario/, "art. 92 — Constituição Federal"],
  ["cf", /orgao especial, com o minimo de onze e o maximo de vinte e cinco membros/, "art. 93, inciso XI — Constituição Federal"],
  ["cf", /ingresso na carreira, cujo cargo inicial sera o de juiz substituto|tres anos de atividade juridica.{0,60}magistratura|bacharel em direito, no minimo, tres anos de atividade juridica/, "art. 93, inciso I — Constituição Federal", "tudo"],
  ["cf", /remocao ou (de )?disponibilidade do magistrado.{0,80}dois tercos/, "art. 93, inciso VIII — Constituição Federal"],
  ["cf", /vitaliciedade, apos dois anos de exercicio, nao podendo perder o cargo senao por sentenca judicial/, "art. 95, inciso I — Constituição Federal"],
  ["cf", /compete a justica do trabalho processar e julgar|acoes oriundas da relacao de trabalho|penalidades administrativas impostas aos empregadores pelos orgaos de fiscalizacao/, "art. 114 — Constituição Federal", "tudo"],
  ["cf", /sao orgaos da justica do trabalho|tribunal superior do trabalho, os tribunais regionais do trabalho e (os )?juizes do trabalho/, "art. 111 — Constituição Federal"],
  ["cf", /conselho superior da justica do trabalho.{0,80}supervisao administrativa, orcamentaria, financeira e patrimonial/, "art. 111-A, § 2º, inciso II — Constituição Federal"],
  ["cf", /ministerio publico e instituicao permanente, essencial a funcao jurisdicional/, "art. 127 — Constituição Federal"],
  ["cf", /defensoria publica e instituicao permanente, essencial a funcao jurisdicional|assistencia juridica integral e gratuita/, "art. 134 — Constituição Federal"],
  ["cf", /advogado e indispensavel a administracao da justica/, "art. 133 — Constituição Federal"],
  ["cf", /saude e direito de todos e dever do estado/, "art. 196 — Constituição Federal"],
  ["cf", /educacao, direito de todos e dever do estado e da familia/, "art. 205 — Constituição Federal"],
  ["cf", /meio ambiente ecologicamente equilibrado/, "art. 225 — Constituição Federal"],
  ["cf", /ordem economica, fundada na valorizacao do trabalho humano e na livre iniciativa/, "art. 170 — Constituição Federal"],
  ["cf", /suspensao de direitos politicos.{0,60}condenacao criminal transitada em julgado|direitos politicos.{0,60}condenacao criminal/, "art. 15, inciso III — Constituição Federal"],
  ["cf", /lingua portuguesa e o idioma oficial/, "art. 13 — Constituição Federal"],
  ["cf", /fundamentos da republica federativa|soberania, a cidadania, a dignidade da pessoa humana/, "art. 1º — Constituição Federal"],
  ["cf", /poderes da uniao, independentes e harmonicos entre si/, "art. 2º — Constituição Federal"],
  ["cf", /construir uma sociedade livre, justa e solidaria|erradicar a pobreza e a marginalizacao/, "art. 3º — Constituição Federal"],
  ["cf", /prevalencia dos direitos humanos.{0,60}relacoes internacionais|autodeterminacao dos povos/, "art. 4º — Constituição Federal"],
  ["cf", /seguridade social compreende um conjunto integrado de acoes/, "art. 194 — Constituição Federal"],
  ["cf", /previdencia social sera organizada sob a forma do regime geral/, "art. 201 — Constituição Federal"],
  // ---------- CLT / processo do trabalho ----------
  ["trabalho", /fracionamento das ferias|ferias.{0,60}tres periodos|um dos periodos nao podera ser inferior a (quatorze|14) dias/, "art. 134, § 1º — CLT"],
  ["trabalho", /ferias coletivas/, "art. 139 — CLT", "tudo"],
  ["trabalho", /abono pecuniario.{0,60}ferias|converter um terco do periodo de ferias/, "art. 143 — CLT"],
  ["trabalho", /apos cada periodo de (doze|12) meses de vigencia do contrato.{0,60}ferias|periodo aquisitivo de ferias/, "art. 130 — CLT", "tudo"],
  ["trabalho", /duracao normal do trabalho nao excedera (oito|8) horas diarias|jornada de trabalho.{0,40}(44|quarenta e quatro) horas semanais/, "art. 58 — CLT"],
  ["trabalho", /banco de horas|compensacao de jornada/, "art. 59, § 2º — CLT"],
  ["trabalho", /intervalo (para repouso e alimentacao|intrajornada).{0,80}(uma|1) hora|jornada superior a (seis|6) horas.{0,60}intervalo/, "art. 71 — CLT", "tudo"],
  ["trabalho", /descanso semanal de (vinte e quatro|24) horas/, "art. 67 — CLT"],
  ["trabalho", /trabalho noturno.{0,80}(vinte e duas|22) horas|adicional noturno de (vinte por cento|20%)/, "art. 73 — CLT", "tudo"],
  ["trabalho", /convencao coletiva e o acordo coletivo de trabalho tem prevalencia sobre a lei/, "art. 611-A — CLT"],
  ["trabalho", /teletrabalho|trabalho remoto|home office/, "art. 75-B — CLT"],
  ["trabalho", /contrato de experiencia.{0,60}(noventa|90) dias|experiencia nao podera exceder de (noventa|90) dias/, "art. 445, parágrafo único — CLT"],
  ["trabalho", /considera-se empregado toda pessoa fisica que prestar servicos de natureza nao eventual/, "art. 3º — CLT"],
  ["trabalho", /considera-se empregador a empresa, individual ou coletiva, que, assumindo os riscos/, "art. 2º — CLT"],
  ["trabalho", /grupo economico.{0,60}solidariamente responsaveis|empresas.{0,60}grupo economico/, "art. 2º, § 2º — CLT"],
  ["trabalho", /alteracao na estrutura juridica da empresa nao afetara os direitos adquiridos|sucessao (de empregador|trabalhista)/, "art. 448 — CLT", "tudo"],
  ["trabalho", /equiparacao salarial|salario igual.{0,60}mesma funcao|identica funcao.{0,60}mesmo empregador/, "art. 461 — CLT", "tudo"],
  ["trabalho", /vedado ao empregador efetuar qualquer desconto nos salarios|desconto salarial/, "art. 462 — CLT", "tudo"],
  ["trabalho", /pagamento do salario.{0,60}quinto dia util/, "art. 459, § 1º — CLT"],
  ["trabalho", /gorjetas/, "art. 457, § 3º — CLT", "tudo"],
  ["trabalho", /deposito.{0,40}(oito por cento|8%).{0,60}fundo de garantia|fgts.{0,40}(oito por cento|8%)/, "art. 15 — Lei nº 8.036/1990"],
  ["trabalho", /multa de (quarenta por cento|40%).{0,60}(fgts|fundo de garantia)/, "art. 18, § 1º — Lei nº 8.036/1990"],
  ["trabalho", /aviso previo.{0,60}(trinta|30) dias/, "art. 487 — CLT", "tudo"],
  ["trabalho", /justa causa.{0,80}(ato de improbidade|incontinencia de conduta|desidia|embriaguez|abandono de emprego|insubordinacao)/, "art. 482 — CLT", "tudo"],
  ["trabalho", /rescisao indireta|empregador exigir servicos superiores as suas forcas|nao cumprir o empregador as obrigacoes do contrato/, "art. 483 — CLT", "tudo"],
  ["trabalho", /estabilidade.{0,60}gestante|confirmacao da gravidez.{0,80}cinco meses apos o parto/, "art. 10, inciso II, alínea b, do ADCT — Constituição Federal", "tudo"],
  ["trabalho", /\bcipa\b|comissao interna de prevencao de acidentes/, "art. 163 — CLT"],
  ["trabalho", /adicional de insalubridade.{0,60}(quarenta|vinte|dez) por cento/, "art. 192 — CLT"],
  ["trabalho", /adicional de periculosidade|atividades ou operacoes perigosas/, "art. 193 — CLT", "tudo"],
  ["trabalho", /convencao coletiva e o acordo coletivo de trabalho tem prevalencia sobre a lei|prevalencia do negociado/, "art. 611-A — CLT", "tudo"],
  ["trabalho", /prazo de vigencia de convencao coletiva ou acordo coletivo.{0,60}dois anos|ultratividade/, "art. 614, § 3º — CLT"],
  ["trabalho", /contribuicao sindical.{0,60}autorizacao previa e expressa/, "art. 579 — CLT"],
  ["trabalho", /prescricao.{0,60}creditos resultantes das relacoes de trabalho/, "art. 11 — CLT", "tudo"],
  ["trabalho", /jus postulandi|empregados e os empregadores poderao reclamar pessoalmente/, "art. 791 — CLT", "tudo"],
  ["trabalho", /nao comparecimento do reclamante.{0,60}arquivamento|reclamada.{0,40}revelia|audiencia.{0,60}nao comparecer/, "art. 844 — CLT", "tudo"],
  ["trabalho", /recurso ordinario.{0,60}(oito|8) dias/, "art. 895 — CLT", "tudo"],
  ["trabalho", /recurso de revista/, "art. 896 — CLT", "tudo"],
  ["trabalho", /agravo de instrumento.{0,80}destrancar/, "art. 897, alínea b — CLT", "tudo"],
  ["trabalho", /embargos de declaracao.{0,60}(cinco|5) dias/, "art. 897-A — CLT", "tudo"],
  ["trabalho", /desconsideracao da personalidade juridica.{0,60}processo do trabalho|incidente de desconsideracao/, "art. 855-A — CLT", "tudo"],
  ["trabalho", /custas.{0,60}(dois por cento|2%).{0,60}valor da causa/, "art. 789 — CLT"],
  ["trabalho", /competencia das varas do trabalho.{0,80}localidade onde o empregado.*prestou servicos|foro.{0,40}local da prestacao de servicos/, "art. 651 — CLT", "tudo"],
  ["trabalho", /onus da prova.{0,60}fato constitutivo|distribuicao dinamica do onus da prova/, "art. 818 — CLT", "tudo"],
  ["trabalho", /aprendiz.{0,60}(quatorze|14).{0,30}(vinte e quatro|24) anos|contrato de aprendizagem/, "art. 428 — CLT", "tudo"],
  ["trabalho", /proibido qualquer trabalho a menores de (dezesseis|16) anos/, "art. 403 — CLT"],
  ["trabalho", /dano extrapatrimonial|dano moral.{0,60}relacao de trabalho/, "art. 223-G — CLT", "tudo"],
  ["trabalho", /acidente do trabalho.{0,80}estabilidade.{0,40}(doze|12) meses|manutencao do contrato de trabalho.{0,60}acidente/, "art. 118 — Lei nº 8.213/1991", "tudo"],
  // ---------- Direito Penal / legislação especial ----------
  ["penal", /transacao penal/, "art. 76 — Lei nº 9.099/1995", "tudo"],
  ["penal", /suspensao condicional do processo/, "art. 89 — Lei nº 9.099/1995", "tudo"],
  ["penal", /infracoes penais de menor potencial ofensivo|menor potencial ofensivo/, "art. 61 — Lei nº 9.099/1995", "tudo"],
  ["penal", /\bhomicidio\b|matar alguem/, "art. 121 — Código Penal", "tudo"],
  ["penal", /induzimento, instigacao ou auxilio ao suicidio|automutilacao/, "art. 122 — Código Penal", "tudo"],
  ["penal", /\binfanticidio\b/, "art. 123 — Código Penal", "tudo"],
  ["penal", /\baborto\b/, "art. 124 — Código Penal", "tudo"],
  ["penal", /lesao corporal/, "art. 129 — Código Penal", "tudo"],
  ["penal", /omissao de socorro/, "art. 135 — Código Penal", "tudo"],
  ["penal", /\bcalunia\b|imputar falsamente a outrem fato definido como crime/, "art. 138 — Código Penal", "tudo"],
  ["penal", /\bdifamacao\b|imputar a alguem fato ofensivo a sua reputacao/, "art. 139 — Código Penal", "tudo"],
  ["penal", /\binjuria\b|ofender a dignidade ou o decoro de alguem/, "art. 140 — Código Penal", "tudo"],
  ["penal", /constrangimento ilegal/, "art. 146 — Código Penal", "tudo"],
  ["penal", /\bameaca\b|ameacar alguem.{0,60}mal injusto e grave/, "art. 147 — Código Penal", "tudo"],
  ["penal", /sequestro e carcere privado|privar alguem de sua liberdade, mediante sequestro/, "art. 148 — Código Penal", "tudo"],
  ["penal", /trafico de pessoas/, "art. 149-A — Código Penal", "tudo"],
  ["penal", /\bfurto\b|subtrair, para si ou para outrem, coisa alheia movel/, "art. 155 — Código Penal", "tudo"],
  ["penal", /\broubo\b|subtrair coisa movel alheia, para si ou para outrem, mediante grave ameaca/, "art. 157 — Código Penal", "tudo"],
  ["penal", /\bextorsao\b|constranger alguem, mediante violencia ou grave ameaca.{0,60}vantagem economica/, "art. 158 — Código Penal", "tudo"],
  ["penal", /apropriacao indebita/, "art. 168 — Código Penal", "tudo"],
  ["penal", /\bestelionato\b|obter, para si ou para outrem, vantagem ilicita, em prejuizo alheio/, "art. 171 — Código Penal", "tudo"],
  ["penal", /\breceptacao\b|adquirir, receber, transportar, conduzir ou ocultar coisa que sabe ser produto de crime/, "art. 180 — Código Penal", "tudo"],
  ["penal", /\bestupro\b|constranger alguem, mediante violencia ou grave ameaca, a ter conjuncao carnal/, "art. 213 — Código Penal", "tudo"],
  ["penal", /importunacao sexual/, "art. 215-A — Código Penal", "tudo"],
  ["penal", /assedio sexual/, "art. 216-A — Código Penal", "tudo"],
  ["penal", /associacao criminosa|associarem-se (tres|3) ou mais pessoas, para o fim especifico de cometer crimes/, "art. 288 — Código Penal", "tudo"],
  ["penal", /organizacao criminosa/, "art. 2º — Lei nº 12.850/2013", "tudo"],
  ["penal", /\bpeculato\b|apropriar-se o funcionario publico de dinheiro, valor ou qualquer outro bem movel/, "art. 312 — Código Penal", "tudo"],
  ["penal", /\bconcussao\b|exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da funcao.{0,60}vantagem indevida/, "art. 316 — Código Penal", "tudo"],
  ["penal", /corrupcao passiva|solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da funcao.{0,60}vantagem indevida/, "art. 317 — Código Penal", "tudo"],
  ["penal", /\bprevaricacao\b|retardar ou deixar de praticar, indevidamente, ato de oficio/, "art. 319 — Código Penal", "tudo"],
  ["penal", /advocacia administrativa/, "art. 321 — Código Penal", "tudo"],
  ["penal", /corrupcao ativa|oferecer ou prometer vantagem indevida a funcionario publico/, "art. 333 — Código Penal", "tudo"],
  ["penal", /\bcontrabando\b/, "art. 334-A — Código Penal", "tudo"],
  ["penal", /\bdescaminho\b/, "art. 334 — Código Penal", "tudo"],
  ["penal", /\bdesacato\b/, "art. 331 — Código Penal", "tudo"],
  ["penal", /\bdesobediencia\b|desobedecer a ordem legal de funcionario publico/, "art. 330 — Código Penal", "tudo"],
  ["penal", /\bresistencia\b|opor-se a execucao de ato legal, mediante violencia ou ameaca/, "art. 329 — Código Penal", "tudo"],
  ["penal", /falso testemunho|fazer afirmacao falsa, ou negar ou calar a verdade como testemunha/, "art. 342 — Código Penal", "tudo"],
  ["penal", /coacao no curso do processo/, "art. 344 — Código Penal", "tudo"],
  ["penal", /falsificacao de documento publico/, "art. 297 — Código Penal", "tudo"],
  ["penal", /falsidade ideologica/, "art. 299 — Código Penal", "tudo"],
  ["penal", /uso de documento falso/, "art. 304 — Código Penal", "tudo"],
  ["penal", /moeda falsa|falsificar, fabricando-a ou alterando-a, moeda metalica ou papel-moeda/, "art. 289 — Código Penal", "tudo"],
  ["penal", /trafico (ilicito )?de drogas|importar, exportar, remeter, preparar, produzir, fabricar, adquirir, vender.{0,60}drogas/, "art. 33 — Lei nº 11.343/2006", "tudo"],
  ["penal", /porte ilegal de arma de fogo de uso permitido|portar, deter, adquirir, fornecer, receber, ter em deposito.{0,60}arma de fogo/, "art. 14 — Lei nº 10.826/2003", "tudo"],
  ["penal", /medidas protetivas de urgencia/, "art. 22 — Lei nº 11.340/2006", "tudo"],
  ["penal", /crimes hediondos|crime hediondo/, "art. 1º — Lei nº 8.072/1990", "tudo"],
  ["penal", /crime de tortura|constranger alguem com emprego de violencia ou grave ameaca, causando-lhe sofrimento fisico ou mental/, "art. 1º — Lei nº 9.455/1997", "tudo"],
  ["penal", /abuso de autoridade/, "art. 1º — Lei nº 13.869/2019", "tudo"],
  ["penal", /nao ha crime sem lei anterior que o defina|principio da (legalidade|anterioridade) penal/, "art. 1º — Código Penal", "tudo"],
  ["penal", /lei penal no tempo|irretroatividade da lei penal|lei posterior, que de qualquer modo favorecer o agente, aplica-se aos fatos anteriores|retroatividade da lei penal mais benefica|abolitio criminis/, "art. 2º — Código Penal", "tudo"],
  ["penal", /crime consumado|crime tentado|tentativa.{0,60}pena.{0,40}reduzida de um a dois tercos/, "art. 14 — Código Penal", "tudo"],
  ["penal", /desistencia voluntaria|arrependimento eficaz/, "art. 15 — Código Penal", "tudo"],
  ["penal", /arrependimento posterior/, "art. 16 — Código Penal", "tudo"],
  ["penal", /crime impossivel|ineficacia absoluta do meio ou por absoluta impropriedade do objeto/, "art. 17 — Código Penal", "tudo"],
  ["penal", /erro sobre elemento constitutivo do tipo legal de crime|erro de tipo/, "art. 20 — Código Penal", "tudo"],
  ["penal", /erro sobre a ilicitude do fato|erro de proibicao/, "art. 21 — Código Penal", "tudo"],
  ["penal", /coacao moral irresistivel|obediencia hierarquica/, "art. 22 — Código Penal", "tudo"],
  ["penal", /legitima defesa|usando moderadamente dos meios necessarios, repele injusta agressao/, "art. 25 — Código Penal", "tudo"],
  ["penal", /estado de necessidade|pratica o fato para salvar de perigo atual/, "art. 24 — Código Penal", "tudo"],
  ["penal", /estrito cumprimento de dever legal|exercicio regular de direito/, "art. 23 — Código Penal", "tudo"],
  ["penal", /inimputavel o agente que, por doenca mental ou desenvolvimento mental incompleto ou retardado/, "art. 26 — Código Penal", "tudo"],
  ["penal", /menores de (dezoito|18) anos sao penalmente inimputaveis|menoridade penal/, "art. 27 — Código Penal", "tudo"],
  ["penal", /concurso de pessoas|quem, de qualquer modo, concorre para o crime incide nas penas/, "art. 29 — Código Penal", "tudo"],
  ["penal", /livramento condicional/, "art. 83 — Código Penal", "tudo"],
  ["penal", /suspensao condicional da pena|sursis/, "art. 77 — Código Penal", "tudo"],
  ["penal", /substituicao da pena privativa de liberdade por restritiva de direitos|penas restritivas de direitos sao autonomas/, "art. 44 — Código Penal", "tudo"],
  ["penal", /circunstancias (que )?sempre agravam a pena|reincidencia/, "art. 61 — Código Penal", "tudo"],
  ["penal", /circunstancias que sempre atenuam a pena|confissao espontanea/, "art. 65 — Código Penal", "tudo"],
  ["penal", /concurso material|concurso formal|crime continuado/, "art. 69 — Código Penal", "tudo"],
  ["penal", /prescricao da pretensao punitiva|prescricao.{0,40}antes de transitar em julgado a sentenca/, "art. 109 — Código Penal", "tudo"],
  ["penal", /extingue-se a punibilidade|extincao da punibilidade/, "art. 107 — Código Penal", "tudo"],
  ["penal", /acao penal publica (incondicionada|condicionada)|acao penal privada/, "art. 100 — Código Penal", "tudo"],
  ["penal", /representacao.{0,60}prazo de (seis|6) meses|decadencia do direito de queixa ou de representacao/, "art. 103 — Código Penal", "tudo"],
  ["penal", /medida de seguranca.{0,60}(internacao|tratamento ambulatorial)/, "art. 96 — Código Penal", "tudo"],
  // ---------- Processo Penal ----------
  ["cpp", /inquerito policial/, "art. 4º — Código de Processo Penal", "tudo"],
  ["cpp", /prazo.{0,40}inquerito.{0,60}(dez|10) dias.{0,40}preso|inquerito.{0,60}(trinta|30) dias.{0,40}solto/, "art. 10 — Código de Processo Penal", "tudo"],
  ["cpp", /arquivamento do inquerito/, "art. 28 — Código de Processo Penal", "tudo"],
  ["cpp", /prisao em flagrante|considera-se em flagrante delito/, "art. 302 — Código de Processo Penal", "tudo"],
  ["cpp", /audiencia de custodia|apresentado ao juiz.{0,60}(vinte e quatro|24) horas/, "art. 310 — Código de Processo Penal", "tudo"],
  ["cpp", /prisao preventiva|garantia da ordem publica.{0,80}conveniencia da instrucao criminal/, "art. 312 — Código de Processo Penal", "tudo"],
  ["cpp", /prisao temporaria/, "art. 1º — Lei nº 7.960/1989", "tudo"],
  ["cpp", /medidas cautelares diversas da prisao|monitoracao eletronica|recolhimento domiciliar no periodo noturno/, "art. 319 — Código de Processo Penal", "tudo"],
  ["cpp", /\bfianca\b/, "art. 321 — Código de Processo Penal", "tudo"],
  ["cpp", /habeas corpus/, "art. 647 — Código de Processo Penal", "tudo"],
  ["cpp", /revisao criminal/, "art. 621 — Código de Processo Penal", "tudo"],
  ["cpp", /provas ilicitas|prova obtida por meios ilicitos/, "art. 157 — Código de Processo Penal", "tudo"],
  ["cpp", /direito de permanecer calado|direito ao silencio/, "art. 186 — Código de Processo Penal", "tudo"],
  ["cpp", /busca e apreensao/, "art. 240 — Código de Processo Penal", "tudo"],
  ["cpp", /interceptacao telefonica|interceptacao de comunicacoes telefonicas/, "art. 1º — Lei nº 9.296/1996", "tudo"],
  ["cpp", /denuncia.{0,60}prazo de (cinco|5) dias.{0,40}preso|oferecer denuncia.{0,60}(quinze|15) dias/, "art. 46 — Código de Processo Penal", "tudo"],
  ["cpp", /competencia.{0,60}lugar em que se consumar a infracao|foro do lugar da infracao/, "art. 70 — Código de Processo Penal", "tudo"],
  ["cpp", /\bconexao\b|\bcontinencia\b/, "art. 76 — Código de Processo Penal", "tudo"],
  ["cpp", /desaforamento/, "art. 427 — Código de Processo Penal", "tudo"],
  ["cpp", /\bpronuncia\b|pronunciar o acusado/, "art. 413 — Código de Processo Penal", "tudo"],
  ["cpp", /\bimpronuncia\b/, "art. 414 — Código de Processo Penal", "tudo"],
  ["cpp", /absolvicao sumaria.{0,60}(juri|tribunal do juri)/, "art. 415 — Código de Processo Penal", "tudo"],
  ["cpp", /recurso em sentido estrito/, "art. 581 — Código de Processo Penal", "tudo"],
  ["cpp", /suspensao condicional do processo/, "art. 89 — Lei nº 9.099/1995", "tudo"],
  ["cpp", /transacao penal/, "art. 76 — Lei nº 9.099/1995", "tudo"],
  ["cpp", /composicao dos danos civis/, "art. 74 — Lei nº 9.099/1995", "tudo"],
  ["cpp", /infracoes penais de menor potencial ofensivo|menor potencial ofensivo/, "art. 61 — Lei nº 9.099/1995", "tudo"],
  // ---------- Execução Penal ----------
  ["lep", /progressao de regime/, "art. 112 — Lei de Execução Penal", "tudo"],
  ["lep", /\bremicao\b|remir.{0,40}pena pelo trabalho|remicao pela leitura/, "art. 126 — Lei de Execução Penal", "tudo"],
  ["lep", /falta grave/, "art. 50 — Lei de Execução Penal", "tudo"],
  ["lep", /regime disciplinar diferenciado|\brdd\b/, "art. 52 — Lei de Execução Penal", "tudo"],
  ["lep", /saida temporaria/, "art. 122 — Lei de Execução Penal", "tudo"],
  ["lep", /trabalho externo/, "art. 36 — Lei de Execução Penal", "tudo"],
  ["lep", /assistencia (material|a saude|juridica|educacional|social|religiosa).{0,60}preso|assistencia ao preso e ao internado/, "art. 11 — Lei de Execução Penal", "tudo"],
  ["lep", /direitos do preso|alimentacao suficiente e vestuario/, "art. 41 — Lei de Execução Penal", "tudo"],
  ["lep", /deveres do condenado|comportamento disciplinado e cumprimento fiel da sentenca/, "art. 39 — Lei de Execução Penal", "tudo"],
  ["lep", /conselho nacional de politica criminal e penitenciaria/, "art. 63 — Lei de Execução Penal", "tudo"],
  ["lep", /conselho penitenciario/, "art. 69 — Lei de Execução Penal", "tudo"],
  ["lep", /departamento penitenciario nacional/, "art. 71 — Lei de Execução Penal", "tudo"],
  ["lep", /estabelecimento penal federal|penitenciaria federal/, "art. 3º — Lei nº 11.671/2008", "tudo"],
  ["lep", /exame criminologico/, "art. 8º — Lei de Execução Penal", "tudo"],
  ["lep", /regressao de regime|transferido para qualquer dos regimes mais rigorosos/, "art. 118 — Lei de Execução Penal", "tudo"],
  ["lep", /permissao de saida|saida mediante escolta/, "art. 120 — Lei de Execução Penal", "tudo"],
  ["lep", /prisao domiciliar.{0,60}(maior de setenta|doenca grave|condenada com filho menor)/, "art. 117 — Lei de Execução Penal", "tudo"],
  ["lep", /monitoracao eletronica.{0,60}(saida temporaria|prisao domiciliar|regime aberto)/, "art. 146-B — Lei de Execução Penal", "tudo"],
  ["lep", /unificacao das penas|somadas as penas.{0,60}execucao/, "art. 111 — Lei de Execução Penal", "tudo"],
  // ---------- Administrativo / servidor / licitações / improbidade ----------
  ["adm", /provimento de cargos publicos far-se-a mediante ato|formas de provimento|nomeacao, promocao, readaptacao, reversao/, "art. 8º — Lei nº 8.112/1990", "tudo"],
  ["adm", /posse.{0,60}prazo de (trinta|30) dias|tomar posse.{0,60}(trinta|30) dias/, "art. 13 — Lei nº 8.112/1990", "tudo"],
  ["adm", /exercicio.{0,60}prazo de (quinze|15) dias|entrar em exercicio.{0,60}(quinze|15) dias/, "art. 15 — Lei nº 8.112/1990", "tudo"],
  ["adm", /estagio probatorio.{0,60}(trinta e seis|36) meses|estagio probatorio/, "art. 20 — Lei nº 8.112/1990", "tudo"],
  ["adm", /vacancia do cargo publico|exoneracao, demissao, promocao, readaptacao, aposentadoria/, "art. 33 — Lei nº 8.112/1990", "tudo"],
  ["adm", /\bredistribuicao\b/, "art. 37 — Lei nº 8.112/1990", "tudo"],
  ["adm", /\bremocao\b.{0,60}servidor|remocao a pedido|remocao de oficio/, "art. 36 — Lei nº 8.112/1990", "tudo"],
  ["adm", /licenca para capacitacao/, "art. 87 — Lei nº 8.112/1990", "tudo"],
  ["adm", /ferias.{0,60}servidor.{0,60}(trinta|30) dias|servidor fara jus a (trinta|30) dias de ferias/, "art. 77 — Lei nº 8.112/1990", "tudo"],
  ["adm", /penalidades disciplinares|advertencia, suspensao, demissao, cassacao de aposentadoria/, "art. 127 — Lei nº 8.112/1990", "tudo"],
  ["adm", /suspensao.{0,60}nao excedera (noventa|90) dias/, "art. 130 — Lei nº 8.112/1990", "tudo"],
  ["adm", /demissao.{0,80}(abandono de cargo|inassiduidade habitual|improbidade administrativa|corrupcao)/, "art. 132 — Lei nº 8.112/1990", "tudo"],
  ["adm", /processo administrativo disciplinar.{0,80}prazo de (sessenta|60) dias|conclusao do processo administrativo disciplinar/, "art. 152 — Lei nº 8.112/1990", "tudo"],
  ["adm", /\bsindicancia\b.{0,60}prazo de (trinta|30) dias/, "art. 145 — Lei nº 8.112/1990", "tudo"],
  ["adm", /revisao do processo administrativo disciplinar|revisao da penalidade/, "art. 174 — Lei nº 8.112/1990", "tudo"],
  ["adm", /responsabilidade civil, penal e administrativa do servidor/, "art. 121 — Lei nº 8.112/1990", "tudo"],
  ["adm", /ajuda de custo, diarias, transporte e auxilio-moradia|indenizacoes ao servidor/, "art. 51 — Lei nº 8.112/1990", "tudo"],
  ["adm", /pensao por morte.{0,60}servidor|pensao vitalicia e temporaria/, "art. 215 — Lei nº 8.112/1990", "tudo"],
  ["adm", /modalidades de licitacao|pregao, concorrencia, concurso, leilao e dialogo competitivo/, "art. 28 — Lei nº 14.133/2021", "tudo"],
  ["adm", /dispensa de licitacao|licitacao dispensavel/, "art. 75 — Lei nº 14.133/2021", "tudo"],
  ["adm", /inexigibilidade de licitacao|inviabilidade de competicao/, "art. 74 — Lei nº 14.133/2021", "tudo"],
  ["adm", /criterios de julgamento.{0,80}(menor preco|maior desconto|melhor tecnica)/, "art. 33 — Lei nº 14.133/2021", "tudo"],
  ["adm", /agente de contratacao/, "art. 8º — Lei nº 14.133/2021", "tudo"],
  ["adm", /vigencia.{0,60}contrato.{0,60}(cinco|5) anos/, "art. 106 — Lei nº 14.133/2021", "tudo"],
  ["adm", /impedimento de licitar e contratar|sancoes administrativas.{0,60}licitacao/, "art. 156 — Lei nº 14.133/2021", "tudo"],
  ["adm", /enriquecimento ilicito.{0,60}improbidade|auferir qualquer tipo de vantagem patrimonial indevida/, "art. 9º — Lei nº 8.429/1992", "tudo"],
  ["adm", /prejuizo ao erario.{0,60}improbidade|lesao ao erario/, "art. 10 — Lei nº 8.429/1992", "tudo"],
  ["adm", /violacao dos principios da administracao publica.{0,60}improbidade|atentam contra os principios da administracao publica/, "art. 11 — Lei nº 8.429/1992", "tudo"],
  ["adm", /acordo de nao persecucao civil/, "art. 17-B — Lei nº 8.429/1992", "tudo"],
  ["adm", /prescricao.{0,60}improbidade.{0,60}(oito|8) anos/, "art. 23 — Lei nº 8.429/1992", "tudo"],
  ["adm", /principios da legalidade, finalidade, motivacao, razoabilidade, proporcionalidade, moralidade, ampla defesa/, "art. 2º — Lei nº 9.784/1999", "tudo"],
  ["adm", /delegacao de competencia/, "art. 11 — Lei nº 9.784/1999", "tudo"],
  ["adm", /\bavocacao\b/, "art. 15 — Lei nº 9.784/1999", "tudo"],
  ["adm", /recurso administrativo.{0,60}prazo de (dez|10) dias/, "art. 59 — Lei nº 9.784/1999", "tudo"],
  ["adm", /convalidacao.{0,60}atos que apresentem defeitos sanaveis|convalidar seus proprios atos/, "art. 55 — Lei nº 9.784/1999", "tudo"],
  ["adm", /anulacao.{0,60}atos eivados de vicio de legalidade|revogacao.{0,60}conveniencia ou oportunidade/, "art. 53 — Lei nº 9.784/1999", "tudo"],
  ["adm", /concessao de servico publico|permissao de servico publico/, "art. 2º — Lei nº 8.987/1995", "tudo"],
  ["adm", /parceria publico-privada|\bppp\b/, "art. 2º — Lei nº 11.079/2004", "tudo"],
  ["adm", /bens publicos de uso comum do povo|bens de uso especial|bens dominicais/, "art. 99 — Código Civil", "tudo"],
  ["adm", /bens publicos sao inalienaveis/, "art. 100 — Código Civil", "tudo"],
  ["adm", /responsabilidade (da pessoa juridica|do agente publico).{0,60}atos lesivos contra a administracao publica|lei anticorrupcao/, "art. 1º — Lei nº 12.846/2013", "tudo"],
  // ---------- Civil ----------
  ["civil", /personalidade civil da pessoa comeca do nascimento com vida/, "art. 2º — Código Civil"],
  ["civil", /absolutamente incapazes.{0,60}menores de (dezesseis|16) anos/, "art. 3º — Código Civil", "tudo"],
  ["civil", /relativamente incapazes|ebrios habituais|prodigos/, "art. 4º — Código Civil", "tudo"],
  ["civil", /\bemancipacao\b/, "art. 5º, parágrafo único — Código Civil", "tudo"],
  ["civil", /direitos da personalidade sao intransmissiveis e irrenunciaveis/, "art. 11 — Código Civil"],
  ["civil", /pessoas juridicas de direito privado sao as associacoes, as sociedades e as fundacoes/, "art. 44 — Código Civil"],
  ["civil", /desconsideracao da personalidade juridica|desvio de finalidade|confusao patrimonial/, "art. 50 — Código Civil", "tudo"],
  ["civil", /validade do negocio juridico requer|agente capaz, objeto licito, possivel, determinado ou determinavel/, "art. 104 — Código Civil"],
  ["civil", /condicao suspensiva|condicao resolutiva/, "art. 121 — Código Civil", "tudo"],
  ["civil", /defeitos do negocio juridico|erro, dolo, coacao, estado de perigo, lesao/, "art. 138 — Código Civil", "tudo"],
  ["civil", /\bsimulacao\b.{0,60}negocio juridico|negocio juridico simulado e nulo/, "art. 167 — Código Civil", "tudo"],
  ["civil", /prescricao.{0,60}reparacao civil.{0,40}(tres|3) anos|pretensao de reparacao civil prescreve em (tres|3) anos/, "art. 206, § 3º, inciso V — Código Civil", "tudo"],
  ["civil", /prescricao.{0,60}prazo geral de (dez|10) anos|prescreve em (dez|10) anos, quando a lei nao lhe haja fixado prazo menor/, "art. 205 — Código Civil", "tudo"],
  ["civil", /nao corre a prescricao contra os incapazes/, "art. 198 — Código Civil", "tudo"],
  ["civil", /considera-se possuidor todo aquele que tem de fato o exercicio.*poderes inerentes a propriedade/, "art. 1.196 — Código Civil"],
  ["civil", /posse justa|posse injusta|violenta, clandestina ou precaria/, "art. 1.200 — Código Civil", "tudo"],
  ["civil", /usucapiao extraordinaria|possuir.{0,60}(quinze|15) anos, sem interrupcao nem oposicao/, "art. 1.238 — Código Civil", "tudo"],
  ["civil", /usucapiao ordinaria|possuir.{0,60}(dez|10) anos.{0,60}justo titulo e boa-fe/, "art. 1.242 — Código Civil", "tudo"],
  ["civil", /usucapiao especial urbana|area urbana de ate (duzentos e cinquenta|250) metros quadrados.{0,60}(cinco|5) anos/, "art. 1.240 — Código Civil", "tudo"],
  ["civil", /proprietario tem a faculdade de usar, gozar e dispor da coisa/, "art. 1.228 — Código Civil"],
  ["civil", /direito (real )?de laje/, "art. 1.510-A — Código Civil", "tudo"],
  ["civil", /condominio edilicio/, "art. 1.331 — Código Civil", "tudo"],
  ["civil", /\busufruto\b/, "art. 1.390 — Código Civil", "tudo"],
  ["civil", /\bhipoteca\b/, "art. 1.473 — Código Civil", "tudo"],
  ["civil", /obrigacao solidaria|solidariedade.*credores|solidariedade.*devedores/, "art. 264 — Código Civil", "tudo"],
  ["civil", /pagamento em consignacao|consignacao em pagamento/, "art. 334 — Código Civil", "tudo"],
  ["civil", /\bcompensacao\b.{0,60}duas pessoas forem ao mesmo tempo credor e devedor/, "art. 368 — Código Civil", "tudo"],
  ["civil", /\bnovacao\b/, "art. 360 — Código Civil", "tudo"],
  ["civil", /liberdade de contratar sera exercida nos limites da funcao social do contrato/, "art. 421 — Código Civil"],
  ["civil", /boa-fe objetiva|probidade e boa-fe/, "art. 422 — Código Civil", "tudo"],
  ["civil", /contrato de adesao/, "art. 423 — Código Civil", "tudo"],
  ["civil", /\beviccao\b/, "art. 447 — Código Civil", "tudo"],
  ["civil", /vicios redibitorios|vicio redibitorio/, "art. 441 — Código Civil", "tudo"],
  ["civil", /aquele que, por acao ou omissao voluntaria, negligencia ou imprudencia, violar direito e causar dano/, "art. 186 — Código Civil"],
  ["civil", /abuso de direito|excede manifestamente os limites impostos pelo seu fim economico ou social/, "art. 187 — Código Civil", "tudo"],
  ["civil", /obrigacao de reparar o dano|responsabilidade civil objetiva|atividade normalmente desenvolvida pelo autor do dano implicar.*risco/, "art. 927 — Código Civil", "tudo"],
  ["civil", /impedimentos (para|ao) casamento|nao podem casar/, "art. 1.521 — Código Civil", "tudo"],
  ["civil", /uniao estavel.{0,80}convivencia publica, continua e duradoura/, "art. 1.723 — Código Civil", "tudo"],
  ["civil", /alimentos.{0,80}compativeis com a sua condicao social|parentes, os conjuges ou companheiros podem pedir uns aos outros os alimentos/, "art. 1.694 — Código Civil", "tudo"],
  ["civil", /heranca jacente|heranca vacante/, "art. 1.819 — Código Civil", "tudo"],
  ["civil", /legitima.{0,60}metade dos bens da heranca|herdeiros necessarios/, "art. 1.846 — Código Civil", "tudo"],
  // ---------- Processo Civil ----------
  ["cpc", /competencia.{0,60}domicilio do reu|foro do domicilio do reu/, "art. 46 — Código de Processo Civil", "tudo"],
  ["cpc", /foro de eleicao|clausula de eleicao de foro/, "art. 63 — Código de Processo Civil", "tudo"],
  ["cpc", /reunem-se para julgamento conjunto os processos que possam gerar risco de proferimento de decisoes conflitantes|conexao.{0,60}pedido ou a causa de pedir/, "art. 55 — Código de Processo Civil", "tudo"],
  ["cpc", /litisconsorcio (necessario|facultativo|unitario)/, "art. 113 — Código de Processo Civil", "tudo"],
  ["cpc", /amicus curiae/, "art. 138 — Código de Processo Civil", "tudo"],
  ["cpc", /denunciacao da lide/, "art. 125 — Código de Processo Civil", "tudo"],
  ["cpc", /chamamento ao processo/, "art. 130 — Código de Processo Civil", "tudo"],
  ["cpc", /tutela provisoria|tutela de urgencia|tutela da evidencia/, "art. 294 — Código de Processo Civil", "tudo"],
  ["cpc", /peticao inicial indicara|requisitos da peticao inicial/, "art. 319 — Código de Processo Civil", "tudo"],
  ["cpc", /contestacao.{0,60}prazo de (quinze|15) dias/, "art. 335 — Código de Processo Civil", "tudo"],
  ["cpc", /\breconvencao\b/, "art. 343 — Código de Processo Civil", "tudo"],
  ["cpc", /\brevelia\b|reu revel/, "art. 344 — Código de Processo Civil", "tudo"],
  ["cpc", /onus da prova incumbe|distribuicao dinamica do onus da prova/, "art. 373 — Código de Processo Civil", "tudo"],
  ["cpc", /elementos essenciais da sentenca|relatorio, os fundamentos e o dispositivo/, "art. 489 — Código de Processo Civil", "tudo"],
  ["cpc", /coisa julgada material|autoridade que torna imutavel e indiscutivel a decisao/, "art. 502 — Código de Processo Civil", "tudo"],
  ["cpc", /cumprimento de sentenca.{0,80}multa de (dez por cento|10%)|nao ocorrendo pagamento voluntario no prazo de (quinze|15) dias/, "art. 523 — Código de Processo Civil", "tudo"],
  ["cpc", /titulos executivos extrajudiciais|cheque, a nota promissoria/, "art. 784 — Código de Processo Civil", "tudo"],
  ["cpc", /bens impenhoraveis|impenhoravel/, "art. 833 — Código de Processo Civil", "tudo"],
  ["cpc", /embargos a execucao.{0,60}prazo de (quinze|15) dias/, "art. 915 — Código de Processo Civil", "tudo"],
  ["cpc", /agravo de instrumento/, "art. 1.015 — Código de Processo Civil", "tudo"],
  ["cpc", /embargos de declaracao.{0,60}prazo de (cinco|5) dias/, "art. 1.023 — Código de Processo Civil", "tudo"],
  ["cpc", /juizado especial civel.{0,80}(quarenta|40) salarios minimos|causas civeis de menor complexidade/, "art. 3º — Lei nº 9.099/1995", "tudo"],
  ["cpc", /mandado de seguranca.{0,80}direito liquido e certo/, "art. 1º — Lei nº 12.016/2009", "tudo"],
  ["cpc", /acao civil publica/, "art. 1º — Lei nº 7.347/1985", "tudo"],
  // ---------- Legislação (FCC: Lei 8.112 + CF) ----------
  ["leg", /estagio probatorio/, "art. 20 — Lei nº 8.112/1990", "tudo"],
  ["leg", /penalidades disciplinares|advertencia, suspensao, demissao/, "art. 127 — Lei nº 8.112/1990", "tudo"],
  ["leg", /processo administrativo disciplinar/, "art. 143 — Lei nº 8.112/1990", "tudo"],
  ["leg", /sindicancia/, "art. 143 — Lei nº 8.112/1990", "tudo"],
  ["leg", /vacancia|provimento de cargo publico|nomeacao.{0,40}cargo publico/, "art. 8º — Lei nº 8.112/1990", "tudo"],
  ["leg", /licenca.{0,60}servidor|ferias.{0,60}servidor/, "art. 77 — Lei nº 8.112/1990", "tudo"],
  // ---------- Pessoa com deficiência / direitos humanos ----------
  ["pcd", /acessibilidade.{0,80}possibilidade e condicao de alcance para utilizacao, com seguranca e autonomia/, "art. 3º, inciso I — Lei nº 13.146/2015"],
  ["pcd", /desenho universal/, "art. 3º, inciso II — Lei nº 13.146/2015", "tudo"],
  ["pcd", /barreiras urbanisticas|barreiras arquitetonicas|barreiras atitudinais/, "art. 3º, inciso IV — Lei nº 13.146/2015", "tudo"],
  ["pcd", /atendimento prioritario.{0,60}pessoa com deficiencia/, "art. 9º — Lei nº 13.146/2015", "tudo"],
  ["pcd", /capacidade legal.{0,60}pessoa com deficiencia|curatela.{0,60}pessoa com deficiencia/, "art. 84 — Lei nº 13.146/2015", "tudo"],
  ["pcd", /educacao inclusiva|sistema educacional inclusivo/, "art. 27 — Lei nº 13.146/2015", "tudo"],
  ["dh", /todos os seres humanos nascem livres e iguais em dignidade e direitos/, "art. 1º — Declaração Universal dos Direitos Humanos"],
  ["dh", /ninguem sera submetido a tortura nem a tratamento ou castigo cruel/, "art. 5º — Declaração Universal dos Direitos Humanos"],
  ["dh", /direito a vida.{0,60}pacto de sao jose|ninguem pode ser privado da vida arbitrariamente/, "art. 4º — Pacto de São José da Costa Rica", "tudo"],
  ["dh", /integridade pessoal|ninguem deve ser submetido a torturas nem a penas ou tratos crueis/, "art. 5º — Pacto de São José da Costa Rica", "tudo"],
  ["dh", /garantias judiciais|direito de ser ouvido, com as devidas garantias/, "art. 8º — Pacto de São José da Costa Rica", "tudo"],
  ["dh", /liberdade de pensamento e de expressao/, "art. 13 — Pacto de São José da Costa Rica", "tudo"],
  // ---------- Previdenciário / tributário ----------
  ["prev", /beneficios da previdencia social|aposentadoria por idade|auxilio por incapacidade temporaria|pensao por morte.{0,60}previdencia/, "art. 18 — Lei nº 8.213/1991", "tudo"],
  ["trib", /principio da legalidade tributaria|exigir ou aumentar tributo sem lei que o estabeleca/, "art. 150, inciso I — Constituição Federal", "tudo"],
  ["trib", /imunidade tributaria|vedado.*instituir impostos sobre templos de qualquer culto/, "art. 150, inciso VI — Constituição Federal", "tudo"],
  ["trib", /competencia tributaria|instituir impostos sobre importacao de produtos estrangeiros/, "art. 153 — Constituição Federal", "tudo"],
  ["trib", /obrigacao tributaria principal|fato gerador da obrigacao principal/, "art. 114 — Código Tributário Nacional", "tudo"],
  ["trib", /credito tributario.{0,60}lancamento|constituicao do credito tributario/, "art. 142 — Código Tributário Nacional", "tudo"],
  // ---------- Segunda leva conferida (amostras sem artigo, 19/12) ----------
  ["adm", /vedar a participacao de consorcio|participacao de consorcios.{0,60}licitacao/, "art. 15 — Lei nº 14.133/2021", "tudo"],
  ["adm", /concessao administrativa|concessao patrocinada/, "art. 2º — Lei nº 11.079/2004", "tudo"],
  ["adm", /intimacoes serao nulas quando feitas sem observancia|comparecimento do administrado supre/, "art. 26, § 5º — Lei nº 9.784/1999"],
  ["adm", /parcela incontroversa devera ser liberada/, "art. 143 — Lei nº 14.133/2021"],
  ["adm", /consorcio publico.{0,80}admissao de pessoal|consorcios publicos/, "art. 6º — Lei nº 11.107/2005", "tudo"],
  ["adm", /eficiencia e moralidade|legalidade, impessoalidade, moralidade, publicidade/, "art. 37, caput — Constituição Federal"],
  ["adm", /dosimetria das demais sancoes de mesma natureza/, "art. 22, § 3º — Lei de Introdução às Normas do Direito Brasileiro"],
  ["adm", /sujeito ativo do crime de abuso de autoridade|membros dos tribunais ou conselhos de contas.{0,60}abuso de autoridade/, "art. 2º — Lei nº 13.869/2019", "tudo"],
  ["adm", /conjuge, filho ou dependente com deficiencia.{0,80}horario especial|horario especial.{0,60}servidor.{0,60}deficiencia/, "art. 98, § 3º — Lei nº 8.112/1990", "tudo"],
  ["adm", /posse dar-se-a pela assinatura do respectivo termo/, "art. 13 — Lei nº 8.112/1990"],
  ["adm", /nomeacao far-se-a em carater efetivo ou em comissao/, "art. 9º — Lei nº 8.112/1990"],
  ["adm", /licenca para tratar de interesses particulares/, "art. 91 — Lei nº 8.112/1990", "tudo"],
  ["adm", /licenca por motivo de afastamento do conjuge/, "art. 84 — Lei nº 8.112/1990", "tudo"],
  ["adm", /adicional.{0,60}(atividades insalubres|perigosas ou penosas)|exercicio de atividades insalubres/, "art. 68 — Lei nº 8.112/1990", "tudo"],
  ["adm", /bens cujos padroes de desempenho e qualidade podem ser objetivamente definidos pelo edital|bem comum.{0,60}padroes de desempenho/, "art. 6º, inciso XIII — Lei nº 14.133/2021", "tudo"],
  ["leg", /posse dar-se-a pela assinatura do respectivo termo/, "art. 13 — Lei nº 8.112/1990"],
  ["leg", /nomeacao far-se-a em carater efetivo ou em comissao/, "art. 9º — Lei nº 8.112/1990"],
  ["leg", /licenca para tratar de interesses particulares/, "art. 91 — Lei nº 8.112/1990", "tudo"],
  ["leg", /licenca por motivo de afastamento do conjuge/, "art. 84 — Lei nº 8.112/1990", "tudo"],
  ["leg", /bens cujos padroes de desempenho e qualidade podem ser objetivamente definidos pelo edital/, "art. 6º, inciso XIII — Lei nº 14.133/2021", "tudo"],
  ["dh", /suspensao das garantias.{0,80}(guerra, perigo publico|emergencia que ameace a independencia)/, "art. 27 — Pacto de São José da Costa Rica", "tudo"],
  ["dh", /autodeterminacao.{0,40}povos|todos os povos tem direito a autodeterminacao/, "art. 1º — Pacto Internacional sobre Direitos Civis e Políticos", "tudo"],
  ["dh", /direito de greve.{0,80}(forcas armadas|servicos publicos essenciais)|protocolo de sao salvador.{0,60}greve/, "art. 8º — Protocolo de São Salvador", "tudo"],
  ["dh", /nenhuma pessoa podera ser julgada pelo tribunal por atos constitutivos de crimes pelos quais este ja a tenha|non bis in idem.{0,60}tribunal penal internacional/, "art. 20 — Estatuto de Roma do Tribunal Penal Internacional", "tudo"],
  ["dh", /peticao.{0,60}comissao interamericana|comissao interamericana de direitos humanos.{0,80}peticao/, "art. 44 — Pacto de São José da Costa Rica", "tudo"],
  ["prev", /beneficio de prestacao continuada|bpc.{0,60}renda mensal per capita|renda mensal per capita da familia e igual ou inferior a 1\/4 do salario-minimo/, "art. 20 — Lei nº 8.742/1993", "tudo"],
  ["prev", /sistema unico de saude sera financiado com recursos do orcamento da seguridade social/, "art. 198, § 1º — Constituição Federal"],
  ["prev", /regime geral de previdencia social abrange.{0,80}cobertura dos eventos de doenca, invalidez/, "art. 201, inciso I — Constituição Federal"],
  ["prev", /assistencia social e um direito do cidadao e um dever do estado/, "art. 1º — Lei nº 8.742/1993"],
  ["prev", /contribuicoes devidas pelas empresas sobre a receita ou faturamento|contribuicao social sobre a receita ou o faturamento/, "art. 195, inciso I, alínea b — Constituição Federal", "tudo"],
  ["prev", /regime de previdencia complementar e organizado em carater privado, sendo facultativo/, "art. 202 — Constituição Federal"],
  ["trib", /contribuicoes previdenciarias nao incidem sobre as receitas decorrentes de exportacao/, "art. 149, § 2º, inciso I — Constituição Federal"],
  ["trib", /cometimento, a pessoas de direito privado, do encargo ou da funcao de arrecadar tributos|delegacao da competencia tributaria/, "art. 7º — Código Tributário Nacional", "tudo"],
  ["trib", /anterioridade.{0,60}(imposto de renda|exercicio financeiro seguinte)|cobrar tributos no mesmo exercicio financeiro em que haja sido publicada a lei/, "art. 150, inciso III, alínea b — Constituição Federal", "tudo"],
  ["pcd", /reserva.{0,40}(tres por cento|3%).{0,60}unidades habitacionais|unidades habitacionais.{0,60}pessoa com deficiencia/, "art. 32, inciso I — Lei nº 13.146/2015", "tudo"],
  ["pcd", /vagas.{0,60}estacionamento.{0,60}pessoa com deficiencia|estacionamento de veiculos.{0,80}vagas reservadas/, "art. 47 — Lei nº 13.146/2015", "tudo"],
  ["pcd", /atencao integral a saude da pessoa com deficiencia/, "art. 18 — Lei nº 13.146/2015"],
  ["pcd", /hoteis, pousadas e similares devem ser construidos observando-se os principios do desenho universal/, "art. 45 — Lei nº 13.146/2015", "tudo"],
  ["pcd", /passe livre.{0,60}transporte interestadual|dois assentos de cada veiculo.{0,60}deficiencia/, "art. 1º — Lei nº 8.899/1994", "tudo"],
];

export function artigoIdentificadoDaQuestao(q: QuestaoParaArtigo): string | null {
  const grupos = gruposDaMateria(q.materia);
  if (!grupos.size) return null;
  const certa = norm(`${q.assunto ?? ""} ${alternativaCertaTexto(q)}`);
  const tudo = norm(`${q.assunto ?? ""} ${q.enunciado} ${alternativaCertaTexto(q)}`);
  // Assunto + alternativa certa mandam antes da história do
  // enunciado: furto citado no caso (PC PE 2024 Q15) não é o artigo
  // cobrado quando a certa diz "corrupção passiva" (art. 317).
  for (const grupo of grupos) {
    for (const [g, padrao, rotulo] of REGRAS_ARTIGO) {
      if (g !== grupo) continue;
      if (padrao.test(certa)) return rotulo;
    }
  }
  for (const grupo of grupos) {
    for (const [g, padrao, rotulo, campo] of REGRAS_ARTIGO) {
      if (g !== grupo || campo !== "tudo") continue;
      if (padrao.test(tudo)) return rotulo;
    }
  }
  return null;
}
