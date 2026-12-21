import { useEffect, useState } from "react";

/**
 * Modelo da tela (21/12/2026): "novo" = menu superior parado, meio
 * rolando, rodapé só de ícones, ☰ com sumário e filtros, inclusão de
 * conteúdo na engrenagem. "atual" = modelo anterior, guardado para
 * voltar se ele não gostar — troca na engrenagem, sem perder nada.
 */
export type ModeloTela = "novo" | "atual";
export const CHAVE_MODELO_TELA = "concurseiro:modelo-tela";
export const EVENTO_MODELO_TELA = "concurseiro:modelo-tela";
/** ☰ do menu superior manda abrir/fechar sumário e filtros da lei. */
export const EVENTO_SUMARIO_FILTROS = "concurseiro:sumario-filtros";

export function lerModeloTela(): ModeloTela {
  try {
    return localStorage.getItem(CHAVE_MODELO_TELA) === "atual" ? "atual" : "novo";
  } catch {
    return "novo";
  }
}

export function definirModeloTela(modelo: ModeloTela): void {
  try {
    localStorage.setItem(CHAVE_MODELO_TELA, modelo);
  } catch {
    /* aparelho cheio: troca vale nesta sessão pelo evento */
  }
  window.dispatchEvent(new CustomEvent(EVENTO_MODELO_TELA, { detail: modelo }));
}

export function useModeloTela(): ModeloTela {
  const [modelo, setModelo] = useState<ModeloTela>(() => lerModeloTela());
  useEffect(() => {
    const aoTrocar = (e: Event) => setModelo((e as CustomEvent<ModeloTela>).detail);
    window.addEventListener(EVENTO_MODELO_TELA, aoTrocar);
    return () => window.removeEventListener(EVENTO_MODELO_TELA, aoTrocar);
  }, []);
  return modelo;
}
