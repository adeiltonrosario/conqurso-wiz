/**
 * Navegação — 6 botões no menu do cabeçalho (aprovado em 14/12/2026):
 * Hoje · Leis · Áreas básicas · Redação · Treinar · Revisar.
 *
 * Nada aqui muda rotas: /trilha, /leis, /questoes, /prova-interativa,
 * /analise-padroes, /revisao, /flashcards, /redacao, /inclusao, / e /auth
 * continuam existindo com as mesmas URLs. Leis, Áreas básicas e Redação
 * são as três partes da rota /leis, separadas pelo parâmetro ?parte=
 * (sem parâmetro, a parte vem da matéria do link ?materia=...; sem
 * matéria, Leis). A tela /redacao (treino) marca o botão Redação.
 * Hoje junta / e /trilha, Treinar junta /questoes, /prova-interativa e
 * /analise-padroes, Revisar junta /revisao, /flashcards e
 * /explicacao-prompt. Incluir não tem botão no menu.
 *
 * O relógio automático (src/lib/tempo-estudo.ts) deriva a atividade da
 * rota e não depende deste mapa: manter a correspondência rota→atividade
 * dele intacta ao mexer aqui.
 */

export type Tela = "hoje" | "leis" | "basicas" | "redacao" | "treinar" | "revisar";

/** Rota principal de cada tela do menu (para onde o item do menu leva). */
export const ROTA_DA_TELA: Record<Tela, string> = {
  hoje: "/trilha",
  leis: "/leis",
  basicas: "/leis",
  redacao: "/leis",
  treinar: "/questoes",
  revisar: "/revisao",
} as const;

/** Parâmetro ?parte= de cada botão que abre uma parte da rota /leis. */
export const PARTE_DA_TELA: Partial<Record<Tela, "leis" | "basicas" | "redacao">> = {
  leis: "leis",
  basicas: "basicas",
  redacao: "redacao",
} as const;

/** Rotas que pertencem a cada tela (para marcar o item ativo no menu). */
export const ROTAS_DA_TELA: Record<Tela, readonly string[]> = {
  hoje: ["/", "/trilha"],
  // /leis é resolvida pela parte (ver telaDaRota), não por esta lista.
  leis: [],
  basicas: [],
  redacao: ["/redacao"],
  treinar: ["/questoes", "/prova-interativa", "/analise-padroes", "/direto-ao-ponto"],
  revisar: ["/revisao", "/flashcards", "/frases-dedo-duro", "/explicacao-prompt"],
} as const;

/**
 * A qual dos 6 botões uma rota pertence — null quando não pertence a
 * nenhum (ex.: /inclusao, /auth). Em /leis, quem decide é a parte:
 * `parte` explícita (?parte=) ou derivada da matéria do link do fluxo
 * (?materia=..., classificada por parteDaMateria no chamador); sem
 * parte, o botão é Leis.
 */
export function telaDaRota(pathname: string, parte?: string | null): Tela | null {
  const [caminho, query] = pathname.split("?");
  const rota = (caminho ?? "").replace(/\/$/, "") || "/";
  if (rota === "/leis") {
    const daQuery = query ? new URLSearchParams(query).get("parte") : null;
    const efetiva = parte ?? daQuery;
    return efetiva === "basicas" || efetiva === "redacao" ? efetiva : "leis";
  }
  for (const [tela, rotas] of Object.entries(ROTAS_DA_TELA)) {
    if (rotas.includes(rota)) return tela as Tela;
  }
  return null;
}

export type AbaGrupo = { to: string; label: string };

/** Abas dentro de Treinar: Questões, Prova, Padrões e Direto ao ponto. */
export const ABAS_TREINAR: readonly AbaGrupo[] = [
  { to: "/questoes", label: "Questões" },
  { to: "/prova-interativa", label: "Prova" },
  { to: "/analise-padroes", label: "Padrões" },
  { to: "/direto-ao-ponto", label: "Direto ao ponto" },
] as const;

/** Abas dentro de Revisar: Revisão espaçada, Cards e Explicação prompt são a mesma tela. */
export const ABAS_REVISAR: readonly AbaGrupo[] = [
  { to: "/revisao", label: "Revisão" },
  { to: "/flashcards", label: "Cards" },
  { to: "/frases-dedo-duro", label: "👉 Frases do dedo-duro" },
  { to: "/explicacao-prompt", label: "Explicação prompt" },
] as const;
