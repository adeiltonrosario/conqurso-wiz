/**
 * Botão "Aulas volante" — ordem do dono (11/12/2026 ~22:29): "As aulas
 * que preciso escutar no volante precisa ser um botão único, dizendo
 * aulas volante do assunto que preciso ouvir."
 *
 * Um botão só, grande, na tela Hoje: "Aulas volante — <assunto do dia>".
 * Um toque toca o áudio da aula do dia (a que `aulaPrimeiro(dia)`
 * retorna), na voz da Ária. Sem navegar, sem menu, sem caçar a aula na
 * tela — uso no volante, dirigindo.
 *
 * Se a aula do dia não tiver áudio (a de gramática, só texto), o botão
 * mostra o assunto e avisa que ainda não há áudio — nada de reprodução
 * falsa.
 */
import type { AulaVunesp } from "./aulas-vunesp";

/** Rótulo do botão único: "Aulas volante — Crase". */
export function rotuloAulasVolante(aula: AulaVunesp): string {
  return `Aulas volante — ${aula.assunto}`;
}

export type AudioVolante = {
  /** Caminho do áudio em `public/aulas/...`. */
  audio: string;
  /** Duração conferida (ex.: "3min50s"). */
  duracaoAudio: string;
  /** Voz que toca: "Aria" (a voz das aulas do lote). */
  rotuloVoz: string;
};

/**
 * O áudio que o botão toca: a voz da Ária da aula do dia. Sem Ária,
 * a primeira voz com áudio. Aula só com texto (vozes vazias) → null,
 * e o botão avisa honestamente que ainda não há áudio.
 */
export function audioAulasVolante(aula: AulaVunesp): AudioVolante | null {
  const voz = aula.vozes.find((v) => v.id === "aria" && v.audio) ?? aula.vozes.find((v) => v.audio);
  if (!voz) return null;
  return { audio: voz.audio, duracaoAudio: voz.duracaoAudio, rotuloVoz: voz.rotulo };
}
