/**
 * Guia organizado do Top 7 — mesma ordem da prévia de Sintaxe aprovada
 * pelo senhor Adeilton (09/12/2026), aplicada a todos os itens do Top 7:
 *
 *   1. Título + texto curto do que é cobrado (o `resumo` do item)
 *   2. Relevância (quantas questões em quantas provas)
 *   3. Definições dos subtemas, cada uma com um exemplo curto
 *   4. "Como cai na prova" (o jeito que a banca cobra)
 *   5. Tabela por prova (prova, quantidade, o que mais caiu)
 *   6. Frase para gravar no fim
 *
 * REGRA: só entram dados que já existem no aplicativo. As definições,
 * o "como cai" e a frase para gravar só existem no registro
 * `GUIAS_DETALHADOS` — hoje só Sintaxe tem esse registro, porque foi
 * o único aprovado pelo senhor com esse conteúdo. Os demais itens
 * ficam sem esses blocos (o componente omite o bloco) em vez de
 * inventar definição, exemplo ou frase. A tabela por prova é DERIVADA
 * do campo `exemplo` já contado em `leis-resumidas.ts`: nas matérias
 * de Língua Portuguesa o exemplo já traz "ano: N questões"; nas
 * demais, a tabela conta as citações de questão (Q..) agrupadas por
 * prova. A soma da tabela pode ficar abaixo do total contado quando
 * o exemplo cita questões sem número ("+ 2 não identificadas") ou
 * quando uma questão vale para dois itens — nesses casos o componente
 * mostra a diferença, sem arredondar.
 */

export type DefinicaoSubtema = {
  nome: string;
  definicao: string;
  exemplo: string;
};

export type GuiaDetalhado = {
  definicoes: DefinicaoSubtema[];
  comoCai: string;
  fraseParaGravar: string;
  /** Nota que já estava no exemplo contado, abaixo da tabela (ex.: a questão que falta). */
  notaTabela?: string | undefined;
};

/**
 * Guias com definições, "como cai" e frase para gravar aprovados.
 * Chave = `artigo` exato do item em LEITURA_RESUMIDA.
 * Hoje só Sintaxe — os demais itens não têm esse conteúdo nos dados.
 */
export const GUIAS_DETALHADOS: Record<string, GuiaDetalhado> = {
  "Sintaxe (concordância, regência e colocação)": {
    definicoes: [
      {
        nome: "Concordância",
        definicao: "O verbo concorda com o sujeito; o adjetivo concorda com o nome.",
        exemplo: "“Faz cinco anos” — e não “Fazem cinco anos”.",
      },
      {
        nome: "Regência",
        definicao: "Qual preposição o verbo ou o nome pede.",
        exemplo: "“assistir ao jogo”, “visar ao cargo”.",
      },
      {
        nome: "Colocação",
        definicao: "Onde fica o pronome: antes, no meio ou depois do verbo.",
        exemplo: "“Diga-me” — e não “Me diga” no início da frase.",
      },
    ],
    comoCai:
      "A banca reescreve uma frase certa de outro jeito. O senhor julga se ela mantém o mesmo sentido e segue a norma-padrão. A troca é de um detalhe só: um número, uma preposição ou a posição do pronome.",
    fraseParaGravar:
      "Sintaxe é C-R-C: Concorda, Rege, Coloca. Na reescrita, a VUNESP troca só um detalhe.",
    notaTabela:
      "Lista soma 49 questões únicas. Falta 1 para os 50 — candidatas: 2023 Q24, 08/09 Q21 ou reaplicação Q19.",
  },
  /**
   * Falsidade documental — "como cai" e frase aprovados pelo senhor
   * Adeilton na prévia dos Artigos cobrados (09/12/2026). Sem
   * definições de subtemas aprovadas: a definição é o `resumo` do item.
   */
  "Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)": {
    definicoes: [],
    comoCai:
      "A banca cobra a diferença entre falsidade material (autenticidade) e ideológica (conteúdo), e o uso do documento falso.",
    fraseParaGravar: "Falsidade material é o documento; ideológica é o conteúdo.",
  },
};

export function guiaDetalhadoDe(artigo: string): GuiaDetalhado | undefined {
  return GUIAS_DETALHADOS[artigo];
}

export type LinhaTabelaPorProva = {
  prova: string;
  questoes: number;
  foco: string;
};

/** Rótulo de prova normalizado para exibição. */
function rotuloProva(rotulo: string): string {
  if (rotulo === "2024-09-08" || rotulo === "08/09") return "2024 (08/09)";
  if (rotulo === "2024-11-24" || rotulo.startsWith("Reaplicação") || rotulo === "reaplicação")
    return "Reaplicação 2024";
  if (rotulo === "2023-05-28") return "2023";
  return rotulo;
}

/**
 * Rótulos de prova que aparecem no `exemplo`, do mais específico para
 * o mais genérico (a ordem evita que "Escrevente 2025" vire "2025").
 */
const ROTULOS_PROVA =
  /(Reaplicação 2024(?:-11-24)?|reaplicação|Analista 2025|Oficial 2024|Oficial 2023|Assistente 2024|Psicólogo 2024|Escrevente 2025|Escrevente 2017|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2017|2025|2024)/g;

/** Corta as cláusulas "Não conta(m): ..." — questões citadas ali não valem. */
function semNaoConta(texto: string): string {
  return texto.replace(/Não contam?:[^.]*\.(?=\s+[A-Z]|$)/g, "");
}

/** Conta as questões citadas num trecho: intervalos Q77–Q81 valem o tamanho do intervalo. */
function contarCitacoes(trecho: string): number {
  const numeros = new Set<number>();
  const intervalos = trecho.matchAll(/Q(\d+)\s*(?:–|-)\s*Q(\d+)/g);
  for (const m of intervalos) {
    const inicio = Number(m[1] ?? 0);
    const fim = Number(m[2] ?? 0);
    for (let n = inicio; n <= fim; n++) numeros.add(n);
  }
  const avulsas = trecho.matchAll(/Q(\d+)/g);
  for (const m of avulsas) {
    const n = m[1];
    if (n !== undefined) numeros.add(Number(n));
  }
  return numeros.size;
}

/** Descritores curtos dentro do parêntese de um segmento "ano: N (...)". */
function focoDeSegmentoListado(segmento: string): string {
  const dentro = segmento.match(/\(([^)]*)\)/);
  const conteudo = dentro?.[1];
  if (!conteudo) return "—";
  const partes = conteudo
    .split(/,\s*/)
    .map((p) => (p.replace(/^Q\d+\s+[A-E]\s+/, "").split(" — ")[0] ?? "").trim())
    .flatMap((p) => p.split(" + ").map((x) => x.trim()))
    .map((p) => p.replace(/\s*\([^)]*\)\s*/g, "").trim())
    .filter((p) => p.length > 1);
  const unicos = [...new Set(partes)].slice(0, 3);
  if (unicos.length === 0) return "—";
  return unicos.map((u, i) => (i === 0 ? u.charAt(0).toUpperCase() + u.slice(1) : u)).join(", ");
}

/** Foco de um trecho narrativo: o que vem depois do primeiro travessão. */
function focoDeTrechoNarrativo(trecho: string): string {
  const apos = trecho.split("—")[1] ?? trecho;
  const limpo = (apos
    .replace(/Q\d+[^,;.]*/g, "")
    .replace(/^\s*(art\.|arts\.)\s*[^,;]*,?\s*/i, "")
    .replace(/^[\s,;:.]+/, "")
    .split(/[;,]/)[0] ?? "").trim();
  if (limpo.length < 3) return "—";
  const curto = limpo; // inteiro, sem corte com "…"
  return curto.charAt(0).toUpperCase() + curto.slice(1);
}

/**
 * Tabela por prova derivada do `exemplo` contado do item.
 * - Segmento "ano: N (...)" (Língua Portuguesa): usa o N explícito.
 * - Demais: conta as citações de questão agrupadas por prova.
 * Devolve [] quando o exemplo não permite agrupar por prova.
 */
export function parseTabelaPorProva(exemplo: string | undefined): LinhaTabelaPorProva[] {
  if (!exemplo) return [];
  // A nota final "(Total listado: ...)" é reconciliação, não citação de questão.
  const texto = semNaoConta(exemplo).split("(Total listado:")[0] ?? "";
  const marcadores = [...texto.matchAll(ROTULOS_PROVA)];
  if (marcadores.length === 0) return [];
  const linhas: LinhaTabelaPorProva[] = [];
  for (let i = 0; i < marcadores.length; i++) {
    const m = marcadores[i];
    if (!m) continue;
    const inicio = (m.index ?? 0) + m[0].length;
    const fim = marcadores[i + 1]?.index ?? texto.length;
    const trecho = texto.slice(inicio, fim);
    const explicito = trecho.match(/^\s*:\s*(\d+)/);
    const questoes = explicito ? Number(explicito[1]) : contarCitacoes(trecho);
    if (questoes === 0) continue;
    const prova = rotuloProva(m[0]);
    const foco = explicito ? focoDeSegmentoListado(trecho) : focoDeTrechoNarrativo(trecho);
    const ja = linhas.find((l) => l.prova === prova);
    if (ja) {
      ja.questoes += questoes;
    } else {
      linhas.push({ prova, questoes, foco });
    }
  }
  return linhas;
}

export function somaTabela(linhas: LinhaTabelaPorProva[]): number {
  return linhas.reduce((s, l) => s + l.questoes, 0);
}

/* ------------------------------------------------------------------ */
/* Tabela por questão — Artigos cobrados (ordem fixa aprovada 09/12)  */
/* ------------------------------------------------------------------ */

/**
 * Uma linha da tabela por questão dos Artigos cobrados: cada questão
 * citada no `exemplo` contado do item, com prova, número, gabarito,
 * artigo/inciso cobrado e o que a banca cobrou. Nada é inventado:
 * tudo sai do `exemplo` que já está verificado no app. Quando o
 * exemplo não permite extrair a linha (sem número de questão, sem
 * gabarito), a coluna fica vazia — a tela mostra "—".
 */
export type LinhaQuestaoPorProva = {
  prova: string;
  questao: string;
  gabarito: string | null;
  artigo: string;
  cobrou: string;
};

/** Rótulos de prova, do mais específico para o mais genérico. */
const ROTULOS_QUESTAO =
  /(Reaplicação 2024-11-24|Reaplicação 2024|reaplicação|Analista 2025|Oficial 2024|Oficial 2023|Assistente 2024|Psicólogo 2024|Escrevente 2025|Escrevente 2017|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2017|2025|2024)/g;

/** Corta reconciliações e notas que não são citação de questão. */
function cortarNotasFinais(texto: string): string {
  let cortado = semNaoConta(texto);
  // "+ 1 não identificada (... 'reap Q71 e Q74' ...)" é nota de
  // contagem, não questão da tabela: as citações dentro da nota
  // geravam linha falsa (porcentagem: relevância 11, tabela 12).
  const notaNaoIdentificada = /\+\s*\d+\s+n[ãa]o\s+identificad/i.exec(cortado);
  if (notaNaoIdentificada) cortado = cortado.slice(0, notaNaoIdentificada.index);
  for (const marcador of ["(Total listado:", "Fora do escopo", "não contada:"]) {
    const i = cortado.toLowerCase().indexOf(marcador.toLowerCase());
    if (i >= 0) cortado = cortado.slice(0, i);
  }
  return cortado;
}

function limparCobrou(texto: string): string {
  let limpo = texto.trim();
  // "(V1)", "(V2)"… no começo não é o que foi cobrado.
  limpo = limpo.replace(/^\((?:V\d+)\)\s*/g, "");
  // Frase inteira entre parênteses: tira os parênteses de fora.
  if (limpo.startsWith("(") && limpo.endsWith(")")) {
    limpo = limpo.slice(1, -1).trim();
  }
  // Sobra de reconciliação ("= 4 questões...") não é o que foi cobrado.
  const igual = limpo.indexOf(" = ");
  if (igual >= 0) limpo = limpo.slice(0, igual).trim();
  limpo = limpo.replace(/[,;\s]+$/, "").replace(/\.$/, "").trim();
  // Sobra de pontuação da citação: ") ", "; reaplicação", " e" no fim.
  limpo = limpo
    .replace(/;\s*reaplicação$/i, "")
    .replace(/\s+e$/, "")
    .trim();
  if (limpo.endsWith(")") && !limpo.includes("(")) {
    limpo = limpo.slice(0, -1).trim();
  }
  return limpo;
}

/**
 * Extrai "art. 305", "arts. 297, 298 e 299", "art. 296, §1º, II",
 * "art. 312, §§2º e 3º" ou "art. 345, parágrafo único" do começo do
 * texto; o resto é o que foi cobrado. Sem "art." no começo, devolve
 * artigo vazio e o texto inteiro como resto.
 */
function extrairArtigo(texto: string): { artigo: string; resto: string } {
  if (!/^arts?\.?\s*\d/i.test(texto)) return { artigo: "", resto: texto };
  const partes = texto.split(/,\s*/);
  let artigo = partes[0] ?? "";
  let i = 1;
  while (i < partes.length) {
    const p = partes[i] ?? "";
    if (
      /^(§+\s*\d|parágrafo único|caput\b|[IVXLCDM]+(\s+e\s+(§.*|[IVXLCDM]+)|\s+a\s+[IVXLCDM]+)?$|\d+|e\s+\d+)/.test(
        p,
      )
    ) {
      artigo += `, ${p}`;
      i++;
    } else {
      break;
    }
  }
  return { artigo: artigo.trim(), resto: partes.slice(i).join(", ").trim() };
}

/** Gabarito da citação: "gab. D", "gabarito D" ou "(A — ...)". */
function gabaritoDe(segmento: string): string | null {
  const gab = segmento.match(/gab(?:arito)?\.?\s*([A-E])\b/);
  if (gab?.[1]) return gab[1];
  const paren = segmento.match(/\(([A-E])\s*—/);
  if (paren?.[1]) return paren[1];
  return null;
}

/**
 * Artigo e o que foi cobrado de um trecho narrativo depois do número
 * da questão. Ex.: " — art. 305, supressão de documento (exige
 * documento verdadeiro)" → art. 305 + "supressão de documento…".
 * " — ANULADA (gabarito oficial final N; …)" → sem artigo, o texto
 * inteiro é o que foi cobrado.
 */
function artigoECobrouDe(segmento: string): { artigo: string; cobrou: string } {
  // Forma "(A — substituição, ...)" da Crase: o que foi cobrado está
  // dentro do parêntese, depois da letra e do travessão.
  const paren = segmento.match(/\([A-E]\s*—\s*([^)]*)\)/);
  if (paren?.[1] !== undefined && segmento.indexOf("(") < segmento.indexOf("—")) {
    return { artigo: "", cobrou: limparCobrou(paren[1]) };
  }
  const travessao = segmento.indexOf(" — ");
  if (travessao >= 0) {
    const antes = segmento.slice(0, travessao);
    const depois = segmento.slice(travessao + 3);
    const dentroParenteses = antes.lastIndexOf("(") > antes.lastIndexOf(")");
    const partes = depois.split(" — ");
    const esquerda = partes[0] ?? "";
    const direita = partes.slice(1).join(" — ");
    // O artigo pode estar antes do travessão, dentro do parêntese:
    // "(art. 293, IV — falsificar cautela de penhor)".
    const artsAntes = [...antes.matchAll(/arts?\.?\s*\d/gi)];
    const ultimoArt = artsAntes[artsAntes.length - 1];
    if (ultimoArt?.index !== undefined) {
      const { artigo } = extrairArtigo(antes.slice(ultimoArt.index));
      if (artigo) {
        let cobrou = direita || esquerda;
        if (dentroParenteses) cobrou = cobrou.replace(/\)\.?$/, "").trim();
        return { artigo, cobrou: limparCobrou(cobrou) };
      }
    }
    const { artigo, resto } = extrairArtigo(esquerda);
    if (artigo) {
      let cobrou = direita || resto;
      if (dentroParenteses) cobrou = cobrou.replace(/\)\.?$/, "").trim();
      return { artigo, cobrou: limparCobrou(cobrou) };
    }
    // Sem artigo: o texto depois do travessão é o que foi cobrado.
    return { artigo: "", cobrou: limparCobrou(depois) };
  }
  const art = segmento.match(/arts?\.?\s*\d/);
  if (art?.index !== undefined) {
    const { artigo, resto } = extrairArtigo(segmento.slice(art.index));
    return { artigo, cobrou: limparCobrou(resto) };
  }
  return { artigo: "", cobrou: limparCobrou(segmento.replace(/^,\s*/, "")) };
}

/**
 * Grupos listados "2018: 7 (Q05 C reescrita, Q07 A concordância, …)".
 * Cada entrada vira uma linha; o que foi cobrado é o descritor da
 * entrada ("reescrita") ou, quando a lista depois do parêntese tem
 * um item por questão, o item na mesma posição.
 */
function parseGruposListados(texto: string): LinhaQuestaoPorProva[] {
  const rotuloGrupo =
    /(Reaplicação 2024|Analista 2025|Oficial 2024|Oficial 2023|Assistente 2024|Psicólogo 2024|Escrevente 2025|Escrevente 2017|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2017|2025|2024)\s*:\s*\d+\s*\(/g;
  const grupos = [...texto.matchAll(rotuloGrupo)];
  if (grupos.length === 0) return [];
  const linhas: LinhaQuestaoPorProva[] = [];
  for (let g = 0; g < grupos.length; g++) {
    const grupo = grupos[g];
    if (!grupo?.[1]) continue;
    const rotuloGrupo = grupo[1];
    const abre = grupo.index + grupo[0].length - 1;
    const fecha = texto.indexOf(")", abre);
    if (fecha < 0) continue;
    const dentro = texto.slice(abre + 1, fecha);
    const entradas = [
      ...dentro.matchAll(/Q(\d{1,3})(?!\d)\s+([A-E])\b\s*([^,)]*)/g),
    ];
    const fimFoco = grupos[g + 1]?.index ?? texto.length;
    const focoTexto = texto
      .slice(fecha + 1, fimFoco)
      .replace(/^\s*—\s*/, "")
      .replace(/^\s*\.\s*/, "")
      .replace(/\s*\.\s*$/, "")
      .trim();
    const foco = focoTexto
      ? focoTexto.split(/,\s*/).map((f) => f.trim()).filter(Boolean)
      : [];
    entradas.forEach(([ , numero, gabarito, descritor ], pos) => {
      const desc = (descritor ?? "").split(" — ")[0]?.trim() ?? "";
      const cobrou = foco.length === entradas.length ? (foco[pos] ?? desc) : desc;
      linhas.push({
        prova: rotuloProva(rotuloGrupo),
        questao: `Q${numero}`,
        gabarito: gabarito ?? null,
        artigo: "",
        cobrou: cobrou ?? "",
      });
    });
  }
  return linhas;
}

/**
 * Tabela por questão derivada do `exemplo` contado do item.
 * - Formato listado "ano: N (Q.. ..) — foco…": uma linha por questão.
 * - Formato narrativo "2018 Q25, gab. D — art. 305, …; Q26, gab. C…":
 *   uma linha por citação, herdando a prova da citação anterior.
 * Citações marcadas como "Não conta" ou "Fora do escopo" não entram;
 * códigos de questão do Qconcursos (Q + 7 dígitos) não são citação.
 * Devolve [] quando o exemplo não permite extrair questões — nesse
 * caso a tela mostra o texto do exemplo como estava, sem perder nada.
 */
export function parseQuestoesPorProva(exemplo: string | undefined): LinhaQuestaoPorProva[] {
  if (!exemplo) return [];
  const texto = cortarNotasFinais(exemplo);
  const listadas = parseGruposListados(texto);
  if (listadas.length > 0) return dedupQuestoes(listadas);

  const citacao =
    /(Reaplicação 2024-11-24|Reaplicação 2024|reaplicação|Analista 2025|Oficial 2024|Oficial 2023|Assistente 2024|Psicólogo 2024|Escrevente 2025|Escrevente 2017|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2017|2025|2024)?\s*Q(\d{1,3})(?!\d)/g;
  const ocorrencias = [...texto.matchAll(citacao)];
  if (ocorrencias.length === 0) return [];
  const linhas: LinhaQuestaoPorProva[] = [];
  let provaAtual = "";
  let fimCitacaoAnterior = 0;
  for (let i = 0; i < ocorrencias.length; i++) {
    const oc = ocorrencias[i];
    if (!oc?.[2]) continue;
    const rotuloProprio = oc[1];
    const inicio = oc.index ?? 0;
    // Rótulo de prova no trecho entre a citação anterior e esta
    // ("Escrevente 2025: +1 (Q04)") vale para esta questão.
    const vao = texto.slice(fimCitacaoAnterior, inicio);
    const rotulosNoVao = [...vao.matchAll(ROTULOS_QUESTAO)];
    const ultimoNoVao = rotulosNoVao[rotulosNoVao.length - 1]?.[0];
    if (rotuloProprio) provaAtual = rotuloProva(rotuloProprio);
    else if (ultimoNoVao) provaAtual = rotuloProva(ultimoNoVao);
    const fim = ocorrencias[i + 1]?.index ?? texto.length;
    const segmento = texto.slice(inicio + oc[0].length, fim);
    const { artigo, cobrou } = artigoECobrouDe(segmento);
    linhas.push({
      prova: provaAtual,
      questao: `Q${oc[2]}`,
      gabarito: gabaritoDe(segmento),
      artigo,
      cobrou,
    });
    fimCitacaoAnterior = inicio + oc[0].length;
  }
  return dedupQuestoes(linhas);
}

function dedupQuestoes(linhas: LinhaQuestaoPorProva[]): LinhaQuestaoPorProva[] {
  const vistas = new Set<string>();
  return linhas.filter((l) => {
    const chave = `${l.prova}|${l.questao}`;
    if (vistas.has(chave)) return false;
    vistas.add(chave);
    return true;
  });
}

/* ------------------------------------------------------------------ */
/* Filtro por ano + ordem — pedido do dono, 14/12/2026                */
/* ------------------------------------------------------------------ */

/**
 * Ano da prova a partir do rótulo da linha ("2018", "2024 (08/09)",
 * "Reaplicação 2024", "Oficial 2024" → 2018/2024). Sem ano no
 * rótulo, devolve null — a linha só aparece em "Todas".
 */
export function anoDaProva(prova: string): number | null {
  const achado = prova.match(/\b(19|20)\d{2}\b/);
  return achado ? Number(achado[0]) : null;
}

/**
 * Anos que existem nas linhas da tabela, do mais novo para o mais
 * antigo — só anos reais dos dados, nenhum ano vazio inventado
 * (não há 2026 porque ainda não houve essa prova).
 */
export function anosDasLinhas(linhas: LinhaQuestaoPorProva[]): number[] {
  const anos = new Set<number>();
  for (const l of linhas) {
    const ano = anoDaProva(l.prova);
    if (ano !== null) anos.add(ano);
  }
  return [...anos].sort((a, b) => b - a);
}

export type OrdemTabelaPorProva = "decrescente" | "crescente";

/**
 * Linhas exibidas na tabela "Por prova": filtro por ano (null =
 * "Todas") + ordem por ano. Padrão decrescente (mais novas
 * primeiro); crescente mostra as mais antigas primeiro. Dentro do
 * mesmo ano, a ordem original das linhas é mantida. Não altera a
 * lista recebida nem os dados contados.
 */
export function filtrarOrdenarLinhas(
  linhas: LinhaQuestaoPorProva[],
  anoFiltro: number | null,
  ordem: OrdemTabelaPorProva,
): LinhaQuestaoPorProva[] {
  const filtradas =
    anoFiltro === null ? [...linhas] : linhas.filter((l) => anoDaProva(l.prova) === anoFiltro);
  const sinal = ordem === "decrescente" ? -1 : 1;
  return filtradas.sort((a, b) => sinal * ((anoDaProva(a.prova) ?? 0) - (anoDaProva(b.prova) ?? 0)));
}

/* ------------------------------------------------------------------ */
/* Colunas da tabela "Por prova" — desenho aprovado em 14/12/2026     */
/* ------------------------------------------------------------------ */

/**
 * Nome da prova com cargo + ano ("Escrevente TJ SP 2018"), nunca só
 * o ano. Os rótulos nus (2018, 2021, 2023, 2024 (08/09), Reaplicação
 * 2024, 2025) são as provas de Escrevente TJ SP contadas; os demais
 * já trazem o cargo abreviado e ganham o nome como aparece no resto
 * do aplicativo (PROVAS_CONTADAS). Rótulo desconhecido volta como
 * está — nada é inventado.
 */
export function nomeProvaComCargo(prova: string): string {
  const rotulo = prova.trim();
  if (!rotulo) return "—";
  if (/^\d{4}$/.test(rotulo)) return `Escrevente TJ SP ${rotulo}`;
  if (rotulo === "2024 (08/09)") return "Escrevente TJ SP 2024 (08/09)";
  if (rotulo === "Reaplicação 2024") return "Escrevente TJ SP 2024 (reaplicação)";
  if (rotulo === "Escrevente 2025") return "Escrevente TJ SP 2025";
  if (rotulo === "Escrevente 2017") return "Escrevente TJ SP 2017";
  if (rotulo === "Oficial 2024") return "Oficial de Justiça TJ SP 2024";
  if (rotulo === "Oficial 2023") return "Oficial de Justiça TJ SP 2023";
  if (rotulo === "Analista 2025") return "Analista de Sistemas TJ SP 2025";
  if (rotulo === "Assistente 2024") return "Assistente Social TJ SP 2024";
  if (rotulo === "Psicólogo 2024") return "Psicólogo TJ SP 2024";
  return rotulo;
}

/**
 * Artigo para exibição em Leis: artigo + inciso quando houver
 * (ex.: "art. 5º, LXVII"), com `inciso: true` para a tela marcar a
 * estrela dourada no inciso que decide. Parágrafo (§), caput e
 * parágrafo único não são inciso — sem estrela. Limpa sobra de
 * pontuação da citação ("art. 54, §2º);" → "art. 54, §2º").
 */
export function artigoParaExibicao(artigo: string): { texto: string; inciso: boolean } {
  const texto = artigo
    .trim()
    .replace(/[);.\s]+$/, "")
    .trim();
  if (!texto) return { texto: "—", inciso: false };
  const inciso = /,\s*(?:§[^,]*,\s*)?[IVXLCDM]+(\s+(?:e|a)\s+(?:§.*|[IVXLCDM]+))?$/.test(texto);
  return { texto, inciso };
}

/** Assunto curto para a coluna Assunto das Áreas básicas. */
export function assuntoCurto(artigoDoItem: string): string {
  return (artigoDoItem.split(" (")[0] ?? artigoDoItem).trim();
}

/** Matérias básicas (assunto, não artigo) — mesmas chaves de leis-resumidas. */
const CHAVES_BASICAS = new Set([
  "portugues",
  "raciocinio logico",
  "matematica",
  "informatica",
  "atualidades",
  "contabilidade",
  "estatistica",
]);

function chaveSimples(nome: string): string {
  return nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/^direito\s+/, "")
    .replace(/^nocoes de\s+/, "")
    .replace(/^lingua portuguesa$/, "portugues")
    .trim();
}

/**
 * "O que foi cobrado" limpo para derivar o comando: sem gabarito
 * solto, sem nota de reconciliação ("Zero em...", "Ressalva:...",
 * "primeira cobrança verificada"), sem parêntese externo. Devolve ""
 * quando o texto não sustenta um comando — a tela mostra "—" e a
 * linha entra na lista de lacunas para extração posterior.
 */
function cobrouParaComando(cobrou: string): string {
  let limpo = cobrou.trim();
  limpo = limpo.replace(/^gab(?:arito)?\.?\s*[A-E]\b\s*[-—:,]?\s*/i, "");
  limpo = limpo.split(/\.\s+(?:Zero|Ressalva|Não conta|Fora)\b/)[0] ?? limpo;
  limpo = limpo.replace(/\s*\(gabarito oficial[^)]*\)/gi, "");
  if (limpo.startsWith("(") && limpo.endsWith(")")) limpo = limpo.slice(1, -1).trim();
  // Artefatos da citação: "); diagramas com figura" → "diagramas com
  // figura"; "quem é quem (" → "quem é quem"; "— voz passiva" idem.
  limpo = limpo.replace(/^\);\s*/, "").replace(/^—\s*/, "");
  const fechaParen = limpo.indexOf("); ");
  if (fechaParen >= 0 && !limpo.slice(0, fechaParen).includes("(")) {
    limpo = limpo.slice(fechaParen + 3).trim();
  }
  limpo = limpo.replace(/\s*\($/, "").trim();
  limpo = limpo.replace(/[;.\s]+$/, "").replace(/\s+e$/, "").trim();
  if (limpo.endsWith(")") && !limpo.includes("(")) limpo = limpo.slice(0, -1).trim();
  const semSentido =
    limpo.length < 4 ||
    /^(idem|anulada|não conta|fora do top 7|primeira cobrança|referência temática|só rótulo|a única questão|não contada|sem artigo único|não identificado|excluída|psicólogo|assistente|oficial|analista|enunciado não verificado|as duas de|na versão \d)/i.test(
      limpo,
    ) ||
    /^[^\p{L}\p{N}]+$/u.test(limpo);
  return semSentido ? "" : limpo;
}

function truncar(texto: string, _max?: number): string {
  return texto; // inteiro, sem corte com "…"
}

function normSub(texto: string): string {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function minuscula(texto: string): string {
  // Sigla (HC, HD) fica como está; só baixa a inicial de palavra comum.
  if (/^[A-ZÀ-Ú]{2}/.test(texto)) return texto;
  return texto.charAt(0).toLowerCase() + texto.slice(1);
}


/**
 * Subassunto DENTRO do assunto do título do cartão (pedido do dono,
 * 14/12/2026): título "Sintaxe (concordância, regência e colocação)"
 * → coluna Assunto mostra "Regência" (ou o descritor da questão),
 * nunca repete "Sintaxe". Derivado só do descritor já contado na
 * linha; sem descritor aproveitável, devolve null e a tela mostra
 * "—", sem inventar subassunto.
 */
const SUBASSUNTO_PALAVRA_CHAVE: [RegExp, string][] = [
  [/concordância \+ regência \+ colocação/i, "Concordância + regência + colocação"],
  [/regência \+ colocação/i, "Regência + colocação"],
  [/crase\/regência/i, "Crase/regência"],
  [/reescrita\/coesão/i, "Reescrita/coesão"],
  [/concordância verbal/i, "Concordância verbal"],
  [/concordância nominal/i, "Concordância nominal"],
  [/regência nominal/i, "Regência nominal"],
  [/colocação desabonada/i, "Colocação desabonada"],
  [/tese do autor|ponto de vista do autor/i, "Tese do autor"],
  [/ideia geral/i, "Ideia geral"],
  [/objetivo do texto/i, "Objetivo do texto"],
  [/sentido figurado/i, "Sentido figurado"],
  [/voz passiva/i, "Voz passiva"],
  [/média ponderada/i, "Média ponderada"],
  [/gráfico de barras/i, "Gráfico de barras"],
  [/gráfico de setores/i, "Gráfico de setores"],
  [/pitágoras/i, "Pitágoras"],
  [/razão entre áreas/i, "Razão entre áreas"],
  [/juros simples/i, "Juros simples"],
  [/lucro/i, "Lucro"],
  [/aumento de \d/i, "Aumento percentual"],
  [/contrapositiva/i, "Contrapositiva"],
  [/quantificador/i, "Quantificadores"],
  [/quem é quem/i, "Quem é quem"],
  [/negação de condicional/i, "Negação de condicional"],
  [/equivalência/i, "Equivalência"],
  [/venn|conjuntos/i, "Diagramas/conjuntos"],
  [/figurais|figural/i, "Sequências figurais"],
  [/numéricas|termo/i, "Sequências numéricas"],
];

function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function subassuntoDaQuestao(
  item: { materia: string; artigo: string },
  linha: LinhaQuestaoPorProva,
): string | null {
  const chave = chaveSimples(item.materia);
  if (!CHAVES_BASICAS.has(chave)) return null;
  const cobrou = cobrouParaComando(linha.cobrou);
  if (!cobrou) return null;
  for (const [padrao, nome] of SUBASSUNTO_PALAVRA_CHAVE) {
    if (padrao.test(cobrou)) return nome;
  }
  // Descritor curto da linha (antes de travessão/dois-pontos/parêntese
  // de detalhe) é o subassunto: "regência", "ocultar extensões",
  // "gráfico de barras, 1/4" → "Gráfico de barras".
  let descritor = (cobrou.split(" — ")[0] ?? cobrou).trim();
  descritor = descritor.replace(/\s*\([^)]*\)\s*$/, "").trim();
  descritor = (descritor.split(/,\s*(?=[\dR$])/)[0] ?? descritor).trim();
  descritor = descritor.replace(/[;.\s]+$/, "").trim();
  // Lista longa de focos ("ocultar extensões, Visão de Tarefas, …"):
  // o primeiro foco é o subassunto da linha.
  if (descritor.length > 48) descritor = (descritor.split(",")[0] ?? descritor).trim();
  const titulo = assuntoCurto(item.artigo);
  const norm = (t: string) =>
    t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  if (
    descritor.length < 3 ||
    descritor.length > 48 ||
    norm(descritor) === norm(titulo) ||
    norm(titulo).startsWith(norm(descritor)) ||
    /^[\dR$.,/%\s-]+$/.test(descritor) ||
    /^(também|idem|anulada|não identificado)/i.test(descritor)
  ) {
    return null;
  }
  return capitalizar(descritor);
}

/** Descritores de Português → o que a questão pediu, em resumo simples. */
const COMANDO_PORTUGUES: Record<string, string> = {
  reescrita: "Pediu a reescrita que mantém o sentido e a norma-padrão",
  concordância: "Pediu a frase com a concordância correta",
  "concordância verbal": "Pediu a frase com a concordância verbal correta",
  "concordância nominal": "Pediu a frase com a concordância nominal correta",
  colocação: "Pediu a colocação correta do pronome na frase",
  "colocação desabonada": "Pediu a colocação do pronome que a norma-padrão desabona",
  regência: "Pediu a regência correta (a preposição que o verbo ou o nome pede)",
  "regência nominal": "Pediu a regência nominal correta (a preposição que o nome pede)",
  conectivos: "Pediu o conectivo correto para ligar as orações",
  coesão: "Pediu a coesão correta do texto",
  "reescrita/coesão": "Pediu a reescrita com a coesão correta",
  "voz passiva": "Pediu a frase na voz passiva, mantendo o sentido",
  substituição: "Pediu a palavra que substitui a destacada mantendo o sentido",
  sinônimos: "Pediu o sinônimo da palavra destacada no contexto",
  antônimos: "Pediu o antônimo da palavra destacada no contexto",
  "sentido figurado": "Pediu o sentido figurado da expressão no texto",
  lacunas: "Pediu o preenchimento correto das lacunas da frase",
  oposição: "Pediu a relação de oposição entre as orações",
  adição: "Pediu a relação de adição entre as orações",
  sintaxe: "Pediu a frase correta (concordância, regência e colocação)",
  "concordância + regência + colocação":
    "Pediu a frase correta conferindo concordância, regência e colocação",
  "regência + colocação": "Pediu a frase correta conferindo regência e colocação",
  "crase/regência": "Pediu a frase correta conferindo crase e regência",
};

/**
 * Comando da questão em resumo simples: o que a questão pediu SOBRE
 * O ASSUNTO, derivado só do que já existe na linha (o que foi
 * cobrado, artigo/inciso, assunto do item). Nunca inventa comando:
 * sem "o que foi cobrado" aproveitável, devolve null e a tela mostra
 * "—" (lacuna para extração das provas reais depois).
 */
export function comandoDaQuestao(
  item: { materia: string; artigo: string },
  linha: LinhaQuestaoPorProva,
): string | null {
  const cobrou = cobrouParaComando(linha.cobrou);
  const chave = chaveSimples(item.materia);
  const assunto = assuntoCurto(item.artigo);
  if (!cobrou) {
    // Sem "o que foi cobrado", o comando só sai do que a linha já
    // sustenta: o artigo cobrado (Leis) ou o assunto gramatical do
    // item (Português). Raciocínio Lógico e Informática vazios
    // ficam "—" para extração posterior, sem comando inventado.
    if (!CHAVES_BASICAS.has(chave) && /^arts?\./.test(linha.artigo.trim())) {
      return `Pediu o que a lei diz no ${artigoParaExibicao(linha.artigo).texto}`;
    }
    if (chave === "portugues") {
      if (/pontuação/i.test(item.artigo)) return "Pediu a pontuação correta da frase";
      if (/concordância/i.test(item.artigo)) return "Pediu a frase com a concordância correta";
      if (/colocação/i.test(item.artigo)) return "Pediu a colocação correta do pronome na frase";
      if (/regência/i.test(item.artigo))
        return "Pediu a regência correta (a preposição que o verbo ou o nome pede)";
      if (/crase/i.test(item.artigo)) return "Pediu o uso correto da crase";
    }
    return null;
  }

  if (!CHAVES_BASICAS.has(chave)) {
    // Leis: o que a lei diz sobre o ponto cobrado. Em Penal, quando o
    // parêntese traz a conduta ("indicar outra pessoa como
    // condutora"), o comando é o crime daquela conduta.
    const paren = cobrou.match(/\(([^)]+)\)\s*$/);
    const antes = cobrou.replace(/\s*\([^)]+\)\s*$/, "").trim();
    if (chave === "penal" && paren?.[1] && /^[a-zà-ú]+(ar|er|ir)\b/.test(paren[1])) {
      return truncar(`Pediu o crime de ${minuscula(paren[1].trim())}`);
    }
    const ponto = antes || cobrou;
    const nominal = ponto.length <= 55 && !ponto.includes("→") && !ponto.includes(":");
    return truncar(
      nominal
        ? `Pediu o que a lei diz sobre ${minuscula(ponto)}`
        : `Pediu julgar: ${minuscula(ponto)}`,
    );
  }

  if (chave === "portugues") {
    const descritor = cobrou.split(" — ")[0]?.trim().toLowerCase() ?? "";
    const pronto = COMANDO_PORTUGUES[descritor];
    if (pronto) return pronto;
    if (/crase/i.test(item.artigo)) {
      return truncar(`Pediu o uso correto da crase: ${cobrou}`);
    }
    if (/interpreta|compreensão/i.test(item.artigo)) {
      return truncar(`Pediu, do texto, ${cobrou}`);
    }
    if (/significação/i.test(item.artigo)) {
      return truncar(`Pediu o sentido da palavra no contexto: ${minuscula(cobrou)}`);
    }
    if (/morfologia/i.test(item.artigo)) {
      return truncar(`Pediu sobre ${minuscula(cobrou)} na frase`);
    }
    const sub = subassuntoDaQuestao(item, linha);
    return truncar(
      sub
        ? `Pediu, de ${minuscula(sub)}, ${minuscula(cobrou)}`
        : `Pediu ${minuscula(cobrou)}`,
    );
  }

  if (chave === "matematica") {
    // "O que foi cobrado" traz o contexto e/ou a resposta; o pedido é
    // o cálculo do assunto. Só número = só a resposta registrada.
    const contexto = cobrou.replace(/,\s*R?\$?\s*[\d.,]+\s*$/, "").trim();
    const temContexto = /[a-zà-ú]/i.test(contexto) && contexto.length >= 4;
    const sub = subassuntoDaQuestao(item, linha);
    return truncar(
      temContexto
        ? `Pediu calcular: ${minuscula(contexto)}`
        : sub
          ? `Pediu calcular ${minuscula(sub)}`
          : `Pediu o cálculo (${minuscula(assunto)})`,
    );
  }

  if (chave === "informatica") {
    const sub = subassuntoDaQuestao(item, linha);
    return truncar(
      sub && normSub(sub) !== normSub(cobrou)
        ? `Pediu sobre ${minuscula(sub)}: ${minuscula(cobrou)}`
        : `Pediu sobre ${minuscula(cobrou)}`,
    );
  }

  if (chave === "atualidades") {
    return truncar(`Pediu sobre o fato: ${cobrou}`);
  }

  // Raciocínio Lógico e demais básicas: subassunto da linha, sem
  // repetir o título do cartão.
  const sub = subassuntoDaQuestao(item, linha);
  return truncar(
    sub && normSub(sub) !== normSub(cobrou)
      ? `Pediu, de ${minuscula(sub)}, ${minuscula(cobrou)}`
      : `Pediu ${minuscula(cobrou)}`,
  );
}

/** Descritores de Português → o que FAZER para acertar (ação concreta). */
const COMO_ACERTAR_PORTUGUES: Record<string, string> = {
  reescrita:
    "Comparar com a frase original e marcar a reescrita que mantém o sentido e a norma-padrão",
  concordância:
    "Achar o sujeito, conferir a forma do verbo e marcar a frase com a concordância certa",
  "concordância verbal":
    "Achar o sujeito, conferir a forma do verbo e marcar a concordância verbal certa",
  "concordância nominal":
    "Conferir se o adjetivo concorda com o nome e marcar a concordância nominal certa",
  colocação:
    "Conferir a posição do pronome em relação ao verbo e marcar a colocação certa",
  "colocação desabonada":
    "Eliminar as colocações aceitas e marcar a que a norma-padrão desabona",
  regência:
    "Conferir a preposição que o verbo ou o nome pede e marcar a frase com a regência certa",
  "regência nominal":
    "Conferir a preposição que o nome pede e marcar a regência nominal certa",
  conectivos:
    "Ler as duas orações, conferir a relação entre elas e marcar o conectivo certo",
  coesão: "Conferir a ligação entre as partes do texto e marcar a coesão certa",
  "reescrita/coesão":
    "Comparar com o original, conferir a ligação entre as partes e marcar a reescrita certa",
  "voz passiva":
    "Passar a frase para a voz passiva conferindo quem sofre a ação e marcar a que mantém o sentido",
  substituição:
    "Trocar a palavra destacada em cada alternativa e marcar a que mantém o sentido no contexto",
  sinônimos: "Testar cada palavra no lugar da destacada e marcar o sinônimo no contexto",
  antônimos: "Testar cada palavra no lugar da destacada e marcar o antônimo no contexto",
  "sentido figurado":
    "Ler a expressão no contexto e marcar o sentido figurado, não o literal",
  lacunas: "Preencher cada lacuna testando a regra e marcar o preenchimento certo",
  oposição: "Conferir a relação de oposição entre as orações e marcar o conectivo certo",
  adição: "Conferir a relação de adição entre as orações e marcar o conectivo certo",
  sintaxe:
    "Conferir sujeito e verbo, a preposição pedida e a posição do pronome; marcar a frase que acerta os três",
  "concordância + regência + colocação":
    "Conferir sujeito e verbo, a preposição pedida e a posição do pronome; marcar a frase que acerta os três",
  "regência + colocação":
    "Conferir a preposição pedida e a posição do pronome; marcar a frase que acerta os dois",
  "crase/regência":
    "Conferir se o verbo pede “a” e se há artigo; marcar a frase com crase e regência certas",
};

/**
 * "O que foi cobrado" como ferramenta de estudo (pedido do dono,
 * 14/12/2026): em vez de só repetir o assunto ("tese do autor"), a
 * coluna mostra COMO ACERTAR esse tipo de questão, como ação que o
 * dono deve fazer — "Ler a conclusão, achar a tese e marcar a
 * alternativa que a repete"; em Sintaxe, "Conferir sujeito e verbo,
 * a preposição pedida e a posição do pronome; marcar a frase que
 * acerta os três" (pedido do dono, 14/12/2026).
 * Derivado só do que já existe na linha (assunto, artigo, comando,
 * o que foi cobrado); o detalhe específico da questão é preservado
 * junto do como acertar, sem duplicar o comando. Sem dado
 * suficiente, devolve null e a tela mostra "—" (lacuna para
 * extração das provas reais depois).
 */
export function comoAcertarQuestao(
  item: { materia: string; artigo: string },
  linha: LinhaQuestaoPorProva,
): string | null {
  if (comandoDaQuestao(item, linha) === null) return null;
  const cobrou = cobrouParaComando(linha.cobrou);
  const chave = chaveSimples(item.materia);
  const artigo = /^arts?\./.test(linha.artigo.trim())
    ? artigoParaExibicao(linha.artigo).texto
    : null;

  if (!CHAVES_BASICAS.has(chave)) {
    // Leis: procurar no artigo o ponto cobrado. Em Penal, o crime e
    // a pena que o artigo define, com a conduta do caso preservada.
    if (!cobrou)
      return `Ler o ${artigo} e eliminar a alternativa que troca um elemento; marcar a igual ao que diz a lei`;
    if (chave === "penal") {
      const paren = cobrou.match(/\(([^)]+)\)\s*$/);
      const antes = cobrou.replace(/\s*\([^)]+\)\s*$/, "").trim();
      const detalhe =
        paren?.[1] && antes ? `${antes} (${paren[1].trim()})` : cobrou;
      return truncar(
        artigo
          ? `Conferir no ${artigo} o crime e a pena e marcar a alternativa igual à lei: ${minuscula(detalhe)}`
          : `Conferir o crime e a pena que a lei define e marcar a alternativa igual à lei: ${minuscula(detalhe)}`,
      );
    }
    return truncar(
      artigo
        ? `Ler o ${artigo}, conferir ${minuscula(cobrou)} e eliminar a alternativa que troca um elemento da lei`
        : `Conferir o que a lei diz sobre ${minuscula(cobrou)} e eliminar a alternativa que troca um elemento`,
    );
  }

  if (chave === "portugues") {
    const descritor = cobrou.split(" — ")[0]?.trim().toLowerCase() ?? "";
    const pronto = COMO_ACERTAR_PORTUGUES[descritor];
    if (pronto) return pronto;
    if (/tese do autor|ponto de vista do autor|objetivo do autor|opinião do autor|posiciona/i.test(cobrou)) {
      return "Ler a conclusão, achar a tese e marcar a alternativa que a repete";
    }
    if (/ideia geral|título|enfatiza|defende|ratificada/i.test(cobrou) || /noções gerais/i.test(item.artigo)) {
      return cobrou
        ? truncar(
            `Resumir o texto numa frase e marcar a que cobre o todo, não só um detalhe: ${minuscula(cobrou)}`,
          )
        : "Resumir o texto numa frase e marcar a que cobre o todo, não só um detalhe";
    }
    if (!cobrou) {
      if (/pontuação/i.test(item.artigo))
        return "Conferir cada sinal na frase e marcar a pontuação certa";
      if (/concordância/i.test(item.artigo))
        return "Achar o sujeito, conferir a forma do verbo e marcar a concordância certa";
      if (/colocação/i.test(item.artigo))
        return "Conferir a posição do pronome em relação ao verbo e marcar a colocação certa";
      if (/regência/i.test(item.artigo))
        return "Conferir a preposição que o verbo ou o nome pede e marcar a regência certa";
      if (/crase/i.test(item.artigo))
        return "Conferir se o verbo pede “a” e se há artigo; marcar onde vira “à”";
      return null;
    }
    if (/crase/i.test(item.artigo)) {
      return truncar(`Conferir se o verbo pede “a” e se há artigo; marcar onde vira “à”: ${cobrou}`);
    }
    if (/significação/i.test(item.artigo)) {
      return truncar(`Testar a palavra no contexto e marcar o sentido certo: ${minuscula(cobrou)}`);
    }
    if (/morfologia/i.test(item.artigo)) {
      return truncar(`Conferir a forma da palavra na frase e marcar a certa: ${minuscula(cobrou)}`);
    }
    if (/interpreta|compreensão/i.test(item.artigo)) {
      return truncar(
        `Voltar ao trecho do texto, conferir ${minuscula(cobrou)} e marcar o que o texto afirma`,
      );
    }
    if (/sintaxe/i.test(item.artigo)) {
      return truncar(
        `Conferir sujeito e verbo, a preposição pedida e a posição do pronome; marcar a frase certa: ${minuscula(cobrou)}`,
      );
    }
    const sub = subassuntoDaQuestao(item, linha);
    return truncar(
      sub
        ? `Conferir ${minuscula(sub)} na frase e marcar a alternativa certa: ${minuscula(cobrou)}`
        : `Conferir na frase e marcar a alternativa certa: ${minuscula(cobrou)}`,
    );
  }

  if (chave === "matematica") {
    const sub = subassuntoDaQuestao(item, linha);
    return truncar(
      cobrou
        ? `Montar a conta${sub ? ` de ${minuscula(sub)}` : ""}, calcular e marcar o resultado: ${minuscula(cobrou)}`
        : `Montar a conta, calcular e marcar o resultado`,
    );
  }

  if (chave === "informatica") {
    const sub = subassuntoDaQuestao(item, linha);
    return truncar(
      `Marcar a função/comando certo${sub ? ` de ${minuscula(sub)}` : ""}, lembrando onde fica e para que serve: ${minuscula(cobrou)}`,
    );
  }

  if (chave === "atualidades") {
    return truncar(
      `Conferir lugar, data e órgão do fato e eliminar a alternativa que troca um detalhe: ${cobrou}`,
    );
  }

  // Raciocínio Lógico e demais básicas: o caminho certo do assunto,
  // com o detalhe da questão preservado.
  if (/sequência/i.test(item.artigo)) {
    return truncar(`Achar o padrão em blocos, conferir o próximo termo e marcar: ${minuscula(cobrou)}`);
  }
  if (/negação/i.test(item.artigo)) {
    return truncar(`Negar a frase trocando o conectivo certo e marcar a negação correta: ${minuscula(cobrou)}`);
  }
  if (/diagrama/i.test(item.artigo)) {
    return truncar(`Desenhar os grupos, conferir a interseção e marcar o que o diagrama garante: ${minuscula(cobrou)}`);
  }
  if (/orientação/i.test(item.artigo)) {
    return truncar(`Montar a ordem das posições e marcar a posição/direção certa: ${minuscula(cobrou)}`);
  }
  return truncar(
    `Testar cada alternativa contra as premissas e marcar só a conclusão que segue com certeza: ${minuscula(cobrou)}`,
  );
}
