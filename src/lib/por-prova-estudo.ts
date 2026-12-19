/**
 * Tabela "Por prova" dos estudos novos (FCC/Cebraspe) na MESMA forma
 * da VUNESP (print Português, desenho aprovado em 14/12/2026):
 * Prova · Questão · Gab. mescladas (cargo + ano), Artigo/Assunto,
 * Comando da questão, O que foi cobrado e Alternativa correta, com
 * filtro por ano (Todas + só anos que existem) e ordem mais novas ⇄
 * mais antigas. Nada cortado sem aviso: a tela mostra o total e
 * "Mostrar mais" até a última linha de cada cargo do acervo.
 */
import { artigoDaQuestao } from "./artigos-cobrados-banca";
import { parteDaMateriaEstudo } from "./estrutura-estudo";

export type QuestaoPorProvaEstudo = {
  id: string;
  prova: string;
  ano: number;
  cargo: string;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
};

export type OrdemPorProvaEstudo = "decrescente" | "crescente";

/** Anos que existem nas questões, do mais novo para o mais antigo. */
export function anosPorProvaEstudo(questoes: QuestaoPorProvaEstudo[]): number[] {
  return [...new Set(questoes.map((q) => q.ano))].sort((a, b) => b - a);
}

/** Filtra por matéria e ano e ordena como na VUNESP (padrão: mais novas). */
export function filtrarOrdenarPorProvaEstudo(
  questoes: QuestaoPorProvaEstudo[],
  filtro: { materia: string; ano: number | null; ordem: OrdemPorProvaEstudo },
): QuestaoPorProvaEstudo[] {
  const sinal = filtro.ordem === "decrescente" ? -1 : 1;
  return questoes
    .filter((q) => filtro.materia === "Todas" || q.materia === filtro.materia)
    .filter((q) => filtro.ano === null || q.ano === filtro.ano)
    .slice()
    .sort(
      (a, b) =>
        sinal * (a.ano - b.ano) ||
        a.prova.localeCompare(b.prova, "pt-BR") ||
        a.numero - b.numero,
    );
}

/**
 * Coluna Prova · Questão · Gab.: prova com cargo e ano (nunca só o
 * ano, ano sem duplicar quando já está no nome da prova).
 */
export function rotuloProvaQuestaoEstudo(q: QuestaoPorProvaEstudo): string {
  const prova = q.prova.includes(String(q.ano)) ? q.prova : `${q.prova} ${q.ano}`;
  return `${prova} · ${q.cargo} · Q${q.numero} · ${q.gabarito}`;
}

/**
 * Coluna Artigo/Assunto: em Leis, artigo citado explicitamente com
 * ★; nas Áreas básicas, o subassunto classificado. Sem artigo nem
 * assunto classificado, lacuna honesta "—" — nunca repetir o título
 * da matéria (pedido do dono, 14/12/2026).
 */
export function artigoAssuntoPorProvaEstudo(q: QuestaoPorProvaEstudo): {
  texto: string;
  estrela: boolean;
} {
  if (parteDaMateriaEstudo(q.materia) === "leis") {
    const artigo = artigoDaQuestao(q);
    if (artigo) return { texto: artigo, estrela: true };
    if (q.assunto) return { texto: q.assunto, estrela: false };
    const lei = leiCitadaPorProvaEstudo(q);
    if (lei) return { texto: `${lei} (artigo não citado na questão)`, estrela: false };
  }
  if (parteDaMateriaEstudo(q.materia) === "basicas") {
    return { texto: subassuntoBasicaPorProvaEstudo(q) ?? "—", estrela: false };
  }
  return { texto: q.assunto ?? "—", estrela: false };
}

/**
 * Lei citada explicitamente no enunciado/assunto (sem artigo citado):
 * a coluna mostra a lei, sem inventar artigo — lacuna honesta como
 * na VUNESP, onde artigo sem identificação fica "—".
 */
const LEIS_CITADAS: { padrao: RegExp; rotulo: string }[] = [
  { padrao: /\bCLT\b|Consolida[çc][ãa]o das Leis do Trabalho/i, rotulo: "CLT" },
  { padrao: /Constitui[çc][ãa]o Federal/i, rotulo: "Constituição Federal" },
  { padrao: /Lei (?:n[ºo]\s*)?8\.112/i, rotulo: "Lei nº 8.112/1990" },
  { padrao: /Lei (?:n[ºo]\s*)?14\.133/i, rotulo: "Lei nº 14.133/2021" },
  { padrao: /Lei (?:n[ºo]\s*)?13\.146|Estatuto da Pessoa com Defici[êe]ncia/i, rotulo: "Lei nº 13.146/2015 (LBI)" },
  { padrao: /C[óo]digo de Processo Civil/i, rotulo: "Código de Processo Civil" },
  { padrao: /C[óo]digo Civil/i, rotulo: "Código Civil" },
  { padrao: /Regimento Interno/i, rotulo: "Regimento Interno" },
];

export function leiCitadaPorProvaEstudo(q: QuestaoPorProvaEstudo): string | null {
  const texto = `${q.assunto ?? ""} ${q.enunciado}`;
  for (const lei of LEIS_CITADAS) {
    if (lei.padrao.test(texto)) return lei.rotulo;
  }
  const generica = texto.match(/Lei (?:n[ºo]\s*)?(\d{1,2}\.\d{3}(?:\/\d{4})?)/i);
  return generica ? `Lei nº ${generica[1]}` : null;
}

/**
 * Subassunto das Áreas básicas (print Matemática VUNESP: subassunto
 * dentro do título, nunca o título repetido). Só entra termo
 * explícito no enunciado da questão real — sem termo, lacuna "—",
 * nada inventado. Questão já classificada mantém o assunto contado.
 */
const SUBASSUNTOS_BASICAS: { padrao: RegExp; rotulo: string }[] = [
  // Matemática e Raciocínio Lógico
  { padrao: /regra de tr[êe]s/i, rotulo: "Regra de três" },
  { padrao: /fra[çc][ãa]o|fra[çc][õo]es/i, rotulo: "Frações" },
  { padrao: /raz[ãa]o entre|propor[çc][ãa]o|proporcional/i, rotulo: "Razão e proporção" },
  { padrao: /porcentagem|percentual|%/i, rotulo: "Porcentagem" },
  { padrao: /m[ée]dia (aritm[ée]tica|ponderada)/i, rotulo: "Média" },
  { padrao: /juros (simples|compostos)/i, rotulo: "Juros" },
  { padrao: /equa[çc][ãa]o/i, rotulo: "Equações" },
  { padrao: /sequ[êe]ncia (num[ée]rica|l[óo]gica)/i, rotulo: "Sequências" },
  { padrao: /probabilidade/i, rotulo: "Probabilidade" },
  { padrao: /[áa]rea (do|da|de)|per[íi]metro|tri[âa]ngulo|ret[âa]ngulo|c[íi]rculo/i, rotulo: "Geometria" },
  { padrao: /proposi[çc][ãa]o|nega[çc][ãa]o|conjun[çc][ãa]o|disjun[çc][ãa]o|condicional/i, rotulo: "Lógica proposicional" },
  { padrao: /gr[áa]fico|tabela/i, rotulo: "Leitura de gráfico/tabela" },
  // Língua Portuguesa
  { padrao: /depreende-se|infere-se|conclui-se|de acordo com o texto|segundo o autor|o autor (considera|alerta|prop[õo]e|argumenta)/i, rotulo: "Interpretação de texto" },
  { padrao: /reescrit|redação alternativa|corre[çc][ãa]o gramatical/i, rotulo: "Reescrita e correção gramatical" },
  { padrao: /sin[ôo]nimo|significado|sentido (da|do|de) (palavra|express[ãa]o|termo)/i, rotulo: "Significação" },
  { padrao: /concord[âa]ncia/i, rotulo: "Concordância" },
  { padrao: /reg[êe]ncia|crase/i, rotulo: "Regência e crase" },
  { padrao: /pontua[çc][ãa]o|v[íi]rgula/i, rotulo: "Pontuação" },
  { padrao: /pronome|verbo|substantivo|adjetivo|adv[ée]rbio/i, rotulo: "Morfologia" },
  // Informática e Google Workspace
  { padrao: /planilha|f[óo]rmula|fun[çc][ãa]o (SOMA|M[ÉE]DIA|SE)\b/i, rotulo: "Planilhas" },
  { padrao: /editor de texto|documento/i, rotulo: "Editor de texto" },
  { padrao: /navegador|browser|internet/i, rotulo: "Navegador e internet" },
  { padrao: /seguran[çc]a da informa[çc][ãa]o|malware|v[íi]rus|phishing/i, rotulo: "Segurança da informação" },
  { padrao: /sistema operacional|windows|linux/i, rotulo: "Sistema operacional" },
  // Administração Pública e Gestão
  { padrao: /avalia[çc][ãa]o de desempenho/i, rotulo: "Avaliação de desempenho" },
  { padrao: /lideran[çc]a|motiva[çc][ãa]o/i, rotulo: "Liderança e motivação" },
  { padrao: /estrutura organizacional|organograma/i, rotulo: "Estrutura organizacional" },
  { padrao: /sustentabilidade|meio ambiente/i, rotulo: "Sustentabilidade" },
];

export function subassuntoBasicaPorProvaEstudo(q: QuestaoPorProvaEstudo): string | null {
  if (q.assunto) return q.assunto;
  for (const sub of SUBASSUNTOS_BASICAS) {
    if (sub.padrao.test(q.enunciado)) return sub.rotulo;
  }
  return null;
}
