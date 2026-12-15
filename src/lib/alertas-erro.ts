import { useEffect, useState } from "react";

/**
 * Alerta do erro — pedido do dono, 14/12/2026: depois de responder a
 * questão e dizer o motivo do erro ("Qual foi a peladinha da questão
 * que você errou? Onde você deveria ter olhado?"), essa informação
 * aparece ACIMA da questão como alerta para ele lembrar, quando a
 * questão reaparecer (variantes do par, fixação de 3 dias, revisão).
 *
 * Gravados no aparelho e espelhados na nuvem da conta pela
 * sincronização (chave "alertas-erro" na tabela estado_estudo), pelo
 * mesmo mecanismo das "Respostas da IA para estudar" e das
 * alternativas coladas — sem SQL manual.
 */
export type AlertaErro = {
  /** A peladinha / motivo do erro, nas palavras dele. */
  peladinha: string;
  /** Onde ele deveria ter olhado. */
  ondeOlhar: string;
  atualizadoEm: number;
};

/** Mapa chave da questão → alerta do erro. */
export type AlertasErro = Record<string, AlertaErro>;

const KEY = "concurseiro:alertas-erro";
const EVENTO = "alertas-erro:mudou";

/**
 * Chave estável da questão do par: deck + par + questão, SEM a versão —
 * a original e as variantes compartilham o mesmo alerta, porque a
 * peladinha é a mesma. Ex.: "par-f1:1:Q1".
 */
export function chaveAlertaPar(prefixoDeck: string, parId: number, questaoId: string): string {
  return `${prefixoDeck}:${parId}:${questaoId}`;
}

/**
 * Chave estável a partir do id da questão (questões soltas e revisão).
 * Questão de par registrada na revisão tem id "par-f1:1:Q1-a" (versão
 * variante): a chave tira o sufixo da versão e volta a ser a do par,
 * para o alerta aparecer também na revisão. Sem id, usa o enunciado
 * normalizado — a mesma questão reaparece com o mesmo texto.
 */
export function chaveAlertaQuestao(id: string | undefined, enunciado?: string): string {
  const limpo = (id ?? "").trim();
  const par = limpo.match(/^(par-[^:]+:\d+:[^:]+?)(?:-[a-e])?$/i);
  if (par) return par[1]!;
  if (limpo) return `q:${limpo}`;
  const texto = (enunciado ?? "").trim().toLowerCase().replace(/\s+/g, " ").slice(0, 160);
  return `q:texto:${texto}`;
}

/** Valida o alerta. Retorna a mensagem do problema, ou null se está ok. */
export function validarAlertaErro(peladinha: string, ondeOlhar: string): string | null {
  if (!peladinha.trim() && !ondeOlhar.trim()) {
    return "Escreva qual foi a peladinha ou onde você deveria ter olhado.";
  }
  return null;
}

/** Define (ou substitui) o alerta da questão, sem mutar o mapa. */
export function definirAlertaErro(
  mapa: AlertasErro,
  chave: string,
  peladinha: string,
  ondeOlhar: string,
  agora: number = Date.now(),
): AlertasErro {
  return {
    ...mapa,
    [chave]: { peladinha: peladinha.trim(), ondeOlhar: ondeOlhar.trim(), atualizadoEm: agora },
  };
}

/** Remove o alerta da questão, sem mutar o mapa. */
export function removerAlertaErro(mapa: AlertasErro, chave: string): AlertasErro {
  const { [chave]: _removido, ...resto } = mapa;
  return resto;
}

/** Lê o mapa gravado (JSON), descartando registros malformados. */
export function parseAlertasErro(json: string | null): AlertasErro {
  if (!json) return {};
  try {
    const valor = JSON.parse(json) as unknown;
    if (!valor || typeof valor !== "object" || Array.isArray(valor)) return {};
    const mapa: AlertasErro = {};
    for (const [chave, registro] of Object.entries(valor)) {
      if (
        registro &&
        typeof registro === "object" &&
        typeof (registro as AlertaErro).peladinha === "string" &&
        typeof (registro as AlertaErro).ondeOlhar === "string" &&
        ((registro as AlertaErro).peladinha.trim() ||
          (registro as AlertaErro).ondeOlhar.trim()) &&
        typeof (registro as AlertaErro).atualizadoEm === "number"
      ) {
        mapa[chave] = registro as AlertaErro;
      }
    }
    return mapa;
  } catch {
    return {};
  }
}

/**
 * Texto do alerta que aparece acima da questão:
 * "⚠️ Da última vez: [peladinha]. Olhe aqui: [onde olhar]."
 * Parte vazia não entra.
 */
export function textoAlertaErro(alerta: AlertaErro | undefined): string | null {
  if (!alerta) return null;
  const partes: string[] = [];
  if (alerta.peladinha.trim()) partes.push(`Da última vez: ${alerta.peladinha.trim()}`);
  if (alerta.ondeOlhar.trim()) partes.push(`Olhe aqui: ${alerta.ondeOlhar.trim()}`);
  if (partes.length === 0) return null;
  return `⚠️ ${partes.join(". ")}.`;
}

export function lerAlertasErro(): AlertasErro {
  if (typeof window === "undefined") return {};
  return parseAlertasErro(window.localStorage.getItem(KEY));
}

function gravarAlertasErro(mapa: AlertasErro) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(mapa));
  window.dispatchEvent(new Event(EVENTO));
}

/**
 * Salva (ou edita) o alerta da questão. Retorna null quando salvou,
 * ou a mensagem do problema de validação.
 */
export function salvarAlertaErro(
  chave: string,
  peladinha: string,
  ondeOlhar: string,
): string | null {
  const problema = validarAlertaErro(peladinha, ondeOlhar);
  if (problema) return problema;
  gravarAlertasErro(definirAlertaErro(lerAlertasErro(), chave, peladinha, ondeOlhar));
  return null;
}

/** Apaga o alerta da questão. */
export function apagarAlertaErro(chave: string) {
  gravarAlertasErro(removerAlertaErro(lerAlertasErro(), chave));
}

export function useAlertasErro() {
  const [mapa, setMapa] = useState<AlertasErro>({});
  useEffect(() => {
    const ler = () => setMapa(lerAlertasErro());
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
