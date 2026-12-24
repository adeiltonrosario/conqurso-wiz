/**
 * Estrutura dos estudos novos igual à do TJ SP (ordem de Adeilton,
 * 19/12/2026: "Essas informações e as questões tem que está como são
 * no tj sp"): 6 partes — Hoje, Leis, Áreas básicas, Redação, Treinar
 * (Questões · Prova · Padrões · Direto ao ponto) e Revisar. Matéria de
 * lei mora em Leis; matéria básica, em Áreas básicas; nunca misturadas.
 */

export type ParteEstudo = "hoje" | "leis" | "basicas" | "redacao" | "treinar" | "revisar";

export const PARTES_ESTUDO: readonly { parte: ParteEstudo; label: string }[] = [
  { parte: "hoje", label: "Hoje" },
  { parte: "leis", label: "Leis" },
  { parte: "basicas", label: "Áreas básicas" },
  { parte: "redacao", label: "Redação" },
  { parte: "treinar", label: "Treinar" },
  { parte: "revisar", label: "Revisar" },
] as const;

export const ABAS_TREINAR_ESTUDO = ["Questões", "Prova", "Padrões", "Direto ao ponto"] as const;
export type AbaTreinarEstudo = (typeof ABAS_TREINAR_ESTUDO)[number];

const BASICAS = [
  "portugues",
  "matematica",
  "raciocinio logico",
  "informatica",
  "atualidades",
  "contabilidade",
  "estatistica",
  "administracao publica",
  "gestao de pessoas",
  "google workspace",
  "sustentabilidade",
  "aspectos historicos",
  // Específicos de TI (cargo 09 FCC) não são lei: Áreas básicas.
  "tecnologia da informacao",
  "administracao e gestao documental",
  "tecnologia e inteligencia artificial",
  "conhecimentos especificos",
];

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Leis × Áreas básicas, como no TJ SP: jurídica em Leis, resto em Áreas básicas. */
export function parteDaMateriaEstudo(materia: string): "leis" | "basicas" {
  const nome = normalizar(materia);
  // Ética é leitura de código/decreto (correção dele, 19/12/2026):
  // mora em Leis, nunca em Áreas básicas. Idem regimento interno.
  if (
    nome.includes("direito") ||
    nome.includes("legislacao") ||
    nome.includes("execucao penal") ||
    nome.includes("etica") ||
    nome.includes("regimento interno")
  )
    return "leis";
  if (BASICAS.some((b) => nome.includes(b))) return "basicas";
  // Direitos Humanos/PcD são leitura de norma (tratado/lei), como em Leis.
  return "leis";
}

/** Estrelas do Top 7 pela posição, igual ao TJ SP: 1º–2º 5★, 3º–4º 4★, 5º–7º 3★. */
export function nivelEstrelaAssunto(indice: number, questoes: number): 5 | 4 | 3 | 2 | 1 {
  if (indice < 2) return 5;
  if (indice < 4) return 4;
  if (indice < 7) return 3;
  return questoes >= 2 ? 2 : 1;
}
