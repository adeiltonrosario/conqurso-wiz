import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { BookOpen, Brain, CalendarClock, History, RotateCcw } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BotaoFinalizarEstudo } from "@/components/BotaoFinalizarEstudo";
import { DirecaoPlano } from "@/components/DirecaoPlano";
import { ExplicacaoEspacada } from "@/components/ExplicacaoEspacada";
import { modoHoje, nomeBancaCanonico } from "@/lib/estudo-ativo";
import { useEstudos } from "@/lib/plano-edital";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_REVISAR } from "@/lib/navegacao";
import { LegendaCores } from "@/components/Marcado";
import { CartaoRevisao } from "@/components/CartaoRevisao";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { hojeIso } from "@/lib/trilha";
import { useEdital } from "@/lib/edital";
import { cargoPlanoDoCargoAtivo, planoDia } from "@/lib/plano-vunesp";
import { somarQuestoesGeradas, useLeituras, type Leitura } from "@/lib/leituras";
import { usePoolEstudoAtivo } from "@/lib/use-pool-estudo-ativo";
import {
  ESTUDO_REVISAO_TJ_SP,
  adicionarNaRevisao,
  cardsDoEstudo,
  filaDeHoje,
  historicoAntigoDaBanca,
  leituraPertenceAoEstudo,
  materiaMaisFraca,
  proximaData,
  registrarResposta,
  resumoPorMateria,
  selecionarReforcoReal,
  useRevisao,
  type EstudoAtivoRevisao,
} from "@/lib/revisao";

export const Route = createFileRoute("/_authenticated/revisao")({
  head: () => ({
    meta: [
      { title: "Revisão espaçada | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Modo de revisão por repetição espaçada que reagenda as questões conforme seu histórico de acertos e erros e prioriza suas matérias mais fracas.",
      },
      { property: "og:title", content: "Revisão por repetição espaçada" },
      {
        property: "og:description",
        content:
          "A fila de revisão do estudo ativo: erro volta logo, acerto volta mais tarde.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RevisaoPage,
});

function formatarData(ts: number) {
  return new Date(ts).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Revisar só do estudo ativo (25/12/2026, defeito 4): fila, %,
 * vencidas, matéria mais fraca e leituras daquele estudo, pela regra
 * única de pertencimento de revisao.ts. Histórico antigo sem estudo
 * registrado fica fora dos números, num bloco separado, sem apagar
 * nem chutar o cargo. Reforço é questão real do acervo da banca —
 * nada é gerado por IA ao tocar (defeito 2).
 */
function RevisaoPage() {
  const { historico, limparHistoricoDoEstudo } = useRevisao();
  const { leituras } = useLeituras();
  const [indice, setIndice] = useState(0);
  const { edital } = useEdital();
  const estudos = useEstudos();
  const { modo, estudo: estudoAtivo } = modoHoje(
    estudos,
    edital.bancaAtiva ?? "",
    edital.cargoAtivo ?? "",
  );
  const diaHoje = planoDia(hojeIso());

  const banca = nomeBancaCanonico(
    modo === "estudo" ? estudoAtivo?.banca : modo === "tj-sp" ? "VUNESP" : edital.bancaAtiva,
  );
  const cargo =
    modo === "estudo"
      ? (estudoAtivo?.cargo.nome ?? "")
      : modo === "tj-sp"
        ? "Escrevente"
        : (edital.cargoAtivo ?? "");
  const ativo: EstudoAtivoRevisao =
    modo === "estudo" && estudoAtivo
      ? { estudoId: estudoAtivo.id, banca }
      : modo === "tj-sp"
        ? ESTUDO_REVISAO_TJ_SP
        : // Sem estudo salvo para a banca/cargo: nenhum registro pertence
          // a um estudo que não existe; o antigo fica no bloco separado.
          { estudoId: "", banca };

  const pool = usePoolEstudoAtivo(modo === "estudo" ? (estudoAtivo ?? null) : null);

  const fila = useMemo(
    () => filaDeHoje(historico, ativo.banca, ativo.estudoId),
    [historico, ativo.banca, ativo.estudoId],
  );
  const resumo = useMemo(
    () => resumoPorMateria(historico, ativo.banca, ativo.estudoId),
    [historico, ativo.banca, ativo.estudoId],
  );
  const proxima = proximaData(historico, ativo.banca, ativo.estudoId);
  const totalEstudo = cardsDoEstudo(historico, ativo).length;
  const antigos = useMemo(
    () => historicoAntigoDaBanca(historico, ativo),
    [historico, ativo.banca, ativo.estudoId],
  );
  const leiturasDoEstudo = leituras.filter((l) => leituraPertenceAoEstudo(l, ativo));
  const leiturasAntigas = leituras.filter(
    (l) =>
      !leituraPertenceAoEstudo(l, ativo) &&
      !(l.estudoId ?? "").trim() &&
      nomeBancaCanonico(l.banca) === banca,
  );
  const atual = fila[Math.min(indice, Math.max(0, fila.length - 1))];

  function reforcarComQuestaoReal(materia: string, leitura?: Leitura) {
    if (pool === null) {
      toast.error("Carregando o acervo da banca… tente de novo em instantes.");
      return;
    }
    const reforco = selecionarReforcoReal(pool, materia, historico, ativo);
    if (!reforco.length) {
      toast.error("Sem questão real desta matéria no acervo para reforçar.");
      return;
    }
    const novas = adicionarNaRevisao(reforco);
    if (leitura && novas) somarQuestoesGeradas(leitura.id, novas);
    toast.success(
      leitura
        ? `${novas} questões reais de reforço da leitura “${leitura.capitulo}” na fila.`
        : `${novas} questões reais de reforço adicionadas em ${materia}.`,
    );
    setIndice(0);
  }

  function reforcarMateriaMaisFraca() {
    const materia = materiaMaisFraca(historico, ativo.banca, ativo.estudoId);
    if (!materia) {
      toast.error("Sem histórico neste estudo ainda para apontar a matéria mais fraca.");
      return;
    }
    reforcarComQuestaoReal(materia);
  }

  function responder(acertou: boolean, comSeguranca: boolean) {
    if (!atual) return;
    registrarResposta(atual.questao, acertou, acertou ? (comSeguranca ? 2 : 1) : 0);
    setIndice((i) => i + 1);
  }

  return (
    <AppShell
      titulo="Revisão espaçada"
      descricao="A fila é montada a partir do seu histórico neste estudo: o que você erra volta rápido, o que você domina volta bem depois."
    >
      <AbasGrupo abas={ABAS_REVISAR} />
      <section className="rounded-xl border border-border bg-card p-4 shadow-card">
        <p className="font-display text-base font-bold">
          Revisar — {banca}
          {cargo ? ` · ${cargo}` : ""}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {modo === "sem-estudo"
            ? "Não há estudo salvo para esta banca/cargo em Meus editais, por isso nenhum histórico entra nos números aqui. Para trocar de estudo, vá em Hoje > Meu objetivo."
            : "Fila, porcentagens e leituras só deste estudo. Para trocar de estudo, vá em Hoje > Meu objetivo."}
        </p>
      </section>
      <DirecaoPlano tela="revisar" />
      {modo !== "sem-estudo" && (
        <ExplicacaoEspacada estudo={modo === "estudo" ? (estudoAtivo ?? null) : null} />
      )}
      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Brain className="size-4 text-primary" />
          {fila.length ? `${fila.length} questões para revisar agora` : "Nenhuma revisão vencida"}
        </div>
        <Progress value={totalEstudo ? ((totalEstudo - fila.length) / totalEstudo) * 100 : 0} />
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarClock className="size-3.5" />
          {totalEstudo
            ? `${totalEstudo} questões de ${banca} neste estudo no seu histórico${proxima ? ` · próxima volta em ${formatarData(proxima)}` : ""}`
            : "Responda questões em “Questões” ou “Prova”, neste estudo, para alimentar a revisão."}
        </p>

        {resumo.length > 0 && (
          <ul className="space-y-1.5">
            {resumo.map((m) => (
              <li key={m.materia} className="text-xs">
                <div className="flex justify-between">
                  <span className="font-medium">{m.materia}</span>
                  <span className="text-muted-foreground">
                    {Math.round(m.taxa * 100)}% de acerto · {m.vencidos} vencidas
                  </span>
                </div>
                <Progress className="mt-1 h-1.5" value={m.taxa * 100} />
              </li>
            ))}
          </ul>
        )}

        <div className="grid gap-2 sm:grid-cols-2">
          <Button onClick={reforcarMateriaMaisFraca}>Reforçar matéria mais fraca</Button>
          <Button
            variant="outline"
            disabled={!totalEstudo}
            onClick={() => {
              limparHistoricoDoEstudo(ativo);
              setIndice(0);
              toast.success(
                "Histórico deste estudo zerado. Os outros estudos e o histórico antigo não foram tocados.",
              );
            }}
          >
            <RotateCcw className="mr-2 size-4" /> Zerar histórico deste estudo
          </Button>
        </div>
        <LegendaCores />
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="size-4 text-primary" /> Reforço das leis que você leu
        </div>
        {leiturasDoEstudo.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            Nenhuma leitura ainda neste estudo.{" "}
            <Link to="/leis" search={{ materia: undefined, parte: undefined }} className="font-semibold text-primary underline">
              Leia um capítulo do edital
            </Link>{" "}
            e ele entra aqui para reforçar com questões reais desta banca.
          </p>
        ) : (
          <ul className="space-y-2">
            {leiturasDoEstudo.slice(0, 6).map((l) => (
              <li key={l.id} className="rounded-lg border border-border/70 p-3">
                <p className="text-sm font-semibold">{l.capitulo}</p>
                <p className="text-xs text-muted-foreground">
                  {l.materia}
                  {l.baseLegal ? ` · ${l.baseLegal}` : ""} · {l.questoesGeradas} questão(ões) na fila
                </p>
                {(l.focos ?? []).length > 0 && (
                  <p className="mt-1 text-xs text-primary">
                    Recorte: {l.focos.length} artigo(s)/tópico(s) selecionados na leitura
                  </p>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  onClick={() => reforcarComQuestaoReal(l.materia, l)}
                >
                  <Brain className="mr-2 size-4" /> Reforçar esta leitura
                </Button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {atual ? (
        <CartaoRevisao key={atual.questao.id || indice} questao={atual.questao} onResponder={responder} />
      ) : (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          {totalEstudo
            ? "Revisão de hoje concluída. Volte no horário agendado ou reforce a matéria mais fraca com questões reais."
            : "Sua fila está vazia neste estudo. Responda questões nas outras telas, neste estudo, e elas entram aqui."}
        </p>
      )}

      {(antigos.length > 0 || leiturasAntigas.length > 0) && (
        <section className="space-y-2 rounded-xl border border-dashed border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <History className="size-4 text-primary" /> Histórico antigo da banca (sem estudo
            registrado)
          </div>
          <p className="text-xs text-muted-foreground">
            Estes registros são de antes de o aplicativo guardar o estudo de cada questão. Eles
            ficam guardados aqui, fora da fila e das porcentagens deste estudo — nada foi apagado
            e nenhum cargo foi chutado para eles.
          </p>
          {antigos.length > 0 && (
            <ul className="space-y-1 text-xs text-muted-foreground">
              {antigos.slice(0, 10).map((c, i) => (
                <li key={c.questao.id || i}>
                  {c.materia} · {nomeBancaCanonico(c.questao.banca) || "sem banca registrada"} ·{" "}
                  {c.acertos} acerto(s), {c.erros} erro(s)
                  {c.ultimaRevisao ? ` · última revisão em ${formatarData(c.ultimaRevisao)}` : ""}
                </li>
              ))}
              {antigos.length > 10 && <li>… e mais {antigos.length - 10} registro(s) antigos.</li>}
            </ul>
          )}
          {leiturasAntigas.length > 0 && (
            <ul className="space-y-1 text-xs text-muted-foreground">
              {leiturasAntigas.slice(0, 6).map((l) => (
                <li key={l.id}>
                  Leitura antiga: {l.capitulo} · {l.materia}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      <BotaoFinalizarEstudo dia={diaHoje} cargo={cargoPlanoDoCargoAtivo(edital.cargoAtivo)} />
    </AppShell>
  );
}
