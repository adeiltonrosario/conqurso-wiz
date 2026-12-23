import { AULA_CEBRASPE_1 } from "@/lib/aulas-cebraspe";
import { AULAS_VUNESP } from "@/lib/aulas-vunesp";
import {
  AUDIO_MODELO_UNIVERSAL,
  AUDIO_ROUPA_DE_TRIBUNAL,
} from "@/lib/guias-redacao";

/**
 * Catálogo único de áudios do sistema (23/12/2026).
 *
 * O botão de áudio mostra TODOS os áudios cadastrados, independente da
 * banca/estudo ativo, para o senhor selecionar e escutar. A banca de cada
 * áudio continua escrita no item, para não confundir uma aula com outra.
 */
export type AudioCatalogo = {
  /** Caminho público do MP3; também é a identidade única do item. */
  audio: string;
  titulo: string;
  banca: string;
  materia: string;
  voz: string;
  duracaoAudio: string;
};

function montarCatalogoAudios(): AudioCatalogo[] {
  const porAudio = new Map<string, AudioCatalogo>();
  const adicionar = (item: AudioCatalogo) => {
    if (!item.audio || porAudio.has(item.audio)) return;
    porAudio.set(item.audio, item);
  };

  for (const aula of AULAS_VUNESP) {
    for (const voz of aula.vozes) {
      adicionar({
        audio: voz.audio,
        titulo: aula.assunto,
        banca: "VUNESP",
        materia: aula.materia,
        voz: voz.rotulo,
        duracaoAudio: voz.duracaoAudio,
      });
    }
    // Compatibilidade: aula com áudio padrão e sem lista de vozes.
    if (aula.vozes.length === 0 && aula.audio) {
      adicionar({
        audio: aula.audio,
        titulo: aula.assunto,
        banca: "VUNESP",
        materia: aula.materia,
        voz: "",
        duracaoAudio: aula.duracaoAudio,
      });
    }
    if (aula.leituraTexto?.audio) {
      adicionar({
        audio: aula.leituraTexto.audio,
        titulo: `Leitura do texto — ${aula.leituraTexto.titulo}`,
        banca: "VUNESP",
        materia: aula.materia,
        voz: aula.leituraTexto.voz ?? "",
        duracaoAudio: aula.leituraTexto.duracaoAudio ?? "",
      });
    }
    if (aula.comoCheguei?.audio) {
      adicionar({
        audio: aula.comoCheguei.audio,
        titulo: `Como cheguei à resposta — ${aula.assunto}`,
        banca: "VUNESP",
        materia: aula.materia,
        voz: aula.comoCheguei.voz ?? "",
        duracaoAudio: aula.comoCheguei.duracaoAudio ?? "",
      });
    }
  }

  adicionar({
    audio: AULA_CEBRASPE_1.audio,
    titulo: AULA_CEBRASPE_1.assunto,
    banca: "Cebraspe",
    materia: "Língua Portuguesa",
    voz: AULA_CEBRASPE_1.rotuloVoz,
    duracaoAudio: AULA_CEBRASPE_1.duracaoAudio,
  });

  for (const aula of [AUDIO_MODELO_UNIVERSAL, AUDIO_ROUPA_DE_TRIBUNAL]) {
    adicionar({
      audio: aula.audio,
      titulo: `Redação — ${aula.titulo}`,
      banca: "Redação",
      materia: "Redação",
      voz: "Ária",
      duracaoAudio: aula.duracao,
    });
  }

  return [...porAudio.values()];
}

export const CATALOGO_AUDIOS: AudioCatalogo[] = montarCatalogoAudios();

export function rotuloAudioCatalogo(item: AudioCatalogo): string {
  return [item.banca, item.materia, item.voz, item.duracaoAudio]
    .filter(Boolean)
    .join(" · ");
}
