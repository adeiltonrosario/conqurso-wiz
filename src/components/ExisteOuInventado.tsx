import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  bancasExamesComRodadas,
  bancaExameDaBancaAtual,
  embaralharItens,
  rodadasParaSecao,
  type QuestaoParaRodada,
  type RodadaExisteOuInventado,
} from "@/lib/existe-ou-inventado";

/**
 * Uma rodada de "Existe ou é inventado?" — um assunto taxativo (lista
 * fechada), no padrão aprovado pelo dono em 29/11/2026:
 * - todos os itens visíveis de uma vez, cada um com EXISTE / INVENTADO;
 * - verde (acertou) ou vermelho (errou) na hora;
 * - depois de tocar: Peladinha + Onde olhar;
 * - no final: caixa "Para ler e gravar" com o artigo escrito, os reais,
 *   os inventados e a frase de gravar;
 * - placar + "Refazer" que embaralha.
 */
export function ExisteOuInventado({ rodada }: { rodada: RodadaExisteOuInventado }) {
  const [seed, setSeed] = useState(0);
  const [escolhas, setEscolhas] = useState<Record<string, boolean>>({});

  // Ordem dos itens: a ordem do dado na primeira vez; embaralhada a cada Refazer.
  const ordem = useMemo(
    () => (seed === 0 ? rodada.itens : embaralharItens(rodada.itens)),
    [rodada, seed],
  );

  const respondidos = Object.keys(escolhas).length;
  const acertos = ordem.filter(
    (item) => escolhas[item.id] !== undefined && escolhas[item.id] === !item.inventado,
  ).length;
  const terminou = respondidos === rodada.itens.length;

  function escolher(itemId: string, existe: boolean) {
    setEscolhas((atuais) =>
      atuais[itemId] === undefined ? { ...atuais, [itemId]: existe } : atuais,
    );
  }

  function refazer() {
    setEscolhas({});
    setSeed((s) => s + 1);
  }

  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-card">
      <header className="mb-1">
        <h3 className="text-base font-bold">Existe ou é inventado? — {rodada.assunto}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {rodada.lei}, {rodada.artigoRef}
          {rodada.par ? ` · ${rodada.par}` : ""} · {rodada.banca} · {rodada.exame} ({rodada.cargo})
        </p>
      </header>

      <p className="mb-3 text-xs font-semibold">
        Acertos: {acertos} de {respondidos} respondidos
        {terminou ? ` — ${acertos} de ${rodada.itens.length} no total` : ""}
      </p>

      <div className="space-y-2">
        {ordem.map((item) => {
          const escolha = escolhas[item.id];
          const respondido = escolha !== undefined;
          const acertou = respondido && escolha === !item.inventado;
          return (
            <div key={item.id} className="rounded-lg border border-border bg-secondary/30 p-3">
              <p className="text-sm font-medium leading-relaxed">{item.texto}</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  disabled={respondido}
                  onClick={() => escolher(item.id, true)}
                  aria-pressed={respondido && escolha === true}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-bold transition-colors ${
                    respondido
                      ? !item.inventado
                        ? "border-green-600 bg-green-600 text-white"
                        : escolha === true
                          ? "border-red-600 bg-red-600 text-white"
                          : "border-border opacity-60"
                      : "border-border bg-background hover:border-primary"
                  }`}
                >
                  EXISTE
                </button>
                <button
                  type="button"
                  disabled={respondido}
                  onClick={() => escolher(item.id, false)}
                  aria-pressed={respondido && escolha === false}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-bold transition-colors ${
                    respondido
                      ? item.inventado
                        ? "border-green-600 bg-green-600 text-white"
                        : escolha === false
                          ? "border-red-600 bg-red-600 text-white"
                          : "border-border opacity-60"
                      : "border-border bg-background hover:border-primary"
                  }`}
                >
                  INVENTADO
                </button>
              </div>
              {respondido && (
                <div className="mt-2 text-xs leading-relaxed">
                  <p
                    className={`font-bold ${acertou ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}`}
                  >
                    {acertou
                      ? "Certa!"
                      : `Errada — ${item.inventado ? "isso é INVENTADO." : "isso EXISTE na lei."}`}
                  </p>
                  <p className="mt-1">
                    <span className="font-semibold">Peladinha:</span> {item.peladinha}
                  </p>
                  <p className="mt-0.5">
                    <span className="font-semibold">Onde olhar:</span> {item.ondeOlhar}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {terminou && (
        <div className="mt-3 rounded-xl border-2 border-primary bg-card p-4">
          <h4 className="text-sm font-bold text-primary">Para ler e gravar</h4>
          <div className="mt-2 space-y-1 text-sm leading-relaxed">
            {rodada.artigoEscrito.map((linha, i) => (
              <p key={i}>{linha}</p>
            ))}
          </div>
          {rodada.fraseGravar && (
            <p className="mt-3 rounded-lg bg-secondary/60 p-2.5 text-sm">
              <span className="font-bold">Frase de gravar:</span> {rodada.fraseGravar}
            </p>
          )}
          <div className="mt-3 space-y-1 text-sm">
            <p className="font-bold">Os reais desta rodada:</p>
            {rodada.itens
              .filter((i) => !i.inventado)
              .map((i) => (
                <p key={i.id}>✓ {i.texto}</p>
              ))}
          </div>
          <div className="mt-3 space-y-1 text-sm">
            <p className="font-bold">Inventados — não confundir:</p>
            {rodada.itens
              .filter((i) => i.inventado)
              .map((i) => (
                <p key={i.id}>✗ {i.texto}</p>
              ))}
          </div>
          {rodada.observacao && (
            <p className="mt-3 text-xs text-muted-foreground">{rodada.observacao}</p>
          )}
        </div>
      )}

      <div className="mt-3">
        <Button type="button" variant="outline" size="sm" onClick={refazer}>
          Refazer (embaralhar)
        </Button>
      </div>
    </article>
  );
}

/**
 * Seção "Existe ou é inventado?" em Treinar > Questões, LOGO ABAIXO das
 * questões do assunto — no mesmo lugar, sem trocar de tela.
 *
 * Genérica: o seletor de banca/exame troca as rodadas (VUNESP · TJ SP ou
 * AOCP · PC-BA). Começa na banca ativa do app; sem banca reconhecida,
 * começa em VUNESP · TJ SP (próxima prova). A seção só aparece quando há
 * rodada para a matéria/assunto em alguma banca.
 */
export function SecaoExisteOuInventado({
  materia,
  assunto,
  questoes,
  bancaAtual,
}: {
  materia: string;
  assunto: string | null;
  questoes: QuestaoParaRodada[];
  bancaAtual: string;
}) {
  const opcoes = useMemo(() => bancasExamesComRodadas(), []);
  const [selecionada, setSelecionada] = useState(() => bancaExameDaBancaAtual(bancaAtual));

  const rodadas = useMemo(
    () =>
      rodadasParaSecao({
        banca: selecionada.banca,
        exame: selecionada.exame,
        materia,
        assunto,
        questoes,
      }),
    [selecionada, materia, assunto, questoes],
  );

  const algumaRodada = useMemo(
    () =>
      opcoes.some(
        (o) =>
          rodadasParaSecao({
            banca: o.banca,
            exame: o.exame,
            materia,
            assunto,
            questoes,
          }).length > 0,
      ),
    [opcoes, materia, assunto, questoes],
  );

  if (!algumaRodada) return null;

  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <div>
        <h2 className="font-display text-base font-bold">Existe ou é inventado?</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Listas fechadas: julgue se cada item existe na lei ou foi inventado pela banca.
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Banca e exame">
        {opcoes.map((o) => {
          const ativa = o.banca === selecionada.banca && o.exame === selecionada.exame;
          return (
            <button
              key={`${o.banca}-${o.exame}`}
              type="button"
              aria-pressed={ativa}
              onClick={() => setSelecionada(o)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                ativa
                  ? "border-primary bg-primary font-semibold text-primary-foreground"
                  : "border-border text-muted-foreground"
              }`}
            >
              {o.banca} · {o.exame}
            </button>
          );
        })}
      </div>

      {rodadas.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
          Nenhuma rodada de {selecionada.banca} · {selecionada.exame} para este assunto ainda.
          Troque de banca acima para ver as rodadas da outra prova.
        </p>
      ) : (
        rodadas.map((r) => <ExisteOuInventado key={r.id} rodada={r} />)
      )}
    </section>
  );
}
