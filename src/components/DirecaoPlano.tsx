/**
 * Direção do estudo — a frase curta no topo de cada página, a partir
 * do plano do dia (decisão do dono, 09/12/2026). O texto vem de
 * `direcao-plano.ts`, com o dia, a fase e a matéria reais do plano —
 * nunca texto fixo genérico quando o dado existe no código.
 */
import { Compass } from "lucide-react";
import {
  direcaoHoje,
  direcaoLeis,
  direcaoRevisar,
  direcaoTreinar,
} from "@/lib/direcao-plano";
import type { DiaPlano } from "@/lib/plano-vunesp";

export type TelaDirecao = "hoje" | "leis" | "treinar" | "revisar";

export function DirecaoPlano({
  tela,
  dia,
  dataIso,
  parteLeitura,
}: {
  tela: TelaDirecao;
  /** Parte aberta da tela de leitura: Leis, Áreas básicas ou Redação. */
  parteLeitura?: "leis" | "basicas" | "redacao" | undefined;
  /** O dia do plano da página (Hoje: o dia tocado no calendário). */
  dia?: DiaPlano | undefined;
  /** A data exibida, quando o dia pode não existir (Hoje). */
  dataIso?: string | undefined;
}) {
  const texto =
    tela === "hoje"
      ? direcaoHoje(dia, dataIso ?? dia?.data ?? "")
      : tela === "leis"
        ? direcaoLeis(dia, parteLeitura)
        : tela === "treinar"
          ? direcaoTreinar(dia)
          : direcaoRevisar();
  return (
    <section
      aria-label="Direção do estudo de hoje"
      className="rounded-xl border border-accent/40 bg-accent/10 p-3"
    >
      <p className="flex items-start gap-2 text-sm leading-relaxed">
        <Compass className="mt-0.5 size-4 shrink-0 text-accent" />
        <span>
          <span className="font-semibold">Para onde ir: </span>
          {texto}
        </span>
      </p>
    </section>
  );
}
