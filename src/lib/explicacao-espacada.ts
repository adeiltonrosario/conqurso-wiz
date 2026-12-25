/**
 * Explicação espaçada — assunto difícil (pedido em 25/12/2026).
 *
 * Espaço dentro de Revisar para o assunto em que ele está com
 * dificuldade: ele marca matéria + assunto, salvo na conta dele
 * (chave "explicacao-espacada" da sincronização, como as anotações),
 * e o assunto volta espaçado — hoje, em 3 dias e em 7 dias — com a
 * explicação curta do acervo e 1 questão real da banca do estudo
 * ativo. Sem explicação/questão no acervo, a lacuna é dita, nunca
 * inventada. "Aprendi" encerra o ciclo; "Ainda difícil" reinicia.
 */

import type { Questao } from "./ai.functions";
import { mesmaMateriaEdital } from "./edital";
import { bancaCombina } from "./estudo-ativo";
import { somarDiasIso } from "./plano-vunesp";

export type AssuntoDificil = {
  id: string;
  /** Estudo dono (edital+cargo) ou "tj-sp": não mistura estudos. */
  estudoId: string;
  materia: string;
  assunto: string;
  /** 0 = hoje, 1 = +3 dias, 2 = +7 dias. */
  etapa: 0 | 1 | 2;
  /** Data ISO da próxima volta. */
  proximaData: string;
  aprendido: boolean;
  criadoEm: string;
};

export type EstadoExplicacaoEspacada = AssuntoDificil[];

/** Dias de espera de cada etapa, a partir da marcação/volta. */
export const ESPACAMENTO_DIAS = [0, 3, 7] as const;

export function criarAssuntoDificil(
  estudoId: string,
  materia: string,
  assunto: string,
  hoje: string,
): AssuntoDificil {
  return {
    id: `dif-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    estudoId,
    materia: materia.trim(),
    assunto: assunto.trim(),
    etapa: 0,
    proximaData: hoje,
    aprendido: false,
    criadoEm: hoje,
  };
}

/** Vencidos para hoje (ou atrasados), do estudo ativo, não aprendidos. */
export function assuntosVencidos(
  estado: EstadoExplicacaoEspacada,
  estudoId: string,
  hoje: string,
): AssuntoDificil[] {
  return estado.filter(
    (a) => a.estudoId === estudoId && !a.aprendido && a.proximaData <= hoje,
  );
}

/** Próximas voltas ainda não vencidas, em ordem de data. */
export function assuntosAgendados(
  estado: EstadoExplicacaoEspacada,
  estudoId: string,
  hoje: string,
): AssuntoDificil[] {
  return estado
    .filter((a) => a.estudoId === estudoId && !a.aprendido && a.proximaData > hoje)
    .sort((a, b) => a.proximaData.localeCompare(b.proximaData));
}

/**
 * Avança o ciclo depois da volta de hoje: etapa 0 → volta em 3 dias,
 * etapa 1 → volta em 7 dias, etapa 2 → ciclo completo (aprendido,
 * até ele dizer o contrário marcando de novo).
 */
export function avancarCiclo(a: AssuntoDificil, hoje: string): AssuntoDificil {
  if (a.etapa === 0) return { ...a, etapa: 1, proximaData: somarDiasIso(hoje, 3) };
  if (a.etapa === 1) return { ...a, etapa: 2, proximaData: somarDiasIso(hoje, 7) };
  return { ...a, aprendido: true };
}

/** "Ainda difícil": reinicia o espaçamento, volta hoje de novo. */
export function reiniciarCiclo(a: AssuntoDificil, hoje: string): AssuntoDificil {
  return { ...a, etapa: 0, proximaData: hoje, aprendido: false };
}

function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function palavras(texto: string): string[] {
  return normalizar(texto)
    .split(" ")
    .filter((w) => w.length > 3);
}

/**
 * 1 questão real da banca do estudo ativo, da matéria e do assunto
 * marcados. Sem questão do assunto, tenta a matéria; sem nenhuma,
 * null (lacuna honesta na tela).
 */
export function questaoDoAssuntoDificil(
  pool: Questao[],
  banca: string,
  materia: string,
  assunto: string,
): { questao: Questao; doAssunto: boolean } | null {
  const daMateria = pool.filter(
    (q) =>
      mesmaMateriaEdital(q.materia, materia) &&
      q.alternativas.length >= 2 &&
      q.alternativas.some((a) => a.correta) &&
      (!q.banca || !banca || bancaCombina(q.banca, banca)),
  );
  if (daMateria.length === 0) return null;
  const alvo = palavras(assunto);
  const doAssunto = daMateria.filter((q) => {
    const texto = palavras(`${q.assunto ?? ""} ${q.titulo ?? ""}`);
    return alvo.length > 0 && alvo.some((w) => texto.includes(w));
  });
  // Com explicação no acervo primeiro: a volta é explicação + questão.
  const ordenar = (qs: Questao[]) =>
    [...qs].sort((a, b) => Number(!b.explicacao?.trim()) - Number(!a.explicacao?.trim()));
  if (doAssunto.length > 0) return { questao: ordenar(doAssunto)[0]!, doAssunto: true };
  return { questao: ordenar(daMateria)[0]!, doAssunto: false };
}

/** Explicação curta do acervo; vazia = lacuna honesta, sem inventar. */
export function explicacaoCurta(q: Questao | null): string {
  return q?.explicacao?.trim() ?? "";
}

/* ------------------------------------------------------------------ */
/* Estado salvo na conta dele (chave explicacao-espacada).             */
/* ------------------------------------------------------------------ */

const KEY = "concurseiro:explicacao-espacada";
export const EVENTO_EXPLICACAO_ESPACADA = "explicacao-espacada:mudou";

export function parseEstadoExplicacaoEspacada(
  json: string | null,
): EstadoExplicacaoEspacada {
  if (!json) return [];
  try {
    const bruto = JSON.parse(json) as unknown;
    if (!Array.isArray(bruto)) return [];
    return bruto.filter((item): item is AssuntoDificil => {
      if (!item || typeof item !== "object") return false;
      const a = item as Partial<AssuntoDificil>;
      return (
        typeof a.id === "string" &&
        typeof a.estudoId === "string" &&
        typeof a.materia === "string" &&
        typeof a.assunto === "string" &&
        (a.etapa === 0 || a.etapa === 1 || a.etapa === 2) &&
        typeof a.proximaData === "string"
      );
    }).map((a) => ({ ...a, aprendido: a.aprendido === true, criadoEm: a.criadoEm ?? a.proximaData }));
  } catch {
    return [];
  }
}

export function lerExplicacaoEspacada(): EstadoExplicacaoEspacada {
  if (typeof window === "undefined") return [];
  try {
    return parseEstadoExplicacaoEspacada(window.localStorage.getItem(KEY));
  } catch {
    return [];
  }
}

export function salvarExplicacaoEspacada(estado: EstadoExplicacaoEspacada) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(estado));
  } catch {
    /* sem espaço no aparelho: vale para esta tela */
  }
  window.dispatchEvent(new Event(EVENTO_EXPLICACAO_ESPACADA));
}
