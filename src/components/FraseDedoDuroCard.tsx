import { FraseDedoDuroFaixa } from "@/components/FraseDedoDuroArtigo";
import type { CardArtigo } from "@/lib/flashcards-artigos";
import { chaveFraseDoCard, fraseConferidaDoCard } from "@/lib/frase-dedo-duro-card";

/**
 * Frase do dedo-duro sempre no topo do flashcard com imagem, acima
 * da imagem (desenho aprovado pelo dono em 02/01/2027). É a mesma
 * frase viva do artigo/assunto: tocar edita, salva com selo
 * "(alterado pelo senhor)" e reflete na lei/área básica e
 * vice-versa; restaurar padrão volta o original nos dois. Card sem
 * frase montada mostra o espaço tracejado nomeado no topo. Tocar
 * não vira o card, não chama IA nem gasta crédito.
 */
export function FraseDedoDuroCard({ card }: { card: CardArtigo }) {
  return (
    <FraseDedoDuroFaixa
      conferida={fraseConferidaDoCard(card)}
      chave={chaveFraseDoCard(card)}
      rotulo={card.artigo}
      variante="topo"
    />
  );
}
