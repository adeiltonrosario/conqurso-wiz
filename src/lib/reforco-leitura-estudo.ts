/**
 * "Reforço das leis que você leu" nos estudos FCC/Cebraspe, mesma
 * forma da VUNESP, sem questão inventada: o reforço entra na fila de
 * revisão com questões REAIS do acervo daquela banca, da matéria da
 * lei lida. Sem questão real da matéria, nada entra — lacuna honesta.
 */
import type { Leitura } from "./leituras";

export type QuestaoReforco = { id: string; materia: string };

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const PARADAS = new Set(["de", "da", "do", "e", "nocoes", "gerais"]);
const tokens = (s: string) =>
  norm(s).split(/[^a-z0-9]+/).filter((t) => t.length > 2 && !PARADAS.has(t));

/** Leituras deste estudo/banca (leitura antiga sem banca não mistura). */
export function leiturasDoEstudo(
  leituras: Leitura[],
  banca: string,
  estudoId: string,
): Leitura[] {
  return leituras.filter(
    (l) => l.estudoId === estudoId || (!l.estudoId && l.banca === banca),
  );
}

/** Até `quantidade` questões reais da matéria da leitura, sem repetir id. */
export function questoesReforcoLeitura<T extends QuestaoReforco>(
  leitura: Pick<Leitura, "materia">,
  questoes: T[],
  quantidade = 5,
): T[] {
  const alvo = new Set(tokens(leitura.materia));
  const vistos = new Set<string>();
  const saida: T[] = [];
  for (const q of questoes) {
    if (saida.length >= quantidade) break;
    if (vistos.has(q.id)) continue;
    const casa = tokens(q.materia).some((t) => alvo.has(t));
    if (!casa) continue;
    vistos.add(q.id);
    saida.push(q);
  }
  return saida;
}
