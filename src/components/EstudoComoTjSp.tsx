import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Brain, CalendarClock, Eye, EyeOff, History, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CartaoRevisao } from "@/components/CartaoRevisao";
import { LeisEstudoEsboco } from "@/components/LeisEstudoEsboco";
import { FraseDedoDuroAssunto } from "@/components/FraseDedoDuroAssunto";
import { CartaoFormasTeseBanca } from "@/components/CartaoFormasTeseBanca";
import { FormasDePedirCarrossel } from "@/components/FormasDePedirCarrossel";
import { AulaEsqueletoUniversal } from "@/components/AulaEsqueletoUniversal";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_REVISAR, ABAS_TREINAR } from "@/lib/navegacao";
import { adicionarNaRevisao, filaDeHoje, historicoAntigoDaBanca, leituraPertenceAoEstudo, materiaMaisFraca, proximaData, questaoRealParaRevisao, registrarResposta, resumoPorMateria, useRevisao } from "@/lib/revisao";
import { ExplicacaoEspacada } from "@/components/ExplicacaoEspacada";
import { nomeBancaCanonico } from "@/lib/estudo-ativo";
import { comandoDaQuestao, fundamentoQuestao } from "@/lib/fundamento-questao";
import {
  anosPorProvaEstudo,
  artigoAssuntoPorProvaEstudo,
  assuntoCobradoPorProvaEstudo,
  filtrarOrdenarPorProvaEstudo,
  oQueFoiCobradoDiretoPorProvaEstudo,
  rotuloProvaQuestaoEstudo,
  type OrdemPorProvaEstudo,
} from "@/lib/por-prova-estudo";
import {
  apagarAlternativaColada,
  chaveAlternativaColada,
  salvarAlternativaColada,
  useAlternativasColadas,
} from "@/lib/alternativas-coladas";
import { Textarea } from "@/components/ui/textarea";
import { CelulaEditavelPorProva } from "@/components/CelulaEditavelPorProva";
import { PorProvaColapsavel } from "@/components/PorProvaColapsavel";
import { notaDiferencaRelevancia } from "@/lib/relevancia-por-prova";
import { chaveEdicaoPorProva, useEdicoesPorProva } from "@/lib/edicoes-por-prova";
import { toast } from "sonner";
import {
  artigosCobradosDaMateria,
  incisosCobradosDaLei,
  questoesDaMateriaContada,
  questoesDoArtigoCobrado,
  rotulosArtigosDaQuestao,
} from "@/lib/artigos-cobrados-banca";
import { Star } from "lucide-react";
import {
  agruparDiretoEstudo,
  grifoComandoEstudo,
  ondeRespostaEstudo,
  separarTextoComandoEstudo,
} from "@/lib/direto-estudo";
import {
  materiasConformeEdital,
  materiaDoEditalCorrespondente,
  questaoConformeEdital,
  type MateriaDoEditalCargo,
} from "@/lib/conformidade-edital";
import { COR_ESTRELA } from "@/lib/leis-resumidas";
import { FoquePrimeiro } from "@/components/FoquePrimeiro";
import { somarQuestoesGeradas, useLeituras } from "@/lib/leituras";
import { questoesReforcoLeitura } from "@/lib/reforco-leitura-estudo";
import { BookOpen } from "lucide-react";
import { cliqueSelecionaTop7, idAlvoTop7 } from "@/lib/classificacao-top7";
import { SeloClassificacaoTop7 } from "@/components/ClassificacaoTop7";
import { AlertaErroAcima, AnotarAlertaErro } from "@/components/AlertaErro";
import { chaveAlertaQuestao } from "@/lib/alertas-erro";
import {
  finalizarDiaEstudo,
  lerEstudos,
  progressoDiaEstudo,
  salvarEstudos,
  type EstudoEdital,
} from "@/lib/plano-edital";
import {
  ABAS_TREINAR_ESTUDO,
  parteDaMateriaEstudo,
  type AbaTreinarEstudo,
  type ParteEstudo,
} from "@/lib/estrutura-estudo";
import { SecaoParesEstrategicos } from "@/components/ProvaEmPares";
import {
  agruparProvasReais,
  comIdsEstaveisQuestoesEstudo,
  distribuicaoSimuladoDoEstudo,
  montarProva20DoEstudo,
  montarSimuladoDoEstudo,
  totalSimuladoDoEstudo,
  type SimuladoEstudoMontado,
} from "@/lib/prova-local";

export type MateriaContada = {
  materia: string;
  total: string;
  assuntos: { assunto: string; questoes: number; provas?: number }[];
  nota?: string;
};

export type QuestaoEstudo = {
  id: string;
  /** Banca de origem comprovada pelo carregador do estudo (seção 19). */
  banca?: string | undefined;
  prova: string;
  ano: number;
  cargo: string;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
  trocaBanca?: string | null;
};

export type ComoBancaCobra = {
  titulo: string;
  regra: string;
  exemplo: { assunto: string; linhas: string[]; frase: string };
  lacuna: string;
};

const LETRAS = ["A", "B", "C", "D", "E"];
const POR_PAGINA = 10;

/**
 * Guia de um item cobrado, na MESMA ordem do GuiaTop7 da VUNESP
 * (print 20/12/2026): texto curto do que é cobrado, Relevância com
 * média por prova, "Como cai na prova" e tabela Por prova das
 * questões ligadas ao item. Sem guia detalhado aprovado desta
 * banca, nenhum bloco é inventado: o "Como cai" sai só das trocas
 * conferidas nas questões reais do item.
 */
function GuiaItemEstudo({
  resumo,
  questoesContadas,
  provas,
  linhas,
  coluna,
}: {
  resumo: string | null;
  questoesContadas: number;
  provas: number;
  linhas: QuestaoEstudo[];
  coluna: "Artigo" | "Assunto";
}) {
  const media =
    provas > 0 ? (questoesContadas / provas).toFixed(1).replace(".", ",") : null;
  const trocas = [
    ...new Set(
      linhas
        .map((q) => oQueFoiCobradoDiretoPorProvaEstudo(q).match(/Confira nas erradas .+/)?.[0])
        .filter((t): t is string => !!t),
    ),
  ];
  return (
    <span className="block">
      {resumo && <span className="block text-muted-foreground">{resumo}</span>}
      <span className="block font-semibold">
        Relevância: {questoesContadas} questões em {provas} provas
        {media != null && ` — em média, ${media} por prova.`}
      </span>
      {trocas.length > 0 && (
        <span className="mt-2 block">
          <span className="block font-semibold">Como cai na prova</span>
          <span className="block text-muted-foreground">{trocas.join(" ")}</span>
        </span>
      )}
      {linhas.length > 0 ? (
        <span className="mt-2 block">
          <TabelaPorProva questoes={linhas} semSeletorMateria coluna={coluna} />
          {notaDiferencaRelevancia(questoesContadas, linhas.length) && (
            <span className="block text-muted-foreground">
              {notaDiferencaRelevancia(questoesContadas, linhas.length)}
            </span>
          )}
        </span>
      ) : (
        <span className="mt-2 block text-muted-foreground">
          Nenhuma questão deste item ligada uma a uma no acervo ainda — a tabela Por prova
          completa da matéria está abaixo. Nada inventado.
        </span>
      )}
    </span>
  );
}

/** Tema mais frequente das questões do item, para o título como na VUNESP. */
function temaDoItem(linhas: QuestaoEstudo[]): string | null {
  const contagem = new Map<string, number>();
  for (const q of linhas) {
    const tema = assuntoCobradoPorProvaEstudo(q);
    if (tema) contagem.set(tema, (contagem.get(tema) ?? 0) + 1);
  }
  return [...contagem.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}

/** Regra curta da questão mais recente do item: o texto curto do guia. */
function resumoDoItem(linhas: QuestaoEstudo[]): string | null {
  const recente = [...linhas].sort((a, b) => b.ano - a.ano || b.numero - a.numero)[0];
  if (!recente) return null;
  const cobrado = oQueFoiCobradoDiretoPorProvaEstudo(recente);
  const regra = cobrado.replace(/^Regra: /, "").split(". Confira nas erradas")[0];
  return regra ? `${regra}.` : null;
}

/**
 * Lista da matéria selecionada no MESMO esboço da VUNESP (prints
 * 20/12/2026): "Artigos cobrados desta lei — leia só isto" em Leis,
 * com um item por artigo cobrado (tema + artigo, TOP 7 nos 7
 * primeiros, guia com relevância, como cai e Por prova do item);
 * "Assuntos mais cobrados do edital — leia só isto" nas Áreas
 * básicas, um item por assunto contado. Só o conteúdo é da banca:
 * artigos, assuntos e questões são os contados dela. Sem artigo
 * identificado na matéria, a lista cai para os assuntos contados,
 * com a lacuna escrita — nada inventado.
 */
function Top7Materia({
  materia,
  banca,
  questoes,
  mostrarArtigos,
}: {
  materia: MateriaContada;
  banca: string;
  questoes: QuestaoEstudo[];
  mostrarArtigos: boolean;
}) {
  const artigos = mostrarArtigos ? artigosCobradosDaMateria(questoes, materia.materia, banca) : [];
  const daMateria = questoesDaMateriaContada(questoes, materia.materia, banca);
  const semArtigo = mostrarArtigos
    ? daMateria.filter((q) => rotulosArtigosDaQuestao(q).length === 0).length
    : 0;
  const gruposAssunto = agruparDiretoEstudo(daMateria, materia.assuntos);
  const itensAssunto = materia.assuntos.map((a, i) => ({
    titulo: a.assunto,
    questoesContadas: a.questoes,
    provas: a.provas ?? 0,
    linhas: gruposAssunto.find((g) => g.posicao === i + 1)?.questoes ?? [],
    incisos: null as { numero: string; rotulos: string[]; referencias: string[] } | null,
    referencias: [] as string[],
  }));
  const itensArtigo = artigos.map((a) => {
    const linhas = questoesDoArtigoCobrado(questoes, materia.materia, a.rotulo, banca);
    const tema = temaDoItem(linhas);
    const numero = a.rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1];
    const leiDoRotulo = a.rotulo.split(" — ").slice(1).join(" — ");
    const incisos = numero
      ? (incisosCobradosDaLei(questoes, materia.materia, leiDoRotulo, banca).get(numero) ?? [])
      : [];
    return {
      titulo: tema ? `${tema} (${a.rotulo.replace(/^Art\./, "art.")})` : a.rotulo,
      questoesContadas: a.questoes,
      provas: a.provas,
      linhas,
      incisos:
        numero && incisos.length > 0
          ? {
              numero,
              rotulos: incisos.map((x) => x.rotulo),
              referencias: incisos.flatMap((x) => x.referencias),
            }
          : null,
      referencias: a.referencias,
    };
  });
  const itens = mostrarArtigos && itensArtigo.length > 0 ? itensArtigo : itensAssunto;
  const conteudo = (
    <div className="space-y-2">
      {!mostrarArtigos && (
        <h3 className="font-display text-sm font-bold">
          Assuntos mais cobrados do edital — leia só isto
        </h3>
      )}
      <p className="text-xs text-muted-foreground">
        Só o que caiu em prova, do mais para o menos cobrado. Os 7 primeiros são o Top 7.
      </p>
      <ol className="space-y-1.5 text-sm">
        {itens.map((item, indice) => {
          const alvoTop7 = {
            id: idAlvoTop7(banca, materia.materia, mostrarArtigos && itensArtigo.length > 0 ? "artigo" : "assunto", item.titulo),
            tipo: (mostrarArtigos && itensArtigo.length > 0 ? "artigo" : "assunto") as "artigo" | "assunto",
            titulo: item.titulo,
            materia: materia.materia,
            banca,
            cobrado: `${item.questoesContadas} questão(ões) em ${item.provas} prova(s)`,
          };
          return (
          <li
            key={`${materia.materia}|${item.titulo}`}
            onClick={cliqueSelecionaTop7(alvoTop7)}
            title="Toque para classificar no Top 7 pelo menu inferior"
            className="rounded-lg border border-border bg-card px-3 py-2"
          >
            <span className="font-medium">
              {indice + 1}. <span className="font-bold">{item.titulo}</span>
              {indice < 7 && (
                <span className="ml-1 rounded bg-primary px-1 py-0.5 text-[10px] font-bold text-primary-foreground">
                  TOP 7
                </span>
              )}
              {" — "}
              {`${item.questoesContadas} questão(ões) em ${item.provas} prova(s)`}
              <SeloClassificacaoTop7 alvo={alvoTop7} />
            </span>
            {item.incisos && (
              <span className="block text-xs">
                <Star
                  className="mr-1 inline size-3.5 fill-amber-400 text-amber-400"
                  aria-label="Inciso cobrado em prova"
                />
                Inciso cobrado: art. {item.incisos.numero}, {item.incisos.rotulos.join(", ")}
                {item.incisos.referencias.length > 0 &&
                  ` — evidência: ${item.incisos.referencias.join(" · ")}`}
              </span>
            )}
            {mostrarArtigos && item.referencias.length > 0 && (
              <span className="block text-xs text-muted-foreground">
                Evidência: {item.referencias.join(" · ")}
              </span>
            )}
            {!mostrarArtigos && (
              <FraseDedoDuroAssunto banca={banca} materia={materia.materia} assunto={item.titulo} />
            )}
            <GuiaItemEstudo
              resumo={resumoDoItem(item.linhas)}
              questoesContadas={item.questoesContadas}
              provas={item.provas}
              linhas={item.linhas}
              coluna={mostrarArtigos ? "Artigo" : "Assunto"}
            />
          </li>
          );
        })}
      </ol>
      {materia.nota && <p className="text-xs text-muted-foreground">{materia.nota}</p>}
      {mostrarArtigos && itensArtigo.length > 0 && itensArtigo.length < 7 && (
        <p className="text-xs text-muted-foreground">
          Top 7 incompleto nesta matéria: só {itensArtigo.length} artigo(s) com evidência
          questão↔artigo na {banca} — lacuna nomeada, sem completar com tema amplo nem evidência
          inventada.
        </p>
      )}
      {mostrarArtigos && (
        <p className="text-xs text-muted-foreground">
          Estudar do zero — nunca cobrados: sem lista conferida de artigos nunca cobrados nesta
          matéria na {banca} — lacuna nomeada, nada inventado nem herdado de outra banca.
        </p>
      )}
      {mostrarArtigos && itensArtigo.length === 0 && (
        <p className="text-xs text-muted-foreground">
          Artigo ainda não identificado nas questões contadas desta matéria na {banca} — vale o
          assunto contado acima; leia o artigo dele na lei abaixo. Nada inventado.
        </p>
      )}
      {mostrarArtigos && itensArtigo.length > 0 && semArtigo > 0 && (
        <p className="text-xs text-muted-foreground">
          {semArtigo} questão(ões) desta matéria no acervo ainda sem artigo identificado — vale o
          assunto contado
          {materia.assuntos[0]
            ? `: líder ${materia.assuntos[0].assunto} (${materia.assuntos[0].questoes} questões)`
            : ""}
          . Nada inventado.
        </p>
      )}
    </div>
  );
  // Artigos cobrados em colapso fechado (21/12/2026), igual à VUNESP:
  // ocupa menos espaço; toque no título abre e fecha.
  return mostrarArtigos ? (
    <details className="rounded-lg border border-border bg-secondary/40">
      <summary className="cursor-pointer p-3 font-display text-sm font-bold">
        Artigos cobrados desta lei — leia só isto — toque para abrir e fechar
      </summary>
      <div className="px-3 pb-3">{conteudo}</div>
    </details>
  ) : (
    <div className="rounded-lg border border-border bg-secondary/40 p-3">{conteudo}</div>
  );
}

/** Célula Alternativa correta com "Colar alternativa" na nuvem, igual à VUNESP. */
function CelulaAlternativaEstudo({ q }: { q: QuestaoEstudo }) {
  const coladas = useAlternativasColadas();
  const chave = chaveAlternativaColada(
    { materia: q.materia, lei: q.cargo, artigo: q.id },
    { prova: q.prova, questao: `Q${q.numero}` },
  );
  const colada = coladas[chave];
  const idx = LETRAS.indexOf(q.gabarito);
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState("");
  if (editando) {
    return (
      <span className="block space-y-1.5">
        <Textarea
          rows={4}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Cole aqui o texto da alternativa correta…"
          aria-label="Texto da alternativa correta"
          className="text-xs"
        />
        <span className="flex flex-wrap gap-1.5">
          <Button
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={() => {
              const problema = salvarAlternativaColada(chave, texto);
              if (problema) toast.error(problema);
              else {
                setEditando(false);
                toast.success("Alternativa salva na nuvem — fica na sua conta, em qualquer aparelho.");
              }
            }}
          >
            Salvar
          </Button>
          <Button size="sm" variant="outline" className="h-7 px-2 text-xs" onClick={() => setEditando(false)}>
            Cancelar
          </Button>
          {colada && (
            <Button
              size="sm"
              variant="outline"
              className="h-7 px-2 text-xs"
              onClick={() => {
                if (!window.confirm("Apagar a alternativa colada desta questão?")) return;
                apagarAlternativaColada(chave);
                setEditando(false);
              }}
            >
              Apagar
            </Button>
          )}
        </span>
      </span>
    );
  }
  return (
    <span className="block">
      <strong>{q.gabarito})</strong>{" "}
      {colada ? colada.texto : idx >= 0 ? q.alternativas[idx] : "—"}
      {colada && <span className="block text-[11px] text-muted-foreground">(colado pelo senhor)</span>}
      <Button
        size="sm"
        variant="outline"
        className="mt-1 h-7 px-2 text-xs"
        onClick={() => {
          setTexto(colada?.texto ?? "");
          setEditando(true);
        }}
      >
        {colada ? "Editar" : "Colar alternativa"}
      </Button>
    </span>
  );
}

/**
 * Tabela Por prova completa, mesma forma da VUNESP (print Português):
 * filtro por matéria e por ano, ordem mais novas ⇄ mais antigas,
 * todas as linhas do cargo (Mostrar mais, sem corte escondido).
 */
function TabelaPorProva({
  questoes,
  semSeletorMateria = false,
  coluna = "Artigo/Assunto",
}: {
  questoes: QuestaoEstudo[];
  /** Dentro do item do guia (como na VUNESP): sem seletor de matéria. */
  semSeletorMateria?: boolean;
  coluna?: string;
}) {
  const [materia, setMateria] = useState("Todas");
  const [ano, setAno] = useState<number | null>(null);
  const [ordem, setOrdem] = useState<OrdemPorProvaEstudo>("decrescente");
  const [mostrar, setMostrar] = useState(30);
  const edicoesPorProva = useEdicoesPorProva();
  const materias = useMemo(() => ["Todas", ...new Set(questoes.map((q) => q.materia))], [questoes]);
  const anos = useMemo(() => anosPorProvaEstudo(questoes), [questoes]);
  const linhas = useMemo(
    () => filtrarOrdenarPorProvaEstudo(questoes, { materia, ano, ordem }),
    [questoes, materia, ano, ordem],
  );
  const exibidas = linhas.slice(0, mostrar);
  const classeAno = (ativo: boolean) =>
    ativo
      ? "rounded-full border border-[#14532d] bg-[#dcfce7] px-3 py-1 text-xs font-bold text-[#14532d]"
      : "rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground";
  return (
    <PorProvaColapsavel total={questoes.length}>
    <div className="grid gap-2">
      {!semSeletorMateria && (
      <select
        aria-label="Matéria da tabela Por prova"
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
        value={materia}
        onChange={(e) => {
          setMateria(e.target.value);
          setMostrar(30);
        }}
      >
        {materias.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
      )}
      {anos.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" className={classeAno(ano === null)} onClick={() => { setAno(null); setMostrar(30); }}>
            Todas
          </button>
          {anos.map((a) => (
            <button key={a} type="button" className={classeAno(ano === a)} onClick={() => { setAno(a); setMostrar(30); }}>
              {a}
            </button>
          ))}
          <button
            type="button"
            className="ml-auto rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
            onClick={() => setOrdem((o) => (o === "decrescente" ? "crescente" : "decrescente"))}
          >
            {ordem === "decrescente" ? "Mais novas primeiro ↓" : "Mais antigas primeiro ↑"}
          </button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] table-fixed text-left text-xs">
          <colgroup>
            <col className="w-[20%]" />
            <col className="w-[14%]" />
            <col className="w-[22%]" />
            <col className="w-[22%]" />
            <col className="w-[22%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1 pr-2 font-medium">Prova · Questão · Gab.</th>
              <th className="py-1 pr-2 font-medium">{coluna}</th>
              <th className="py-1 pr-2 font-medium">Comando da questão</th>
              <th className="py-1 pr-2 font-medium">O que foi cobrado</th>
              <th className="py-1 font-medium">Alternativa correta</th>
            </tr>
          </thead>
          <tbody>
            {exibidas.map((q) => {
              const artigoAssunto = artigoAssuntoPorProvaEstudo(q);
              const chaveLinha = chaveAlternativaColada(
                { materia: q.materia, lei: q.cargo, artigo: q.id },
                { prova: q.prova, questao: `Q${q.numero}` },
              );
              return (
                <tr key={q.id} className="border-b border-border/60 align-top">
                  <td className="whitespace-normal break-words py-1 pr-2">{rotuloProvaQuestaoEstudo(q)}</td>
                  <td className="whitespace-normal break-words py-1 pr-2">
                    <CelulaEditavelPorProva
                      chaveLinha={chaveLinha}
                      campo="artigo-assunto"
                      rotulo={coluna}
                      textoOriginal={artigoAssunto.texto}
                      edicao={edicoesPorProva[chaveEdicaoPorProva(chaveLinha, "artigo-assunto")]}
                    >
                      {artigoAssunto.texto}
                      {artigoAssunto.estrela && (
                        <span className="text-amber-600" title="Artigo que decide"> ★</span>
                      )}
                    </CelulaEditavelPorProva>
                  </td>
                  <td className="whitespace-normal break-words py-1 pr-2">
                    <CelulaEditavelPorProva
                      chaveLinha={chaveLinha}
                      campo="comando"
                      rotulo="Comando da questão"
                      textoOriginal={comandoDaQuestao(q.enunciado)}
                      edicao={edicoesPorProva[chaveEdicaoPorProva(chaveLinha, "comando")]}
                    />
                  </td>
                  <td className="whitespace-normal break-words py-1 pr-2 text-muted-foreground">
                    <CelulaEditavelPorProva
                      chaveLinha={chaveLinha}
                      campo="o-que-foi-cobrado"
                      rotulo="O que foi cobrado"
                      textoOriginal={oQueFoiCobradoDiretoPorProvaEstudo(q)}
                      edicao={edicoesPorProva[chaveEdicaoPorProva(chaveLinha, "o-que-foi-cobrado")]}
                    />
                  </td>
                  <td className="break-words py-1">
                    <CelulaAlternativaEstudo q={q} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {!semSeletorMateria && (
      <p className="text-xs text-muted-foreground">
        Mostrando {exibidas.length} de {linhas.length} linhas
        {materia !== "Todas" ? ` de ${materia}` : ""}
        {ano !== null ? ` em ${ano}` : ""}; filtre pela matéria e pelo ano.
      </p>
      )}
      {mostrar < linhas.length && (
        <Button variant="outline" onClick={() => setMostrar((m) => m + 30)}>
          Mostrar mais linhas ({linhas.length - mostrar} restantes)
        </Button>
      )}
    </div>
    </PorProvaColapsavel>
  );
}

/** Verde do coach: letra escura sobre fundo claro. */
const VERDE_DIRETO = "bg-[#dcfce7] text-[#14532d]";

/** Comando sem pintura total: só a parte que decide grifada em verde. */
function ComandoGrifadoEstudo({ comando, trecho }: { comando: string; trecho: string | null }) {
  if (!trecho) return <>{comando}</>;
  const i = comando.indexOf(trecho);
  if (i < 0) return <>{comando}</>;
  return (
    <>
      {comando.slice(0, i)}
      <strong className={`rounded px-1 ${VERDE_DIRETO}`}>{trecho}</strong>
      {comando.slice(i + trecho.length)}
    </>
  );
}

function CartaoDiretoEstudo({ q, banca }: { q: QuestaoEstudo; banca: string }) {
  const [textoAberto, setTextoAberto] = useState(false);
  const separada = useMemo(() => separarTextoComandoEstudo(q.enunciado), [q.enunciado]);
  const trecho = grifoComandoEstudo(q, separada.comando);
  const onde = ondeRespostaEstudo(q);
  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-card">
      <header className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-sm font-bold text-foreground">
          Questão {q.numero} — {q.materia}
          {q.assunto ? ` · ${q.assunto}` : ""} · {banca} · {q.ano}
          <span className="block text-xs font-semibold text-muted-foreground">
            {q.prova} · {q.cargo}
          </span>
        </h3>
        {separada.textoLongo && (
          <button
            type="button"
            onClick={() => setTextoAberto((v) => !v)}
            aria-pressed={textoAberto}
            aria-label={textoAberto ? "Fechar o texto da questão" : "Abrir o texto da questão"}
            title={textoAberto ? "Fechar o texto" : "Abrir o texto"}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground"
          >
            {textoAberto ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        )}
      </header>
      {q.trocaBanca && (
        <p className="mb-3 rounded-lg border border-[#713f12] bg-[#fef9c3] px-3 py-2 text-sm text-[#713f12]">
          Troca da banca: {q.trocaBanca}
        </p>
      )}
      {separada.texto.length > 0 && (!separada.textoLongo || textoAberto) && (
        <div className="mb-3 space-y-3">
          {separada.texto.map((paragrafo, i) => (
            <p key={i} className="whitespace-pre-line text-sm leading-relaxed text-foreground">
              {paragrafo}
            </p>
          ))}
        </div>
      )}
      <p className="mb-3 whitespace-pre-line text-sm leading-relaxed text-foreground">
        <span className="font-bold">Comando: </span>
        <ComandoGrifadoEstudo comando={separada.comando} trecho={trecho} />
      </p>
      <ol className="space-y-2">
        {q.alternativas.map((alt, i) => {
          const letra = LETRAS[i]!;
          const certa = letra === q.gabarito;
          return certa ? (
            <li
              key={letra}
              className={`rounded-lg border border-[#14532d] p-3 text-sm leading-relaxed ${VERDE_DIRETO}`}
            >
              <strong>
                {letra.toLowerCase()}) {alt} ✓
              </strong>
              <span className="mt-1 block text-[13px]">{onde}</span>
            </li>
          ) : (
            <li
              key={letra}
              className="rounded-lg border border-border p-3 text-sm leading-relaxed text-foreground"
            >
              {letra.toLowerCase()}) {alt}
            </li>
          );
        })}
      </ol>
    </article>
  );
}

/**
 * Direto ao ponto na MESMA forma do print da VUNESP (19/12/2026):
 * matéria em botões, assunto com posição e estrela, questão com
 * comando grifado e correta verde com onde está a resposta dentro.
 * Só muda o conteúdo: assuntos/artigos contados desta banca.
 */
function DiretoAoPonto({
  questoes,
  materias,
  banca,
}: {
  questoes: QuestaoEstudo[];
  materias: MateriaContada[];
  banca: string;
}) {
  const nomes = useMemo(() => {
    const comQuestoes = new Set(questoes.map((q) => q.materia));
    const ordenadas = materias.map((m) => m.materia).filter((m) => comQuestoes.has(m));
    return [...ordenadas, ...[...comQuestoes].filter((m) => !ordenadas.includes(m))];
  }, [questoes, materias]);
  const [materia, setMateria] = useState("");
  const materiaAtiva = nomes.includes(materia) ? materia : (nomes[0] ?? "");
  const daMateria = questoes.filter((q) => q.materia === materiaAtiva);
  const contada = materias.find((m) => m.materia === materiaAtiva);
  const grupos = agruparDiretoEstudo(daMateria, contada?.assuntos ?? []);
  let restantes = POR_PAGINA;
  const gruposVisiveis = grupos
    .map((g) => {
      const visiveis = g.questoes.slice(0, Math.max(0, restantes));
      restantes -= visiveis.length;
      return { ...g, visiveis };
    })
    .filter((g) => g.visiveis.length > 0);
  return (
    <div className="grid gap-3">
      <p className="font-bold">Direto ao ponto — matéria como prova em lista</p>
      <p className="text-sm text-muted-foreground">
        Assunto com posição e estrela da {banca}, comando com grifo só no que decide, correta em
        verde com onde está a resposta dentro dela.
      </p>
      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <p className="text-xs font-semibold text-muted-foreground">Matéria</p>
        <div className="flex flex-wrap gap-2">
          {nomes.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMateria(m)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                materiaAtiva === m
                  ? "border-accent bg-accent font-semibold text-accent-foreground"
                  : "border-border text-muted-foreground"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {daMateria.length} questão(ões) de {materiaAtiva} com gabarito, em {grupos.length}{" "}
          assunto(s), do mais cobrado para o menos. Texto longo fica oculto: toque no olho para
          abrir.
          {daMateria.length > POR_PAGINA
            ? ` Mostrando as primeiras ${POR_PAGINA}.`
            : ""}
        </p>
      </section>
      {gruposVisiveis.map((grupo) => (
        <section key={grupo.assunto} className="space-y-4">
          <h2 className="text-base font-bold text-foreground">
            {grupo.posicao !== null && <span>{grupo.posicao}º · </span>}
            <span>{grupo.assunto}</span>
            <span className="block text-xs font-semibold text-muted-foreground">
              {grupo.estrelas !== null && (
                <span
                  className={`mr-1 ${COR_ESTRELA[grupo.estrelas]}`}
                  aria-label={`${grupo.estrelas} estrelas de relevância`}
                >
                  {"★".repeat(grupo.estrelas)}
                </span>
              )}
              {grupo.questoes.length} questão(ões)
            </span>
          </h2>
          {grupo.visiveis.map((q) => (
            <CartaoDiretoEstudo key={q.id} q={q} banca={banca} />
          ))}
        </section>
      ))}
    </div>
  );
}

function formatarData(ts: number) {
  return new Date(ts).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

/**
 * Revisar no MESMO padrão do TJ SP (print dele, 19/12/2026): questões
 * para revisar agora, histórico, % de acerto e vencidas por matéria —
 * só deste estudo e desta banca, sem misturar com outro cargo.
 */
function PainelRevisarEstudo({
  banca,
  cargo,
  estudo,
  estudoId,
  questoes,
}: {
  banca: string;
  cargo: string;
  estudo: EstudoEdital | null;
  estudoId: string;
  questoes: QuestaoEstudo[];
}) {
  const { leituras } = useLeituras();
  // Regra única de pertencimento (revisao.ts): leitura antiga sem
  // estudo registrado não entra neste estudo nem no outro da banca.
  const ativo = { estudoId, banca };
  const lidas = leituras.filter((l) => leituraPertenceAoEstudo(l, ativo));
  const { historico, limparHistoricoDoEstudo } = useRevisao();
  const antigos = historicoAntigoDaBanca(historico, ativo);
  // Leitura antiga sem carimbo desta banca também fica no bloco
  // antigo, fora dos números — igual à tela Revisar do TJ SP.
  const leiturasAntigas = leituras.filter(
    (l) =>
      !leituraPertenceAoEstudo(l, ativo) &&
      !(l.estudoId ?? "").trim() &&
      nomeBancaCanonico(l.banca) === nomeBancaCanonico(banca),
  );
  const [indice, setIndice] = useState(0);
  const fila = useMemo(() => filaDeHoje(historico, null, banca, estudoId), [historico, banca, estudoId]);
  const resumo = useMemo(() => resumoPorMateria(historico, banca, estudoId), [historico, banca, estudoId]);
  const proxima = proximaData(historico, banca, estudoId);
  const total = resumo.reduce((s, m) => s + m.total, 0);
  const atual = fila[Math.min(indice, Math.max(0, fila.length - 1))];
  function responder(acertou: boolean, comSeguranca: boolean) {
    if (!atual) return;
    registrarResposta(atual.questao, acertou, acertou ? (comSeguranca ? 2 : 1) : 0);
    setIndice((i) => i + 1);
  }
  // Reforço só com questão real do acervo deste estudo (nada gerado
  // por IA); já estando na fila, o histórico dela não é mexido.
  function reforcar(materia: string, leituraId?: string, capitulo?: string) {
    const jaNaFila = new Set(
      Object.values(historico.cards).map((c) => c.questao.id),
    );
    const reforco = questoesReforcoLeitura(
      { materia },
      questoes.filter((q) => !jaNaFila.has(`${estudoId}:${q.id}`)),
    );
    if (!reforco.length) {
      toast.error("Sem questão real desta matéria no acervo para reforçar.");
      return;
    }
    const novas = adicionarNaRevisao(
      reforco.map((q) => questaoRealParaRevisao(q, banca, estudoId)),
    );
    if (leituraId && novas) somarQuestoesGeradas(leituraId, novas);
    toast.success(
      capitulo
        ? `${novas} questões reais de reforço da leitura “${capitulo}” na fila.`
        : `${novas} questões reais de reforço adicionadas em ${materia}.`,
    );
    setIndice(0);
  }
  return (
    <div className="grid gap-3">
      <section className="rounded-xl border border-border bg-card p-4 shadow-card">
        <p className="font-display text-base font-bold">
          Revisar — {banca}
          {cargo ? ` · ${cargo}` : ""}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Fila, porcentagens e leituras só deste estudo. Para trocar de estudo, vá em Hoje &gt;
          Meu objetivo.
        </p>
      </section>
      {estudo && <ExplicacaoEspacada estudo={estudo} />}
      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Brain className="size-4 text-primary" />
          {fila.length ? `${fila.length} questões para revisar agora` : "Nenhuma revisão vencida"}
        </div>
        <Progress value={total ? ((total - fila.length) / total) * 100 : 0} />
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarClock className="size-3.5" />
          {total
            ? `${total} questões de ${banca} neste estudo no seu histórico${proxima ? ` · próxima volta em ${formatarData(proxima)}` : ""}`
            : "Responda questões em Treinar para alimentar a revisão deste estudo."}
        </p>
        {resumo.length > 0 && (
          <ul className="space-y-1.5">
            {resumo.map((m) => (
              <li key={m.materia} className="text-xs">
                <div className="flex justify-between">
                  <span className="font-medium">{m.materia}</span>
                  <span className="text-muted-foreground">{Math.round(m.taxa * 100)}% de acerto · {m.vencidos} vencidas</span>
                </div>
                <Progress className="mt-1 h-1.5" value={m.taxa * 100} />
              </li>
            ))}
          </ul>
        )}
        <div className="grid gap-2 sm:grid-cols-2">
          <Button
            onClick={() => {
              const materia = materiaMaisFraca(historico, banca, estudoId);
              if (!materia) {
                toast.error("Sem histórico neste estudo ainda para apontar a matéria mais fraca.");
                return;
              }
              reforcar(materia);
            }}
          >
            Reforçar matéria mais fraca
          </Button>
          <Button
            variant="outline"
            disabled={!total}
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
      </section>
      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="size-4 text-primary" /> Reforço das leis que você leu
        </div>
        {lidas.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            Nenhuma leitura ainda neste estudo. Abra uma lei em Leis e ela entra aqui para
            reforçar com questões reais da {banca}.
          </p>
        ) : (
          <ul className="space-y-2">
            {lidas.slice(0, 6).map((l) => (
              <li key={l.id} className="rounded-lg border border-border/70 p-3">
                <p className="text-sm font-semibold">{l.capitulo}</p>
                <p className="text-xs text-muted-foreground">
                  {l.materia} · {l.questoesGeradas} questão(ões) na fila
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="mt-2"
                  onClick={() => reforcar(l.materia, l.id, l.capitulo)}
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
          {total
            ? "Revisão de hoje concluída. Volte no horário agendado ou reforce a matéria mais fraca com questões reais."
            : "Sua fila está vazia neste estudo. Responda questões em Treinar, neste estudo, e elas entram aqui."}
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
          <ul className="space-y-1 text-xs text-muted-foreground">
            {antigos.slice(0, 10).map((c, i) => (
              <li key={c.questao.id || i}>
                {c.materia} · {nomeBancaCanonico(c.questao.banca) || "sem banca registrada"} ·{" "}
                {c.acertos} acerto(s), {c.erros} erro(s)
                {c.ultimaRevisao ? ` · última revisão em ${formatarData(c.ultimaRevisao)}` : ""}
              </li>
            ))}
            {antigos.length > 10 && <li>… e mais {antigos.length - 10} registro(s) antigos.</li>}
            {leiturasAntigas.slice(0, 10).map((l) => (
              <li key={l.id}>
                Leitura antiga · {l.materia} · {l.capitulo}
              </li>
            ))}
            {leiturasAntigas.length > 10 && (
              <li>… e mais {leiturasAntigas.length - 10} leitura(s) antigas.</li>
            )}
          </ul>
        </section>
      )}
    </div>
  );
}


/**
 * Lista de questões do estudo com correção verde/vermelha ao toque e
 * placar — a mesma na Prova de 20, no Simulado completo e na prova
 * real aberta. Só questões desta banca e deste cargo.
 */
function ListaQuestoesEstudo({
  questoes,
  estudoId,
  banca,
  respostas,
  onResponder,
}: {
  questoes: QuestaoEstudo[];
  estudoId: string;
  banca: string;
  respostas: Record<string, string>;
  onResponder: (q: QuestaoEstudo, letra: string, certa: boolean) => void;
}) {
  const respondidas = questoes.filter((q) => respostas[q.id]);
  const acertos = respondidas.filter((q) => respostas[q.id] === q.gabarito).length;
  return (
    <div className="grid gap-3">
      <p className="text-sm text-muted-foreground">
        {respondidas.length} de {questoes.length} respondidas · {acertos} acertos
        {questoes.length && respondidas.length === questoes.length
          ? ` · prova concluída: ${acertos}/${questoes.length}`
          : ""}
      </p>
      {questoes.map((q) => {
        const escolhida = respostas[q.id];
        return (
          <div key={q.id} className="grid gap-1.5 rounded-lg border border-border p-3">
            <p className="text-sm font-bold">
              Questão {q.numero} · {q.materia}
              {q.assunto ? ` · ${q.assunto}` : ""}
            </p>
            {q.trocaBanca && (
              <p className="rounded-lg border border-[#713f12] bg-[#fef9c3] px-3 py-2 text-sm text-[#713f12]">
                Troca da banca: {q.trocaBanca}
              </p>
            )}
            <AlertaErroAcima chave={chaveAlertaQuestao(`${estudoId}:${q.id}`)} />
            <p className="whitespace-pre-wrap text-sm">{q.enunciado}</p>
            {q.alternativas.map((alt, i) => {
              const letra = LETRAS[i]!;
              const certa = letra === q.gabarito;
              const marcada = escolhida === letra;
              return (
                <button
                  key={letra}
                  type="button"
                  disabled={!!escolhida}
                  onClick={() => onResponder(q, letra, certa)}
                  className={
                    escolhida && certa
                      ? "rounded-lg border border-[#14532d] bg-[#dcfce7] px-3 py-2 text-left text-sm text-[#14532d]"
                      : escolhida && marcada
                        ? "rounded-lg border border-[#7f1d1d] bg-[#fee2e2] px-3 py-2 text-left text-sm text-[#7f1d1d]"
                        : "rounded-lg border border-border px-3 py-2 text-left text-sm"
                  }
                >
                  <strong>{letra})</strong> {alt}
                  {escolhida && certa ? " ✓" : escolhida && marcada ? " ✗" : ""}
                </button>
              );
            })}
            {escolhida && (
              <p className="text-sm">
                <strong>{escolhida === q.gabarito ? "Acertou." : `Errou — gabarito ${q.gabarito}.`}</strong>{" "}
                Explicação completa: {fundamentoQuestao(q)}
              </p>
            )}
            {escolhida && (
              <AnotarAlertaErro
                chave={chaveAlertaQuestao(`${estudoId}:${q.id}`)}
                errou={escolhida !== q.gabarito}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Aba Prova no mesmo esboço do TJ SP (correção 25/12/2026, defeito
 * 5): os mesmos 3 cartões, na mesma ordem, nas 3 bancas — "Prova de
 * 20 questões", "Prova em pares" e "Simulado completo" — só com o
 * acervo e o Top 7 contado desta banca. Pares Cebraspe/FCC: lacuna
 * nomeada, variante não se inventa. Simulado no formato do edital
 * do cargo, montado do acervo com faltas por matéria declaradas e
 * aviso "só objetivas — redação fora". Abaixo, "Provas reais deste
 * acervo" agrupada por banca + prova + ano + cargo, sem deck de
 * pares e com a coleta parcial nomeada.
 */
function ProvaDoEstudo({
  questoes,
  materias,
  estudoId,
  banca,
  cargoNome,
  totalQuestoesEdital,
}: {
  questoes: QuestaoEstudo[];
  materias: MateriaContada[];
  estudoId: string;
  banca: string;
  cargoNome: string;
  totalQuestoesEdital: number | null;
}) {
  const [modo, setModo] = useState<"banco" | "pares" | "simulado">("banco");
  const [materiaSel, setMateriaSel] = useState("");
  const [prova20, setProva20] = useState<QuestaoEstudo[] | null>(null);
  const [simulado, setSimulado] = useState<SimuladoEstudoMontado<QuestaoEstudo> | null>(null);
  const [provaSel, setProvaSel] = useState<string | null>(null);
  const [respostas, setRespostas] = useState<Record<string, string>>({});

  const materia = materias.find((m) => m.materia === materiaSel) ?? materias[0];
  const top7DaMateria = (m: MateriaContada | undefined) =>
    [...(m?.assuntos ?? [])]
      .sort((a, b) => b.questoes - a.questoes)
      .slice(0, 7)
      .map((a) => a.assunto);
  const previa20 = materia
    ? montarProva20DoEstudo(questoes, materia.materia, top7DaMateria(materia), 20)
    : null;
  const gruposProvas = useMemo(
    () => agruparProvasReais(questoes, banca, (q) => Boolean(q.gabarito)),
    [questoes, banca],
  );
  const grupoAberto = gruposProvas.find((g) => g.chave === provaSel) ?? null;
  const totalSimulado = totalSimuladoDoEstudo({
    banca,
    cargoNome,
    questoesEdital: totalQuestoesEdital,
  });

  function responder(q: QuestaoEstudo, letra: string, certa: boolean) {
    if (respostas[q.id]) return;
    setRespostas((r) => ({ ...r, [q.id]: letra }));
    registrarResposta(questaoRealParaRevisao(q, banca, estudoId), certa);
  }

  function montarSimulado() {
    if (!totalSimulado) return;
    const distribuicao = distribuicaoSimuladoDoEstudo(
      materias.map((m) => ({
        materia: m.materia,
        peso: m.assuntos.reduce((s, a) => s + a.questoes, 0),
      })),
      totalSimulado.total,
    );
    const top7PorMateria = Object.fromEntries(
      materias.map((m) => [m.materia, top7DaMateria(m)]),
    );
    setSimulado(montarSimuladoDoEstudo(questoes, distribuicao, top7PorMateria));
    setRespostas({});
  }

  // Tocar em "Simulado completo" abre a montagem pronta, igual à
  // VUNESP — não fica parado na lista esperando outro toque
  // (conferência 25/12/2026: FCC/TRT 08 não abriu). Monta uma vez
  // ao entrar no modo; o botão continua para remontar.
  useEffect(() => {
    if (modo !== "simulado" || simulado || !totalSimulado || questoes.length === 0) return;
    montarSimulado();
    requestAnimationFrame(() =>
      document.getElementById("simulado-estudo")?.scrollIntoView({ behavior: "smooth" }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modo, totalSimulado?.total, questoes.length]);

  const cartoes = [
    { modo: "banco" as const, rotulo: "Prova de 20 questões" },
    { modo: "pares" as const, rotulo: "Prova em pares" },
    { modo: "simulado" as const, rotulo: "Simulado completo" },
  ];

  return (
    <div className="grid gap-3">
      <div className="no-print flex gap-2" role="tablist" aria-label="Modo da prova">
        {cartoes.map((c) => (
          <button
            key={c.modo}
            type="button"
            role="tab"
            aria-selected={modo === c.modo}
            onClick={() => setModo(c.modo)}
            className={`flex-1 rounded-lg border px-3 py-2 text-sm transition-colors ${
              modo === c.modo
                ? "border-primary bg-primary text-primary-foreground font-semibold"
                : "border-border text-muted-foreground"
            }`}
          >
            {c.rotulo}
          </button>
        ))}
      </div>

      {modo === "pares" ? (
        <SecaoParesEstrategicos bancaAtual={banca} />
      ) : modo === "simulado" ? (
        <div className="grid gap-3" id="simulado-estudo">
          <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
            <p className="text-sm font-semibold">
              Simulado completo
              {totalSimulado
                ? ` — ${totalSimulado.total} questões objetivas no formato do edital deste cargo (${banca} · ${cargoNome})`
                : ""}
            </p>
            {totalSimulado ? (
              <>
                <p className="text-sm text-muted-foreground">
                  Montado do acervo deste estudo, principalmente do Top 7 contado da {banca}.
                  Distribuição por matéria pela contagem da banca neste estudo — o edital
                  guardado não traz questões por matéria. Só objetivas — redação fora.
                </p>
                <Button className="w-full" onClick={montarSimulado}>
                  Montar simulado de {totalSimulado.total} questões
                </Button>
                {simulado && (
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <p className="font-semibold text-foreground">
                      {simulado.questoes.length} de {totalSimulado.total} questões montadas
                      {simulado.faltam
                        ? ` — faltam ${simulado.faltam} questões no acervo desta banca.`
                        : "."}
                    </p>
                    {Object.entries(simulado.porMateria).map(([nome, p]) => (
                      <p key={nome}>
                        {nome}: {p.escolhidas} de {p.alvo}
                        {p.faltam
                          ? ` — faltam ${p.faltam} questões desta matéria no acervo desta banca.`
                          : ""}
                      </p>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Total de questões objetivas deste cargo ainda não confirmado no edital
                guardado — o simulado não é montado com número inventado.
              </p>
            )}
          </section>
          {simulado && simulado.questoes.length > 0 && (
            <ListaQuestoesEstudo
              questoes={simulado.questoes}
              estudoId={estudoId}
              banca={banca}
              respostas={respostas}
              onResponder={responder}
            />
          )}
        </div>
      ) : (
        <div className="grid gap-3">
          <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
            <p className="text-sm text-muted-foreground">
              20 questões da matéria escolhida, do acervo deste estudo, principalmente do
              Top 7 contado da {banca}. Nunca completa com outra banca.
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {materias.map((m) => {
                const total = montarProva20DoEstudo(questoes, m.materia, [], 20).disponiveis;
                return (
                  <button
                    key={m.materia}
                    type="button"
                    onClick={() => {
                      setMateriaSel(m.materia);
                      setProva20(null);
                    }}
                    className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                      materia?.materia === m.materia
                        ? "border-primary bg-primary text-primary-foreground font-semibold"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    <span className="block font-semibold leading-snug">{m.materia}</span>
                    <span className="mt-1 block text-[11px] font-semibold opacity-80">
                      {total} questão(ões)
                    </span>
                  </button>
                );
              })}
            </div>
            {previa20 && previa20.textoFalta && (
              <p className="rounded-lg border border-border bg-secondary p-3 text-xs leading-relaxed">
                {previa20.textoFalta}
              </p>
            )}
            <Button
              className="w-full"
              disabled={!materia || !previa20?.questoes.length}
              onClick={() => {
                if (!previa20) return;
                setProva20(previa20.questoes);
                setRespostas({});
              }}
            >
              {materia
                ? `Montar ${previa20?.questoes.length ?? 0} questões (${materia.materia})`
                : "Selecione uma matéria"}
            </Button>
          </section>

          {prova20 && (
            <ListaQuestoesEstudo
              questoes={prova20}
              estudoId={estudoId}
              banca={banca}
              respostas={respostas}
              onResponder={responder}
            />
          )}

          <div className="grid gap-2">
            <p className="font-bold">Provas reais deste acervo — toque para fazer a prova</p>
            {gruposProvas.length === 0 && (
              <p className="text-sm text-muted-foreground">
                Nenhuma prova real da {banca} coletada neste acervo ainda.
              </p>
            )}
            {gruposProvas.map((g) => (
              <button
                key={g.chave}
                type="button"
                aria-pressed={provaSel === g.chave}
                onClick={() => {
                  setProvaSel(provaSel === g.chave ? null : g.chave);
                  setRespostas({});
                }}
                className={`rounded-lg border px-3 py-2 text-left text-sm ${
                  provaSel === g.chave
                    ? "border-primary bg-primary text-primary-foreground font-semibold"
                    : "border-border"
                }`}
              >
                {g.rotulo} — {g.textoColeta}
                {g.comGabarito < g.questoes.length
                  ? ` (${g.comGabarito} com gabarito)`
                  : " com gabarito"}
              </button>
            ))}
          </div>
          {grupoAberto && (
            <div className="grid gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold">{grupoAberto.rotulo}</p>
                <button
                  type="button"
                  onClick={() => setProvaSel(null)}
                  className="rounded-lg border border-border px-3 py-1.5 text-sm"
                >
                  Trocar de prova
                </button>
              </div>
              <ListaQuestoesEstudo
                questoes={grupoAberto.questoes}
                estudoId={estudoId}
                banca={banca}
                respostas={respostas}
                onResponder={responder}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}


/**
 * Áreas básicas no mesmo esboço do TJ SP: botões de matéria, tocar
 * seleciona e mostra só a lista de assuntos dela (Top 7 da banca),
 * depois a tabela Por prova. Sem lista nova de todas as matérias.
 */
function BasicasEsboco({
  materias,
  banca,
  questoes,
  tituloAnalise,
}: {
  materias: MateriaContada[];
  banca: string;
  questoes: QuestaoEstudo[];
  tituloAnalise: string;
}) {
  const [sel, setSel] = useState("");
  const materia = materias.find((m) => m.materia === sel) ?? materias[0];
  return (
    <div className="grid gap-3">
      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-bold">
          Áreas básicas{" "}
          <span className="text-xs font-normal text-muted-foreground">
            — Assuntos mais cobrados do edital, na contagem da {banca}
          </span>
        </h2>
        <p className="text-sm text-muted-foreground">
          {tituloAnalise}. Provas oficiais reais, nunca estimativa. Matéria comum conta junta, sem
          recontar duplicado; específica separada por cargo.
        </p>
        <div className="flex flex-wrap gap-2">
          {materias.map((m) => {
            const selecionada = materia?.materia === m.materia;
            return (
              <button
                key={m.materia}
                type="button"
                aria-pressed={selecionada}
                onClick={() => setSel(m.materia)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  selecionada
                    ? "border-primary bg-primary font-semibold text-primary-foreground"
                    : "border-border text-muted-foreground"
                }`}
              >
                {m.materia}
                {selecionada ? " ✓" : ""}
              </button>
            );
          })}
        </div>
        {materia && (
          <Top7Materia materia={materia} banca={banca} questoes={questoes} mostrarArtigos={false} />
        )}
      </section>
      <TabelaPorProva questoes={questoes.filter((q) => parteDaMateriaEstudo(q.materia) === "basicas")} />
    </div>
  );
}

/**
 * Estudo novo na mesma estrutura do TJ SP: menu de 6 botões com os
 * mesmos ícones e nomes, Leis/Áreas básicas separadas com Top 7 e
 * estrelas, tabela Por prova, Treinar com Questões · Prova · Padrões ·
 * Direto ao ponto, Redação e Revisar. Nada solto em Meus editais.
 */
export function EstudoComoTjSp({
  tituloAnalise,
  comuns,
  especificos,
  comoBancaCobra,
  discursiva,
  carregarQuestoes,
  carregarQuestoesContagem,
  treino,
  hoje,
  banca,
  cargoNome = "",
  estudoEdital,
  estudoId,
  editalMaterias = [],
  parteFixa,
  abaFixa,
}: {
  tituloAnalise: string;
  comuns: MateriaContada[];
  especificos: MateriaContada[];
  comoBancaCobra: ComoBancaCobra;
  discursiva: "redacao" | "estudo-de-caso" | null;
  carregarQuestoes: () => Promise<QuestaoEstudo[]>;
  /** Conjunto completo da banca só para a CONTAGEM de artigos/assuntos:
   *  matéria comum conta junta entre cargos (sem recontar duplicado),
   *  específica separada. Treino/Por prova seguem só do cargo. */
  carregarQuestoesContagem?: () => Promise<QuestaoEstudo[]>;
  treino: ReactNode;
  hoje: ReactNode;
  banca: string;
  /** Nome do cargo do estudo ativo, para os macros contados da banca. */
  cargoNome?: string;
  /** Estudo salvo deste cargo: Finalizar estudo marca o dia dele. */
  estudoEdital?: EstudoEdital;
  estudoId: string;
  /** Matérias/tópicos do edital DESTE cargo: o Top 7 só mostra o que está nele. */
  editalMaterias?: MateriaDoEditalCargo[];
  /** Tela aberta no menu principal: mostra SÓ esta parte, sem menu duplicado. */
  parteFixa?: ParteEstudo;
  abaFixa?: AbaTreinarEstudo | undefined;
}) {
  // Um menu só: quem navega é o menu superior do aplicativo.
  const parte = parteFixa ?? "hoje";
  const [abaInterna, setAba] = useState<AbaTreinarEstudo>("Questões");
  const aba = abaFixa ?? abaInterna;
  const [questoes, setQuestoes] = useState<QuestaoEstudo[]>([]);
  const [questoesContagem, setQuestoesContagem] = useState<QuestaoEstudo[]>([]);

  useEffect(() => {
    let vivo = true;
    // Questão Cebraspe pode vir sem id no acervo: id estável na
    // entrada, para nenhuma tela quebrar nem chave colidir.
    // Banca de origem comprovada pelo carregador específico deste
    // estudo (seção 19): questão sem banca gravada recebe a do
    // carregador; banca divergente já gravada fica e é excluída da
    // contagem — questão sem banca comprovada não sustenta Top 7.
    const carimbar = (qs: QuestaoEstudo[]) =>
      comIdsEstaveisQuestoesEstudo(qs.map((q) => (q.banca ? q : { ...q, banca })));
    carregarQuestoes().then((qs) => {
      if (vivo) setQuestoes(carimbar(qs));
    });
    carregarQuestoesContagem?.().then((qs) => {
      if (vivo) setQuestoesContagem(carimbar(qs));
    });
    return () => {
      vivo = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Conformidade com o edital do cargo: Top 7 só com matéria, assunto
  // e artigo do edital deste cargo; a banca ordena, o edital filtra.
  const todas = materiasConformeEdital([...comuns, ...especificos], editalMaterias);
  const questoesConformes = questoes.filter((q) => questaoConformeEdital(q, editalMaterias));
  // Contagem da matéria comum: conjunto completo da banca, filtrado só
  // pela MATÉRIA do edital deste cargo (o assunto de outro cargo na
  // mesma matéria comum conta; matéria fora do edital não entra).
  const contagemConformes = (questoesContagem.length ? questoesContagem : questoes).filter(
    (q) => editalMaterias.length === 0 || !!materiaDoEditalCorrespondente(q.materia, editalMaterias),
  );
  const leis = todas.filter((m) => parteDaMateriaEstudo(m.materia) === "leis");
  const basicas = todas.filter((m) => parteDaMateriaEstudo(m.materia) === "basicas");

  return (
    <div className="grid gap-3">
      {parte === "hoje" && (
        <div className="grid gap-3">
          {hoje}
          <FoquePrimeiro banca={banca} cargoNome={cargoNome} />
        </div>
      )}

      {parte === "leis" && (
        <div className="grid gap-3">
          {/* Mesmo esboço da VUNESP (print 19/12/2026): matérias, leis
              para ler, Banca, capítulo com chips, Ler capítulo resumido
              e Texto integral (Vade Mecum). Só o conteúdo é da banca. */}
          <LeisEstudoEsboco
            materias={leis}
            banca={banca}
            cargo={cargoNome}
            estudoId={estudoId}
            questoes={questoesConformes}
            questoesContagem={contagemConformes}
            listaMateria={(m) => (
              <Top7Materia materia={m} banca={banca} questoes={contagemConformes} mostrarArtigos />
            )}
          />
          <TabelaPorProva questoes={questoesConformes.filter((q) => parteDaMateriaEstudo(q.materia) === "leis")} />
        </div>
      )}

      {parte === "basicas" && (
        <BasicasEsboco materias={basicas} banca={banca} questoes={questoesConformes} tituloAnalise={tituloAnalise} />
      )}

      {parte === "redacao" && (
        <div className="grid gap-2">
          <p className="font-bold">
            {discursiva === "estudo-de-caso" ? "Discursiva: estudo de caso" : "Redação"}
          </p>
          <p className="text-sm">
            {discursiva === "estudo-de-caso"
              ? "Neste cargo a discursiva é estudo de caso: use a roupa de tribunal do esqueleto."
              : "Neste cargo a discursiva é redação: use o esqueleto universal."}{" "}
            Mesmo esboço do TJ SP, aqui dentro — sem sair deste estudo.
          </p>
          <AulaEsqueletoUniversal />
        </div>
      )}

      {parte === "treinar" && (
        <div className="grid gap-3">
          {parteFixa ? <AbasGrupo abas={ABAS_TREINAR} /> : (
          <div className="flex gap-2" role="tablist" aria-label="Seções de Treinar">
            {ABAS_TREINAR_ESTUDO.map((a) => (
              <button
                key={a}
                type="button"
                role="tab"
                aria-selected={aba === a}
                onClick={() => setAba(a)}
                className={
                  aba === a
                    ? "flex-1 rounded-lg border border-primary bg-primary px-3 py-2 text-center text-sm font-semibold text-primary-foreground"
                    : "flex-1 rounded-lg border border-border bg-card px-3 py-2 text-center text-sm text-muted-foreground"
                }
              >
                {a}
              </button>
            ))}
          </div>
          )}
          {aba === "Questões" && treino}
          {aba === "Prova" && (
            <ProvaDoEstudo
              questoes={questoes}
              materias={todas}
              estudoId={estudoId}
              banca={banca}
              cargoNome={cargoNome}
              totalQuestoesEdital={estudoEdital?.questoes ?? null}
            />
          )}
          {aba === "Padrões" && (
            <div className="grid gap-3">
            {/* Formas de pedir em todo o aplicativo (23/12/2026): tese
                primeiro, seta passa para as outras matérias e assuntos
                desta banca, formas contadas dos comandos reais. */}
            <FormasDePedirCarrossel
              banca={banca}
              questoes={questoesConformes}
              materias={todas.map((m) => m.materia)}
              cartaoTese={<CartaoFormasTeseBanca banca={banca} />}
            />
            <div className="grid gap-2 rounded-lg border border-border bg-card px-3 py-2">
              <p className="font-bold">Prompt para a IA — acesso direto</p>
              <div className="flex flex-wrap gap-2">
                <a href="/analise-padroes#prompt-direito" className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
                  Prompt de Direito — linha por linha
                </a>
                <a href="/analise-padroes#prompt-matematica" className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
                  Prompt de Matemática — linha por linha
                </a>
                <a href="/analise-padroes#prompt-leitura-resumida" className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
                  Prompt — Leitura resumida de capítulo
                </a>
                <a href="/analise-padroes#prompt-para-ia" className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
                  Todos os prompts
                </a>
              </div>
            </div>
            <div className="grid gap-2 rounded-lg bg-muted/60 px-3 py-2">
              <p className="font-bold">{comoBancaCobra.titulo}</p>
              <p className="text-sm">{comoBancaCobra.regra}</p>
              <p className="text-sm font-bold">{comoBancaCobra.exemplo.assunto}</p>
              {comoBancaCobra.exemplo.linhas.map((linha) => (
                <p key={linha.slice(0, 40)} className="text-sm">
                  {linha}
                </p>
              ))}
              <p className="rounded-lg border border-[#713f12] bg-[#fef9c3] px-3 py-2 text-sm font-bold text-[#713f12]">
                Frase de gravar: {comoBancaCobra.exemplo.frase}
              </p>
              <p className="text-sm text-muted-foreground">{comoBancaCobra.lacuna}</p>
              {questoes.filter((q) => q.trocaBanca).length > 0 && (
                <div className="grid gap-1.5">
                  <p className="font-bold">Trocas da banca em questões reais deste acervo</p>
                  {questoes
                    .filter((q) => q.trocaBanca)
                    .slice(0, 10)
                    .map((q) => (
                      <p key={q.id} className="rounded-lg border border-[#713f12] bg-[#fef9c3] px-3 py-2 text-sm text-[#713f12]">
                        {q.prova} {q.ano} · Q{q.numero} · {q.materia} — Troca da banca: {q.trocaBanca}
                      </p>
                    ))}
                </div>
              )}
            </div>
            </div>
          )}
          {aba === "Direto ao ponto" && (
            <DiretoAoPonto questoes={questoesConformes} materias={todas} banca={banca} />
          )}
        </div>
      )}

      {parte === "revisar" && (
        <div className="grid gap-3">
          {parteFixa && <AbasGrupo abas={ABAS_REVISAR} />}
          <PainelRevisarEstudo banca={banca} cargo={cargoNome} estudo={estudoEdital ?? null} estudoId={estudoId} questoes={questoesConformes} />
        </div>
      )}

      {estudoEdital && <BotaoFinalizarEstudoAtivo estudo={estudoEdital} />}
    </div>
  );
}

/**
 * "Finalizar estudo" vermelho no fim da página, como na VUNESP:
 * marca os blocos de hoje DESTE estudo (FCC/Cebraspe), sem tocar no
 * plano do TJ SP nem no de outro cargo.
 */
function BotaoFinalizarEstudoAtivo({ estudo }: { estudo: EstudoEdital }) {
  const hojeIso = new Date().toISOString().slice(0, 10);
  const [atual, setAtual] = useState(estudo);
  useEffect(() => setAtual(estudo), [estudo]);
  const { feitas, total, concluido } = progressoDiaEstudo(atual, hojeIso);
  if (total === 0) {
    return (
      <section aria-label="Finalizar estudo">
        <button
          type="button"
          disabled
          className="w-full cursor-not-allowed rounded-xl border border-border bg-muted px-4 py-3 text-sm font-semibold text-muted-foreground opacity-70"
        >
          Hoje não tem bloco de estudo para finalizar neste plano
        </button>
      </section>
    );
  }
  return (
    <section aria-label="Finalizar estudo" className="space-y-1">
      <button
        type="button"
        aria-pressed={concluido}
        onClick={() => {
          const novo = finalizarDiaEstudo(atual, hojeIso);
          setAtual(novo);
          salvarEstudos(lerEstudos().map((e) => (e.id === novo.id ? novo : e)));
        }}
        className="w-full rounded-xl px-4 py-3 text-sm font-semibold"
        style={
          concluido
            ? { backgroundColor: "#dcfce7", color: "#14532d" }
            : { backgroundColor: "#dc2626", color: "#ffffff" }
        }
      >
        {concluido ? "✓ Realizado — toca de novo para desmarcar" : "Finalizar estudo"}
      </button>
      {!concluido && (
        <p className="text-center text-xs text-muted-foreground">
          Hoje: {feitas} de {total} blocos feitos — toque quando terminar o estudo de hoje.
        </p>
      )}
    </section>
  );
}
