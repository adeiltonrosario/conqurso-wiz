import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Download } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { BotaoFinalizarEstudo } from "@/components/BotaoFinalizarEstudo";
import { DirecaoPlano } from "@/components/DirecaoPlano";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_TREINAR } from "@/lib/navegacao";
import { FiltroConcurso } from "@/components/FiltroConcurso";
import { Marcado, LegendaCores } from "@/components/Marcado";
import { Relevancia, ResumoRelevancia, agruparAssuntos } from "@/components/Relevancia";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { lerAcervo, useAcervo } from "@/lib/acervo";
import { ehDoEdital, questaoPermitida, todasAsMaterias, useEdital } from "@/lib/edital";
import { type Questao } from "@/lib/ai.functions";
import { listarQuestoesExtraidas } from "@/lib/questoes-banco.functions";
import {
  bancoLocal,
  bancoSimulado,
  filtrarBancoDaBanca,
  montarProvaLocal,
  montarSimulado,
  provasDoBanco,
  questoesDaProva,
  stemDaQuestao,
  textoFaltaProva20,
} from "@/lib/prova-local";
import { bancaDoEstudoAtivo } from "@/lib/estudo-ativo";
import { temGabarito } from "@/lib/questoes-pdf";
import { registrarResposta } from "@/lib/revisao";
import { hojeIso } from "@/lib/trilha";
import { FonteCelsoCunha } from "@/components/FonteCelsoCunha";
import { SecaoParesEstrategicos } from "@/components/ProvaEmPares";
import {
  DISTRIBUICAO_SIMULADO_ESCREVENTE,
  DURACAO_SIMULADO_MINUTOS,
  cargoPlanoDoCargoAtivo,
  planoDia,
} from "@/lib/plano-vunesp";
import { aulaPrimeiro } from "@/lib/aulas-vunesp";
import { paresDoFluxo } from "@/lib/direcao-plano";

export const Route = createFileRoute("/_authenticated/prova-interativa")({
  validateSearch: (search: Record<string, unknown>): { modo?: string; n?: number } => {
    const out: { modo?: string; n?: number } = {};
    if (typeof search["modo"] === "string") out.modo = search["modo"];
    if (typeof search["n"] === "string") out.n = Number(search["n"]);
    else if (typeof search["n"] === "number") out.n = search["n"];
    return out;
  },
  head: () => ({
    meta: [
      { title: "Prova interativa em PDF | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Prova simulada com 20 questões por matéria do edital, principalmente do Top 7, tiradas do seu banco, com gabarito e explicações já resolvidas.",
      },
      { property: "og:title", content: "Prova interativa em PDF" },
      {
        property: "og:description",
        content:
          "Scroll vertical contínuo, 20 questões por matéria do seu acervo e dos PDFs anexados, com gabarito comentado.",
      },
    ],
  }),
  component: ProvaPage,
});

const ALVO = 20;

/** Tentativa do simulado guardada no aparelho (localStorage). */
type TentativaSimulado = {
  ids: string[];
  respostas: Record<string, string>;
  inicio: number;
};

const CHAVE_SIMULADO = (n: number) => `concurseiro:simulado-escrevente-${n}`;

function lerTentativa(n: number): TentativaSimulado | null {
  try {
    const raw = localStorage.getItem(CHAVE_SIMULADO(n));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const t = parsed as Partial<TentativaSimulado>;
    if (!Array.isArray(t.ids) || typeof t.inicio !== "number") return null;
    return {
      ids: t.ids.filter((id): id is string => typeof id === "string"),
      respostas:
        t.respostas && typeof t.respostas === "object"
          ? (t.respostas as Record<string, string>)
          : {},
      inicio: t.inicio,
    };
  } catch {
    return null;
  }
}

function salvarTentativa(n: number, tentativa: TentativaSimulado) {
  try {
    localStorage.setItem(CHAVE_SIMULADO(n), JSON.stringify(tentativa));
  } catch {
    // Aparelho sem espaço — a tentativa vive só na tela.
  }
}

/** "5:44:12" — cronômetro do simulado. */
function formatarCronometro(restanteMs: number) {
  const totalSeg = Math.max(0, Math.floor(restanteMs / 1000));
  const h = Math.floor(totalSeg / 3600);
  const m = Math.floor((totalSeg % 3600) / 60);
  const s = totalSeg % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * A lista de questões com a correção verde/vermelha — a mesma nos
 * modos "banco" e "simulado". Ao tocar, verde (certa) ou vermelha
 * (errada) na hora, com letra escura sobre o fundo claro.
 */
function ListaQuestoes({
  questoes,
  materiaPadrao,
  banca,
  respostas,
  corrigida,
  onResponder,
  onAlternarCorrecao,
}: {
  questoes: Questao[];
  materiaPadrao: string;
  banca: string;
  respostas: Record<string, string>;
  corrigida: Record<string, boolean>;
  onResponder: (q: Questao, letra: string, correta: boolean) => void;
  onAlternarCorrecao: (q: Questao) => void;
}) {
  return (
    <div className="space-y-4">
      {questoes.map((q, i) => {
        const mostrar = corrigida[q.id] ?? false;
        return (
          <article key={q.id || i} className="rounded-xl border border-border bg-paper p-4">
            <header className="mb-2 text-xs font-semibold text-muted-foreground">
              {String(i + 1).padStart(2, "0")} ·{" "}
              {q.titulo ??
                [q.materia || materiaPadrao, q.assunto, q.banca || banca]
                  .filter(Boolean)
                  .join(" · ")}

              {q.origem && (
                <span className="ml-1.5 rounded bg-mark-yellow-soft px-1.5 py-0.5 text-[10px] font-semibold text-foreground">
                  {q.origem}
                </span>
              )}
              {!temGabarito(q) && (
                <span className="ml-1.5 rounded bg-mark-red-soft px-1.5 py-0.5 text-[10px] font-semibold text-foreground">
                  sem gabarito
                </span>
              )}
              <Relevancia
                materia={q.materia || materiaPadrao}
                assunto={q.assunto}
                relevanciaMateria={q.relevancia_materia}
                relevanciaAssunto={q.relevancia_assunto}
              />
            </header>
            <p className="text-[15px] leading-relaxed">
              <Marcado texto={q.enunciado} />
            </p>
            <ul className="mt-3 space-y-2">
              {q.alternativas.map((a) => {
                const marcada = respostas[q.id] === a.letra;
                return (
                  <li key={a.letra}>
                    <button
                      type="button"
                      onClick={() => onResponder(q, a.letra, a.correta)}
                      className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${
                        mostrar
                          ? a.correta
                            ? "border-mark-blue bg-mark-blue-soft/40"
                            : "border-mark-red/60"
                          : marcada
                            ? "border-primary bg-secondary"
                            : "border-border"
                      }`}
                    >
                      <span className="font-bold">{a.letra})</span> <Marcado texto={a.texto} />
                      {mostrar && a.explicacao && (
                        <p
                          className={`mt-2 text-xs leading-relaxed ${
                            a.correta ? "text-mark-blue" : "text-mark-red"
                          }`}
                        >
                          <Marcado texto={a.explicacao} />
                        </p>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
            {mostrar && (
              <div className="mt-3 space-y-2 rounded-lg bg-secondary p-3 text-sm leading-relaxed">
                <p>
                  <span className="font-semibold text-primary">
                    {temGabarito(q)
                      ? `Gabarito: ${q.alternativas.find((a) => a.correta)?.letra}. `
                      : "Gabarito não informado nesta prova. "}
                  </span>
                  {q.explicacao?.trim() ? (
                    <Marcado texto={q.explicacao} />
                  ) : (
                    <span className="text-muted-foreground">
                      Esta prova não trouxe comentário. Peça a explicação da IA na aba Questões.
                    </span>
                  )}
                </p>
                <FonteCelsoCunha assunto={q.assunto} materia={q.materia || materiaPadrao} />
              </div>
            )}
            <div className="no-print mt-3">
              <Button size="sm" variant="ghost" onClick={() => onAlternarCorrecao(q)}>
                {mostrar ? "Ocultar gabarito" : "Ver gabarito comentado"}
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** "LÍNGUA PORTUGUESA" -> "Língua Portuguesa" para o rótulo do botão. */
function nomeMateriaBonito(nome: string): string {
  if (nome !== nome.toUpperCase()) return nome;
  const menores = new Set(["de", "da", "do", "das", "dos", "e"]);
  return nome
    .toLowerCase()
    .split(" ")
    .map((w, i) => (i > 0 && menores.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

function ProvaPage() {
  const { acervo, atualizar } = useAcervo();
  const { edital } = useEdital();
  const MATERIAS = todasAsMaterias(edital);
  const [materiaSel, setMateriaSel] = useState("");
  const materia = MATERIAS.includes(materiaSel) ? materiaSel : (MATERIAS[0] ?? "");
  const semMaterias = MATERIAS.length === 0;
  const setMateria = setMateriaSel;
  const [provas, setProvas] = useState<Record<string, Questao[]>>({});
  const [respostas, setRespostas] = useState<Record<string, string>>({});
  const [corrigida, setCorrigida] = useState<Record<string, boolean>>({});
  // Fonte única de banca (25/12/2026): o estudo ativo manda — nada de
  // banca prevista da Trilha nem padrão de outra banca nesta tela.
  const banca = bancaDoEstudoAtivo(edital.bancaAtiva);
  const ehVunesp = banca === "VUNESP";
  /** O dia do plano de hoje — é ele que diz qual Par estudar em Treinar. */
  const diaHoje = planoDia(hojeIso());
  // Mesmos 3 cartões, na mesma ordem, nas 3 bancas (25/12/2026):
  // "banco" = Prova de 20 questões; "pares" = Prova em pares (só
  // VUNESP tem deck; outra banca, lacuna nomeada); "simulado" =
  // Simulado completo (VUNESP 80 do Escrevente, ?modo=simulado&n=1|2|3;
  // Cebraspe/FCC montam o deles na aba Prova do estudo).
  const navigate = useNavigate();
  const busca = Route.useSearch();
  const numeroBusca = busca.n === 1 || busca.n === 2 || busca.n === 3 ? busca.n : null;
  const [modo, setModo] = useState<"banco" | "pares" | "simulado">(
    busca.modo === "simulado" && numeroBusca ? "simulado" : "banco",
  );
  const [simuladoN, setSimuladoN] = useState<number>(numeroBusca ?? 1);
  const [tentativa, setTentativa] = useState<TentativaSimulado | null>(null);
  const montadoPara = useRef<number | null>(null);
  const [agora, setAgora] = useState(() => Date.now());
  const [tempoEsgotado, setTempoEsgotado] = useState(false);

  // Banco na nuvem das questões extraídas dos PDFs, sincronizado com o aparelho.
  const listar = useServerFn(listarQuestoesExtraidas);
  const banco = useQuery({ queryKey: ["questoes-extraidas"], queryFn: () => listar({}) });

  useEffect(() => {
    const nuvem = banco.data;
    if (!nuvem?.length) return;
    const local = lerAcervo().extraidas;
    const mapa = new Map(local.map((q) => [q.id, q]));
    for (const q of nuvem) if (!mapa.has(q.id)) mapa.set(q.id, q);
    const juntas = Array.from(mapa.values());
    if (juntas.length !== local.length) atualizar({ extraidas: juntas });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [banco.data]);

  // Entrada direta pela URL (?modo=simulado&n=2) ou botão voltar.
  useEffect(() => {
    if (busca.modo === "simulado" && numeroBusca) {
      setModo("simulado");
      setSimuladoN(numeroBusca);
    }
  }, [busca.modo, numeroBusca]);

  // Ao sair do simulado, a tentativa da tela é descartada (a guardada
  // em localStorage fica — voltar retoma do mesmo ponto).
  useEffect(() => {
    if (modo !== "simulado") {
      montadoPara.current = null;
      setTentativa(null);
      setTempoEsgotado(false);
    }
  }, [modo]);

  // Só acervo da banca do estudo ativo: questão de outra banca
  // (FCC/FUNDATEC do Caderno Muse 2) não entra na Prova VUNESP.
  const disponivel = filtrarBancoDaBanca(bancoLocal(edital, acervo, banco.data ?? []), banca);
  // Top 7 da própria banca: fora da VUNESP, nunca ordenar pelo Top 7
  // VUNESP (lista vazia = sem prioridade de assunto de outra banca).
  const montar20 = (m: string) =>
    montarProvaLocal(disponivel, m, ALVO, null, ehVunesp ? undefined : []);
  const previa = montar20(materia);
  // "Provas reais deste acervo" agrupadas por banca + prova + ano +
  // cargo, sem deck de pares; tocar numa prova abre as questões dela.
  const provasBanco = provasDoBanco(disponivel, banca);
  const [provaAberta, setProvaAberta] = useState<string | null>(null);
  const grupoProvaAberta = provasBanco.find((p) => p.chave === provaAberta) ?? null;
  const questoesProvaAberta = questoesDaProva(disponivel, provaAberta, banca);
  const respondidasProvaAberta = questoesProvaAberta.filter((q) => respostas[q.id]);
  const acertosProvaAberta = respondidasProvaAberta.filter((q) =>
    q.alternativas.some((a) => a.correta && a.letra === respostas[q.id]),
  ).length;

  function abrirProva(chave: string) {
    setProvaAberta(chave);
    // A prova aberta nasce abaixo do cartão — rola até ela.
    requestAnimationFrame(() =>
      document.getElementById("prova-aberta")?.scrollIntoView({ behavior: "smooth" }),
    );
  }

  // Banco do simulado: banco local + versões dos pares (só VUNESP com
  // gabarito). Não passa pelo filtro do edital ativo — o simulado é do
  // Escrevente (TJ SP), com a distribuição própria dele.
  const bancoSim = useMemo(
    () => bancoSimulado(edital, acervo, banco.data ?? []),
    [edital, acervo, banco.data],
  );
  const mapaSim = useMemo(() => new Map(bancoSim.map((q) => [q.id, q])), [bancoSim]);
  const questoesSimulado = useMemo(
    () =>
      (tentativa?.ids ?? [])
        .map((id) => mapaSim.get(id))
        .filter((q): q is Questao => !!q),
    [tentativa, mapaSim],
  );

  // Monta o simulado uma vez (ou retoma a tentativa guardada): a mesma
  // lista vale para as duas partes de 40 questões.
  useEffect(() => {
    if (modo !== "simulado") return;
    if (!ehVunesp) return;
    if (banco.isPending) return;
    if (montadoPara.current === simuladoN) return;
    montadoPara.current = simuladoN;
    const guardada = lerTentativa(simuladoN);
    if (guardada && guardada.ids.length > 0) {
      // Tentativa guardada já expirada e SEM nenhuma resposta não
      // nasceu: o cronômetro recomeça agora, com a mesma lista —
      // nunca abrir o simulado já "Tempo esgotado" com 0 respondidas
      // (conferência 25/12/2026). Expirada COM respostas é tentativa
      // real encerrada e continua esgotada.
      const expirada = guardada.inicio + DURACAO_SIMULADO_MINUTOS * 60_000 <= Date.now();
      const semRespostas = Object.keys(guardada.respostas).length === 0;
      const retomada =
        expirada && semRespostas ? { ...guardada, inicio: Date.now() } : guardada;
      if (retomada !== guardada) salvarTentativa(simuladoN, retomada);
      setAgora(Date.now());
      setTempoEsgotado(false);
      setTentativa(retomada);
      setRespostas((r) => ({ ...r, ...retomada.respostas }));
      return;
    }
    // Encadeia os simulados anteriores: nunca repetir a mesma versão;
    // variante só em outro simulado, com outra alternativa correta.
    const jaUsadas = new Set<string>();
    const jaUsadosStems = new Set<string>();
    for (let anterior = 1; anterior < simuladoN; anterior += 1) {
      const t = lerTentativa(anterior);
      if (!t) continue;
      for (const id of t.ids) {
        jaUsadas.add(id);
        jaUsadosStems.add(stemDaQuestao({ id } as Questao));
      }
    }
    const montado = montarSimulado(
      bancoSim,
      DISTRIBUICAO_SIMULADO_ESCREVENTE,
      jaUsadas,
      jaUsadosStems,
    );
    const nova: TentativaSimulado = {
      ids: montado.questoes.map((q) => q.id),
      respostas: {},
      inicio: Date.now(),
    };
    salvarTentativa(simuladoN, nova);
    setAgora(Date.now());
    setTempoEsgotado(false);
    setTentativa(nova);
    if (montado.faltam > 0) {
      const detalhe = Object.entries(montado.porMateria)
        .filter(([, p]) => p.faltam > 0)
        .map(([m, p]) => `${m}: faltam ${p.faltam}`)
        .join("; ");
      toast.warning(
        `Simulado ${simuladoN} montado com ${montado.questoes.length} de 80 questões — ${detalhe}.`,
      );
    } else {
      toast.success(
        `Simulado ${simuladoN} montado: 80 questões, ~5h45. Sem consulta, com cronômetro corrido.`,
      );
    }
  }, [modo, simuladoN, banco.isPending, bancoSim, ehVunesp]);

  // Persiste as respostas da tentativa a cada toque.
  useEffect(() => {
    if (modo !== "simulado" || !tentativa) return;
    const respostasSimulado = Object.fromEntries(
      tentativa.ids.filter((id) => respostas[id]).map((id) => [id, respostas[id]!]),
    );
    salvarTentativa(simuladoN, { ...tentativa, respostas: respostasSimulado });
  }, [modo, simuladoN, tentativa, respostas]);

  // Cronômetro do simulado: ~5h45 corridos, a partir do início guardado.
  const fimSimulado = tentativa ? tentativa.inicio + DURACAO_SIMULADO_MINUTOS * 60_000 : 0;
  const restanteMs = tentativa ? fimSimulado - agora : 0;
  useEffect(() => {
    if (modo !== "simulado" || !tentativa || tempoEsgotado) return;
    const t = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(t);
  }, [modo, tentativa, tempoEsgotado]);

  useEffect(() => {
    if (modo !== "simulado" || !tentativa || tempoEsgotado) return;
    if (restanteMs <= 0) {
      setTempoEsgotado(true);
      setCorrigida((c) => ({
        ...c,
        ...Object.fromEntries(tentativa.ids.map((id) => [id, true])),
      }));
      toast.info("Tempo esgotado — confira a correção do simulado.");
    }
  }, [modo, tentativa, tempoEsgotado, restanteMs]);

  const questoes = (provas[materia] ?? []).filter((q) => questaoPermitida(edital, q));
  const respondidas = questoes.filter((q) => respostas[q.id ?? ""]).length;
  const assuntos = agruparAssuntos(questoes);
  const resolvidas = questoes.filter((q) => temGabarito(q)).length;
  const comExplicacao = questoes.filter((q) => q.explicacao?.trim()).length;

  const respondidasSimulado = questoesSimulado.filter((q) => respostas[q.id ?? ""]).length;
  const assuntosSimulado = agruparAssuntos(questoesSimulado);
  // Faltas do banco para este simulado (0 quando o banco está completo).
  const faltasSimulado = Object.entries(DISTRIBUICAO_SIMULADO_ESCREVENTE)
    .map(([materiaDist, alvo]) => ({
      materia: materiaDist,
      faltam:
        alvo -
        questoesSimulado.filter((q) => q.materia.toLowerCase() === materiaDist.toLowerCase())
          .length,
    }))
    .filter((f) => f.faltam > 0);
  const totalFaltasSimulado = faltasSimulado.reduce((s, f) => s + f.faltam, 0);

  /** Montagem local, sem IA: usa as questões dos PDFs e do acervo. */
  function montarLocal() {
    const montada = montar20(materia);
    if (!montada.questoes.length) {
      toast.error(
        `Nenhuma questão de ${materia} no acervo desta banca.`,
      );
      return;
    }
    setProvas((p) => ({ ...p, [materia]: montada.questoes }));
    toast.success(
      montada.faltam
        ? textoFaltaProva20(montada.questoes.length, ALVO)
        : `20 questões de ${materia} montadas sem gastar IA.`,
    );
  }

  function responder(q: Questao, letra: string, correta: boolean) {
    setRespostas((r) => ({ ...r, [q.id]: letra }));
    registrarResposta({ ...q, materia: q.materia || materia }, correta);
  }

  function alternarCorrecao(q: Questao) {
    setCorrigida((c) => ({ ...c, [q.id]: !(c[q.id] ?? false) }));
  }

  function irParaModo(m: "banco" | "pares" | "simulado", n?: number) {
    if (m === "simulado") {
      const numero = n ?? simuladoN;
      setSimuladoN(numero);
      setModo("simulado");
      navigate({ to: "/prova-interativa", search: { modo: "simulado", n: numero } });
    } else {
      setModo(m);
      navigate({ to: "/prova-interativa", search: {} });
    }
  }

  return (
    <AppShell
      titulo="Prova interativa"
      descricao={
        modo === "pares"
          ? ehVunesp
            ? "Pares do TJ SP (VUNESP): cada questão em 3 versões, com o artigo escrito e o inciso que decide (★)."
            : `Prova em pares neste estudo (${banca}).`
          : modo === "simulado"
            ? ehVunesp
              ? `Simulado completo ${simuladoN} — 80 questões do Escrevente montadas do banco (Caderno Muse + pares + acervo), sem consulta, com cronômetro de ~5h45.`
              : `Simulado completo neste estudo (${banca}), no formato do edital do cargo.`
            : `Prova de 20 questões da matéria escolhida, do acervo deste estudo, principalmente do Top 7 contado da ${banca}.`
      }
    >
      <AbasGrupo abas={ABAS_TREINAR} />
      <FiltroConcurso compacto travado />
      <DirecaoPlano tela="treinar" dia={diaHoje} />
      <div className="no-print flex gap-2" role="tablist" aria-label="Modo da prova">
        <button
          type="button"
          role="tab"
          aria-selected={modo === "banco"}
          onClick={() => irParaModo("banco")}
          className={`flex-1 rounded-lg border px-3 py-2 text-sm transition-colors ${
            modo === "banco"
              ? "border-primary bg-primary text-primary-foreground font-semibold"
              : "border-border text-muted-foreground"
          }`}
        >
          Prova de 20 questões
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={modo === "pares"}
          onClick={() => irParaModo("pares")}
          className={`flex-1 rounded-lg border px-3 py-2 text-sm transition-colors ${
            modo === "pares"
              ? "border-primary bg-primary text-primary-foreground font-semibold"
              : "border-border text-muted-foreground"
          }`}
        >
          Prova em pares
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={modo === "simulado"}
          onClick={() => irParaModo("simulado")}
          className={`flex-1 rounded-lg border px-3 py-2 text-sm transition-colors ${
            modo === "simulado"
              ? "border-primary bg-primary text-primary-foreground font-semibold"
              : "border-border text-muted-foreground"
          }`}
        >
          Simulado completo
        </button>
      </div>
      {modo === "pares" ? (
        <SecaoParesEstrategicos bancaAtual={banca} paresDoDia={ehVunesp && diaHoje ? paresDoFluxo(diaHoje, aulaPrimeiro(diaHoje)) : undefined} />
      ) : modo === "simulado" && !ehVunesp ? (
        <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
          <p className="text-sm font-semibold">Simulado completo</p>
          <p className="text-sm text-muted-foreground">
            O simulado deste estudo ({banca}) é montado na aba Prova do estudo ativo, no
            formato do edital do cargo, só com o acervo desta banca. O de 80 questões é do
            Escrevente (VUNESP) e não é reutilizado aqui.
          </p>
        </section>
      ) : modo === "simulado" ? (
        <>
          <section className="no-print space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
            <p className="text-sm font-semibold">
              Simulado {simuladoN} — {questoesSimulado.length} de 80 questões
            </p>
            <p className="text-sm">
              Tempo restante:{" "}
              <span className="font-display text-xl font-bold">
                {tempoEsgotado ? "Esgotado" : formatarCronometro(restanteMs)}
              </span>
              {tempoEsgotado
                ? " — correção liberada."
                : " — o cronômetro corre sem parar, como na prova."}
            </p>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>
                  {respondidasSimulado} respondidas ·{" "}
                  {Math.max(0, questoesSimulado.length - respondidasSimulado)} restantes
                </span>
                <span>{questoesSimulado.length}/80 questões</span>
              </div>
              <Progress
                value={
                  questoesSimulado.length
                    ? (respondidasSimulado / questoesSimulado.length) * 100
                    : 0
                }
              />
            </div>

            {totalFaltasSimulado > 0 && (
              <p className="rounded-lg border border-border bg-secondary p-3 text-xs leading-relaxed">
                Faltam {totalFaltasSimulado} questões no banco para este simulado (
                {faltasSimulado.map((f) => `${f.materia}: ${f.faltam}`).join("; ")}). Elas entram
                quando as versões forem extraídas, antes de 20/02.
              </p>
            )}

            <div className="grid gap-2 sm:grid-cols-2">
              <Button
                variant="outline"
                disabled={!questoesSimulado.length}
                onClick={() =>
                  setCorrigida((c) => ({
                    ...c,
                    ...Object.fromEntries(questoesSimulado.map((q) => [q.id, true])),
                  }))
                }
              >
                Correção automática
              </Button>
              <Button
                variant="outline"
                disabled={!questoesSimulado.length}
                onClick={() => window.print()}
              >
                <Download className="mr-2 size-4" /> Baixar PDF
              </Button>
            </div>
            <LegendaCores />
          </section>

          <ResumoRelevancia itens={assuntosSimulado} />

          {!tentativa ? (
            <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Montando o Simulado {simuladoN}…
            </p>
          ) : questoesSimulado.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Nenhuma questão montada para o Simulado {simuladoN} — o banco ainda não cobre a
              distribuição.
            </p>
          ) : (
            <ListaQuestoes
              questoes={questoesSimulado}
              materiaPadrao="Simulado"
              banca={banca}
              respostas={respostas}
              corrigida={corrigida}
              onResponder={responder}
              onAlternarCorrecao={alternarCorrecao}
            />
          )}
        </>
      ) : (
        <>
      <section className="no-print space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        {semMaterias ? (
          <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
            Nenhuma matéria deste edital/banca/cargo. Ajuste o filtro do concurso ou cadastre as
            matérias em “Incluir”.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {MATERIAS.map((m) => {
              const total = montar20(m).disponiveis;
              return (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMateria(m)}
                  className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                    materia === m
                      ? "border-primary bg-primary text-primary-foreground font-semibold"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  <span className="block font-semibold leading-snug">{m}</span>
                  <span className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold opacity-80">
                    {ehDoEdital(edital, m) && (
                      <span className="rounded bg-secondary/70 px-1 py-px text-[10px]">Edital</span>
                    )}
                    <span>{total} questão(ões)</span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          <p>
            Acervo deste estudo: {previa.disponiveis} questões de {materia || "—"} da {banca},
            sem gastar crédito de IA.
          </p>
          {previa.faltam > 0 && (
            <p className="mt-1.5 rounded-lg border border-border bg-secondary p-3 text-xs leading-relaxed">
              {textoFaltaProva20(Math.min(ALVO, previa.disponiveis), ALVO)}
            </p>
          )}
          {provasBanco.length > 0 && (
            <>
              <p className="mt-1.5 font-semibold">
                Provas reais deste acervo — toque para fazer a prova
              </p>
              <div className="mt-1 grid gap-2">
                {provasBanco.map((p) => (
                  <button
                    key={p.chave}
                    type="button"
                    aria-pressed={provaAberta === p.chave}
                    onClick={() => abrirProva(p.chave)}
                    className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                      provaAberta === p.chave
                        ? "border-primary bg-primary text-primary-foreground font-semibold"
                        : "border-border"
                    }`}
                  >
                    {p.rotulo} — {p.textoColeta}
                    {p.comGabarito < p.questoes.length
                      ? ` (${p.comGabarito} com gabarito)`
                      : " com gabarito"}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>
              {respondidas} respondidas · {Math.max(0, questoes.length - respondidas)} restantes
            </span>
            <span>
              {questoes.length}/{ALVO} questões
            </span>
          </div>
          <Progress value={questoes.length ? (respondidas / questoes.length) * 100 : 0} />
          {questoes.length > 0 && (
            <p className="text-xs text-muted-foreground">
              {resolvidas} com gabarito · {comExplicacao} com explicação da própria prova
            </p>
          )}
        </div>

        <Button className="w-full" disabled={semMaterias} onClick={montarLocal}>
          {semMaterias
            ? "Selecione um edital com matérias"
            : `Montar ${Math.min(ALVO, previa.disponiveis)} questões (${nomeMateriaBonito(materia)})`}
        </Button>

        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            variant="outline"
            disabled={!questoes.length}
            onClick={() =>
              setCorrigida((c) => ({ ...c, ...Object.fromEntries(questoes.map((q) => [q.id, true])) }))
            }
          >
            Correção automática
          </Button>
          <Button variant="outline" disabled={!questoes.length} onClick={() => window.print()}>
            <Download className="mr-2 size-4" /> Baixar PDF
          </Button>
        </div>
        <LegendaCores />
      </section>

      {provaAberta ? (
        <section id="prova-aberta" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold">{grupoProvaAberta?.rotulo ?? provaAberta}</p>
            <button
              type="button"
              onClick={() => setProvaAberta(null)}
              className="rounded-lg border border-border px-3 py-1.5 text-sm"
            >
              Trocar de prova
            </button>
          </div>
          <p className="text-sm text-muted-foreground">
            {respondidasProvaAberta.length} de {questoesProvaAberta.length} respondidas ·{" "}
            {acertosProvaAberta} acertos
            {questoesProvaAberta.length &&
            respondidasProvaAberta.length === questoesProvaAberta.length
              ? ` · prova concluída: ${acertosProvaAberta}/${questoesProvaAberta.length}`
              : ""}
          </p>
          <ListaQuestoes
            questoes={questoesProvaAberta}
            materiaPadrao={materia}
            banca={banca}
            respostas={respostas}
            corrigida={corrigida}
            onResponder={responder}
            onAlternarCorrecao={alternarCorrecao}
          />
        </section>
      ) : (
        <>
      <ResumoRelevancia itens={assuntos} />

      {questoes.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          {previa.disponiveis
            ? `Toque em “Montar ${Math.min(ALVO, previa.disponiveis)} questões (${nomeMateriaBonito(materia)})” para começar.`
            : `Nenhuma questão de ${materia} no seu banco ainda. Anexe o PDF da prova em “Incluir → Provas anteriores”.`}
        </p>
      ) : (
        <ListaQuestoes
          questoes={questoes}
          materiaPadrao={materia}
          banca={banca}
          respostas={respostas}
          corrigida={corrigida}
          onResponder={responder}
          onAlternarCorrecao={alternarCorrecao}
        />
      )}
        </>
      )}
        </>
      )}

      <BotaoFinalizarEstudo dia={diaHoje} cargo={cargoPlanoDoCargoAtivo(edital.cargoAtivo)} />
    </AppShell>
  );
}
