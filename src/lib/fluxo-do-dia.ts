import { paresDoFluxo } from "./direcao-plano";
import type { AulaVunesp } from "./aulas-vunesp";
import {
  PLANO_DATA_PROVA,
  diaDaSemanaIso,
  faseDoDia,
  planoDia,
  semanaDoDia,
  somarDiasIso,
  tituloDoPar,
  type BlocoPlano,
  type ConcluidosPlano,
  type DiaPlano,
  type RecursoPlano,
} from "./plano-vunesp";

/**
 * Fluxo do dia — botões específicos que direcionam (pedido do dono,
 * 13/12/2026): cada botão diz especificamente o que ele vai fazer
 * (assunto, número e título do Par do dia), o próprio botão leva à
 * seção certa (ancorada: leitura, insight ou questões do Par), e no
 * fim de cada seção de destino aparece "Terminei esta parte, ir
 * para a próxima →".
 *
 * Acréscimos do dono (13/12/2026):
 * 1. O passo 3 (Explicações) diz que ele lê a resposta da IA
 *    guardada, os artigos das leis e a regra de gramática do
 *    assunto do dia — com um botão para cada leitura.
 * 2. Fixação em 3 dias: as questões do assunto estudado num dia
 *    reaparecem 3 dias depois para resolução de fixação. Domingo
 *    de descanso não gera fixação nova; a que cairia no domingo
 *    aparece na segunda (o próximo dia de estudo).
 *
 * Puro: rótulos e destinos saem dos dados do plano do dia — nada
 * inventado. O passo 6 chama-se exatamente "Questões soltas"
 * (ordem do dono, 11/12/2026: não renomear).
 */

/** Para onde o botão leva. */
export type DestinoFluxo =
  /** Rola até um elemento da mesma tela Hoje (cartão da aula, resumo). */
  | { tipo: "rolar"; id: string }
  /**
   * Abre o recurso do plano (mesma lógica do botão "Abrir"); `secao`
   * ancora dentro do destino: "leitura" | "insight" | "questoes" do
   * Par, ou "soltas" (a lista de questões soltas).
   */
  | { tipo: "recurso"; recurso: RecursoPlano; secao?: string }
  /** Área "Respostas da IA para estudar" (Treinar → Padrões). */
  | { tipo: "respostas-ia" }
  /** Resumo do dia (Feedback) na tela Hoje, vindo de outra tela. */
  | { tipo: "feedback" }
  /** Só texto — não abre nada (ex.: dia sem Par). */
  | { tipo: "texto" };

export type PassoFluxo = {
  numero: number;
  /** Rótulo específico do botão: o que ele vai fazer, com o assunto do dia. */
  titulo: string;
  /** Título curto, para o botão "Terminei esta parte, ir para: ...". */
  tituloCurto: string;
  descricao: string;
  destino: DestinoFluxo;
  /** Leituras do passo 3 — um botão para cada uma. */
  subDestinos?: { rotulo: string; destino: DestinoFluxo }[];
  /** O bloco que decide se o passo está feito. */
  blocoFeito?: BlocoPlano;
  /** Quando true, o passo está feito quando o dia todo está feito. */
  feitoQuandoDiaConcluido?: boolean;
};

/** "Par 1 e Par 2" / "Par 7" — os números dos Pares do dia. */
function idsPares(dia: DiaPlano, aula: AulaVunesp | undefined): string {
  return paresDoFluxo(dia, aula)
    .map((r) => `Par ${r.parId}`)
    .join(" e ");
}

export function passosDoFluxo(
  dia: DiaPlano,
  blocos: BlocoPlano[],
  aula: AulaVunesp | undefined,
): PassoFluxo[] {
  const porTipo = (tipo: BlocoPlano["tipo"], indice: number): BlocoPlano =>
    blocos.find((b) => b.tipo === tipo) ?? blocos[indice] ?? blocos[0]!;
  const aprender = porTipo("aprender", 0);
  const praticar = porTipo("praticar", 1);
  const fixar = porTipo("fixar", 2);
  const gravar = porTipo("gravar", blocos.length - 1);

  const paresDoDia = paresDoFluxo(dia, aula);
  const materia = dia.materia ?? aula?.materia ?? "o assunto de hoje";
  const assunto = aula?.assunto ?? dia.titulo;
  const recursoPares: RecursoPlano | undefined =
    paresDoDia.length > 0
      ? { tipo: "pares", deck: paresDoDia[0]!.deck, parId: paresDoDia[0]!.parId, rota: "/questoes" }
      : undefined;
  const recursoLeis: RecursoPlano = blocos.find((b) => b.recurso.tipo === "leis")?.recurso ?? {
    tipo: "leis",
    materia,
    rota: "/leis",
  };
  const recursoSoltas: RecursoPlano =
    fixar.recurso.tipo === "caderno"
      ? fixar.recurso
      : { tipo: "caderno", materia, rota: "/questoes" };

  const rotuloPares = paresDoDia.map((r) => tituloDoPar(r)).join(" e ");
  const ids = idsPares(dia, aula);

  const passos: Omit<PassoFluxo, "numero">[] = [
    {
      titulo: `Ouvir a aula: ${assunto}`,
      tituloCurto: `Ouvir a aula de ${assunto}`,
      descricao: "Toque para ir ao cartão da aula e ouvir o áudio do assunto de hoje.",
      destino: { tipo: "rolar", id: "aula-do-dia" },
      blocoFeito: aprender,
    },
    {
      titulo:
        paresDoDia.length > 0
          ? `Ler o assunto: ${rotuloPares}`
          : `Ler o assunto: ${assunto}`,
      tituloCurto:
        paresDoDia.length > 0 ? `Ler o ${ids}` : `Ler o assunto ${assunto}`,
      descricao:
        paresDoDia.length > 0
          ? "Toque para abrir a leitura dos Pares: só o artigo cobrado e o insight."
          : aprender.titulo,
      destino: recursoPares
        ? { tipo: "recurso", recurso: recursoPares, secao: "leitura" }
        : { tipo: "recurso", recurso: aprender.recurso },
      blocoFeito: aprender,
    },
    {
      titulo: `Ler as explicações: resposta da IA guardada, artigos das leis e regra de gramática de ${assunto}`,
      tituloCurto: "Ler as explicações",
      descricao:
        "Leia as três explicações do assunto de hoje: a resposta da IA que o senhor guardou, os artigos das leis e a regra de gramática.",
      destino: { tipo: "rolar", id: "aula-do-dia" },
      subDestinos: [
        {
          rotulo: "Ler a resposta da IA guardada",
          destino: { tipo: "respostas-ia" },
        },
        {
          rotulo: `Ler os artigos das leis de ${materia}`,
          destino: { tipo: "recurso", recurso: recursoLeis },
        },
        {
          rotulo: `Ler a regra de gramática e a explicação de ${assunto}`,
          destino: { tipo: "rolar", id: "aula-do-dia" },
        },
      ],
      blocoFeito: aprender,
    },
    {
      titulo:
        paresDoDia.length > 0
          ? `Inside das questões: onde a banca troca o texto nos ${ids}`
          : `Inside das questões: onde a banca troca o texto em ${assunto}`,
      tituloCurto: "Inside das questões",
      descricao:
        "Toque para ir ao INSIGHT do Par: o local exato onde a banca troca o texto para confundir.",
      destino: recursoPares
        ? { tipo: "recurso", recurso: recursoPares, secao: "insight" }
        : { tipo: "recurso", recurso: praticar.recurso },
      blocoFeito: praticar,
    },
    {
      titulo:
        paresDoDia.length > 0
          ? `Resolver os ${ids}: as 2 questões parecidas de cada Par, em 3 versões`
          : "Pares do assunto de hoje",
      tituloCurto: paresDoDia.length > 0 ? `Resolver os ${ids}` : "Pares do assunto de hoje",
      descricao:
        paresDoDia.length > 0
          ? `Hoje: ${rotuloPares} — responda as 2 questões parecidas de cada Par e leia o "Para ler e gravar".`
          : "Hoje o plano não traz Par deste assunto — vá direto para as questões soltas abaixo.",
      destino: recursoPares
        ? { tipo: "recurso", recurso: recursoPares, secao: "questoes" }
        : { tipo: "texto" },
      blocoFeito: praticar,
    },
    {
      // Nome exato, ordem do dono (11/12/2026): não renomear.
      titulo: "Questões soltas",
      tituloCurto: "Questões soltas",
      descricao: `10 questões de ${materia} no Caderno Muse`,
      destino: { tipo: "recurso", recurso: recursoSoltas, secao: "soltas" },
      blocoFeito: fixar,
    },
    {
      titulo: `Ler a lei/regra do assunto: ${assunto} (${materia})`,
      tituloCurto: "Ler a lei/regra do assunto",
      descricao: "Toque para abrir as leis da matéria do dia, com atenção aos mais cobrados.",
      destino: { tipo: "recurso", recurso: recursoLeis },
      blocoFeito: gravar,
    },
    {
      titulo: "Feedback — resumo do dia: o que foi feito e a frase para gravar",
      tituloCurto: "Feedback — resumo do dia",
      descricao: "Toque para ver o resumo do dia com as partes importantes.",
      destino: { tipo: "rolar", id: "resumo-do-dia" },
      feitoQuandoDiaConcluido: true,
    },
  ];

  return passos.map((passo, i) => ({ ...passo, numero: i + 1 }));
}

/** "Terminei esta parte, ir para: Resolver os Par 1 e Par 2 →" */
export function rotuloProximaParte(passos: PassoFluxo[], numeroAtual: number): string | undefined {
  const proximo = passos.find((p) => p.numero === numeroAtual + 1);
  return proximo ? `Terminei esta parte, ir para: ${proximo.tituloCurto} →` : undefined;
}

/* ------------------------------------------------------------------ */
/* Fixação em 3 dias                                                   */
/* ------------------------------------------------------------------ */

export type FixacaoTresDias = {
  /** Dia em que o assunto foi estudado (YYYY-MM-DD). */
  dataOrigem: string;
  /** Assunto da fixação, como aparece no botão. */
  assunto: string;
  materia: string;
  /** Questões daquele assunto (Pares do dia de origem, ou Caderno Muse). */
  recurso: RecursoPlano;
  /**
   * true quando há bloco marcado como feito no dia de origem. Sem
   * marcação, a fixação vem do assunto do plano daquele dia — o
   * senhor pode ter estudado sem marcar; a marcação não é confiável
   * o bastante para esconder a fixação.
   */
  confirmado: boolean;
  /** Rótulo específico do botão. */
  titulo: string;
};

function fixacaoDoDiaOrigem(
  diaOrigem: DiaPlano,
  concluidos: ConcluidosPlano,
): FixacaoTresDias | undefined {
  if (diaOrigem.tipo === "descanso" || diaOrigem.blocos.length === 0) return undefined;
  const materia = diaOrigem.materia;
  const pares = diaOrigem.pares ?? [];
  let assunto: string;
  let recurso: RecursoPlano;
  if (pares.length > 0) {
    assunto = pares.map((r) => tituloDoPar(r)).join(" e ");
    recurso = { tipo: "pares", deck: pares[0]!.deck, parId: pares[0]!.parId, rota: "/questoes" };
  } else if (materia) {
    assunto = diaOrigem.titulo;
    recurso = { tipo: "caderno", materia, rota: "/questoes" };
  } else {
    return undefined;
  }
  return {
    dataOrigem: diaOrigem.data,
    assunto,
    materia: materia ?? assunto,
    recurso,
    confirmado: (concluidos[diaOrigem.data] ?? []).length > 0,
    titulo: `Fixação de 3 dias atrás: resolver de novo as questões de ${assunto}`,
  };
}

/**
 * As fixações que vencem no dia exibido: assunto estudado 3 dias
 * atrás. Domingo de descanso não gera fixação nova e não recebe
 * fixação — a que cairia no domingo (origem na quinta) aparece na
 * segunda, junto com a da sexta (origem 3 dias atrás da segunda).
 * Dia de descanso exibido: nenhuma fixação (a tela Hoje nem mostra
 * o fluxo nesse dia).
 */
export function fixacoesTresDias(
  dataExibida: string,
  concluidos: ConcluidosPlano = {},
): FixacaoTresDias[] {
  const dia = planoDia(dataExibida);
  if (!dia || dia.tipo === "descanso") return [];
  const origens = [somarDiasIso(dataExibida, -3)];
  // Segunda-feira recebe também a fixação que cairia no domingo
  // (assunto estudado na quinta, 4 dias atrás).
  if (diaDaSemanaIso(dataExibida) === 1) origens.push(somarDiasIso(dataExibida, -4));
  const fixacoes: FixacaoTresDias[] = [];
  for (const dataOrigem of origens) {
    if (diaDaSemanaIso(dataOrigem) === 0) continue; // domingo não gera fixação
    const diaOrigem = planoDia(dataOrigem);
    if (!diaOrigem) continue;
    const fixacao = fixacaoDoDiaOrigem(diaOrigem, concluidos);
    if (fixacao) fixacoes.push(fixacao);
  }
  // Mais antiga primeiro (a de quinta antes da de sexta, na segunda).
  return fixacoes.sort((a, b) => a.dataOrigem.localeCompare(b.dataOrigem));
}

/* ------------------------------------------------------------------ */
/* Rótulo atual do plano (sem data fixa vencida)                       */
/* ------------------------------------------------------------------ */

/** Dias de `dataIso` até a prova (14/03/2027); negativo depois dela. */
export function diasParaProva(dataIso: string): number {
  const dia = new Date(`${dataIso}T00:00:00`).getTime();
  const prova = new Date(`${PLANO_DATA_PROVA}T00:00:00`).getTime();
  return Math.round((prova - dia) / 86_400_000);
}

/**
 * O cabeçalho atual do plano, derivado da data — nunca a data do
 * reset (09/12/2026), que o dono achou desatualizada em 13/12/2026.
 * Ex.: "Plano VUNESP — Base · Semana 1 — Língua Portuguesa I ·
 * faltam 90 dias para a prova (14/03/2027)".
 */
export function rotuloAtualPlano(dataIso: string): string {
  const fase = faseDoDia(dataIso);
  const semana = semanaDoDia(dataIso);
  const nomeFase = fase ? fase.titulo.replace(/^Fase \d+ — /, "") : undefined;
  const dias = diasParaProva(dataIso);
  const contagem =
    dias > 1
      ? `faltam ${dias} dias para a prova (14/03/2027)`
      : dias === 1
        ? "falta 1 dia para a prova (14/03/2027)"
        : dias === 0
          ? "a prova é hoje (14/03/2027)"
          : "prova realizada em 14/03/2027";
  return ["Plano VUNESP", nomeFase, semana?.titulo, contagem].filter(Boolean).join(" · ");
}
