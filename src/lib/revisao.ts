import { useEffect, useState } from "react";
import type { Questao } from "./ai.functions";
import { filtrarBancasDosEstudos } from "./estudo-ativo";

/**
 * Repetição espaçada (algoritmo SM-2 simplificado, adaptado para concursos).
 * Tudo fica salvo no aparelho, junto do histórico de acertos e erros.
 */
export type CardRevisao = {
  questao: Questao;
  materia: string;
  acertos: number;
  erros: number;
  /** Facilidade do card: quanto maior, mais longo o intervalo. */
  facilidade: number;
  /** Intervalo atual em dias. */
  intervalo: number;
  /** Repetições consecutivas corretas. */
  sequencia: number;
  ultimaRevisao: number;
  proximaRevisao: number;
};

export type HistoricoRevisao = {
  cards: Record<string, CardRevisao>;
};

const KEY = "concurseiro:revisao";
const VAZIO: HistoricoRevisao = { cards: {} };
const DIA = 24 * 60 * 60 * 1000;

export const INTERVALOS = [0, 1, 3, 7, 15, 30, 60] as const;

export function lerHistorico(): HistoricoRevisao {
  if (typeof window === "undefined") return VAZIO;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? { ...VAZIO, ...(JSON.parse(raw) as HistoricoRevisao) } : VAZIO;
  } catch {
    return VAZIO;
  }
}

function salvar(historico: HistoricoRevisao) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(historico));
  window.dispatchEvent(new Event("revisao:mudou"));
}

function chave(questao: Questao) {
  return questao.id || questao.enunciado.slice(0, 80);
}

/**
 * Registra o resultado de uma questão respondida e agenda a próxima revisão.
 * `qualidade`: 0 = errou, 1 = acertou com dúvida, 2 = acertou com segurança.
 */
export function registrarResposta(questao: Questao, acertou: boolean, qualidade = acertou ? 2 : 0) {
  const historico = lerHistorico();
  const id = chave(questao);
  const atual: CardRevisao =
    historico.cards[id] ??
    ({
      questao,
      materia: questao.materia || "Geral",
      acertos: 0,
      erros: 0,
      facilidade: 2.5,
      intervalo: 0,
      sequencia: 0,
      ultimaRevisao: 0,
      proximaRevisao: 0,
    } satisfies CardRevisao);

  const acertos = atual.acertos + (acertou ? 1 : 0);
  const erros = atual.erros + (acertou ? 0 : 1);
  const facilidade = Math.min(
    3,
    Math.max(1.3, atual.facilidade + (acertou ? (qualidade === 2 ? 0.12 : 0) : -0.25)),
  );
  const sequencia = acertou ? atual.sequencia + 1 : 0;
  const passo = Math.min(sequencia, INTERVALOS.length - 1);
  const intervalo = acertou ? Math.max(1, Math.round(INTERVALOS[passo]! * facilidade * 0.6)) : 0;
  const agora = Date.now();

  salvar({
    ...historico,
    cards: {
      ...historico.cards,
      [id]: {
        ...atual,
        questao,
        materia: questao.materia || atual.materia,
        acertos,
        erros,
        facilidade,
        sequencia,
        intervalo,
        ultimaRevisao: agora,
        // Erro volta para a fila imediata (10 minutos).
        proximaRevisao: acertou ? agora + intervalo * DIA : agora + 10 * 60 * 1000,
      },
    },
  });
}

/**
 * Coloca questões na fila de revisão sem tocar no histórico das que já estão
 * lá (acertos, erros e datas ficam intactos). Retorna quantas entraram.
 */
export function adicionarNaRevisao(questoes: Questao[]) {
  const historico = lerHistorico();
  const cards = { ...historico.cards };
  let novas = 0;
  for (const questao of questoes) {
    const id = chave(questao);
    if (cards[id]) continue;
    cards[id] = {
      questao,
      materia: questao.materia || "Geral",
      acertos: 0,
      erros: 0,
      facilidade: 2.5,
      intervalo: 0,
      sequencia: 0,
      ultimaRevisao: 0,
      proximaRevisao: Date.now(),
    };
    novas++;
  }
  if (novas) salvar({ ...historico, cards });
  return novas;
}

export function removerCard(id: string) {
  const historico = lerHistorico();
  const cards = { ...historico.cards };
  delete cards[id];
  salvar({ ...historico, cards });
}

export function limparHistorico() {
  salvar(VAZIO);
}

export type ResumoMateria = {
  materia: string;
  total: number;
  acertos: number;
  erros: number;
  taxa: number;
  vencidos: number;
};

/** Banca da questão do card; cartões antigos sem banca caem em "Sem banca". */
export function bancaDoCard(card: CardRevisao): string {
  return (card.questao.banca ?? "").trim() || "Sem banca";
}

/** Bancas dos estudos presentes no histórico (25/12/2026: questão solta de
 * outra banca no acervo, ex. FUNDATEC, não vira filtro de estudo). */
export function bancasDoHistorico(historico: HistoricoRevisao): string[] {
  return filtrarBancasDosEstudos(
    Object.values(historico.cards).map((card) => bancaDoCard(card)),
  );
}

function daBanca(card: CardRevisao, banca?: string | null): boolean {
  return !banca || bancaDoCard(card).toLowerCase() === banca.trim().toLowerCase();
}

/** Mesmo estudo (edital+cargo): Agente e Penal são Cebraspe, mas não misturam. */
function doEstudo(card: CardRevisao, estudo?: string | null): boolean {
  return !estudo || card.questao.estudo === estudo;
}

export type QuestaoRealEstudo = {
  id: string; prova: string; ano: number; cargo: string; numero: number;
  materia: string; assunto: string | null; enunciado: string;
  alternativas: string[]; gabarito: string;
};

/** Questão real do estudo no formato do histórico de revisão do TJ SP. */
export function questaoRealParaRevisao(q: QuestaoRealEstudo, banca: string, estudo: string): Questao {
  const letras = ["A", "B", "C", "D", "E"];
  return {
    id: `${estudo}:${q.id}`,
    banca,
    estudo,
    grupo: "Conhecimento Específico",
    materia: q.materia,
    ...(q.assunto ? { assunto: q.assunto } : {}),
    ano: q.ano,
    prova: q.prova,
    numero: q.numero,
    cargo: q.cargo,
    enunciado: q.enunciado,
    alternativas: q.alternativas.map((texto, i) => ({
      letra: letras[i]!,
      texto,
      correta: letras[i] === q.gabarito,
      explicacao: letras[i] === q.gabarito ? `Gabarito ${q.gabarito} da prova ${q.prova} ${q.ano}.` : "",
    })),
    explicacao: `Gabarito ${q.gabarito} — ${q.prova} ${q.ano}, questão ${q.numero}.`,
  };
}

/** Agrupa pelo nome normalizado (caixa alta e espaços não dividem a matéria). */
function chaveMateria(nome: string): string {
  return (nome || "Geral").trim().replace(/\s+/g, " ").toLowerCase();
}

export function resumoPorMateria(historico: HistoricoRevisao, banca?: string | null, estudo?: string | null): ResumoMateria[] {
  const agora = Date.now();
  const mapa = new Map<string, { resumo: ResumoMateria; rotulos: Map<string, number> }>();
  for (const card of Object.values(historico.cards)) {
    if (!daBanca(card, banca) || !doEstudo(card, estudo)) continue;
    const chave = chaveMateria(card.materia);
    const entrada =
      mapa.get(chave) ??
      {
        resumo: { materia: card.materia, total: 0, acertos: 0, erros: 0, taxa: 0, vencidos: 0 },
        rotulos: new Map<string, number>(),
      };
    entrada.resumo.total += 1;
    entrada.resumo.acertos += card.acertos;
    entrada.resumo.erros += card.erros;
    if (card.proximaRevisao <= agora) entrada.resumo.vencidos += 1;
    entrada.rotulos.set(card.materia, (entrada.rotulos.get(card.materia) ?? 0) + 1);
    mapa.set(chave, entrada);
  }
  return [...mapa.values()]
    .map(({ resumo, rotulos }) => {
      // Exibe o rótulo mais frequente do grupo (empate: o primeiro visto).
      let rotulo = resumo.materia;
      let maior = 0;
      for (const [nome, n] of rotulos) {
        if (n > maior) {
          maior = n;
          rotulo = nome;
        }
      }
      return {
        ...resumo,
        materia: rotulo,
        taxa: resumo.acertos + resumo.erros ? resumo.acertos / (resumo.acertos + resumo.erros) : 0,
      };
    })
    .sort((a, b) => a.taxa - b.taxa);
}

/** Cards vencidos, do mais fraco (mais erros / menor facilidade) para o mais forte. */
export function filaDeHoje(
  historico: HistoricoRevisao,
  materia?: string | null,
  banca?: string | null,
  estudo?: string | null,
): CardRevisao[] {
  const agora = Date.now();
  return Object.values(historico.cards)
    .filter((c) => c.proximaRevisao <= agora)
    .filter((c) => !materia || c.materia === materia)
    .filter((c) => daBanca(c, banca) && doEstudo(c, estudo))
    .sort((a, b) => b.erros - a.erros || a.facilidade - b.facilidade || a.proximaRevisao - b.proximaRevisao);
}

export function proximaData(historico: HistoricoRevisao, banca?: string | null, estudo?: string | null): number | null {
  const futuros = Object.values(historico.cards)
    .filter((c) => daBanca(c, banca) && doEstudo(c, estudo))
    .map((c) => c.proximaRevisao)
    .filter((t) => t > Date.now())
    .sort((a, b) => a - b);
  return futuros[0] ?? null;
}

export function materiaMaisFraca(historico: HistoricoRevisao, banca?: string | null, estudo?: string | null): string | null {
  const resumo = resumoPorMateria(historico, banca, estudo).filter((m) => m.acertos + m.erros >= 1);
  return resumo[0]?.materia ?? null;
}

/**
 * Respostas de um dia, a partir do histórico: os cartões cuja última
 * revisão caiu nesse dia (data local). O histórico não guarda cada
 * resposta — só o acumulado e a última revisão — então cada cartão
 * conta uma vez, pelo resultado da última tentativa: `sequencia > 0`
 * = a última foi acerto; `sequencia === 0` = a última foi erro.
 * É o que o app realmente sabe sobre o dia; nada é estimado.
 */
export function resumoRespostasDoDia(
  historico: HistoricoRevisao,
  dataIso: string,
): { revisadas: number; certas: number; erradas: number } {
  let revisadas = 0;
  let certas = 0;
  let erradas = 0;
  for (const card of Object.values(historico.cards)) {
    if (!card.ultimaRevisao) continue;
    const d = new Date(card.ultimaRevisao);
    const dia = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate(),
    ).padStart(2, "0")}`;
    if (dia !== dataIso) continue;
    revisadas += 1;
    if (card.sequencia > 0) certas += 1;
    else erradas += 1;
  }
  return { revisadas, certas, erradas };
}

export function useRevisao() {
  const [historico, setHistorico] = useState<HistoricoRevisao>(VAZIO);

  useEffect(() => {
    const sync = () => setHistorico(lerHistorico());
    sync();
    window.addEventListener("revisao:mudou", sync);
    return () => window.removeEventListener("revisao:mudou", sync);
  }, []);

  return { historico, registrarResposta, removerCard, limparHistorico };
}
