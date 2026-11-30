/**
 * Prova em pares — deck da Prova Estratégica v4 (PC-BA Investigador, AOCP).
 *
 * Só ACRESCENTA: a Prova atual de 20 questões e o banco não foram tocados.
 * Cada questão em 3 versões (original + 2 variantes, outra alternativa vira
 * a certa); ao tocar, verde ou vermelho na hora; na resposta: Por quê: por
 * alternativa + Onde olhar + artigo escrito + inciso que decide (★).
 *
 * PC-BA apenas: com outra banca ativa, mostra só o aviso para trocar o
 * concurso — os pares são da AOCP.
 */
import { useMemo, useState } from "react";
import { ChevronDown, Shuffle } from "lucide-react";
import { Marcado } from "@/components/Marcado";
import { Button } from "@/components/ui/button";
import { grupoDaMateria, useEdital } from "@/lib/edital";
import {
  PARES_V4,
  contagemPares,
  embaralharComSemente,
  incisosQueDecidem,
  versaoParaQuestao,
  type IncisoQueDecide,
  type ParEstrategico,
  type ParQuestao,
  type ParVersao,
} from "@/lib/pares-estrategicos";
import { registrarResposta } from "@/lib/revisao";

const TOTAL = contagemPares();

function idVersao(par: ParEstrategico, versao: ParVersao) {
  return `par-v4:${par.id}:${versao.id}`;
}

/** Uma versão de uma questão: enunciado, 5 alternativas, resposta direta. */
function CartaoVersao({
  par,
  questao,
  versao,
  escolha,
  decide,
  onResponder,
}: {
  par: ParEstrategico;
  questao: ParQuestao;
  versao: ParVersao;
  escolha: string | undefined;
  decide: IncisoQueDecide[];
  onResponder: (letra: string) => void;
}) {
  const respondida = escolha !== undefined;
  const certa = respondida && escolha!.toUpperCase() === versao.gabarito;
  const correta = versao.alternativas.find((a) => a.correta);
  // Onde olhar: os artigos com inciso cobrado; sem eles, todos da leitura.
  const artigos =
    decide.length > 0
      ? decide.map((d) => ({
          rotulo: `${d.lei}, ${d.artigo}`,
          texto:
            par.leitura.find((b) => b.lei === d.lei && b.artigo === d.artigo)
              ?.texto ?? "",
        }))
      : par.leitura.map((b) => ({
          rotulo: [b.lei, b.artigo].filter(Boolean).join(", "),
          texto: b.texto,
        }));

  return (
    <article className="rounded-lg border border-border bg-background p-3">
      <p className="mb-2 text-xs font-semibold text-muted-foreground">
        {versao.rotulo}
        {respondida && (
          <span className={certa ? "ml-2 text-mark-blue" : "ml-2 text-mark-red"}>
            {certa ? "Acertou" : `Errou — gabarito ${versao.gabarito}`}
          </span>
        )}
      </p>
      <p className="whitespace-pre-line text-[15px] leading-relaxed">
        <Marcado texto={versao.enunciado} />
      </p>
      <ul className="mt-3 space-y-2">
        {versao.alternativas.map((a) => {
          const marcada = escolha?.toLowerCase() === a.letra;
          return (
            <li key={a.letra}>
              <button
                type="button"
                disabled={respondida}
                onClick={() => onResponder(a.letra)}
                className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${
                  respondida
                    ? a.correta
                      ? "border-mark-blue bg-mark-blue-soft/40"
                      : marcada
                        ? "border-mark-red/60"
                        : "border-border"
                    : "border-border"
                }`}
              >
                <span className="font-bold">{a.letra})</span>{" "}
                <Marcado texto={a.texto} />
                {respondida && a.correta && a.glosa && (
                  <span className="mt-1 block text-xs text-mark-blue">
                    <Marcado texto={a.glosa} />
                  </span>
                )}
                {respondida && versao.porquePorAlternativa[a.letra] && (
                  <span
                    className={`mt-2 block text-xs leading-relaxed ${
                      a.correta ? "text-mark-blue" : "text-mark-red"
                    }`}
                  >
                    <Marcado texto={versao.porquePorAlternativa[a.letra]!} />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      {respondida && (
        <div className="mt-3 space-y-3 rounded-lg bg-secondary p-3 text-sm leading-relaxed">
          {versao.porque.trim() && (
            <p>
              <span className="font-semibold">Por quê: </span>
              <Marcado texto={versao.porque} />
            </p>
          )}
          <div>
            <p className="font-semibold">Onde olhar:</p>
            {artigos.map((artigo) => (
              <div key={artigo.rotulo} className="mt-2">
                <p className="font-semibold">{artigo.rotulo}</p>
                {artigo.texto.trim() && (
                  <p className="whitespace-pre-line text-sm">
                    <Marcado texto={artigo.texto} />
                  </p>
                )}
              </div>
            ))}
          </div>
          {decide.length > 0 && (
            <p className="rounded-lg bg-mark-yellow-soft/70 p-2 text-sm">
              <span className="font-semibold">★ Inciso que decide: </span>
              {decide
                .map((d) => `${d.lei}, ${d.artigo} — ${d.incisos.join(", ")}`)
                .join(" · ")}
            </p>
          )}
          {decide.length === 0 && (
            <p className="text-xs text-muted-foreground">
              Sem inciso cobrado registrado para este artigo — o artigo acima é
              o que decide.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Resposta registrada na Revisão
            {correta ? ` · alternativa ${correta.letra}.` : "."}
          </p>
        </div>
      )}
    </article>
  );
}

/** Um par: leitura + INSIGHT + as 2 questões em 3 versões. */
function CartaoPar({
  par,
  aberto,
  semente,
  respostas,
  onToggle,
  onResponder,
  onRepetir,
}: {
  par: ParEstrategico;
  aberto: boolean;
  semente: number;
  respostas: Record<string, string>;
  onToggle: () => void;
  onResponder: (questao: ParQuestao, versao: ParVersao, letra: string) => void;
  onRepetir: () => void;
}) {
  const decide = useMemo(() => incisosQueDecidem(par), [par]);
  const versoesDoPar = par.questoes.flatMap((q) => q.versoes);
  const respondidas = versoesDoPar.filter((v) => respostas[idVersao(par, v)]);
  const acertos = versoesDoPar.filter(
    (v) => respostas[idVersao(par, v)]?.toUpperCase() === v.gabarito,
  ).length;

  return (
    <article className="rounded-xl border border-border bg-card shadow-card">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-2 p-4 text-left"
      >
        <span>
          <span className="font-display text-base font-bold">
            Par {par.id} — {par.titulo}
          </span>
          <span className="mt-0.5 block text-xs text-muted-foreground">
            {par.bloco} · {par.materia} · {par.questoes.length} questões ·{" "}
            {versoesDoPar.length} versões
            {respondidas.length > 0 && (
              <> · {acertos}/{respondidas.length} certas</>
            )}
          </span>
        </span>
        <ChevronDown
          className={`mt-1 size-4 shrink-0 transition-transform ${aberto ? "rotate-180" : ""}`}
        />
      </button>
      {aberto && (
        <div className="space-y-4 border-t border-border p-4">
          <details className="rounded-lg border border-border p-3">
            <summary className="cursor-pointer text-sm font-semibold">
              Ler — os artigos deste par
            </summary>
            <div className="mt-3 space-y-4">
              {par.leitura.map((bloco, i) => (
                <div key={i}>
                  <p className="text-sm font-semibold">
                    {[bloco.lei, bloco.artigo].filter(Boolean).join(", ")}
                    {bloco.titulo ? ` — ${bloco.titulo}` : ""}
                  </p>
                  <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">
                    <Marcado texto={bloco.texto} />
                  </p>
                  {bloco.chaves && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      <span className="font-semibold">Informações-chave: </span>
                      <Marcado texto={bloco.chaves} />
                    </p>
                  )}
                </div>
              ))}
            </div>
          </details>

          <p className="rounded-lg bg-mark-yellow-soft/60 p-3 text-sm leading-relaxed">
            <span className="font-semibold">INSIGHT — como descobrir: </span>
            <Marcado texto={par.insight} />
          </p>

          {par.questoes.map((questao) => {
            const versoes = embaralharComSemente(questao.versoes, semente);
            return (
              <section key={questao.id} className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  Forma {questao.forma} — {questao.id}
                  {questao.treino && (
                    <span className="ml-1.5 rounded bg-mark-yellow-soft px-1.5 py-0.5 text-[10px] font-semibold text-foreground">
                      Variação de treino
                    </span>
                  )}{" "}
                  · <Marcado texto={questao.fonte} />
                </p>
                {versoes.map((versao) => (
                  <CartaoVersao
                    key={`${versao.id}:${semente}`}
                    par={par}
                    questao={questao}
                    versao={versao}
                    escolha={respostas[idVersao(par, versao)]}
                    decide={decide}
                    onResponder={(letra) => onResponder(questao, versao, letra)}
                  />
                ))}
              </section>
            );
          })}

          <Button variant="outline" onClick={onRepetir}>
            <Shuffle className="mr-2 size-4" /> Repetir embaralhando
          </Button>
        </div>
      )}
    </article>
  );
}

/**
 * Seção dos pares, para Treinar > Questões e para o modo "Prova em pares"
 * de Treinar > Prova. PC-BA (AOCP) apenas.
 */
export function SecaoParesEstrategicos({ bancaAtual }: { bancaAtual: string }) {
  const { edital } = useEdital();
  const [aberto, setAberto] = useState<number | null>(1);
  const [sementes, setSementes] = useState<Record<number, number>>({});
  const [respostas, setRespostas] = useState<Record<string, string>>({});

  const gabaritos = useMemo(() => {
    const mapa = new Map<string, string>();
    for (const par of PARES_V4) {
      for (const questao of par.questoes) {
        for (const versao of questao.versoes) {
          mapa.set(idVersao(par, versao), versao.gabarito);
        }
      }
    }
    return mapa;
  }, []);

  const respondidas = Object.keys(respostas).length;
  const acertos = Object.entries(respostas).filter(
    ([id, letra]) => letra.toUpperCase() === gabaritos.get(id),
  ).length;

  const ehAOCP = bancaAtual.trim().toUpperCase() === "AOCP";

  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="font-display text-base font-bold">
        Prova em pares — PC-BA (AOCP)
      </h2>
      {ehAOCP ? (
        <>
          <p className="text-xs text-muted-foreground">
            Os 38 pares da Prova Estratégica v4: {TOTAL.questoesReais} questões
            reais em {TOTAL.versoes} versões (original + 2 variantes — outra
            alternativa vira a certa) + {TOTAL.treino} variações de treino.
            Toque numa alternativa: fica verde ou vermelha na hora, com o
            Por quê: de cada alternativa, o artigo escrito e o inciso que
            decide (★).{" "}
            {respondidas > 0 && (
              <span className="font-semibold text-foreground">
                {acertos} acertos em {respondidas} versões respondidas.
              </span>
            )}
          </p>
          <div className="space-y-3">
            {PARES_V4.map((par) => (
              <CartaoPar
                key={par.id}
                par={par}
                aberto={aberto === par.id}
                semente={sementes[par.id] ?? 0}
                respostas={respostas}
                onToggle={() => setAberto((a) => (a === par.id ? null : par.id))}
                onResponder={(questao, versao, letra) => {
                  const id = idVersao(par, versao);
                  if (respostas[id]) return;
                  setRespostas((r) => ({ ...r, [id]: letra }));
                  registrarResposta(
                    versaoParaQuestao(
                      par,
                      questao,
                      versao,
                      grupoDaMateria(edital, par.materia),
                    ),
                    letra.toUpperCase() === versao.gabarito,
                  );
                }}
                onRepetir={() => {
                  setSementes((s) => ({ ...s, [par.id]: (s[par.id] ?? 0) + 1 }));
                  setRespostas((r) => {
                    const copia = { ...r };
                    for (const chave of Object.keys(copia)) {
                      if (chave.startsWith(`par-v4:${par.id}:`)) delete copia[chave];
                    }
                    return copia;
                  });
                }}
              />
            ))}
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Os pares são da prova PC-BA (banca AOCP). Troque o concurso no topo
          para AOCP · PC-BA para treinar os 38 pares — o banco atual continua
          como está.
        </p>
      )}
    </section>
  );
}
