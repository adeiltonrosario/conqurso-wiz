import { Link } from "@tanstack/react-router";
import { BookOpenCheck, Check, Clock } from "lucide-react";
import { useEdital } from "@/lib/edital";
import { aulaPrimeiro } from "@/lib/aulas-vunesp";
import { AulaInstrucao } from "@/components/AulaInstrucao";
import {
  META_MINUTOS_DIA,
  PLANO_DATA_PROVA,
  PLANO_INICIO,
  blocosDoDia,
  buscaDoRecurso,
  cargoPlanoDoCargoAtivo,
  faseDoDia,
  frasesDoDia,
  planoDia,
  progressoDia,
  progressoSemana,
  rotuloRecurso,
  semanaDoDia,
  somarDiasIso,
  usePlanoVunesp,
  type BlocoPlano,
} from "@/lib/plano-vunesp";
import { formatarTempo, totalDia, useTempoEstudo } from "@/lib/tempo-estudo";
import { formatarData, hojeIso } from "@/lib/trilha";

const LETRA_TIPO: Record<BlocoPlano["tipo"], string> = {
  aprender: "A",
  praticar: "B",
  fixar: "C",
  gravar: "D",
};

const NOME_TIPO: Record<BlocoPlano["tipo"], string> = {
  aprender: "Aprender",
  praticar: "Praticar",
  fixar: "Fixar",
  gravar: "Gravar",
};

/**
 * O Detalhamento do edital fica na mesma tela Hoje, abaixo do plano —
 * por isso o botão dos blocos que apontam para ele não pode ser um
 * Link para /trilha (recarregaria a mesma página sem mudar nada, e o
 * senhor perdia o foco). Em vez disso, rola a página até ele.
 */
function rolarParaDetalhamento() {
  document
    .getElementById("detalhamento-edital")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * Plano VUNESP — hoje (tela Hoje, logo abaixo do Painel da trilha).
 *
 * Mostra o dia do plano (07/12/2026 → 14/03/2027): os 4 blocos de
 * 30 minutos (2h líquidas), com marcação de feito, o tempo líquido
 * contado pelo relógio que já existe e o progresso da semana. A aula
 * de instrução aparece primeiro, acima dos blocos: a do dia, quando o
 * dia tem aula; nos demais dias, a primeira aula (a amostra).
 * Não muda nada do que já existe — é uma seção nova.
 */
export function PlanoVunesp({
  onAbrirDetalhamento,
}: {
  /**
   * Quando a tela Hoje passa, o botão dos blocos da Fase 0 usa ele em
   * vez de só rolar: abre o Detalhamento (que nasce fechado) e rola
   * até ele. Sem ele, vale a rolagem direta de antes.
   */
  onAbrirDetalhamento?: () => void;
}) {
  const hoje = hojeIso();
  const dia = planoDia(hoje);
  const semana = semanaDoDia(hoje);
  const fase = faseDoDia(hoje);
  const { edital } = useEdital();
  const cargo = cargoPlanoDoCargoAtivo(edital.cargoAtivo);
  const { concluidos, alternar } = usePlanoVunesp();
  const { hoje: tempoHoje } = useTempoEstudo();
  const segundosHoje = totalDia(tempoHoje);
  const metaSegundos = META_MINUTOS_DIA * 60;
  const porcentagemTempo = Math.min(100, Math.round((segundosHoje / metaSegundos) * 100));

  if (!dia) {
    return (
      <section className="rounded-xl border border-border bg-card p-4 shadow-card">
        <h2 className="flex items-center gap-2 font-display text-base font-bold">
          <BookOpenCheck className="size-4 text-accent" /> Plano VUNESP
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          O plano vai de {formatarData(PLANO_INICIO)} a {formatarData(PLANO_DATA_PROVA)} — hoje
          está fora desse período.
        </p>
      </section>
    );
  }

  const blocos = blocosDoDia(dia, cargo);
  const progresso = progressoDia(dia, concluidos, cargo);
  const progressoDaSemana = semana ? progressoSemana(semana, concluidos, cargo) : null;
  const aula = aulaPrimeiro(dia);
  const frases = frasesDoDia(dia);
  const amanha = planoDia(somarDiasIso(hoje, 1));
  const temBlocoDeCargo = dia.blocos.some((b) => b.cargo !== undefined);

  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="flex items-center gap-2 font-display text-base font-bold">
        <BookOpenCheck className="size-4 text-accent" /> Plano VUNESP — hoje
      </h2>
      <p className="text-sm text-muted-foreground">
        {fase?.titulo}
        {semana ? ` · ${semana.titulo} — ${semana.foco}` : ""}
      </p>
      <p className="text-sm">
        <span className="font-semibold">{formatarData(hoje)}</span> — {dia.titulo}
      </p>

      <div className="rounded-lg bg-secondary p-3">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" /> Tempo líquido hoje
        </p>
        <p className="mt-1 font-display text-2xl font-bold">
          {formatarTempo(segundosHoje)}
          <span className="text-base font-normal text-muted-foreground"> de 2h00</span>
        </p>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-border"
          role="progressbar"
          aria-valuenow={porcentagemTempo}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-accent" style={{ width: `${porcentagemTempo}%` }} />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          O relógio conta sozinho quando você abre uma lei ou uma questão — e pausa se a aba
          ficar oculta.
        </p>
      </div>

      {dia.nota && <p className="text-sm">{dia.nota}</p>}

      {dia.tipo === "descanso" ? (
        <div>
          <p className="text-sm">
            Hoje é dia de descanso — o plano para por aqui e recomeça amanhã.
          </p>
          {amanha && (
            <p className="mt-1 text-sm text-muted-foreground">Amanhã: {amanha.titulo}.</p>
          )}
        </div>
      ) : (
        <>
          {aula && <AulaInstrucao aula={aula} />}

          {!cargo && temBlocoDeCargo && (
            <p className="rounded-lg border border-border p-3 text-sm">
              Escolha o cargo em “Meu objetivo” para o plano mostrar só os seus 4 blocos — por
              enquanto, os blocos dos dois cargos aparecem com o selo.
            </p>
          )}

          <ul className="space-y-2">
            {blocos.map((bloco) => {
              const feito = (concluidos[dia.data] ?? []).includes(bloco.id);
              return (
                <li
                  key={bloco.id}
                  className={`rounded-lg border p-3 ${
                    feito ? "border-accent bg-accent/10" : "border-border"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <button
                      type="button"
                      onClick={() => alternar(dia.data, bloco.id)}
                      aria-pressed={feito}
                      aria-label={`Marcar bloco ${LETRA_TIPO[bloco.tipo]} como feito`}
                      className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border ${
                        feito ? "border-accent bg-accent text-accent-foreground" : "border-border"
                      }`}
                    >
                      {feito ? <Check className="size-4" /> : null}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">
                        {LETRA_TIPO[bloco.tipo]} — {NOME_TIPO[bloco.tipo]}: {bloco.titulo}
                        {bloco.cargo && (
                          <span className="ml-2 rounded-full border border-border px-2 py-0.5 text-[11px] font-semibold">
                            Só {bloco.cargo === "OFICIAL" ? "Oficial" : "Escrevente"}
                          </span>
                        )}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Objetivo: </span>
                        {bloco.objetivo}
                      </p>
                      <p className="mt-1 text-sm">
                        <span className="font-semibold">Pergunta: </span>
                        {bloco.verificacao}
                      </p>
                      {bloco.recurso.tipo === "fora-do-app" ? (
                        <p className="mt-2 text-sm font-semibold">
                          {rotuloRecurso(bloco.recurso)}
                        </p>
                      ) : bloco.recurso.tipo === "simulado" ? (
                        <Link
                          to="/prova-interativa"
                          search={{ modo: "simulado", n: bloco.recurso.numero }}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
                        >
                          Abrir: {rotuloRecurso(bloco.recurso)}
                        </Link>
                      ) : bloco.recurso.tipo === "trilha" ? (
                        <button
                          type="button"
                          onClick={onAbrirDetalhamento ?? rolarParaDetalhamento}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
                        >
                          Abrir: {rotuloRecurso(bloco.recurso)}
                        </button>
                      ) : bloco.recurso.tipo === "pares" ||
                        bloco.recurso.tipo === "existe" ||
                        bloco.recurso.tipo === "caderno" ? (
                        <Link
                          to="/questoes"
                          search={buscaDoRecurso(bloco.recurso)}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
                        >
                          Abrir: {rotuloRecurso(bloco.recurso)}
                        </Link>
                      ) : bloco.recurso.tipo === "leis" ? (
                        <Link
                          to="/leis"
                          search={{ materia: bloco.recurso.materia }}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
                        >
                          Abrir: {rotuloRecurso(bloco.recurso)}
                        </Link>
                      ) : (
                        <Link
                          to={bloco.recurso.rota}
                          className="mt-2 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
                        >
                          Abrir: {rotuloRecurso(bloco.recurso)}
                        </Link>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="text-sm text-muted-foreground">
            {progresso.feitas}/{progresso.total} blocos feitos hoje
            {progressoDaSemana &&
              ` · Semana ${semana?.numero}: ${progressoDaSemana.diasFeitos}/${progressoDaSemana.diasTotal} dias concluídos · ${progressoDaSemana.blocosFeitos}/${progressoDaSemana.blocosTotal} blocos`}
          </p>

          {frases.length > 0 && (
            <div className="rounded-lg bg-secondary p-3">
              <p className="text-xs font-semibold">Frases para gravar hoje</p>
              <ul className="mt-1 space-y-1 text-xs">
                {frases.map(({ parId, frase }) => (
                  <li key={parId}>
                    Par {parId}: {frase}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
