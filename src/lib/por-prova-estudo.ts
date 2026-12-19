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
 * Coluna Artigo/Assunto: em Leis, o ARTIGO cobrado primeiro, com ★
 * — citado explicitamente ou identificado pelo conteúdo conferido
 * da alternativa certa (ordem de Adeilton, 19/12/2026: o artigo
 * cobrado era para estar nesta coluna, mesmo sem citação na
 * questão) — seguido do assunto cobrado. Nas Áreas básicas, o
 * subassunto classificado. Sem artigo nem assunto, lacuna honesta
 * "—" — nunca repetir o título da matéria (14/12/2026).
 */
export function artigoAssuntoPorProvaEstudo(q: QuestaoPorProvaEstudo): {
  texto: string;
  estrela: boolean;
} {
  const assunto = assuntoCobradoPorProvaEstudo(q);
  if (parteDaMateriaEstudo(q.materia) === "leis") {
    const artigo = artigoDaQuestao(q);
    // Artigo cobrado primeiro, com ★, acompanhado do assunto —
    // nunca só o nome genérico da lei ("Constituição Federal
    // (artigo não citado)", print 19/12).
    if (artigo)
      return {
        texto: assunto && !assunto.includes(artigo) ? `${artigo} · ${assunto}` : artigo,
        estrela: true,
      };
    return { texto: assunto ?? "—", estrela: false };
  }
  if (parteDaMateriaEstudo(q.materia) === "basicas") {
    return { texto: subassuntoBasicaPorProvaEstudo(q) ?? assunto ?? "—", estrela: false };
  }
  return { texto: assunto ?? "—", estrela: false };
}

const LETRAS_POR_PROVA = ["A", "B", "C", "D", "E"];

function limparTexto(t: string): string {
  return t.replace(/\s+/g, " ").trim().replace(/[.,;:]+$/, "");
}
// Texto inteiro, sem corte com "…" (regra 19/12/2026): assunto e
// explicação aparecem completos, quebrando a linha na célula.
function cortarTexto(t: string, _max?: number): string {
  return limparTexto(t);
}
function capitalizar(t: string): string {
  return t ? t[0]!.toUpperCase() + t.slice(1) : t;
}
function alternativaCerta(q: QuestaoPorProvaEstudo): string {
  const i = LETRAS_POR_PROVA.indexOf(q.gabarito);
  return i >= 0 ? limparTexto(q.alternativas[i] ?? "") : "";
}

/** Tema nomeado no comando: "acerca das disposições gerais do Poder Judiciário". */
function temaDoComando(enunciado: string): string | null {
  const texto = limparTexto(enunciado);
  const m = texto.match(
    /(?:acerca|a respeito|no tocante|relativamente)\s+d[aeo]s?\s+(.+?)(?:,|\s+é correto|\s+assinale|\s+considere|$)/i,
  ) ?? texto.match(/\bsobre\s+(.+?)(?:,|\s+é correto|\s+assinale|$)/i);
  if (!m) return null;
  const tema = limparTexto(m[1]!)
    .replace(/^(a|o|as|os)\s+/i, "")
    .replace(/\s+(previst[ao]s?|dispost[ao]s?)\s+(na|no|em)\s+.+$/i, "");
  return tema.length >= 8 && tema.length <= 90 ? tema : null;
}

/**
 * Detalhe cobrado, tirado da alternativa certa da própria questão:
 * o núcleo dela (primeira oração), sem copiar a alternativa inteira.
 */
function detalheDaCerta(q: QuestaoPorProvaEstudo): string | null {
  const certa = alternativaCerta(q);
  if (!certa) return null;
  const nucleo = limparTexto(certa.split(/[,;]/)[0]!)
    .replace(/^(a|o|as|os|um|uma)\s+/i, "");
  return nucleo.length >= 10 ? cortarTexto(nucleo, 72) : null;
}

const GENERICOS = /^(constituição federal|clt|código (civil|penal|de processo civil|de processo penal)|lei nº [\d.]+(?:\/\d{4})?|regimento interno)$/i;

/**
 * Assunto cobrado ESPECÍFICO de cada questão (print 19/12: a coluna
 * mostrava só "Constituição Federal (artigo não citado)"). Sai do
 * assunto classificado quando ele é específico; senão, do tema
 * nomeado no comando + o núcleo da alternativa certa. Nada
 * inventado: só palavras da própria questão real.
 */
export function assuntoCobradoPorProvaEstudo(q: QuestaoPorProvaEstudo): string | null {
  const classificado = q.assunto ? limparTexto(q.assunto) : null;
  if (classificado && !GENERICOS.test(classificado) && classificado !== q.materia)
    return classificado;
  const tema = temaDoComando(q.enunciado);
  const detalhe = detalheDaCerta(q);
  if (tema && detalhe && !tema.toLowerCase().includes(detalhe.slice(0, 24).toLowerCase()))
    return capitalizar(cortarTexto(`${tema} — ${detalhe}`, 118));
  if (tema) return capitalizar(tema);
  if (detalhe) return capitalizar(detalhe);
  return classificado;
}

/**
 * "O que foi cobrado" DIRETO para a tabela Por prova: a regra da
 * certa em uma frase curta + a troca a conferir nas erradas.
 * Não repete o comando (coluna ao lado), não copia a alternativa
 * inteira (coluna ao lado) e não traz o método genérico — a
 * explicação completa continua em Questões/Direto ao ponto.
 */
export function oQueFoiCobradoDiretoPorProvaEstudo(q: QuestaoPorProvaEstudo): string {
  const certa = alternativaCerta(q);
  if (!certa) return "— gabarito sem alternativa legível nesta questão.";
  const regra = cortarTexto(certa.replace(/^(a|o|as|os)\s+/i, ""), 130);
  const erradas = q.alternativas.filter((_, i) => i !== LETRAS_POR_PROVA.indexOf(q.gabarito));
  const trocas: string[] = [];
  const numsCerta = new Set(certa.match(/\d+(?:[.,]\d+)?%?/g) ?? []);
  const numsErradas = [
    ...new Set(erradas.flatMap((a) => a.match(/\d+(?:[.,]\d+)?%?/g) ?? [])),
  ].filter((n) => !numsCerta.has(n));
  if (numsErradas.length) trocas.push(`número/prazo (${numsErradas.slice(0, 3).join(", ")})`);
  for (const marcador of ["somente", "apenas", "nunca", "sempre", "vedado", "facultativo"]) {
    const re = new RegExp(`\\b${marcador}\\b`, "i");
    if (!re.test(certa) && erradas.some((a) => re.test(a))) trocas.push(`“${marcador}”`);
  }
  const conferir = trocas.length
    ? ` Nas erradas, confira a troca de ${trocas.slice(0, 3).join(" e ")}.`
    : " Nas erradas, confira o elemento trocado (órgão, prazo ou palavra).";
  return `Certa ${q.gabarito}: ${regra}.${conferir}`;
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
