import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  MessageCircle,
  PenLine,
  Target,
  PlayCircle,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BotaoFinalizarEstudo } from "@/components/BotaoFinalizarEstudo";
import { DashboardTrilha } from "@/components/DashboardTrilha";
import { DirecaoPlano } from "@/components/DirecaoPlano";
import { EditalRelevancia } from "@/components/EditalRelevancia";
import { FoquePrimeiro } from "@/components/FoquePrimeiro";
import { PlanoEstudoAtivo } from "@/components/PlanoEstudoAtivo";
import { PlanoVunesp } from "@/components/PlanoVunesp";
import { RelogioEstudo } from "@/components/RelogioEstudo";
import { ResponderHoje } from "@/components/ResponderHoje";
import { LINK_CONVERSA_MUSE, conversaMuseDisponivel } from "@/lib/muse";

import { bancasComMaterias, cargosDaBanca, useEdital } from "@/lib/edital";
import { bancaCombina, filtrarBancasDosEstudos, modoHoje, nomeBancaCanonico, nomesUnicos, opcaoDoValor } from "@/lib/estudo-ativo";
import { dataProvaIso, useEstudos } from "@/lib/plano-edital";
import {
  cargoPlanoDoCargoAtivo,
  destinoDoRecurso,
  letraDoBloco,
  planoDia,
  proximoBlocoParaRetomar,
  usePlanoVunesp,
} from "@/lib/plano-vunesp";
import {
  diasAte,
  formatarData,
  hojeIso,
  iso,
  pontoDeRetomada,
  progressoGeral,
  tarefasDoDia,
  useTrilha,
} from "@/lib/trilha";

export const Route = createFileRoute("/_authenticated/trilha")({
  head: () => ({
    meta: [
      { title: "Trilha de estudo no calendário — Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Monte sua trilha diária no calendário, defina cargo e data prevista da prova e retome o estudo exatamente de onde parou no dia anterior.",
      },
      { property: "og:title", content: "Trilha de estudo no calendário" },
      {
        property: "og:description",
        content:
          "Cargo, contagem de dias até a prova, tarefas por dia e link para retomar de onde você parou.",
      },
    ],
  }),
  component: Pagina,
});

const SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"] as const;

function Pagina() {
  const { trilha, aplicar } = useTrilha();
  const [mesBase, setMesBase] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  /**
   * O dia tocado no calendário comanda o plano (09/12/2026): a escolha
   * fica guardada no aparelho, no mesmo padrão do Detalhamento e do
   * Painel, para o plano não voltar sozinho para hoje ao trocar de tela.
   */
  const [selecionado, setSelecionado] = useState(() => {
    try {
      const salvo = localStorage.getItem("concurseiro:dia-selecionado");
      // Dia salvo no passado não prende o plano numa data vencida
      // (ex.: 09/12/2026, o reset) — volta para hoje (13/12/2026).
      return salvo && /^\d{4}-\d{2}-\d{2}$/.test(salvo) && salvo >= hojeIso()
        ? salvo
        : hojeIso();
    } catch {
      return hojeIso();
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("concurseiro:dia-selecionado", selecionado);
    } catch {
      /* sem armazenamento no aparelho, vale só para esta tela */
    }
  }, [selecionado]);
  /**
   * Detalhamento do edital: fica à vista (aberto) e só fecha quando o
   * senhor toca no botão de abrir/fechar, o mesmo do dropdown de cada
   * matéria, com a seta. A escolha fica guardada no aparelho.
   */
  const [detalhamentoAberto, setDetalhamentoAberto] = useState(() => {
    try {
      return localStorage.getItem("concurseiro:detalhamento-aberto") !== "0";
    } catch {
      return true;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(
        "concurseiro:detalhamento-aberto",
        detalhamentoAberto ? "1" : "0",
      );
    } catch {
      /* sem armazenamento no aparelho, vale só para esta tela */
    }
  }, [detalhamentoAberto]);
  /** Botão "Abrir" da Fase 0: abre o Detalhamento e rola até ele. */
  const abrirDetalhamento = () => {
    setDetalhamentoAberto(true);
    window.setTimeout(() => {
      document.getElementById("detalhamento-edital")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };
  /**
   * Painel da trilha: fica à vista (aberto) e só fecha quando o senhor
   * toca no botão de abrir/fechar, igual ao do Detalhamento. A escolha
   * fica guardada no aparelho.
   */
  const [painelAberto, setPainelAberto] = useState(() => {
    try {
      return localStorage.getItem("concurseiro:painel-aberto") !== "0";
    } catch {
      return true;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("concurseiro:painel-aberto", painelAberto ? "1" : "0");
    } catch {
      /* sem armazenamento no aparelho, vale só para esta tela */
    }
  }, [painelAberto]);
  /**
   * Calendário: nasce FECHADO (09/12/2026), igual ao Detalhamento — só
   * a seta e o título ficam à vista. Tocar na seta abre o mês inteiro
   * com o dia atual marcado; tocar de novo fecha. A escolha fica
   * guardada no aparelho, como a do Detalhamento e a do Painel.
   */
  const [calendarioAberto, setCalendarioAberto] = useState(() => {
    try {
      return localStorage.getItem("concurseiro:calendario-aberto") === "1";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("concurseiro:calendario-aberto", calendarioAberto ? "1" : "0");
    } catch {
      /* sem armazenamento no aparelho, vale só para esta tela */
    }
  }, [calendarioAberto]);
  const { edital, definirFiltro } = useEdital();
  const estudos = useEstudos();
  const bancaSel = edital.bancaAtiva ?? "";
  // Seletor ligado aos estudos salvos (19/12/2026): banca/cargo de
  // Meus editais entram nas opções e comandam a tela Hoje inteira.
  const BANCAS_EDITAL = filtrarBancasDosEstudos([
    ...bancasComMaterias(edital),
    ...estudos.map((e) => e.banca ?? ""),
  ]);
  const CARGOS = nomesUnicos([
    ...cargosDaBanca(edital, bancaSel),
    ...estudos.filter((e) => bancaSel && bancaCombina(e.banca, bancaSel)).map((e) => e.cargo.nome),
  ]);
  const { modo, estudo: estudoAtivo } = modoHoje(estudos, bancaSel, edital.cargoAtivo ?? "");
  const ehTjSp = modo === "tj-sp";
  useEffect(() => {
    if (trilha.banca !== bancaSel || trilha.cargo !== (edital.cargoAtivo ?? ""))
      aplicar({ banca: bancaSel, cargo: edital.cargoAtivo ?? "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bancaSel, edital.cargoAtivo]);

  const dias = useMemo(() => {
    const primeiro = new Date(mesBase.getFullYear(), mesBase.getMonth(), 1);
    const total = new Date(mesBase.getFullYear(), mesBase.getMonth() + 1, 0).getDate();
    const vazios = Array.from({ length: primeiro.getDay() }, () => null);
    const doMes = Array.from({ length: total }, (_, i) =>
      iso(new Date(mesBase.getFullYear(), mesBase.getMonth(), i + 1)),
    );
    return [...vazios, ...doMes];
  }, [mesBase]);

  /**
   * Continuar de onde parou: primeiro o plano — o próximo bloco não
   * feito de hoje (ou o último bloco marcado), com o destino do botão
   * "Abrir" daquele bloco. Só quando o plano não tem nada (dia de
   * descanso, fora do período, ou só bloco fora do app) vale o ponto
   * antigo, das tarefas manuais. O sistema antigo não foi apagado.
   */
  const { concluidos } = usePlanoVunesp();
  const diaHoje = planoDia(hojeIso());
  const blocoRetomar = diaHoje
    ? proximoBlocoParaRetomar(diaHoje, concluidos, cargoPlanoDoCargoAtivo(edital.cargoAtivo))
    : undefined;
  const destinoRetomar = blocoRetomar ? destinoDoRecurso(blocoRetomar.recurso) : null;
  const retomarPlano =
    blocoRetomar && destinoRetomar
      ? {
          data: hojeIso(),
          rotulo: `Plano VUNESP — Bloco ${letraDoBloco(blocoRetomar)} — ${blocoRetomar.titulo}`,
          rota: destinoRetomar.rota,
          search: destinoRetomar.search,
          irParaDetalhamento: destinoRetomar.irParaDetalhamento ?? false,
        }
      : null;
  const retomarAntigo = pontoDeRetomada(trilha);
  const retomar = !ehTjSp
    ? null
    : retomarPlano ??
    (retomarAntigo
      ? {
          data: retomarAntigo.data,
          rotulo: retomarAntigo.rotulo,
          rota: retomarAntigo.rota,
          search: undefined,
          irParaDetalhamento: false,
        }
      : null);
  const dataProvaAtiva =
    modo === "estudo" && estudoAtivo
      ? (dataProvaIso(estudoAtivo.dataProva) ?? "")
      : modo === "sem-estudo"
        ? ""
        : trilha.dataProva;
  const restantes = dataProvaAtiva ? diasAte(dataProvaAtiva) : null;
  const progresso = progressoGeral(trilha);
  const nomeMes = mesBase.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  /** O dia do plano exibido — o dia tocado no calendário comanda o plano. */
  const diaSelecionado = planoDia(selecionado);

  return (
    <AppShell
      titulo="Hoje"
      descricao="Cargo, data da prova e o plano de cada dia — sem perder o direcionamento."
    >
      {ehTjSp && <DirecaoPlano tela="hoje" dia={diaSelecionado} dataIso={selecionado} />}
      <Link
        to="/editais"
        className="mb-3 flex items-center justify-center gap-2 rounded-xl border border-[#14532d] bg-[#dcfce7] px-4 py-3 text-center font-bold text-[#14532d]"
      >
        <FilePlus2 className="size-5" /> Criar plano de estudo — anexar edital
      </Link>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1.7fr]">
        <RelogioEstudo variante="resumo" />
        <section className="rounded-xl border border-border bg-card p-4 shadow-card">
          <h2 className="flex items-center gap-2 font-display text-base font-bold">
            <Target className="size-4 text-accent" /> Meu objetivo
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="text-sm">
              <span className="text-muted-foreground">Cargo (do edital)</span>
              {CARGOS.length === 0 ? (
                <>
                  <select
                    disabled
                    className="mt-1 w-full rounded-lg border border-input bg-muted px-3 py-2 text-sm text-muted-foreground"
                  >
                    <option>{bancaSel ? "Nenhum cargo nesta banca" : "Escolha a banca primeiro"}</option>
                  </select>
                  <Link to="/inclusao" className="mt-1 block text-xs font-semibold text-primary">
                    Cadastrar cargos do edital
                  </Link>
                </>
              ) : (
                <select
                  value={opcaoDoValor(CARGOS, edital.cargoAtivo)} title={opcaoDoValor(CARGOS, edital.cargoAtivo)}
                  onChange={(e) => definirFiltro({ cargo: e.target.value })}
                  className="mt-1 w-full min-w-0 rounded-lg border border-input bg-background px-2 py-2 text-sm"
                >
                  <option value="">Selecione o cargo</option>
                  {CARGOS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              )}
            </label>
            <label className="text-sm">
              <span className="text-muted-foreground">Banca prevista (do edital)</span>
              {BANCAS_EDITAL.length === 0 ? (
                <>
                  <select
                    disabled
                    className="mt-1 w-full rounded-lg border border-input bg-muted px-3 py-2 text-sm text-muted-foreground"
                  >
                    <option>Nenhuma banca no edital</option>
                  </select>
                  <Link to="/inclusao" className="mt-1 block text-xs font-semibold text-primary">
                    Cadastrar bancas do edital
                  </Link>
                </>
              ) : (
                <select
                  value={opcaoDoValor(BANCAS_EDITAL, nomeBancaCanonico(bancaSel))} title={opcaoDoValor(BANCAS_EDITAL, nomeBancaCanonico(bancaSel))}
                  onChange={(e) => {
                    const daBanca = estudos.filter((x) => bancaCombina(x.banca, e.target.value));
                    const cargoAtual = edital.cargoAtivo ?? "";
                    definirFiltro({
                      banca: nomeBancaCanonico(e.target.value),
                      cargo: daBanca.some((x) => opcaoDoValor([x.cargo.nome], cargoAtual))
                        ? cargoAtual
                        : daBanca.length === 1
                          ? daBanca[0]!.cargo.nome
                          : "",
                    });
                  }}
                  className="mt-1 w-full min-w-0 rounded-lg border border-input bg-background px-2 py-2 text-sm"
                >
                  <option value="">Selecione a banca</option>
                  {BANCAS_EDITAL.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              )}
            </label>
            <label className="text-sm">
              <span className="text-muted-foreground">Data prevista da prova</span>
              <input
                type="date"
                value={dataProvaAtiva}
                disabled={!ehTjSp}
                onChange={(e) => aplicar({ dataProva: e.target.value })}
                className="mt-1 w-full min-w-0 rounded-lg border border-input bg-background px-2 py-2 text-sm"
              />
            </label>
            <div className="rounded-lg bg-secondary p-3 text-sm">
              {restantes === null ? (
                <span className="text-muted-foreground">Defina a data para ver a contagem.</span>
              ) : (
                <>
                  <strong className="font-display text-lg">
                    {restantes > 0 ? `${restantes} dias` : restantes === 0 ? "É hoje!" : "Prova passou"}
                  </strong>
                  <span className="block text-muted-foreground">
                    até {formatarData(dataProvaAtiva)}
                    {modo === "estudo" && estudoAtivo ? ` — ${estudoAtivo.cargo.nome}` : trilha.cargo ? ` — ${trilha.cargo}` : ""}
                  </span>
                </>
              )}
              <span className="mt-1 block text-xs text-muted-foreground">
                {progresso.feitas}/{progresso.total} tarefas concluídas
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* Responder hoje (25/12/2026): abaixo do cartão do concurso,
          antes dos passos do dia — responder primeiro, explicação
          só depois de responder. */}
      {(ehTjSp || (modo === "estudo" && estudoAtivo)) && (
        <ResponderHoje estudo={modo === "estudo" ? (estudoAtivo ?? null) : null} />
      )}

      {retomar && (
        <section className="rounded-xl border border-accent/40 bg-accent/10 p-4">
          <h2 className="flex items-center gap-2 font-display text-base font-bold">
            <PlayCircle className="size-4 text-accent" /> Continuar de onde parou
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatarData(retomar.data)} — {retomar.rotulo}
          </p>
          {retomar.irParaDetalhamento ? (
            <button
              type="button"
              onClick={abrirDetalhamento}
              className="mt-3 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            >
              Retomar agora <ChevronRight className="size-4" />
            </button>
          ) : (
            <Link
              to={retomar.rota}
              {...(retomar.search ? { search: retomar.search } : {})}
              className="mt-3 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
            >
              Retomar agora <ChevronRight className="size-4" />
            </Link>
          )}
        </section>
      )}

      {ehTjSp && (
        <DashboardTrilha aberto={painelAberto} onAlternar={() => setPainelAberto((v) => !v)} />
      )}

      {modo === "estudo" && estudoAtivo ? (
        <div className="grid gap-3">
          <PlanoEstudoAtivo estudo={estudoAtivo} dataSelecionada={selecionado} />
          {/* Detalhamento/Foque primeiro da banca do estudo ativo
              (FCC: macros contados por cargo), como na VUNESP. A tela
              Hoje não passa pelo ConteudoEstudoAtivo, por isso o bloco
              entra aqui — sem ele, não aparecia no Hoje da FCC. */}
          <FoquePrimeiro banca={estudoAtivo.banca ?? bancaSel} cargoNome={estudoAtivo.cargo.nome} />
        </div>
      ) : modo === "sem-estudo" ? (
        <section className="rounded-xl border border-border bg-card p-4 shadow-card">
          <h2 className="font-display text-base font-bold">
            {bancaSel}
            {edital.cargoAtivo ? ` · ${edital.cargoAtivo}` : ""} — estudo não encontrado
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Não há estudo salvo para esta banca/cargo em Meus editais, por isso o plano do TJ SP
            não aparece aqui. Escolha o cargo do estudo ou abra Meus editais.
          </p>
          <Link to="/editais" className="mt-2 block text-sm font-semibold text-primary">
            Abrir Meus editais
          </Link>
        </section>
      ) : (
        <PlanoVunesp
          onAbrirDetalhamento={abrirDetalhamento}
          data={selecionado}
          onVoltarParaHoje={() => setSelecionado(hojeIso())}
        />
      )}

      <section className="rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setCalendarioAberto((v) => !v)}
            aria-expanded={calendarioAberto}
            className="flex flex-1 items-center gap-2 text-left"
          >
            {calendarioAberto ? (
              <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
            ) : (
              <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
            )}
            <CalendarDays className="size-4 shrink-0 text-accent" />
            <span className="font-display text-base font-bold">Calendário</span>
            <span className="text-sm text-muted-foreground">
              <span className="capitalize">{nomeMes}</span> • dia {new Date().getDate()}
            </span>
          </button>
          {calendarioAberto && (
            <div className="flex gap-1">
              <button
                aria-label="Mês anterior"
                onClick={() => setMesBase(new Date(mesBase.getFullYear(), mesBase.getMonth() - 1, 1))}
                className="rounded-md border border-border p-1.5"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                aria-label="Próximo mês"
                onClick={() => setMesBase(new Date(mesBase.getFullYear(), mesBase.getMonth() + 1, 1))}
                className="rounded-md border border-border p-1.5"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          )}
        </div>

        {calendarioAberto && (
          <>
            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] text-muted-foreground">
              {SEMANA.map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {dias.map((dia, i) =>
                dia === null ? (
                  <span key={`v${i}`} />
                ) : (
                  (() => {
                    const tarefas = tarefasDoDia(trilha, dia);
                    const feitas = tarefas.filter((t) => t.concluida).length;
                    const ehHoje = dia === hojeIso();
                    const ehProva = dia === dataProvaAtiva;
                    return (
                      <button
                        key={dia}
                        onClick={() => setSelecionado(dia)}
                        className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-lg border px-1 py-1 text-xs transition-colors ${
                          selecionado === dia
                            ? "border-primary bg-primary text-primary-foreground"
                            : ehProva
                              ? "border-accent bg-accent/15"
                              : ehHoje
                                ? "border-primary/50 bg-secondary"
                                : "border-border"
                        }`}
                      >
                        <span className={ehHoje ? "font-bold" : ""}>{Number(dia.slice(-2))}</span>
                        {tarefas.length > 0 && (
                          <span className="flex gap-0.5">
                            {tarefas.slice(0, 3).map((t, k) => (
                              <span
                                key={t.id + k}
                                className={`size-1.5 rounded-full ${
                                  t.concluida ? "bg-emerald-500" : "bg-muted-foreground/60"
                                }`}
                              />
                            ))}
                          </span>
                        )}
                        {ehProva && <span className="text-[9px] font-semibold">prova</span>}
                        {tarefas.length > 0 && feitas === tarefas.length && (
                          <span className="sr-only">dia concluído</span>
                        )}
                      </button>
                    );
                  })()
                ),
              )}
            </div>
          </>
        )}
      </section>

      {ehTjSp && (
      <div id="detalhamento-edital" className="scroll-mt-4">
        <EditalRelevancia
          aberto={detalhamentoAberto}
          onAlternar={() => setDetalhamentoAberto((v) => !v)}
        />
      </div>
      )}


      <section className="rounded-xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-bold">Mais</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          O que não é do estudo do dia fica aqui — continua a no máximo 2 toques.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <Link
            to="/redacao"
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm font-semibold"
          >
            <PenLine className="size-4 text-accent" /> Redação
          </Link>
          <Link
            to="/inclusao"
            className="flex items-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm font-semibold"
          >
            <FilePlus2 className="size-4 text-accent" /> Adicionar conteúdo
          </Link>
          <a
            href={
              conversaMuseDisponivel(LINK_CONVERSA_MUSE)
                ? LINK_CONVERSA_MUSE
                : undefined
            }
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!conversaMuseDisponivel(LINK_CONVERSA_MUSE)}
            title={
              conversaMuseDisponivel(LINK_CONVERSA_MUSE)
                ? "Abrir a conversa com a Muse numa nova aba"
                : "O endereço da conversa ainda será colocado"
            }
            onClick={(e) => {
              if (!conversaMuseDisponivel(LINK_CONVERSA_MUSE))
                e.preventDefault();
            }}
            className={`flex items-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm font-semibold ${
              conversaMuseDisponivel(LINK_CONVERSA_MUSE)
                ? ""
                : "cursor-not-allowed opacity-50"
            }`}
          >
            <MessageCircle className="size-4 text-accent" /> Falar com a Muse
          </a>
        </div>
      </section>
      {ehTjSp && (
        <div id="finalizar-estudo" className="scroll-mt-4">
          <BotaoFinalizarEstudo dia={diaHoje} cargo={cargoPlanoDoCargoAtivo(edital.cargoAtivo)} />
        </div>
      )}
    </AppShell>
  );
}
