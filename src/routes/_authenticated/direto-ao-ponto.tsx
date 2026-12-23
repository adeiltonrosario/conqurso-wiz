import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { AppShell } from "@/components/AppShell";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_TREINAR } from "@/lib/navegacao";
import { FiltroConcurso } from "@/components/FiltroConcurso";
import { BancaAtual } from "@/components/BancaAtual";
import { useAcervo } from "@/lib/acervo";
import { todasAsMaterias, useEdital } from "@/lib/edital";
import { corrigirAssuntoMisturado } from "@/lib/assunto-canonico";
import { resolverMateria } from "@/lib/resolver-materia";
import { useBancaPrevista } from "@/lib/trilha";
import type { Questao } from "@/lib/ai.functions";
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
import {
  agruparPorAssunto,
  grifoDoComando,
  questoesDiretoAoPonto,
  resolverGrifoLei,
  separarComando,
} from "@/lib/direto-ao-ponto";
import { parteDaMateria } from "@/lib/leis-resumidas";

export const Route = createFileRoute("/_authenticated/direto-ao-ponto")({
  validateSearch: (search: Record<string, unknown>) => ({
    materia: typeof search["materia"] === "string" ? search["materia"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Direto ao ponto | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Questões da matéria em lista, com grifo no que decide, alternativa correta em verde e onde a resposta está.",
      },
    ],
  }),
  component: DiretoAoPontoPage,
});

/** Verde do coach: letra escura sobre fundo claro. */
const VERDE = "bg-[#dcfce7] text-[#14532d]";

/** Comando sem pintura total: só a parte que decide grifada em verde. */
function ComandoGrifado({ comando, trecho }: { comando: string; trecho: string | null }) {
  if (!trecho) return <>{comando}</>;
  const i = comando.indexOf(trecho);
  if (i < 0) return <>{comando}</>;
  return (
    <>
      {comando.slice(0, i)}
      <strong className={`rounded px-1 ${VERDE}`}>{trecho}</strong>
      {comando.slice(i + trecho.length)}
    </>
  );
}

function CartaoDiretoAoPonto({ questao, numero }: { questao: Questao; numero: number }) {
  const [textoAberto, setTextoAberto] = useState(false);
  const separada = useMemo(() => separarComando(questao.enunciado), [questao.enunciado]);
  const correta = questao.alternativas.find((a) => a.correta);
  const titulo =
    questao.titulo ??
    [questao.materia, questao.assunto, questao.banca, questao.ano].filter(Boolean).join(" · ");

  // Lei: comando sem pintura, só a linha do artigo grifada (dono, 16/12).
  const ehLei = parteDaMateria(questao.materia) === "leis";
  const grifo = ehLei
    ? resolverGrifoLei({
        id: questao.id,
        comando: separada.comando,
        texto: separada.texto,
        artigoGuardado: questao.artigo ?? null,
      })
    : null;

  // Demais matérias: grifo só no que o comando pede (dono, 16/12).
  const grifoComando = ehLei ? null : grifoDoComando(separada.comando);

  // Onde a resposta está: só dado já existente, sem inventar.
  const explicacao = (correta?.explicacao || questao.explicacao || "").trim();
  const onde = grifo?.artigo
    ? `Onde está a resposta: ${grifo.artigo} ★${grifo.textoArtigo ? ` — "${grifo.textoArtigo}"` : ""}${grifo.trecho ? " É essa linha que está grifada em verde." : ""}`
    : questao.artigo
      ? `Onde está a resposta: ${questao.artigo} ★ — o artigo que decide a questão.`
      : grifoComando
        ? grifoComando.ondeOlhar
        : explicacao
          ? `Onde está a resposta: ${explicacao}`
        : separada.termoApontado
          ? `Onde está a resposta: toque no olho — o trecho do ${separada.termoApontado} abre destacado em verde.`
            : "Onde olhar: a alternativa que responde exatamente o que o comando pede.";

  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-card">
      <header className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-sm font-bold text-foreground">
          Questão {numero} — {titulo}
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

      {separada.texto.length > 0 && (!separada.textoLongo || textoAberto) && (
        <div className="mb-3 space-y-3">
          {separada.texto.map((paragrafo, i) =>
            i === separada.paragrafoDestacado ? (
              <p
                key={i}
                className={`whitespace-pre-line rounded-lg p-3 text-sm leading-relaxed ${VERDE}`}
              >
                {paragrafo}
              </p>
            ) : (
              <p key={i} className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                <ComandoGrifado comando={paragrafo} trecho={grifo?.trecho ?? null} />
              </p>
            ),
          )}
        </div>
      )}

      <p className="mb-3 whitespace-pre-line text-sm leading-relaxed text-foreground">
        <span className="font-bold">Comando: </span>
        <ComandoGrifado
          comando={separada.comando}
          trecho={ehLei ? (grifo?.trecho ?? null) : (separada.termoApontado ?? grifoComando?.trecho ?? null)}
        />
      </p>

      <ol className="space-y-2">
        {questao.alternativas.map((a) =>
          a.correta ? (
            <li
              key={a.letra}
              className={`rounded-lg border border-[#14532d] p-3 text-sm leading-relaxed ${VERDE}`}
            >
              <strong>
                {a.letra.toLowerCase()}) {a.texto} ✓
              </strong>
              <span className="mt-1 block text-[13px]">{onde}</span>
            </li>
          ) : (
            <li
              key={a.letra}
              className="rounded-lg border border-border p-3 text-sm leading-relaxed text-foreground"
            >
              {a.letra.toLowerCase()}) {a.texto}
            </li>
          ),
        )}
      </ol>
    </article>
  );
}

function DiretoAoPontoPage() {
  const { acervo } = useAcervo();
  const { edital } = useEdital();
  const busca = Route.useSearch();
  const { banca, definida: bancaDefinida } = useBancaPrevista();

  const materias = todasAsMaterias(edital);
  const materiaDoLink = busca.materia ? resolverMateria(edital, busca.materia) : undefined;
  const [materia, setMateria] = useState(materiaDoLink ?? "");
  const materiaAtiva = materias.includes(materia) ? materia : (materias[0] ?? "");

  // O edital carrega depois da primeira renderização: sincroniza a
  // matéria do link quando a resolução muda (mesmo cuidado de Questões).
  const materiaDoLinkAplicada = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!materiaDoLink || materiaDoLinkAplicada.current === materiaDoLink) return;
    materiaDoLinkAplicada.current = materiaDoLink;
    setMateria(materiaDoLink);
  }, [materiaDoLink]);

  // Mesma fonte da tela Questões: acervo + cadastradas + Cadernos Muse.
  const extraidas = useMemo(() => {
    const mapa = new Map<string, Questao>();
    for (const q of acervo.extraidas) mapa.set(q.id, q);
    for (const q of acervo.questoes) {
      const convertida = daCadastrada(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    // Caderno verificado manda sobre a cópia importada no acervo:
    // a cópia pode vir com os parágrafos colapsados, e aí a questão
    // perde o olho e o destaque do parágrafo (dono, 16/12/2026).
    for (const q of questoesTreinaveis()) {
      const convertida = daCadernoMuse(edital, q);
      mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis2()) {
      const convertida = daCadernoMuse2(edital, q);
      mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis3()) {
      const convertida = daCadernoMuse3(edital, q);
      mapa.set(convertida.id, convertida);
    }
    for (const q of questoesTreinaveis4()) {
      const convertida = daCadernoMuse4(edital, q);
      mapa.set(convertida.id, convertida);
    }
    // Ligar todas (23/12/2026): Caderno Muse 5 e originais dos pares
    // VUNESP também no Direto ao ponto, sem enunciado repetido.
    for (const q of questoesTreinaveis5()) {
      const convertida = daCadernoMuse5(edital, q);
      mapa.set(convertida.id, convertida);
    }
    for (const q of questoesDosPares(edital)) {
      if (!mapa.has(q.id)) mapa.set(q.id, q);
    }
    return semEnunciadoRepetido(Array.from(mapa.values()).map(corrigirAssuntoMisturado));
  }, [acervo.extraidas, acervo.questoes, edital]);

  const daMateria = questoesDiretoAoPonto(edital, extraidas, materiaAtiva);
  // Assunto do edital manda, cargo não filtra (dono, 16/12/2026):
  // grupos por assunto, na ordem da relevância contada (Top 7 primeiro).
  const grupos = agruparPorAssunto(daMateria, materiaAtiva);

  return (
    <AppShell
      titulo="Direto ao ponto"
      descricao={`Questões de ${materiaAtiva || "cada matéria"} em lista: grifo no que decide, resposta verde, onde olhar escrito.`}
    >
      <AbasGrupo abas={ABAS_TREINAR} />
      <BancaAtual banca={banca} definida={bancaDefinida} />
      <FiltroConcurso compacto />

      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <p className="text-xs font-semibold text-muted-foreground">Matéria</p>
        <div className="flex flex-wrap gap-2">
          {materias.map((m) => (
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
        </p>
      </section>

      {daMateria.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          Nenhuma questão com gabarito de {materiaAtiva} no banco.
        </p>
      ) : (
        <div className="space-y-6">
          {grupos.map((grupo) => (
            <section key={grupo.assunto} className="space-y-4">
              <h2 className="flex flex-wrap items-baseline gap-x-2 text-base font-bold text-foreground">
                {grupo.posicao !== null && <span>{grupo.posicao}º ·</span>}
                <span>{grupo.assunto}</span>
                {grupo.estrelas !== null && grupo.estrelas > 0 && (
                  <span aria-label={`${grupo.estrelas} estrelas de relevância`}>
                    {"★".repeat(grupo.estrelas)}
                  </span>
                )}
                <span className="text-xs font-semibold text-muted-foreground">
                  {grupo.questoes.length} questão(ões)
                </span>
              </h2>
              {grupo.questoes.map((q, i) => (
                <CartaoDiretoAoPonto key={q.id} questao={q} numero={q.numero ?? i + 1} />
              ))}
            </section>
          ))}
        </div>
      )}
    </AppShell>
  );
}
