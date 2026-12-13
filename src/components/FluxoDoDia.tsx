import { Check, ChevronDown } from "lucide-react";
import { BotaoDestinoFluxo } from "@/components/BotaoProximaParte";
import { fixacoesTresDias, passosDoFluxo, type PassoFluxo } from "@/lib/fluxo-do-dia";
import type { AulaVunesp } from "@/lib/aulas-vunesp";
import {
  progressoDia,
  type BlocoPlano,
  type CargoPlano,
  type ConcluidosPlano,
  type DiaPlano,
} from "@/lib/plano-vunesp";

/**
 * Fluxo do dia — os botões em fluxograma da tela Hoje, um levando ao
 * outro, 100% direcionados ao assunto do dia (decisão do dono,
 * 09/12/2026). Desde 13/12/2026 cada botão diz especificamente o
 * que ele vai fazer (assunto, número e título do Par), o próprio
 * botão direciona ancorado na seção certa (leitura, insight ou
 * questões do Par) e no fim de cada seção de destino aparece
 * "Terminei esta parte, ir para a próxima →".
 *
 * Acréscimos de 13/12/2026: o passo 3 (Explicações) diz que ele lê
 * a resposta da IA guardada, os artigos das leis e a regra de
 * gramática do assunto, com um botão para cada leitura; e as
 * questões do assunto estudado 3 dias atrás reaparecem no topo do
 * fluxo para resolução de fixação.
 *
 * O estado feito de cada nó vem dos blocos marcados do dia
 * (`concluidos[dia.data]`) — nada de dado, loja ou rota nova. O
 * próximo nó não feito fica em destaque ("Próximo passo"), para o
 * senhor sempre saber por onde continuar. Rótulos e destinos são
 * gerados em `src/lib/fluxo-do-dia.ts` (puro, testado).
 */
export function FluxoDoDia({
  dia,
  cargo,
  blocos,
  concluidos,
  aula,
  onAbrirDetalhamento,
}: {
  dia: DiaPlano;
  cargo: CargoPlano | undefined;
  /** Blocos do dia já filtrados pelo cargo (os que aparecem na tela). */
  blocos: BlocoPlano[];
  concluidos: ConcluidosPlano;
  aula: AulaVunesp | undefined;
  onAbrirDetalhamento?: (() => void) | undefined;
}) {
  if (blocos.length === 0) return null;

  const passos = passosDoFluxo(dia, blocos, aula);
  const fixacoes = fixacoesTresDias(dia.data, concluidos);

  const progresso = progressoDia(dia, concluidos, cargo);
  const diaConcluido = progresso.total > 0 && progresso.feitas === progresso.total;
  const feitosDoDia = concluidos[dia.data] ?? [];
  const passoFeito = (passo: PassoFluxo) =>
    passo.feitoQuandoDiaConcluido
      ? diaConcluido
      : passo.blocoFeito
        ? feitosDoDia.includes(passo.blocoFeito.id)
        : false;
  const proximo = passos.findIndex((passo) => !passoFeito(passo));

  return (
    <div>
      <p className="text-xs font-semibold">Fluxo do dia — siga os passos</p>

      {fixacoes.length > 0 && (
        <div className="mt-2 space-y-2">
          {fixacoes.map((fixacao) => (
            <BotaoDestinoFluxo
              key={fixacao.dataOrigem}
              destino={{ tipo: "recurso", recurso: fixacao.recurso, secao: "questoes" }}
              onAbrirDetalhamento={onAbrirDetalhamento}
              className="block w-full rounded-lg border border-[#713f12]/30 bg-[#fef9c3] p-3 text-left text-[#713f12]"
            >
              <span className="block text-sm font-bold">{fixacao.titulo}</span>
              <span className="mt-0.5 block text-xs">
                Estudei hoje, fixo em 3 dias: resolva de novo, sem consultar, para gravar.
              </span>
            </BotaoDestinoFluxo>
          ))}
        </div>
      )}

      <div className="mt-2 space-y-0">
        {passos.map((passo, i) => {
          const feito = passoFeito(passo);
          const ehProximo = i === proximo;
          const classeNo = `block w-full rounded-lg border p-3 text-left ${
            feito
              ? "border-border opacity-60"
              : ehProximo
                ? "border-accent bg-accent/10"
                : "border-border bg-card"
          }`;
          const conteudo = (
            <span className="flex items-start gap-2">
              <span
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                  feito
                    ? "border-accent bg-accent text-accent-foreground"
                    : ehProximo
                      ? "border-accent text-accent"
                      : "border-border text-muted-foreground"
                }`}
              >
                {feito ? <Check className="size-4" /> : passo.numero}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">
                  {passo.titulo}
                  {ehProximo && (
                    <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground">
                      Próximo passo
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {passo.descricao}
                </span>
              </span>
            </span>
          );
          return (
            <div key={passo.numero}>
              <BotaoDestinoFluxo
                destino={passo.destino}
                onAbrirDetalhamento={onAbrirDetalhamento}
                className={classeNo}
              >
                {conteudo}
              </BotaoDestinoFluxo>
              {passo.subDestinos && (
                <div className="ml-8 mt-1.5 space-y-1.5">
                  {passo.subDestinos.map((sub) => (
                    <BotaoDestinoFluxo
                      key={sub.rotulo}
                      destino={sub.destino}
                      onAbrirDetalhamento={onAbrirDetalhamento}
                      className="block w-full rounded-lg border border-border bg-card px-3 py-2 text-left text-xs font-semibold"
                    >
                      {sub.rotulo} →
                    </BotaoDestinoFluxo>
                  ))}
                </div>
              )}
              {i < passos.length - 1 && (
                <div className="flex justify-center py-0.5" aria-hidden="true">
                  <ChevronDown className="size-4 text-muted-foreground" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
