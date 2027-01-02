/**
 * Área "Frases do dedo-duro" (Revisar, desenho aprovado pelo dono
 * em 02/01/2027): só as frases, uma por linha, por matéria e banca
 * do estudo ativo. LÊ DA MESMA FONTE VIVA das faixas — leis de
 * frase-dedo-duro.ts, básicas de frase-dedo-duro-basicas.ts,
 * lacunas dos cards de artigo — nunca cópia nem lista paralela:
 * frase criada ou editada entra aqui sozinha, e editar aqui usa a
 * mesma chave do artigo/assunto/card (selo "(alterado pelo
 * senhor)", restaurar sem ressuscitar).
 *
 * Regra do edital (02/01/2027): comum entra se o assunto está no
 * edital do cargo; estrela/cobrado são da banca, a frase é do
 * artigo/assunto. Básica de outra banca não herda frase da VUNESP:
 * lacuna nomeada.
 */
import { catalogoFrasesLeis, chaveFraseDedoDuro } from "./frase-dedo-duro";
import {
  DEDO_DURO_BASICAS_VUNESP,
  chaveDedoDuroAssunto,
  type DedoDuroAssunto,
} from "./frase-dedo-duro-basicas";
import { CARDS_ARTIGOS, type CardArtigo } from "./flashcards-artigos";
import { chaveFraseDoCard, fraseConferidaDoCard } from "./frase-dedo-duro-card";

export type ItemFraseArea = {
  id: string;
  /** "Art. 293" ou nome do assunto. */
  rotulo: string;
  /** Frase montada, ou null = lacuna nomeada editável. */
  conferida: string | null;
  /** Mesma chave da faixa no artigo/assunto/card. */
  chave: string;
  materia: string;
  parte: "leis" | "basicas";
};

export type GrupoFraseArea = {
  id: string;
  materia: string;
  /** Lei separada continua separada dentro da matéria. */
  lei?: string;
  parte: "leis" | "basicas";
  itens: ItemFraseArea[];
};

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

const MATERIA_BASICA_NOME: Record<string, string> = {
  "lingua portuguesa": "Língua Portuguesa",
  matematica: "Matemática",
  "nocoes de informatica": "Noções de Informática",
  "raciocinio logico": "Raciocínio Lógico",
  atualidades: "Atualidades",
};

const titulo = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export type FontesFrasesArea = {
  leis: {
    materiaNome: string;
    leiCatalogo: string;
    itens: { artigo: string; frase: string }[];
  }[];
  basicas: Record<string, Record<string, DedoDuroAssunto>>;
  cards: CardArtigo[];
};

/** Fontes vivas do aplicativo (padrão); teste injeta fonte simulada. */
export function fontesVivasFrasesArea(): FontesFrasesArea {
  return {
    leis: catalogoFrasesLeis(),
    basicas: DEDO_DURO_BASICAS_VUNESP,
    cards: CARDS_ARTIGOS,
  };
}

/**
 * Grupos da área para a banca do estudo ativo.
 * - Leis: todas as frases montadas das leis comuns (a frase é do
 *   artigo; quem filtra pelo edital é a tela, pela matéria).
 * - Básicas: só VUNESP tem frase montada; outra banca devolve
 *   nenhum grupo básico (a tela mostra a lacuna nomeada).
 * - Lacunas: matérias de card sem frase montada (Legislação
 *   Interna, Lei 13.146) entram como grupo de lacunas editáveis,
 *   um item por artigo, na mesma chave do card.
 */
export function gruposFrasesArea(
  banca: string,
  fontes: FontesFrasesArea = fontesVivasFrasesArea(),
): GrupoFraseArea[] {
  const grupos: GrupoFraseArea[] = [];

  for (const entrada of fontes.leis) {
    grupos.push({
      id: `lei|${norm(entrada.materiaNome)}|${norm(entrada.leiCatalogo)}`,
      materia: entrada.materiaNome,
      lei: entrada.leiCatalogo,
      parte: "leis",
      itens: entrada.itens.map(({ artigo, frase }) => ({
        id: `${norm(entrada.leiCatalogo)}|${artigo}`,
        rotulo: `Art. ${artigo}`,
        conferida: frase,
        chave: chaveFraseDedoDuro(entrada.materiaNome, entrada.leiCatalogo, artigo),
        materia: entrada.materiaNome,
        parte: "leis" as const,
      })),
    });
  }

  if (norm(banca).includes("vunesp")) {
    for (const [materiaChave, assuntos] of Object.entries(fontes.basicas)) {
      const materia = MATERIA_BASICA_NOME[materiaChave] ?? titulo(materiaChave);
      grupos.push({
        id: `basica|${materiaChave}`,
        materia,
        parte: "basicas",
        itens: Object.entries(assuntos).map(([assunto, item]) => ({
          id: `${materiaChave}|${assunto}`,
          rotulo: titulo(assunto),
          conferida: item.frase,
          chave: chaveDedoDuroAssunto("VUNESP", materia, assunto, "frase"),
          materia,
          parte: "basicas" as const,
        })),
      });
    }
  }

  // Lacunas nomeadas: card de artigo sem frase montada, agrupado
  // pela matéria, um item por artigo (inciso usa a frase do artigo).
  const lacunas = new Map<string, GrupoFraseArea>();
  const vistos = new Set<string>();
  for (const card of fontes.cards) {
    if (fraseConferidaDoCard(card)) continue;
    const materia = card.materia ?? "Direito Penal";
    const chave = chaveFraseDoCard(card);
    if (vistos.has(chave)) continue;
    vistos.add(chave);
    const grupo =
      lacunas.get(norm(materia)) ??
      ({
        id: `lacuna|${norm(materia)}`,
        materia,
        parte: "leis" as const,
        itens: [],
      } satisfies GrupoFraseArea);
    grupo.itens.push({
      id: `lacuna|${chave}`,
      rotulo: card.artigo,
      conferida: null,
      chave,
      materia,
      parte: "leis",
    });
    lacunas.set(norm(materia), grupo);
  }
  grupos.push(...lacunas.values());

  return grupos;
}

/** Total de frases montadas (lacuna não conta como frase). */
export function totalFrasesMontadas(grupos: GrupoFraseArea[]): number {
  return grupos.reduce(
    (soma, g) => soma + g.itens.filter((i) => i.conferida).length,
    0,
  );
}
