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
  /** Códigos dos cargos a que esta matéria pertence; vazio = todos. */
  cargos?: string[];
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
  /** Vagas deste cargo ("1.200 vagas"), quando o edital separa por cargo. */
  vagas?: string | null;
  /** Taxa deste cargo ("R$ 250,00"), quando o edital separa por cargo. */
  taxa?: string | null;
  /** Duração da prova deste cargo ("4h"), quando separada. */
  duracao?: string | null;
  /** Data da prova deste cargo dd/mm/aaaa, quando separada. */
  dataProva?: string | null;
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
  "Contabilidade Geral",
  "Noções de Direito Constitucional",
  "Noções de Direito Administrativo",
  "Noções de Direito Penal",
  "Noções de Direito Processual Penal",
  "Noções de Direito Processual Civil",
  "Noções de Direito do Trabalho",
  "Noções de Direito Processual do Trabalho",
  "Noções de Direito Processual de Trabalho",
  "Noções de Administração Pública",
  "Medicina Legal",
  "Direito Tributário",
  "Direito Empresarial",
  "Banco de Dados",
  "Psicologia Clínica",
  "Psicologia Organizacional",
  "Fundamentos do Serviço Social",
  "Raciocínio Lógico-Matemático",
  "Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero",
  "Noções de Administração e Gestão Documental",
  "Noções de Tecnologia e Inteligência Artificial",
  "Matemática Financeira e Estatística",
  "Administração",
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


/** Normaliza "4/1/2027" para "04/01/2027" (cronograma Cebraspe usa sem zero). */
function normalizarData(data: string): string {
  const m = data.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!m) return data;
  return `${m[1]!.padStart(2, "0")}/${m[2]!.padStart(2, "0")}/${m[3]}`;
}

const DATA_RE = /\d{1,2}\/\d{1,2}\/\d{4}/g;

/**
 * Data da prova: a data do cronograma associada à aplicação das provas,
 * não a primeira data perto da palavra "prova" (divulgação dos locais,
 * gabaritos e recursos também citam prova e vêm antes/depois no anexo).
 */
function extrairDataProva(texto: string): string | null {
  const diretas = [
    /aplica[çc][ãa]o das provas[^0-9]{0,60}?(\d{1,2}\/\d{1,2}\/\d{4})/i,
    /provas? (?:objetivas? e discursiva|objetiva e discursiva)[^.]{0,60}?(\d{1,2}\/\d{1,2}\/\d{4})/i,
    /realiza[çc][ãa]o das provas[^0-9]{0,60}?(\d{1,2}\/\d{1,2}\/\d{4})/i,
    /provas? ser[ãa]o realizadas?[^.]{0,80}?dia\s+(\d{1,2}\/\d{1,2}\/\d{4})/i,
    /prova ser[áa] aplicada em\s+(\d{1,2}\/\d{1,2}\/\d{4})/i,
  ];
  for (const re of diretas) {
    const m = texto.match(re);
    if (m) return normalizarData(m[1]!);
  }
  // Pontua cada data pelo contexto; divulgação/consulta/gabarito/recurso
  // perto da data derruba, aplicação/realização das provas levanta.
  let melhor: { data: string; pontos: number } | null = null;
  for (const m of texto.matchAll(DATA_RE)) {
    const antes = semAcento(texto.slice(Math.max(0, m.index! - 120), m.index));
    const depois = semAcento(texto.slice(m.index! + m[0].length, m.index! + m[0].length + 80));
    if (!/prova/.test(antes + depois)) continue;
    let pontos = 0;
    if (/aplicacao das provas|realizacao das provas/.test(antes)) pontos += 5;
    if (/provas objetivas e discursiva/.test(antes)) pontos += 4;
    if (/divulgacao|consulta|locais de prova|gabarito|recurso|resultado|inscri/.test(antes)) pontos -= 6;
    if (/divulgacao|consulta|gabarito|recurso/.test(depois)) pontos -= 3;
    if (!melhor || pontos > melhor.pontos) melhor = { data: m[0], pontos };
  }
  return melhor && melhor.pontos > 0 ? normalizarData(melhor.data) : null;
}

/**
 * Total de questões: soma P1+P2 do quadro de etapas quando houver
 * ("(P1) Objetiva Conhecimentos gerais 20 ... (P2) ... específicos 40"),
 * senão o total declarado ("60 questões").
 */
function extrairQuestoes(texto: string): number | null {
  // No PDF o quadro sai "( P 1 ) Objetiva Conhecimentos gerais 20" e o
  // cabeçalho da página seguinte entra entre P1 e P2.
  const p1 = texto.match(/\(\s*P\s*1\s*\)[^0-9]{0,90}?(\d{1,3})\b/i);
  const p2 = texto.match(/\(\s*P\s*2\s*\)[^0-9]{0,90}?(\d{1,3})\b/i);
  if (p1 && p2) return Number(p1[1]) + Number(p2[1]);
  const basicos = texto.match(/conhecimentos (?:b[áa]sicos|gerais)\s+(\d{1,3})\b.{0,220}?conhecimentos espec[íi]ficos\s+(\d{1,3})\b/i);
  if (basicos) return Number(basicos[1]) + Number(basicos[2]);
  // Tabela FCC (Capítulo 9): "Conhecimentos Básicos / Conhecimentos
  // Específicos / Prova Discursiva-Redação | 20 / 40 / 1 | 1 / 3 | 4h30min"
  const tabela = texto.match(
    /conhecimentos b[áa]sicos\s*\/\s*conhecimentos espec[íi]ficos[^|]{0,80}\|\s*(\d{1,3})\s*\/\s*(\d{1,3})\b/i,
  );
  if (tabela) return Number(tabela[1]) + Number(tabela[2]);
  const total = texto.match(/(\d{2,3})\s+quest[õo]es/i);
  return total ? Number(total[1]) : null;
}

/**
 * Fim das inscrições: num período "12/11/2026 a 4/1/2027" vale a segunda
 * data, esteja o período antes ou depois do rótulo no cronograma.
 * Período de isenção não conta.
 */
function extrairInscricoesAte(texto: string): string | null {
  // Cronograma Cebraspe: "Período de solicitação de inscrições
  // 15/10 a 16/12/2026" (ano só na segunda data; isenção vem antes).
  const periodo = texto.match(
    /per[íi]odo de solicita[çc][ãa]o de inscri[çc][õo]es\s+\d{1,2}\/\d{1,2}(?:\/\d{4})?\s+a\s+(\d{1,2}\/\d{1,2}\/\d{4})/i,
  );
  if (periodo) return normalizarData(periodo[1]!);
  for (const m of texto.matchAll(/(\d{1,2}\/\d{1,2}\/\d{4})\s+a\s+(\d{1,2}\/\d{1,2}\/\d{4})/g)) {
    // Rótulo costuma vir logo depois do período; olhar antes pega a
    // isenção da linha anterior do cronograma e derruba o período certo.
    const contexto = semAcento(
      texto.slice(Math.max(0, m.index! - 30), m.index! + m[0].length + 90),
    );
    if (/inscri/.test(contexto) && !/isencao/.test(contexto)) return normalizarData(m[2]!);
  }
  const periodoHoras = texto.match(
    /inscri[çc][õo]es ficar[ãa]o abertas[^.]{0,120}?dia\s+\d{1,2}\/\d{1,2}\/\d{4}\s+[àa]s\s+\d{1,2}h\d{0,2}(?:min)?\s+do dia\s+(\d{1,2}\/\d{1,2}\/\d{4})/i,
  );
  if (periodoHoras) return normalizarData(periodoHoras[1]!);
  const ate = texto.match(
    /inscri[çc][õo]es[^.]{0,100}?at[ée]\s+(?:as?\s+\d+h[^.]{0,30}?)?(\d{1,2}\/\d{1,2}\/\d{4})/i,
  );
  return ate ? normalizarData(ate[1]!) : null;
}

/** Data final do pagamento da taxa, quando o cronograma declara. */
function extrairTaxaAte(texto: string): string | null {
  const m =
    texto.match(/data final para o pagamento da taxa[^0-9]{0,60}?(\d{1,2}\/\d{1,2}\/\d{4})/i) ??
    texto.match(/pagamento da taxa[^.]{0,80}?at[ée]\s+(\d{1,2}\/\d{1,2}\/\d{4})/i) ??
    texto.match(/data limite para o pagamento[^.]{0,80}?dia\s+(\d{1,2}\/\d{1,2}\/\d{4})/i) ??
    texto.match(/gerar o boleto banc[áa]rio at[ée] [àa]s \d{1,2}h do dia\s+(\d{1,2}\/\d{1,2}\/\d{4})/i);
  return m ? normalizarData(m[1]!) : null;
}

/** Extrai os cargos listados no edital, com vagas/taxa/turno próprios. */
function extrairCargos(texto: string): CargoEdital[] {
  const cargos: CargoEdital[] = [];
  const porChave = new Map<string, CargoEdital>();
  const adicionar = (codigo: string, nomeBruto: string): CargoEdital | null => {
    const nome = limpar(nomeBruto)
      .replace(/\s+(REQUISITOS|DESCRI[ÇC][ÃA]O|REMUNERA[ÇC][ÃA]O|JORNADA)\b.*$/i, "")
      .replace(/[.;:|]$/, "")
      .trim();
    if (nome.length < 6 || nome.length > 110) return null;
    if (/^(cargo|área|especialidade|total|vagas)/i.test(nome)) return null;
    const chaveNome = semAcento(tituloBonito(nome));
    const existente =
      (codigo ? cargos.find((c) => c.codigo === codigo) : undefined) ??
      porChave.get(chaveNome) ??
      // "Policial Penal" × "Policial Penal do Estado": mesmo cargo.
      (!codigo
        ? cargos.find((c) => {
            if (c.codigo) return false;
            const outro = semAcento(c.nome);
            return outro.startsWith(`${chaveNome} `) || chaveNome.startsWith(`${outro} `);
          })
        : undefined);
    if (existente) {
      if (!existente.codigo && codigo) existente.codigo = codigo;
      return existente;
    }
    const cargo: CargoEdital = {
      id: novoId("cargo"),
      codigo,
      nome: tituloBonito(nome),
      discursiva: null,
      turno: null,
      vagas: null,
      taxa: null,
      duracao: null,
      dataProva: null,
    };
    cargos.push(cargo);
    porChave.set(chaveNome, cargo);
    return cargo;
  };
  const INICIO =
    "(?:Analista|Assistente|Técnico|Tecnico|Agente|Escrivão|Escrivao|Policial|Oficial|Escrevente|Delegado|Investigador|Perito|Auditor|Procurador|Defensor|Juiz|Promotor)";

  // Tabela de códigos de opção (FCC): "01 | Analista Judiciário – Área
  // Judiciária | Cadastro de Reserva1 | - | ..." (no PDF o "–" pode vir "?").
  for (const m of texto.matchAll(
    new RegExp(`\\b(0\\d|\\d{2})\\s*\\|\\s*(${INICIO}[^|.;]{3,100}?)\\s*\\|`, "gi"),
  )) {
    adicionar(m[1]!, m[2]!.replace(/\s*\?\s*/g, " – "));
  }
  // "01 – Analista Judiciário – Área Judiciária" / "08 - Técnico..."
  for (const m of texto.matchAll(
    new RegExp(`\\b(0\\d|\\d{2})\\s*[–—?-]\\s*(${INICIO}[^.;|\\n]{0,90})`, "gi"),
  )) {
    adicionar(m[1]!, m[2]!);
  }
  // Cebraspe vários cargos: "2.1 CARGO 1: AGENTE DE POLÍCIA REQUISITOS..."
  // e quadro de vagas "Cargo 1: Agente de Polícia 780 60 ...".
  for (const m of texto.matchAll(
    /\bcargo\s+(\d{1,2})\s*:\s*([A-ZÀ-Ú][A-Za-zÀ-ú]+(?:\s+(?:de|da|do|das|dos|e|[A-ZÀ-Ú][A-Za-zÀ-ú]+)){1,6})/gi,
  )) {
    adicionar(m[1]!, m[2]!);
  }
  // Anexo de conteúdo FCC: "Cargo: Analista de Procuradoria – Área de
  // Apoio Administrativo" seguido da primeira matéria dos específicos.
  for (const m of texto.matchAll(
    /\bCargo:\s*((?:Analista|Assistente)[^:.;]{3,80}?)(?=\s+(?:Direito|Administra[çc][ãa]o|Matem[áa]tica|No[çc][õo]es|L[íi]ngua|Contabilidade|Gest[ãa]o)\b)/gi,
  )) {
    adicionar("", m[1]!);
  }
  // Código de opção alfanumérico (B02, C03, D04, E05) colado na área/cargo
  // nas tabelas: "B02 Área de Apoio Administrativo", "E05 Assistente...".
  for (const cargo of cargos) {
    if (cargo.codigo) continue;
    const area = cargo.nome.match(/Área de Apoio ([A-Za-zÀ-ú]+)/i)?.[1];
    const padrao = area
      ? new RegExp(`\\b([A-Z]\\d{2})(?:\\s+[\\d-]+){0,4}\\s+Área de Apoio ${area}\\b`, "i")
      : new RegExp(
          `\\b([A-Z]\\d{2})\\s+${cargo.nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
          "i",
        );
    const m =
      texto.match(padrao) ??
      (area
        ? texto.match(
            new RegExp(`Área de Apoio ${area}(?:\\s+[\\d-]+){0,2}\\s+([A-Z]\\d{2})\\b`, "i"),
          )
        : null);
    if (m) cargo.codigo = m[1]!.toUpperCase();
  }
  // Vagas pela linha da tabela do código: total, ampla, PcD, negros.
  for (const cargo of cargos) {
    if (!cargo.codigo || cargo.vagas) continue;
    for (const m of texto.matchAll(new RegExp(`\\b${cargo.codigo}\\b`, "g"))) {
      const janela = texto.slice(m.index!, m.index! + 320);
      const linha = janela.match(/\b(\d{1,3})\s+\d{1,3}\s+(?:-|–|\d{1,3})\s+\d{1,3}\b/);
      if (linha) {
        cargo.vagas = `${linha[1]} vagas`;
        break;
      }
    }
  }
  // Taxa por escolaridade (FCC): médio × superior.
  const taxaMedio = texto.match(/R\$\s*([\d.]+,\d{2})[^.]{0,60}?ensino m[ée]dio/i)?.[1];
  const taxaSuperior = texto.match(/R\$\s*([\d.]+,\d{2})[^.]{0,60}?ensino superior/i)?.[1];
  for (const cargo of cargos) {
    if (cargo.taxa) continue;
    if (/^assistente/i.test(cargo.nome) && taxaMedio) cargo.taxa = `R$ ${taxaMedio}`;
    if (/^analista/i.test(cargo.nome) && taxaSuperior) cargo.taxa = `R$ ${taxaSuperior}`;
  }
  if (cargos.length === 0) {
    // Cargo único: "cargo de Policial Penal", "vagas para o cargo de X"
    const m = texto.match(/cargo de\s+([A-ZÀ-Ú][^.,;\n]{3,60})/);
    if (m) adicionar("", m[1]!);
  }

  // Vagas por cargo: "45 vagas no cargo de Delegado de Polícia, de 1.200
  // vagas no cargo de Agente de Polícia e de 70 vagas no cargo de Escrivão".
  for (const m of texto.matchAll(
    /(\d{1,3}(?:\.\d{3})*)\s+vagas\s+(?:no|para o)\s+cargo de\s+([A-ZÀ-Ú][A-Za-zÀ-ú]+(?:\s+(?:de|da|do|das|dos|[A-ZÀ-Ú][A-Za-zÀ-ú]+)){1,5})(?=\s*(?:,|;|\.|e de \d|da Polícia|do Estado|todos\b|$))/gi,
  )) {
    const cargo = adicionar("", m[2]!.split(/\s+(?:da|do|de)\s+(?:Pol[íi]cia Civil|Estado)\b/i)[0]!);
    if (cargo && !cargo.vagas) cargo.vagas = `${m[1]} vagas`;
  }
  // Taxa por cargo: "a) Agente de Polícia: R$ 250,00; b) Delegado...: R$ 350,00"
  for (const cargo of cargos) {
    const nomeRe = cargo.nome.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const taxa = texto.match(new RegExp(`${nomeRe}\\s*:\\s*R\\$\\s*([\\d.]+,\\d{2})`, "i"));
    if (taxa) cargo.taxa = `R$ ${taxa[1]}`;
    // Turno/duração por cargo (Cebraspe): "provas objetivas e a prova
    // discursiva para o cargo de Agente de Polícia terão a duração de
    // 4 horas e serão aplicadas ... no turno da tarde."
    const prova = texto.match(
      new RegExp(
        `para o cargo de\\s+${nomeRe}[^.]{0,160}?dura[çc][ãa]o de\\s+(\\d+)\\s*horas?(?:\\s+e\\s+(\\d+)\\s*minutos?)?[^.]{0,160}?turno da\\s+(manh[ãa]|tarde|noite)`,
        "i",
      ),
    );
    if (prova) {
      cargo.duracao = `${prova[1]}h${prova[2] ? String(prova[2]).padStart(2, "0") : ""}`;
      cargo.turno = prova[3]!.toLowerCase();
    }
  }

  // Discursiva por cargo: estudo de caso costuma ser de um cargo só.
  const estudoCaso = texto.match(
    /(?:cargo[^.]{0,40}?)?(\d{2})\s*[–—\-|][^.]{0,160}?estudo de caso/i,
  );
  const temRedacao = /prova discursiva\s*[–—-]\s*reda[çc][ãa]o|discursiva[^.]{0,60}reda[çc][ãa]o|\(P3\)\s*Discursiva\s*Reda[çc][ãa]o/i.test(texto);
  const temEstudoCaso = /estudo de caso/i.test(texto);
  for (const cargo of cargos) {
    if (temEstudoCaso && estudoCaso && cargo.codigo === estudoCaso[1]) {
      cargo.discursiva = "estudo-de-caso";
    } else if (temRedacao) {
      cargo.discursiva = "redacao";
    } else if (temEstudoCaso && cargos.length === 1) {
      cargo.discursiva = "estudo-de-caso";
    }
    if (!cargo.turno) {
      // Turno por cargo: "manhã: Técnico; tarde: Analista" e variações.
      const nomeCurto = semAcento(cargo.nome.split(/[–—-]/)[0]!);
      const textoSemAcento = semAcento(texto);
      const manha = new RegExp(`manha[^.]{0,80}${nomeCurto.split(" ")[0]}`);
      const tarde = new RegExp(`tarde[^.]{0,80}${nomeCurto.split(" ")[0]}`);
      if (manha.test(textoSemAcento) && !tarde.test(textoSemAcento)) cargo.turno = "manhã";
      else if (tarde.test(textoSemAcento) && !manha.test(textoSemAcento)) cargo.turno = "tarde";
    }
  }
  // Ordem do edital: pelo código, quando todos têm código numérico.
  if (cargos.length > 1 && cargos.every((c) => /^\d+$/.test(c.codigo))) {
    cargos.sort((a, b) => Number(a.codigo) - Number(b.codigo));
  }
  return cargos;
}

/**
 * Extrai matérias e tópicos da parte de conteúdo programático.
 * Reconhece cabeçalho de matéria conhecido (com ou sem ":") e tópicos
 * numerados "1 ... 2 ... 5.1 ..." na ordem do edital.
 */
function extrairMaterias(texto: string, cargos: CargoEdital[] = []): { materias: MateriaEdital[]; semGaveta: TopicoEdital[] } {
  const inicioConteudo = (() => {
    // Anexo de conteúdo primeiro: a tabela de provas cita "Conhecimentos
    // Básicos/Específicos" muito antes e geraria gaveta fantasma.
    const anexo = texto.search(/anexo\s+(?:i{1,3}|iv|\d)\s+conte[úu]do program[áa]tico/i);
    if (anexo >= 0) return anexo;
    const idx = texto.search(/objetos de avalia[çc][ãa]o|conhecimentos gerais|conhecimentos b[áa]sicos/i);
    return idx >= 0 ? idx : 0;
  })();
  const trecho = texto.slice(inicioConteudo);

  const materias: MateriaEdital[] = [];
  const semGaveta: TopicoEdital[] = [];
  let grupo = "";
  let atual: MateriaEdital | null = null;

  const nomesOrdenados = [...MATERIAS_CONHECIDAS].sort((a, b) => b.length - a.length);
  const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Cabeçalhos na ordem do edital, incluindo a seção de cada cargo:
  // Cebraspe "22.2.3 CARGO 1: AGENTE DE POLÍCIA", FCC "Conhecimentos
  // Básicos para os Cargos: 01 – ..., 02 – ..." / "para o Cargo: 08 – ..."
  // e "Conhecimentos Específicos 08 – Técnico...". A matéria guarda os
  // cargos da seção onde apareceu; sem seção de cargo, vale para todos.
  const nomesCargos = cargos
    .map((c) => c.nome)
    .sort((a, b) => b.length - a.length)
    .map(escapar)
    .join("|");
  const cabecalho = new RegExp(
    [
      ...(nomesCargos ? [String.raw`\bcargo:\s*(${nomesCargos})\b`] : []),
      String.raw`\bcargo\s+(\d{1,2})\s*:\s*[A-ZÀ-Ú][A-ZÀ-Ú ]{3,50}?(?=\s+\d+\.\d|\s+NOÇÕES|\s+DIREITO|\s+LÍNGUA|$)`,
      String.raw`(conhecimentos b[áa]sicos)\s+para os cargos\s*:\s*(?=[^.]{0,600}?\b\d{1,2}\s*[–—?-])([^.]{0,600}?)\.`,
      String.raw`(conhecimentos b[áa]sicos)\s+para o cargo\s*:\s*(\d{1,2})\s*[–—?-]\s*[^.]{0,90}?\.`,
      String.raw`(conhecimentos espec[íi]ficos)\s+(\d{1,2})\s*[–—?-]\s*(?:Analista|T[ée]cnico)[^.]{0,90}?(?=\s+(?:Noções|Direito|Língua|Matemática|Administração|Banco|DevOps|Psicologia|Fundamentos|Contabilidade|Engenharia|Serviço|Tecnologia)\b)`,
      String.raw`(conhecimentos gerais|conhecimentos espec[íi]ficos|conhecimentos b[áa]sicos)\s*:?`,
      String.raw`noções de direito(?=\s+(?:legislação|noções)\b)`,
      `(${nomesOrdenados.map(escapar).join("|")})\\s*(?:\\([^)]{0,60}\\))?\\s*:`,
    ].join("|"),
    "gi",
  );

  type Parte = { tipo: "grupo" | "materia" | "cargo"; nome: string; corpo: string; cargos: string[] };
  const partes: Parte[] = [];
  let ultimoFim = 0;
  let ultimoNome: string | null = null;
  let ultimoTipo: Parte["tipo"] = "materia";
  let escopo: string[] = [];
  let ultimoEscopo: string[] = [];
  const desloc = nomesCargos ? 1 : 0;
  for (const m of trecho.matchAll(cabecalho)) {
    // "Noções de Estatística:" dentro de Raciocínio Lógico-Matemático é
    // tópico, não gaveta: o nome casado é só o fim de "Noções de ...".
    const nomeMateriaCasado = m[9 + desloc];
    if (
      nomeMateriaCasado &&
      !/^noções/i.test(nomeMateriaCasado) &&
      (/noções de\s*$/i.test(trecho.slice(Math.max(0, m.index! - 12), m.index)) ||
        // "Organização da Administração Pública:" é tópico, não gaveta.
        /\b(?:da|de)\s*$/i.test(trecho.slice(Math.max(0, m.index! - 6), m.index)))
    ) {
      continue;
    }
    if (ultimoNome !== null) {
      partes.push({ tipo: ultimoTipo, nome: ultimoNome, corpo: trecho.slice(ultimoFim, m.index), cargos: ultimoEscopo });
    }
    if (desloc && m[1]) {
      // Seção de específicos de um cargo: escopo é o nome do cargo.
      escopo = [semAcento(m[1])];
      ultimoTipo = "cargo";
      ultimoNome = m[1]!;
    } else if (m[1 + desloc]) {
      escopo = [String(Number(m[1 + desloc]))];
      ultimoTipo = "cargo";
      ultimoNome = `cargo ${m[1 + desloc]}`;
    } else if (m[2 + desloc]) {
      escopo = [...m[3 + desloc]!.matchAll(/\b(\d{1,2})\s*[–—?-]/g)].map((c) => String(Number(c[1])));
      ultimoTipo = "grupo";
      ultimoNome = m[2 + desloc]!;
    } else if (m[4 + desloc]) {
      escopo = [String(Number(m[5 + desloc]))];
      ultimoTipo = "grupo";
      ultimoNome = m[4 + desloc]!;
    } else if (m[6 + desloc]) {
      escopo = [String(Number(m[7 + desloc]))];
      ultimoTipo = "grupo";
      ultimoNome = m[6 + desloc]!;
    } else if (m[8 + desloc]) {
      ultimoTipo = "grupo";
      ultimoNome = m[8 + desloc]!;
      // "Conhecimentos Gerais para todos os cargos": sem escopo de cargo.
      if (/^\s*para todos os cargos/i.test(trecho.slice(m.index! + m[0].length, m.index! + m[0].length + 30))) {
        escopo = [];
      }
    } else if (/^noções de direito$/i.test(m[0].trim())) {
      ultimoTipo = "grupo";
      ultimoNome = "Noções de Direito";
    } else {
      ultimoTipo = "materia";
      ultimoNome = m[9 + desloc]!;
    }
    ultimoEscopo = escopo;
    ultimoFim = m.index! + m[0].length;
  }
  if (ultimoNome !== null) {
    partes.push({ tipo: ultimoTipo, nome: ultimoNome, corpo: trecho.slice(ultimoFim), cargos: ultimoEscopo });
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
    if (parte.tipo === "cargo") {
      // Grupo já aberto (Específicos) continua valendo para a seção do
      // cargo; quando o grupo vem depois do cargo, ele sobrescreve.
      continue;
    }
    if (parte.tipo === "grupo") {
      grupo = tituloBonito(parte.nome);
      continue;
    }
    const nome = tituloBonito(parte.nome);
    if (
      semAcento(nome) === "raciocinio logico" &&
      materias.length > 0 &&
      semAcento(materias[materias.length - 1]!.nome) === "raciocinio logico-matematico" &&
      (materias[materias.length - 1]!.cargos ?? []).join(",") === parte.cargos.join(",")
    ) {
      // "Raciocínio Lógico:" é o primeiro tópico de Raciocínio
      // Lógico-Matemático, não matéria separada.
      materias[materias.length - 1]!.topicos.push(...topicosDoCorpo(parte.corpo));
      continue;
    }
    if (
      semAcento(nome) === "administracao publica" &&
      materias.length > 0 &&
      semAcento(materias[materias.length - 1]!.nome) === "direito constitucional" &&
      (materias[materias.length - 1]!.cargos ?? []).join(",") === parte.cargos.join(",")
    ) {
      // "Administração Pública: estruturas básicas..." é tópico do
      // Constitucional (arts. 37 a 41), não matéria separada.
      materias[materias.length - 1]!.topicos.push(...topicosDoCorpo(parte.corpo));
      continue;
    }
    const existente = materias.find(
      (m) =>
        semAcento(m.nome) === semAcento(nome) &&
        semAcento(m.grupo) === semAcento(grupo) &&
        (m.cargos ?? []).join(",") === parte.cargos.join(","),
    );
    const topicos = topicosDoCorpo(parte.corpo);
    if (existente) {
      // Mesmo nome e grupo (básicos repetidos por cargo): aproveita uma vez.
      if (existente.topicos.length === 0) existente.topicos = topicos;
      atual = existente;
    } else {
      atual = { id: novoId("materia"), nome, grupo, topicos, cargos: parte.cargos };
      materias.push(atual);
    }
  }
  void atual;
  // "Administração Pública:" citado dentro do corpo de "Noções de
  // Administração Pública" não é gaveta nova: nome contido em outro do
  // mesmo grupo e cargo cai fora.
  const limpas = materias.filter(
    (m) =>
      !materias.some(
        (outra) =>
          outra !== m &&
          semAcento(outra.grupo) === semAcento(m.grupo) &&
          (outra.cargos ?? []).join(",") === (m.cargos ?? []).join(",") &&
          semAcento(outra.nome).endsWith(semAcento(m.nome)) &&
          outra.nome.length > m.nome.length,
      ),
  );
  return { materias: limpas, semGaveta };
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
  const { materias, semGaveta } = extrairMaterias(texto, cargos);
  const pareceEdital =
    /edital/i.test(texto) &&
    (materias.length >= 2 || cargos.length >= 1) &&
    /concurso|vagas|cargo/i.test(texto);
  if (!pareceEdital) {
    return { ok: false, motivo: "nao-parece-edital", paginas };
  }

  const vagasM = texto.match(/(\d{1,3}(?:\.\d{3})*)\s+vagas/i);
  const cadastroReserva = /cadastro de reserva/i.test(texto);
  const dataProva = extrairDataProva(texto);
  const turnoM =
    texto.match(/turno da (manh[ãa]|tarde|noite)/i) ??
    texto.match(/per[íi]odo da (MANHÃ|TARDE|NOITE)\s*[-–]\s*1ª Etapa: Prova Objetiva/i);
  // Duração: "duração de 4 horas e 30 minutos" ou tabela de provas FCC
  // "... | 1 / 3 | 4h30min". "23h59min" é hora de encerramento das
  // inscrições, nunca duração — sem contexto de prova, não vale.
  const duracaoHoras = texto.match(
    /dura[çc][ãa]o de\s+(\d+)\s*horas?(?:\s+e\s+(\d+)\s*minutos?)?/i,
  );
  const duracaoTabela =
    texto.match(/\|\s*(\d{1,2})h(\d{2})min\b/i) ??
    texto.match(/dura[çc][ãa]o[^.]{0,40}?(\d{1,2})h(\d{2})min/i);
  const duracaoManha =
    texto.match(/dura[çc][ãa]o[^.]{0,180}?(\d{1,2})\s*horas\b/i) ??
    texto.match(/\b(\d{1,2})\s*horas\s+manh[ãa]\b/i);
  const duracao = duracaoHoras
    ? `${duracaoHoras[1]}h${duracaoHoras[2] ? String(duracaoHoras[2]).padStart(2, "0") : ""}`
      : duracaoTabela
        ? `${duracaoTabela[1]}h${duracaoTabela[2]}`
        : duracaoManha
          ? `${duracaoManha[1]}h`
          : null;
  const cidadeM = texto.match(
    /provas? ser[ãa]o realizadas? na cidade de\s+([A-ZÀ-Ú][^.,;]{2,40}?)(?:\s+no dia\b|\s+nos seguintes\b|,|\.|$)/i,
  );
  const questoes = extrairQuestoes(texto);
  const alternativasM = texto.match(/(cinco|quatro)\s+(?:op[çc][õo]es|alternativas)/i);
  const temEstudoCaso = /estudo de caso/i.test(texto);
  const temRedacao = /reda[çc][ãa]o/i.test(texto);
  const inscricoesAte = extrairInscricoesAte(texto);
  const taxaM =
    texto.match(/taxa(?: de inscri[çc][ãa]o)?\s*:\s*R\$\s*([\d.]+,\d{2})/i) ??
    texto.match(/taxa de inscri[çc][ãa]o[^.]{0,80}?R\$\s*([\d.]+,\d{2})/i);
  const concursoM = texto.match(
    /(?:concurso p[úu]blico[^.]{0,80}?cargo de|provimento de (?:\d[\d.]* )?vagas (?:para o|no) cargo de)\s+([^.,;]{3,60})/i,
  );
  const concursoNome = concursoM
    ? tituloBonito(concursoM[1]!.split(/\s+(?:é|constantes|conforme)\b/i)[0]!)
    : null;

  return {
    ok: true,
    edital: {
      concurso: concursoNome ?? cargos[0]?.nome ?? null,
      banca,
      vagas:
        cargos.length > 1 && cargos.some((c) => c.vagas)
          ? null
          : vagasM
            ? `${vagasM[1]} vagas`
            : cadastroReserva
              ? "Cadastro de reserva"
              : null,
      dataProva,
      turno: turnoM ? turnoM[1]!.toLowerCase() : null,
      duracao,
      cidadeProva: cidadeM ? limpar(cidadeM[1]!) : null,
      questoes,
      alternativas: alternativasM ? (alternativasM[1]!.toLowerCase() === "cinco" ? 5 : 4) : null,
      discursiva: temEstudoCaso && !temRedacao ? "estudo-de-caso" : temRedacao ? "redacao" : null,
      inscricoesAte,
      taxa:
        cargos.length > 1 && cargos.some((c) => c.taxa) ? null : taxaM ? `R$ ${taxaM[1]}` : null,
      taxaAte: extrairTaxaAte(texto),
      cargos,
      materias,
      semGaveta,
      paginas,
    },
  };
}

/**
 * Só as matérias do cargo escolhido: matéria de seção de outro cargo
 * (Arquivologia do Escrivão, Específicos do Analista) não entra.
 * Matéria sem seção de cargo vale para todos.
 */
export function materiasDoCargo(materias: MateriaEdital[], cargo: CargoEdital | null | undefined): MateriaEdital[] {
  if (!cargo) return materias;
  const codigo = cargo.codigo
    ? /^\d+$/.test(cargo.codigo)
      ? String(Number(cargo.codigo))
      : cargo.codigo.toUpperCase()
    : "";
  const nomeCargo = semAcento(cargo.nome);
  const doCargo = materias.filter(
    (m) =>
      !m.cargos?.length ||
      (codigo !== "" && m.cargos.includes(codigo)) ||
      m.cargos.includes(nomeCargo),
  );
  // Se o filtro esvaziar (edital sem seção por cargo reconhecida), não some tudo.
  return doCargo.length > 0 ? doCargo : materias;
}

/** Cartão de identidade do concurso, como aprovado para o topo do estudo. */
export function cartaoIdentidade(
  edital: Pick<EditalLido, "concurso" | "banca" | "vagas" | "dataProva" | "turno" | "duracao" | "cidadeProva" | "questoes" | "discursiva" | "inscricoesAte" | "taxa" | "taxaAte">,
  cargo?: CargoEdital | null,
): string[] {
  const nome = cargo?.nome ?? edital.concurso ?? "Concurso";
  const linha1 = [
    nome,
    edital.banca ?? "banca a confirmar",
    cargo?.vagas ?? edital.vagas ?? "vagas a confirmar",
  ].join(" · ");
  const turno = cargo?.turno ?? edital.turno;
  const prova = [
    (cargo?.dataProva ?? edital.dataProva)
      ? `Prova: ${cargo?.dataProva ?? edital.dataProva}`
      : "Prova: data a confirmar",
    turno ? `à ${turno === "manhã" ? "manhã" : turno}` : null,
    edital.cidadeProva,
    (cargo?.duracao ?? edital.duracao) ? `${cargo?.duracao ?? edital.duracao} de duração` : null,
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
  const taxa = cargo?.taxa ?? edital.taxa;
  if (edital.inscricoesAte || taxa) {
    linhas.push(
      [
        edital.inscricoesAte ? `Inscrições até ${edital.inscricoesAte}` : null,
        taxa ? `Taxa ${taxa}${edital.taxaAte ? ` até ${edital.taxaAte}` : ""}` : null,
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
