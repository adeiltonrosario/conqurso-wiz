import { lerAnotacoes, salvarAnotacao } from "./anotacoes-lei";

/**
 * Anotação da tela aberta (lápis do rodapé, 21/12/2026): uma nota por
 * tela (rota + busca), gravada no mesmo registro sincronizado das
 * explicações de artigo (chave "anotacoes" na nuvem da conta), com
 * prefixo próprio para nunca misturar com artigo nem estrela.
 */
export const PREFIXO_ANOTACAO_TELA = "tela:";

export function chaveAnotacaoTela(
  pathname: string,
  busca: Record<string, unknown> = {},
): string {
  const pares = Object.entries(busca)
    .filter(([, valor]) => valor !== undefined && valor !== null && valor !== "")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([chave, valor]) => `${chave}=${String(valor)}`);
  return `${PREFIXO_ANOTACAO_TELA}${pathname}${pares.length ? `?${pares.join("&")}` : ""}`;
}

export function textoAnotacaoTela(chave: string): string {
  return lerAnotacoes()[chave]?.texto ?? "";
}

/** Salva (ou apaga, com texto vazio). Devolve o problema, se houver. */
export function salvarAnotacaoTela(
  chave: string,
  texto: string,
  tituloTela: string,
): string | null {
  try {
    salvarAnotacao(chave, {
      texto,
      lei: "Anotação da tela",
      referencia: tituloTela,
    });
    return null;
  } catch {
    return "Não consegui salvar: o armazenamento do aparelho está cheio.";
  }
}
