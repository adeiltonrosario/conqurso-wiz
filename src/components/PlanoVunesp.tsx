import { useEffect } from "react";
import { BookOpenCheck, Check, Clock } from "lucide-react";
import { useEdital } from "@/lib/edital";
import { aulaPrimeiro } from "@/lib/aulas-vunesp";
import { AulaInstrucao } from "@/components/AulaInstrucao";
import { BotaoAulasVolante } from "@/components/BotaoAulasVolante";
import { BotaoAbrirRecurso } from "@/components/BotaoAbrirRecurso";
import { BotaoProximaParte } from "@/components/BotaoProximaParte";
import { passosDoFluxo, rotuloAtualPlano, rotuloProximaParte } from "@/lib/fluxo-do-dia";
import { FluxoDoDia } from "@/components/FluxoDoDia";
import { ResumoDoDia } from "@/components/ResumoDoDia";
import {
  META_MINUTOS_DIA,
  PLANO_DATA_PROVA,
  PLANO_INICIO,
  blocosDoDia,
  cargoPlanoDoCargoAtivo,
  faseDoDia,
  frasesDoDia,
  planoDia,
  progressoDia,
  progressoSemana,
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
 * Plano VUNESP — hoje (tela Hoje, logo abaixo do Painel da trilha).
 *
 * Mostra o dia do plano (09/12/2026 → 14/03/2027): os 4 blocos de
 * 30 minutos (2h líquidas), com marcação de feito, o tempo líquido
 * contado pelo relógio que já existe e o progresso da semana. A aula
 * de instrução aparece primeiro, acima dos blocos: a do dia, quando o
 * dia tem aula; nos demais dias, a primeira aula (a amostra).
 * Não muda nada do que já existe — é uma seção nova.
 */
export function PlanoVunesp({
  onAbrirDetalhamento,
  data,
  onVoltarParaHoje,
}: {
  /**
   * Quando a tela Hoje passa, o botão dos blocos da Fase 0 usa ele em
   * vez de só rolar: abre o Detalhamento (que nasce fechado) e rola
   * até ele. Sem ele, vale a rolagem direta de antes.
   */
  onAbrirDetalhamento?: () => void;
  /**
   * O dia exibido, em YYYY-MM-DD — o dia tocado no calendário. Sem
   * ele, vale hoje. O calendário comanda o plano: tocar num dia
   * mostra o plano daquele dia (09/12/2026, decisão do dono).
   */
  data?: string;
  /** Volta o plano para o dia de hoje (só aparece fora do dia de hoje). */
  onVoltarParaHoje?: () => void;
}) {
  const hoje = hojeIso();
  const dataExibida = data ?? hoje;
  const ehHoje = dataExibida === hoje;
  const dia = planoDia(dataExibida);
  const semana = semanaDoDia(dataExibida);
  const fase = faseDoDia(dataExibida);
  const { edital } = useEdital();
  const cargo = cargoPlanoDoCargoAtivo(edital.cargoAtivo);
  const { concluidos, alternar } = usePlanoVunesp();

  // Vindo de outra tela pelo botão de próxima parte (#resumo-do-dia):
  // rola até o Feedback do fluxo.
  useEffect(() => {
    if (window.location.hash === "#resumo-do-dia") {
      document
        .getElementById("resumo-do-dia")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);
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
  const amanha = planoDia(somarDiasIso(dataExibida, 1));
  const temBlocoDeCargo = dia.blocos.some((b) => b.cargo !== undefined);

  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="flex items-center gap-2 font-display text-base font-bold">
        <BookOpenCheck className="size-4 text-accent" /> {rotuloAtualPlano(dataExibida)}
        {!ehHoje && ` — dia ${formatarData(dataExibida)}`}
      </h2>
      <p className="text-sm text-muted-foreground">
        {fase?.titulo}
        {semana ? ` · ${semana.titulo} — ${semana.foco}` : ""}
      </p>
      <p className="text-sm">
        <span className="font-semibold">{formatarData(dataExibida)}</span> — {dia.titulo}
        {!ehHoje && onVoltarParaHoje && (
          <button
            type="button"
            onClick={onVoltarParaHoje}
            className="ml-2 rounded-full border border-border px-2.5 py-1 text-xs font-semibold"
          >
            Voltar para hoje
          </button>
        )}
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
          {aula && <BotaoAulasVolante aula={aula} />}

          {aula && (
            <div id="aula-do-dia" className="scroll-mt-4">
              <AulaInstrucao aula={aula} />
              {(() => {
                const passos = passosDoFluxo(dia, blocos, aula);
                const rotulo = rotuloProximaParte(passos, 1);
                const proximo = passos.find((p) => p.numero === 2);
                return rotulo && proximo ? (
                  <BotaoProximaParte
                    rotulo={rotulo}
                    destino={proximo.destino}
                    onAbrirDetalhamento={onAbrirDetalhamento}
                  />
                ) : null;
              })()}
            </div>
          )}

          {blocos.length === 4 && (
            <p className="rounded-lg border border-border p-3 text-sm">
              <span className="font-semibold">2 matérias nas 2 horas líquidas:</span> blocos 1–2,
              matéria básica; blocos 3–4, matéria de lei — assuntos de maiores índices, pela frequência nas provas (Top 7 contado). Em Língua
              Portuguesa, <strong>reescrita de frase</strong> com foco aumentado.
            </p>
          )}

          {blocos.length > 0 && (
            <FluxoDoDia
              dia={dia}
              cargo={cargo}
              blocos={blocos}
              concluidos={concluidos}
              aula={aula}
              onAbrirDetalhamento={onAbrirDetalhamento}
            />
          )}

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
                      <BotaoAbrirRecurso
                        recurso={bloco.recurso}
                        onAbrirDetalhamento={onAbrirDetalhamento}
                      />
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

          {blocos.length > 0 && (
            <ResumoDoDia
              dia={dia}
              blocos={blocos}
              concluidos={concluidos}
              aula={aula}
              amanha={amanha}
            />
          )}
        </>
      )}
    </section>
  );
}
