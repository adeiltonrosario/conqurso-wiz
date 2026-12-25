import { useEffect, useMemo, useState } from "react";
import { useAcervo } from "@/lib/acervo";
import { corrigirAssuntoMisturado } from "@/lib/assunto-canonico";
import { useEdital } from "@/lib/edital";
import {
  daCadernoMuse,
  daCadernoMuse2,
  daCadernoMuse3,
  daCadernoMuse4,
  daCadernoMuse5,
  daCadastrada,
  questoesDosPares,
  semEnunciadoRepetido,
} from "@/lib/prova-local";
import { questoesTreinaveis } from "@/lib/caderno-muse";
import { questoesTreinaveis2 } from "@/lib/caderno-muse-2";
import { questoesTreinaveis3 } from "@/lib/caderno-muse-3";
import { questoesTreinaveis4 } from "@/lib/caderno-muse-4";
import { questoesTreinaveis5 } from "@/lib/caderno-muse-5";
import type { EstudoEdital } from "@/lib/plano-edital";
import { questaoRealParaRevisao } from "@/lib/revisao";
import type { Questao } from "@/lib/ai.functions";
import { ehEstudoPcPeAgente, ehEstudoPolicialPenal } from "@/lib/analise-cebraspe";
import { cargoFccDoAcervo } from "@/lib/analise-trt";
import { ehEstudoPgeBaAssistente } from "@/lib/analise-pge-ba";
import { questoesPgeBaAssistente } from "@/lib/questoes-pge-ba";

export type QuestaoJsonAcervo = {
  id: string;
  prova: string;
  ano: number;
  cargo: string;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
};

/**
 * Acervo real da banca do estudo ativo (null = carregando estudo).
 * TJ SP (estudo null): mesma fonte do Direto ao ponto. Outros
 * estudos: só questões reais da banca dele, nunca de outra banca.
 */
export function usePoolEstudoAtivo(estudo: EstudoEdital | null): Questao[] | null {
  const { acervo } = useAcervo();
  const { edital } = useEdital();
  const [poolEstudo, setPoolEstudo] = useState<Questao[] | null>(null);

  const poolVunesp = useMemo(() => {
    if (estudo) return [];
    const mapa = new Map<string, Questao>();
    for (const q of acervo.extraidas) mapa.set(q.id, q);
    for (const q of acervo.questoes) {
      const convertida = daCadastrada(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis()) {
      const c = daCadernoMuse(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis2()) {
      const c = daCadernoMuse2(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis3()) {
      const c = daCadernoMuse3(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis4()) {
      const c = daCadernoMuse4(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis5()) {
      const c = daCadernoMuse5(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesDosPares(edital)) {
      if (!mapa.has(q.id)) mapa.set(q.id, q);
    }
    return semEnunciadoRepetido(Array.from(mapa.values()).map(corrigirAssuntoMisturado));
  }, [estudo, acervo.extraidas, acervo.questoes, edital]);

  useEffect(() => {
    if (!estudo) return;
    let vivo = true;
    const converter = (qs: QuestaoJsonAcervo[], banca: string) =>
      qs.map((q) => questaoRealParaRevisao(q, banca, estudo.id));
    (async () => {
      let pool: Questao[] = [];
      if (ehEstudoPgeBaAssistente(estudo)) {
        const [anterior, acervoFcc] = await Promise.all([
          import("@/lib/questoes-pge-ba-2013.json"),
          import("@/lib/questoes-trt.json"),
        ]);
        pool = converter(
          [
            ...(anterior.default as QuestaoJsonAcervo[]),
            ...questoesPgeBaAssistente(acervoFcc.default as never),
          ] as QuestaoJsonAcervo[],
          "FCC",
        );
      } else if (cargoFccDoAcervo(estudo)) {
        const cargoFcc = cargoFccDoAcervo(estudo);
        const cargoAcervo =
          cargoFcc === "01"
            ? "Analista Judiciário"
            : cargoFcc === "09"
              ? "Técnico TI"
              : "Técnico Administrativo";
        const todas = (await import("@/lib/questoes-trt.json")).default as QuestaoJsonAcervo[];
        pool = converter(
          todas.filter((q) => q.cargo === cargoAcervo),
          "FCC",
        );
      } else if (ehEstudoPcPeAgente(estudo) || ehEstudoPolicialPenal(estudo)) {
        const modulo = ehEstudoPcPeAgente(estudo)
          ? await import("@/lib/questoes-cebraspe-agente.json")
          : await import("@/lib/questoes-cebraspe-penal.json");
        pool = converter(modulo.default as QuestaoJsonAcervo[], "Cebraspe");
      }
      if (vivo) setPoolEstudo(pool);
    })();
    return () => {
      vivo = false;
    };
  }, [estudo]);

  return estudo ? poolEstudo : poolVunesp;
}
