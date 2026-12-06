import { CalendarDays, Clock, Flame, LayoutDashboard, ListChecks, TrendingUp } from "lucide-react";
import { resumoDashboard, topDesempenho } from "@/lib/dashboard-trilha";
import { useRevisao } from "@/lib/revisao";
import { formatarTempo, totalDia, useTempoEstudo } from "@/lib/tempo-estudo";
import { formatarData, hojeIso, useTrilha } from "@/lib/trilha";

/**
 * Painel da Trilha ("Dashboard"): tudo junto, simples — só cartões com
 * número grande e rótulo curto, com os dados que já existem no aparelho.
 * Sem dado, mostra "—" (ou o cartão some, no caso da sequência).
 */
export function DashboardTrilha() {
  const { trilha } = useTrilha();
  const { historico } = useRevisao();
  const { hoje } = useTempoEstudo();
  const resumo = resumoDashboard(trilha, hojeIso());
  const { top3, maisFraca } = topDesempenho(historico);
  const tempoHoje = totalDia(hoje);

  const diasTexto =
    resumo.diasAteProva == null
      ? "—"
      : resumo.diasAteProva > 0
        ? `${resumo.diasAteProva}`
        : resumo.diasAteProva === 0
          ? "É hoje!"
          : "Passou";
  const diasSub =
    resumo.diasAteProva == null
      ? "Defina a data"
      : `até ${formatarData(trilha.dataProva)}${trilha.cargo ? ` — ${trilha.cargo}` : ""}`;

  return (
    <section
      aria-label="Painel da trilha"
      className="rounded-xl border border-border bg-card p-4 shadow-card"
    >
      <h2 className="flex items-center gap-2 font-display text-base font-bold">
        <LayoutDashboard className="size-4 text-accent" /> Painel da trilha
      </h2>

      <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        <li className="rounded-lg bg-secondary p-3">
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <CalendarDays className="size-3.5" /> Dias até a prova
          </p>
          <p className="mt-1 font-display text-2xl font-bold">{diasTexto}</p>
          <p className="text-xs text-muted-foreground">{diasSub}</p>
        </li>

        <li className="rounded-lg bg-secondary p-3">
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <ListChecks className="size-3.5" /> Tarefas de hoje
          </p>
          <p className="mt-1 font-display text-2xl font-bold">
            {resumo.tarefasHoje.total === 0
              ? "—"
              : `${resumo.tarefasHoje.feitas}/${resumo.tarefasHoje.total}`}
          </p>
          <p className="text-xs text-muted-foreground">
            {resumo.tarefasHoje.total === 0
              ? "Nenhuma tarefa hoje"
              : resumo.tarefasHoje.feitas === resumo.tarefasHoje.total
                ? "Dia concluído"
                : "tarefas feitas hoje"}
          </p>
          {resumo.tarefasHoje.total > 0 && (
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
              role="progressbar"
              aria-valuenow={Math.round(
                (resumo.tarefasHoje.feitas / resumo.tarefasHoje.total) * 100,
              )}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-accent"
                style={{
                  width: `${(resumo.tarefasHoje.feitas / resumo.tarefasHoje.total) * 100}%`,
                }}
              />
            </div>
          )}
        </li>

        <li className="rounded-lg bg-secondary p-3">
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <TrendingUp className="size-3.5" /> Progresso geral
          </p>
          <p className="mt-1 font-display text-2xl font-bold">
            {resumo.progresso.total === 0
              ? "—"
              : `${Math.round(resumo.progresso.taxa * 100)}%`}
          </p>
          <p className="text-xs text-muted-foreground">
            {resumo.progresso.total === 0
              ? "Nenhuma tarefa na trilha"
              : `${resumo.progresso.feitas} de ${resumo.progresso.total} tarefas`}
          </p>
          {resumo.progresso.total > 0 && (
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
              role="progressbar"
              aria-valuenow={Math.round(resumo.progresso.taxa * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${resumo.progresso.taxa * 100}%` }}
              />
            </div>
          )}
        </li>

        <li className="rounded-lg bg-secondary p-3">
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3.5" /> Tempo de estudo hoje
          </p>
          <p className="mt-1 font-display text-2xl font-bold">
            {tempoHoje === 0 ? "—" : formatarTempo(tempoHoje)}
          </p>
          <p className="text-xs text-muted-foreground">
            {tempoHoje === 0 ? "Nada contado ainda hoje" : "leitura, questões e revisão"}
          </p>
        </li>

        {resumo.sequencia >= 1 && (
          <li className="rounded-lg bg-secondary p-3">
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Flame className="size-3.5" /> Dias seguidos
            </p>
            <p className="mt-1 font-display text-2xl font-bold">
              {resumo.sequencia} {resumo.sequencia === 1 ? "dia" : "dias"}
            </p>
            <p className="text-xs text-muted-foreground">estudando sem parar</p>
          </li>
        )}
      </ul>

      <div className="mt-3 rounded-lg border border-border/70 p-3">
        <p className="text-xs font-semibold">Desempenho por matéria</p>
        {top3.length === 0 ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Sem questões respondidas ainda. Resolva uma questão que o painel aparece aqui.
          </p>
        ) : (
          <>
            <ul className="mt-2 space-y-2">
              {top3.map((m) => (
                <li key={m.materia} className="text-xs">
                  <span className="flex items-center justify-between gap-2">
                    <span className="min-w-0 flex-1 truncate font-semibold">{m.materia}</span>
                    <span className="shrink-0 text-muted-foreground">
                      {m.acertos + m.erros} questões • {Math.round(m.taxa * 100)}% de acerto
                    </span>
                  </span>
                  <span
                    className="mt-1 block h-1.5 overflow-hidden rounded-full bg-border"
                    role="progressbar"
                    aria-valuenow={Math.round(m.taxa * 100)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span
                      className="block h-full rounded-full bg-accent"
                      style={{ width: `${m.taxa * 100}%` }}
                    />
                  </span>
                </li>
              ))}
            </ul>
            {maisFraca && (
              <p className="mt-2 text-xs font-semibold">Reforçar: {maisFraca}</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
