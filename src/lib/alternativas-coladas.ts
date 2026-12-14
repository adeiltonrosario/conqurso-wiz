import { useEffect, useState } from "react";
import type { LinhaQuestaoPorProva } from "./guia-top7";
import type { ItemLeitura } from "./leis-resumidas";

/**
 * Alternativa correta colada pelo dono na tabela "Por prova" — pedido
 * dele, 14/12/2026: "colar, salvar na nuvem". Ele cola o texto da
 * alternativa na linha da questão e fica salvo na conta dele, para
 * aparecer em qualquer aparelho.
 *
 * Gravadas no aparelho e espelhadas na nuvem da conta pela
 * sincronização (chave "alternativas-coladas" na tabela
 * estado_estudo), pelo mesmo mecanismo das "Respostas da IA para
 * estudar" — sem SQL manual. O texto colado por ele tem prioridade
 * na exibição sobre a transcrição automática do acervo.
 */
export type AlternativaColada = {
  texto: string;
  atualizadoEm: number;
};

/** Mapa chave da linha → alternativa colada pelo dono. */
export type AlternativasColadas = Record<string, AlternativaColada>;

const KEY = "concurseiro:alternativas-coladas";
const EVENTO = "alternativas-coladas:mudou";

/**
 * Chave estável da linha da tabela: matéria + lei + artigo/assunto do
 * item + prova + questão. Identifica a linha sem ambiguidade mesmo
 * quando o mesmo artigo/assunto aparece em outra matéria ou lei.
 */
export function chaveAlternativaColada(
  item: Pick<ItemLeitura, "materia" | "lei" | "artigo">,
  linha: Pick<LinhaQuestaoPorProva, "prova" | "questao">,
): string {
  return [item.materia, item.lei, item.artigo, linha.prova, linha.questao].join("|");
}

/** Valida o texto colado. Retorna a mensagem do problema, ou null se está ok. */
export function validarAlternativaColada(texto: string): string | null {
  if (!texto.trim()) return "Cole o texto da alternativa.";
  return null;
}

/** Define (ou substitui) a alternativa colada da linha, sem mutar o mapa. */
export function definirAlternativaColada(
  mapa: AlternativasColadas,
  chave: string,
  texto: string,
  agora: number = Date.now(),
): AlternativasColadas {
  return { ...mapa, [chave]: { texto: texto.trim(), atualizadoEm: agora } };
}

/** Remove a alternativa colada da linha, sem mutar o mapa. */
export function removerAlternativaColada(
  mapa: AlternativasColadas,
  chave: string,
): AlternativasColadas {
  const { [chave]: _removida, ...resto } = mapa;
  return resto;
}

/** Lê o mapa gravado (JSON), descartando registros malformados. */
export function parseAlternativasColadas(json: string | null): AlternativasColadas {
  if (!json) return {};
  try {
    const valor = JSON.parse(json) as unknown;
    if (!valor || typeof valor !== "object" || Array.isArray(valor)) return {};
    const mapa: AlternativasColadas = {};
    for (const [chave, registro] of Object.entries(valor)) {
      if (
        registro &&
        typeof registro === "object" &&
        typeof (registro as AlternativaColada).texto === "string" &&
        (registro as AlternativaColada).texto.trim() &&
        typeof (registro as AlternativaColada).atualizadoEm === "number"
      ) {
        mapa[chave] = registro as AlternativaColada;
      }
    }
    return mapa;
  } catch {
    return {};
  }
}

export function lerAlternativasColadas(): AlternativasColadas {
  if (typeof window === "undefined") return {};
  return parseAlternativasColadas(window.localStorage.getItem(KEY));
}

function gravarAlternativasColadas(mapa: AlternativasColadas) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(mapa));
  window.dispatchEvent(new Event(EVENTO));
}

/**
 * Salva (ou edita) a alternativa colada da linha. Retorna null quando
 * salvou, ou a mensagem do problema de validação.
 */
export function salvarAlternativaColada(chave: string, texto: string): string | null {
  const problema = validarAlternativaColada(texto);
  if (problema) return problema;
  gravarAlternativasColadas(definirAlternativaColada(lerAlternativasColadas(), chave, texto));
  return null;
}

/** Apaga a alternativa colada da linha (volta a transcrição automática). */
export function apagarAlternativaColada(chave: string) {
  gravarAlternativasColadas(removerAlternativaColada(lerAlternativasColadas(), chave));
}

export type AlternativaExibida = {
  texto: string;
  /** Origem da transcrição automática (exemplo de outra prova); null nas demais. */
  origem: string | null;
  /** true quando o texto foi colado pelo dono (tem prioridade na exibição). */
  colada: boolean;
};

/**
 * O que a célula mostra: o texto colado pelo dono manda; sem ele,
 * vale a transcrição automática do acervo; sem nenhum dos dois, null
 * (a tela mostra "—").
 */
export function alternativaExibida(
  colada: AlternativaColada | undefined,
  automatica: { texto: string; origem: string | null } | null,
): AlternativaExibida | null {
  if (colada?.texto.trim()) return { texto: colada.texto, origem: null, colada: true };
  if (automatica) return { ...automatica, colada: false };
  return null;
}

export function useAlternativasColadas() {
  const [mapa, setMapa] = useState<AlternativasColadas>({});
  useEffect(() => {
    const ler = () => setMapa(lerAlternativasColadas());
    ler();
    window.addEventListener(EVENTO, ler);
    window.addEventListener("storage", ler);
    return () => {
      window.removeEventListener(EVENTO, ler);
      window.removeEventListener("storage", ler);
    };
  }, []);
  return mapa;
}
