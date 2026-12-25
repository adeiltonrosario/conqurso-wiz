/**
 * Prova em pares — decks das Provas Estratégicas (v4 PC-BA/AOCP, VUNESP
 * Fase 1 e Fase 2 — TJ SP).
 *
 * Só ACRESCENTA: a Prova atual de 20 questões e o banco não foram tocados.
 * Cada questão em 3 versões (original + 2 variantes, outra alternativa vira
 * a certa); ao tocar, verde ou vermelho na hora; na resposta: Por quê: por
 * alternativa + Onde olhar + artigo escrito + inciso que decide (★).
 * No final de cada par concluído (todas as versões respondidas): caixa
 * "Para ler e gravar" — o artigo da leitura escrito, as respostas certas
 * do par e a frase de gravar, quando o arquivo traz uma.
 *
 * A banca do estudo ativo decide o deck: VUNESP → Fase 1 + Fase 2
 * (TJ SP, Escrevente e Oficial — a marca [AMBOS]/[ESCREVENTE]/[OFICIAL] de
 * cada par é mostrada no cartão). Correção 25/12/2026 (defeito 5):
 * Cebraspe/FCC mostram lacuna nomeada no mesmo lugar (variante não se
 * inventa) e o deck AOCP/PC-BA saiu da tela dos estudos atuais sem
 * apagar dado nem resposta antiga. Rótulo padrão nunca chama outra
 * banca de PC-BA.
 */
import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Shuffle } from "lucide-react";
import { AudioExplicacao } from "@/components/AudioExplicacao";
import { AlertaErroAcima, AnotarAlertaErro } from "@/components/AlertaErro";
import { chaveAlertaPar } from "@/lib/alertas-erro";
import { BotaoProximaParte } from "@/components/BotaoProximaParte";
import { FonteCelsoCunha } from "@/components/FonteCelsoCunha";
import { Marcado } from "@/components/Marcado";
import { Button } from "@/components/ui/button";
import { grupoDaMateria, useEdital } from "@/lib/edital";
import {
  blocosLeituraSemFrase,
  contagemPares,
  decksDaBanca,
  embaralharComSemente,
  fraseDeGravarDoPar,
  incisosQueDecidem,
  parConcluido,
  respostasCertasDoPar,
  textoSemParesDaBanca,
  versaoParaQuestao,
  type DeckPares,
  type IncisoQueDecide,
  type ParEstrategico,
  type ParQuestao,
  type ParVersao,
} from "@/lib/pares-estrategicos";
import { linhaParesDoDiaRefs, textoParesTreinar } from "@/lib/direcao-plano";
import { nomeBancaCanonico } from "@/lib/estudo-ativo";
import { type ParRef } from "@/lib/plano-vunesp";
import { registrarResposta } from "@/lib/revisao";

function idVersao(deck: DeckPares, par: ParEstrategico, versao: ParVersao) {
  return `${deck.prefixo}:${par.id}:${versao.id}`;
}

function chavePar(deck: DeckPares, par: ParEstrategico) {
  return `${deck.id}:${par.id}`;
}

/** Uma versão de uma questão: enunciado, 5 alternativas, resposta direta. */
function CartaoVersao({
  par,
  questao,
  versao,
  escolha,
  decide,
  chaveAlerta,
  onResponder,
}: {
  par: ParEstrategico;
  questao: ParQuestao;
  versao: ParVersao;
  escolha: string | undefined;
  decide: IncisoQueDecide[];
  /** Chave do alerta do erro: mesma para a original e as variantes do par. */
  chaveAlerta: string;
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
      <AlertaErroAcima chave={chaveAlerta} />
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
          <FonteCelsoCunha assunto={par.titulo} materia={par.materia} />
          <AudioExplicacao audio={versao.audio} />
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
                .filter((d) => d.incisos.length > 0)
                .map((d) => `${d.lei}, ${d.artigo} — ${d.incisos.join(", ")}`)
                .join(" · ")}
              {decide.some((d) => d.treinadosVariante.length > 0) && (
                <span className="block text-muted-foreground">
                  Treinado na variante — não caiu na original, sem estrela:{" "}
                  {decide
                    .filter((d) => d.treinadosVariante.length > 0)
                    .map((d) => `${d.lei}, ${d.artigo} — ${d.treinadosVariante.join(", ")}`)
                    .join(" · ")}
                </span>
              )}
            </p>
          )}
          {decide.length === 0 && (
            <p className="text-xs text-muted-foreground">
              Sem inciso cobrado registrado para este artigo — o artigo acima é
              o que decide.
            </p>
          )}
          {versao.atencao && (
            <p className="rounded-lg bg-mark-yellow-soft/70 p-2 text-sm">
              <Marcado texto={versao.atencao} />
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Resposta registrada na Revisão
            {correta ? ` · alternativa ${correta.letra}.` : "."}
          </p>
          <AnotarAlertaErro chave={chaveAlerta} errou={!certa} />
        </div>
      )}
    </article>
  );
}

/**
 * Caixa "Para ler e gravar" — no final do par, SÓ quando todas as versões
 * foram respondidas. Mesmo padrão das rodadas "Existe ou é inventado?":
 * o artigo da leitura escrito, as respostas certas do par (a correta da
 * versão original de cada questão, com o seu sentido) e a frase de gravar,
 * quando o arquivo traz uma — hoje nenhum dos 3 decks traz, então a frase
 * não aparece; nunca se inventa uma.
 */
function CaixaParaLerEGravar({
  par,
  acertos,
  total,
}: {
  par: ParEstrategico;
  acertos: number;
  total: number;
}) {
  const frase = useMemo(() => fraseDeGravarDoPar(par), [par]);
  const certas = useMemo(() => respostasCertasDoPar(par), [par]);
  const blocos = useMemo(() => blocosLeituraSemFrase(par), [par]);

  return (
    <div className="rounded-xl border-2 border-primary bg-card p-4">
      <h4 className="text-sm font-bold text-primary">Para ler e gravar</h4>
      <p className="mt-1 text-xs text-muted-foreground">
        Você acertou {acertos} de {total} versões neste par.
      </p>
      <div className="mt-3 space-y-3">
        {blocos.map((bloco, i) => (
          <div key={i}>
            <p className="text-sm font-semibold">
              {[bloco.lei, bloco.artigo].filter(Boolean).join(", ")}
              {bloco.titulo ? ` — ${bloco.titulo}` : ""}
            </p>
            <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">
              <Marcado texto={bloco.texto} />
            </p>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1 text-sm">
        <p className="font-bold">As respostas certas deste par:</p>
        {certas.map((certa) => (
          <p key={certa.questaoId}>
            {certa.questaoId} —{" "}
            <span className="font-bold">{certa.letra})</span>{" "}
            <Marcado texto={certa.texto} />
            {certa.glosa && (
              <span className="mt-0.5 block text-xs text-muted-foreground">
                <Marcado texto={certa.glosa} />
              </span>
            )}
          </p>
        ))}
      </div>
      {frase && (
        <p className="mt-3 rounded-lg bg-secondary/60 p-2.5 text-sm">
          <span className="font-bold">Frase de gravar:</span>{" "}
          <Marcado texto={frase} />
        </p>
      )}
    </div>
  );
}

/** Um par: leitura + INSIGHT + as 2 questões em 3 versões. */
function CartaoPar({
  deck,
  par,
  aberto,
  semente,
  respostas,
  onToggle,
  onResponder,
  onRepetir,
}: {
  deck: DeckPares;
  par: ParEstrategico;
  aberto: boolean;
  semente: number;
  respostas: Record<string, string>;
  onToggle: () => void;
  onResponder: (questao: ParQuestao, versao: ParVersao, letra: string) => void;
  onRepetir: () => void;
}) {
  const decide = useMemo(() => incisosQueDecidem(par, deck.banca), [par, deck.banca]);
  const versoesDoPar = par.questoes.flatMap((q) => q.versoes);
  const respondidas = versoesDoPar.filter((v) => respostas[idVersao(deck, par, v)]);
  const acertos = versoesDoPar.filter(
    (v) => respostas[idVersao(deck, par, v)]?.toUpperCase() === v.gabarito,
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
            {par.marca && (
              <span className="ml-2 rounded bg-mark-yellow-soft px-1.5 py-0.5 text-[11px] font-semibold">
                [{par.marca}]
              </span>
            )}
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
          <details
            id={`par-leitura-${deck.id}-${par.id}`}
            className="scroll-mt-4 rounded-lg border border-border p-3"
          >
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

          <BotaoProximaParte
            rotulo={`Terminei esta parte, ir para: Inside das questões do Par ${par.id} →`}
            destino={{ tipo: "rolar", id: `par-insight-${deck.id}-${par.id}` }}
          />

          <p
            id={`par-insight-${deck.id}-${par.id}`}
            className="scroll-mt-4 rounded-lg bg-mark-yellow-soft/60 p-3 text-sm leading-relaxed"
          >
            <span className="font-semibold">INSIGHT — como descobrir: </span>
            <Marcado texto={par.insight} />
          </p>

          <BotaoProximaParte
            rotulo={`Terminei esta parte, ir para: Resolver as questões do Par ${par.id} →`}
            destino={{ tipo: "rolar", id: `par-questoes-${deck.id}-${par.id}` }}
          />

          <div id={`par-questoes-${deck.id}-${par.id}`} className="scroll-mt-4 space-y-4">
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
                    escolha={respostas[idVersao(deck, par, versao)]}
                    decide={decide}
                    chaveAlerta={chaveAlertaPar(deck.prefixo, par.id, questao.id)}
                    onResponder={(letra) => onResponder(questao, versao, letra)}
                  />
                ))}
              </section>
            );
          })}

          </div>

          {parConcluido(par, respostas, deck.prefixo) && (
            <CaixaParaLerEGravar
              par={par}
              acertos={acertos}
              total={versoesDoPar.length}
            />
          )}

          <Button variant="outline" onClick={onRepetir}>
            <Shuffle className="mr-2 size-4" /> Repetir embaralhando
          </Button>

          <BotaoProximaParte
            rotulo="Terminei esta parte, ir para: Questões soltas →"
            destino={{
              tipo: "recurso",
              recurso: { tipo: "caderno", materia: par.materia, rota: "/questoes" },
              secao: "soltas",
            }}
          />
        </div>
      )}
    </article>
  );
}

/** Um deck (v4, Fase 1 ou Fase 2) dentro da seção. */
function SecaoDeck({
  deck,
  aberto,
  sementes,
  respostas,
  onToggle,
  onResponder,
  onRepetir,
}: {
  deck: DeckPares;
  aberto: string | null;
  sementes: Record<string, number>;
  respostas: Record<string, string>;
  onToggle: (chave: string) => void;
  onResponder: (
    deck: DeckPares,
    par: ParEstrategico,
    questao: ParQuestao,
    versao: ParVersao,
    letra: string,
  ) => void;
  onRepetir: (deck: DeckPares, par: ParEstrategico) => void;
}) {
  const contagem = useMemo(() => contagemPares(deck.pares), [deck]);
  return (
    <div className="space-y-3">
      <h3 className="font-display text-sm font-bold">{deck.titulo}</h3>
      <p className="text-xs text-muted-foreground">
        {deck.subtitulo}: {contagem.questoesReais} questões reais em{" "}
        {contagem.versoesReais} versões (original + 2 variantes — outra
        alternativa vira a certa)
        {contagem.versoesTreino > 0 && (
          <> + {contagem.versoesTreino} variações de treino</>
        )}
        . Toque numa alternativa: fica verde ou vermelha na hora, com o
        Por quê: de cada alternativa, o artigo escrito e o inciso que decide
        (★).
      </p>
      {deck.pares.map((par) => {
        const chave = chavePar(deck, par);
        return (
          <CartaoPar
            key={chave}
            deck={deck}
            par={par}
            aberto={aberto === chave}
            semente={sementes[chave] ?? 0}
            respostas={respostas}
            onToggle={() => onToggle(chave)}
            onResponder={(questao, versao, letra) =>
              onResponder(deck, par, questao, versao, letra)
            }
            onRepetir={() => onRepetir(deck, par)}
          />
        );
      })}
    </div>
  );
}

/**
 * Seção dos pares, para Treinar > Questões e para o cartão "Prova em
 * pares" de Treinar > Prova — mesmo lugar nas 3 bancas. Só a VUNESP
 * tem deck (71 pares do TJ SP); Cebraspe/FCC, lacuna nomeada.
 */
export function SecaoParesEstrategicos({
  bancaAtual,
  parInicial,
  paresDoDia,
}: {
  bancaAtual: string;
  /** Par do link (?par=fase1:13), vindo do botão "Abrir" do plano. */
  parInicial?: string | undefined;
  /** Os Pares do dia do plano, quando a tela é Treinar — para dizer qual Par estudar hoje. */
  paresDoDia?: ParRef[] | undefined;
}) {
  const { edital } = useEdital();
  const decks = useMemo(() => decksDaBanca(bancaAtual), [bancaAtual]);
  /** O par do link, quando ele existe nos decks da banca ativa. */
  const parDoLink = (id: string | undefined): string | null => {
    if (!id) return null;
    for (const deck of decks) {
      if (deck.pares.some((p) => `${deck.id}:${p.id}` === id)) return id;
    }
    return null;
  };
  const [aberto, setAberto] = useState<string | null>(() =>
    parDoLink(parInicial) ?? (decks[0] ? `${decks[0].id}:1` : null),
  );
  const [sementes, setSementes] = useState<Record<string, number>>({});
  const [respostas, setRespostas] = useState<Record<string, string>>({});

  useEffect(() => {
    setAberto(parDoLink(parInicial) ?? (decks[0] ? `${decks[0].id}:1` : null));
  }, [decks, parInicial]);

  const gabaritos = useMemo(() => {
    const mapa = new Map<string, string>();
    for (const deck of decks) {
      for (const par of deck.pares) {
        for (const questao of par.questoes) {
          for (const versao of questao.versoes) {
            mapa.set(idVersao(deck, par, versao), versao.gabarito);
          }
        }
      }
    }
    return mapa;
  }, [decks]);

  const respondidas = Object.keys(respostas).length;
  const acertos = Object.entries(respostas).filter(
    ([id, letra]) => letra.toUpperCase() === gabaritos.get(id),
  ).length;

  const banca = nomeBancaCanonico(bancaAtual) || bancaAtual.trim();
  const ehVunesp = banca === "VUNESP";

  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="font-display text-base font-bold">
        Prova em pares{ehVunesp ? " — TJ SP (VUNESP)" : ""}
      </h2>
      {ehVunesp && (
        <div className="rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm leading-relaxed">
          <p>{textoParesTreinar()}</p>
          {paresDoDia !== undefined && (
            <p className="mt-1 font-semibold">{linhaParesDoDiaRefs(paresDoDia)}</p>
          )}
        </div>
      )}
      {decks.length > 0 ? (
        <>
          {ehVunesp && (
            <p className="text-xs text-muted-foreground">
              Os pares [AMBOS] valem para os dois cargos; os [ESCREVENTE] só
              para Escrevente. Se você for de Oficial, estude só os [AMBOS].{" "}
              {respondidas > 0 && (
                <span className="font-semibold text-foreground">
                  {acertos} acertos em {respondidas} versões respondidas.
                </span>
              )}
            </p>
          )}
          <div className="space-y-6">
            {decks.map((deck) => (
              <SecaoDeck
                key={deck.id}
                deck={deck}
                aberto={aberto}
                sementes={sementes}
                respostas={respostas}
                onToggle={(chave) =>
                  setAberto((a) => (a === chave ? null : chave))
                }
                onResponder={(deckAlvo, par, questao, versao, letra) => {
                  const id = idVersao(deckAlvo, par, versao);
                  if (respostas[id]) return;
                  setRespostas((r) => ({ ...r, [id]: letra }));
                  registrarResposta(
                    versaoParaQuestao(
                      deckAlvo,
                      par,
                      questao,
                      versao,
                      grupoDaMateria(edital, par.materia),
                    ),
                    letra.toUpperCase() === versao.gabarito,
                  );
                }}
                onRepetir={(deckAlvo, par) => {
                  const chave = chavePar(deckAlvo, par);
                  setSementes((s) => ({ ...s, [chave]: (s[chave] ?? 0) + 1 }));
                  setRespostas((r) => {
                    const copia = { ...r };
                    for (const chaveResposta of Object.keys(copia)) {
                      if (
                        chaveResposta.startsWith(
                          `${deckAlvo.prefixo}:${par.id}:`,
                        )
                      ) {
                        delete copia[chaveResposta];
                      }
                    }
                    return copia;
                  });
                }}
              />
            ))}
          </div>
        </>
      ) : (
        <p className="text-sm text-muted-foreground">{textoSemParesDaBanca(banca)}</p>
      )}
    </section>
  );
}
