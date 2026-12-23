import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  CATALOGO_AUDIOS,
  rotuloAudioCatalogo,
  type AudioCatalogo,
} from "@/lib/catalogo-audios";

/**
 * Lista de todos os áudios do sistema, independente de banca
 * (23/12/2026): tocar num item seleciona e o player aparece para ouvir.
 */
export function ListaAudios({ aoFechar }: { aoFechar: () => void }) {
  const [selecionado, setSelecionado] = useState<AudioCatalogo | null>(null);

  return (
    <div
      className="mx-auto max-w-3xl space-y-2 px-4 pt-3"
      aria-label="Todos os áudios do sistema"
    >
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold">
          🎧 Todos os áudios ({CATALOGO_AUDIOS.length})
        </p>
        <Button size="sm" variant="outline" onClick={aoFechar}>
          Fechar
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Todos os áudios do sistema, independente de banca. Toque num áudio
        para selecionar e escutar; a banca de cada um está escrita no item.
      </p>

      {selecionado && (
        <div className="space-y-1 rounded-lg border border-primary bg-primary/5 px-3 py-2">
          <p className="text-sm font-bold">{selecionado.titulo}</p>
          <p className="text-xs text-muted-foreground">
            {rotuloAudioCatalogo(selecionado)}
          </p>
          <audio
            key={selecionado.audio}
            controls
            autoPlay
            preload="metadata"
            src={selecionado.audio}
            className="w-full"
            aria-label={`Ouvir ${selecionado.titulo}`}
          />
        </div>
      )}

      <div className="max-h-[45vh] space-y-1.5 overflow-y-auto pr-1">
        {CATALOGO_AUDIOS.map((item) => {
          const ativo = selecionado?.audio === item.audio;
          return (
            <button
              key={item.audio}
              type="button"
              aria-pressed={ativo}
              onClick={() => setSelecionado(item)}
              className={`block w-full rounded-lg border px-3 py-2 text-left ${
                ativo
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card"
              }`}
            >
              <span className="block text-sm font-bold">{item.titulo}</span>
              <span className="block text-xs text-muted-foreground">
                {rotuloAudioCatalogo(item)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
