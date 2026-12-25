/**
 * Responder hoje — 15 questões na tela Hoje (aprovado em 25/12/2026).
 *
 * Composição: 7 da área básica do assunto do dia + 7 de Leis (uma de
 * cada matéria de lei seguinte no plano, no assunto/artigo mais
 * cobrado) + 1 de revisão de erro anterior. Só questão real já
 * existente no acervo da banca do estudo ativo — nada inventado.
 * Questão já acertada não volta; errada volta depois. Sem questão
 * suficiente, a lacuna é dita (quantas faltam), nunca preenchida com
 * outra matéria sem avisar.
 */

import type { Questao } from "./ai.functions";
import { mesmaMateriaEdital } from "./edital";
import { bancaCombina } from "./estudo-ativo";
import { cardPertenceAoEstudo, type HistoricoRevisao } from "./revisao";

export type ParteResponderHoje = "basica" | "leis" | "revisao";

export type ItemResponderHoje = {
  questao: Questao;
  parte: ParteResponderHoje;
};

export type SelecaoResponderHoje = {
  itens: ItemResponderHoje[];
  /** Quantas faltaram por parte (lacuna honesta, sem preencher). */
  faltam: Record<ParteResponderHoje, number>;
  /** Avisos de composição para mostrar na tela. */
  notas: string[];
};

export const META_RESPONDER_HOJE: Record<ParteResponderHoje, number> = {
  basica: 7,
  leis: 7,
  revisao: 1,
};

function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const PARADAS = new Set([
  "de", "da", "do", "das", "dos", "e", "em", "no", "na", "a", "o",
  "revisao", "semana", "parte", "par", "pares",
]);

function palavras(texto: string): string[] {
  return normalizar(texto)
    .split(" ")
    .filter((w) => w.length > 3 && !PARADAS.has(w) && !/^\d+$/.test(w));
}

/** Hash estável da semente do dia: mesma seleção o dia inteiro. */
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function temGabarito(q: Questao): boolean {
  return q.alternativas.length >= 2 && q.alternativas.some((a) => a.correta);
}

/**
 * Ordena as questões de uma matéria: assunto mais cobrado primeiro
 * (contagem real no acervo da banca), e dentro do assunto a ordem
 * gira pela semente do dia — amanhã são outras, hoje não muda.
 */
function ordenarDaMateria(questoes: Questao[], semente: string): Questao[] {
  const contagemAssunto = new Map<string, number>();
  for (const q of questoes) {
    const chave = normalizar(q.assunto ?? "");
    contagemAssunto.set(chave, (contagemAssunto.get(chave) ?? 0) + 1);
  }
  return [...questoes].sort((a, b) => {
    const ca = contagemAssunto.get(normalizar(a.assunto ?? "")) ?? 0;
    const cb = contagemAssunto.get(normalizar(b.assunto ?? "")) ?? 0;
    if (cb !== ca) return cb - ca;
    return hash(`${semente}:${a.id}`) - hash(`${semente}:${b.id}`);
  });
}

export type EntradaSelecao = {
  /** Acervo real da banca do estudo ativo (já filtrado por banca). */
  pool: Questao[];
  banca: string;
  /** Id do estudo (edital+cargo) ou "tj-sp": revisão não mistura estudos. */
  estudoId: string;
  materiaBasica: string;
  /** Assunto do dia no plano (título do dia), quando houver. */
  assuntoDia?: string;
  /** Matérias de lei seguintes no plano, na ordem. */
  materiasLeis: string[];
  historico: HistoricoRevisao;
  /** Semente do dia (data + estudo): seleção estável no dia. */
  semente: string;
};

export function selecionarResponderHoje(entrada: EntradaSelecao): SelecaoResponderHoje {
  const { pool, banca, estudoId, materiaBasica, assuntoDia, materiasLeis, historico, semente } =
    entrada;
  const notas: string[] = [];

  // Regra única de pertencimento (revisao.ts): histórico de outro
  // estudo — e erro antigo sem estudo de outra banca — não entra
  // neste estudo, nem como revisão nem como "já acertada".
  const ativo = { estudoId, banca };

  // Já acertada não volta: última resposta certa (sequência > 0).
  const acertadas = new Set(
    Object.values(historico.cards)
      .filter((c) => c.sequencia > 0 && cardPertenceAoEstudo(c, ativo))
      .map((c) => c.questao.id),
  );

  const vistas = new Set<string>();
  const elegiveis = pool.filter((q) => {
    if (!temGabarito(q)) return false;
    if (q.banca && !bancaCombina(q.banca, banca)) return false;
    if (acertadas.has(q.id)) return false;
    const chave = q.id || normalizar(q.enunciado).slice(0, 120);
    if (vistas.has(chave)) return false;
    vistas.add(chave);
    return true;
  });

  const escolhidas = new Set<string>();
  const itens: ItemResponderHoje[] = [];
  const pegar = (q: Questao, parte: ParteResponderHoje) => {
    escolhidas.add(q.id);
    itens.push({ questao: q, parte });
  };

  let itemRevisao: ItemResponderHoje | null = null;
  // 1 de revisão: erro anterior dele, deste estudo, que ainda não
  // foi acertado depois. A questão vem do acervo quando está lá;
  // senão, a cópia guardada no histórico.
  const poolPorId = new Map(pool.map((q) => [q.id, q]));
  const errosAnteriores = Object.values(historico.cards)
    .filter(
      (c) =>
        c.erros > 0 &&
        c.sequencia === 0 &&
        !escolhidas.has(c.questao.id) &&
        cardPertenceAoEstudo(c, ativo),
    )
    .sort((a, b) => b.erros - a.erros || b.ultimaRevisao - a.ultimaRevisao);
  const cardRevisao = errosAnteriores.find((c) => {
    const q = poolPorId.get(c.questao.id) ?? c.questao;
    return temGabarito(q);
  });
  if (cardRevisao) {
    // Reservada antes das outras partes para não ser pega como
    // questão de Leis/básica; entra no fim da lista.
    escolhidas.add(cardRevisao.questao.id);
    itemRevisao = {
      questao: poolPorId.get(cardRevisao.questao.id) ?? cardRevisao.questao,
      parte: "revisao",
    };
  } else {
    notas.push("Sem erro anterior registrado neste estudo para a questão de revisão de hoje.");
  }


  // 7 da área básica: assunto do dia primeiro, depois a mesma matéria.
  const daBasica = ordenarDaMateria(
    elegiveis.filter((q) => mesmaMateriaEdital(q.materia, materiaBasica)),
    semente,
  );
  const palavrasAssunto = palavras(assuntoDia ?? "");
  const doAssunto =
    palavrasAssunto.length > 0
      ? daBasica.filter((q) => {
          const alvo = palavras(`${q.assunto ?? ""} ${q.titulo ?? ""}`);
          return palavrasAssunto.some((w) => alvo.includes(w));
        })
      : [];
  let basicaDoAssunto = 0;
  for (const q of doAssunto) {
    if (itens.length >= META_RESPONDER_HOJE.basica) break;
    pegar(q, "basica");
    basicaDoAssunto++;
  }
  for (const q of daBasica) {
    if (itens.filter((i) => i.parte === "basica").length >= META_RESPONDER_HOJE.basica) break;
    if (!escolhidas.has(q.id)) pegar(q, "basica");
  }
  const totalBasica = itens.filter((i) => i.parte === "basica").length;
  if (assuntoDia && totalBasica > basicaDoAssunto && basicaDoAssunto < META_RESPONDER_HOJE.basica) {
    notas.push(
      `Do assunto do dia (${assuntoDia}) o acervo tem ${basicaDoAssunto} questão(ões) utilizável(is); as outras ${totalBasica - basicaDoAssunto} são da mesma matéria, ${materiaBasica}, nos assuntos mais cobrados.`,
    );
  }

  // 7 de Leis: uma de cada matéria seguinte, rodando a lista até
  // fechar 7 (a 7ª volta para a primeira matéria, outro assunto).
  const filasLeis = materiasLeis.map((materia) =>
    ordenarDaMateria(
      elegiveis.filter((q) => mesmaMateriaEdital(q.materia, materia)),
      semente,
    ),
  );
  let leisPegadas = 0;
  let rodada = 0;
  while (leisPegadas < META_RESPONDER_HOJE.leis && filasLeis.some((f) => f.length > rodada)) {
    for (const fila of filasLeis) {
      if (leisPegadas >= META_RESPONDER_HOJE.leis) break;
      const q = fila[rodada];
      if (q && !escolhidas.has(q.id)) {
        pegar(q, "leis");
        leisPegadas++;
      }
    }
    rodada++;
  }
  materiasLeis.forEach((materia, i) => {
    if ((filasLeis[i]?.length ?? 0) === 0) {
      notas.push(`Sem questão real de ${materia} no acervo desta banca para hoje.`);
    }
  });

  if (itemRevisao) itens.push(itemRevisao);

  const faltam: Record<ParteResponderHoje, number> = {
    basica: META_RESPONDER_HOJE.basica - itens.filter((i) => i.parte === "basica").length,
    leis: META_RESPONDER_HOJE.leis - itens.filter((i) => i.parte === "leis").length,
    revisao: META_RESPONDER_HOJE.revisao - itens.filter((i) => i.parte === "revisao").length,
  };
  return { itens, faltam, notas };
}

/** Frase para gravar no fim, a partir dos erros do dia. */
export function fraseParaGravar(erros: ItemResponderHoje[], assuntoDia?: string): string {
  if (erros.length === 0) {
    return assuntoDia
      ? `Frase para gravar: fechei as 15 sem errar — ${assuntoDia} está na mão; amanhã o assunto muda e o método fica.`
      : "Frase para gravar: fechei as 15 sem errar — comando primeiro, troca da banca depois, resposta por último.";
  }
  const materias = [...new Set(erros.map((i) => i.questao.materia))];
  return `Frase para gravar: errei em ${materias.join(", ")} — a banca troca um elemento só; leio o comando, acho o que falta e só então marco.`;
}

/* ------------------------------------------------------------------ */
/* Progresso do dia, salvo na conta dele (chave responder-hoje).       */
/* ------------------------------------------------------------------ */

export type DiaResponderHoje = {
  /** Ids das questões selecionadas, na ordem. */
  ids: string[];
  partes: ParteResponderHoje[];
  /** Letra respondida por id de questão. */
  respostas: Record<string, string>;
  /** Índice da questão atual (continua de onde parou). */
  indice: number;
  concluido: boolean;
};

export type EstadoResponderHoje = Record<string, DiaResponderHoje>;

export function chaveDiaResponderHoje(estudoId: string, dataIso: string): string {
  return `${estudoId}:${dataIso}`;
}

export function parseEstadoResponderHoje(json: string | null): EstadoResponderHoje {
  if (!json) return {};
  try {
    const bruto = JSON.parse(json) as unknown;
    if (!bruto || typeof bruto !== "object" || Array.isArray(bruto)) return {};
    const estado: EstadoResponderHoje = {};
    for (const [chave, valor] of Object.entries(bruto as Record<string, unknown>)) {
      if (!valor || typeof valor !== "object") continue;
      const dia = valor as Partial<DiaResponderHoje>;
      if (!Array.isArray(dia.ids) || !dia.ids.every((id) => typeof id === "string")) continue;
      estado[chave] = {
        ids: dia.ids,
        partes: Array.isArray(dia.partes)
          ? dia.partes.filter(
              (p): p is ParteResponderHoje => p === "basica" || p === "leis" || p === "revisao",
            )
          : [],
        respostas:
          dia.respostas && typeof dia.respostas === "object" && !Array.isArray(dia.respostas)
            ? (dia.respostas as Record<string, string>)
            : {},
        indice: typeof dia.indice === "number" ? dia.indice : 0,
        concluido: dia.concluido === true,
      };
    }
    return estado;
  } catch {
    return {};
  }
}

const KEY = "concurseiro:responder-hoje";

export function lerResponderHoje(): EstadoResponderHoje {
  if (typeof window === "undefined") return {};
  try {
    return parseEstadoResponderHoje(window.localStorage.getItem(KEY));
  } catch {
    return {};
  }
}

export function salvarDiaResponderHoje(chave: string, dia: DiaResponderHoje) {
  if (typeof window === "undefined") return;
  const estado = lerResponderHoje();
  // Guarda só os últimos 14 dias por estudo: placar velho não pesa.
  const chaves = Object.keys(estado)
    .filter((c) => c.startsWith(`${chave.split(":")[0]}:`))
    .sort();
  for (const antiga of chaves.slice(0, Math.max(0, chaves.length - 13))) {
    if (antiga !== chave) delete estado[antiga];
  }
  estado[chave] = dia;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(estado));
  } catch {
    /* sem espaço no aparelho: vale para esta tela */
  }
  window.dispatchEvent(new Event("responder-hoje:mudou"));
}
