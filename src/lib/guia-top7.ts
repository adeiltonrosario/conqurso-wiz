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
  /(Reaplicação 2024(?:-11-24)?|reaplicação|Analista 2025|Oficial 2024|Assistente 2024|Psicólogo 2024|Escrevente 2025|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2025|2024)/g;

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
  const curto = limpo.length > 60 ? `${limpo.slice(0, 57).trimEnd()}…` : limpo;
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
  /(Reaplicação 2024-11-24|Reaplicação 2024|reaplicação|Analista 2025|Oficial 2024|Assistente 2024|Psicólogo 2024|Escrevente 2025|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2025|2024)/g;

/** Corta reconciliações e notas que não são citação de questão. */
function cortarNotasFinais(texto: string): string {
  let cortado = semNaoConta(texto);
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
    if (/^(§+\s*\d|parágrafo único|caput|IV|III|II|I|V|VI|VII|VIII|IX|X|\d+|e\s+\d+)/i.test(p)) {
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
    /(Reaplicação 2024|Analista 2025|Oficial 2024|Assistente 2024|Psicólogo 2024|Escrevente 2025|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2025|2024)\s*:\s*\d+\s*\(/g;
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
    /(Reaplicação 2024-11-24|Reaplicação 2024|reaplicação|Analista 2025|Oficial 2024|Assistente 2024|Psicólogo 2024|Escrevente 2025|2024-09-08|2024-11-24|2023-05-28|08\/09|2023|2021|2018|2025|2024)?\s*Q(\d{1,3})(?!\d)/g;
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
