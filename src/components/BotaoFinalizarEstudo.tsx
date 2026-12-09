/**
 * Botão "Finalizar estudo" — vermelho, no fim de cada página (Hoje,
 * Leis, Treinar e Revisar), decisão do dono, 09/12/2026.
 *
 * Ao tocar, marca o estudo do dia de hoje como feito — todos os blocos
 * do dia, no mesmo registro de concluídos do plano que o "Continuar de
 * onde parou" e o Painel usam. O botão passa a mostrar "Realizado" em
 * verde claro com letra escura; tocar de novo desmarca o dia inteiro.
 * Marca só o dia de hoje, não a matéria inteira. Em dia de descanso,
 * no dia da prova ou fora do período do plano, o botão não marca nada
 * e diz isso (desativado).
 */
import {
  blocosDoDia,
  diaConcluido,
  progressoDia,
  usePlanoVunesp,
  type CargoPlano,
  type DiaPlano,
} from "@/lib/plano-vunesp";

export function BotaoFinalizarEstudo({
  dia,
  cargo,
}: {
  /** O dia de HOJE do plano — não o dia tocado no calendário. */
  dia?: DiaPlano | undefined;
  cargo?: CargoPlano | undefined;
}) {
  const { concluidos, alternarDia } = usePlanoVunesp();

  if (!dia) {
    return (
      <section aria-label="Finalizar estudo">
        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-xl border border-border bg-muted px-4 py-3 text-sm font-semibold text-muted-foreground opacity-70"
        >
          Fora do período do plano — sem estudo para finalizar
        </button>
      </section>
    );
  }

  const blocos = blocosDoDia(dia, cargo);
  if (blocos.length === 0) {
    return (
      <section aria-label="Finalizar estudo">
        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-xl border border-border bg-muted px-4 py-3 text-sm font-semibold text-muted-foreground opacity-70"
        >
          {dia.tipo === "descanso"
            ? "Hoje é dia de descanso — sem estudo para finalizar"
            : "Hoje não tem bloco de estudo para finalizar"}
        </button>
      </section>
    );
  }

  const feito = diaConcluido(dia, concluidos, cargo);
  const { feitas, total } = progressoDia(dia, concluidos, cargo);

  return (
    <section aria-label="Finalizar estudo" className="space-y-1">
      <button
        type="button"
        aria-pressed={feito}
        onClick={() => alternarDia(dia, cargo)}
        className="w-full rounded-xl px-4 py-3 text-sm font-semibold"
        style={
          feito
            ? { backgroundColor: "#dcfce7", color: "#14532d" }
            : { backgroundColor: "#dc2626", color: "#ffffff" }
        }
      >
        {feito ? "✓ Realizado — toca de novo para desmarcar" : "Finalizar estudo"}
      </button>
      {!feito && (
        <p className="text-center text-xs text-muted-foreground">
          Hoje: {feitas} de {total} blocos feitos — toque quando terminar o estudo de hoje.
        </p>
      )}
    </section>
  );
}
