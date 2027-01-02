/**
 * Relevância do cartão × tabela Por prova (ordem do dono, 02/01/2027):
 * os dois números batem ou a diferença é explicada na tela com o
 * motivo exato. Nunca número sem origem.
 */
export function textoQuestoes(n: number): string {
  return n === 1 ? "1 questão" : `${n} questões`;
}

/**
 * Nota da diferença entre o total contado (relevância) e as linhas da
 * tabela Por prova. Null quando batem.
 * - Tabela menor: questão contada sem ligação individual/texto exato
 *   no acervo fica fora da tabela, nomeada pela contagem.
 * - Tabela maior: linha citada além do total contado é origem extra
 *   rotulada, não entra na relevância da banca.
 */
export function notaDiferencaRelevancia(
  contadas: number,
  linhasTabela: number,
  banca?: string,
): string | null {
  if (contadas === linhasTabela) return null;
  const daBanca = banca ? ` da banca ${banca}` : "";
  if (linhasTabela < contadas) {
    const fora = contadas - linhasTabela;
    return (
      `A tabela lista ${textoQuestoes(linhasTabela)} com texto/ligação individual no acervo; ` +
      `a relevância conta ${textoQuestoes(contadas)}${daBanca}. ` +
      `${textoQuestoes(fora)} contada${fora === 1 ? "" : "s"} sem texto exato ligado uma a uma ` +
      `fica${fora === 1 ? "" : "m"} fora da tabela — lacuna nomeada, nada inventado.`
    );
  }
  const extra = linhasTabela - contadas;
  return (
    `A tabela lista ${textoQuestoes(linhasTabela)} citadas; a relevância conta ` +
    `${textoQuestoes(contadas)}${daBanca}. ${textoQuestoes(extra)} citada${extra === 1 ? "" : "s"} ` +
    `além do total contado não entra${extra === 1 ? "" : "m"} na relevância${daBanca}.`
  );
}
