/**
 * Identificador da build e aviso de versão nova.
 *
 * O caso que motivou (diagnóstico de 09/12/2026): o conteúdo do dia
 * mudou entre carregamentos porque a primeira carga era um pacote
 * JavaScript velho em cache. Para não servir o velho em silêncio, a
 * build grava um id em dois lugares — dentro do pacote (`__BUILD_ID__`,
 * via `vite.config.ts`) e em `/build.json` (via `scripts/build-id.mjs`).
 * O app busca o `/build.json` sem usar o cache e compara: quando o
 * servidor já serve outra build, aparece "Nova versão disponível —
 * recarregar". Sem rede ou sem `build.json` (ex.: desenvolvimento),
 * não aparece nada.
 */

/** O id embutido neste pacote; "dev" quando a build não gravou um. */
export const BUILD_ID: string =
  typeof __BUILD_ID__ !== "undefined" && __BUILD_ID__ ? __BUILD_ID__ : "dev";

/** Puro: a versão servida é diferente da versão que está rodando? */
export function ehVersaoDiferente(servida: string | null | undefined, atual: string): boolean {
  if (!servida || !atual) return false;
  if (atual === "dev") return false;
  return servida !== atual;
}

/** A versão que o servidor está servindo agora (sem usar o cache). */
export async function buscarVersaoServida(): Promise<string | null> {
  try {
    const resposta = await fetch("/build.json", { cache: "no-store" });
    if (!resposta.ok) return null;
    const dados = (await resposta.json()) as { buildId?: unknown };
    return typeof dados.buildId === "string" && dados.buildId ? dados.buildId : null;
  } catch {
    return null;
  }
}

/** Há uma versão nova no servidor? Sem rede ou sem build.json, é false. */
export async function haVersaoNova(): Promise<boolean> {
  const servida = await buscarVersaoServida();
  return ehVersaoDiferente(servida, BUILD_ID);
}
