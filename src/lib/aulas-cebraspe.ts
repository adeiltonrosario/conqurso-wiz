/** Aulas de áudio da Cebraspe — áudio é da banca (19/12/2026): só nos estudos Cebraspe (Agente e Policial Penal), nunca VUNESP/FCC. Aprovada pelo dono em 19/12/2026. MP3 sobe pelo Chrome dele para public/aulas/. */
export const AULA_CEBRASPE_1 = {
  assunto: "Língua Portuguesa — conectivos e reescrita",
  audio: "/aulas/aula-cebraspe-1-conectivos-e-reescrita-voz-aria.mp3",
  duracaoAudio: "4min46s",
  rotuloVoz: "Ária",
  frase: "Cebraspe: mesmo texto, mesmo valor. Porém opõe, portanto conclui, conquanto concede.",
};
export function ehBancaCebraspe(banca: string | null | undefined): boolean {
  return /cebraspe|cespe/i.test(banca ?? "");
}
