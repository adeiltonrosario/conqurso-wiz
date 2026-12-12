import { useRef, useState } from "react";
import { Pause, Play, VolumeX } from "lucide-react";
import type { AulaVunesp } from "@/lib/aulas-vunesp";
import { audioAulasVolante, rotuloAulasVolante } from "@/lib/aulas-volante";

/**
 * Botão único "Aulas volante — <assunto do dia>" (ordem do dono,
 * 11/12/2026): alvo de toque grande, um toque toca o áudio da aula do
 * dia na voz da Ária, outro toque pausa. Sem navegar, sem menu — uso
 * no volante. Não substitui o cartão da aula, que continua abaixo com
 * o texto completo e a troca de voz.
 *
 * Aula do dia sem áudio (a de gramática, só texto): o botão mostra o
 * assunto e avisa que ainda não há áudio — nada de reprodução falsa.
 */
export function BotaoAulasVolante({ aula }: { aula: AulaVunesp }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [tocando, setTocando] = useState(false);
  const audio = audioAulasVolante(aula);
  const rotulo = rotuloAulasVolante(aula);

  if (!audio) {
    return (
      <div
        className="flex min-h-16 w-full items-center gap-3 rounded-xl border border-border bg-secondary/60 px-4 py-3 text-left"
        aria-label={`${rotulo} — áudio ainda não gravado`}
      >
        <VolumeX className="size-7 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold leading-tight">{rotulo}</span>
          <span className="block text-sm text-muted-foreground">
            Áudio ainda não gravado — por enquanto, só o texto da aula abaixo.
          </span>
        </span>
      </div>
    );
  }

  function alternar() {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={alternar}
        aria-pressed={tocando}
        aria-label={
          tocando
            ? `Pausar ${rotulo}`
            : `Ouvir ${rotulo} (${audio.rotuloVoz}, ${audio.duracaoAudio})`
        }
        className="flex min-h-16 w-full items-center gap-3 rounded-xl border border-accent bg-accent px-4 py-3 text-left text-accent-foreground shadow-card active:opacity-90"
      >
        {tocando ? <Pause className="size-8 shrink-0" /> : <Play className="size-8 shrink-0" />}
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-bold leading-tight">{rotulo}</span>
          <span className="block text-sm opacity-90">
            {tocando ? "Tocando — toque para pausar" : `Um toque e ouve no volante`} ·{" "}
            {audio.rotuloVoz} · {audio.duracaoAudio}
          </span>
        </span>
      </button>
      <audio
        ref={audioRef}
        preload="none"
        src={audio.audio}
        onPlay={() => setTocando(true)}
        onPause={() => setTocando(false)}
        onEnded={() => setTocando(false)}
      >
        Seu navegador não reproduz áudio.
      </audio>
    </>
  );
}
