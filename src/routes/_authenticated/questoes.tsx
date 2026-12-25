import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { CheckCircle2, Pencil, Plus, Star, Trash2, XCircle } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { BotaoFinalizarEstudo } from "@/components/BotaoFinalizarEstudo";
import { DirecaoPlano } from "@/components/DirecaoPlano";
import { AudioExplicacao } from "@/components/AudioExplicacao";
import { AlertaErroAcima, AnotarAlertaErro } from "@/components/AlertaErro";
import { chaveAlertaQuestao } from "@/lib/alertas-erro";
import { FonteCelsoCunha } from "@/components/FonteCelsoCunha";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_TREINAR } from "@/lib/navegacao";
import { FiltroConcurso } from "@/components/FiltroConcurso";
import { Marcado, LegendaCores } from "@/components/Marcado";
import { Relevancia, ResumoRelevancia, agruparAssuntos } from "@/components/Relevancia";
import { Button } from "@/components/ui/button";
import { CampoFormatado } from "@/components/CampoFormatado";
import { lerAcervo, salvarAcervo, useAcervo } from "@/lib/acervo";
import {
  assuntosComQuestoes,
  provasExtraidas,
  questoesDaMateria,
  questoesPendentes,
  reclassificar,
} from "@/lib/questoes-pdf";
import {
  contarExtraidasDoPdf,
  ehExtraidaDoPdf,
  limparExtraidasDoPdf,
} from "@/lib/limpeza-pdf";
import {
  listarQuestoesExtraidas,
  removerExtraidasDoPdf,
  removerQuestao,
  salvarQuestoesExtraidas,
} from "@/lib/questoes-banco.functions";
import { salvarEstado } from "@/lib/sync.functions";
import {
  ehDoEdital,
  grupoDaMateria,
  materiasPorGrupo,
  questaoPermitida,
  todasAsMaterias,
  topicosDaMateria,
  useEdital,
} from "@/lib/edital";
import { type Questao } from "@/lib/ai.functions";
import { assuntoCanonico, corrigirAssuntoMisturado } from "@/lib/assunto-canonico";
import { resolverMateria } from "@/lib/resolver-materia";
import { registrarResposta } from "@/lib/revisao";
import { hojeIso } from "@/lib/trilha";
import { bancaDoEstudoAtivo } from "@/lib/estudo-ativo";
import { cargoPlanoDoCargoAtivo, planoDia } from "@/lib/plano-vunesp";
import { aulaPrimeiro } from "@/lib/aulas-vunesp";
import { paresDoFluxo } from "@/lib/direcao-plano";
import { daCadastrada, daCadernoMuse, daCadernoMuse2, daCadernoMuse3, daCadernoMuse4, daCadernoMuse5, editalDoCargo, ehDoCaderno, questoesDoCaderno, questoesDoCaderno2, questoesDoCaderno3, questoesDoCaderno4, questoesDoCaderno5, questoesDosPares, semEnunciadoRepetido } from "@/lib/prova-local";
import { questoesTreinaveis } from "@/lib/caderno-muse";
import { questoesTreinaveis2 } from "@/lib/caderno-muse-2";
import { questoesTreinaveis3 } from "@/lib/caderno-muse-3";
import { questoesTreinaveis4 } from "@/lib/caderno-muse-4";
import { questoesTreinaveis5 } from "@/lib/caderno-muse-5";
import { SecaoExisteOuInventado } from "@/components/ExisteOuInventado";
import { SecaoParesEstrategicos } from "@/components/ProvaEmPares";
import { QuestoesPorLink } from "@/components/QuestoesPorLink";
import { ProximaParteDoFluxoHoje } from "@/components/BotaoProximaParte";


export const Route = createFileRoute("/_authenticated/questoes")({
  validateSearch: (search: Record<string, unknown>) => ({
    materia: typeof search['materia'] === "string" ? search['materia'] : undefined,
    assunto: typeof search['assunto'] === "string" ? search['assunto'] : undefined,
    par: typeof search['par'] === "string" ? search['par'] : undefined,
    rodada: typeof search['rodada'] === "string" ? search['rodada'] : undefined,
    secao: typeof search['secao'] === "string" ? search['secao'] : undefined,
  }),

  head: () => ({

    meta: [
      { title: "Questões do banco por matéria | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Questões das suas provas, cadastradas e do Caderno Muse, por matéria do edital, com gabarito.",
      },
      { property: "og:title", content: "Questões do banco por matéria" },
      {
        property: "og:description",
        content: "Resolva as questões da matéria, veja o gabarito e anote sua explicação.",
      },
    ],
  }),
  component: QuestoesPage,
});

const GRUPOS = ["Conhecimento Geral", "Conhecimento Específico"] as const;

function CartaoQuestao({
  questao,
  numero,
  onAtualizar,
  onExcluir,
  onFavoritar,
}: {
  questao: Questao;
  numero: number;
  /** Presente só nas questões extraídas de PDF (gabarito e explicação editáveis). */
  onAtualizar?: (q: Questao) => void;
  /** Exclui a questão do aparelho e da conta. */
  onExcluir?: (q: Questao) => void;
  /** Marca/desmarca a estrela de estudo direcionado. */
  onFavoritar?: (q: Questao) => void;
}) {
  const [escolha, setEscolha] = useState<string | null>(null);
  const [minha, setMinha] = useState("");
  const [editando, setEditando] = useState(false);
  const [rascunho, setRascunho] = useState<Questao>(questao);
  const respondida = escolha !== null;
  const correta = questao.alternativas.find((a) => a.correta);
  const chaveAlerta = chaveAlertaQuestao(questao.id, questao.enunciado);

  const LETRAS = "ABCDEFGH";
  const rascunhoValido =
    rascunho.enunciado.trim().length > 3 &&
    rascunho.alternativas.filter((a) => a.texto.trim().length > 0).length >= 2;

  function abrirEdicao() {
    setRascunho(questao);
    setEditando(true);
  }

  function salvarEdicao() {
    const alternativas = rascunho.alternativas
      .filter((a) => a.texto.trim().length > 0)
      .map((a, i) => ({ ...a, letra: LETRAS[i] ?? a.letra, texto: a.texto.trim() }));
    onAtualizar?.({
      ...questao,
      enunciado: rascunho.enunciado.trim(),
      explicacao: rascunho.explicacao ?? "",
      alternativas,
    });
    setEditando(false);
    setEscolha(null);
    toast.success("Questão salva.");
  }


  function escolher(letra: string) {
    setEscolha(letra);
    if (correta) registrarResposta(questao, letra === correta.letra);
  }

  function definirGabarito(letra: string) {
    onAtualizar?.({
      ...questao,
      alternativas: questao.alternativas.map((a) => ({ ...a, correta: a.letra === letra })),
    });
  }

  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-card">
      <header className="mb-2 text-xs font-semibold text-muted-foreground">
        <h3 className="text-sm font-bold text-foreground">
          Questão {numero} — {questao.titulo ?? [questao.materia, questao.assunto, questao.banca].filter(Boolean).join(" · ")}
        </h3>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          {questao.origem && (
            <span className="rounded bg-mark-yellow-soft px-2 py-0.5 text-[10px] font-semibold text-foreground">
              {questao.origem}
            </span>
          )}
          {onAtualizar && !correta && (
            <span className="rounded bg-mark-red-soft px-2 py-0.5 text-[10px] font-semibold text-foreground">
              sem gabarito
            </span>
          )}
          {!editando && (onFavoritar || onAtualizar || onExcluir) && (
            <span className="ml-auto flex items-center gap-1.5">
              {onFavoritar && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 gap-1.5 px-2 text-[11px]"
                  aria-pressed={!!questao.favorita}
                  aria-label={questao.favorita ? "Remover dos favoritos" : "Favoritar questão"}
                  onClick={() => onFavoritar(questao)}
                >
                  <Star
                    className={`size-3.5 ${questao.favorita ? "fill-mark-yellow text-mark-yellow" : ""}`}
                  />
                  {questao.favorita ? "Favorita" : "Favoritar"}
                </Button>
              )}
              {onAtualizar && (
                <Button size="sm" variant="outline" className="h-7 gap-1.5 px-2 text-[11px]" onClick={abrirEdicao}>
                  <Pencil className="size-3.5" /> Editar
                </Button>
              )}
              {onExcluir && (
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 gap-1.5 px-2 text-[11px] text-destructive"
                  aria-label="Excluir questão"
                  onClick={() => {
                    if (window.confirm("Excluir esta questão?")) onExcluir(questao);
                  }}
                >
                  <Trash2 className="size-3.5" /> Excluir
                </Button>
              )}
            </span>
          )}
        </div>


        <Relevancia
          materia={questao.materia}
          assunto={questao.assunto}
          relevanciaMateria={questao.relevancia_materia}
          relevanciaAssunto={questao.relevancia_assunto}
        />
      </header>

      {editando && (
        <div className="space-y-3 rounded-lg border border-primary/40 bg-secondary/40 p-3">
          <div>
            <label className="text-xs font-semibold text-muted-foreground">Enunciado</label>
            <CampoFormatado
              rows={6}
              value={rascunho.enunciado}
              onChange={(v) => setRascunho({ ...rascunho, enunciado: v })}
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold text-muted-foreground">
              Alternativas (marque o gabarito na letra)
            </span>
            {rascunho.alternativas.map((a, i) => (
              <div key={i} className="flex items-start gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setRascunho({
                      ...rascunho,
                      alternativas: rascunho.alternativas.map((x, j) => ({ ...x, correta: i === j })),
                    })
                  }
                  className={`mt-1 size-7 shrink-0 rounded-full border text-[11px] font-bold ${
                    a.correta
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {LETRAS[i] ?? a.letra}
                </button>
                <div className="flex-1">
                  <CampoFormatado
                    rows={2}
                    value={a.texto}
                    onChange={(v) =>
                      setRascunho({
                        ...rascunho,
                        alternativas: rascunho.alternativas.map((x, j) =>
                          i === j ? { ...x, texto: v } : x,
                        ),
                      })
                    }
                  />
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="mt-1 shrink-0 px-2"
                  onClick={() =>
                    setRascunho({
                      ...rascunho,
                      alternativas: rascunho.alternativas.filter((_, j) => j !== i),
                    })
                  }
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            ))}
            <Button
              size="sm"
              variant="outline"
              disabled={rascunho.alternativas.length >= 8}
              onClick={() =>
                setRascunho({
                  ...rascunho,
                  alternativas: [
                    ...rascunho.alternativas,
                    {
                      letra: LETRAS[rascunho.alternativas.length] ?? "?",
                      texto: "",
                      correta: false,
                      explicacao: "",
                    },
                  ],
                })
              }
            >
              <Plus className="mr-1.5 size-3.5" /> Adicionar alternativa
            </Button>
          </div>

          <div>
            <label className="text-xs font-semibold text-muted-foreground">Explicação (opcional)</label>
            <CampoFormatado
              rows={3}
              value={rascunho.explicacao ?? ""}
              onChange={(v) => setRascunho({ ...rascunho, explicacao: v })}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" disabled={!rascunhoValido} onClick={salvarEdicao}>
              Salvar
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setEditando(false)}>
              Cancelar
            </Button>
            {!rascunhoValido && (
              <span className="text-[11px] text-muted-foreground">
                Preencha o enunciado e ao menos 2 alternativas.
              </span>
            )}
          </div>
        </div>
      )}

      {!editando && <AlertaErroAcima chave={chaveAlerta} />}
      {!editando && (
      <p className="whitespace-pre-line text-[15px] leading-relaxed">
        <Marcado texto={questao.enunciado} />
      </p>
      )}


      {!editando && (
      <ul className="mt-3 space-y-2">

        {questao.alternativas.map((a) => {
          const escolhida = escolha === a.letra;
          const estado = !respondida
            ? "border-border"
            : a.correta
              ? "border-mark-blue bg-mark-blue-soft/40"
              : escolhida
                ? "border-mark-red bg-mark-red-soft/40"
                : "border-border opacity-70";
          return (
            <li key={a.letra}>
              <button
                type="button"
                disabled={respondida}
                onClick={() => escolher(a.letra)}
                className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${estado}`}
              >
                <span className="font-bold">{a.letra})</span> <Marcado texto={a.texto} />
                {respondida && (
                  <p className="mt-2 flex gap-1.5 text-xs text-muted-foreground">
                    {a.correta ? (
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-mark-blue" />
                    ) : (
                      <XCircle className="mt-0.5 size-3.5 shrink-0 text-mark-red" />
                    )}
                    <Marcado texto={a.explicacao} />
                  </p>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      )}

      {!editando && respondida && (

        <div className="mt-3 rounded-lg bg-secondary p-3 text-sm">
          <p className="font-semibold text-primary">
            {correta ? `Gabarito: ${correta.letra}` : "Gabarito não informado nesta prova"}
            {correta && escolha !== correta.letra && (
              <span className="ml-2 font-normal text-mark-red">
                sua marcação: {escolha} (erro grifado em vermelho)
              </span>
            )}
          </p>
          {questao.explicacao && (
            <p className="mt-1.5 leading-relaxed">
              <Marcado texto={questao.explicacao} />
            </p>
          )}
          <FonteCelsoCunha assunto={questao.assunto} materia={questao.materia} />
          <AudioExplicacao audio={questao.audio} />
          <AnotarAlertaErro chave={chaveAlerta} errou={!!correta && escolha !== correta.letra} />
        </div>
      )}

      {onAtualizar && !editando && (
        <div className="mt-3 space-y-2 rounded-lg border border-dashed border-border p-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="font-semibold">Gabarito correto:</span>
            {questao.alternativas.map((a) => (
              <button
                key={a.letra}
                type="button"
                onClick={() => definirGabarito(a.letra)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                  a.correta
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground"
                }`}
              >
                {a.letra}
              </button>
            ))}
          </div>

          <CampoFormatado
            rows={2}
            value={minha}
            maxLength={2000}
            onChange={(v) => setMinha(v.slice(0, 2000))}
            placeholder="Minha explicação (sem IA)…"
          />
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={minha.trim().length < 3}
              onClick={() => {
                onAtualizar({ ...questao, explicacao: minha.trim() });
                setMinha("");
                toast.success("Explicação salva no aparelho.");
              }}
            >
              Salvar minha explicação
            </Button>
          </div>
        </div>
      )}
    </article>
  );
}

function QuestoesPage() {
  const { acervo, atualizar } = useAcervo();
  const { edital } = useEdital();
  const busca = Route.useSearch();
  // O endereço traz o nome canônico da matéria (?materia=Noções de Informática),
  // mas o edital importado pode ter outro nome ("Informática"). Resolve antes
  // de escolher o grupo e a matéria — sem isso, a tela caía na primeira
  // matéria do grupo sem avisar (bug verificado em 30/11/2026).
  const materiaResolvida = busca.materia ? resolverMateria(edital, busca.materia) : undefined;
  const [grupo, setGrupo] = useState<(typeof GRUPOS)[number]>(
    materiaResolvida ? grupoDaMateria(edital, materiaResolvida) : "Conhecimento Geral",
  );
  const [materia, setMateria] = useState(materiaResolvida ?? "");
  // Fonte única de banca (25/12/2026): o estudo ativo manda — pares e
  // rodadas desta tela são da banca dele, nunca da prevista da Trilha.
  const banca = bancaDoEstudoAtivo(edital.bancaAtiva);
  /** O dia do plano de hoje — é ele que diz qual Par estudar em Treinar. */
  const diaHoje = planoDia(hojeIso());

  const materias = materiasPorGrupo(edital, grupo);
  const materiaAtiva = materias.includes(materia) ? materia : (materias[0] ?? "");
  const semMaterias = materias.length === 0;
  // O endereço pediu uma matéria que não existe no edital: avisa na tela em
  // vez de mostrar a primeira matéria em silêncio.
  const materiaDoLinkNaoEncontrada = Boolean(busca.materia) && !materiaResolvida;

  /**
   * O edital nasce vazio e só carrega do aparelho depois da primeira
   * renderização (useEdital). A matéria do link (?materia=...) era
   * resolvida contra esse edital vazio — Direito Processual Penal,
   * Processo Civil, Legislação Interna, Matemática e PcD não estão nas
   * listas padrão, então a tela caía na primeira matéria (Língua
   * Portuguesa) e o estado ficava preso nela mesmo depois do edital
   * carregar: era o botão "Ir para questões" do Detalhamento levando
   * só para a tela de questões, sem a matéria certa (erro grave
   * relatado pelo dono, 07/12/2026). Sincroniza a matéria do link
   * sempre que a resolução muda. A escolha manual do senhor não é
   * tocada: a resolução só muda quando o endereço ou o edital muda.
   */
  const materiaDoLinkAplicada = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!materiaResolvida) return;
    if (materiaDoLinkAplicada.current === materiaResolvida) return;
    materiaDoLinkAplicada.current = materiaResolvida;
    setGrupo(grupoDaMateria(edital, materiaResolvida));
    setMateria(materiaResolvida);
  }, [materiaResolvida, edital]);

  /**
   * O botão "Abrir" do plano leva o par ou a rodada no endereço — rola
   * até a seção depois que ela renderiza com a matéria do link. Só rola
   * uma vez por link; a rolagem manual do senhor não é tocada.
   */
  const roladoParaLink = useRef<string | undefined>(undefined);
  useEffect(() => {
    // Fluxo do dia (13/12/2026): o botão ancora na seção certa do Par
    // (leitura, insight ou questões) ou na lista de questões soltas.
    const chaveSecao = busca.secao ? `${busca.par ?? ""}:${busca.secao}` : undefined;
    if (chaveSecao && roladoParaLink.current !== chaveSecao) {
      const [deck, parId] = (busca.par ?? "").split(":");
      const alvo =
        busca.secao === "soltas"
          ? "questoes-soltas"
          : deck && parId
            ? `par-${busca.secao}-${deck}-${parId}`
            : null;
      const secaoEl = alvo ? document.getElementById(alvo) : null;
      if (secaoEl) {
        roladoParaLink.current = chaveSecao;
        secaoEl.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    const chave = busca.par ?? busca.rodada;
    const alvo = busca.par ? "prova-em-pares" : busca.rodada ? "existe-ou-inventado" : null;
    if (!alvo || !chave || roladoParaLink.current === chave) return;
    const secao = document.getElementById(alvo);
    if (!secao) return;
    roladoParaLink.current = chave;
    secao.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [busca.par, busca.rodada, busca.secao, materiaAtiva]);

  // Banco: questões dos PDFs + questões cadastradas à mão no acervo +
  // questões treináveis do Caderno Muse, todas classificadas por
  // matéria/assunto do edital (sem IA).
  const extraidas = useMemo(() => {
    const mapa = new Map<string, Questao>();
    for (const q of acervo.extraidas) mapa.set(q.id, q);
    for (const q of acervo.questoes) {
      const convertida = daCadastrada(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis()) {
      const convertida = daCadernoMuse(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis2()) {
      const convertida = daCadernoMuse2(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis3()) {
      const convertida = daCadernoMuse3(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis4()) {
      const convertida = daCadernoMuse4(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    // Ligar todas (23/12/2026): Caderno Muse 5 (Matemática) e as
    // originais dos pares VUNESP também entram no Treinar, sem
    // enunciado repetido.
    for (const q of questoesTreinaveis5()) {
      const convertida = daCadernoMuse5(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    for (const q of questoesDosPares(edital)) {
      if (!mapa.has(q.id)) mapa.set(q.id, q);
    }
    return semEnunciadoRepetido(Array.from(mapa.values()).map(corrigirAssuntoMisturado));
  }, [acervo.extraidas, acervo.questoes, edital]);


  const [assuntoSel, setAssuntoSel] = useState<string | null>(busca.assunto ?? null);

  // Banco na nuvem: traz as questões salvas na conta e mantém o cache local em sincronia.
  const listar = useServerFn(listarQuestoesExtraidas);
  const salvar = useServerFn(salvarQuestoesExtraidas);
  const remover = useServerFn(removerQuestao);
  const [excluidas, setExcluidas] = useState<string[]>([]);
  const [soFavoritas, setSoFavoritas] = useState(false);
  const banco = useQuery({ queryKey: ["questoes-extraidas"], queryFn: () => listar({}) });

  useEffect(() => {
    const nuvem = banco.data;
    if (!nuvem?.length) return;
    const local = lerAcervo().extraidas;
    const mapa = new Map(local.map((q) => [q.id, q]));
    for (const q of nuvem) if (!mapa.has(q.id) && !excluidas.includes(q.id)) mapa.set(q.id, q);
    const juntas = Array.from(mapa.values());
    if (juntas.length !== local.length) atualizar({ extraidas: juntas });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [banco.data, excluidas]);

  const queryClient = useQueryClient();

  const atualizarExtraida = (q: Questao) => {
    const atuais = lerAcervo().extraidas;
    // Questões vindas do acervo cadastrado ainda não estão no banco local:
    // ao editar, passam a viver nele (é a versão que vale a partir de agora).
    const proximas = atuais.some((x) => x.id === q.id)
      ? atuais.map((x) => (x.id === q.id ? q : x))
      : [...atuais, q];
    atualizar({ extraidas: proximas });
    void salvar({ data: { questoes: [q] } })
      .then(() => queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] }))
      .catch(() => toast.error("Não deu para salvar na nuvem agora; ficou salva no aparelho."));
  };


  const excluirExtraida = (q: Questao) => {
    const atuais = lerAcervo().extraidas;
    atualizar({ extraidas: atuais.filter((x) => x.id !== q.id) });
    setExcluidas((ids) => [...ids, q.id]);
    void remover({ data: { id: q.id } })
      .then(() => queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] }))
      .catch(() => toast.error("Não deu para excluir na nuvem agora; saiu do aparelho."));
    toast.success("Questão excluída.", {
      action: {
        label: "Desfazer",
        onClick: () => {
          setExcluidas((ids) => ids.filter((id) => id !== q.id));
          atualizarExtraida(q);
        },
      },
    });
  };

  const favoritarExtraida = (q: Questao) => {
    atualizarExtraida({ ...q, favorita: !q.favorita });
    toast.success(q.favorita ? "Removida dos favoritos." : "Questão favoritada.");
  };

  /** Salva no acervo (aparelho + nuvem) as questões vindas de um link. */
  const importarDoLink = (novas: Questao[]) => {
    if (!novas.length) return;
    const atuais = lerAcervo().extraidas;
    const mapa = new Map(atuais.map((q) => [q.id, q]));
    for (const q of novas) mapa.set(q.id, q);
    atualizar({ extraidas: Array.from(mapa.values()) });
    void salvar({ data: { questoes: novas } })
      .then(() => queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] }))
      .catch(() => toast.error("Não deu para salvar na nuvem agora; ficaram salvas no aparelho."));
  };

  // Cadernos na nuvem: contadores e o que falta importar dos Cadernos Muse, Muse 2, Muse 3 e Muse 4.
  // Cada botão só aparece enquanto faltarem linhas `caderno:` / `caderno2:` / `caderno3:` na nuvem;
  // a importação usa o edital do Escrevente (não o edital ativo na hora — o grupo da
  // matéria depende do edital) e só envia as que ainda não estão lá (upsert por id).
  // As questões do Muse 1 e do Muse 3 não têm cargo (valem para os dois cargos): o edital do
  // Escrevente só decide o grupo na conversão, sem inventar cargo.
  const cadernoNaNuvem = banco.data
    ? banco.data.filter((q) => q.id.startsWith("caderno:") && !q.id.startsWith("caderno2:")).length
    : null;
  const caderno2NaNuvem = banco.data
    ? banco.data.filter((q) => q.id.startsWith("caderno2:")).length
    : null;
  const caderno3NaNuvem = banco.data
    ? banco.data.filter((q) => q.id.startsWith("caderno3:")).length
    : null;
  const caderno4NaNuvem = banco.data
    ? banco.data.filter((q) => q.id.startsWith("caderno4:")).length
    : null;
  const caderno5NaNuvem = banco.data
    ? banco.data.filter((q) => q.id.startsWith("caderno5:")).length
    : null;
  const cadernoParaImportar =
    banco.data === undefined
      ? []
      : questoesDoCaderno(editalDoCargo("Escrevente Técnico Judiciário")).filter(
          (q) => !(banco.data ?? []).some((n) => n.id === q.id),
        );
  const [importandoCaderno, setImportandoCaderno] = useState(false);
  const [resultadoImportacao, setResultadoImportacao] = useState<string | null>(null);

  const importarCadernoMuse = async () => {
    const faltando = cadernoParaImportar;
    if (!faltando.length) return;
    setImportandoCaderno(true);
    try {
      await salvar({ data: { questoes: faltando } });
      await queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] });
      setResultadoImportacao(`Caderno Muse importado: ${faltando.length} questões na nuvem.`);
      toast.success("Caderno Muse importado para a nuvem.");
    } catch {
      toast.error("Não deu para importar agora; tente de novo.");
    } finally {
      setImportandoCaderno(false);
    }
  };

  const caderno2ParaImportar =
    banco.data === undefined
      ? []
      : questoesDoCaderno2(editalDoCargo("Escrevente Técnico Judiciário")).filter(
          (q) => !(banco.data ?? []).some((n) => n.id === q.id),
        );
  const [importandoCaderno2, setImportandoCaderno2] = useState(false);
  const [resultadoImportacao2, setResultadoImportacao2] = useState<string | null>(null);

  const importarCadernoMuse2 = async () => {
    const faltando = caderno2ParaImportar;
    if (!faltando.length) return;
    setImportandoCaderno2(true);
    try {
      await salvar({ data: { questoes: faltando } });
      await queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] });
      setResultadoImportacao2(`Caderno Muse 2 importado: ${faltando.length} questões na nuvem.`);
      toast.success("Caderno Muse 2 importado para a nuvem.");
    } catch {
      toast.error("Não deu para importar agora; tente de novo.");
    } finally {
      setImportandoCaderno2(false);
    }
  };

  const caderno3ParaImportar =
    banco.data === undefined
      ? []
      : questoesDoCaderno3(editalDoCargo("Escrevente Técnico Judiciário")).filter(
          (q) => !(banco.data ?? []).some((n) => n.id === q.id),
        );
  const [importandoCaderno3, setImportandoCaderno3] = useState(false);
  const [resultadoImportacao3, setResultadoImportacao3] = useState<string | null>(null);

  const importarCadernoMuse3 = async () => {
    const faltando = caderno3ParaImportar;
    if (!faltando.length) return;
    setImportandoCaderno3(true);
    try {
      await salvar({ data: { questoes: faltando } });
      await queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] });
      setResultadoImportacao3(`Caderno Muse 3 importado: ${faltando.length} questões na nuvem.`);
      toast.success("Caderno Muse 3 importado para a nuvem.");
    } catch {
      toast.error("Não deu para importar agora; tente de novo.");
    } finally {
      setImportandoCaderno3(false);
    }
  };


  const caderno4ParaImportar =
    banco.data === undefined
      ? []
      : questoesDoCaderno4(editalDoCargo("Escrevente Técnico Judiciário")).filter(
          (q) => !(banco.data ?? []).some((n) => n.id === q.id),
        );
  const [importandoCaderno4, setImportandoCaderno4] = useState(false);
  const [resultadoImportacao4, setResultadoImportacao4] = useState<string | null>(null);

  const importarCadernoMuse4 = async () => {
    const faltando = caderno4ParaImportar;
    if (!faltando.length) return;
    setImportandoCaderno4(true);
    try {
      await salvar({ data: { questoes: faltando } });
      await queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] });
      setResultadoImportacao4(`Caderno Muse 4 importado: ${faltando.length} questões na nuvem.`);
      toast.success("Caderno Muse 4 importado para a nuvem.");
    } catch {
      toast.error("Não deu para importar agora; tente de novo.");
    } finally {
      setImportandoCaderno4(false);
    }
  };

  const caderno5ParaImportar =
    banco.data === undefined
      ? []
      : questoesDoCaderno5(editalDoCargo("Escrevente Técnico Judiciário")).filter(
          (q) => !(banco.data ?? []).some((n) => n.id === q.id),
        );
  const [importandoCaderno5, setImportandoCaderno5] = useState(false);
  const [resultadoImportacao5, setResultadoImportacao5] = useState<string | null>(null);

  const importarCadernoMuse5 = async () => {
    const faltando = caderno5ParaImportar;
    if (!faltando.length) return;
    setImportandoCaderno5(true);
    try {
      await salvar({ data: { questoes: faltando } });
      await queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] });
      setResultadoImportacao5(`Caderno Muse 5 importado: ${faltando.length} questões na nuvem.`);
      toast.success("Caderno Muse 5 importado para a nuvem.");
    } catch {
      toast.error("Não deu para importar agora; tente de novo.");
    } finally {
      setImportandoCaderno5(false);
    }
  };

  // Filtro estrito: só as questões da matéria selecionada e permitidas pelo edital/banca/cargo.
  const permitidasBanco = extraidas.filter((q) => questaoPermitida(edital, q));
  const pendentes = questoesPendentes(extraidas);
  const doBancoNaMateria = questoesDaMateria(permitidasBanco, materiaAtiva);
  const assuntosDisponiveis = assuntosComQuestoes(doBancoNaMateria);
  // A seleção pode vir com um rótulo antigo (link salvo): canonicaliza
  // para casar com o botão único do assunto unificado.
  const assuntoSelCanonico = assuntoCanonico(materiaAtiva, assuntoSel ?? undefined);
  const assuntoAtivo =
    assuntoSelCanonico && assuntosDisponiveis.some((a) => a.assunto === assuntoSelCanonico)
      ? assuntoSelCanonico
      : null;
  const doBanco = assuntoAtivo
    ? doBancoNaMateria.filter((q) => assuntoCanonico(q.materia, q.assunto) === assuntoAtivo)
    : doBancoNaMateria;

  const totalFavoritas = doBancoNaMateria.filter((q) => q.favorita).length;
  const base = doBanco;
  const lista = soFavoritas ? base.filter((q) => q.favorita) : base;
  const assuntos = agruparAssuntos(lista);
  const provas = provasExtraidas(extraidas.filter((q) => q.id.startsWith("pdf:")));

  // Limpeza seletiva das extraídas de PDF (só ids `pdf:`; Quest API,
  // cadastradas, simulado e leis ficam). Nunca executa sozinha ao abrir a tela.
  const pdfLocal = contarExtraidasDoPdf(acervo);
  const pdfNuvem = banco.data ? banco.data.filter(ehExtraidaDoPdf).length : null;
  const temPdf = pdfLocal > 0 || (pdfNuvem ?? 0) > 0;
  const removerPdf = useServerFn(removerExtraidasDoPdf);
  const salvarEstadoFn = useServerFn(salvarEstado);
  const [confirmandoLimpeza, setConfirmandoLimpeza] = useState(false);
  const [limpandoPdf, setLimpandoPdf] = useState(false);
  const [resultadoLimpeza, setResultadoLimpeza] = useState<string | null>(null);

  const executarLimpezaPdf = async () => {
    setLimpandoPdf(true);
    try {
      const resultado = await limparExtraidasDoPdf({
        ler: lerAcervo,
        salvarLocal: salvarAcervo,
        salvarNuvem: async (limpo) => {
          await salvarEstadoFn({ data: { chave: "acervo", json: JSON.stringify(limpo) } });
        },
        removerDaNuvem: () => removerPdf({}),
      });
      await queryClient.invalidateQueries({ queryKey: ["questoes-extraidas"] });
      setResultadoLimpeza(
        `Removidas ${resultado.removidasNuvem} da nuvem e ${resultado.removidasLocal} do aparelho. Cadastradas, Quest API, simulado e leis não foram tocadas.`,
      );
      toast.success("Extraídas do PDF removidas.");
    } catch {
      toast.error("Não foi possível concluir a remoção. Confira as contagens antes de tentar de novo.");
    } finally {
      setConfirmandoLimpeza(false);
      setLimpandoPdf(false);
    }
  };


  return (
    <AppShell
      titulo="Questões e explicações"
      descricao={`Questões do banco de ${materiaAtiva || "cada matéria"}, com gabarito e explicação.`}
    >
      <AbasGrupo abas={ABAS_TREINAR} />
      <FiltroConcurso compacto travado />
      {/* Treinar simples e direta (21/12/2026): "Para onde ir", buscar por
          link e o banco de questões ficam ocultos nos bastidores, fechados.
          Nada é apagado: abrir "Bastidores" mostra os três blocos, inclusive
          os botões de importar os Cadernos Muse para a nuvem. */}
      <details className="rounded-xl border border-border bg-card px-4 py-3 shadow-card">
        <summary className="cursor-pointer text-xs font-semibold text-muted-foreground">
          Bastidores — para onde ir, buscar questões por link e banco de questões
        </summary>
        <div className="space-y-3 pt-3">
      <DirecaoPlano tela="treinar" dia={diaHoje} />

      <QuestoesPorLink
        edital={edital}
        banca={banca}
        materias={materias}
        materiaAtiva={materiaAtiva}
        existentes={extraidas}
        onImportar={importarDoLink}
      />

      <section className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card">
        <p className="text-xs font-semibold">Banco de questões</p>
        <p className="text-xs text-muted-foreground">
          {extraidas.length
            ? `${extraidas.length} questões no banco — das suas provas, cadastradas e dos Cadernos Muse, Muse 2 e Muse 3${provas.length ? ` · provas: ${provas.join(", ")}` : ""}.`
            : "Nenhuma questão no banco ainda. Anexe o PDF da prova em “Incluir → Provas anteriores” ou importe por link."}
        </p>
        {banco.data && (
          <p className="text-xs text-muted-foreground">
            Caderno Muse: {cadernoNaNuvem} questões na nuvem · Caderno Muse 2: {caderno2NaNuvem} questões na nuvem · Caderno Muse 3: {caderno3NaNuvem} questões na nuvem · Caderno Muse 4: {caderno4NaNuvem} questões na nuvem · Caderno Muse 5: {caderno5NaNuvem} questões na nuvem.
          </p>
        )}
        {resultadoImportacao && (
          <p className="text-xs text-muted-foreground">{resultadoImportacao}</p>
        )}
        {resultadoImportacao2 && (
          <p className="text-xs text-muted-foreground">{resultadoImportacao2}</p>
        )}
        {resultadoImportacao3 && (
          <p className="text-xs text-muted-foreground">{resultadoImportacao3}</p>
        )}
        {resultadoImportacao4 && (
          <p className="text-xs text-muted-foreground">{resultadoImportacao4}</p>
        )}
        {resultadoImportacao5 && (
          <p className="text-xs text-muted-foreground">{resultadoImportacao5}</p>
        )}
        {(cadernoParaImportar.length > 0 || caderno2ParaImportar.length > 0 || caderno3ParaImportar.length > 0 || caderno4ParaImportar.length > 0 || caderno5ParaImportar.length > 0) && (
          <div className="flex flex-wrap gap-2 border-t border-border pt-2">
            {cadernoParaImportar.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 text-xs"
                disabled={importandoCaderno}
                onClick={() => void importarCadernoMuse()}
              >
                {importandoCaderno
                  ? "Importando…"
                  : `Importar Caderno Muse para a nuvem (${cadernoParaImportar.length} questões)`}
              </Button>
            )}
            {caderno2ParaImportar.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 text-xs"
                disabled={importandoCaderno2}
                onClick={() => void importarCadernoMuse2()}
              >
                {importandoCaderno2
                  ? "Importando…"
                  : `Importar Caderno Muse 2 para a nuvem (${caderno2ParaImportar.length} questões)`}
              </Button>
            )}
            {caderno3ParaImportar.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 text-xs"
                disabled={importandoCaderno3}
                onClick={() => void importarCadernoMuse3()}
              >
                {importandoCaderno3
                  ? "Importando…"
                  : `Importar Caderno Muse 3 para a nuvem (${caderno3ParaImportar.length} questões)`}
              </Button>
            )}
            {caderno4ParaImportar.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 text-xs"
                disabled={importandoCaderno4}
                onClick={() => void importarCadernoMuse4()}
              >
                {importandoCaderno4
                  ? "Importando…"
                  : `Importar Caderno Muse 4 para a nuvem (${caderno4ParaImportar.length} questões)`}
              </Button>
            )}
            {caderno5ParaImportar.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 text-xs"
                disabled={importandoCaderno5}
                onClick={() => void importarCadernoMuse5()}
              >
                {importandoCaderno5
                  ? "Importando…"
                  : `Importar Caderno Muse 5 para a nuvem (${caderno5ParaImportar.length} questões)`}
              </Button>
            )}
          </div>
        )}
        {(temPdf || resultadoLimpeza) && (
          <div className="space-y-2 border-t border-border pt-2">
            <p className="text-xs text-muted-foreground">
              {resultadoLimpeza ??
                `Há ${pdfLocal} extraída(s) do PDF no aparelho e ${pdfNuvem === null ? "…" : pdfNuvem} na nuvem. Só as extraídas dos PDFs saem — cadastradas, Quest API, simulado e leis ficam.`}
            </p>
            {temPdf && !resultadoLimpeza && (
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-1.5 text-xs text-destructive"
                  disabled={limpandoPdf}
                  onClick={() => {
                    if (confirmandoLimpeza) void executarLimpezaPdf();
                    else setConfirmandoLimpeza(true);
                  }}
                >
                  <Trash2 className="size-3.5" />
                  {limpandoPdf
                    ? "Removendo…"
                    : confirmandoLimpeza
                      ? `Confirmar: apagar ${pdfNuvem === null ? "…" : pdfNuvem} da nuvem e ${pdfLocal} do aparelho`
                      : "Remover todas as extraídas do PDF"}
                </Button>
                {confirmandoLimpeza && !limpandoPdf && (
                  <Button size="sm" variant="ghost" onClick={() => setConfirmandoLimpeza(false)}>
                    Cancelar
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </section>
        </div>
      </details>
      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        {/* Único botão seletor (21/12/2026): Geral e Específico num seletor
            só, no lugar dos dois botões lado a lado. */}
        <label className="block">
          <span className="text-xs font-semibold text-muted-foreground">Conhecimento</span>
          <select
            aria-label="Conhecimento"
            value={grupo}
            onChange={(e) => {
              const g = e.target.value as (typeof GRUPOS)[number];
              setGrupo(g);
              setMateria(materiasPorGrupo(edital, g)[0] ?? "");
            }}
            className="mt-1 h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-semibold"
          >
            {GRUPOS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>

        {semMaterias ? (
          <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
            Nenhuma matéria de {grupo} para o edital/banca/cargo selecionados. Ajuste o filtro do
            concurso ou cadastre as matérias em “Incluir”.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {materias.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMateria(m)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  materiaAtiva === m
                    ? "border-accent bg-accent text-accent-foreground font-semibold"
                    : "border-border text-muted-foreground"
                }`}
              >
                {m}
                {ehDoEdital(edital, m) && (
                  <span className="ml-1.5 rounded bg-secondary px-1 text-[10px] font-semibold text-primary">
                    Edital
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {materiaDoLinkNaoEncontrada && (
          <p className="rounded-lg border border-border p-2 text-xs font-semibold text-mark-red">
            Matéria “{busca.materia}” não encontrada no edital — mostrando {materiaAtiva || "a primeira matéria"}.
          </p>
        )}

        <LegendaCores />
      </section>

      {assuntosDisponiveis.length > 0 && (
        <section className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card">
          <p className="text-xs font-semibold text-muted-foreground">
            Assunto do edital em {materiaAtiva}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAssuntoSel(null)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                !assuntoAtivo
                  ? "border-primary bg-primary text-primary-foreground font-semibold"
                  : "border-border text-muted-foreground"
              }`}
            >
              Todos ({doBancoNaMateria.length})
            </button>
            {assuntosDisponiveis.map((a) => (
              <button
                key={a.assunto}
                type="button"
                onClick={() => setAssuntoSel(a.assunto)}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  assuntoAtivo === a.assunto
                    ? "border-primary bg-primary text-primary-foreground font-semibold"
                    : "border-border text-muted-foreground"
                }`}
              >
                {a.assunto} ({a.total})
              </button>
            ))}
          </div>
        </section>
      )}

      {doBancoNaMateria.length > 0 && (
        <section className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-card">
          <button
            type="button"
            onClick={() => setSoFavoritas(false)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              !soFavoritas
                ? "border-primary bg-primary font-semibold text-primary-foreground"
                : "border-border text-muted-foreground"
            }`}
          >
            Todas ({base.length})
          </button>
          <button
            type="button"
            onClick={() => setSoFavoritas(true)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors ${
              soFavoritas
                ? "border-primary bg-primary font-semibold text-primary-foreground"
                : "border-border text-muted-foreground"
            }`}
          >
            <Star className={`size-3.5 ${soFavoritas ? "" : "fill-mark-yellow text-mark-yellow"}`} />
            Só favoritas ({totalFavoritas})
          </button>
        </section>
      )}

      <ResumoRelevancia itens={assuntos} />

      <div id="questoes-soltas" className="scroll-mt-4 space-y-3">
      {lista.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          {`Nenhuma questão das suas provas em ${materiaAtiva || "esta matéria"}${
            assuntoAtivo ? ` — assunto ${assuntoAtivo}` : ""
          }. Anexe outra prova em “Incluir” ou classifique as questões pendentes abaixo.`}
        </p>
      ) : (
        lista.map((q, i) =>
          ehDoCaderno(q) ? (
            <CartaoQuestao key={q.id || i} questao={q} numero={q.numero ?? i + 1} />
          ) : (
            <CartaoQuestao
              key={q.id || i}
              questao={q}
              numero={q.numero ?? i + 1}
              onAtualizar={atualizarExtraida}
              onExcluir={excluirExtraida}
              onFavoritar={favoritarExtraida}
            />
          ),
        )
      )}
      </div>

      {/* Fim das questões soltas (passo 6 do fluxo): aponta a próxima parte. */}
      <ProximaParteDoFluxoHoje passoAtual={6} />

      {/* Existe ou é inventado? — logo abaixo das questões do assunto,
          no mesmo lugar, sem trocar de tela. Só aparece quando há rodada
          para a matéria/assunto em alguma banca. */}
      <div id="existe-ou-inventado" className="scroll-mt-4">
        <SecaoExisteOuInventado
          materia={materiaAtiva}
          assunto={assuntoAtivo}
          questoes={lista}
          bancaAtual={banca}
        />
      </div>

      {/* Prova em pares no mesmo lugar nas 3 bancas: deck só onde há
          pares da banca (VUNESP); Cebraspe/FCC, lacuna nomeada. */}
      <div id="prova-em-pares" className="scroll-mt-4">
        <SecaoParesEstrategicos
          bancaAtual={banca}
          parInicial={busca.par}
          paresDoDia={diaHoje ? paresDoFluxo(diaHoje, aulaPrimeiro(diaHoje)) : undefined}
        />
      </div>

      {pendentes.length > 0 && (
        <section className="space-y-3 rounded-xl border border-dashed border-border bg-card p-4 shadow-card">
          <h2 className="font-display text-base font-bold">
            Pendentes de classificação ({pendentes.length})
          </h2>
          <p className="text-xs text-muted-foreground">
            Estas questões não entraram em nenhuma matéria. Escolha a matéria e o assunto do edital
            para que elas apareçam no filtro certo.
          </p>
          {pendentes.slice(0, 30).map((q) => (
            <div key={q.id} className="space-y-2 rounded-lg border border-border p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs text-muted-foreground">{q.origem}</p>
                <span className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={q.favorita ? "Remover dos favoritos" : "Favoritar questão"}
                    onClick={() => favoritarExtraida(q)}
                  >
                    <Star
                      className={`size-4 ${q.favorita ? "fill-mark-yellow text-mark-yellow" : "text-muted-foreground"}`}
                    />
                  </button>
                  <button
                    type="button"
                    aria-label="Excluir questão"
                    onClick={() => {
                      if (window.confirm("Excluir esta questão?")) excluirExtraida(q);
                    }}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </button>
                </span>
              </div>
              <p className="whitespace-pre-wrap break-words text-sm">{q.enunciado}</p>
              <div className="flex flex-wrap gap-2">
                <select
                  defaultValue=""
                  className="h-9 rounded-md border border-input bg-background px-2 text-xs"
                  onChange={(e) => {
                    const m = e.target.value;
                    if (!m) return;
                    atualizarExtraida(reclassificar(q, edital, m));
                    toast.success(`Questão classificada em ${m}.`);
                  }}
                >
                  <option value="">Classificar em…</option>
                  {todasAsMaterias(edital).map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
                {q.materia && q.materia !== "Não classificada" && (
                  <select
                    defaultValue=""
                    className="h-9 rounded-md border border-input bg-background px-2 text-xs"
                    onChange={(e) => {
                      const t = e.target.value;
                      if (!t) return;
                      atualizarExtraida(reclassificar(q, edital, q.materia, t));
                    }}
                  >
                    <option value="">Assunto…</option>
                    {topicosDaMateria(edital, q.materia).map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      <BotaoFinalizarEstudo dia={diaHoje} cargo={cargoPlanoDoCargoAtivo(edital.cargoAtivo)} />
    </AppShell>
  );
}
