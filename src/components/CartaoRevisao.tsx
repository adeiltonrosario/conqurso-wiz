import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Marcado } from "@/components/Marcado";
import { AlertaErroAcima, AnotarAlertaErro } from "@/components/AlertaErro";
import { chaveAlertaQuestao } from "@/lib/alertas-erro";
import { Button } from "@/components/ui/button";
import type { Questao } from "@/lib/ai.functions";

/** Cartão da revisão espaçada — mesmo padrão no TJ SP e nos estudos novos. */
export function CartaoRevisao({
  questao,
  onResponder,
}: {
  questao: Questao;
  onResponder: (acertou: boolean, comSeguranca: boolean) => void;
}) {
  const [escolha, setEscolha] = useState<string | null>(null);
  const correta = questao.alternativas.find((a) => a.correta);
  const respondida = escolha !== null;
  const acertou = escolha === correta?.letra;
  const chaveAlerta = chaveAlertaQuestao(questao.id, questao.enunciado);

  return (
    <article className="rounded-xl border border-border bg-card p-4 shadow-card">
      <header className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted-foreground">
        <span className="rounded bg-secondary px-2 py-0.5 text-primary">Revisão agendada</span>
        <span>{questao.materia || "Geral"}</span>
      </header>

      <AlertaErroAcima chave={chaveAlerta} />
      <p className="text-[15px] leading-relaxed">
        <Marcado texto={questao.enunciado} />
      </p>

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
                onClick={() => setEscolha(a.letra)}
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

      {respondida && (
        <div className="mt-3 space-y-3 rounded-lg bg-secondary p-3 text-sm">
          <p className="font-semibold text-primary">
            Gabarito: {correta?.letra}
            {!acertou && (
              <span className="ml-2 font-normal text-mark-red">sua marcação: {escolha}</span>
            )}
          </p>
          <p className="leading-relaxed">
            <Marcado texto={questao.explicacao} />
          </p>
          <AnotarAlertaErro chave={chaveAlerta} errou={!acertou} />
          <div className="grid gap-2 sm:grid-cols-3">
            <Button size="sm" variant="outline" onClick={() => onResponder(false, false)}>
              Errei — rever hoje
            </Button>
            <Button size="sm" variant="outline" onClick={() => onResponder(acertou, false)}>
              Acertei com dúvida
            </Button>
            <Button size="sm" onClick={() => onResponder(acertou, true)}>
              Acertei fácil
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Sua resposta define quando esta questão volta: erro reaparece em minutos, acerto seguro
            pode ir para 30 ou 60 dias.
          </p>
        </div>
      )}
    </article>
  );
}

