import { useEffect, useMemo, useState } from "react";
import { Eye, EyeOff, Lock, Target } from "lucide-react";
import { useAcervo } from "@/lib/acervo";
import { corrigirAssuntoMisturado } from "@/lib/assunto-canonico";
import { todasAsMaterias, useEdital } from "@/lib/edital";
import { parteDaMateriaEstudo } from "@/lib/estrutura-estudo";
import { fundamentoQuestao } from "@/lib/fundamento-questao";
import { parteDaMateria } from "@/lib/leis-resumidas";
import {
  daCadernoMuse,
  daCadernoMuse2,
  daCadernoMuse3,
  daCadernoMuse4,
  daCadernoMuse5,
  daCadastrada,
  questoesDosPares,
  semEnunciadoRepetido,
} from "@/lib/prova-local";
import { questoesTreinaveis } from "@/lib/caderno-muse";
import { questoesTreinaveis2 } from "@/lib/caderno-muse-2";
import { questoesTreinaveis3 } from "@/lib/caderno-muse-3";
import { questoesTreinaveis4 } from "@/lib/caderno-muse-4";
import { questoesTreinaveis5 } from "@/lib/caderno-muse-5";
import { grifoDoComando, resolverGrifoLei, separarComando } from "@/lib/direto-ao-ponto";
import { planoDia, somarDiasIso } from "@/lib/plano-vunesp";
import type { EstudoEdital } from "@/lib/plano-edital";
import { lerHistorico, questaoRealParaRevisao, registrarResposta } from "@/lib/revisao";
import { hojeIso } from "@/lib/trilha";
import type { Questao } from "@/lib/ai.functions";
import { ehEstudoPcPeAgente, ehEstudoPolicialPenal } from "@/lib/analise-cebraspe";
import { cargoFccDoAcervo } from "@/lib/analise-trt";
import { ehEstudoPgeBaAssistente } from "@/lib/analise-pge-ba";
import { questoesPgeBaAssistente } from "@/lib/questoes-pge-ba";
import {
  chaveDiaResponderHoje,
  fraseParaGravar,
  lerResponderHoje,
  salvarDiaResponderHoje,
  selecionarResponderHoje,
  type DiaResponderHoje,
  type ItemResponderHoje,
  type SelecaoResponderHoje,
} from "@/lib/responder-hoje";

const VERDE = "border-[#14532d] bg-[#dcfce7] text-[#14532d]";
const VERMELHA = "border-[#7f1d1d] bg-[#fee2e2] text-[#7f1d1d]";
const ROTULO_PARTE = {
  basica: "Área básica — assunto do dia",
  leis: "Leis",
  revisao: "Revisão — erro anterior",
} as const;

/** Matérias de lei do TJ SP na ordem do plano (uma de cada). */
const LEIS_TJ_SP = [
  "Direito Penal",
  "Direito Processual Penal",
  "Direito Processual Civil",
  "Direito Constitucional",
  "Direito Administrativo",
  "Legislação Interna",
];

type Contexto = {
  estudoId: string;
  banca: string;
  materiaBasica: string;
  assuntoDia?: string;
  materiasLeis: string[];
};

function contextoTjSp(materiasEdital: string[]): Contexto {
  const hoje = hojeIso();
  // Matéria básica do dia: a do plano de hoje; se hoje é dia de lei,
  // a próxima matéria básica do plano (o bloco mantém 7 + 7 + 1).
  let materiaBasica = "";
  let assuntoDia: string | undefined;
  for (let i = 0; i < 90 && !materiaBasica; i++) {
    const dia = planoDia(somarDiasIso(hoje, i));
    if (dia?.materia && parteDaMateria(dia.materia) === "basicas") {
      materiaBasica = dia.materia;
      assuntoDia = dia.titulo;
    }
  }
  if (!materiaBasica) materiaBasica = "Língua Portuguesa";
  const leisDoEdital = LEIS_TJ_SP.filter((m) =>
    materiasEdital.some((x) => x.toLowerCase().includes(m.replace("Direito ", "").toLowerCase())),
  );
  return {
    estudoId: "tj-sp",
    banca: "VUNESP",
    materiaBasica,
    ...(assuntoDia ? { assuntoDia } : {}),
    materiasLeis: leisDoEdital.length > 0 ? leisDoEdital : LEIS_TJ_SP,
  };
}

function contextoEstudo(estudo: EstudoEdital): Contexto {
  const hoje = hojeIso();
  const nomes = estudo.materias.map((m) => m.nome);
  const diasFuturos = estudo.plano.filter((d) => d.data >= hoje);
  let materiaBasica = "";
  for (const dia of diasFuturos) {
    const bloco = dia.blocos.find((b) => parteDaMateriaEstudo(b.materia) === "basicas");
    if (bloco) {
      materiaBasica = bloco.materia;
      break;
    }
  }
  if (!materiaBasica) {
    materiaBasica = nomes.find((n) => parteDaMateriaEstudo(n) === "basicas") ?? nomes[0] ?? "";
  }
  // Leis seguintes no plano: ordem em que aparecem nos próximos dias,
  // completando com as demais matérias de lei do edital.
  const leis: string[] = [];
  for (const dia of diasFuturos) {
    for (const bloco of dia.blocos) {
      if (parteDaMateriaEstudo(bloco.materia) === "leis" && !leis.includes(bloco.materia)) {
        leis.push(bloco.materia);
      }
    }
  }
  for (const nome of nomes) {
    if (parteDaMateriaEstudo(nome) === "leis" && !leis.includes(nome)) leis.push(nome);
  }
  return {
    estudoId: estudo.id,
    banca: estudo.banca ?? "",
    materiaBasica,
    materiasLeis: leis,
  };
}

type QuestaoJson = {
  id: string;
  prova: string;
  ano: number;
  cargo: string;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
};

/**
 * Bloco "Responder hoje — 15 questões" na tela Hoje (25/12/2026):
 * abaixo do cartão do concurso, antes dos passos do dia. Uma questão
 * por vez; a explicação só abre depois de responder. Mesmo esboço em
 * todas as bancas: trocar banca/cargo troca as questões.
 */
export function ResponderHoje({ estudo }: { estudo: EstudoEdital | null }) {
  const { acervo } = useAcervo();
  const { edital } = useEdital();
  const contexto = useMemo(
    () => (estudo ? contextoEstudo(estudo) : contextoTjSp(todasAsMaterias(edital))),
    [estudo, edital],
  );
  const [poolEstudo, setPoolEstudo] = useState<Questao[] | null>(null);
  const [aberto, setAberto] = useState(false);
  const [textoAberto, setTextoAberto] = useState(false);
  const chave = chaveDiaResponderHoje(contexto.estudoId, hojeIso());
  const [dia, setDia] = useState<DiaResponderHoje | null>(() => lerResponderHoje()[chave] ?? null);

  useEffect(() => {
    setDia(lerResponderHoje()[chave] ?? null);
    const sync = () => setDia(lerResponderHoje()[chave] ?? null);
    window.addEventListener("responder-hoje:mudou", sync);
    return () => window.removeEventListener("responder-hoje:mudou", sync);
  }, [chave]);

  // Acervo VUNESP: mesma fonte do Direto ao ponto.
  const poolVunesp = useMemo(() => {
    if (estudo) return [];
    const mapa = new Map<string, Questao>();
    for (const q of acervo.extraidas) mapa.set(q.id, q);
    for (const q of acervo.questoes) {
      const convertida = daCadastrada(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis()) {
      const c = daCadernoMuse(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis2()) {
      const c = daCadernoMuse2(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis3()) {
      const c = daCadernoMuse3(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis4()) {
      const c = daCadernoMuse4(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesTreinaveis5()) {
      const c = daCadernoMuse5(edital, q);
      mapa.set(c.id, c);
    }
    for (const q of questoesDosPares(edital)) {
      if (!mapa.has(q.id)) mapa.set(q.id, q);
    }
    return semEnunciadoRepetido(Array.from(mapa.values()).map(corrigirAssuntoMisturado));
  }, [estudo, acervo.extraidas, acervo.questoes, edital]);

  // Acervo do estudo ativo: só questões reais da banca dele.
  useEffect(() => {
    if (!estudo) return;
    let vivo = true;
    const converter = (qs: QuestaoJson[], banca: string) =>
      qs.map((q) => questaoRealParaRevisao(q, banca, estudo.id));
    (async () => {
      let pool: Questao[] = [];
      if (ehEstudoPgeBaAssistente(estudo)) {
        const [anterior, acervoFcc] = await Promise.all([
          import("@/lib/questoes-pge-ba-2013.json"),
          import("@/lib/questoes-trt.json"),
        ]);
        pool = converter(
          [
            ...(anterior.default as QuestaoJson[]),
            ...questoesPgeBaAssistente(acervoFcc.default as never),
          ] as QuestaoJson[],
          "FCC",
        );
      } else if (cargoFccDoAcervo(estudo)) {
        const cargoFcc = cargoFccDoAcervo(estudo);
        const cargoAcervo =
          cargoFcc === "01"
            ? "Analista Judiciário"
            : cargoFcc === "09"
              ? "Técnico TI"
              : "Técnico Administrativo";
        const todas = (await import("@/lib/questoes-trt.json")).default as QuestaoJson[];
        pool = converter(
          todas.filter((q) => q.cargo === cargoAcervo),
          "FCC",
        );
      } else if (ehEstudoPcPeAgente(estudo) || ehEstudoPolicialPenal(estudo)) {
        const modulo = ehEstudoPcPeAgente(estudo)
          ? await import("@/lib/questoes-cebraspe-agente.json")
          : await import("@/lib/questoes-cebraspe-penal.json");
        pool = converter(modulo.default as QuestaoJson[], "Cebraspe");
      }
      if (vivo) setPoolEstudo(pool);
    })();
    return () => {
      vivo = false;
    };
  }, [estudo]);

  const pool = estudo ? poolEstudo : poolVunesp;
  const selecao: SelecaoResponderHoje | null = useMemo(() => {
    if (!pool) return null;
    return selecionarResponderHoje({
      pool,
      banca: contexto.banca,
      estudoId: contexto.estudoId,
      materiaBasica: contexto.materiaBasica,
      ...(contexto.assuntoDia ? { assuntoDia: contexto.assuntoDia } : {}),
      materiasLeis: contexto.materiasLeis,
      historico: lerHistorico(),
      semente: chave,
    });
  }, [pool, contexto, chave]);

  // Itens do dia: os salvos mandam (continua de onde parou); sem
  // salvo, a seleção de hoje. Questão salva que saiu do acervo fica
  // fora da lista, mas a resposta dela continua no placar.
  const itens: ItemResponderHoje[] = useMemo(() => {
    if (!selecao) return [];
    if (!dia || dia.ids.length === 0) return selecao.itens;
    const porId = new Map(selecao.itens.map((i) => [i.questao.id, i]));
    const doPool = new Map((pool ?? []).map((q) => [q.id, q]));
    const historico = lerHistorico();
    return dia.ids.flatMap((id, i) => {
      const item = porId.get(id);
      if (item) return [item];
      const questao = doPool.get(id) ?? historico.cards[id]?.questao;
      return questao ? [{ questao, parte: dia.partes[i] ?? "basica" }] : [];
    });
  }, [selecao, dia, pool]);

  const respostas = dia?.respostas ?? {};
  const indice = Math.min(dia?.indice ?? 0, Math.max(0, itens.length - 1));
  const atual = itens[indice];
  const respondidas = itens.filter((i) => respostas[i.questao.id]).length;
  const acertos = itens.filter((i) => {
    const letra = respostas[i.questao.id];
    return letra && i.questao.alternativas.some((a) => a.correta && a.letra === letra);
  }).length;
  const erros = itens.filter((i) => {
    const letra = respostas[i.questao.id];
    return letra && !i.questao.alternativas.some((a) => a.correta && a.letra === letra);
  });
  const terminou = itens.length > 0 && respondidas === itens.length;
  const faltamTotal = selecao
    ? selecao.faltam.basica + selecao.faltam.leis + selecao.faltam.revisao
    : 0;

  const gravar = (novo: DiaResponderHoje) => {
    setDia(novo);
    salvarDiaResponderHoje(chave, novo);
  };

  const responder = (letra: string) => {
    if (!atual || respostas[atual.questao.id]) return;
    const acertou = atual.questao.alternativas.some((a) => a.correta && a.letra === letra);
    registrarResposta(atual.questao, acertou);
    const base: DiaResponderHoje = dia ?? {
      ids: itens.map((i) => i.questao.id),
      partes: itens.map((i) => i.parte),
      respostas: {},
      indice,
      concluido: false,
    };
    const novasRespostas = { ...base.respostas, [atual.questao.id]: letra };
    gravar({
      ...base,
      respostas: novasRespostas,
      concluido: Object.keys(novasRespostas).length >= itens.length,
    });
  };

  const proxima = () => {
    if (!dia) return;
    setTextoAberto(false);
    gravar({ ...dia, indice: Math.min(indice + 1, itens.length - 1) });
  };

  const escolhida = atual ? respostas[atual.questao.id] : undefined;
  const separada = useMemo(
    () => (atual ? separarComando(atual.questao.enunciado) : null),
    [atual],
  );
  const explicacao = useMemo(() => {
    if (!atual || !escolhida) return null;
    const q = atual.questao;
    const correta = q.alternativas.find((a) => a.correta);
    const ehLei = parteDaMateria(q.materia) === "leis" || parteDaMateriaEstudo(q.materia) === "leis";
    const grifo = ehLei
      ? resolverGrifoLei({
          id: q.id,
          comando: separada?.comando ?? q.enunciado,
          ...(separada ? { texto: separada.texto } : {}),
          artigoGuardado: q.artigo ?? null,
        })
      : null;
    const ondeArtigo = grifo?.artigo
      ? `Onde está a resposta: ${grifo.artigo} ★${grifo.textoArtigo ? ` — "${grifo.textoArtigo}"` : ""}`
      : q.artigo
        ? `Onde está a resposta: ${q.artigo} ★ — o artigo que decide a questão.`
        : null;
    const fundamento = fundamentoQuestao({
      materia: q.materia,
      assunto: q.assunto ?? null,
      enunciado: q.enunciado,
      alternativas: q.alternativas.map((a) => a.texto),
      gabarito: correta?.letra ?? "",
    });
    const grifoComando = ehLei ? null : grifoDoComando(separada?.comando ?? "");
    return {
      ondeArtigo,
      fundamento,
      ondeOlhar: grifoComando?.ondeOlhar ?? null,
      guardada: (correta?.explicacao || q.explicacao || "").trim(),
    };
  }, [atual, escolhida, separada]);

  return (
    <section className="rounded-xl border-2 border-[#14532d] bg-card p-4 shadow-card">
      <h2 className="flex items-center gap-2 font-display text-base font-bold">
        <Target className="size-4 text-accent" /> Responder hoje — 15 questões
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        7 de {contexto.materiaBasica}
        {contexto.assuntoDia ? ` (${contexto.assuntoDia})` : ""} + 7 de Leis + 1 de revisão do
        erro anterior. A explicação só abre depois de responder.
      </p>
      {!selecao ? (
        <p className="mt-2 text-sm">Carregando as questões reais de hoje…</p>
      ) : (
        <>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-[#14532d]"
              style={{ width: `${itens.length ? (respondidas / itens.length) * 100 : 0}%` }}
            />
          </div>
          <p className="mt-1 text-sm font-semibold">
            {terminou
              ? `Placar de hoje: ${acertos}/${itens.length} acertos`
              : `${respondidas} de ${itens.length} respondidas`}
            {faltamTotal > 0 ? ` · faltam ${faltamTotal} para fechar as 15 (lacuna do acervo)` : ""}
          </p>
          {selecao.notas.map((nota) => (
            <p key={nota} className="mt-1 text-xs text-muted-foreground">
              {nota}
            </p>
          ))}
          {!aberto && (
            <button
              type="button"
              onClick={() => setAberto(true)}
              className="mt-3 w-full rounded-lg bg-primary px-3 py-3 font-bold text-primary-foreground"
            >
              {terminou
                ? "Ver o placar e os erros de hoje"
                : respondidas > 0
                  ? "Continuar respondendo"
                  : "Começar a responder"}
            </button>
          )}
        </>
      )}

      {aberto && selecao && terminou && (
        <div className="mt-3 grid gap-2">
          <p className="font-bold">
            Placar do dia: {acertos}/{itens.length}
          </p>
          {erros.length > 0 ? (
            <>
              <p className="text-sm font-semibold">Erros para rever:</p>
              <ul className="grid gap-1 text-sm">
                {erros.map((i) => (
                  <li key={i.questao.id} className={`rounded-lg border p-2 ${VERMELHA}`}>
                    {i.questao.materia}
                    {i.questao.assunto ? ` · ${i.questao.assunto}` : ""} — gabarito{" "}
                    {i.questao.alternativas.find((a) => a.correta)?.letra.toLowerCase()})
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm">Nenhum erro hoje.</p>
          )}
          <p className={`rounded-lg border p-3 text-sm font-semibold ${VERDE}`}>
            {fraseParaGravar(erros, contexto.assuntoDia)}
          </p>
        </div>
      )}

      {aberto && selecao && !terminou && atual && separada && (
        <div className="mt-3 grid gap-2">
          <p className="text-sm font-bold">
            Questão {indice + 1} de {itens.length} · {ROTULO_PARTE[atual.parte]} ·{" "}
            {atual.questao.materia}
            {atual.questao.assunto ? ` · ${atual.questao.assunto}` : ""}
            {atual.questao.banca ? ` · ${atual.questao.banca}` : ""}
            {atual.questao.ano ? ` ${atual.questao.ano}` : ""}
          </p>
          {separada.textoLongo && (
            <button
              type="button"
              onClick={() => setTextoAberto((v) => !v)}
              aria-pressed={textoAberto}
              className="flex items-center gap-1 text-sm font-semibold text-primary"
            >
              {textoAberto ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              {textoAberto ? "Fechar o texto da questão" : "Abrir o texto da questão"}
            </button>
          )}
          {separada.texto.length > 0 && (!separada.textoLongo || textoAberto) && (
            <div className="grid gap-2">
              {separada.texto.map((paragrafo, i) => (
                <p key={i} className="whitespace-pre-line text-sm leading-relaxed">
                  {paragrafo}
                </p>
              ))}
            </div>
          )}
          <p className="whitespace-pre-line text-sm leading-relaxed">
            <span className="font-bold">Comando: </span>
            {separada.comando}
          </p>
          <div className="grid gap-1">
            {atual.questao.alternativas.map((a) => {
              const certa = escolhida && a.correta;
              const errada = escolhida === a.letra && !a.correta;
              return (
                <button
                  key={a.letra}
                  type="button"
                  disabled={!!escolhida}
                  onClick={() => responder(a.letra)}
                  className={`rounded-lg border px-3 py-2 text-left text-sm leading-relaxed ${
                    certa ? VERDE : errada ? VERMELHA : "border-border"
                  }`}
                >
                  <strong>{a.letra.toLowerCase()})</strong> {a.texto}
                  {certa ? " ✓" : errada ? " ✗" : ""}
                </button>
              );
            })}
          </div>
          {!escolhida ? (
            <p className="flex items-center gap-1 text-sm text-muted-foreground">
              <Lock className="size-4" /> Como responder — a solução e a explicação abrem só depois
              que o senhor responder, para ler e gravar.
            </p>
          ) : (
            explicacao && (
              <div className="grid gap-1 rounded-lg bg-muted/60 px-3 py-2">
                <p className="text-sm font-bold">
                  {atual.questao.alternativas.some(
                    (a) => a.correta && a.letra === escolhida,
                  )
                    ? "Certa."
                    : `Errada. Gabarito ${atual.questao.alternativas
                        .find((a) => a.correta)
                        ?.letra.toLowerCase()}).`}
                </p>
                {explicacao.ondeArtigo && <p className="text-sm">{explicacao.ondeArtigo}</p>}
                <p className="text-sm">
                  <strong>Como responder:</strong> {explicacao.fundamento}
                </p>
                {explicacao.ondeOlhar && <p className="text-sm">{explicacao.ondeOlhar}</p>}
                {explicacao.guardada && (
                  <p className="text-sm">
                    <strong>Explicação guardada:</strong> {explicacao.guardada}
                  </p>
                )}
                <button
                  type="button"
                  onClick={proxima}
                  className="mt-1 rounded-lg bg-primary px-3 py-2.5 font-bold text-primary-foreground"
                >
                  {indice + 1 >= itens.length ? "Ver o placar do dia" : "Próxima questão"}
                </button>
              </div>
            )
          )}
        </div>
      )}
    </section>
  );
}
