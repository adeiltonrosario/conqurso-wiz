/**
 * Plano VUNESP — TJ SP (Escrevente e Oficial) — 2h líquidas por dia.
 *
 * Aprovado pelo dono em 07/12/2026: o plano de estudo entra no app, na
 * tela Hoje, com 4 blocos de 30 minutos por dia (Aprender, Praticar,
 * Fixar, Gravar), 6 dias de estudo + 1 de descanso, andragogia (adulto
 * com pouco tempo, motorista de aplicativo, dificuldade de gravar):
 * cada bloco tem UM objetivo claro, teoria curta, prática imediata
 * depois da leitura, pergunta de verificação no fim do bloco e
 * repetição espaçada (1, 3 e 7 dias). Nada de assunto novo na última
 * semana.
 *
 * Período: 09/12/2026 → 14/03/2027 (prova no domingo 14/03/2027, à
 * tarde, VUNESP).
 *
 * Reset de 09/12/2026, pedido do dono: o dia 1 do plano passa a ser
 * 09/12/2026 e a contagem recomeça hoje à noite — a data da prova não
 * muda e o cargo já está escolhido (Escrevente). Os dias 07 e 08/12
 * saem do plano; os blocos feitos e o tempo de estudo de antes de
 * 09/12 são zerados na primeira abertura após o reset (migração de
 * uso único em lerConcluidosPlano e em tempo-estudo.ts). Base comum: 12 matérias do Escrevente. Oficial =
 * base + Direito Civil + Legislação Especial (13 matérias).
 *
 * Os 71 pares VUNESP (Fase 1: 45 + Fase 2: 26) aparecem exatamente uma
 * vez cada, nas semanas 1 a 8 (1 assunto por dia, no máximo 2). As 3
 * matérias exatas (Informática, RL, Matemática) precisam de 3 semanas
 * a 2 pares por dia — por isso ocupam as semanas 6, 7 e 8, cruzando a
 * fronteira Fase 1/Fase 2 (a Fase 2 já prevê "Fase 2 dos pares" no
 * desenho aprovado).
 *
 * Nada é inventado: os pares vêm de `pares-estrategicos.ts`, as rodadas
 * de `existe-ou-inventado.ts`, e cada bloco aponta só para um recurso
 * que já existe no app (pares, caderno, existe-ou-inventado, revisão,
 * leis, redação, prova). O tempo líquido usa o relógio que já existe
 * (`tempo-estudo.ts`) — ele conta sozinho e pausa quando a aba some.
 */
import { useEffect, useState } from "react";
import {
  DECK_FASE1,
  DECK_FASE2,
  fraseDeGravarDoPar,
  type DeckPares,
  type ParEstrategico,
} from "./pares-estrategicos";
import {
  RODADAS_EXISTE_OU_INVENTADO,
  type RodadaExisteOuInventado,
} from "./existe-ou-inventado";
import type { DistribuicaoSimulado } from "./prova-local";
import { parteDaMateria, type ParteLeitura } from "./leis-resumidas";

/** Primeiro dia do plano (quarta-feira) — reset de 09/12/2026. */
export const PLANO_INICIO = "2026-12-09";
/** Dia da prova (domingo) — último dia do plano, sem estudo. */
export const PLANO_DATA_PROVA = "2027-03-14";
/** Meta de tempo líquido por dia de estudo, em minutos. */
export const META_MINUTOS_DIA = 120;
export const CHAVE_PLANO_VUNESP = "concurseiro:plano-vunesp";
export const EVENTO_PLANO_VUNESP = "plano-vunesp:mudou";

export type DeckPlano = "fase1" | "fase2";
export type ParRef = { deck: DeckPlano; parId: number };
export type CargoPlano = "ESCREVENTE" | "OFICIAL";
export type BlocoTipo = "aprender" | "praticar" | "fixar" | "gravar";

export type RecursoPlano =
  | { tipo: "pares"; deck: DeckPlano; parId: number; rota: "/questoes" }
  | { tipo: "existe"; rodadaId: string; rota: "/questoes" }
  | { tipo: "caderno"; materia: string; rota: "/questoes" }
  | { tipo: "revisao"; rota: "/revisao" }
  | { tipo: "leis"; materia: string; rota: "/leis" }
  | { tipo: "redacao"; rota: "/redacao" }
  | { tipo: "prova"; rota: "/prova-interativa" }
  | { tipo: "simulado"; numero: number; rota: "/prova-interativa" }
  | { tipo: "trilha"; rota: "/trilha" }
  | { tipo: "fora-do-app"; rotulo: string };

export type BlocoPlano = {
  /** "2026-12-14-A" — único no dia; a letra é A, B, C ou D. */
  id: string;
  tipo: BlocoTipo;
  titulo: string;
  /** O que o senhor sabe ao final deste bloco (andragogia: 1 objetivo). */
  objetivo: string;
  /** Pergunta de verificação no fim do bloco — responda sem olhar. */
  verificacao: string;
  recurso: RecursoPlano;
  /** undefined = vale para os dois cargos. */
  cargo?: CargoPlano;
  /** Minutos líquidos do bloco (30; o simulado usa 150 por parte). */
  minutos: number;
};

export type FaseId = "decisao" | "base" | "aprofundamento" | "reta-final";

export type FasePlano = {
  id: FaseId;
  titulo: string;
  inicio: string;
  fim: string;
  descricao: string;
};

export const FASES_PLANO: FasePlano[] = [
  {
    id: "decisao",
    titulo: "Fase 0 — Decisão",
    inicio: "2026-12-09",
    fim: "2026-12-11",
    descricao: "Cargo escolhido: Escrevente — aquecimento com Interpretação, Constitucional, Improbidade e Crase.",
  },
  {
    id: "base",
    titulo: "Fase 1 — Base",
    inicio: "2026-12-14",
    fim: "2027-01-24",
    descricao:
      "Os pares VUNESP, um assunto por dia, no máximo 2 — Português, Direito e Informática.",
  },
  {
    id: "aprofundamento",
    titulo: "Fase 2 — Aprofundamento",
    inicio: "2027-01-25",
    fim: "2027-02-21",
    descricao:
      "Raciocínio Lógico e Matemática, matérias do Oficial, discursiva toda semana, revisão dos erros e o Simulado 1 (20/02).",
  },
  {
    id: "reta-final",
    titulo: "Fase 3 — Reta final",
    inicio: "2027-02-22",
    fim: "2027-03-14",
    descricao:
      "Simulados 2 e 3, revisão só do Top 7 e última semana leve. Véspera é descanso.",
  },
];

export type DiaTipo = "estudo" | "descanso" | "especial";

export type DiaPlano = {
  data: string;
  tipo: DiaTipo;
  titulo: string;
  materia?: string;
  faseId: FaseId;
  semana: number;
  pares?: ParRef[];
  blocos: BlocoPlano[];
  nota?: string;
};

export type SemanaPlano = {
  numero: number;
  faseId: FaseId;
  titulo: string;
  inicio: string;
  fim: string;
  foco: string;
  dias: DiaPlano[];
};

/* ------------------------------------------------------------------ */
/* Datas (locais, sem UTC — o dia começa à meia-noite no aparelho)     */
/* ------------------------------------------------------------------ */

export function isoLocal(ano: number, mes: number, dia: number) {
  return `${ano}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

export function somarDiasIso(dataIso: string, dias: number) {
  const dt = new Date(`${dataIso}T00:00:00`);
  dt.setDate(dt.getDate() + dias);
  return isoLocal(dt.getFullYear(), dt.getMonth() + 1, dt.getDate());
}

/** 0 = domingo, 1 = segunda ... 6 = sábado. */
export function diaDaSemanaIso(dataIso: string) {
  return new Date(`${dataIso}T00:00:00`).getDay();
}

/* ------------------------------------------------------------------ */
/* Pares e rodadas (só o que existe nos dados — nada inventado)        */
/* ------------------------------------------------------------------ */

export function deckPorId(deck: DeckPlano): DeckPares {
  return deck === "fase1" ? DECK_FASE1 : DECK_FASE2;
}

export function parDeRef(ref: ParRef): ParEstrategico | undefined {
  return deckPorId(ref.deck).pares.find((p) => p.id === ref.parId);
}

/**
 * A rodada "Existe ou é inventado?" do par, quando há uma rodada VUNESP
 * para ele (Par 17 — Remédios; Par 32 — Impedimento do juiz; Par 41 —
 * Proibições do funcionário). Só Fase 1 tem rodadas.
 */
export function rodadaDoPar(ref: ParRef): RodadaExisteOuInventado | undefined {
  if (ref.deck !== "fase1") return undefined;
  return RODADAS_EXISTE_OU_INVENTADO.find(
    (r) => r.banca === "VUNESP" && r.par === `Par ${ref.parId}`,
  );
}

/** As frases de gravar dos pares do dia (uma por par, quando há). */
export function frasesDoDia(dia: DiaPlano): { parId: number; frase: string }[] {
  const lista: { parId: number; frase: string }[] = [];
  for (const ref of dia.pares ?? []) {
    const par = parDeRef(ref);
    const frase = par ? fraseDeGravarDoPar(par) : undefined;
    if (par && frase) lista.push({ parId: par.id, frase });
  }
  return lista;
}

/* ------------------------------------------------------------------ */
/* Construtores de blocos (o dia de 2h = 4 blocos de 30 min)           */
/* ------------------------------------------------------------------ */

type BlocoSpec = Omit<BlocoPlano, "id" | "minutos"> & { minutos?: number };

function montarBloco(data: string, indice: number, spec: BlocoSpec): BlocoPlano {
  const letra = String.fromCharCode("A".charCodeAt(0) + indice);
  return {
    id: `${data}-${letra}`,
    minutos: 30,
    ...spec,
    tipo: spec.tipo,
  };
}

function rotuloPares(pares: ParRef[]): string {
  return pares
    .map((r) => {
      const par = parDeRef(r);
      return par ? `Par ${par.id}: ${par.titulo}` : `Par ${r.parId}`;
    })
    .join(" + ");
}

function idsPares(pares: ParRef[]): string {
  return pares.map((r) => r.parId).join(" e ");
}

function blocoAprenderPares(data: string, pares: ParRef[]): BlocoPlano {
  const primeiro = pares[0]!;
  return montarBloco(data, 0, {
    tipo: "aprender",
    titulo: `Aprender — ${rotuloPares(pares)}`,
    objetivo:
      "Ler só o artigo cobrado e o INSIGHT. Ao final deste bloco você explica, com suas palavras, como a banca cobra este assunto.",
    verificacao: "Feche a leitura e diga em voz alta: qual é o artigo que decide este assunto?",
    recurso: { tipo: "pares", deck: primeiro.deck, parId: primeiro.parId, rota: "/questoes" },
  });
}

function blocoPraticarPares(data: string, pares: ParRef[]): BlocoPlano {
  const primeiro = pares[0]!;
  return montarBloco(data, 1, {
    tipo: "praticar",
    titulo: `Praticar — questões dos Pares ${idsPares(pares)} em 3 versões`,
    objetivo:
      "Você acerta a original e as 2 variantes de cada questão, dizendo a peladinha de cada uma.",
    verificacao: "Qual foi a peladinha da questão que você errou? Onde você deveria ter olhado?",
    recurso: { tipo: "pares", deck: primeiro.deck, parId: primeiro.parId, rota: "/questoes" },
  });
}

function blocoFixar(data: string, pares: ParRef[], materia: string): BlocoPlano {
  for (const ref of pares) {
    const rodada = rodadaDoPar(ref);
    if (rodada) {
      return montarBloco(data, 2, {
        tipo: "fixar",
        titulo: `Fixar — "Existe ou é inventado?": ${rodada.assunto}`,
        objetivo: "Você grava o que é real e o que a banca inventou neste assunto taxativo.",
        verificacao: "Qual item você marcou errado? O que o artigo diz, escrito?",
        recurso: { tipo: "existe", rodadaId: rodada.id, rota: "/questoes" },
      });
    }
  }
  return montarBloco(data, 2, {
    tipo: "fixar",
    titulo: `Fixar — Caderno Muse: ${materia} (10 questões)`,
    objetivo: "Você fixa o assunto com 10 questões seguidas, sem consulta (ou todas as que houver na matéria).",
    verificacao: "Quantas você acertou? As que errou voltam amanhã na revisão.",
    recurso: { tipo: "caderno", materia, rota: "/questoes" },
  });
}

function blocoGravar(data: string): BlocoPlano {
  return montarBloco(data, 3, {
    tipo: "gravar",
    titulo: `Gravar — revisão + "Para ler e gravar"`,
    objetivo: "Você revê o que estudou hoje e grava a frase do par. Repetição em 1, 3 e 7 dias.",
    verificacao: "Diga a frase de gravar do par sem olhar. Se travar, leia de novo e repita em voz alta.",
    recurso: { tipo: "revisao", rota: "/revisao" },
  });
}


/**
 * 2 matérias nas 2 horas líquidas — ordem do dono (25/12/2026):
 * 1 matéria BÁSICA (blocos 1-2) + 1 matéria de LEI (blocos 3-4),
 * pareadas do plano, com os assuntos normais do plano/Top 7 de cada
 * uma. Dentro de Língua Portuguesa, reescrita de frase entra com foco
 * aumentado, mas não sozinha.
 */
const MATERIAS_LEI = [
  "Direito Constitucional",
  "Direito Administrativo",
  "Direito Penal",
  "Direito Processual Penal",
  "Direito Processual Civil",
  "Legislação Interna",
];
function ehMateriaLei(materia: string): boolean {
  return /Direito|Legislação|Legislacao/.test(materia);
}
function leiPareada(data: string): string {
  const dia = Number(data.slice(8, 10)) || 1;
  return MATERIAS_LEI[dia % MATERIAS_LEI.length]!;
}
function blocosPortuguesFocoReescrita(data: string): [BlocoPlano, BlocoPlano] {
  return [
    montarBloco(data, 0, {
      tipo: "aprender",
      titulo: "Língua Portuguesa — assunto de maior índice do Top 7 contado (matéria básica)",
      objetivo: "Assunto normal do plano: ler a regra e onde a banca troca o texto.",
      verificacao: "Qual é a regra que decide este assunto?",
      recurso: { tipo: "caderno", materia: "Língua Portuguesa", rota: "/questoes" },
    }),
    montarBloco(data, 1, {
      tipo: "praticar",
      titulo: "Língua Portuguesa — praticar com foco aumentado em reescrita de frase",
      objetivo:
        "Questões do assunto e de reescrita: mesmo sentido, norma certa; concordância, regência e colocação até o fim.",
      verificacao: "Qual elemento a banca trocou na alternativa que você errou?",
      recurso: { tipo: "caderno", materia: "Língua Portuguesa", rota: "/questoes" },
    }),
  ];
}
function blocosLeiPareada(data: string, lei: string): [BlocoPlano, BlocoPlano] {
  return [
    montarBloco(data, 2, {
      tipo: "fixar",
      titulo: `${lei} — assuntos de maiores índices (Top 7 contado): ler e resolver questões (matéria de lei)`,
      objetivo: "Assuntos ordenados pela frequência nas provas (Top 7 contado): só o artigo cobrado, ler, resolver e dizer onde a banca troca o texto.",
      verificacao: "Qual artigo decidiu a questão que você errou?",
      recurso: { tipo: "leis", materia: lei, rota: "/leis" },
    }),
    montarBloco(data, 3, {
      tipo: "gravar",
      titulo: `${lei} — gravar os artigos e rever os erros (matéria de lei)`,
      objetivo: "Você grava o artigo que decide e a frase do assunto.",
      verificacao: "Diga o artigo que decide sem olhar.",
      recurso: { tipo: "revisao", rota: "/revisao" },
    }),
  ];
}
/** Monta os 4 blocos: básica (1-2) + lei (3-4). */
function blocosDuasMaterias(
  data: string,
  materia: string,
  blocosDoDia: [BlocoPlano, BlocoPlano],
): BlocoPlano[] {
  if (ehMateriaLei(materia)) {
    // Dia de lei: básica = Língua Portuguesa (assuntos normais + reescrita em foco); lei = matéria do dia.
    const lei = blocosDoDia.map((b, i) => ({
      ...b,
      id: `${data}-${String.fromCharCode("C".charCodeAt(0) + i)}`,
      tipo: (i === 0 ? "fixar" : "gravar") as BlocoPlano["tipo"],
    }));
    return [...blocosPortuguesFocoReescrita(data), ...lei];
  }
  // Dia de básica: assuntos normais do plano; em Português, reescrita
  // com foco aumentado no bloco de praticar (não sozinha).
  const basica: [BlocoPlano, BlocoPlano] = /Portuguesa/.test(materia)
    ? [
        blocosDoDia[0],
        {
          ...blocosDoDia[1],
          titulo: `${blocosDoDia[1].titulo} + reescrita de frase (foco aumentado)`,
          objetivo: `${blocosDoDia[1].objetivo} Reescrita: mesmo sentido, norma certa, ler até o fim.`,
        },
      ]
    : blocosDoDia;
  return [...basica, ...blocosLeiPareada(data, leiPareada(data))];
}

function diaPares(
  data: string,
  semana: number,
  faseId: FaseId,
  pares: ParRef[],
  materia: string,
): DiaPlano {
  return {
    data,
    tipo: "estudo",
    titulo: `${materia} — ${pares.map((r) => `Par ${r.parId}`).join(" e ")}`,
    materia,
    faseId,
    semana,
    pares,
    blocos: blocosDuasMaterias(data, materia, [
      blocoAprenderPares(data, pares),
      blocoPraticarPares(data, pares),
    ]),
  };
}

function diaRevisao(
  data: string,
  semana: number,
  faseId: FaseId,
  materia: string,
  foco: string,
): DiaPlano {
  return {
    data,
    tipo: "estudo",
    titulo: `Revisão — ${foco}`,
    materia,
    faseId,
    semana,
    blocos: blocosDuasMaterias(data, materia, [
      montarBloco(data, 0, {
        tipo: "aprender",
        titulo: `Rever os erros — ${foco}`,
        objetivo: "Você abre a Revisão (filtro VUNESP) e sabe exatamente quais assuntos ainda erram.",
        verificacao: "Quais são os 3 erros que mais se repetem?",
        recurso: { tipo: "revisao", rota: "/revisao" },
      }),
      montarBloco(data, 1, {
        tipo: "praticar",
        titulo: `Refazer as questões erradas — ${foco}`,
        objetivo: "Você acerta, na segunda vez, as questões que errou.",
        verificacao: "Você acertou as que refez? A que errou de novo, anote o artigo.",
        recurso: { tipo: "revisao", rota: "/revisao" },
      }),
    ]),
  };
}

function diaDiscursiva(data: string, semana: number, faseId: FaseId): DiaPlano {
  return {
    data,
    tipo: "estudo",
    titulo: "Discursiva — redação / questões específicas",
    materia: "Discursiva",
    faseId,
    semana,
    blocos: [
      montarBloco(data, 0, {
        tipo: "aprender",
        titulo: "Aprender — o método da discursiva em 4 passos",
        objetivo:
          "Você sabe os 4 passos: sublinhar os fatos, achar o artigo, aplicar aos fatos, responder citando.",
        verificacao: "Diga os 4 passos sem olhar.",
        recurso: { tipo: "redacao", rota: "/redacao" },
      }),
      montarBloco(data, 1, {
        tipo: "praticar",
        titulo: "Escrever — Escrevente: 1 redação · Oficial: 2 questões específicas",
        objetivo: "Você escreve a discursiva completa, no tempo, citando o artigo.",
        verificacao: "Sua resposta cita o artigo? Dá para ler em voz alta e entender?",
        recurso: { tipo: "redacao", rota: "/redacao" },
      }),
      montarBloco(data, 2, {
        tipo: "fixar",
        titulo: "Fixar — Caderno Muse: Língua Portuguesa (10 questões)",
        objetivo: "Você fixa a língua portuguesa com 10 questões seguidas, sem consulta.",
        verificacao: "Quantas você acertou? As que errou voltam amanhã na revisão.",
        recurso: { tipo: "caderno", materia: "Língua Portuguesa", rota: "/questoes" },
      }),
      montarBloco(data, 3, {
        tipo: "gravar",
        titulo: "Gravar — revisão + checklist antes de entregar",
        objetivo: "Você confere o checklist e grava o método da discursiva.",
        verificacao: "O checklist está todo marcado?",
        recurso: { tipo: "revisao", rota: "/revisao" },
      }),
    ],
  };
}

function diaDescanso(data: string, semana: number, faseId: FaseId, nota?: string): DiaPlano {
  return {
    data,
    tipo: "descanso",
    titulo: "Domingo — descanso",
    faseId,
    semana,
    blocos: [],
    ...(nota ? { nota } : {}),
  };
}

function diaEspecial(
  data: string,
  semana: number,
  faseId: FaseId,
  titulo: string,
  blocos: BlocoSpec[],
  nota?: string,
  materia?: string,
): DiaPlano {
  return {
    data,
    tipo: "especial",
    titulo,
    faseId,
    semana,
    blocos: blocos.map((b, i) => montarBloco(data, i, b)),
    ...(nota ? { nota } : {}),
    ...(materia ? { materia } : {}),
  };
}

/** Atalho para referenciar um par: p("fase1", 3). */
function p(deck: DeckPlano, parId: number): ParRef {
  return { deck, parId };
}

/* ------------------------------------------------------------------ */
/* As 14 semanas (uma especificação por dia, segunda a domingo)        */
/* ------------------------------------------------------------------ */

type DiaSpec =
  | { d: "pares"; pares: ParRef[]; materia: string }
  | { d: "revisao"; materia: string; foco: string }
  | { d: "discursiva" }
  | { d: "descanso"; nota?: string }
  | { d: "cargo"; titulo: string; materia: string; blocos: BlocoSpec[] }
  | { d: "especial"; titulo: string; materia?: string; nota?: string; blocos: BlocoSpec[] };

/**
 * Distribuição do Simulado — Escrevente (TJ SP, VUNESP).
 *
 * Números do dono, decisão final de 07/12/2026 ~14:12: 80 questões
 * por simulado, 3 simulados (20/02, 27/02, 06/03). As chaves são os
 * nomes canônicos das matérias no banco (iguais aos de
 * `materiaUnicaDoPar` e do Top 7) — "Estatuto da Pessoa com
 * Deficiência", não "PcD".
 *
 * Atenção — o banco HOJE não cobre tudo: Processo Penal tem 15
 * versões para 18 vagas, Processo Civil 17 para 21 e Legislação
 * Interna 12 para 15. As 13 versões que faltam serão extraídas antes
 * de 20/02 (trabalho de formiguinha, tarefa separada). Até lá,
 * `montarSimulado` monta com o que há e REPORTA as faltas por
 * matéria (`porMateria[].faltam`) em vez de falhar — a página mostra
 * o aviso. Não zerar a distribuição por causa disso.
 */
export const DISTRIBUICAO_SIMULADO_ESCREVENTE: DistribuicaoSimulado = {
  "Língua Portuguesa": 15,
  "Raciocínio Lógico": 8,
  "Direito Administrativo": 10,
  "Direito Constitucional": 9,
  "Noções de Informática": 7,
  "Matemática": 5,
  "Direito Penal": 6,
  "Direito Processual Penal": 6,
  "Direito Processual Civil": 7,
  "Legislação Interna": 5,
  "Atualidades": 1,
  "Estatuto da Pessoa com Deficiência": 1,
};

/** Duração do simulado, em minutos (~5h45 no ritmo da prova). */
export const DURACAO_SIMULADO_MINUTOS = 345;

function blocosSimulado(numero: number): BlocoSpec[] {
  return [
    {
      tipo: "aprender",
      titulo: `Simulado ${numero} — 1ª parte (40 questões, ~2h50)`,
      objetivo:
        "Você faz as 40 primeiras questões sem consulta, no tempo: parte 1 de 2 do Simulado — 80 questões montadas do banco (Caderno Muse + pares + acervo), no ritmo da prova (~4,3 min por questão).",
      verificacao: "Você terminou no tempo? Quantas deixou em branco?",
      recurso: { tipo: "simulado", numero, rota: "/prova-interativa" },
      minutos: 170,
    },
    {
      tipo: "praticar",
      titulo: `Simulado ${numero} — 2ª parte (40 questões, ~2h50)`,
      objetivo:
        "Você faz as outras 40 questões sem consulta, no tempo: parte 2 de 2 do Simulado — as mesmas 80 questões, cronômetro corrido de ~5h45 no total.",
      verificacao: "Você terminou no tempo?",
      recurso: { tipo: "simulado", numero, rota: "/prova-interativa" },
      minutos: 170,
    },
    {
      tipo: "fixar",
      titulo: `Corrigir o Simulado ${numero} e anotar os erros`,
      objetivo: "Você sabe quais assuntos erraram e por quê.",
      verificacao: "Os erros foram de conteúdo ou de pegadinha? Separe os dois.",
      recurso: { tipo: "revisao", rota: "/revisao" },
    },
    {
      tipo: "gravar",
      titulo: "Gravar — frases dos erros",
      objetivo: "Você grava as frases dos pares que erraram no simulado.",
      verificacao: "Diga as frases sem olhar.",
      recurso: { tipo: "revisao", rota: "/revisao" },
    },
  ];
}

const BLOCOS_VESPERA: BlocoSpec[] = [
  {
    tipo: "aprender",
    titulo: "Véspera — conferir os documentos",
    objetivo: "Cartão impresso, caneta azul ou preta de material transparente e documento original com foto.",
    verificacao: "Os 3 itens estão prontos?",
    recurso: { tipo: "fora-do-app", rotulo: "Documentos e local da prova" },
  },
  {
    tipo: "praticar",
    titulo: "Véspera — ler as frases de gravar",
    objetivo: "Você relê as frases de gravar de todos os pares.",
    verificacao: "Você lembra as frases sem olhar?",
    recurso: { tipo: "revisao", rota: "/revisao" },
  },
  {
    tipo: "fixar",
    titulo: "Véspera — revisar só o Top 7 (5★ e 4★)",
    objetivo: "Você revê só o que mais cai. Nada de assunto novo.",
    verificacao: "Algum 5★ ainda falha? Revise só ele.",
    recurso: { tipo: "leis", materia: "Todas as matérias", rota: "/leis" },
  },
];

function blocosCargoCivil(focoRevisao: string, materiaCaderno: string): BlocoSpec[] {
  return [
    {
      tipo: "aprender",
      titulo: "Aprender — Direito Civil: leitura resumida",
      objetivo: "Você sabe os assuntos de Direito Civil que caem na prova de Oficial.",
      verificacao: "Quais são os 3 assuntos de Civil que você leu hoje?",
      recurso: { tipo: "leis", materia: "Direito Civil", rota: "/leis" },
      cargo: "OFICIAL",
    },
    {
      tipo: "aprender",
      titulo: `Aprender — Revisão: ${focoRevisao}`,
      objetivo: `Você revê os assuntos que mais errou em ${focoRevisao}.`,
      verificacao: "Quais erros se repetiram?",
      recurso: { tipo: "revisao", rota: "/revisao" },
      cargo: "ESCREVENTE",
    },
    {
      tipo: "praticar",
      titulo: "Praticar — Direito Civil: questões do banco",
      objetivo: "Você pratica Civil com as questões do banco, filtrando a matéria.",
      verificacao: "Quantas você acertou?",
      recurso: { tipo: "caderno", materia: "Direito Civil", rota: "/questoes" },
      cargo: "OFICIAL",
    },
    {
      tipo: "praticar",
      titulo: `Praticar — refazer os erros de ${focoRevisao}`,
      objetivo: "Você acerta, na segunda vez, as questões que errou.",
      verificacao: "Você acertou as que refez?",
      recurso: { tipo: "revisao", rota: "/revisao" },
      cargo: "ESCREVENTE",
    },
    {
      tipo: "fixar",
      titulo: `Fixar — Caderno Muse: ${materiaCaderno} (10 questões)`,
      objetivo: "Você fixa com 10 questões seguidas, sem consulta.",
      verificacao: "Quantas você acertou?",
      recurso: { tipo: "caderno", materia: materiaCaderno, rota: "/questoes" },
    },
    {
      tipo: "gravar",
      titulo: "Gravar — revisão + frases",
      objetivo: "Você grava as frases dos pares da semana.",
      verificacao: "Diga as frases de gravar sem olhar.",
      recurso: { tipo: "revisao", rota: "/revisao" },
    },
  ];
}

function blocosCargoLegEspecial(): BlocoSpec[] {
  return [
    {
      tipo: "aprender",
      titulo: "Aprender — Legislação Especial: leitura resumida",
      objetivo: "Você sabe os assuntos de Legislação Especial que caem na prova de Oficial.",
      verificacao: "Quais são os 3 assuntos que você leu hoje?",
      recurso: { tipo: "leis", materia: "Legislação Especial", rota: "/leis" },
      cargo: "OFICIAL",
    },
    {
      tipo: "aprender",
      titulo: "Aprender — Revisão: Constitucional e Penal",
      objetivo: "Você revê os assuntos que mais errou em Constitucional e Penal.",
      verificacao: "Quais erros se repetiram?",
      recurso: { tipo: "revisao", rota: "/revisao" },
      cargo: "ESCREVENTE",
    },
    {
      tipo: "praticar",
      titulo: "Praticar — Legislação Especial: questões do banco",
      objetivo: "Você pratica com as questões do banco, filtrando a matéria.",
      verificacao: "Quantas você acertou?",
      recurso: { tipo: "caderno", materia: "Legislação Especial", rota: "/questoes" },
      cargo: "OFICIAL",
    },
    {
      tipo: "praticar",
      titulo: "Praticar — refazer os erros de Constitucional e Penal",
      objetivo: "Você acerta, na segunda vez, as questões que errou.",
      verificacao: "Você acertou as que refez?",
      recurso: { tipo: "revisao", rota: "/revisao" },
      cargo: "ESCREVENTE",
    },
    {
      tipo: "fixar",
      titulo: "Fixar — Caderno Muse: Direito Constitucional (10 questões)",
      objetivo: "Você fixa com 10 questões seguidas, sem consulta.",
      verificacao: "Quantas você acertou?",
      recurso: { tipo: "caderno", materia: "Direito Constitucional", rota: "/questoes" },
    },
    {
      tipo: "gravar",
      titulo: "Gravar — revisão + frases",
      objetivo: "Você grava as frases dos pares da semana.",
      verificacao: "Diga as frases de gravar sem olhar.",
      recurso: { tipo: "revisao", rota: "/revisao" },
    },
  ];
}

type EspecSemana = {
  numero: number;
  faseId: FaseId;
  titulo: string;
  inicio: string;
  foco: string;
  dias: DiaSpec[];
};

const ESPEC_SEMANAS: EspecSemana[] = [
  {
    numero: 0,
    faseId: "decisao",
    titulo: "Semana 0 — Decisão",
    inicio: "2026-12-09",
    foco: "Aquecimento: Interpretação, Constitucional, Improbidade e Crase",
    dias: [
      {
        d: "especial",
        titulo: "Decisão — cargo escolhido: Escrevente",
        blocos: [
          /*
           * Limpeza de 09/12/2026, pedido do dono: o cargo já está
           * escolhido e a trilha já mostra isso no topo, na direção e
           * no Fluxo — o dia 1 não pergunta mais o cargo nem ocupa um
           * bloco com ele. Começa direto no estudo: a aula
           * "Interpretação de Textos: a tese do autor" (aula-amostra,
           * do Par 1) e as questões do Par 1. Os ids dos blocos não mudam
           * (2026-12-09-A/B), então o progresso já marcado não se perde.
           * Remoção de 09/12/2026, pedido do dono: a taxa de inscrição
           * não aparece mais no aplicativo — os dias 10/12 e 11/12
           * viraram dias normais de estudo (Constitucional e
           * Improbidade), e os prazos seguem só nos lembretes do chat.
           */
          {
            tipo: "aprender",
            titulo: "Aprender — Interpretação de Textos: a tese do autor",
            objetivo:
              "Você ouve e lê a aula e explica, com suas palavras, qual é a tese do autor do texto.",
            verificacao: "Qual é a tese do autor? Diga com suas palavras, sem olhar.",
            recurso: { tipo: "pares", deck: "fase1", parId: 1, rota: "/questoes" },
          },
          {
            tipo: "praticar",
            titulo: "Praticar — questões do Par 1 em 3 versões",
            objetivo:
              "Você acerta a original e as 2 variantes de cada questão, dizendo a peladinha de cada uma.",
            verificacao: "Qual foi a peladinha da questão que você errou? Onde você deveria ter olhado?",
            recurso: { tipo: "pares", deck: "fase1", parId: 1, rota: "/questoes" },
          },
          {
            tipo: "fixar",
            titulo: "Caderno Muse: Direito Administrativo (10 questões)",
            objetivo: "Você aquece com 10 questões de Administrativo.",
            verificacao: "Quantas você acertou?",
            recurso: { tipo: "caderno", materia: "Direito Administrativo", rota: "/questoes" },
          },
          {
            tipo: "gravar",
            titulo: "Gravar — revisão",
            objetivo: "Você revê o que fez hoje.",
            verificacao: "O que você errou hoje? Onde deveria ter olhado?",
            recurso: { tipo: "revisao", rota: "/revisao" },
          },
        ],
      },
      {
        d: "especial",
        titulo: "Aquecimento — Direito Constitucional",
        materia: "Direito Constitucional",
        blocos: [
          {
            tipo: "aprender",
            titulo: "Ler o art. 5º da CF (remédios)",
            objetivo: "Você sabe os 4 remédios constitucionais.",
            verificacao: "Diga os 4 remédios sem olhar.",
            recurso: { tipo: "leis", materia: "Direito Constitucional", rota: "/leis" },
          },
          {
            tipo: "praticar",
            titulo: "Caderno Muse: Direito Constitucional (10 questões)",
            objetivo: "Você aquece com 10 questões de Constitucional.",
            verificacao: "Quantas você acertou?",
            recurso: { tipo: "caderno", materia: "Direito Constitucional", rota: "/questoes" },
          },
          {
            tipo: "fixar",
            titulo: "Fixar — \"Existe ou é inventado?\": Remédios constitucionais",
            objetivo: "Você grava o que é real e o que a banca inventou neste assunto taxativo.",
            verificacao: "Qual item você marcou errado? O que o artigo diz, escrito?",
            recurso: { tipo: "existe", rodadaId: "vunesp-remedios-constitucionais-art5", rota: "/questoes" },
          },
          {
            tipo: "gravar",
            titulo: "Gravar — revisão",
            objetivo: "Você revê o que fez hoje.",
            verificacao: "O que você errou hoje? Onde deveria ter olhado?",
            recurso: { tipo: "revisao", rota: "/revisao" },
          },
        ],
      },
      {
        d: "especial",
        titulo: "Aquecimento — Improbidade",
        materia: "Direito Administrativo",
        blocos: [
          {
            tipo: "aprender",
            titulo: "Ler a Improbidade, arts. 9º e 11",
            objetivo: "Você sabe: art. 9º enriquece, art. 10 lesa o erário, art. 11 fere princípios.",
            verificacao: "Diga a frase sem olhar.",
            recurso: { tipo: "leis", materia: "Direito Administrativo", rota: "/leis" },
          },
          {
            tipo: "praticar",
            titulo: "Caderno Muse: Direito Administrativo (10 questões)",
            objetivo: "Você aquece com 10 questões de Administrativo.",
            verificacao: "Quantas você acertou?",
            recurso: { tipo: "caderno", materia: "Direito Administrativo", rota: "/questoes" },
          },
          {
            tipo: "fixar",
            titulo: "Caderno Muse: Direito Constitucional (10 questões)",
            objetivo: "Você fixa o assunto de ontem com 10 questões seguidas.",
            verificacao: "Quantas você acertou? As que errou voltam amanhã na revisão.",
            recurso: { tipo: "caderno", materia: "Direito Constitucional", rota: "/questoes" },
          },
          {
            tipo: "gravar",
            titulo: "Gravar — revisão",
            objetivo: "Você revê o que fez hoje.",
            verificacao: "O que você errou hoje? Onde deveria ter olhado?",
            recurso: { tipo: "revisao", rota: "/revisao" },
          },
        ],
      },
      {
        d: "especial",
        titulo: "Aquecimento — Crase",
        blocos: [
          {
            tipo: "aprender",
            titulo: "Ler a Crase (Top 7 de Português)",
            objetivo: "Você sabe quando o 'à' é obrigatório, proibido ou facultativo.",
            verificacao: "Diga um caso de cada um sem olhar.",
            recurso: { tipo: "leis", materia: "Língua Portuguesa", rota: "/leis" },
          },
          {
            tipo: "praticar",
            titulo: "Caderno Muse: Língua Portuguesa (10 questões)",
            objetivo: "Você aquece com 10 questões de Português.",
            verificacao: "Quantas você acertou?",
            recurso: { tipo: "caderno", materia: "Língua Portuguesa", rota: "/questoes" },
          },
          {
            tipo: "fixar",
            titulo: "Caderno Muse: Noções de Informática (10 questões)",
            objetivo: "Você aquece com 10 questões de Informática.",
            verificacao: "Quantas você acertou?",
            recurso: { tipo: "caderno", materia: "Noções de Informática", rota: "/questoes" },
          },
          {
            tipo: "gravar",
            titulo: "Gravar — revisão",
            objetivo: "Você revê o que fez hoje.",
            verificacao: "O que você errou hoje? Onde deveria ter olhado?",
            recurso: { tipo: "revisao", rota: "/revisao" },
          },
        ],
      },
      { d: "descanso" },
    ],
  },
  {
    numero: 1,
    faseId: "base",
    titulo: "Semana 1 — Língua Portuguesa I",
    inicio: "2026-12-14",
    foco: "Interpretação e Significação",
    dias: [
      { d: "pares", pares: [p("fase1", 1), p("fase1", 2)], materia: "Língua Portuguesa" },
      { d: "pares", pares: [p("fase1", 3), p("fase1", 4)], materia: "Língua Portuguesa" },
      { d: "pares", pares: [p("fase1", 5), p("fase1", 6)], materia: "Língua Portuguesa" },
      { d: "pares", pares: [p("fase1", 7), p("fase1", 8)], materia: "Língua Portuguesa" },
      { d: "revisao", materia: "Língua Portuguesa", foco: "Interpretação e Significação" },
      { d: "revisao", materia: "Língua Portuguesa", foco: "Revisão da semana + Atualidades" },
      { d: "descanso" },
    ],
  },
  {
    numero: 2,
    faseId: "base",
    titulo: "Semana 2 — Língua Portuguesa II",
    inicio: "2026-12-21",
    foco: "Crase, Regência e Sintaxe",
    dias: [
      { d: "pares", pares: [p("fase1", 9), p("fase1", 10)], materia: "Língua Portuguesa" },
      { d: "pares", pares: [p("fase1", 11), p("fase1", 12)], materia: "Língua Portuguesa" },
      { d: "pares", pares: [p("fase1", 13), p("fase1", 14)], materia: "Língua Portuguesa" },
      { d: "pares", pares: [p("fase1", 15), p("fase1", 16)], materia: "Língua Portuguesa" },
      { d: "revisao", materia: "Língua Portuguesa", foco: "Crase e regência" },
      { d: "revisao", materia: "Língua Portuguesa", foco: "Revisão da semana + Atualidades" },
      { d: "descanso" },
    ],
  },
  {
    numero: 3,
    faseId: "base",
    titulo: "Semana 3 — Constitucional e Administrativo",
    inicio: "2026-12-28",
    foco: "CF arts. 5º, 7º, 12 e 37–41 + Improbidade",
    dias: [
      { d: "pares", pares: [p("fase1", 17), p("fase1", 18)], materia: "Direito Constitucional e Direito Administrativo" },
      { d: "pares", pares: [p("fase1", 19), p("fase1", 20)], materia: "Direito Constitucional e Direito Administrativo" },
      { d: "pares", pares: [p("fase1", 21), p("fase1", 22)], materia: "Direito Constitucional e Direito Administrativo" },
      { d: "pares", pares: [p("fase1", 23), p("fase1", 24)], materia: "Direito Constitucional e Direito Administrativo" },
      { d: "pares", pares: [p("fase1", 25), p("fase1", 26)], materia: "Direito Constitucional e Direito Administrativo" },
      { d: "revisao", materia: "Direito Constitucional e Direito Administrativo", foco: "Constitucional e Administrativo" },
      { d: "descanso" },
    ],
  },
  {
    numero: 4,
    faseId: "base",
    titulo: "Semana 4 — Penal e Processo Penal",
    inicio: "2027-01-04",
    foco: "CP arts. 312–344 + CPP",
    dias: [
      { d: "pares", pares: [p("fase1", 27), p("fase1", 28)], materia: "Direito Penal e Direito Processual Penal" },
      { d: "pares", pares: [p("fase1", 29), p("fase1", 30)], materia: "Direito Penal e Direito Processual Penal" },
      { d: "pares", pares: [p("fase1", 31), p("fase1", 32)], materia: "Direito Penal e Direito Processual Penal" },
      { d: "pares", pares: [p("fase1", 33), p("fase1", 34)], materia: "Direito Penal e Direito Processual Penal" },
      { d: "pares", pares: [p("fase1", 35)], materia: "Direito Penal e Direito Processual Penal" },
      { d: "revisao", materia: "Direito Penal e Direito Processual Penal", foco: "Penal e Processo Penal" },
      { d: "descanso" },
    ],
  },
  {
    numero: 5,
    faseId: "base",
    titulo: "Semana 5 — Processo Civil, Legislação Interna e PcD",
    inicio: "2027-01-11",
    foco: "CPC + Lei 10.261/1968 + PcD",
    dias: [
      { d: "pares", pares: [p("fase1", 36), p("fase1", 37)], materia: "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência" },
      { d: "pares", pares: [p("fase1", 38), p("fase1", 39)], materia: "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência" },
      { d: "pares", pares: [p("fase1", 40), p("fase1", 41)], materia: "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência" },
      { d: "pares", pares: [p("fase1", 42), p("fase1", 43)], materia: "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência" },
      { d: "pares", pares: [p("fase1", 44), p("fase1", 45)], materia: "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência" },
      { d: "revisao", materia: "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência", foco: "Processo Civil, Legislação Interna e PcD" },
      { d: "descanso" },
    ],
  },
  {
    numero: 6,
    faseId: "base",
    titulo: "Semana 6 — Noções de Informática",
    inicio: "2027-01-18",
    foco: "Windows, Excel, Word, e-mail e Teams",
    dias: [
      { d: "pares", pares: [p("fase2", 1), p("fase2", 2)], materia: "Noções de Informática" },
      { d: "pares", pares: [p("fase2", 3), p("fase2", 4)], materia: "Noções de Informática" },
      { d: "pares", pares: [p("fase2", 5), p("fase2", 6)], materia: "Noções de Informática" },
      { d: "pares", pares: [p("fase2", 7), p("fase2", 8)], materia: "Noções de Informática" },
      { d: "pares", pares: [p("fase2", 9), p("fase2", 10)], materia: "Noções de Informática" },
      { d: "revisao", materia: "Noções de Informática", foco: "Informática" },
      { d: "descanso" },
    ],
  },
  {
    numero: 7,
    faseId: "aprofundamento",
    titulo: "Semana 7 — Raciocínio Lógico",
    inicio: "2027-01-25",
    foco: "Dedução, negação, Venn e sequências",
    dias: [
      { d: "pares", pares: [p("fase2", 11), p("fase2", 12)], materia: "Raciocínio Lógico" },
      { d: "pares", pares: [p("fase2", 13), p("fase2", 14)], materia: "Raciocínio Lógico" },
      { d: "pares", pares: [p("fase2", 15), p("fase2", 16)], materia: "Raciocínio Lógico" },
      { d: "pares", pares: [p("fase2", 17), p("fase2", 18)], materia: "Raciocínio Lógico" },
      { d: "revisao", materia: "Raciocínio Lógico", foco: "Raciocínio Lógico + erros da Fase 1" },
      { d: "discursiva" },
      { d: "descanso" },
    ],
  },
  {
    numero: 8,
    faseId: "aprofundamento",
    titulo: "Semana 8 — Matemática",
    inicio: "2027-02-01",
    foco: "Porcentagem, razão, média, equações e juros",
    dias: [
      { d: "pares", pares: [p("fase2", 19), p("fase2", 20)], materia: "Matemática" },
      { d: "pares", pares: [p("fase2", 21), p("fase2", 22)], materia: "Matemática" },
      { d: "pares", pares: [p("fase2", 23), p("fase2", 24)], materia: "Matemática" },
      { d: "pares", pares: [p("fase2", 25), p("fase2", 26)], materia: "Matemática" },
      { d: "revisao", materia: "Matemática", foco: "Matemática + erros da Fase 1" },
      { d: "discursiva" },
      { d: "descanso" },
    ],
  },
  {
    numero: 9,
    faseId: "aprofundamento",
    titulo: "Semana 9 — Discursiva + matérias do Oficial",
    inicio: "2027-02-08",
    foco: "Discursiva e, para Oficial, Civil e Legislação Especial",
    dias: [
      { d: "discursiva" },
      {
        d: "cargo",
        titulo: "Direito Civil / Revisão de Português e Administrativo",
        materia: "Direito Civil",
        blocos: blocosCargoCivil("Português e Administrativo", "Direito Administrativo"),
      },
      {
        d: "cargo",
        titulo: "Legislação Especial / Revisão de Constitucional e Penal",
        materia: "Legislação Especial",
        blocos: blocosCargoLegEspecial(),
      },
      {
        d: "cargo",
        titulo: "Direito Civil (2ª parte) / Revisão de Processo Penal e Civil",
        materia: "Direito Civil",
        blocos: blocosCargoCivil("Processo Penal e Processo Civil", "Direito Processual Civil"),
      },
      { d: "revisao", materia: "Todas as matérias", foco: "Top 7 — revisão geral" },
      { d: "revisao", materia: "Atualidades", foco: "Atualidades + Caderno Muse" },
      { d: "descanso" },
    ],
  },
  {
    numero: 10,
    faseId: "aprofundamento",
    titulo: "Semana 10 — Revisão dos erros + Simulado 1",
    inicio: "2027-02-15",
    foco: "Refazer tudo que errou e o Simulado 1 no sábado",
    dias: [
      { d: "revisao", materia: "Língua Portuguesa", foco: "Erros de Português e Administrativo" },
      { d: "revisao", materia: "Direito Constitucional", foco: "Erros de Constitucional e Penal" },
      { d: "revisao", materia: "Direito Processual Penal", foco: "Erros de Processo Penal e Processo Civil" },
      { d: "revisao", materia: "Noções de Informática", foco: "Erros de Informática, RL e Matemática" },
      { d: "revisao", materia: "Legislação Interna", foco: "Erros de Legislação Interna e PcD + Atualidades" },
      {
        d: "especial",
        titulo: "Simulado 1 — 80 questões em ~5h45",
        nota: "Hoje o simulado substitui o dia de 2h. Sem consulta, com cronômetro corrido de ~5h45. Corrija amanhã ou na segunda.",
        blocos: blocosSimulado(1),
      },
      { d: "descanso" },
    ],
  },
  {
    numero: 11,
    faseId: "reta-final",
    titulo: "Semana 11 — Top 7 + Simulado 2",
    inicio: "2027-02-22",
    foco: "Correção do Simulado 1 e revisão só do Top 7",
    dias: [
      { d: "revisao", materia: "Todas as matérias", foco: "Correção do Simulado 1 — erros anotados" },
      { d: "revisao", materia: "Língua Portuguesa", foco: "Top 7 — Português (5★ e 4★)" },
      { d: "revisao", materia: "Direito Administrativo", foco: "Top 7 — Administrativo e Constitucional (5★ e 4★)" },
      { d: "revisao", materia: "Direito Penal", foco: "Top 7 — Penal, Processo Penal e Processo Civil (5★ e 4★)" },
      { d: "revisao", materia: "Noções de Informática", foco: "Top 7 — Informática, RL, Matemática e PcD (5★ e 4★)" },
      {
        d: "especial",
        titulo: "Simulado 2 — 80 questões em ~5h45",
        nota: "Hoje o simulado substitui o dia de 2h. Sem consulta, com cronômetro corrido de ~5h45.",
        blocos: blocosSimulado(2),
      },
      { d: "descanso" },
    ],
  },
  {
    numero: 12,
    faseId: "reta-final",
    titulo: "Semana 12 — Erros dos simulados + Simulado 3",
    inicio: "2027-03-01",
    foco: "Revisão dos erros dos 2 simulados",
    dias: [
      { d: "revisao", materia: "Todas as matérias", foco: "Correção do Simulado 2" },
      { d: "revisao", materia: "Língua Portuguesa", foco: "Erros dos simulados — Português e Direito" },
      { d: "revisao", materia: "Noções de Informática", foco: "Erros dos simulados — Exatas e Informática" },
      { d: "revisao", materia: "Todas as matérias", foco: "Top 7 — revisão geral (5★ e 4★)" },
      { d: "revisao", materia: "Todas as matérias", foco: "Frases de gravar de todos os pares" },
      {
        d: "especial",
        titulo: "Simulado 3 — 80 questões em ~5h45",
        nota: "Hoje o simulado substitui o dia de 2h. Sem consulta, com cronômetro corrido de ~5h45.",
        blocos: blocosSimulado(3),
      },
      {
        d: "descanso",
        nota: "Hoje é a prova da PC PE (Agente/Escrivão), se o senhor se inscreveu.",
      },
    ],
  },
  {
    numero: 13,
    faseId: "reta-final",
    titulo: "Semana 13 — Última semana (leve)",
    inicio: "2027-03-08",
    foco: "Só revisão. Nada de assunto novo.",
    dias: [
      { d: "revisao", materia: "Todas as matérias", foco: "Correção do Simulado 3" },
      { d: "revisao", materia: "Todas as matérias", foco: "Top 7 — só 5★ e 4★ (nada novo)" },
      { d: "revisao", materia: "Todas as matérias", foco: "Frases de gravar — todos os pares" },
      { d: "revisao", materia: "Todas as matérias", foco: "Erros que mais se repetem" },
      { d: "revisao", materia: "Todas as matérias", foco: "Revisão leve + frases" },
      {
        d: "especial",
        titulo: "Véspera da prova — descanso",
        nota: "Amanhã é a prova. Durma cedo.",
        blocos: BLOCOS_VESPERA,
      },
      {
        d: "especial",
        titulo: "Prova do TJ SP — 14/03/2027",
        nota: "Prova à tarde: 70 questões + discursiva, 5h. Responda direto, citando o artigo. Boa prova!",
        blocos: [],
      },
    ],
  },
];

function construirDia(spec: DiaSpec, data: string, semana: number, faseId: FaseId): DiaPlano {
  switch (spec.d) {
    case "pares":
      return diaPares(data, semana, faseId, spec.pares, spec.materia);
    case "revisao":
      return diaRevisao(data, semana, faseId, spec.materia, spec.foco);
    case "discursiva":
      return diaDiscursiva(data, semana, faseId);
    case "descanso":
      return diaDescanso(data, semana, faseId, spec.nota);
    case "cargo":
      return {
        data,
        tipo: "estudo",
        titulo: spec.titulo,
        materia: spec.materia,
        faseId,
        semana,
        blocos: spec.blocos.map((b, i) => montarBloco(data, i, b)),
      };
    case "especial":
      return diaEspecial(data, semana, faseId, spec.titulo, spec.blocos, spec.nota, spec.materia);
  }
}

/** As 14 semanas do plano, com todos os dias montados. */
export const SEMANAS_PLANO: SemanaPlano[] = ESPEC_SEMANAS.map((s) => {
  const dias = s.dias.map((spec, i) => construirDia(spec, somarDiasIso(s.inicio, i), s.numero, s.faseId));
  return {
    numero: s.numero,
    faseId: s.faseId,
    titulo: s.titulo,
    inicio: s.inicio,
    fim: dias[dias.length - 1]!.data,
    foco: s.foco,
    dias,
  };
});

/** Todos os dias do plano, em ordem (09/12/2026 → 14/03/2027). */
export const DIAS_PLANO: DiaPlano[] = SEMANAS_PLANO.flatMap((s) => s.dias);

/* ------------------------------------------------------------------ */
/* Consulta                                                            */
/* ------------------------------------------------------------------ */

export function planoDia(dataIso: string): DiaPlano | undefined {
  return DIAS_PLANO.find((d) => d.data === dataIso);
}

export function semanaDoDia(dataIso: string): SemanaPlano | undefined {
  return SEMANAS_PLANO.find((s) => s.dias.some((d) => d.data === dataIso));
}

export function faseDoDia(dataIso: string): FasePlano | undefined {
  const semana = semanaDoDia(dataIso);
  return semana ? FASES_PLANO.find((f) => f.id === semana.faseId) : undefined;
}

/** O número do dia no plano (09/12/2026 = dia 1) — undefined fora do período. */
export function numeroDoDia(dataIso: string): number | undefined {
  const indice = DIAS_PLANO.findIndex((d) => d.data === dataIso);
  return indice === -1 ? undefined : indice + 1;
}

/** "Par 3 — Significação Contextual: ..." — só o que existe nos dados. */
export function tituloDoPar(ref: ParRef): string {
  const par = parDeRef(ref);
  return par ? `Par ${par.id} — ${par.titulo}` : `Par ${ref.parId}`;
}

/** O cargo ativo do edital ("Escrevente Técnico Judiciário" etc.) no plano. */
export function cargoPlanoDoCargoAtivo(cargoAtivo: string | undefined): CargoPlano | undefined {
  const c = (cargoAtivo ?? "").trim().toLowerCase();
  if (c.includes("escrevente")) return "ESCREVENTE";
  if (c.includes("oficial")) return "OFICIAL";
  return undefined;
}

/** Blocos do dia que valem para o cargo (sem cargo, mostra todos, com o selo). */
export function blocosDoDia(dia: DiaPlano, cargo?: CargoPlano): BlocoPlano[] {
  if (!cargo) return dia.blocos;
  return dia.blocos.filter((b) => !b.cargo || b.cargo === cargo);
}

/** Onde o bloco manda o senhor, escrito como aparece no app. */
export function rotuloRecurso(recurso: RecursoPlano): string {
  switch (recurso.tipo) {
    case "pares": {
      const par = parDeRef({ deck: recurso.deck, parId: recurso.parId });
      const deck = recurso.deck === "fase1" ? "Fase 1" : "Fase 2";
      return par
        ? `Treinar → Questões → Prova em pares — ${deck}, Par ${par.id}: ${par.titulo}`
        : `Treinar → Questões → Prova em pares — ${deck}, Par ${recurso.parId}`;
    }
    case "existe": {
      const rodada = RODADAS_EXISTE_OU_INVENTADO.find((r) => r.id === recurso.rodadaId);
      return rodada
        ? `Treinar → Questões → "Existe ou é inventado?": ${rodada.assunto}`
        : `Treinar → Questões → "Existe ou é inventado?"`;
    }
    case "caderno":
      return `Treinar → Questões → Caderno Muse — ${recurso.materia}`;
    case "revisao":
      return "Revisar → fila do dia (filtro VUNESP)";
    case "leis":
      return `Leis — ${recurso.materia}`;
    case "redacao":
      return "Redação — esboço, guias e checklist";
    case "prova":
      return "Treinar → Prova — prova de 20 questões";
    case "simulado":
      return `Treinar → Prova → Simulado ${recurso.numero} — 80 questões`;
    case "trilha":
      return "Hoje → Detalhamento do edital";
    case "fora-do-app":
      return recurso.rotulo;
  }
}

/**
 * Parâmetros do endereço que o botão "Abrir" leva junto para o destino —
 * o destino aplica depois de carregar (o mesmo padrão do botão
 * "Ir para questões" do Detalhamento, decisão do dono, 07/12/2026:
 * "tem que ser feita em todos esses links"). Sem isso o botão abria só
 * a seção, sem o par, a rodada ou a matéria certa. Tudo indefinido
 * quando o recurso não tem destino específico.
 */
export function buscaDoRecurso(
  recurso: RecursoPlano,
): { materia: string | undefined; assunto: string | undefined; par: string | undefined; rodada: string | undefined; secao: string | undefined } {
  const vazio = { materia: undefined, assunto: undefined, par: undefined, rodada: undefined, secao: undefined };
  switch (recurso.tipo) {
    case "pares":
      return { ...vazio, par: `${recurso.deck}:${recurso.parId}` };
    case "existe": {
      const rodada = RODADAS_EXISTE_OU_INVENTADO.find((r) => r.id === recurso.rodadaId);
      return rodada
        ? { materia: rodada.materia, assunto: rodada.assunto, rodada: rodada.id, par: undefined, secao: undefined }
        : vazio;
    }
    case "caderno":
    case "leis":
      return { ...vazio, materia: recurso.materia };
    default:
      return vazio;
  }
}

/** A letra do bloco (A, B, C ou D) — o sufixo do id ("2026-12-14-A"). */
export function letraDoBloco(bloco: BlocoPlano): string {
  return bloco.id.slice(-1);
}

/**
 * O destino dentro do app para onde o botão "Abrir" do bloco leva —
 * rota + parâmetros do endereço, no mesmo padrão do botão. `null`
 * quando o recurso não tem destino dentro do app ("fora-do-app"):
 * quem chama decide o que fazer (pular o bloco, mostrar só o rótulo).
 * "trilha" volta com `irParaDetalhamento`: o destino é a seção
 * Detalhamento da mesma tela Hoje — rolar até ela, em vez de trocar
 * de rota (que recarregaria a mesma página sem mudar nada).
 */
export type DestinoRecurso = {
  rota: "/questoes" | "/leis" | "/revisao" | "/redacao" | "/prova-interativa" | "/trilha";
  /**
   * Parâmetros do endereço, quando o destino precisa deles — as chaves
   * que as rotas aceitam (o mesmo formato do botão "Abrir").
   */
  search?: {
    assunto?: string | undefined;
    materia?: string | undefined;
    parte?: ParteLeitura | undefined;
    n?: number;
    modo?: string;
    par?: string | undefined;
    rodada?: string | undefined;
  };
  irParaDetalhamento?: boolean;
};

export function destinoDoRecurso(recurso: RecursoPlano): DestinoRecurso | null {
  switch (recurso.tipo) {
    case "pares":
    case "existe":
    case "caderno":
      return { rota: "/questoes", search: buscaDoRecurso(recurso) };
    case "leis":
      return { rota: "/leis", search: { materia: recurso.materia, parte: parteDaMateria(recurso.materia) } };
    case "revisao":
      return { rota: "/revisao" };
    case "redacao":
      return { rota: "/redacao" };
    case "prova":
      return { rota: "/prova-interativa" };
    case "simulado":
      return { rota: "/prova-interativa", search: { modo: "simulado", n: recurso.numero } };
    case "trilha":
      return { rota: "/trilha", irParaDetalhamento: true };
    case "fora-do-app":
      return null;
  }
}

/**
 * O bloco para retomar o estudo: o próximo bloco não feito do dia, com
 * destino dentro do app. Se todos já foram feitos, o último bloco
 * marcado (com destino). Sem bloco com destino, `undefined` — quem
 * chama usa o fallback antigo. Puro: dá para testar sem o app.
 */
export function proximoBlocoParaRetomar(
  dia: DiaPlano,
  concluidos: ConcluidosPlano,
  cargo?: CargoPlano,
): BlocoPlano | undefined {
  const blocos = blocosDoDia(dia, cargo);
  const feitos = concluidos[dia.data] ?? [];
  const comDestino = (b: BlocoPlano) => destinoDoRecurso(b.recurso) !== null;
  const proximo = blocos.find((b) => !feitos.includes(b.id) && comDestino(b));
  if (proximo) return proximo;
  return [...blocos].reverse().find((b) => feitos.includes(b.id) && comDestino(b));
}

/* ------------------------------------------------------------------ */
/* Progresso                                                           */
/* ------------------------------------------------------------------ */

export function progressoDia(
  dia: DiaPlano,
  concluidos: ConcluidosPlano,
  cargo?: CargoPlano,
): { feitas: number; total: number } {
  const blocos = blocosDoDia(dia, cargo);
  const feitos = concluidos[dia.data] ?? [];
  return { feitas: blocos.filter((b) => feitos.includes(b.id)).length, total: blocos.length };
}

export function diaConcluido(dia: DiaPlano, concluidos: ConcluidosPlano, cargo?: CargoPlano): boolean {
  const { feitas, total } = progressoDia(dia, concluidos, cargo);
  return total > 0 && feitas === total;
}

export function progressoSemana(
  semana: SemanaPlano,
  concluidos: ConcluidosPlano,
  cargo?: CargoPlano,
): { diasFeitos: number; diasTotal: number; blocosFeitos: number; blocosTotal: number } {
  let diasFeitos = 0;
  let diasTotal = 0;
  let blocosFeitos = 0;
  let blocosTotal = 0;
  for (const dia of semana.dias) {
    if (dia.tipo === "descanso") continue;
    const p = progressoDia(dia, concluidos, cargo);
    if (p.total === 0) continue;
    diasTotal += 1;
    blocosFeitos += p.feitas;
    blocosTotal += p.total;
    if (p.feitas === p.total) diasFeitos += 1;
  }
  return { diasFeitos, diasTotal, blocosFeitos, blocosTotal };
}

/* ------------------------------------------------------------------ */
/* Blocos feitos (só no aparelho, como trilha e tempo de estudo)       */
/* ------------------------------------------------------------------ */

export type ConcluidosPlano = Record<string, string[]>;

/** Puro: marca/desmarca um bloco no mapa de concluídos. */
export function alternarEm(
  concluidos: ConcluidosPlano,
  data: string,
  blocoId: string,
): ConcluidosPlano {
  const lista = concluidos[data] ?? [];
  const feitos = lista.includes(blocoId)
    ? lista.filter((id) => id !== blocoId)
    : [...lista, blocoId];
  if (feitos.length === 0) {
    const { [data]: _removido, ...resto } = concluidos;
    return resto;
  }
  return { ...concluidos, [data]: feitos };
}

/**
 * Finalizar estudo (botão vermelho, decisão do dono, 09/12/2026):
 * marca o estudo do dia como feito — todos os blocos do dia (os que
 * valem para o cargo) entram no mesmo registro de concluídos que o
 * "Continuar de onde parou" e o Painel usam. Tocar de novo desmarca
 * todos os blocos do dia. Dia sem bloco (descanso, dia da prova) não
 * muda nada — quem chama mostra o botão desativado nesses dias.
 */
export function alternarDiaEm(
  concluidos: ConcluidosPlano,
  dia: DiaPlano,
  cargo?: CargoPlano,
): ConcluidosPlano {
  const ids = blocosDoDia(dia, cargo).map((b) => b.id);
  if (ids.length === 0) return concluidos;
  if (diaConcluido(dia, concluidos, cargo)) {
    const feitos = (concluidos[dia.data] ?? []).filter((id) => !ids.includes(id));
    if (feitos.length === 0) {
      const { [dia.data]: _removido, ...resto } = concluidos;
      return resto;
    }
    return { ...concluidos, [dia.data]: feitos };
  }
  const feitos = Array.from(new Set([...(concluidos[dia.data] ?? []), ...ids]));
  return { ...concluidos, [dia.data]: feitos };
}

/** Data do reset do estudo (09/12/2026, pedido do dono): a contagem recomeça hoje à noite. */
export const RESET_PLANO_DATA = "2026-12-09";
export const CHAVE_RESET_PLANO = "concurseiro:plano-vunesp:reset-2026-12-09";

/** Puro: descarta os blocos feitos antes do reset (07 e 08/12/2026). */
export function descartarConcluidosAntesDoReset(concluidos: ConcluidosPlano): ConcluidosPlano {
  const limpo: ConcluidosPlano = {};
  for (const [data, ids] of Object.entries(concluidos)) {
    if (data >= RESET_PLANO_DATA) limpo[data] = ids;
  }
  return limpo;
}

/**
 * Migração de uso único: na primeira leitura após o reset, apaga do
 * aparelho os blocos feitos antes de 09/12/2026 e marca o reset como
 * feito, para não apagar o que o senhor fizer depois. Não dispara o
 * evento do plano: é só limpeza, a tela relê no próximo ciclo.
 */
function aplicarResetConcluidos() {
  if (typeof window === "undefined") return;
  try {
    if (window.localStorage.getItem(CHAVE_RESET_PLANO)) return;
    const raw = window.localStorage.getItem(CHAVE_PLANO_VUNESP);
    if (raw) {
      const bruto = JSON.parse(raw) as unknown;
      if (bruto && typeof bruto === "object") {
        window.localStorage.setItem(
          CHAVE_PLANO_VUNESP,
          JSON.stringify(descartarConcluidosAntesDoReset(bruto as ConcluidosPlano)),
        );
      }
    }
    window.localStorage.setItem(CHAVE_RESET_PLANO, "1");
  } catch {
    // Sem armazenamento, não há nada para resetar.
  }
}

export function lerConcluidosPlano(): ConcluidosPlano {
  aplicarResetConcluidos();
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(CHAVE_PLANO_VUNESP);
    if (!raw) return {};
    const bruto = JSON.parse(raw) as unknown;
    if (!bruto || typeof bruto !== "object") return {};
    const limpo: ConcluidosPlano = {};
    for (const [data, ids] of Object.entries(bruto as Record<string, unknown>)) {
      if (Array.isArray(ids)) {
        limpo[data] = ids.filter((id): id is string => typeof id === "string");
      }
    }
    return limpo;
  } catch {
    return {};
  }
}

export function salvarConcluidosPlano(valor: ConcluidosPlano) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CHAVE_PLANO_VUNESP, JSON.stringify(valor));
  window.dispatchEvent(new Event(EVENTO_PLANO_VUNESP));
}

export function alternarBlocoPlano(data: string, blocoId: string): ConcluidosPlano {
  const novo = alternarEm(lerConcluidosPlano(), data, blocoId);
  salvarConcluidosPlano(novo);
  return novo;
}

/** Marca/desmarca o estudo do dia inteiro (botão "Finalizar estudo"). */
export function alternarDiaPlano(dia: DiaPlano, cargo?: CargoPlano): ConcluidosPlano {
  const novo = alternarDiaEm(lerConcluidosPlano(), dia, cargo);
  salvarConcluidosPlano(novo);
  return novo;
}

/** Hook de leitura/escrita dos blocos feitos (só lê, como useTempoEstudo). */
export function usePlanoVunesp() {
  const [concluidos, setConcluidos] = useState<ConcluidosPlano>(() => lerConcluidosPlano());

  useEffect(() => {
    const atualizar = () => setConcluidos(lerConcluidosPlano());
    window.addEventListener(EVENTO_PLANO_VUNESP, atualizar);
    return () => window.removeEventListener(EVENTO_PLANO_VUNESP, atualizar);
  }, []);

  return {
    concluidos,
    alternar: (data: string, blocoId: string) => setConcluidos(alternarBlocoPlano(data, blocoId)),
    alternarDia: (dia: DiaPlano, cargo?: CargoPlano) =>
      setConcluidos(alternarDiaPlano(dia, cargo)),
  };
}
