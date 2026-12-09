/**
 * Player do áudio da explicação de uma questão — só aparece quando a
 * questão tem áudio anexado (`audio`). Sem áudio, não renderiza nada:
 * o cartão fica exatamente como antes. O áudio é o da explicação
 * transcrita que já aparece no cartão ("Por quê:" / explicação).
 */
export function AudioExplicacao({
  audio,
  rotulo,
}: {
  /** Caminho do áudio (ex.: "/aulas/..."). Ausente = sem player. */
  audio?: string | undefined;
  rotulo?: string;
}) {
  if (!audio) return null;
  return (
    <div className="mt-2">
      <p className="text-xs font-semibold">{rotulo ?? "Ouça a explicação"}</p>
      <audio controls preload="none" src={audio} className="mt-1 w-full">
        Seu navegador não reproduz áudio.
      </audio>
    </div>
  );
}
