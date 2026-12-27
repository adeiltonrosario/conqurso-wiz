import type { Questao } from "./ai.functions";

/**
 * Flash cards de artigo com imagem (pedido do senhor, 27/12/2026):
 * frente = imagem do personagem do artigo; verso = artigo, regra e pena.
 * Imagens em public/flashcards/. Para outro artigo, gerar a imagem pelo
 * modelo guardado e acrescentar um item aqui — mesmo esboço.
 */
export type CardArtigo = {
  id: string;
  artigo: string;
  imagem: string;
  alt: string;
  pergunta: string;
  resposta: string;
};

export const CARDS_ARTIGOS: CardArtigo[] = [
  {
    id: "artigo-294-cp",
    artigo: "Art. 294 do Código Penal",
    imagem: "/flashcards/artigo-294-cp.webp",
    alt: "Personagem vilão 294 na oficina de falsificação de selos e papéis públicos",
    pergunta: "Que crime é este e qual é a pena?",
    resposta:
      "Art. 294 do Código Penal — Petrechos de falsificação. Fabricar, adquirir, guardar ou possuir maquinismo, aparelho ou instrumento destinado à falsificação de selos ou papéis públicos. Pena: reclusão, de 1 a 3 anos, e multa.",
  },
  {
    id: "artigo-300-cp",
    artigo: "Art. 300 do Código Penal",
    imagem: "/flashcards/artigo-300-cp.webp",
    alt: "Personagem vilão 300 carimbando reconhecimento falso de firma",
    pergunta: "Que crime é este e qual é a pena?",
    resposta:
      "Art. 300 do Código Penal — Falso reconhecimento de firma ou letra. Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que o não seja. Pena: documento público, reclusão, de 1 a 5 anos, e multa; documento particular, detenção, de 6 meses a 2 anos, e multa.",
  },
];

export function cardArtigoParaQuestao(card: CardArtigo): Questao {
  return {
    id: `artigo:${card.id}`,
    banca: "",
    grupo: "Conhecimento Específico",
    materia: "Direito Penal",
    assunto: card.artigo,
    titulo: `Direito Penal · ${card.artigo}`,
    origem: "Flash card de artigo",
    enunciado: card.pergunta,
    alternativas: [{ letra: "A", texto: card.resposta, correta: true, explicacao: "" }],
    explicacao: "",
  } as Questao;
}

export function imagemDoCardArtigo(id: string): CardArtigo | undefined {
  return CARDS_ARTIGOS.find((c) => `artigo:${c.id}` === id);
}
