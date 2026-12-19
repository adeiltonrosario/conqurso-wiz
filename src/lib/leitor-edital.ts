/**
 * Leitor de edital — desenho aprovado pelo dono em 19/12/2026:
 * "Edital entra inteiro, gaveta confere, plano monta."
 *
 * Lê o texto inteiro do edital (PDF com texto ou texto colado) e extrai,
 * sem inventar dado: cargo(s), banca, vagas, data/turno/duração da prova,
 * formato (questões + discursiva: redação ou estudo de caso),
 * inscrições/taxa, matérias e tópicos numerados em árvore
 * (matéria > tópico > subtópico).
 *
 * Campo não encontrado fica null e a tela mostra "não encontrado" /
 * "a confirmar". Arquivo que não parece edital (ex.: boleto de 1 página)
 * é rejeitado: nada é salvo. PDF escaneado (sem texto) é avisado como
 * leitura por imagem — a tela pede colar o texto como alternativa.
 */

export type TopicoEdital = {
  id: string;
  /** Numeração do edital ("1", "5.1") ou "" quando o edital não numera. */
  numero: string;
  titulo: string;
  /** 1 = tópico, 2 = subtópico (5.1 mora dentro do 5). */
  nivel: 1 | 2;
};

export type MateriaEdital = {
  id: string;
  nome: string;
  /** Grupo do edital: "Conhecimentos Gerais", "Conhecimentos Específicos"… */
  grupo: string;
  topicos: TopicoEdital[];
};

export type CargoEdital = {
  id: string;
  /** Código de opção do edital ("01", "08"), quando houver. */
  codigo: string;
  nome: string;
  /** Discursiva deste cargo, quando o edital separa por cargo. */
  discursiva: "redacao" | "estudo-de-caso" | null;
  /** Turno deste cargo ("manhã"/"tarde"), quando o edital separa. */
  turno: string | null;
};

export type EditalLido = {
  /** Nome do concurso/órgão, quando encontrado. */
  concurso: string | null;
  banca: string | null;
  vagas: string | null;
  /** Data da prova dd/mm/aaaa, quando encontrada. */
  dataProva: string | null;
  turno: string | null;
  duracao: string | null;
  cidadeProva: string | null;
  /** Total de questões objetivas, quando encontrado. */
  questoes: number | null;
  alternativas: number | null;
  discursiva: "redacao" | "estudo-de-caso" | null;
  inscricoesAte: string | null;
  taxa: string | null;
  taxaAte: string | null;
  cargos: CargoEdital[];
  materias: MateriaEdital[];
  /** Tópicos que não caíram em nenhuma matéria — travam o salvar. */
  semGaveta: TopicoEdital[];
  paginas: number | null;
};

export type ResultadoLeitura =
  | { ok: true; edital: EditalLido }
  | { ok: false; motivo: "nao-parece-edital" | "sem-texto"; paginas: number | null };

let seq = 0;
function novoId(prefixo: string): string {
  seq += 1;
  return `${prefixo}-${seq}`;
}

function limpar(texto: string): string {
  return texto.replace(/\s+/g, " ").trim();
}

function semAcento(texto: string): string {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

const BANCAS: [RegExp, string][] = [
  [/cebraspe|cespe/i, "Cebraspe"],
  [/funda[çc][ãa]o carlos chagas|\bFCC\b/i, "FCC"],
  [/vunesp/i, "VUNESP"],
  [/fgv|funda[çc][ãa]o getulio vargas/i, "FGV"],
  [/fundatec/i, "Fundatec"],
  [/ibfc/i, "IBFC"],
  [/aocp/i, "AOCP"],
  [/quadrix/i, "Quadrix"],
  [/idecan/i, "Idecan"],
  [/sele[çc][ãa]o|consulplan/i, "Consulplan"],
];

/** Matérias conhecidas para reconhecer cabeçalhos de gaveta no conteúdo. */
const MATERIAS_CONHECIDAS = [
  "Língua Portuguesa",
  "Matemática e Raciocínio Lógico",
  "Matemática",
  "Raciocínio Lógico",
  "Noções de Informática",
  "Informática",
  "Atualidades",
  "Ética no Serviço Público",
  "Legislação Estadual",
  "Legislação Especial",
  "Direito Administrativo",
  "Direito Constitucional",
  "Direito Penal",
  "Direito Processual Penal",
  "Direito Processual Civil",
  "Direito Civil",
  "Direito do Trabalho",
  "Direito Processual do Trabalho",
  "Execução Penal",
  "Noções de Direitos Humanos e Participação Social",
  "Noções de Direitos Humanos",
  "Direitos Humanos",
  "Noções dos Direitos das Pessoas com Deficiência",
  "Noções de Gestão de Pessoas",
  "Noções de Legislação",
  "Noções de Contabilidade",
  "Contabilidade",
  "Estatística",
  "Arquivologia",
  "Administração Pública",
  "Legislação Interna",
];

function tituloBonito(nome: string): string {
  const limpo = limpar(nome).replace(/[:.]$/, "");
  const conhecido = MATERIAS_CONHECIDAS.find((m) => semAcento(m) === semAcento(limpo));
  if (conhecido) return conhecido;
  // Caixa alta do edital vira título legível, sem mudar as palavras.
  if (limpo === limpo.toUpperCase() && /[A-ZÀ-Ú]/.test(limpo)) {
    return limpo
      .toLowerCase()
      .replace(/(^|\s)([a-zà-ú])/g, (_, espaco: string, letra: string) => espaco + letra.toUpperCase())
      .replace(/\b(De|Da|Do|Das|Dos|E|Em|No|Na)\b/g, (p) => p.toLowerCase());
  }
  return limpo;
}

function acharData(texto: string, padroes: RegExp[]): string | null {
  for (const padrao of padroes) {
    const m = texto.match(padrao);
    if (m) return m[1] ?? m[0];
  }
  return null;
}

/** Extrai os cargos listados no edital (código de opção + nome). */
function extrairCargos(texto: string): CargoEdital[] {
  const cargos: CargoEdital[] = [];
  const vistos = new Set<string>();
  const adicionar = (codigo: string, nomeBruto: string) => {
    const nome = limpar(nomeBruto).replace(/[.;:]$/, "");
    if (nome.length < 6 || nome.length > 110) return;
    const chave = semAcento(nome);
    if (vistos.has(chave)) return;
    vistos.add(chave);
    cargos.push({ id: novoId("cargo"), codigo, nome: tituloBonito(nome), discursiva: null, turno: null });
  };

  // "01 – Analista Judiciário – Área Judiciária" / "08 - Técnico Judiciário..."
  for (const m of texto.matchAll(
    /\b(0\d|\d{2})\s*[–—-]\s*((?:Analista|Técnico|Tecnico|Agente|Escrivão|Escrivao|Policial|Oficial|Escrevente|Delegado|Investigador|Perito|Auditor|Procurador|Defensor|Juiz|Promotor)[^.;\n]{0,90})/gi,
  )) {
    adicionar(m[1]!, m[2]!);
  }
  if (cargos.length === 0) {
    // Cargo único: "cargo de Policial Penal", "vagas para o cargo de X"
    const m = texto.match(/cargo de\s+([A-ZÀ-Ú][^.,;\n]{3,60})/);
    if (m) adicionar("", m[1]!);
  }

  // Discursiva por cargo: estudo de caso costuma ser de um cargo só.
  const estudoCaso = texto.match(
    /(?:cargo[^.]{0,40}?)?(\d{2})\s*[–—-][^.]{0,120}?estudo de caso/i,
  );
  const temRedacao = /prova discursiva\s*[–—-]\s*reda[çc][ãa]o|discursiva[^.]{0,60}reda[çc][ãa]o/i.test(texto);
  const temEstudoCaso = /estudo de caso/i.test(texto);
  for (const cargo of cargos) {
    if (temEstudoCaso && estudoCaso && cargo.codigo === estudoCaso[1]) {
      cargo.discursiva = "estudo-de-caso";
    } else if (temRedacao) {
      cargo.discursiva = "redacao";
    } else if (temEstudoCaso && cargos.length === 1) {
      cargo.discursiva = "estudo-de-caso";
    }
    // Turno por cargo: "manhã: Técnico; tarde: Analista" e variações.
    const nomeCurto = semAcento(cargo.nome.split(/[–—-]/)[0]!);
    const textoSemAcento = semAcento(texto);
    const manha = new RegExp(`manha[^.]{0,80}${nomeCurto.split(" ")[0]}`);
    const tarde = new RegExp(`tarde[^.]{0,80}${nomeCurto.split(" ")[0]}`);
    if (manha.test(textoSemAcento) && !tarde.test(textoSemAcento)) cargo.turno = "manhã";
    else if (tarde.test(textoSemAcento) && !manha.test(textoSemAcento)) cargo.turno = "tarde";
  }
  return cargos;
}

/**
 * Extrai matérias e tópicos da parte de conteúdo programático.
 * Reconhece cabeçalho de matéria conhecido (com ou sem ":") e tópicos
 * numerados "1 ... 2 ... 5.1 ..." na ordem do edital.
 */
function extrairMaterias(texto: string): { materias: MateriaEdital[]; semGaveta: TopicoEdital[] } {
  const inicioConteudo = (() => {
    const idx = texto.search(
      /objetos de avalia[çc][ãa]o|conte[úu]do program[áa]tico|conhecimentos gerais|conhecimentos b[áa]sicos/i,
    );
    return idx >= 0 ? idx : 0;
  })();
  const trecho = texto.slice(inicioConteudo);

  const materias: MateriaEdital[] = [];
  const semGaveta: TopicoEdital[] = [];
  let grupo = "";
  let atual: MateriaEdital | null = null;

  const nomesOrdenados = [...MATERIAS_CONHECIDAS].sort((a, b) => b.length - a.length);
  const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const cabecalho = new RegExp(
    `(conhecimentos gerais|conhecimentos espec[íi]ficos|conhecimentos b[áa]sicos)(?:\\s+para os cargos)?\\s*:?|(${nomesOrdenados
      .map(escapar)
      .join("|")})\\s*(?:\\([^)]{0,60}\\))?\\s*:`,
    "gi",
  );

  const partes: { tipo: "grupo" | "materia"; nome: string; corpo: string }[] = [];
  let ultimoFim = 0;
  let ultimoNome: string | null = null;
  let ultimoTipo: "grupo" | "materia" = "materia";
  for (const m of trecho.matchAll(cabecalho)) {
    if (ultimoNome !== null) {
      partes.push({ tipo: ultimoTipo, nome: ultimoNome, corpo: trecho.slice(ultimoFim, m.index) });
    }
    const nome = (m[1] ?? m[2])!;
    ultimoTipo = /^conhecimentos/i.test(nome) ? "grupo" : "materia";
    ultimoNome = nome;
    ultimoFim = m.index! + m[0].length;
  }
  if (ultimoNome !== null) {
    partes.push({ tipo: ultimoTipo, nome: ultimoNome, corpo: trecho.slice(ultimoFim) });
  }

  const topicosDoCorpo = (corpo: string): TopicoEdital[] => {
    // Corta o corpo no fim do conteúdo (assinaturas, anexos seguintes).
    const corte = corpo.search(
      /anexo\s+(i{1,3}|iv|\d)\b|cronograma previsto|secret[áa]ri[oa] de/i,
    );
    const textoCorpo = limpar(corte > 200 ? corpo.slice(0, corte) : corpo);
    const topicos: TopicoEdital[] = [];
    const numerados = [...textoCorpo.matchAll(/(?:^|\s)(\d+(?:\.\d+){0,2})\s+([A-ZÀ-Ú][^]*?)(?=\s\d+(?:\.\d+){0,2}\s+[A-ZÀ-Ú]|$)/g)];
    if (numerados.length >= 2) {
      for (const m of numerados) {
        const numero = m[1]!;
        const titulo = limpar(m[2]!).replace(/[.;]$/, "");
        if (titulo.length < 3 || titulo.length > 220) continue;
        topicos.push({
          id: novoId("topico"),
          numero,
          titulo,
          nivel: numero.includes(".") ? 2 : 1,
        });
      }
      return topicos;
    }
    // Sem numeração: frases separadas por ponto viram tópicos.
    for (const frase of textoCorpo.split(/\.\s+/)) {
      const titulo = limpar(frase).replace(/\.$/, "");
      if (titulo.length < 8 || titulo.length > 220) continue;
      if (/^(considerar|mesmo quando|o conte[úu]do)/i.test(titulo)) continue;
      topicos.push({ id: novoId("topico"), numero: "", titulo, nivel: 1 });
      if (topicos.length >= 40) break;
    }
    return topicos;
  };

  for (const parte of partes) {
    if (parte.tipo === "grupo") {
      grupo = tituloBonito(parte.nome);
      continue;
    }
    const nome = tituloBonito(parte.nome);
    const existente = materias.find(
      (m) => semAcento(m.nome) === semAcento(nome) && semAcento(m.grupo) === semAcento(grupo),
    );
    const topicos = topicosDoCorpo(parte.corpo);
    if (existente) {
      // Mesmo nome e grupo (básicos repetidos por cargo): aproveita uma vez.
      if (existente.topicos.length === 0) existente.topicos = topicos;
      atual = existente;
    } else {
      atual = { id: novoId("materia"), nome, grupo, topicos };
      materias.push(atual);
    }
  }
  void atual;
  return { materias, semGaveta };
}

/**
 * Lê o edital inteiro a partir do texto extraído.
 * `paginas` vem do PDF; texto colado passa null.
 */
export function lerEdital(textoBruto: string, paginas: number | null = null): ResultadoLeitura {
  const texto = limpar(textoBruto.replace(/\[\[p:\d+\]\]/g, " "));
  if (texto.length < 400) {
    // PDF escaneado sem texto ou arquivo vazio: leitura por imagem.
    return { ok: false, motivo: "sem-texto", paginas };
  }

  const banca = BANCAS.find(([re]) => re.test(texto))?.[1] ?? null;
  const cargos = extrairCargos(texto);
  const { materias, semGaveta } = extrairMaterias(texto);
  const pareceEdital =
    /edital/i.test(texto) &&
    (materias.length >= 2 || cargos.length >= 1) &&
    /concurso|vagas|cargo/i.test(texto);
  if (!pareceEdital) {
    return { ok: false, motivo: "nao-parece-edital", paginas };
  }

  const vagasM = texto.match(/(\d{1,3}(?:\.\d{3})*)\s+vagas/i);
  const cadastroReserva = /cadastro de reserva/i.test(texto);
  const dataProva = acharData(texto, [
    /provas?[^.]{0,120}?(\d{1,2}\/\d{1,2}\/\d{4})/i,
    /realizadas?[^.]{0,80}?dia\s+(\d{1,2}\/\d{1,2}\/\d{4})/i,
    /(\d{1,2}\/\d{1,2}\/20\d{2})[^.]{0,60}?(?:prova|turno)/i,
  ]);
  const turnoM = texto.match(/turno da (manh[ãa]|tarde|noite)/i);
  const duracaoM = texto.match(
    /dura[çc][ãa]o de\s+(\d+)\s*horas?(?:\s+e\s+(\d+)\s*minutos?)?|(\d+)h(\d{2})min/i,
  );
  const duracao = duracaoM
    ? duracaoM[3]
      ? `${duracaoM[3]}h${duracaoM[4]}`
      : `${duracaoM[1]}h${duracaoM[2] ? String(duracaoM[2]).padStart(2, "0") : ""}`
    : null;
  const cidadeM = texto.match(/provas? ser[ãa]o realizadas? na cidade de\s+([^.,;]{3,40})/i);
  const questoesM = texto.match(/(\d{2,3})\s+quest[õo]es/i);
  const alternativasM = texto.match(/(cinco|quatro)\s+(?:op[çc][õo]es|alternativas)/i);
  const temEstudoCaso = /estudo de caso/i.test(texto);
  const temRedacao = /reda[çc][ãa]o/i.test(texto);
  const inscricoesAte = acharData(texto, [
    /inscri[çc][õo]es[^.]{0,100}?at[ée]\s+(?:as?\s+\d+h[^.]{0,30}?)?(\d{1,2}\/\d{1,2}\/\d{4})/i,
    /per[íi]odo de[^.]{0,40}?inscri[çc][õo]es[^.]{0,80}?(\d{1,2}\/\d{1,2}\/\d{4})/i,
  ]);
  const taxaM = texto.match(/taxa de inscri[çc][ãa]o[^.]{0,80}?R\$\s*([\d.]+,\d{2})/i);
  const concursoM = texto.match(
    /(?:concurso p[úu]blico para[^.]{0,80}?cargo de|provimento de vagas no cargo de)\s+([^.,;]{3,60})/i,
  );

  return {
    ok: true,
    edital: {
      concurso: concursoM ? tituloBonito(concursoM[1]!) : (cargos[0]?.nome ?? null),
      banca,
      vagas: vagasM ? `${vagasM[1]} vagas` : cadastroReserva ? "Cadastro de reserva" : null,
      dataProva,
      turno: turnoM ? turnoM[1]!.toLowerCase() : null,
      duracao,
      cidadeProva: cidadeM ? limpar(cidadeM[1]!) : null,
      questoes: questoesM ? Number(questoesM[1]) : null,
      alternativas: alternativasM ? (alternativasM[1]!.toLowerCase() === "cinco" ? 5 : 4) : null,
      discursiva: temEstudoCaso && !temRedacao ? "estudo-de-caso" : temRedacao ? "redacao" : null,
      inscricoesAte,
      taxa: taxaM ? `R$ ${taxaM[1]}` : null,
      taxaAte: null,
      cargos,
      materias,
      semGaveta,
      paginas,
    },
  };
}

/** Cartão de identidade do concurso, como aprovado para o topo do estudo. */
export function cartaoIdentidade(
  edital: Pick<EditalLido, "concurso" | "banca" | "vagas" | "dataProva" | "turno" | "duracao" | "cidadeProva" | "questoes" | "discursiva" | "inscricoesAte" | "taxa" | "taxaAte">,
  cargo?: CargoEdital | null,
): string[] {
  const nome = cargo?.nome ?? edital.concurso ?? "Concurso";
  const linha1 = [nome, edital.banca ?? "banca a confirmar", edital.vagas ?? "vagas a confirmar"].join(" · ");
  const turno = cargo?.turno ?? edital.turno;
  const prova = [
    edital.dataProva ? `Prova: ${edital.dataProva}` : "Prova: data a confirmar",
    turno ? `à ${turno === "manhã" ? "manhã" : turno}` : null,
    edital.cidadeProva,
    edital.duracao ? `${edital.duracao} de duração` : null,
  ]
    .filter(Boolean)
    .join(", ");
  const discursiva = cargo?.discursiva ?? edital.discursiva;
  const formato = [
    edital.questoes ? `${edital.questoes} questões` : "questões a confirmar",
    discursiva === "estudo-de-caso"
      ? "discursiva (estudo de caso)"
      : discursiva === "redacao"
        ? "discursiva (redação)"
        : null,
  ]
    .filter(Boolean)
    .join(" + ");
  const linhas = [linha1, prova, formato];
  if (edital.inscricoesAte || edital.taxa) {
    linhas.push(
      [
        edital.inscricoesAte ? `Inscrições até ${edital.inscricoesAte}` : null,
        edital.taxa ? `Taxa ${edital.taxa}${edital.taxaAte ? ` até ${edital.taxaAte}` : ""}` : null,
      ]
        .filter(Boolean)
        .join(" · "),
    );
  }
  return linhas;
}

/* ---------- Conferência: Mover / Juntar / Apagar (sem mutar) ---------- */

export function moverTopico(
  materias: MateriaEdital[],
  semGaveta: TopicoEdital[],
  topicoId: string,
  destinoMateriaId: string,
): { materias: MateriaEdital[]; semGaveta: TopicoEdital[] } {
  let topico: TopicoEdital | undefined;
  const semTopico = materias.map((m) => ({
    ...m,
    topicos: m.topicos.filter((t) => {
      if (t.id === topicoId) topico = t;
      return t.id !== topicoId;
    }),
  }));
  const novaSemGaveta = semGaveta.filter((t) => {
    if (t.id === topicoId) topico = t;
    return t.id !== topicoId;
  });
  if (!topico) return { materias, semGaveta };
  return {
    materias: semTopico.map((m) =>
      m.id === destinoMateriaId ? { ...m, topicos: [...m.topicos, topico!] } : m,
    ),
    semGaveta: novaSemGaveta,
  };
}

export function juntarTopico(materias: MateriaEdital[], topicoId: string): MateriaEdital[] {
  return materias.map((m) => {
    const idx = m.topicos.findIndex((t) => t.id === topicoId);
    if (idx <= 0) return m;
    const anterior = m.topicos[idx - 1]!;
    const atual = m.topicos[idx]!;
    const topicos = m.topicos
      .map((t, i) =>
        i === idx - 1 ? { ...anterior, titulo: `${anterior.titulo} ${atual.titulo}` } : t,
      )
      .filter((_, i) => i !== idx);
    return { ...m, topicos };
  });
}

export function apagarTopico(
  materias: MateriaEdital[],
  semGaveta: TopicoEdital[],
  topicoId: string,
): { materias: MateriaEdital[]; semGaveta: TopicoEdital[] } {
  return {
    materias: materias.map((m) => ({ ...m, topicos: m.topicos.filter((t) => t.id !== topicoId) })),
    semGaveta: semGaveta.filter((t) => t.id !== topicoId),
  };
}
