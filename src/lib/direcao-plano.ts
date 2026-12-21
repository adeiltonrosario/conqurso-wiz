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
  type DeckPlano,
  type DiaPlano,
  type ParRef,
} from "./plano-vunesp";
import { formatarData } from "./trilha";
import { parteDaMateriaEstudo } from "./estrutura-estudo";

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

/**
 * "Aqui você lê a lei..." (tela de leitura, nas três partes).
 * Correção de 21/12/2026: em Leis, o texto citava a matéria do dia
 * mesmo quando ela é básica (Língua Portuguesa na Semana 2) — lei não
 * tem Língua Portuguesa. Em Leis, só nomeia a matéria do dia quando
 * ela é matéria de lei; nas Áreas básicas, nomeia o assunto do dia;
 * na Redação, fala de escrever.
 */
export function direcaoLeis(
  dia: DiaPlano | undefined,
  parte: "leis" | "basicas" | "redacao" = "leis",
): string {
  if (parte === "basicas") {
    const assunto = dia?.materia ? ` (${dia.materia})` : "";
    return `Aqui você lê os assuntos mais cobrados da matéria básica de hoje${assunto}, do mais para o menos cobrado. Leia, marque o que é mais cobrado e volte para o treino.`;
  }
  if (parte === "redacao") {
    return "Aqui você treina a redação no esqueleto aprovado: comandos em negrito, preenchimento normal. Monte, leia em voz alta e volte para o treino.";
  }
  const materiaLei =
    dia?.materia && parteDaMateriaEstudo(dia.materia) === "leis" ? dia.materia : null;
  if (materiaLei) {
    return `Aqui você lê a lei do assunto de hoje (${materiaLei}), só o artigo cobrado. Leia, marque o que é mais cobrado e volte para o treino.`;
  }
  return "Aqui você lê a lei da matéria de lei que escolher, só o artigo cobrado. Leia, marque o que é mais cobrado e volte para o treino.";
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

/**
 * A aula de um Par, quando a aula mostrada na tela é a aula de um Par
 * real (a amostra é a aula do Par 1; a de gramática tem parId 0 e não
 * é a aula de nenhum Par). Só deck e parId — sem importar as aulas
 * aqui, para não criar ciclo entre os módulos.
 */
export type AulaDoPar = { deck: DeckPlano; parId: number };

/**
 * Os Pares que o passo 5 do Fluxo do dia deve indicar — correção de
 * 09/12/2026, conferida ao vivo: no dia 1 (09/12, Decisão) o passo 5
 * dizia "Hoje o plano não traz Par deste assunto", mas a aula mostrada
 * na tela é a aula do Par 1 ("Interpretação de Textos: a tese do
 * autor") e o Par 1 existe no app.
 *
 * Causa: o dia 09/12 é "especial" (Decisão) e não tem `pares` no
 * plano — os Pares só começam em 14/12, e cada um dos 71 aparece
 * exatamente uma vez no plano. O passo 5 só olhava `dia.pares`, então
 * não via o Par da aula do dia.
 *
 * Regra: primeiro valem os Pares do dia do plano. Quando o dia não
 * tem Pares nem matéria própria (só o dia 09/12, Decisão, que não tem
 * matéria e cujo estudo mostrado é a aula-amostra), vale o Par da aula
 * exibida naquele dia. Em dia de revisão, discursiva ou simulado — que
 * têm matéria ou assunto próprio — o Par da aula (a amostra, que abre
 * todos os dias) NÃO vale, para não mandar o senhor para a matéria
 * errada: aí continua o aviso de que hoje não há Par. A aula de
 * gramática (parId 0) nunca vale.
 */
export function paresDoFluxo(
  dia: DiaPlano | undefined,
  aula: AulaDoPar | undefined,
): ParRef[] {
  if (dia?.pares?.length) return dia.pares;
  if (
    dia &&
    dia.faseId === "decisao" &&
    !dia.materia &&
    aula &&
    aula.parId > 0
  ) {
    return [{ deck: aula.deck, parId: aula.parId }];
  }
  return [];
}

/** A linha dos Pares do dia, com o Par da aula quando ele vale. */
export function linhaParesDoDiaComAula(
  dia: DiaPlano | undefined,
  aula: AulaDoPar | undefined,
): string {
  return linhaParesDoDiaRefs(paresDoFluxo(dia, aula));
}
