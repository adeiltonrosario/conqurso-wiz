/**
 * "Ler capítulo resumido" — montador compartilhado das 3 bancas
 * (correção dos 5 defeitos graves, item 1, 25/12/2026).
 *
 * Tocar no botão NUNCA chama IA: o cartão é montado na hora, só com
 * dado que já está no aplicativo — contagem real de provas, resumos
 * preparados guardados no código, artigos cobrados, incisos ★ e
 * questões reais do acervo da banca do estudo ativo. Onde falta
 * dado, entra lacuna nomeada; nada é inventado.
 *
 * Mesmo esboço nas 3 bancas, nesta ordem de seções (o componente
 * `CapituloResumido` só desenha o que este montador devolve):
 *   Matéria · Capítulo → Base legal → Síntese para leitura rápida →
 *   Artigos essenciais → Pegadinhas da banca → Para memorizar →
 *   Questões reais deste capítulo.
 */
import { fundamentoQuestao } from "./fundamento-questao";
import { GUIAS_DETALHADOS } from "./guia-top7";
import {
  evidenciasIncisosDoArtigo,
  incisosCobradosDoArtigo,
  incisosTreinadosVarianteDoArtigo,
} from "./incisos-cobrados";
import {
  artigosExatosDoItem,
  lacunaArtigosExatosDoItem,
  mesmaLei,
  type ItemLeitura,
  type ItemNuncaCobrado,
} from "./leis-resumidas";

/** Lacunas nomeadas — os textos exatos da tela, iguais nas 3 bancas. */
export const LACUNA_SEM_QUESTAO_CAPITULO =
  "Sem questão contada deste capítulo nesta banca ainda.";
export const LACUNA_SEM_ARTIGO_CAPITULO =
  "Artigo ainda não identificado nas questões contadas.";
export const LACUNA_SEM_FRASE_MEMORIZAR =
  "Ainda sem frase para memorizar neste capítulo.";
export const AVISO_LEI_SEM_TEXTO_CONFERIDO =
  "Texto integral ainda não conferido para esta lei.";
export const LACUNA_SEM_QUESTAO_REFORCO =
  "Sem questão real desta matéria no acervo para reforçar.";

export type LeiBaseLegal = {
  titulo: string;
  /** Link oficial conferido; null = só o título e o aviso honesto. */
  url: string | null;
};

export type ArtigoCapituloResumido = {
  referencia: string;
  /** Texto transcrito da lei, quando há dado guardado; null = lacuna. */
  textoTranscrito: string | null;
  /** O que foi cobrado, da contagem real. */
  comentario: string;
  /** Incisos cobrados (★ dourada), ex.: "art. 37, II". */
  incisosCobrados: string[];
  /** Inciso só de variante construída: sem estrela, separado (seção 19). */
  incisosTreinadosVariante?: string[] | undefined;
};

export type QuestaoCapituloResumido = {
  prova: string;
  ano?: number | undefined;
  numero?: number | undefined;
  gabarito: string;
  fundamento: string;
};

export type CapituloResumido = {
  materia: string;
  capitulo: string;
  banca: string;
  cargo: string;
  baseLegal: LeiBaseLegal[];
  sintese: string[];
  artigos: ArtigoCapituloResumido[];
  pegadinhas: string[];
  /** Frase guardada para memorizar; null = lacuna nomeada na tela. */
  memorizar: string | null;
  questoes: QuestaoCapituloResumido[];
};

/** Questão real do acervo, no formato comum das 3 bancas. */
export type QuestaoRealParaCapitulo = {
  id: string;
  prova?: string | undefined;
  ano?: number | undefined;
  numero?: number | undefined;
  gabarito: string;
  materia: string;
  assunto?: string | null | undefined;
  enunciado: string;
  alternativas: string[];
  /** Troca da banca registrada na questão real, quando houver. */
  trocaBanca?: string | null | undefined;
  /** Explicação das alternativas erradas (a troca), quando guardada. */
  explicacoesErradas?: string[] | undefined;
};

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const PARADAS = new Set([
  "de", "da", "do", "das", "dos", "e", "a", "o", "as", "os", "em", "no", "na",
  "nos", "nas", "ao", "aos", "para", "por", "com", "art", "arts", "artigo",
  "artigos", "lei", "nocoes", "gerais",
]);
const tokens = (s: string) =>
  norm(s)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2 && !PARADAS.has(t));

const numerosDeArtigos = (s: string): Set<string> => {
  const nums = new Set<string>();
  for (const m of norm(s).matchAll(/\bart(?:igo|s)?\.?\s*(\d{1,4})/g)) nums.add(m[1]!);
  // Faixa "arts. 312 a 327" / "art. 37 a 41": entra o intervalo inteiro.
  const faixa = norm(s).match(/\barts?\.?\s*(\d{1,4})\s*(?:a|-|–)\s*(\d{1,4})/);
  if (faixa) {
    const [ini, fim] = [Number(faixa[1]), Number(faixa[2])];
    if (fim > ini && fim - ini <= 60)
      for (let n = ini; n <= fim; n++) nums.add(String(n));
  }
  return nums;
};

/**
 * Pontos de casamento capítulo↔texto contado. Casamento por texto,
 * honesto: trecho um do outro vale mais, número de artigo em comum
 * também, e termo solto não casa ("Crimes contra a fé pública" não
 * é "Crimes contra a Administração Pública" — faltou o termo que
 * decide). Sem casamento, o cartão mostra a lacuna.
 */
export function pontosCapitulo(capitulo: string, texto: string): number {
  const cap = norm(capitulo);
  const alvo = norm(texto);
  if (!cap || !alvo) return 0;
  if (alvo.includes(cap) || cap.includes(alvo)) return 100;
  const numsCap = numerosDeArtigos(capitulo);
  if (numsCap.size > 0) {
    const numsAlvo = numerosDeArtigos(texto);
    if ([...numsCap].some((n) => numsAlvo.has(n))) return 60;
  }
  const tokensCap = new Set(tokens(capitulo));
  if (tokensCap.size === 0) return 0;
  const comuns = new Set(tokens(texto).filter((t) => tokensCap.has(t)));
  // Todos os termos do capítulo presentes: casa, com menos pontos
  // quanto mais termos o texto tiver além dos do capítulo.
  if (comuns.size === tokensCap.size && comuns.size >= 2) return 40;
  return 0;
}

export function casaCapitulo(capitulo: string, texto: string): boolean {
  return pontosCapitulo(capitulo, texto) > 0;
}

/**
 * Só os itens do melhor casamento com o capítulo: item de outro
 * capítulo da mesma matéria não entra na síntese deste capítulo.
 */
function filtrarPorCapitulo<T>(
  capitulo: string,
  itens: T[],
  textoDe: (item: T) => string,
): T[] {
  const pontuados = itens
    .map((item) => ({ item, pontos: pontosCapitulo(capitulo, textoDe(item)) }))
    .filter(({ pontos }) => pontos > 0);
  if (pontuados.length === 0) return [];
  const melhor = Math.max(...pontuados.map(({ pontos }) => pontos));
  return pontuados.filter(({ pontos }) => pontos >= melhor).map(({ item }) => item);
}

const contagemItem = (item: ItemLeitura) =>
  item.questoes
    ? `${item.questoes} questão(ões) em ${item.provas} prova(s) contadas`
    : `em ${item.provas} prova(s) contadas`;

const referenciaQuestao = (q: QuestaoRealParaCapitulo) =>
  [q.prova, q.ano, q.numero ? `Q${q.numero}` : null].filter(Boolean).join(" ");

/** Pegadinhas só de questão real: troca registrada ou explicação da errada. */
function pegadinhasDasQuestoes(questoes: QuestaoRealParaCapitulo[]): string[] {
  const saida: string[] = [];
  for (const q of questoes) {
    const ref = referenciaQuestao(q);
    if (q.trocaBanca?.trim())
      saida.push(`${ref ? `${ref}: ` : ""}Troca da banca: ${q.trocaBanca.trim()}`);
    for (const explicacao of q.explicacoesErradas ?? []) {
      if (explicacao.trim())
        saida.push(`${ref ? `${ref}: ` : ""}${explicacao.trim()}`);
    }
  }
  return [...new Set(saida)].slice(0, 5);
}

function questoesParaCartao(
  questoes: QuestaoRealParaCapitulo[],
): QuestaoCapituloResumido[] {
  return questoes.slice(0, 5).map((q) => ({
    prova: q.prova ?? "",
    ano: q.ano,
    numero: q.numero,
    gabarito: q.gabarito,
    fundamento: fundamentoQuestao({
      materia: q.materia,
      assunto: q.assunto ?? null,
      enunciado: q.enunciado,
      alternativas: q.alternativas,
      gabarito: q.gabarito,
      trocaBanca: q.trocaBanca ?? null,
    }),
  }));
}

/**
 * VUNESP (TJ SP): itens contados da matéria (`itensDaMateria` —
 * resumo de 1 linha, como cai, exemplo), nunca cobrados, incisos ★
 * guardados, leis da matéria e questões reais do banco local.
 */
export function montarCapituloResumidoVunesp(entrada: {
  materia: string;
  capitulo: string;
  banca: string;
  cargo: string;
  itens: ItemLeitura[];
  nuncaCobrados: ItemNuncaCobrado[];
  leis: LeiBaseLegal[];
  questoes: QuestaoRealParaCapitulo[];
}): CapituloResumido {
  const { materia, capitulo, banca, cargo, itens, nuncaCobrados, leis } = entrada;
  const casados = filtrarPorCapitulo(
    capitulo,
    itens,
    (item) => `${item.artigo} ${item.lei}`,
  ).slice(0, 7);
  const nuncaCasados = filtrarPorCapitulo(
    capitulo,
    nuncaCobrados,
    (n) => `${n.artigo} ${n.lei}`,
  );

  const sintese = casados.map(
    (item) => `${item.artigo} — ${item.resumo} (${contagemItem(item)}).`,
  );
  if (nuncaCasados.length > 0)
    sintese.push(
      `Estudar do zero — nunca caiu: ${nuncaCasados.map((n) => n.artigo).join("; ")}.`,
    );

  const artigos: ArtigoCapituloResumido[] = casados.map((item) => {
    const exatos = [...artigosExatosDoItem(item)];
    const incisos = [
      ...new Set(
        exatos.flatMap((n) =>
          incisosCobradosDoArtigo(item.lei, Number(n.replace(/-.*$/, "")), banca, item.materia).map(
            (inciso) => `art. ${n}, ${inciso}`,
          ),
        ),
      ),
    ];
    const variante = [
      ...new Set(
        exatos.flatMap((n) =>
          incisosTreinadosVarianteDoArtigo(item.lei, Number(n.replace(/-.*$/, "")), banca, item.materia).map(
            (inciso) => `art. ${n}, ${inciso}`,
          ),
        ),
      ),
    ];
    const evidencias = [
      ...new Set(
        exatos.flatMap((n) =>
          evidenciasIncisosDoArtigo(item.lei, Number(n.replace(/-.*$/, "")), banca, item.materia).map(
            (e) => `${e.rotulo}: ${e.evidencia}`,
          ),
        ),
      ),
    ];
    const comoCai = GUIAS_DETALHADOS[item.artigo]?.comoCai;
    const lacuna = lacunaArtigosExatosDoItem(item);
    return {
      referencia: item.artigo,
      // Sem texto transcrito guardado por artigo no acervo VUNESP:
      // lacuna nomeada na tela, leitura no Texto integral abaixo.
      textoTranscrito: null,
      comentario:
        `${item.resumo} Cobrado ${contagemItem(item)}.` +
        (exatos.length > 0
          ? ` Artigos exatos com evidência: ${exatos.map((n) => `art. ${n}`).join(", ")}.`
          : "") +
        (lacuna ? ` ${lacuna}` : "") +
        (evidencias.length > 0 ? ` Evidência do inciso: ${evidencias.join(" · ")}.` : "") +
        (comoCai ? ` Como cai: ${comoCai}` : ""),
      incisosCobrados: incisos,
      incisosTreinadosVariante: variante,
    };
  });

  const leisDoCapitulo = leis.filter((lei) =>
    casados.some((item) => mesmaLei(item.lei, lei.titulo)),
  );
  const baseLegal = (leisDoCapitulo.length > 0 ? leisDoCapitulo : leis).slice(0, 4);

  const numerosCasados = new Set(
    casados.flatMap((item) => [...artigosExatosDoItem(item)].map((n) => n.replace(/-.*$/, ""))),
  );
  const questoesDoCapitulo = entrada.questoes.filter((q) => {
    if (norm(q.materia) !== norm(materia)) return false;
    if (q.assunto && casaCapitulo(capitulo, q.assunto)) return true;
    if (q.assunto && casados.some((item) => casaCapitulo(q.assunto!, item.artigo)))
      return true;
    if (numerosCasados.size > 0) {
      const numsQuestao = numerosDeArtigos(`${q.assunto ?? ""} ${q.enunciado}`);
      if ([...numerosCasados].some((n) => numsQuestao.has(n))) return true;
    }
    return false;
  });

  const memorizar =
    casados
      .map((item) => GUIAS_DETALHADOS[item.artigo]?.fraseParaGravar)
      .find((frase) => !!frase?.trim()) ?? null;

  return {
    materia,
    capitulo,
    banca,
    cargo,
    baseLegal,
    sintese,
    artigos,
    pegadinhas: pegadinhasDasQuestoes(questoesDoCapitulo),
    memorizar,
    questoes: questoesParaCartao(questoesDoCapitulo),
  };
}

/**
 * Cebraspe/FCC: contagem por matéria/assunto, artigos cobrados da
 * lei ativa, incisos ★ da contagem da banca, lei ativa com link
 * oficial (ou sem link conferido) e questões reais do capítulo.
 * `textosTranscritos` traz o texto do artigo quando a lei já foi
 * aberta no Texto integral; sem ele, lacuna nomeada.
 */
export function montarCapituloResumidoEstudo(entrada: {
  materia: string;
  totalMateria?: string | undefined;
  assuntos: { assunto: string; questoes: number; provas?: number | undefined }[];
  capitulo: string;
  banca: string;
  cargo: string;
  artigosCobrados: {
    rotulo: string;
    questoes: number;
    provas: number;
    referencias: string[];
  }[];
  incisosDaLei: Map<string, { rotulo: string; referencias?: string[] }[]>;
  leiAtiva: LeiBaseLegal | null;
  questoesDoCapitulo: QuestaoRealParaCapitulo[];
  textosTranscritos?: Record<string, string> | undefined;
}): CapituloResumido {
  const { materia, capitulo, banca, cargo } = entrada;
  const assuntosCasados = filtrarPorCapitulo(
    capitulo,
    entrada.assuntos,
    (a) => a.assunto,
  );

  const sintese: string[] = [];
  if (entrada.totalMateria)
    sintese.push(`Na contagem da ${banca}, ${materia} tem ${entrada.totalMateria}.`);
  for (const a of assuntosCasados.slice(0, 5))
    sintese.push(
      `${a.assunto} — ${a.questoes} questão(ões) contadas nesta banca` +
        (a.provas ? ` em ${a.provas} prova(s)` : "") +
        ".",
    );
  if (assuntosCasados.length === 0 && entrada.assuntos[0])
    sintese.push(
      `Assunto líder da matéria nesta banca: ${entrada.assuntos[0].assunto} ` +
        `(${entrada.assuntos[0].questoes} questões contadas).`,
    );

  const numerosCapitulo = numerosDeArtigos(capitulo);
  const numeroDoRotulo = (rotulo: string) =>
    rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1] ?? "";
  const artigosDoCapitulo =
    numerosCapitulo.size > 0
      ? entrada.artigosCobrados.filter((a) =>
          numerosCapitulo.has(numeroDoRotulo(a.rotulo)),
        )
      : filtrarPorCapitulo(capitulo, entrada.artigosCobrados, (a) => a.rotulo);
  const artigosBase = (
    artigosDoCapitulo.length > 0 ? artigosDoCapitulo : entrada.artigosCobrados
  ).slice(0, 7);

  const artigos: ArtigoCapituloResumido[] = artigosBase.map((a) => {
    const numero = numeroDoRotulo(a.rotulo);
    return {
      referencia: a.rotulo,
      textoTranscrito: entrada.textosTranscritos?.[numero]?.trim() || null,
      comentario:
        `Cobrado em ${a.questoes} questão(ões) em ${a.provas} prova(s) desta banca` +
        (a.referencias.length > 0
          ? ` (${a.referencias.slice(0, 3).join("; ")})`
          : "") +
        ".",
      incisosCobrados: (entrada.incisosDaLei.get(numero) ?? []).map(
        (inciso) =>
          `art. ${numero}, ${inciso.rotulo}` +
          (inciso.referencias?.length
            ? ` (evidência: ${inciso.referencias.join(" · ")})`
            : ""),
      ),
    };
  });

  return {
    materia,
    capitulo,
    banca,
    cargo,
    baseLegal: entrada.leiAtiva ? [entrada.leiAtiva] : [],
    sintese,
    artigos,
    pegadinhas: pegadinhasDasQuestoes(entrada.questoesDoCapitulo),
    // Nenhuma frase guardada Cebraspe/FCC ainda: lacuna nomeada.
    memorizar: null,
    questoes: questoesParaCartao(entrada.questoesDoCapitulo),
  };
}

/**
 * Destino real do marcado/favorito (item 2): reforço com questões
 * REAIS da banca na matéria da leitura, preferindo as que casam com
 * os focos marcados. Sem questão real da matéria, devolve vazio e a
 * tela mostra `LACUNA_SEM_QUESTAO_REFORCO` — nada é gerado.
 */
export function questoesReaisParaReforco<
  T extends {
    id: string;
    materia: string;
    assunto?: string | null | undefined;
    enunciado: string;
    artigo?: string | undefined;
  },
>(
  leitura: { materia: string },
  focos: string[],
  questoes: T[],
  quantidade = 5,
): T[] {
  // Matéria pelos termos que decidem: "Direito Tributário" não puxa
  // questão de Direito Penal só pelo "direito" em comum.
  const distintivos = tokens(leitura.materia).filter((t) => t !== "direito");
  const vistos = new Set<string>();
  const daMateria = questoes.filter((q) => {
    if (vistos.has(q.id)) return false;
    const casa =
      norm(q.materia) === norm(leitura.materia) ||
      (distintivos.length > 0 &&
        distintivos.every((t) => tokens(q.materia).includes(t)));
    if (casa) vistos.add(q.id);
    return casa;
  });
  const casaFoco = (q: T) =>
    focos.some((foco) =>
      casaCapitulo(foco, `${q.assunto ?? ""} ${q.artigo ?? ""} ${q.enunciado}`),
    );
  return daMateria
    .map((q, indice) => ({
      q,
      indice,
      pontos:
        (norm(q.materia) === norm(leitura.materia) ? 2 : 0) +
        (focos.length > 0 && casaFoco(q) ? 3 : 0),
    }))
    .sort((a, b) => b.pontos - a.pontos || a.indice - b.indice)
    .slice(0, quantidade)
    .map(({ q }) => q);
}
