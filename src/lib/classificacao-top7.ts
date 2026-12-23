import { useEffect, useState } from "react";
import {
  lerAnotacoes,
  salvarRegistroAnotacao,
  type AnotacaoArtigo,
} from "./anotacoes-lei";

/**
 * Classificação pessoal no Top 7 (pedido de 23/12/2026): o senhor toca
 * num artigo ou num assunto, ele fica selecionado, e a classificação é
 * feita no menu inferior (rodapé de ícones), igual em todas as bancas.
 * A posição escolhida fica salva na conta (mesma chave sincronizada
 * "anotacoes", prefixo "top7:") e não altera o Top 7 contado das provas
 * reais — a informação de cobrado continua vindo da contagem.
 */
export type AlvoClassificacaoTop7 = {
  /** Identidade estável: banca + matéria + tipo + título/artigo. */
  id: string;
  tipo: "artigo" | "assunto";
  titulo: string;
  materia?: string | undefined;
  banca?: string | undefined;
  lei?: string | undefined;
  /** Cobrado contado (questões/provas), quando há contagem real. */
  cobrado?: string | undefined;
};

export const EVENTO_ALVO_TOP7 = "top7:alvo";
export const EVENTO_ABRIR_TOP7 = "top7:abrir-classificacao";
const CHAVE_ALVO = "concurseiro:top7-alvo";
const PREFIXO = "top7:";

/** Estrelas da posição, como na prévia aprovada em 23/12/2026. */
export function estrelasDaPosicaoTop7(posicao: number): number {
  if (posicao === 1 || posicao === 2) return 5;
  if (posicao === 3 || posicao === 4) return 4;
  if (posicao === 5) return 3;
  if (posicao === 6) return 2;
  if (posicao === 7) return 1;
  return 0;
}

/** Cor das estrelas da posição: 5★ vermelhas, 4★ pretas, 3★ douradas, 2★/1★ azuis. */
export function corDaPosicaoTop7(posicao: number): string {
  const n = estrelasDaPosicaoTop7(posicao);
  if (n === 5) return "fill-mark-red text-mark-red";
  if (n === 4) return "fill-black text-black dark:fill-white dark:text-white";
  if (n === 3) return "fill-mark-yellow text-mark-yellow";
  return "fill-sky-300 text-sky-400 dark:fill-sky-300 dark:text-sky-300";
}

export function chaveAlvoTop7(alvo: Pick<AlvoClassificacaoTop7, "id">): string {
  return PREFIXO + alvo.id;
}

export function idAlvoTop7(
  banca: string | undefined,
  materia: string | undefined,
  tipo: "artigo" | "assunto",
  titulo: string,
): string {
  return [banca ?? "", materia ?? "", tipo, titulo]
    .map((p) => p.trim().toLowerCase())
    .join("|");
}

/** Posição pessoal (1–7) já salva para o alvo, ou 0 sem classificação. */
export function posicaoTop7DoAlvo(
  anotacoes: Record<string, AnotacaoArtigo>,
  alvo: Pick<AlvoClassificacaoTop7, "id">,
): number {
  const p = anotacoes[chaveAlvoTop7(alvo)]?.posicaoTop7 ?? 0;
  return p >= 1 && p <= 7 ? p : 0;
}

/** Salva (1–7) ou apaga (0) a posição pessoal, na conta do senhor. */
export function salvarPosicaoTop7(alvo: AlvoClassificacaoTop7, posicao: number) {
  if (posicao < 1 || posicao > 7) {
    salvarRegistroAnotacao(chaveAlvoTop7(alvo), null);
    return;
  }
  salvarRegistroAnotacao(chaveAlvoTop7(alvo), {
    texto: "",
    lei: alvo.lei ?? alvo.materia ?? "",
    referencia: alvo.titulo,
    posicaoTop7: posicao,
    tipoTop7: alvo.tipo,
    materiaTop7: alvo.materia,
    bancaTop7: alvo.banca,
    cobradoTop7: alvo.cobrado,
  });
}

/**
 * Toque no artigo/assunto seleciona e abre a classificação no menu
 * inferior. Toque em botão, campo, link ou caixa de marcação continua
 * fazendo o que já fazia — não seleciona por cima.
 */
export function cliqueSelecionaTop7(alvo: AlvoClassificacaoTop7) {
  return (e: { target: EventTarget | null }) => {
    const el = e.target as HTMLElement | null;
    if (el?.closest?.("button, input, a, textarea, select, label, summary, [data-sem-top7]")) return;
    selecionarAlvoTop7(alvo, true);
  };
}

export function selecionarAlvoTop7(alvo: AlvoClassificacaoTop7, abrir = false) {
  try {
    window.localStorage.setItem(CHAVE_ALVO, JSON.stringify(alvo));
  } catch {
    // sem espaço: o evento abaixo ainda entrega o alvo nesta tela
  }
  window.dispatchEvent(new CustomEvent(EVENTO_ALVO_TOP7, { detail: alvo }));
  if (abrir) window.dispatchEvent(new Event(EVENTO_ABRIR_TOP7));
}

export function lerAlvoTop7(): AlvoClassificacaoTop7 | null {
  if (typeof window === "undefined") return null;
  try {
    const v = JSON.parse(window.localStorage.getItem(CHAVE_ALVO) ?? "null") as unknown;
    if (v && typeof v === "object" && "id" in v && "titulo" in v) {
      return v as AlvoClassificacaoTop7;
    }
  } catch {
    // alvo ilegível: nenhum selecionado
  }
  return null;
}

export function useAlvoTop7(): AlvoClassificacaoTop7 | null {
  const [alvo, setAlvo] = useState<AlvoClassificacaoTop7 | null>(null);
  useEffect(() => {
    setAlvo(lerAlvoTop7());
    const ouvir = (e: Event) => setAlvo((e as CustomEvent<AlvoClassificacaoTop7>).detail);
    window.addEventListener(EVENTO_ALVO_TOP7, ouvir);
    return () => window.removeEventListener(EVENTO_ALVO_TOP7, ouvir);
  }, []);
  return alvo;
}

/** Linha do cobrado para o painel: contagem real ou lacuna honesta. */
export function rotuloCobradoTop7(alvo: AlvoClassificacaoTop7): string {
  return alvo.cobrado
    ? `Cobrado: ${alvo.cobrado}`
    : "Cobrado: sem contagem neste item — nada inventado.";
}

export { lerAnotacoes };
