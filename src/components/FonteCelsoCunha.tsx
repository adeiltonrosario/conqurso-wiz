/**
 * Caixa "Regra da gramática" — Celso Cunha como fonte de explicação
 * das questões de Língua Portuguesa do Treinar.
 *
 * Aparece abaixo da explicação da questão ("Por quê:" / peladinha),
 * SÓ quando o assunto tem regra verificada no aplicativo. Sem regra
 * verificada, não renderiza nada — nunca inventa explicação.
 * O livro não está no aplicativo: a regra é escrita com as nossas
 * palavras, a partir do conteúdo já aprovado (definições de Sintaxe,
 * leitura e insight dos Pares), e a fonte é só citada.
 */
import { FONTE_CELSO_CUNHA, regraGramaticaPorAssunto } from "@/lib/fonte-celso-cunha";

export function FonteCelsoCunha({
  assunto,
  materia,
}: {
  /** Assunto da questão ou título do Par. */
  assunto: string | undefined;
  /** Matéria da questão; quando informada, só Língua Portuguesa ganha a fonte. */
  materia?: string | undefined;
}) {
  if (
    materia !== undefined &&
    materia.trim().toLowerCase() !== "língua portuguesa"
  ) {
    return null;
  }
  const regra = regraGramaticaPorAssunto(assunto);
  if (!regra) return null;
  return (
    <div className="rounded-lg border border-accent/40 bg-accent/10 p-3 text-sm leading-relaxed">
      <p>
        <span className="font-semibold">Regra da gramática — {regra.assunto}: </span>
        {regra.regra}
      </p>
      <p className="mt-1.5 text-xs text-muted-foreground">{FONTE_CELSO_CUNHA}</p>
    </div>
  );
}
