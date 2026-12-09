/**
 * Direção do estudo — a frase que diz ao senhor o que fazer em cada
 * página, a partir do plano (decisão do dono, 09/12/2026: "em cada
 * página, uma informação de direcionamento, a partir do plano do
 * estudo" — e os Pares direcionados DENTRO do Fluxo do dia, não só um
 * texto solto).
 *
 * Tudo puro e testado: o dia, a fase, a matéria e os Pares vêm do
 * plano do dia que já existe (`plano-vunesp.ts`). Quando o dado não
 * existe no código, o texto diz isso em vez de inventar.
 */
import {
  PLANO_DATA_PROVA,
  PLANO_INICIO,
  faseDoDia,
  numeroDoDia,
  planoDia,
  somarDiasIso,
  tituloDoPar,
  type DiaPlano,
  type ParRef,
} from "./plano-vunesp";
import { formatarData } from "./trilha";

/** "Você está no dia N do plano — ..." (Hoje). */
export function direcaoHoje(dia: DiaPlano | undefined, dataIso: string): string {
  if (!dia) {
    return `O plano vai de ${formatarData(PLANO_INICIO)} a ${formatarData(PLANO_DATA_PROVA)} — este dia está fora desse período. Toque num dia do plano no calendário para ver o que estudar.`;
  }
  const numero = numeroDoDia(dia.data);
  const fase = faseDoDia(dia.data);
  const cabecalho = `Você está no dia ${numero ?? "?"} do plano — ${fase ? `${fase.titulo} — ` : ""}${dia.titulo}`;
  if (dia.tipo === "descanso") {
    const amanha = planoDia(somarDiasIso(dia.data, 1));
    return `${cabecalho}. Hoje é dia de descanso — o plano para por aqui e recomeça amanhã${amanha ? `: ${amanha.titulo}.` : "."}`;
  }
  if (dia.blocos.length === 4) {
    return `${cabecalho}. Hoje, faça os 4 blocos: Aprender, Praticar, Fixar e Gravar. Comece pelo botão "Continuar de onde parou".`;
  }
  return `${cabecalho}. Hoje, siga os blocos do dia e comece pelo botão "Continuar de onde parou".`;
}

/** "Aqui você lê a lei do assunto de hoje..." (Leis). */
export function direcaoLeis(dia: DiaPlano | undefined): string {
  const assunto = dia?.materia ? ` (${dia.materia})` : "";
  return `Aqui você lê a lei do assunto de hoje${assunto}, só o artigo cobrado. Leia, marque o que é mais cobrado e volte para o treino.`;
}

/** "Aqui você pratica com questões do assunto de hoje..." (Treinar). */
export function direcaoTreinar(dia: DiaPlano | undefined): string {
  const assunto = dia?.materia ? ` (${dia.materia})` : "";
  return `Aqui você pratica com questões do assunto de hoje${assunto}. Responda, veja o verde ou o vermelho na hora e leia a peladinha antes da próxima.`;
}

/** "Aqui você revisa o que errou..." (Revisar). */
export function direcaoRevisar(): string {
  return "Aqui você revisa o que errou e o que marcou para gravar. Revise antes de começar o estudo de amanhã.";
}

/**
 * O texto aprovado que fica logo acima da lista de Pares em Treinar —
 * o mesmo para todos os dias, porque é o jeito de usar os Pares.
 */
export function textoParesTreinar(): string {
  return `Prova em Pares — use agora, depois da aula e da leitura. Cada Par tem 2 questões parecidas para mostrar o truque da banca. Responda as duas, leia o "Para ler e gravar" e só depois vá para as questões soltas.`;
}

/**
 * A linha que diz quais Pares o plano de hoje pede — ou avisa que hoje
 * não tem Par daquele assunto (e aí o fluxo pula para as questões
 * soltas, sem inventar Par).
 */
export function linhaParesDoDia(dia: DiaPlano | undefined): string {
  return linhaParesDoDiaRefs(dia?.pares ?? []);
}

/** O mesmo, a partir só das referências de Pares do dia. */
export function linhaParesDoDiaRefs(pares: ParRef[]): string {
  if (pares.length === 0) {
    return "Hoje o plano não traz Par deste assunto — vá direto para as questões soltas.";
  }
  return `Hoje o plano pede primeiro: ${pares.map((r) => tituloDoPar(r)).join(" + ")} — comece por eles no Fluxo do dia.`;
}
