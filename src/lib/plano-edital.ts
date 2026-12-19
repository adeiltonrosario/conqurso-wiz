/**
 * "Crie seu plano de estudos" — desenho aprovado em 19/12/2026.
 * Horas líquidas por dia (2h/3h/4h) viram blocos automáticos de 30 min
 * até a data da prova do edital, sem tocar no plano do TJ SP.
 * Cada edital+cargo tem seus blocos e seu progresso:
 * "Cada edital, seus blocos; matéria igual aproveita, progresso não mistura."
 */
import { materiasDoCargo, type CargoEdital, type EditalLido, type MateriaEdital } from "./leitor-edital";

export type HorasLiquidas = 2 | 3 | 4;

export type BlocoPlano = {
  /** Aprender, Praticar, Fixar, Gravar, Revisar. */
  tipo: string;
  materia: string;
  minutos: 30;
};

export type DiaPlano = {
  /** Data ISO yyyy-mm-dd. */
  data: string;
  blocos: BlocoPlano[];
  /** Domingo: revisão curta. */
  revisaoCurta: boolean;
};

export type EstudoEdital = {
  id: string;
  criadoEm: number;
  concurso: string | null;
  banca: string | null;
  vagas: string | null;
  dataProva: string | null;
  turno: string | null;
  duracao: string | null;
  cidadeProva: string | null;
  questoes: number | null;
  alternativas: number | null;
  discursiva: "redacao" | "estudo-de-caso" | null;
  inscricoesAte: string | null;
  taxa: string | null;
  taxaAte: string | null;
  /** Um cargo só: o que o usuário escolheu estudar. */
  cargo: CargoEdital;
  materias: MateriaEdital[];
  horasLiquidas: HorasLiquidas;
  /** Primeiro dia do plano (yyyy-mm-dd); o plano é remontado dele. */
  planoInicio?: string;
  plano: DiaPlano[];
  /** Progresso deste estudo: "data|índice do bloco" → feito. Não mistura. */
  feitos: Record<string, boolean>;
};

const CICLOS: Record<HorasLiquidas, string[]> = {
  2: ["Aprender", "Praticar", "Fixar", "Gravar"],
  3: ["Aprender", "Praticar", "Fixar", "Gravar", "Praticar", "Revisar"],
  4: ["Aprender", "Praticar", "Fixar", "Gravar"],
};

function isoData(data: Date): string {
  return data.toISOString().slice(0, 10);
}

export function dataProvaIso(dataProva: string | null): string | null {
  if (!dataProva) return null;
  const m = dataProva.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  return `${m[3]}-${m[2]!.padStart(2, "0")}-${m[1]!.padStart(2, "0")}`;
}

/**
 * Monta os dias de hoje (ou `inicioIso`) até a véspera da prova.
 * Matérias rodam na ordem do edital; 4h = 2 matérias por dia.
 * Domingo é revisão curta (metade dos blocos, só Revisar/Fixar).
 */
export function montarPlano(
  materias: MateriaEdital[],
  horas: HorasLiquidas,
  dataProva: string | null,
  inicioIso: string = isoData(new Date()),
): DiaPlano[] {
  const nomes = materias.map((m) => m.nome).filter(Boolean);
  if (nomes.length === 0) return [];
  const fimIso = dataProvaIso(dataProva);
  const inicio = new Date(`${inicioIso}T12:00:00`);
  const fim = fimIso ? new Date(`${fimIso}T12:00:00`) : new Date(inicio.getTime() + 83 * 86400000);
  const dias: DiaPlano[] = [];
  let indiceMateria = 0;
  for (let d = new Date(inicio); d < fim && dias.length < 400; d.setDate(d.getDate() + 1)) {
    const domingo = d.getDay() === 0;
    const ciclo = CICLOS[horas];
    let blocos: BlocoPlano[];
    if (domingo) {
      const materia = nomes[indiceMateria % nomes.length]!;
      blocos = ["Revisar", "Fixar"].map((tipo) => ({ tipo, materia, minutos: 30 as const }));
    } else if (horas === 4) {
      const primeira = nomes[indiceMateria % nomes.length]!;
      const segunda = nomes[(indiceMateria + 1) % nomes.length]!;
      blocos = [
        ...ciclo.map((tipo) => ({ tipo, materia: primeira, minutos: 30 as const })),
        ...ciclo.map((tipo) => ({ tipo, materia: segunda, minutos: 30 as const })),
      ];
      indiceMateria += 2;
    } else {
      const materia = nomes[indiceMateria % nomes.length]!;
      blocos = ciclo.map((tipo) => ({ tipo, materia, minutos: 30 as const }));
      indiceMateria += 1;
    }
    dias.push({ data: isoData(d), blocos, revisaoCurta: domingo });
  }
  return dias;
}

export function criarEstudo(
  edital: EditalLido,
  cargo: CargoEdital,
  materiasBrutas: MateriaEdital[],
  horas: HorasLiquidas,
  inicioIso?: string,
): EstudoEdital {
  // Um cargo só: matéria de outro cargo não entra no estudo nem no plano.
  const materias = materiasDoCargo(materiasBrutas, cargo);
  return {
    id: `estudo-${Date.now()}`,
    criadoEm: Date.now(),
    concurso: edital.concurso,
    banca: edital.banca,
    vagas: cargo.vagas ?? edital.vagas,
    dataProva: cargo.dataProva ?? edital.dataProva,
    turno: cargo.turno ?? edital.turno,
    duracao: cargo.duracao ?? edital.duracao,
    cidadeProva: edital.cidadeProva,
    questoes: edital.questoes,
    alternativas: edital.alternativas,
    discursiva: edital.discursiva,
    inscricoesAte: edital.inscricoesAte,
    taxa: cargo.taxa ?? edital.taxa,
    taxaAte: edital.taxaAte,
    cargo,
    materias,
    horasLiquidas: horas,
    planoInicio: inicioIso ?? isoData(new Date()),
    plano: montarPlano(materias, horas, cargo.dataProva ?? edital.dataProva, inicioIso),
    feitos: {},
  };
}

/** Remonta o plano a partir de hoje, sem apagar o já estudado. */
export function remontarPlano(estudo: EstudoEdital, horas: HorasLiquidas, inicioIso?: string): EstudoEdital {
  return {
    ...estudo,
    horasLiquidas: horas,
    planoInicio: inicioIso ?? isoData(new Date()),
    plano: montarPlano(estudo.materias, horas, estudo.dataProva, inicioIso),
  };
}

export function chaveBloco(data: string, indice: number): string {
  return `${data}|${indice}`;
}

export function alternarFeito(estudo: EstudoEdital, data: string, indice: number): EstudoEdital {
  const chave = chaveBloco(data, indice);
  return { ...estudo, feitos: { ...estudo.feitos, [chave]: !estudo.feitos[chave] } };
}

/** Blocos do dia do plano deste estudo (vazio fora do período/descanso). */
export function blocosDoDiaEstudo(estudo: EstudoEdital, dataIso: string) {
  return estudo.plano.find((d) => d.data === dataIso)?.blocos ?? [];
}

export function progressoDiaEstudo(
  estudo: EstudoEdital,
  dataIso: string,
): { feitas: number; total: number; concluido: boolean } {
  const blocos = blocosDoDiaEstudo(estudo, dataIso);
  const feitas = blocos.filter((_, i) => estudo.feitos[chaveBloco(dataIso, i)]).length;
  return { feitas, total: blocos.length, concluido: blocos.length > 0 && feitas === blocos.length };
}

/**
 * "Finalizar estudo" do estudo ativo (FCC/Cebraspe, como na VUNESP):
 * marca todos os blocos de hoje DESTE estudo; tocar de novo desmarca
 * o dia inteiro. Nunca marca o plano de outra banca/cargo.
 */
export function finalizarDiaEstudo(estudo: EstudoEdital, dataIso: string): EstudoEdital {
  const blocos = blocosDoDiaEstudo(estudo, dataIso);
  if (blocos.length === 0) return estudo;
  const marcar = !progressoDiaEstudo(estudo, dataIso).concluido;
  const feitos = { ...estudo.feitos };
  blocos.forEach((_, i) => {
    feitos[chaveBloco(dataIso, i)] = marcar;
  });
  return { ...estudo, feitos };
}

/* ---------- Guardado no aparelho + nuvem da conta (estado_estudo) ---------- */

const KEY = "concurseiro:estudos-edital";
export const EVENTO_ESTUDOS = "estudos-edital:mudou";

export function parseEstudos(json: string | null): EstudoEdital[] {
  if (!json) return [];
  try {
    const valor = JSON.parse(json) as unknown;
    if (!Array.isArray(valor)) return [];
    return valor
      .filter(
        (e): e is EstudoEdital =>
          !!e &&
          typeof e === "object" &&
          typeof (e as EstudoEdital).id === "string" &&
          !!(e as EstudoEdital).cargo &&
          Array.isArray((e as EstudoEdital).materias),
      )
      .map((e) => {
        // Guardado compacto (sem o plano inteiro, que enchia o
        // armazenamento do aparelho): remonta dos dados do estudo.
        const inicio =
          e.planoInicio ??
          (Array.isArray(e.plano) ? e.plano[0]?.data : undefined) ??
          isoData(new Date(e.criadoEm || Date.now()));
        const plano =
          Array.isArray(e.plano) && e.plano.length > 0
            ? e.plano
            : montarPlano(e.materias, e.horasLiquidas ?? 2, e.dataProva, inicio);
        return { ...e, planoInicio: inicio, plano, feitos: e.feitos ?? {} };
      });
  } catch {
    return [];
  }
}

/**
 * Forma guardada no aparelho/nuvem: sem o array do plano (centenas de
 * dias × blocos), que é remontado na leitura. Era isso que estourava
 * o armazenamento e o plano de outra banca não criava nem iniciava.
 */
export function serializarEstudos(estudos: EstudoEdital[]): string {
  return JSON.stringify(
    estudos.map((e) => ({
      ...e,
      planoInicio: e.planoInicio ?? e.plano[0]?.data ?? isoData(new Date(e.criadoEm || Date.now())),
      plano: undefined,
    })),
  );
}

/** Compacta um JSON de estudos vindo da nuvem (formato antigo, com plano). */
export function compactarEstudosJson(json: string): string {
  const estudos = parseEstudos(json);
  return estudos.length > 0 ? serializarEstudos(estudos) : json;
}

export function lerEstudos(): EstudoEdital[] {
  if (typeof window === "undefined") return [];
  return parseEstudos(window.localStorage.getItem(KEY));
}

/**
 * Salva no aparelho e avisa a nuvem. Retorna false quando o
 * armazenamento está cheio — quem chamou mostra o erro, nunca
 * finge que criou/iniciou o plano.
 */
export function salvarEstudos(estudos: EstudoEdital[]): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(KEY, serializarEstudos(estudos));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(EVENTO_ESTUDOS));
  return true;
}

import { useEffect, useState } from "react";

export function useEstudos(): EstudoEdital[] {
  const [estudos, setEstudos] = useState<EstudoEdital[]>([]);
  useEffect(() => {
    const atualizar = () => setEstudos(lerEstudos());
    atualizar();
    window.addEventListener(EVENTO_ESTUDOS, atualizar);
    return () => window.removeEventListener(EVENTO_ESTUDOS, atualizar);
  }, []);
  return estudos;
}
