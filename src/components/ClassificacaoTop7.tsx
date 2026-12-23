import { Star } from "lucide-react";
import { useAnotacoes } from "@/lib/anotacoes-lei";
import {
  corDaPosicaoTop7,
  estrelasDaPosicaoTop7,
  posicaoTop7DoAlvo,
  type AlvoClassificacaoTop7,
} from "@/lib/classificacao-top7";

/**
 * Selo da classificação pessoal no Top 7, ao lado do artigo/assunto:
 * posição escolhida pelo senhor no menu inferior, com as estrelas da
 * prévia aprovada. Sem classificação, nada aparece.
 */
export function SeloClassificacaoTop7({ alvo }: { alvo: AlvoClassificacaoTop7 }) {
  const anotacoes = useAnotacoes();
  const posicao = posicaoTop7DoAlvo(anotacoes, alvo);
  if (!posicao) return null;
  const n = estrelasDaPosicaoTop7(posicao);
  return (
    <span
      className="ml-1 inline-flex items-center gap-0.5 rounded bg-secondary px-1 py-0.5 text-[10px] font-bold"
      title={`Minha classificação: ${posicao}º no Top 7 — ${n} estrela(s)`}
      aria-label={`Minha classificação: ${posicao}º no Top 7, ${n} estrelas`}
    >
      {Array.from({ length: n }, (_, i) => (
        <Star key={i} className={`size-3 ${corDaPosicaoTop7(posicao)}`} fill="currentColor" aria-hidden />
      ))}
      {posicao}º
    </span>
  );
}
