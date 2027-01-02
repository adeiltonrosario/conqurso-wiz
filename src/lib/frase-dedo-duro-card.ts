import type { CardArtigo } from "./flashcards-artigos";
import { chaveFraseDedoDuro, fraseConferida } from "./frase-dedo-duro";
import { chaveDedoDuroAssunto, dedoDuroAssuntoConferido } from "./frase-dedo-duro-basicas";

/**
 * Frase do dedo-duro no topo de todo flashcard com imagem
 * (desenho aprovado pelo dono em 02/01/2027): faixa amarela sempre
 * visível acima da imagem, com a MESMA frase viva do artigo na lei
 * ou do assunto na área básica. Editar no card salva com selo
 * "(alterado pelo senhor)" na mesma chave do artigo/assunto e
 * reflete nos dois lugares; restaurar padrão volta o original nos
 * dois sem ressuscitar. Card sem frase montada mostra o espaço
 * tracejado nomeado no topo, tocar para escrever. Nenhuma imagem é
 * regenerada e a pena continua na imagem. Tocar não chama IA nem
 * gasta crédito.
 *
 * Casamento por identidade: o sufixo do id do card nomeia a lei
 * (cp ≠ cpp ≠ cpc; 9.099 civil ≠ penal pela matéria do card) e a
 * referência do card nomeia o artigo — card de inciso usa a frase
 * do artigo, como na leitura da lei.
 */

export type IdentidadeFraseCard =
  | { tipo: "lei"; materia: string; lei: string; referencia: string }
  | { tipo: "assunto"; banca: string; materia: string; assunto: string };

const LEI_POR_SUFIXO: Record<string, { materia: string; lei: string }> = {
  cp: { materia: "Direito Penal", lei: "Código Penal (DL 2.848/1940)" },
  cpp: { materia: "Direito Processual Penal", lei: "Código de Processo Penal (DL 3.689/1941)" },
  cpc: { materia: "Direito Processual Civil", lei: "Código de Processo Civil (Lei 13.105/2015)" },
  cf: { materia: "Direito Constitucional", lei: "Constituição Federal" },
  "lei-8429": { materia: "Direito Administrativo", lei: "Lei 8.429/1992" },
  "lei-10261": { materia: "Direito Administrativo", lei: "Lei 10.261/1968" },
  "lei-12153": { materia: "Direito Processual Civil", lei: "Lei 12.153/2009" },
  "lei-13146": { materia: "Estatuto da Pessoa com Deficiência", lei: "Lei 13.146/2015" },
  "normas-corregedoria": {
    materia: "Legislação Interna",
    lei: "Normas da Corregedoria Geral da Justiça (TJSP)",
  },
  "resolucao-963-2025": {
    materia: "Legislação Interna",
    lei: "Resolução TJSP nº 963/2025 (eproc)",
  },
};

/** Identidade lei+artigo (ou matéria+assunto) do card, sem vazar entre leis vizinhas. */
export function identidadeFraseDoCard(card: CardArtigo): IdentidadeFraseCard {
  const materia = card.materia ?? "Direito Penal";
  if (card.id.startsWith("atualidades-")) {
    // Card de tema das Áreas básicas: a frase é a do assunto VUNESP.
    return { tipo: "assunto", banca: "VUNESP", materia, assunto: card.artigo };
  }
  if (card.id.endsWith("-lei-9099")) {
    // Lei separada: civil ≠ penal, quem decide é a matéria do card.
    return { tipo: "lei", materia, lei: "Lei 9.099/1995", referencia: card.artigo };
  }
  for (const [sufixo, identidade] of Object.entries(LEI_POR_SUFIXO)) {
    if (card.id.endsWith(`-${sufixo}`)) {
      return { tipo: "lei", ...identidade, referencia: card.artigo };
    }
  }
  // Card fora do mapa: lacuna nomeada com identidade própria, nada herdado.
  return { tipo: "lei", materia, lei: card.artigo, referencia: card.artigo };
}

/** Frase montada do card, ou null (lacuna nomeada no topo). */
export function fraseConferidaDoCard(card: CardArtigo): string | null {
  const identidade = identidadeFraseDoCard(card);
  return identidade.tipo === "lei"
    ? fraseConferida(identidade.materia, identidade.lei, identidade.referencia)
    : (dedoDuroAssuntoConferido(identidade.banca, identidade.materia, identidade.assunto)?.frase ??
        null);
}

/**
 * Chave da alteração do dono: a MESMA do artigo na lei ou do
 * assunto na área básica — editar no card muda a lei/básica e
 * vice-versa, restaurar volta o padrão nos dois.
 */
export function chaveFraseDoCard(card: CardArtigo): string {
  const identidade = identidadeFraseDoCard(card);
  return identidade.tipo === "lei"
    ? chaveFraseDedoDuro(identidade.materia, identidade.lei, identidade.referencia)
    : chaveDedoDuroAssunto(identidade.banca, identidade.materia, identidade.assunto, "frase");
}

/** Cobertura para relatório/teste: cards com frase e lacunas, por matéria. */
export function coberturaFraseCards(cards: CardArtigo[]): {
  total: number;
  comFrase: number;
  lacuna: number;
  porMateria: Record<string, { total: number; comFrase: number; lacuna: number }>;
} {
  const porMateria: Record<string, { total: number; comFrase: number; lacuna: number }> = {};
  let comFrase = 0;
  for (const card of cards) {
    const materia = card.materia ?? "Direito Penal";
    const grupo = (porMateria[materia] ??= { total: 0, comFrase: 0, lacuna: 0 });
    grupo.total += 1;
    if (fraseConferidaDoCard(card)) {
      grupo.comFrase += 1;
      comFrase += 1;
    } else {
      grupo.lacuna += 1;
    }
  }
  return { total: cards.length, comFrase, lacuna: cards.length - comFrase, porMateria };
}
