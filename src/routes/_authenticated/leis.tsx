import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  BookOpen,
  Brain,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  PenLine,
  Plus,
  Scale,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AulaEsqueletoUniversal } from "@/components/AulaEsqueletoUniversal";
import { BotaoFinalizarEstudo } from "@/components/BotaoFinalizarEstudo";
import { ProximaParteDoFluxoHoje } from "@/components/BotaoProximaParte";
import { DirecaoPlano } from "@/components/DirecaoPlano";
import { CapituloResumido } from "@/components/CapituloResumido";
import { CartaoBancaCargoTravado } from "@/components/CartaoBancaCargoTravado";
import { GuiaTop7 } from "@/components/GuiaTop7";
import { FraseDedoDuroAssunto } from "@/components/FraseDedoDuroAssunto";
import { cliqueSelecionaTop7, idAlvoTop7 } from "@/lib/classificacao-top7";
import { SeloClassificacaoTop7 } from "@/components/ClassificacaoTop7";
import { LeiIntegralPainel } from "@/components/LeiIntegral";
import { FavoritosPainel } from "@/components/Favoritos";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { contextoDoAcervo, ehAnexoDeLei, nomeLimpo, useAcervo } from "@/lib/acervo";
import { nomeBancaCanonico } from "@/lib/estudo-ativo";
import {
  contextoDoEdital,
  ehLinkReal,
  leisDaMateria,
  leiTemTextoSalvo,
  materiaPermitida,
  materiasComLeis,
  topicoPermitido,
  todasAsMaterias,
  topicosDaMateria,
  useEdital,
  type LinkLei,
} from "@/lib/edital";
import {
  agruparMateriasPorParte,
  artigosExatosDoItem,
  ehTop7,
  itensDaMateria,
  lacunaArtigosExatosDoItem,
  nuncaCobradosDaMateria,
  numerosDoArtigo,
  parteDaMateria,
  PARTES_LEITURA,
  rotulosSecaoLeitura,
  type ParteLeitura,
} from "@/lib/leis-resumidas";
import {
  CHECKLIST_ENTREGA,
  CONTEXTO_PROVAS,
  GUIA_CONCLUSAO,
  GUIA_DESENVOLVIMENTO,
  GUIA_INTRODUCAO,
} from "@/lib/guias-redacao";
import {
  julgamentosDeContraste,
  julgamentosDoArtigo,
  type JulgamentoSTF,
} from "@/lib/jurisprudencia";
import {
  definirFocos,
  registrarLeitura,
  somarQuestoesGeradas,
  type Leitura,
} from "@/lib/leituras";
import { registrarResposta } from "@/lib/revisao";
import { cargoPlanoDoCargoAtivo, planoDia } from "@/lib/plano-vunesp";
import { hojeIso } from "@/lib/trilha";
import { resolverMateria } from "@/lib/resolver-materia";
import {
  LACUNA_SEM_QUESTAO_REFORCO,
  montarCapituloResumidoVunesp,
  questoesReaisParaReforco,
  type CapituloResumido as CapituloResumidoDados,
  type QuestaoRealParaCapitulo,
} from "@/lib/capitulo-resumido";
import { bancoLocal } from "@/lib/prova-local";
import {
  evidenciasIncisosDoArtigo,
  incisosCobradosDoArtigo,
  incisosTreinadosVarianteDoArtigo,
} from "@/lib/incisos-cobrados";
import { leisProcessualCivilComCatalogo } from "@/lib/leis-estudo";
import { Star } from "lucide-react";

export const Route = createFileRoute("/_authenticated/leis")({
  validateSearch: (search: Record<string, unknown>) => ({
    materia: typeof search["materia"] === "string" ? search["materia"] : undefined,
    // Parte aberta pelo botão do menu: leis | basicas | redacao.
    // Sem parte, ela vem da matéria do link (?materia=...); sem
    // matéria, Leis. Links antigos só com ?materia= continuam valendo.
    parte:
      search["parte"] === "leis" || search["parte"] === "basicas" || search["parte"] === "redacao"
        ? (search["parte"] as ParteLeitura)
        : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Leitura resumida das leis do edital | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Leia só o capítulo da lei cobrado no edital: síntese em tópicos, artigos essenciais comentados, pegadinhas da banca e pontos para memorizar.",
      },
      { property: "og:title", content: "Leitura resumida das leis do edital" },
      {
        property: "og:description",
        content:
          "Escolha a matéria e o capítulo do edital e receba um resumo enxuto da legislação com artigos comentados.",
      },
    ],
  }),
  component: LeisPage,
});

const SUGESTOES: Record<string, string[]> = {
  "Direito Penal": [
    "Crimes contra a Administração Pública",
    "Crimes contra a pessoa",
    "Crimes contra o patrimônio",
  ],
  "Direito Constitucional": [
    "Direitos e garantias fundamentais",
    "Organização do Estado",
    "Administração Pública (art. 37 a 41)",
  ],
  "Direito Administrativo": [
    "Atos administrativos",
    "Licitações e contratos (Lei 14.133/2021)",
    "Improbidade administrativa",
  ],
  "Processo Penal": ["Inquérito policial", "Prisões e liberdade provisória", "Provas"],
};

/** Um julgamento do STF abaixo do artigo que ele interpreta, com a tese exata. */
function JulgamentoSTFBloco({ julgamento }: { julgamento: JulgamentoSTF }) {
  const pendente = julgamento.status === "pendente";
  return (
    <span className="mt-2 block rounded-lg border border-border bg-secondary px-3 py-2">
      <span className="block text-xs font-semibold">
        <Scale className="mr-1 inline size-3" />
        STF — {julgamento.referencia}
        {julgamento.tema ? ` · ${julgamento.tema}` : ""}
        {` (${julgamento.data})`}
        {pendente && (
          <span className="ml-1 rounded bg-mark-red-soft px-1.5 py-0.5 text-[10px] font-semibold text-foreground">
            PENDENTE — sem tese fixada
          </span>
        )}
      </span>
      <span className="mt-1 block text-xs italic">“{julgamento.tese}”</span>
      {julgamento.contraste && (
        <span className="mt-1 block text-xs text-muted-foreground">{julgamento.contraste}</span>
      )}
      <span className="mt-1 block text-xs text-muted-foreground">
        Na prática: {julgamento.notaPratica}
      </span>
      {julgamento.observacao && (
        <span className="block text-xs text-muted-foreground">{julgamento.observacao}</span>
      )}
      {julgamento.fonte && (
        <a
          className="mt-1 inline-flex items-center gap-1 text-xs text-primary underline"
          href={julgamento.fonte}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink className="size-3" /> Fonte (STF)
        </a>
      )}
    </span>
  );
}

function LeisPage() {
  const { acervo } = useAcervo();
  const { edital } = useEdital();

  const [materia, setMateria] = useState("");
  const busca = Route.useSearch();
  /**
   * O botão "Abrir" do plano leva a matéria no endereço (?materia=...) —
   * aplica depois que o edital carrega, do mesmo jeito que a tela de
   * questões (o edital nasce vazio na primeira renderização). A escolha
   * manual do senhor não é tocada: a resolução só muda quando o endereço
   * ou o edital muda.
   */
  const materiaDoLink = busca.materia ? resolverMateria(edital, busca.materia) : undefined;
  const materiaDoLinkAplicada = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!materiaDoLink) return;
    if (materiaDoLinkAplicada.current === materiaDoLink) return;
    materiaDoLinkAplicada.current = materiaDoLink;
    setMateria(materiaDoLink);
  }, [materiaDoLink, edital]);
  /** O dia do plano de hoje — é ele que diz qual lei ler nesta página. */
  const diaHoje = planoDia(hojeIso());
  /**
   * Banca e cargo são os do estudo ativo, travados nesta tela
   * (item 3, 25/12/2026): trocar é só em Hoje > Meu objetivo.
   */
  const bancaAtiva = nomeBancaCanonico(edital.bancaAtiva) || "VUNESP";
  const cargoAtivo = edital.cargoAtivo ?? "";
  const [capitulo, setCapitulo] = useState("");
  const [topicos, setTopicos] = useState<string[]>([]);
  const [resumo, setResumo] = useState<CapituloResumidoDados | null>(null);
  const [leitura, setLeitura] = useState<Leitura | null>(null);
  const [selecionados, setSelecionados] = useState<string[]>([]);
  const [abertaId, setAbertaId] = useState<string | null>(null);
  /** Lei tocada na lista: o painel abre primeiro pelo link dela. */
  const [leiAberta, setLeiAberta] = useState<LinkLei | null>(null);

  const MATERIAS = todasAsMaterias(edital);
  const comLeis = materiasComLeis(edital);
  const materiaAtiva = MATERIAS.includes(materia)
    ? materia
    : (comLeis[0]?.nome ?? MATERIAS[0] ?? "");
  /**
   * Matéria efetivamente selecionada (toque na lista ou link do fluxo
   * do dia, que grava em `materia`). A seção de artigos/assuntos só
   * aparece para ela — sem seleção, nada de lista da matéria padrão
   * (pedido do dono em 14/12/2026: "eles têm que aparecer quando a
   * matéria for selecionada").
   */
  const materiaSelecionada = MATERIAS.includes(materia) ? materia : null;
  /**
   * Três partes separadas, montadas das matérias do edital ativo
   * (aprovado em 14/12/2026): Leis, Áreas básicas e Redação. A lista
   * de artigos/assuntos aparece dentro da parte da matéria
   * selecionada — semana de Português abre nas Áreas básicas,
   * semana de lei, nas Leis.
   */
  const materiasPorParte = agruparMateriasPorParte(MATERIAS);
  const parteSelecionada = materiaSelecionada ? parteDaMateria(materiaSelecionada) : null;
  /**
   * Parte aberta nesta tela — cada botão do menu abre só a sua parte
   * (aprovado em 14/12/2026): Leis só matérias de lei, Áreas básicas
   * só as básicas, Redação só a redação. A parte explícita do endereço
   * (?parte=) manda; sem ela, vale a parte da matéria do link do fluxo
   * (?materia=Língua Portuguesa abre Áreas básicas com ela selecionada;
   * matéria de lei abre Leis; redação abre Redação); sem nada, Leis.
   */
  const parteAtiva: ParteLeitura =
    busca.parte ??
    (materiaDoLink ? parteDaMateria(materiaDoLink) : undefined) ??
    parteSelecionada ??
    "leis";
  const doEdital = topicosDaMateria(edital, materiaAtiva);
  const sugestoes = doEdital.length ? doEdital : (SUGESTOES[materiaAtiva] ?? []);
  const artigosCobrados = materiaSelecionada ? itensDaMateria(materiaSelecionada) : [];
  const nuncaCobrados = materiaSelecionada
    ? nuncaCobradosDaMateria(materiaSelecionada)
    : [];
  /** Julgamentos que não interpretam artigo da lei — entram por contraste. */
  const contrastes = [...new Set(artigosCobrados.map((i) => i.lei))].flatMap((lei) =>
    julgamentosDeContraste(lei),
  );
  /** Nomes de leis salvas no acervo — o rótulo usa a realidade, não só `l.anexo`. */
  const nomesSalvos = acervo.provas.filter(ehAnexoDeLei).map((a) => nomeLimpo(a).toLowerCase());

  const alternarFoco = (trecho: string) =>
    setSelecionados((atual) =>
      atual.includes(trecho) ? atual.filter((t) => t !== trecho) : [...atual, trecho],
    );

  /** Questões reais VUNESP do banco local (mesma fonte da Prova/Treinar). */
  const bancoVunesp = () =>
    bancoLocal(edital, acervo).filter(
      (q) => nomeBancaCanonico(q.banca) === "VUNESP",
    );

  /**
   * Destino do marcado/favorito (item 2, 25/12/2026): reforço com
   * questões REAIS da banca na matéria da leitura, já vencidas na
   * fila de revisão. Sem questão real, lacuna nomeada — nada gerado.
   */
  const reforcarComQuestoesReais = (l: Leitura, focos: string[]) => {
    const questoes = questoesReaisParaReforco(l, focos, bancoVunesp());
    if (questoes.length === 0) {
      toast.error(LACUNA_SEM_QUESTAO_REFORCO);
      return;
    }
    questoes.forEach((q) => registrarResposta(q, false, 0));
    somarQuestoesGeradas(l.id, questoes.length);
    toast.success(
      focos.length
        ? `${questoes.length} questão(ões) real(is) da VUNESP, da matéria dos artigos marcados, foram para a revisão espaçada.`
        : `${questoes.length} questão(ões) real(is) da VUNESP da matéria foram para a revisão espaçada.`,
    );
  };

  const ler = (cap: string) => {
    // Sem capítulo escolhido, lê o primeiro capítulo sugerido da
    // matéria em vez de só avisar (21/12/2026: botão parecia morto).
    const capituloEfetivo = cap.trim().length >= 3 ? cap : (sugestoes[0] ?? cap);
    if (capituloEfetivo.trim().length < 3) {
      toast.error("Informe o capítulo cobrado no edital.");
      return;
    }
    cap = capituloEfetivo;
    if (!materiaPermitida(edital, materiaAtiva)) {
      toast.error("Esta matéria não pertence ao edital/banca/cargo selecionados.");
      return;
    }
    if (!topicoPermitido(edital, materiaAtiva, cap)) {
      toast.error("Este capítulo não consta no edital da banca/cargo em estudo.");
      return;
    }
    setCapitulo(cap);
    // Cartão montado do dado guardado, sem IA (item 1, 25/12/2026):
    // tocar de novo no mesmo capítulo abre o mesmo cartão.
    const materiaObj = comLeis.find((m) => m.nome === materiaAtiva);
    const questoesReais: QuestaoRealParaCapitulo[] = bancoVunesp()
      .map((q) => ({
        id: q.id,
        prova: q.prova,
        ano: q.ano,
        numero: q.numero,
        gabarito: q.alternativas.find((a) => a.correta)?.letra ?? "",
        materia: q.materia,
        assunto: q.assunto ?? null,
        enunciado: q.enunciado,
        alternativas: q.alternativas.map((a) => a.texto),
        explicacoesErradas: q.alternativas
          .filter((a) => !a.correta && a.explicacao.trim())
          .map((a) => `${a.letra}) ${a.explicacao.trim()}`),
      }))
      .filter((q) => q.gabarito);
    const montado = montarCapituloResumidoVunesp({
      materia: materiaAtiva,
      capitulo: cap.trim(),
      banca: bancaAtiva,
      cargo: cargoAtivo,
      itens: itensDaMateria(materiaAtiva),
      nuncaCobrados: nuncaCobradosDaMateria(materiaAtiva),
      leis: materiaObj
        ? leisDaMateria(materiaObj).map((l) => ({
            titulo: l.titulo,
            url: ehLinkReal(l.url) ? l.url : null,
          }))
        : [],
      questoes: questoesReais,
    });
    setResumo(montado);
    const nova = registrarLeitura({
      materia: materiaAtiva,
      capitulo: cap.trim(),
      baseLegal: montado.baseLegal.map((l) => l.titulo).join("; "),
      resumo: [
        ...montado.sintese,
        ...montado.artigos.map((a) => `${a.referencia}: ${a.comentario}`),
        ...montado.pegadinhas,
      ].join("\n"),
    });
    setLeitura(nova);
    setSelecionados([]);
  };

  const adicionarTopico = () => {
    const cap = capitulo.trim();
    if (cap.length < 3) return;
    if (topicos.includes(cap)) return;
    setTopicos([cap, ...topicos]);
  };

  /** Botões de matéria de uma parte: tocar seleciona e mostra a lista dela. */
  const botoesDeMaterias = (parte: ParteLeitura) => (
    <div className="flex flex-wrap gap-2">
      {materiasPorParte[parte].map((nome) => {
        const selecionada = materiaSelecionada === nome;
        return (
          <button
            key={nome}
            type="button"
            aria-pressed={selecionada}
            onClick={() => setMateria(nome)}
            className={`rounded-full border px-3 py-1 text-xs ${
              selecionada
                ? "border-primary bg-primary font-semibold text-primary-foreground"
                : "border-border text-muted-foreground"
            }`}
          >
            {nome}
            {selecionada ? " ✓" : ""}
          </button>
        );
      })}
    </div>
  );

  const cabecalhoDaParte = (parte: ParteLeitura) => {
    const info = PARTES_LEITURA.find((p) => p.parte === parte)!;
    const Icone = parte === "leis" ? BookOpen : parte === "basicas" ? Calculator : PenLine;
    return (
      <h2 className="font-display text-base font-bold">
        <Icone className="mr-1 inline size-4" /> {info.titulo}{" "}
        <span className="text-xs font-normal text-muted-foreground">— {info.descricao}</span>
      </h2>
    );
  };

  /**
   * Lista de artigos (Leis) ou assuntos (Áreas básicas) da matéria
   * selecionada — só aparece dentro da parte dela, quando selecionada.
   */
  const listaDaMateriaSelecionada = (parte: ParteLeitura) => {
    if (!(materiaSelecionada && parteSelecionada === parte && artigosCobrados.length > 0))
      return null;
    const conteudo = (
      <div className="space-y-2">
        {parte !== "leis" && (
          <h3 className="font-display text-sm font-bold">
            {rotulosSecaoLeitura(materiaSelecionada).titulo}
          </h3>
        )}
        <p className="text-xs text-muted-foreground">
          Só o que caiu em prova, do mais para o menos cobrado. Os 7 primeiros são o Top 7.
        </p>
        <ol className="space-y-1.5 text-sm">
          {artigosCobrados.map((item, indice) => {
            const alvoTop7 = {
              id: idAlvoTop7(edital.bancaAtiva ?? "VUNESP", item.materia, parte === "leis" ? "artigo" : "assunto", item.artigo),
              tipo: (parte === "leis" ? "artigo" : "assunto") as "artigo" | "assunto",
              titulo: item.artigo,
              materia: item.materia,
              banca: edital.bancaAtiva ?? "VUNESP",
              lei: item.lei,
              cobrado: item.questoes
                ? `${item.questoes} questão(ões) em ${item.provas} prova(s)`
                : `em ${item.provas} prova(s)`,
            };
            return (
            <li
              key={`${item.materia}|${item.artigo}`}
              onClick={cliqueSelecionaTop7(alvoTop7)}
              title="Toque para classificar no Top 7 pelo menu inferior"
              className="rounded-lg border border-border bg-card px-3 py-2"
            >
              <span className="font-medium">
                {indice + 1}. <span className="font-bold">{item.artigo}</span>
                {ehTop7(item) && (
                  <span className="ml-1 rounded bg-primary px-1 py-0.5 text-[10px] font-bold text-primary-foreground">
                    TOP 7
                  </span>
                )}
                {" — "}
                {item.questoes
                  ? `${item.questoes} questão(ões) em ${item.provas} prova(s)`
                  : `em ${item.provas} prova(s)`}
                <SeloClassificacaoTop7 alvo={alvoTop7} />
              </span>
              {parte === "leis" && artigosExatosDoItem(item).size > 0 && (
                <span className="block text-xs text-muted-foreground">
                  Artigos exatos com evidência:{" "}
                  {[...artigosExatosDoItem(item)].map((n) => `art. ${n}`).join(", ")}
                </span>
              )}
              {parte === "leis" && lacunaArtigosExatosDoItem(item) && (
                <span className="block text-xs text-muted-foreground">
                  {lacunaArtigosExatosDoItem(item)}
                </span>
              )}
              {parte === "leis" &&
                [...artigosExatosDoItem(item)]
                  .map((n) => ({
                    n,
                    numero: Number(n.replace(/-.*$/, "")),
                    incisos: incisosCobradosDoArtigo(
                      item.lei,
                      Number(n.replace(/-.*$/, "")),
                      edital.bancaAtiva ?? "VUNESP",
                      item.materia,
                    ),
                    variante: incisosTreinadosVarianteDoArtigo(
                      item.lei,
                      Number(n.replace(/-.*$/, "")),
                      edital.bancaAtiva ?? "VUNESP",
                      item.materia,
                    ),
                    evidencias: evidenciasIncisosDoArtigo(
                      item.lei,
                      Number(n.replace(/-.*$/, "")),
                      edital.bancaAtiva ?? "VUNESP",
                      item.materia,
                    ),
                  }))
                  .filter((x) => x.incisos.length > 0 || x.variante.length > 0)
                  .map((x) => (
                    <span key={x.n} className="block text-xs">
                      {x.incisos.length > 0 && (
                        <>
                          <Star
                            className="mr-1 inline size-3.5 fill-amber-400 text-amber-400"
                            aria-label="Inciso cobrado em prova"
                          />
                          Inciso cobrado: art. {x.n}, {x.incisos.join(", ")}
                          {x.evidencias.length > 0 &&
                            ` — evidência: ${x.evidencias.map((e) => `${e.rotulo}: ${e.evidencia}`).join(" · ")}`}
                        </>
                      )}
                      {x.variante.length > 0 && (
                        <span className="block text-muted-foreground">
                          Treinado na variante — não caiu na original, sem estrela: art. {x.n},{" "}
                          {x.variante.join(", ")}
                        </span>
                      )}
                    </span>
                  ))}
              {parte === "basicas" && (
                <FraseDedoDuroAssunto
                  banca={edital.bancaAtiva ?? "VUNESP"}
                  materia={item.materia}
                  assunto={item.artigo}
                />
              )}
              <GuiaTop7 item={item} />
              {item.separacaoCraseRegencia && (
                <span className="block text-xs">
                  Separado por comando — Crase pedida: {item.separacaoCraseRegencia.craseDireta} ·
                  Regência (crase mascarada): {item.separacaoCraseRegencia.regenciaMascarada}
                  {item.separacaoCraseRegencia.outroAssuntoMascarada
                    ? ` · Outro assunto (crase como distrator): ${item.separacaoCraseRegencia.outroAssuntoMascarada}`
                    : ""}
                  {item.separacaoCraseRegencia.lacunas
                    ? ` · Lacunas: ${item.separacaoCraseRegencia.lacunas}`
                    : ""}
                </span>
              )}
              {julgamentosDoArtigo(item.lei, numerosDoArtigo(item.artigo)).map((j) => (
                <JulgamentoSTFBloco
                  key={`${item.lei}|${item.artigo}|${j.referencia}`}
                  julgamento={j}
                />
              ))}
            </li>
            );
          })}
        </ol>
        {contrastes.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <p className="text-sm font-semibold">
              Para não confundir — por contraste (art. 37, § 5º, CF)
            </p>
            {contrastes.map((j) => (
              <JulgamentoSTFBloco key={`contraste|${j.referencia}`} julgamento={j} />
            ))}
          </div>
        )}
        {nuncaCobrados.length > 0 && (
          <p className="text-xs text-muted-foreground">
            Estudar do zero — nunca caiu (faixa sem evidência individual não afirma artigo
            isolado):{" "}
            <span className="font-semibold text-foreground">
              {nuncaCobrados.map((n) => n.artigo).join("; ")}.
            </span>
          </p>
        )}
      </div>
    );
    // Artigos cobrados em colapso fechado (21/12/2026): ocupa menos
    // espaço; toque no título abre e fecha. Áreas básicas seguem abertas.
    return parte === "leis" ? (
      <details className="rounded-lg border border-border bg-secondary/40">
        <summary className="cursor-pointer p-3 font-display text-sm font-bold">
          {rotulosSecaoLeitura(materiaSelecionada).titulo} — toque para abrir e fechar
        </summary>
        <div className="px-3 pb-3">{conteudo}</div>
      </details>
    ) : (
      <div className="rounded-lg border border-border bg-secondary/40 p-3">{conteudo}</div>
    );
  };

  return (
    <AppShell
      tituloPequeno={parteAtiva === "leis"}
      titulo={
        parteAtiva === "leis"
          ? "Leis do edital, em resumo"
          : parteAtiva === "basicas"
            ? "Áreas básicas do edital"
            : "Redação"
      }
      descricao={
        parteAtiva === "leis"
          ? "Escolha a matéria de lei e o capítulo exigido no edital: a leitura vem só desse trecho, em tópicos curtos."
          : parteAtiva === "basicas"
            ? "Selecione a matéria básica para ver os assuntos mais cobrados do edital, do mais para o menos cobrado."
            : "Critérios da banca e treino de escrever: a redação treina escrevendo, sem artigo nem assunto."
      }
    >
      <DirecaoPlano tela="leis" dia={diaHoje} parteLeitura={parteAtiva} />
      {parteAtiva === "leis" && (
      <section
        id="parte-leis"
        className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-card"
      >
        {cabecalhoDaParte("leis")}
        {materiasPorParte.leis.length > 0 && botoesDeMaterias("leis")}
        {/* Oculta atrás de bastidores (21/12/2026): é só onde as leis
            estão anexadas com os links — nada apagado. */}
        <details className="rounded-lg border border-border">
          <summary className="cursor-pointer p-3 text-sm font-semibold">
            Bastidores — matérias com leis no edital (links das leis)
          </summary>
          <div className="space-y-2 px-3 pb-3">
          <Label>Matérias com leis no edital</Label>
          {comLeis.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground">
              Nenhuma matéria do concurso em estudo tem lei cadastrada ainda. Cadastre o link da lei
              no Detalhamento do edital (tela{" "}
              <Link to="/inclusao" className="font-semibold text-primary underline">
                Incluir
              </Link>
              ) e ela aparece aqui.
            </p>
          ) : (
            <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
              {comLeis.map((m) => {
                // Processual Civil: CPC/9.099/12.153 são leis separadas
                // da matéria; o catálogo oficial completa a que não
                // está salva, sem tocar no dado do edital.
                const leis =
                  m.nome === "Direito Processual Civil"
                    ? leisProcessualCivilComCatalogo(leisDaMateria(m))
                    : leisDaMateria(m);
                const abertaMateria = abertaId === m.id;
                const selecionada = materiaSelecionada === m.nome;
                return (
                  <li key={m.id} className="border-l-4 border-accent/70">
                    <button
                      type="button"
                      aria-expanded={abertaMateria}
                      aria-controls={`leis-materia-${m.id}`}
                      onClick={() => {
                        setMateria(m.nome);
                        setAbertaId(abertaMateria ? null : m.id);
                        // Expandir a matéria já abre a primeira lei dela no painel.
                        if (!abertaMateria && leis.length > 0) setLeiAberta(leis[0]!);
                      }}
                      className={`flex w-full items-center gap-x-3 px-3 py-2.5 text-left ${
                        selecionada ? "bg-secondary/80" : "bg-secondary/40"
                      }`}
                    >
                      {abertaMateria ? (
                        <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                      )}
                      <span className="flex-1 font-display text-sm font-bold">{m.nome}</span>
                      <span className="text-xs text-muted-foreground">
                        {leis.length} lei(s)
                      </span>
                    </button>
                    {abertaMateria && (
                      <ul id={`leis-materia-${m.id}`} className="space-y-2 px-3 py-2">
                        {leis.map((l) => {
                          const aberta = leiAberta?.id === l.id;
                          return (
                            <li
                              key={l.id}
                              className={`flex items-center gap-2 rounded-md border p-2 text-xs ${
                                aberta ? "border-primary bg-primary/5" : "border-border/70"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setMateria(m.nome);
                                  setLeiAberta(l);
                                }}
                                aria-pressed={aberta}
                                className="flex-1 text-left [overflow-wrap:anywhere]"
                              >
                                {l.titulo}
                              </button>
                              {leiTemTextoSalvo(l, nomesSalvos) ? (
                                <span className="flex items-center gap-1 font-medium text-primary">
                                  <CheckCircle2 className="size-3.5" /> texto salvo
                                </span>
                              ) : ehLinkReal(l.url) ? (
                                <span className="text-muted-foreground">lê do link</span>
                              ) : (
                                <span className="text-destructive">sem texto</span>
                              )}
                              <a
                                href={l.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Abrir ${l.titulo} em outra aba`}
                                className="text-primary"
                              >
                                <ExternalLink className="size-4" />
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          </div>
        </details>

        {listaDaMateriaSelecionada("leis")}

        <CartaoBancaCargoTravado banca={bancaAtiva} cargo={cargoAtivo} />

        <div className="space-y-2">
          <Label htmlFor="capitulo">Capítulo / tópico do edital</Label>
          <div className="flex gap-2">
            <Input
              id="capitulo"
              value={capitulo}
              onChange={(e) => setCapitulo(e.target.value.slice(0, 200))}
              placeholder="Ex.: Crimes contra a Administração Pública"
            />
            <Button type="button" variant="outline" onClick={adicionarTopico} aria-label="Salvar tópico">
              <Plus className="size-4" />
            </Button>
          </div>
          {sugestoes.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {sugestoes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCapitulo(s)}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          Referência: o <strong>Detalhamento do edital</strong> (matérias, assuntos e relevâncias) —
          o PDF do edital não é usado nesta leitura.
        </p>



        <Button className="w-full" onClick={() => ler(capitulo)}>
          <BookOpen className="mr-2 size-4" /> Ler capítulo resumido
        </Button>
      </section>
      )}

      {parteAtiva === "basicas" && (
      <section
        id="parte-basicas"
        className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card"
      >
        {cabecalhoDaParte("basicas")}
        {materiasPorParte.basicas.length > 0 ? (
          botoesDeMaterias("basicas")
        ) : (
          <p className="text-xs text-muted-foreground">
            Nenhuma área básica no edital em estudo.
          </p>
        )}
        {listaDaMateriaSelecionada("basicas")}
      </section>
      )}

      {parteAtiva === "redacao" && (
      <section
        id="parte-redacao"
        className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card"
      >
        {cabecalhoDaParte("redacao")}
        <AulaEsqueletoUniversal />
        {materiasPorParte.redacao.length > 0 && botoesDeMaterias("redacao")}
        <p className="text-sm">
          {CONTEXTO_PROVAS.find((c) => c.prova.startsWith("TJ SP — Escrevente"))?.texto}{" "}
          Na sua lista, a nota mínima da redação é <strong>19,2</strong> e todas as redações dos
          habilitados na objetiva são corrigidas.
        </p>
        <p className="text-xs text-muted-foreground">
          No plano de estudo: discursiva 1 vez por semana a partir de 25/01/2027 (Semana 7, fase de
          Aprofundamento) — o dia de treinar redação aponta para cá e para a tela de Redação.
        </p>
        <div className="grid gap-2 sm:grid-cols-3">
          {[GUIA_INTRODUCAO, GUIA_DESENVOLVIMENTO, GUIA_CONCLUSAO].map((guia) => (
            <div key={guia.titulo} className="rounded-lg border border-border bg-secondary/40 p-3">
              <p className="text-xs font-bold">{guia.titulo}</p>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                {guia.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {CHECKLIST_ENTREGA.titulo}: {CHECKLIST_ENTREGA.itens.join(" ")}
        </p>
        <Button asChild className="w-full">
          <Link to="/redacao">
            <PenLine className="mr-2 size-4" /> Treinar redação — esboço, guias e checklist
          </Link>
        </Button>
      </section>
      )}

      {parteAtiva === "leis" && (
      <>
      <LeiIntegralPainel
        materia={materiaAtiva}
        capitulo={capitulo}
        leiAberta={leiAberta}
        pdfsLei={acervo.provas
          .filter(ehAnexoDeLei)
          .map((a) => ({ nome: nomeLimpo(a), chars: a.chars }))}

        contexto={
          [contextoDoEdital(edital, materiaAtiva), contextoDoAcervo(acervo)]
            .filter(Boolean)
            .join("\n\n") || null
        }
        marcados={selecionados}
        onAlternarMarcado={alternarFoco}
        onCarregado={(lei) => {
          const nova = registrarLeitura({
            materia: lei.materia || materiaAtiva,
            capitulo: lei.capitulo || capitulo,
            baseLegal: lei.base_legal ?? "",
            resumo: (lei.artigos ?? [])
              .map((a) => `${a.referencia}: ${a.texto}\n${(a.paragrafos ?? []).join("\n")}`)
              .join("\n\n"),
          });
          setLeitura(nova);
        }}
      />

      <FavoritosPainel
        onReforcarQuestoesReais={(trechos) => {
          const base =
            leitura ??
            registrarLeitura({
              materia: materiaAtiva,
              capitulo: capitulo || "Artigos favoritados",
              baseLegal: "Favoritos",
              resumo: trechos.join("\n\n"),
            });
          definirFocos(base.id, trechos);
          const alvo = { ...base, focos: trechos };
          setLeitura(alvo);
          reforcarComQuestoesReais(alvo, trechos);
        }}
      />

      {selecionados.length > 0 && (
        <section className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card">
          <p className="text-xs text-muted-foreground">
            {selecionados.length} artigo(s)/tópico(s) marcados — o reforço usa questões reais
            desta banca na matéria.
          </p>
          <Button
            className="w-full"
            onClick={() => {
              const base =
                leitura ??
                registrarLeitura({
                  materia: materiaAtiva,
                  capitulo: capitulo || "Artigos marcados",
                  baseLegal: "",
                  resumo: selecionados.join("\n\n"),
                });
              definirFocos(base.id, selecionados);
              const alvo = { ...base, focos: selecionados };
              setLeitura(alvo);
              reforcarComQuestoesReais(alvo, selecionados);
            }}
          >
            <Brain className="mr-2 size-4" /> Reforçar com questões reais dos artigos marcados
          </Button>
        </section>
      )}

      {topicos.length > 0 && (
        <section className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card">
          <h2 className="font-display text-base font-bold">Meus tópicos do edital</h2>
          <ul className="space-y-1">
            {topicos.map((t) => (
              <li key={t} className="flex items-center gap-2 rounded-md bg-secondary px-3 py-1.5 text-xs">
                <button type="button" className="flex-1 whitespace-normal break-words text-left" onClick={() => ler(t)}>
                  {t}
                </button>
                <button
                  type="button"
                  aria-label={`Remover ${t}`}
                  onClick={() => setTopicos(topicos.filter((x) => x !== t))}
                >
                  <Trash2 className="size-3.5 text-destructive" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {resumo && (
        <div
          id="capitulo-resumido"
          ref={(el) => el?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          <CapituloResumido
            resumo={resumo}
            selecionados={selecionados}
            onAlternarSelecionado={alternarFoco}
          />
        </div>
      )}
      </>
      )}
      {/* Fim da leitura de lei (passo 7 do fluxo): aponta o Feedback. */}
      <ProximaParteDoFluxoHoje passoAtual={7} />
      <BotaoFinalizarEstudo dia={diaHoje} cargo={cargoPlanoDoCargoAtivo(edital.cargoAtivo)} />
    </AppShell>
  );
}
