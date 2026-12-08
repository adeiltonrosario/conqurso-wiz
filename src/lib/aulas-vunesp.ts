/**
 * Aulas de instrução do Plano VUNESP — uma aula por assunto, com áudio
 * de explicação (voz do IJireh) + o texto da aula. A aula explica o
 * assunto do dia do plano, ANTES das questões.
 *
 * AMOSTRA (07/12/2026): só o Par 1 — Interpretação de Textos, tese do
 * autor. O dono vai ouvir e aprovar COMO agregar as aulas no app antes
 * de qualquer push — nenhuma outra aula é construída até ele aprovar o
 * modelo. Os áudios da amostra estão em `public/aulas/`, nas DUAS vozes
 * (v2, com os comandos das questões no áudio): palhaço 3min48s e Aria
 * 3min40s. A duração é truncada ao segundo, conferida por ffprobe.
 *
 * DUAS VOZES (07/12/2026, pedido dele: "Teria como manter as duas
 * vozes?"): cada aula tem um áudio por voz, mesmo roteiro. O cartão da
 * aula tem um botão para trocar a voz e guarda a escolha no navegador.
 * Antes de escalar para as 71 aulas, decidir a hospedagem dos áudios
 * (2 arquivos por aula).
 *
 * Formato da aula (igual ao prompt-mentor aprovado em 30/11/2026):
 * 1. Conceito Essencial — curto, direto.
 * 2. Na Rota do Dia a Dia — exemplo da rotina dele (motorista de app).
 * 3. Tabela de Decisão/Resumo Visual — o que olhar para acertar.
 * 4. Alerta de Pegadinha/Erro Comum — a troca da banca.
 * Termina com EXATAMENTE 1 pergunta rápida de verificação.
 *
 * Base: só questões reais da VUNESP, verificadas (pares da Fase 1,
 * relatório piloto da formiguinha, Caderno Muse). Nada inventado.
 */
import type { DiaPlano, DeckPlano } from "./plano-vunesp";

export type LinhaTabelaDecisao = {
  comando: string;
  procure: string;
  certa: string;
  elimine: string;
};

export type BaseBancaAula = {
  /** "Q1 — tese do autor (editorial)". */
  questao: string;
  /** "VUNESP 2025, TJ-SP Contador Judiciário Q01 (Q3777318)". */
  prova: string;
  gabarito: string;
  /** O que a banca trocou na questão. */
  troca: string;
};

export type VozAula = {
  /** "palhaco" = voz 1, a do palhaço (escolhida por ele em 05/12/2026). */
  id: "palhaco" | "aria";
  /** Rótulo do botão de troca de voz no cartão da aula. */
  rotulo: string;
  /** Caminho do áudio desta voz no app (`public/aulas/...`). */
  audio: string;
  /** Duração do áudio desta voz, conferida (ex.: "3min48s"). */
  duracaoAudio: string;
};

export type AulaVunesp = {
  id: string;
  deck: DeckPlano;
  parId: number;
  materia: string;
  assunto: string;
  /** Áudio padrão (voz do palhaço) — mantido para compatibilidade. */
  audio: string;
  /** Duração do áudio padrão, conferida (ex.: "3min48s"). */
  duracaoAudio: string;
  /** Um áudio por voz, mesmo roteiro; a 1ª é a padrão (palhaço). */
  vozes: VozAula[];
  conceito: string;
  diaADia: string;
  tabela: LinhaTabelaDecisao[];
  pegadinha: string;
  /** EXATAMENTE 1 pergunta de verificação, no fim da aula. */
  verificacao: string;
  respostaVerificacao: string;
  /** Questões reais que sustentam a aula. */
  base: BaseBancaAula[];
  fraseGravar: string;
};

export const AULA_PAR1_INTERPRETACAO: AulaVunesp = {
  id: "aula-fase1-par1-interpretacao-tese-do-autor",
  deck: "fase1",
  parId: 1,
  materia: "Língua Portuguesa",
  assunto: "Interpretação de Textos: a tese do autor",
  audio: "/aulas/aula-par1-interpretacao-tese-do-autor.mp3",
  duracaoAudio: "3min48s",
  vozes: [
    {
      id: "palhaco",
      rotulo: "Palhaço",
      audio: "/aulas/aula-par1-interpretacao-tese-do-autor.mp3",
      duracaoAudio: "3min48s",
    },
    {
      id: "aria",
      rotulo: "Aria",
      audio: "/aulas/aula-par1-interpretacao-tese-do-autor-voz-aria.mp3",
      duracaoAudio: "3min40s",
    },
  ],
  conceito:
    "A tese do autor é a posição que o texto defende. Em um editorial, a tese está na conclusão — na última frase ou no último parágrafo. Quando a questão pergunta \"como o autor se posiciona\" ou \"o que o autor argumenta\", a resposta é a tese dele. Não é a ideia que ele citou para refutar. Regra de ouro: leia a conclusão antes de olhar as alternativas.",
  diaADia:
    "Imagine um passageiro que diz: \"Não vou de Uber hoje, vou de ônibus, porque o ônibus é mais barato.\" E depois completa: \"Mas o Uber é mais rápido e mais confortável, então vou de Uber.\" A posição dele é ir de Uber. A ideia do ônibus foi a que ele descartou. Na prova é igual: o autor apresenta a ideia predominante — que as desigualdades vêm da educação ruim — só para derrubá-la. A tese dele é outra: as desigualdades vêm das condições de nascimento. A tese é o que ele defende no fim, não o que ele citou para refutar.",
  tabela: [
    {
      comando: "\"como o autor se posiciona\" / \"o editorial posiciona-se\"",
      procure: "A CONCLUSÃO do texto",
      certa: "Repete a posição do autor",
      elimine: "A que INVERTE a posição (defende o que ele ataca, ataca o que ele defende)",
    },
    {
      comando: "\"o que o autor argumenta\" / \"a tese\"",
      procure: "A frase em que ele afirma contra a ideia predominante",
      certa: "É a tese nova",
      elimine: "A que repete a IDEIA PREDOMINANTE refutada",
    },
    {
      comando: "qualquer uma das duas",
      procure: "Quem faz a ação",
      certa: "Mantém o agente do texto",
      elimine: "A que TROCA O AGENTE (quem escala, quem sofre, quem se beneficia)",
    },
  ],
  pegadinha:
    "Dois casos reais do Par 1. Troca do agente — Q1, gabarito B: a alternativa (d) é desfavorável como a certa, mas diz que são os países-membros da Otan que escalam a violência. O texto diz que é a Rússia: \"A guerra da Rússia está escalando, não acabando.\" Se você só lê \"desfavorável\", você cai. Ideia refutada como tese — Q2, gabarito D: a alternativa (c) repete a ideia predominante — que as desigualdades resultam da educação de baixa qualidade. Mas o texto REFUTA essa ideia. A tese é que as desigualdades decorrem das condições de nascimento.",
  verificacao:
    "Sem olhar: quando o texto diz \"ao contrário da ideia predominante\", a ideia predominante é a tese do autor ou a ideia que ele derruba?",
  respostaVerificacao: "É a ideia que ele derruba. A tese é a nova.",
  base: [
    {
      questao: "Q1 — tese do autor (editorial)",
      prova: "VUNESP 2025, TJ-SP Contador Judiciário Q01 (Q3777318)",
      gabarito: "B",
      troca:
        "A alternativa (d) troca o agente: diz que os países-membros da Otan escalam a violência; o texto diz que é a Rússia.",
    },
    {
      questao: "Q2 — tese do autor (artigo)",
      prova: "VUNESP 2025, Paulínia Analista de Procuradoria Q02 (Q3775127)",
      gabarito: "D",
      troca:
        "A alternativa (c) repete a ideia predominante refutada (educação de baixa qualidade); a tese é as condições de nascimento.",
    },
  ],
  fraseGravar: "Procure a conclusão para a posição do autor; a ideia predominante refutada não é a tese dele.",
};

/** Só a amostra, por enquanto — as demais aulas só depois da aprovação. */
export const AULAS_VUNESP: AulaVunesp[] = [AULA_PAR1_INTERPRETACAO];

export function aulaDoPar(deck: DeckPlano, parId: number): AulaVunesp | undefined {
  return AULAS_VUNESP.find((a) => a.deck === deck && a.parId === parId);
}

/** A aula do dia do plano, quando o dia tem um par com aula. */
export function aulaDoDia(dia: DiaPlano): AulaVunesp | undefined {
  for (const ref of dia.pares ?? []) {
    const aula = aulaDoPar(ref.deck, ref.parId);
    if (aula) return aula;
  }
  return undefined;
}

/**
 * A aula que aparece primeiro na tela Hoje, antes dos blocos: a do dia,
 * quando o dia tem uma; senão, a primeira aula (a amostra). Decisão do
 * dono, 07/12/2026 ("Coloca a aula primeiro"). Enquanto só houver a
 * amostra, ela abre todos os dias de estudo — a aula explica o assunto
 * e as questões vêm depois.
 */
export function aulaPrimeiro(dia: DiaPlano): AulaVunesp | undefined {
  return aulaDoDia(dia) ?? AULAS_VUNESP[0];
}
