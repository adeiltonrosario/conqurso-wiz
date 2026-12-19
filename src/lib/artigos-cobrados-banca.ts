/**
 * Top 7 por banca (ordem de Adeilton, 19/12/2026): "o que vai
 * classificar se direito penal um artigo é 1 no top 7 da vunesp esse
 * mesmo assunto é 5 na fcc ou cebraspe" + "aplique e mostre dentro do
 * aplicativo de acordo com a banca esses assuntos e esses artigos de
 * cada lei".
 *
 * A lei é a mesma; quem classifica é a contagem das provas daquela
 * banca. Os artigos cobrados saem SÓ de citação explícita de artigo
 * no assunto/enunciado das questões reais do acervo da banca — artigo
 * sem citação identificada não é inventado: a tela mostra a lacuna.
 */

export type QuestaoParaArtigo = {
  prova: string;
  ano: number;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
};

export type ArtigoCobrado = {
  /** Ex.: "Art. 112 da Lei de Execução Penal". */
  rotulo: string;
  questoes: number;
  provas: number;
  referencias: string[];
};

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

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
 * Só citação explícita "art. N" no assunto ou no enunciado.
 */
export function artigosCobradosDaMateria(
  questoes: QuestaoParaArtigo[],
  materia: string,
): ArtigoCobrado[] {
  const alvo = norm(materia);
  const mapa = new Map<string, { questoes: number; provas: Set<string>; referencias: string[]; numero: number }>();
  for (const q of questoes) {
    if (norm(q.materia) !== alvo) continue;
    const texto = `${q.assunto ?? ""} ${q.enunciado}`;
    const vistos = new Set<string>();
    for (const m of texto.matchAll(
      /\bart(?:igo)?\.?\s*(\d{1,4})\s*[ºo]?(?:\s*,\s*(?:da|do|de)\s+|\s+d[ao]\s+|\s*,\s*|\s+)?(LEP|CPP|CPC|CLT|CF|CP|Código Penal|Constituição(?: Federal)?|Lei (?:nº\s*)?8\.112(?:\/1990)?)?/gi,
    )) {
      const numero = Number(m[1]);
      if (!numero) continue;
      const lei = leiDoArtigo(m[2], q.materia);
      if (!lei) continue;
      const rotulo = `Art. ${numero} — ${lei}`;
      if (vistos.has(rotulo)) continue;
      vistos.add(rotulo);
      const atual = mapa.get(rotulo) ?? {
        questoes: 0,
        provas: new Set<string>(),
        referencias: [],
        numero,
      };
      atual.questoes += 1;
      atual.provas.add(`${q.prova} ${q.ano}`);
      atual.referencias.push(`${q.prova} ${q.ano} Q${q.numero}`);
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
    .sort((a, b) => b.questoes - a.questoes || b.provas - a.provas || a.numero - b.numero)
    .map(({ numero: _numero, ...resto }) => resto);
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
  const texto = `${q.assunto ?? ""} ${q.enunciado}`;
  const sigla =
    "(LEP|CPP|CPC|CLT|CF|CP|Código Penal|Constituição(?: Federal)?|Lei (?:nº\\s*)?8\\.112(?:/1990)?)?";
  // Inciso antes do artigo: "inciso XXI do art. 37 da Constituição".
  const antes = texto.match(
    new RegExp(
      `\\binciso\\s+([IVXLCDM]{1,7})\\b[^.]{0,30}?\\bart(?:igo)?\\.?\\s*(\\d{1,4})\\s*[ºo]?(?:\\s*,\\s*(?:da|do|de)\\s+|\\s+d[ao]\\s+|\\s*,\\s*|\\s+)?${sigla}`,
      "i",
    ),
  );
  if (antes?.[2]) {
    const lei = leiDoArtigo(antes[3], q.materia);
    if (lei) return `art. ${rotuloNumeroArtigo(Number(antes[2]))}, inciso ${antes[1]!.toUpperCase()} — ${lei}`;
  }
  const m = texto.match(
    new RegExp(
      `\\bart(?:igo)?\\.?\\s*(\\d{1,4})\\s*[ºo]?(?:\\s*,\\s*(?:inciso\\s+([IVXLCDM]{1,7})\\b|§\\s*(\\d{1,2})\\s*[ºo]?|(par[áa]grafo [úu]nico)|([IVXLCDM]{1,7})\\b))?(?:\\s*,\\s*(?:da|do|de)\\s+|\\s+d[ao]\\s+|\\s*,\\s*|\\s+)?${sigla}`,
      "i",
    ),
  );
  if (!m?.[1]) return null;
  const lei = leiDoArtigo(m[6], q.materia);
  if (!lei) return null;
  const inciso = m[2] ?? m[5];
  const detalhe = inciso
    ? `, inciso ${inciso.toUpperCase()}`
    : m[3]
      ? `, § ${Number(m[3])}º`
      : m[4]
        ? ", parágrafo único"
        : "";
  return `art. ${rotuloNumeroArtigo(Number(m[1]))}${detalhe} — ${lei}`;
}
