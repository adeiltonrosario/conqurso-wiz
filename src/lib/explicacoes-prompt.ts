import type { Acervo } from "./acervo";

/**
 * Explicações coladas da outra IA — aba "Explicação prompt" em Revisar.
 *
 * Fluxo: o candidato copia o prompt do mentor em Padrões, cola numa outra
 * IA, e cola a resposta aqui para guardar no acervo e ler depois. Sem
 * chamadas de IA, sem créditos — só armazenamento local (localStorage,
 * dentro do acervo, chave "concurseiro:acervo").
 *
 * Funções puras sobre o Acervo: recebem o acervo e devolvem dados novos,
 * sem tocar em `window`. A persistência é do `useAcervo` (acervo.ts).
 */

/** Uma explicação guardada: um assunto, de uma banca e um cargo. */
export type ExplicacaoPrompt = {
  assunto: string;
  banca: string;
  cargo: string;
  texto: string;
  /** Instante do salvamento (ms desde a época). */
  atualizadaEm: number;
};

export type NovaExplicacaoPrompt = {
  assunto: string;
  banca: string;
  cargo: string;
  texto: string;
};

/** Assunto normalizado para comparar: trim, minúsculas, espaços colapsados. */
export function normalizarAssunto(assunto: string): string {
  return (assunto ?? "").trim().toLowerCase().replace(/\s+/g, " ");
}

/** Chave de uma explicação: assunto normalizado + banca + cargo. */
function chaveExplicacao(assunto: string, banca: string, cargo: string): string {
  return [
    normalizarAssunto(assunto),
    (banca ?? "").trim().toLowerCase(),
    (cargo ?? "").trim().toLowerCase(),
  ].join("|");
}

function ehExplicacaoValida(item: unknown): item is ExplicacaoPrompt {
  if (!item || typeof item !== "object") return false;
  const e = item as Partial<ExplicacaoPrompt>;
  return typeof e.assunto === "string" && typeof e.texto === "string";
}

function normalizarExplicacao(item: ExplicacaoPrompt): ExplicacaoPrompt {
  return {
    assunto: item.assunto,
    banca: typeof item.banca === "string" ? item.banca : "",
    cargo: typeof item.cargo === "string" ? item.cargo : "",
    texto: item.texto,
    atualizadaEm: typeof item.atualizadaEm === "number" ? item.atualizadaEm : 0,
  };
}

/** Explicações guardadas no acervo ([] quando ausente ou malformado). */
export function explicacoesDoAcervo(acervo: Acervo): ExplicacaoPrompt[] {
  const lista = (acervo as Partial<Acervo> | null | undefined)?.explicacoesPrompt;
  if (!Array.isArray(lista)) return [];
  return lista.filter(ehExplicacaoValida).map(normalizarExplicacao);
}

/**
 * Guarda uma explicação e devolve um NOVO Acervo (imutável). Uma só
 * explicação por assunto+banca+cargo: colar uma nova com a mesma chave
 * SUBSTITUI a anterior (texto e data novos). Assunto ou texto vazios
 * devolvem o acervo sem mudar.
 */
export function salvarExplicacao(acervo: Acervo, nova: NovaExplicacaoPrompt): Acervo {
  const assunto = (nova.assunto ?? "").trim();
  const texto = (nova.texto ?? "").trim();
  if (!assunto || !texto) return acervo;
  const banca = (nova.banca ?? "").trim();
  const cargo = (nova.cargo ?? "").trim();
  const registro: ExplicacaoPrompt = {
    assunto,
    banca,
    cargo,
    texto,
    atualizadaEm: Date.now(),
  };
  const chave = chaveExplicacao(assunto, banca, cargo);
  const lista = explicacoesDoAcervo(acervo);
  const indice = lista.findIndex((e) => chaveExplicacao(e.assunto, e.banca, e.cargo) === chave);
  const explicacoesPrompt =
    indice >= 0
      ? lista.map((e, i) => (i === indice ? registro : e))
      : [...lista, registro];
  return { ...acervo, explicacoesPrompt };
}

/**
 * Busca a explicação de um assunto pela chave normalizada (ignora caixa e
 * espaços). Banca/cargo vazios valem para qualquer um; quando informados,
 * só casa com o mesmo valor. Com mais de um resultado, volta a mais recente.
 */
export function explicacaoDoAssunto(
  acervo: Acervo,
  assunto: string,
  banca?: string,
  cargo?: string,
): ExplicacaoPrompt | undefined {
  const alvo = normalizarAssunto(assunto);
  if (!alvo) return undefined;
  const b = (banca ?? "").trim().toLowerCase();
  const c = (cargo ?? "").trim().toLowerCase();
  return listarExplicacoes(acervo, b, c).find((e) => normalizarAssunto(e.assunto) === alvo);
}

/**
 * Explicações do acervo filtradas por banca/cargo quando informados,
 * ordenadas por data decrescente (mais recente primeiro).
 */
export function listarExplicacoes(
  acervo: Acervo,
  banca?: string,
  cargo?: string,
): ExplicacaoPrompt[] {
  const b = (banca ?? "").trim().toLowerCase();
  const c = (cargo ?? "").trim().toLowerCase();
  return explicacoesDoAcervo(acervo)
    .filter((e) => !b || (e.banca ?? "").trim().toLowerCase() === b)
    .filter((e) => !c || (e.cargo ?? "").trim().toLowerCase() === c)
    .sort((a, z) => z.atualizadaEm - a.atualizadaEm);
}
