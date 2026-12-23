/**
 * Nome canônico do assunto — unifica rótulos sinônimos do mesmo assunto.
 *
 * Problema (print do dono, 13/12/2026): no filtro "Assunto do edital em
 * Raciocínio Lógico" o mesmo assunto aparecia em três botões, um por
 * etiqueta de origem: "Sequências Lógico-Matemáticas (1)",
 * "Sequências numéricas (1)" e "Sequências (1)". As questões vieram de
 * provas/cadernos diferentes e cada fonte etiquetou de um jeito; questões
 * já importadas para a nuvem guardam a etiqueta antiga, então renomear só
 * os dados locais não basta — a unificação é feita na exibição/filtro.
 *
 * Regra: só entram sinônimos evidentes do mesmo assunto, sempre dentro da
 * mesma matéria, e o nome que fica é o do Top 7 (leis-resumidas.ts).
 * Assunto realmente diferente (subtema com nome próprio, combinação de
 * dois assuntos, rótulo genérico de lei inteira) NÃO é fundido aqui.
 * Nada muda nas questões nem nas contagens do Top 7 — só o rótulo usado
 * para agrupar e filtrar.
 */

/** Chave de casamento: sem acento, minúscula, pontuação vira espaço. */
function chave(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Sinônimos por matéria: rótulo antigo (chave normalizada) → nome do Top 7.
 * Levantado dos rótulos reais dos Cadernos Muse 1/2/3 em 13/12/2026.
 */
const SINONIMOS: Record<string, Record<string, string>> = {
  "raciocinio logico": {
    sequencias: "Sequências numéricas e figurais",
    "sequencias logico matematicas": "Sequências numéricas e figurais",
    "sequencias numericas": "Sequências numéricas e figurais",
    "associacao deducao logica": "Dedução e estruturas lógicas",
    "deducao associacao": "Dedução e estruturas lógicas",
    "diagramas de venn": "Diagramas lógicos e conjuntos",
    "diagramas de venn conjuntos": "Diagramas lógicos e conjuntos",
    "negacao de proposicao": "Negação e equivalência",
    "negacao logica": "Negação e equivalência",
  },
  "lingua portuguesa": {
    "significacao das palavras": "Significação Contextual de Palavras e Expressões",
    "significacao das palavras sinonimos": "Significação Contextual de Palavras e Expressões",
    sintaxe: "Sintaxe (concordância, regência e colocação)",
    regencia: "Regência verbal e nominal",
    morfologia: "Morfologia (classes de palavras)",
    "pontuacao emprego da virgula": "Pontuação",
  },
  matematica: {
    "sistema linear": "Sistema de equações do 1º grau",
    "aumentos percentuais consecutivos": "Porcentagem e juros simples",
    "porcentagem sucessiva": "Porcentagem e juros simples",
    "porcentagem reajustes sucessivos": "Porcentagem e juros simples",
    "media aritmetica": "Média aritmética simples e ponderada",
    "regra de tres composta": "Regra de três simples e composta",
    "grafico de setores": "Tabelas e gráficos",
    "geometria area": "Geometria (Pitágoras, área e volume)",
    "geometria espacial volume": "Geometria (Pitágoras, área e volume)",
  },
  "nocoes de informatica": {
    "correio eletronico": "Correio eletrônico (envio, anexos, Cc/Cco, spam)",
    excel: "Excel (fórmulas, funções e planilhas)",
    "ms excel 2016 formulas": "Excel (fórmulas, funções e planilhas)",
    word: "Word (edição e formatação de textos)",
    "ms word 2016 impressao": "Word (edição e formatação de textos)",
    "microsoft teams": "MS Teams (chats, reuniões e equipes)",
    onedrive: "OneDrive (armazenamento e compartilhamento)",
    "ms windows 11": "Windows e Explorador de Arquivos",
  },
  "direito constitucional": {
    "administracao publica disposicoes gerais e servidores publicos":
      "Administração Pública e servidores (arts. 37 a 41)",
    "disposicoes gerais na administracao publica":
      "Administração Pública e servidores (arts. 37 a 41)",
    "principios da administracao publica": "Administração Pública e servidores (arts. 37 a 41)",
    "servidores publicos": "Administração Pública e servidores (arts. 37 a 41)",
    "direitos sociais dos trabalhadores": "Direitos Sociais — Direitos dos trabalhadores (art. 7º)",
  },
  // Sem item próprio no Top 7: fica um dos nomes já usados, para o filtro
  // mostrar um botão só em vez de dois para o mesmo assunto.
  "direito processual civil": {
    "coisa julgada no processo civil": "Coisa Julgada",
  },
  "direito digital lgpd": {
    "sancoes administrativas lgpd": "Sanções Administrativas da LGPD",
  },
};

/**
 * Nome único do assunto dentro da matéria. Rótulo sem sinônimo conhecido
 * volta como veio (só aparado); matéria ausente/desconhecida não funde nada.
 */
export function assuntoCanonico(
  materia: string | undefined,
  assunto: string | undefined,
): string | undefined {
  const rotulo = assunto?.trim();
  if (!rotulo) return undefined;
  if (!materia) return rotulo;
  return SINONIMOS[chave(materia)]?.[chave(rotulo)] ?? rotulo;
}

/**
 * Assunto misturado — correção (print do dono, 23/12/2026).
 *
 * A questão de lavagem de dinheiro (VUNESP 2024) aparecia sob o cabeçalho
 * "Código Penal — artigos 293 a 305": ao importar, o assunto escolhido na
 * tela era carimbado em TODAS as questões salvas, fosse ele o assunto real
 * ou não. Questão de outro assunto sob cabeçalho errado não pode ficar.
 *
 * Correção em duas pontas: a importação não carimba mais (Quest API e
 * busca por link guardam o assunto real da questão), e esta função
 * corrige o que já está salvo no acervo/nuvem, na leitura, em todo o
 * aplicativo. Só corrige com prova no próprio enunciado:
 *  - tema de lei especial nomeado no enunciado (lavagem de dinheiro,
 *    drogas, armas...) com assunto guardado de outro tema: o assunto
 *    passa a ser o tema real, lido do enunciado;
 *  - assunto que é faixa de artigos ("artigos 293 a 305") e o enunciado
 *    só cita artigo fora da faixa: o assunto errado sai (lacuna honesta,
 *    nada inventado).
 * Sem prova no enunciado, nada muda.
 */
const TEMAS_LEI_ESPECIAL: { rotulo: string; marcas: string[] }[] = [
  { rotulo: "Lavagem de dinheiro (Lei nº 9.613/1998)", marcas: ["lavagem de dinheiro", "lei 9 613", "lei n 9 613"] },
  { rotulo: "Organização criminosa (Lei nº 12.850/2013)", marcas: ["organizacao criminosa", "lei 12 850"] },
  { rotulo: "Tráfico de drogas (Lei nº 11.343/2006)", marcas: ["trafico de drogas", "lei 11 343", "lei de drogas"] },
  { rotulo: "Estatuto do Desarmamento (Lei nº 10.826/2003)", marcas: ["estatuto do desarmamento", "lei 10 826"] },
  { rotulo: "Abuso de autoridade (Lei nº 13.869/2019)", marcas: ["abuso de autoridade", "lei 13 869"] },
  { rotulo: "Improbidade administrativa (Lei nº 8.429/1992)", marcas: ["improbidade administrativa", "lei 8 429"] },
  { rotulo: "Crimes hediondos (Lei nº 8.072/1990)", marcas: ["crimes hediondos", "crime hediondo", "lei 8 072"] },
  { rotulo: "Tortura (Lei nº 9.455/1997)", marcas: ["crime de tortura", "lei 9 455"] },
  { rotulo: "Violência doméstica — Lei Maria da Penha (Lei nº 11.340/2006)", marcas: ["maria da penha", "lei 11 340"] },
  { rotulo: "Crimes ambientais (Lei nº 9.605/1998)", marcas: ["crimes ambientais", "crime ambiental", "lei 9 605"] },
  { rotulo: "Licitações (Lei nº 14.133/2021)", marcas: ["lei 14 133", "nova lei de licitacoes"] },
];

type QuestaoComAssunto = {
  materia: string;
  assunto?: string;
  titulo?: string;
  banca?: string;
  ano?: number;
  enunciado: string;
};

/** Assunto real lido do enunciado, quando o guardado é de outro tema. */
export function assuntoCorrigido(q: QuestaoComAssunto): string | undefined {
  const guardado = q.assunto?.trim() || undefined;
  const texto = ` ${chave(q.enunciado)} `;
  // Tema de lei especial: vale o que aparece mais vezes no enunciado
  // (lavagem citada 4× manda mais que a organização criminosa citada 2×).
  let tema: { rotulo: string; vezes: number } | null = null;
  for (const t of TEMAS_LEI_ESPECIAL) {
    const vezes = t.marcas.reduce(
      (s, m) => s + (texto.split(` ${m}`).length - 1),
      0,
    );
    if (vezes && (!tema || vezes > tema.vezes)) tema = { rotulo: t.rotulo, vezes };
  }
  if (tema) {
    const chaveGuardado = guardado ? chave(guardado) : "";
    const chaveTema = chave(tema.rotulo);
    // Já está no tema certo (ou num rótulo que o contém): não mexe.
    if (chaveGuardado && (chaveTema.startsWith(chaveGuardado) || chaveGuardado.includes(chaveTema.split(" lei")[0]!))) {
      return guardado;
    }
    // Só troca com prova de mistura: sem assunto, assunto de faixa de
    // artigos/Código Penal, ou assunto de OUTRO tema de lei especial.
    // Assunto temático comum (ex.: Direitos fundamentais citando a Lei
    // Maria da Penha como exemplo) fica como está.
    const outroTema = TEMAS_LEI_ESPECIAL.some(
      (t) => t.rotulo !== tema!.rotulo && t.marcas.some((m) => chaveGuardado.includes(m)),
    );
    if (!guardado || /artigos? \d+ a \d+/.test(chaveGuardado) || chaveGuardado.includes("codigo penal") || outroTema) {
      return tema.rotulo;
    }
    return guardado;
  }
  // Faixa de artigos no assunto e nenhum artigo citado dentro dela.
  const faixa = guardado?.match(/artigos?\s+(\d+)\s+a\s+(\d+)/i);
  if (faixa) {
    const [ini, fim] = [Number(faixa[1]), Number(faixa[2])];
    const citados = [...q.enunciado.matchAll(/\bart\.?\s*(\d{1,4})\b/gi)].map((m) =>
      Number(m[1]),
    );
    if (citados.length && !citados.some((n) => n >= ini && n <= fim)) {
      return undefined;
    }
  }
  return guardado;
}

/** Questão com assunto e título corrigidos; sem mistura, volta como veio. */
export function corrigirAssuntoMisturado<T extends QuestaoComAssunto>(q: T): T {
  const assunto = assuntoCorrigido(q);
  if (assunto === (q.assunto?.trim() || undefined)) return q;
  const { assunto: _errado, titulo: _tituloErrado, ...resto } = q;
  return {
    ...resto,
    ...(assunto ? { assunto } : {}),
    titulo: [q.materia, assunto, q.banca, q.ano ? String(q.ano) : ""]
      .map((p) => (p ?? "").trim())
      .filter(Boolean)
      .join(" · "),
  } as T;
}
