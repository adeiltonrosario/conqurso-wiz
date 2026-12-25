import type { EstudoAtivoRevisao, HistoricoRevisao, ResumoMateria } from "./revisao";
import { ESTUDO_REVISAO_TJ_SP, materiaMaisFraca, resumoPorMateria } from "./revisao";
import type { Tarefa, Trilha } from "./trilha";
import { diasAte, progressoGeral, tarefasDoDia } from "./trilha";

/**
 * Painel da Trilha ("Dashboard"): só números que já existem no aparelho.
 * Nada aqui inventa dado — o que não existe aparece como "—" ou nem
 * aparece (a sequência só existe quando há tarefa concluída de verdade).
 */

export type ResumoDashboard = {
  /** Dias até a prova; null quando a data ainda não foi definida. */
  diasAteProva: number | null;
  tarefasHoje: { feitas: number; total: number };
  progresso: { feitas: number; total: number; taxa: number };
  /** Dias seguidos com pelo menos uma tarefa concluída; 0 = sem dado. */
  sequencia: number;
};

function parseData(iso: string): Date | null {
  const [ano, mes, dia] = iso.split("-").map(Number);
  if (!ano || !mes || !dia) return null;
  return new Date(ano, mes - 1, dia);
}

function isoDe(data: Date): string {
  const ano = data.getFullYear();
  const mes = `${data.getMonth() + 1}`.padStart(2, "0");
  const dia = `${data.getDate()}`.padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

/**
 * Sequência de dias estudados: dias seguidos com pelo menos uma tarefa
 * concluída, contando para trás a partir de hoje (ou de ontem, se hoje
 * ainda não estudou). Sem estudo hoje nem ontem, é 0 — e o cartão some
 * da tela, em vez de mostrar um 0 inventado.
 */
export function sequenciaDiasEstudados(tarefas: Tarefa[], hojeIso: string): number {
  const hoje = parseData(hojeIso);
  if (!hoje) return 0;
  const diasComEstudo = new Set(
    tarefas.filter((t) => t.concluida && t.data).map((t) => t.data),
  );
  if (diasComEstudo.size === 0) return 0;
  // Conta para trás a partir de hoje; se hoje ainda não estudou, vale
  // ontem. Se nem hoje nem ontem têm estudo, a sequência quebrou: 0.
  const cursor = new Date(hoje);
  if (!diasComEstudo.has(isoDe(cursor))) cursor.setDate(cursor.getDate() - 1);
  if (!diasComEstudo.has(isoDe(cursor))) return 0;
  let sequencia = 0;
  while (diasComEstudo.has(isoDe(cursor))) {
    sequencia += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return sequencia;
}

/**
 * Desempenho por matéria do ESTUDO ATIVO (25/12/2026): as 3 com mais
 * questões respondidas + a mais fraca, só com cards que pertencem ao
 * estudo pela regra única — outro estudo e histórico antigo sem
 * estudo registrado ficam fora dos números.
 */
export function topDesempenho(
  historico: HistoricoRevisao,
  ativo: EstudoAtivoRevisao = ESTUDO_REVISAO_TJ_SP,
): {
  top3: ResumoMateria[];
  maisFraca: string | null;
} {
  const resumo = resumoPorMateria(historico, ativo.banca, ativo.estudoId);
  const comResposta = resumo.filter((m) => m.acertos + m.erros > 0);
  const top3 = [...comResposta]
    .sort((a, b) => b.acertos + b.erros - (a.acertos + a.erros))
    .slice(0, 3);
  return { top3, maisFraca: materiaMaisFraca(historico, ativo.banca, ativo.estudoId) };
}

export function resumoDashboard(trilha: Trilha, hoje: string): ResumoDashboard {
  const tarefasHoje = tarefasDoDia(trilha, hoje);
  const progresso = progressoGeral(trilha);
  return {
    diasAteProva: diasAte(trilha.dataProva),
    tarefasHoje: {
      feitas: tarefasHoje.filter((t) => t.concluida).length,
      total: tarefasHoje.length,
    },
    progresso: { feitas: progresso.feitas, total: progresso.total, taxa: progresso.taxa },
    sequencia: sequenciaDiasEstudados(trilha.tarefas, hoje),
  };
}
