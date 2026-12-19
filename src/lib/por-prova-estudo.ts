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

const GENERICOS = /^(constituição federal|clt|código (civil|penal|de processo civil|de processo penal)|lei nº [\d.]+(?:\/\d{4})?|regimento interno)$/i;

/**
 * Nome curto do tema (print 19/12, 17:33: a coluna Artigo/Assunto
 * repetia a alternativa inteira). Só o nome do tema: sem o detalhe
 * entre parênteses, sem a explicação depois do travessão e sem o
 * predicado da alternativa certa (a regra mora em "O que foi
 * cobrado" e o texto inteiro, na coluna Alternativa correta).
 */
function nomeTema(t: string): string {
  let tema = limparTexto(t)
    .replace(/\s*\([^)]*\)\s*/g, " ")
    // Edital Cebraspe lista vários itens numerados: fica o primeiro
    // tema, sem o número do item nem o detalhe depois dos dois-pontos.
    .split(/\.\s+(?=\d+(?:\.\d+)*\s)/)[0]!
    .replace(/^\d+(?:\.\d+)*\s+/, "")
    .split(/\s+[—–-]\s+|;|:/)[0]!
    .trim();
  // Tema longo demais: fica até a primeira vírgula que já nomeia o
  // assunto (cláusula completa, sem corte com "…").
  if (tema.length > 64 && tema.includes(",")) {
    const primeira = tema.split(",")[0]!.trim();
    if (primeira.length >= 12) tema = primeira;
  }
  return capitalizar(limparTexto(tema));
}

const VERBOS_REGRA =
  /\b(pressupõe|exige|requer|assegura|garante|estabelece|prevê|dispõe|determina|constitui|compete|cabe|deve|devem|pode|podem|é|são|será|serão|fica|ficam|ocorre|depende|inclui|abrange|veda|proíbe|permite|admite|resulta|decorre)\b/i;

/** Sujeito curto da certa: o nome do tema, antes do verbo da regra. */
function temaDaCerta(q: QuestaoPorProvaEstudo): string | null {
  const certa = alternativaCerta(q).replace(/^(a|o|as|os|um|uma)\s+/i, "");
  if (!certa) return null;
  const m = certa.match(VERBOS_REGRA);
  const sujeito = limparTexto((m ? certa.slice(0, m.index) : certa.split(/[,;]/)[0]!));
  const palavras = sujeito.split(" ");
  if (sujeito.length < 10 || palavras.length > 8) return null;
  return nomeTema(sujeito);
}

/**
 * Assunto cobrado: NOME DO TEMA, curto (print 19/12). Classificado
 * vira só o nome; sem classificação, tema do comando + sujeito
 * curto da certa. Nada da alternativa repetido aqui.
 */
export function assuntoCobradoPorProvaEstudo(q: QuestaoPorProvaEstudo): string | null {
  const classificado = q.assunto ? limparTexto(q.assunto) : null;
  if (classificado && !GENERICOS.test(classificado) && classificado !== q.materia)
    return nomeTema(classificado);
  const tema = temaDoComando(q.enunciado);
  const sujeito = temaDaCerta(q);
  if (tema && sujeito && !tema.toLowerCase().includes(sujeito.slice(0, 20).toLowerCase()))
    return `${capitalizar(nomeTema(tema))} — ${sujeito[0]!.toLowerCase() + sujeito.slice(1)}`;
  if (tema) return capitalizar(nomeTema(tema));
  if (sujeito) return sujeito;
  return classificado;
}

/**
 * Regra curta da certa: só o predicado depois do verbo (o sujeito
 * já está no assunto e o texto inteiro, na Alternativa correta),
 * sem a cláusula de exceção longa. Cláusula completa, sem "…".
 */
function regraCurta(certa: string): string {
  let regra = certa.replace(/^(a|o|as|os)\s+/i, "");
  const m = regra.match(VERBOS_REGRA);
  if (m && m.index! > 0 && m.index! < 90) regra = regra.slice(m.index! + m[0].length).trim();
  regra = regra.split(/;|,\s*(?:salvo|exceto|ressalvad[ao])\b/i)[0]!;
  regra = limparTexto(regra);
  if (regra.length > 150) {
    // Só as primeiras cláusulas da regra (vírgula ou "e"/"ou"),
    // sem repetir a alternativa inteira e sem corte com "…".
    let curta = "";
    for (const parte of regra.split(/,|\s+(?:e|ou)\s+/)) {
      if (curta && (curta + ", " + parte).length > 150) break;
      curta = curta ? `${curta}, ${parte.trim()}` : parte.trim();
    }
    regra = limparTexto(curta.length >= 30 ? curta : regra.split(" ").slice(0, 20).join(" "));
  }
  return regra;
}

/**
 * "O que foi cobrado" DIRETO (print 19/12, 17:33): só a regra
 * curta + a troca a conferir nas erradas. Sem "Certa C" (o
 * gabarito já está na primeira coluna), sem repetir o assunto nem
 * a alternativa inteira (colunas ao lado). A explicação completa
 * continua em Questões/Direto ao ponto.
 */
export function oQueFoiCobradoDiretoPorProvaEstudo(q: QuestaoPorProvaEstudo): string {
  const certa = alternativaCerta(q);
  if (!certa) return "— gabarito sem alternativa legível nesta questão.";
  const regra = regraCurta(certa);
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
    ? `Confira nas erradas a troca de ${trocas.slice(0, 3).join(" e ")}.`
    : "Confira nas erradas o elemento trocado (órgão, prazo ou palavra).";
  return `Regra: ${regra}. ${conferir}`;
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
