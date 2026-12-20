import { useEffect, useState } from "react";

/**
 * Conteúdo alterado pelo dono nas colunas da tabela "Por prova" —
 * pedido dele, 20/12/2026: "Teria uma forma de eu poder alterar e
 * salvar o conteúdo aqui?" (print da linha Escrevente TJ SP 2025 Q52).
 *
 * Vale para as colunas Artigo/Assunto, Comando da questão e O que
 * foi cobrado, nas três bancas (a Alternativa correta já tinha o
 * "Colar alternativa"). O texto alterado por ele tem prioridade na
 * exibição sobre o conteúdo automático; apagar volta o original.
 *
 * Gravadas no aparelho e espelhadas na nuvem da conta pela
 * sincronização (chave "edicoes-por-prova" na tabela estado_estudo),
 * pelo mesmo mecanismo das alternativas coladas — sem SQL manual.
 */
export type CampoPorProva = "artigo-assunto" | "comando" | "o-que-foi-cobrado";

export type EdicaoPorProva = {
  texto: string;
  atualizadoEm: number;
};

/** Mapa "chave da linha|campo" → texto alterado pelo dono. */
export type EdicoesPorProva = Record<string, EdicaoPorProva>;

const KEY = "concurseiro:edicoes-por-prova";
const EVENTO = "edicoes-por-prova:mudou";

/** Chave da edição: a mesma chave estável da linha + o campo editado. */
export function chaveEdicaoPorProva(chaveLinha: string, campo: CampoPorProva): string {
  return `${chaveLinha}|${campo}`;
}

export function validarEdicaoPorProva(texto: string): string | null {
  if (!texto.trim()) return "Escreva o conteúdo da coluna.";
  return null;
}

export function definirEdicaoPorProva(
  mapa: EdicoesPorProva,
  chave: string,
  texto: string,
  agora: number = Date.now(),
): EdicoesPorProva {
  return { ...mapa, [chave]: { texto: texto.trim(), atualizadoEm: agora } };
}

export function removerEdicaoPorProva(mapa: EdicoesPorProva, chave: string): EdicoesPorProva {
  const { [chave]: _removida, ...resto } = mapa;
  return resto;
}

/** Lê o mapa gravado (JSON), descartando registros malformados. */
export function parseEdicoesPorProva(json: string | null): EdicoesPorProva {
  if (!json) return {};
  try {
    const valor = JSON.parse(json) as unknown;
    if (!valor || typeof valor !== "object" || Array.isArray(valor)) return {};
    const mapa: EdicoesPorProva = {};
    for (const [chave, registro] of Object.entries(valor)) {
      if (
        registro &&
        typeof registro === "object" &&
        typeof (registro as EdicaoPorProva).texto === "string" &&
        (registro as EdicaoPorProva).texto.trim() &&
        typeof (registro as EdicaoPorProva).atualizadoEm === "number"
      ) {
        mapa[chave] = registro as EdicaoPorProva;
      }
    }
    return mapa;
  } catch {
    return {};
  }
}

export function lerEdicoesPorProva(): EdicoesPorProva {
  if (typeof window === "undefined") return {};
  return parseEdicoesPorProva(window.localStorage.getItem(KEY));
}

function gravarEdicoesPorProva(mapa: EdicoesPorProva) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(mapa));
  window.dispatchEvent(new Event(EVENTO));
}

/** Salva a alteração da coluna. Retorna null, ou o problema. */
export function salvarEdicaoPorProva(chave: string, texto: string): string | null {
  const problema = validarEdicaoPorProva(texto);
  if (problema) return problema;
  gravarEdicoesPorProva(definirEdicaoPorProva(lerEdicoesPorProva(), chave, texto));
  return null;
}

/** Apaga a alteração (volta o conteúdo original da coluna). */
export function apagarEdicaoPorProva(chave: string) {
  gravarEdicoesPorProva(removerEdicaoPorProva(lerEdicoesPorProva(), chave));
}

/**
 * O que a célula mostra: o texto alterado pelo dono manda; sem ele,
 * vale o conteúdo automático; sem nenhum dos dois, null ("—").
 */
export function textoExibidoPorProva(
  edicao: EdicaoPorProva | undefined,
  original: string | null,
): { texto: string; editado: boolean } | null {
  if (edicao?.texto.trim()) return { texto: edicao.texto, editado: true };
  if (original?.trim()) return { texto: original, editado: false };
  return null;
}

export function useEdicoesPorProva() {
  const [mapa, setMapa] = useState<EdicoesPorProva>({});
  useEffect(() => {
    const ler = () => setMapa(lerEdicoesPorProva());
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
