import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { mensagemDeCreditoEsgotado, runAIJson, runAI } from "./ai-gateway.server";

/**
 * Marcação de cores usada em todos os textos gerados:
 *   {{azul|texto}} {{vermelho|texto}} {{amarelo|texto}}
 */
const COR_INSTRUCOES = `Destaque termos usando exatamente a marcação {{azul|texto}}, {{vermelho|texto}} ou {{amarelo|texto}}.
Use azul para conectivos de adição/conclusão e construções corretas, vermelho para oposição/ressalva e erros, amarelo para termos idênticos ao gabarito ou palavras-chave.`;

export type Redacao = {
  titulo: string;
  introducao: string;
  desenvolvimento: string[];
  conclusao: string;
  linhas: number;
};

export const gerarRedacao = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        tema: z.string().trim().min(5).max(2000),
        modelo: z.string().trim().max(120),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    return await runAIJson<Redacao>(
      `Você é um corretor e redator de bancas de concurso público no Brasil.
Escreva uma redação dissertativa-argumentativa em português formal, com no máximo 35 linhas de ~90 caracteres (nunca ultrapasse).
Estrutura: 1 parágrafo de introdução, 2 ou 3 de desenvolvimento e 1 de conclusão com proposta de intervenção.
${COR_INSTRUCOES}
Formato JSON: {"titulo":string,"introducao":string,"desenvolvimento":string[],"conclusao":string,"linhas":number}`,
      `Modelo de redação escolhido: ${data.modelo || "padrão de banca"}.
Tema ou estudo de caso: ${data.tema}`,
    );
  });

export type Alternativa = {
  letra: string;
  texto: string;
  correta: boolean;
  explicacao: string;
};

export type Questao = {
  id: string;
  banca: string;
  grupo: "Conhecimento Geral" | "Conhecimento Específico";
  materia: string;
  assunto?: string;
  /** Título do cartão: matéria · assunto · banca · ano. */
  titulo?: string;
  /** Ano da prova de origem. */
  ano?: number;
  relevancia_materia?: number;
  relevancia_assunto?: number;
  /** "Baseada na prova X" quando vem de um PDF anexado, ou "Inédita". */
  origem?: string;
  /** Nome do PDF de origem quando a questão foi extraída localmente. */
  prova?: string;
  /** Número da questão dentro da prova extraída. */
  numero?: number;
  /** Marcada com estrela pelo candidato, para estudo direcionado. */
  favorita?: boolean;
  /**
   * Cargo do concurso a que a questão pertence (só Caderno Muse 2);
   * ausente = vale para os dois cargos (Escrevente e Oficial).
   */
  cargo?: string;
  /** Estudo (edital+cargo) dono da questão; revisão não mistura estudos. */
  estudo?: string;
  /** Artigo que decide a questão (só Caderno Muse 2); ausente = não determinado. */
  artigo?: string;
  enunciado: string;
  alternativas: Alternativa[];
  explicacao: string;
  /**
   * Áudio da explicação da questão (ex.: "/aulas/..."), quando houver.
   * O cartão da questão mostra o player junto com a explicação transcrita.
   * Ausente = sem áudio — nada muda no cartão.
   */
  audio?: string;
};

export type ResultadoGeracaoQuestoes = {
  questoes: Questao[];
  indisponivel?: string;
};


export const gerarQuestoes = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        materia: z.string().trim().min(2).max(400),
        grupo: z.string().trim().max(60),
        banca: z.string().trim().max(30),
        quantidade: z.number().int().min(1).max(40),
        contexto: z
          .string()
          .trim()
          .nullable()
          .transform((v) => (v ? v.slice(0, 120000) : v)),
        formato: z.enum(["multipla", "certo-errado"]),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    try {
      const result = await runAIJson<{ questoes: Questao[] }>(
      `Você é um elaborador de questões da banca ${data.banca}, especialista em concursos brasileiros.
Gere questões no padrão visual e de linguagem da banca ${data.banca}.
Regra obrigatória: enunciado, alternativas (quantidade, estilo, distratores típicos) e explicações devem seguir
estritamente o estilo da banca ${data.banca} — não misture o formato de outras bancas. No campo "banca" de cada questão
retorne exatamente "${data.banca}".
PRIORIDADE DE FONTE: se o contexto trouxer PROVAS ANTERIORES ANEXADAS, use-as como banco de questões principal —
reaproveite as questões reais dessas provas (enunciado, alternativas, distratores e gabarito) sobre a matéria pedida,
adaptando a redação ao formato da banca ${data.banca} quando a prova for de outra banca. Só crie questões inéditas
quando as provas anexadas não tiverem conteúdo suficiente sobre a matéria/assunto pedido.
No campo "origem" informe "Prova: <nome do arquivo/prova>" quando a questão vier de uma prova anexada, ou "Inédita".
Provas de banca diferente de ${data.banca} servem apenas como fonte de conteúdo, nunca como modelo de formato.
${data.formato === "multipla" ? "Cada questão tem 5 alternativas (A, B, C, D, E) e apenas uma correta." : "Cada questão tem 2 alternativas: Certo e Errado."}
Cada alternativa recebe uma explicação passo a passo dizendo por que está correta ou errada, citando lei/artigo ou regra gramatical quando cabível.
${COR_INSTRUCOES}
Informe também, para cada questão: "assunto" (o tópico específico do edital, ex.: "Crimes contra a Administração Pública"),
"relevancia_materia" (percentual estimado de incidência da MATÉRIA no total da prova da banca, número de 0 a 100)
e "relevancia_assunto" (percentual estimado de incidência do ASSUNTO dentro da matéria, número de 0 a 100).
Baseie os percentuais no histórico real de provas da banca; use uma casa decimal.
Formato JSON: {"questoes":[{"id":string,"banca":string,"grupo":string,"materia":string,"assunto":string,"origem":string,"relevancia_materia":number,"relevancia_assunto":number,"enunciado":string,"explicacao":string,"alternativas":[{"letra":string,"texto":string,"correta":boolean,"explicacao":string}]}]}`,
      `Matéria: ${data.materia}. Grupo do edital: ${data.grupo}. Quantidade: ${data.quantidade} questões.
${data.contexto ? `Conteúdo cadastrado pelo candidato (provas anteriores, leis, edital, questões):\n${data.contexto.slice(0, 100000)}` : ""}`,
      );
      return { questoes: result.questoes ?? [] } satisfies ResultadoGeracaoQuestoes;
    } catch (erro) {
      const indisponivel = mensagemDeCreditoEsgotado(erro);
      if (indisponivel) {
        return { questoes: [], indisponivel } satisfies ResultadoGeracaoQuestoes;
      }
      throw erro;
    }
  });


export type PadraoAnalise = {
  resumo: string[];
  questoes: {
    numero: number;
    materia: string;
    enunciado: string;
    frases: { texto: string; sentido: "correta" | "invertida" }[];
    alternativas: {
      letra: string;
      texto: string;
      correta: boolean;
      padrao: string;
    }[];
  }[];
};

export const analisarPadroes = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        conteudo: z
          .string()
          .trim()
          .transform((v) => v.slice(0, 40000)),
        materia: z.string().trim().max(400),
        imagens: z
          .array(z.string().max(4_000_000))
          .max(4)
          .optional()
          .transform((v) => v ?? []),
      })
      .refine((v) => v.conteudo.length >= 10 || v.imagens.length > 0, {
        message: "Envie o texto da prova ou pelo menos uma imagem.",
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    return await runAIJson<PadraoAnalise>(
      `Você é um analista de padrões de provas de concurso. Resolva a prova e identifique padrões visuais e linguísticos recorrentes
(início e término típicos da alternativa correta, uso de vírgulas, conectivos, vogais/consoantes, pontuação, extensão da alternativa).
Quando houver imagens (foto/print/prova escaneada), leia o enunciado, as alternativas e o gabarito diretamente da imagem.
Nas alternativas, marque com {{amarelo|...}} palavras idênticas ao gabarito, {{azul|...}} palavras corretas e {{vermelho|...}} palavras erradas.
Em itens de certo/errado, classifique cada frase como "correta" (construção direta) ou "invertida".
Formato JSON: {"resumo":string[],"questoes":[{"numero":number,"materia":string,"enunciado":string,"frases":[{"texto":string,"sentido":"correta"|"invertida"}],"alternativas":[{"letra":string,"texto":string,"correta":boolean,"padrao":string}]}]}`,
      `Matéria em foco: ${data.materia || "todas"}.
Conteúdo da prova/gabarito enviado pelo candidato:\n${data.conteudo.slice(0, 30000) || "(sem texto — use as imagens anexadas)"}`,
      data.imagens,
    );
  });

export const conversarPadroes = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        pergunta: z.string().trim().min(1).max(4000),
        contexto: z.string().trim().max(20000),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    return await runAI(
      `Você é um tutor de concursos especializado em padrões de provas. Responda em português, de forma direta e prática,
dizendo se a hipótese do candidato é válida, com que frequência o padrão aparece e como aplicá-lo na prova. Máximo de 180 palavras.`,
      `Contexto da análise:\n${data.contexto.slice(0, 15000)}\n\nHipótese/pergunta do candidato: ${data.pergunta}`,
    );
  });

export type LeiResumida = {
  materia: string;
  capitulo: string;
  base_legal: string;
  sintese: string[];
  artigos: { referencia: string; texto: string; comentario: string }[];
  pegadinhas: string[];
  memorizar: string[];
};

export const resumirLei = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        materia: z.string().trim().min(2).max(400),
        capitulo: z.string().trim().min(2).max(400),
        banca: z.string().trim().max(30),
        // O acervo pode trazer PDFs longos; cortamos em vez de rejeitar.
        contexto: z
          .string()
          .trim()
          .nullable()
          .transform((v) => (v ? v.slice(0, 60000) : v)),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    return await runAIJson<LeiResumida>(
      `Você é professor de legislação para concursos públicos brasileiros.
Resuma APENAS o capítulo/tópico pedido do edital — não trate de outros capítulos da matéria.
Traga a base legal exata (lei, artigos), uma síntese em tópicos curtos de leitura rápida,
os artigos essenciais com texto enxuto e comentário do que a banca cobra, pegadinhas típicas e mnemônicos/pontos para memorizar.
${COR_INSTRUCOES}
Formato JSON: {"materia":string,"capitulo":string,"base_legal":string,"sintese":string[],"artigos":[{"referencia":string,"texto":string,"comentario":string}],"pegadinhas":string[],"memorizar":string[]}`,
      `Matéria: ${data.materia}. Capítulo cobrado no edital: ${data.capitulo}. Banca: ${data.banca || "geral"}.
${data.contexto ? `Conteúdo cadastrado pelo candidato (edital/leis):\n${data.contexto.slice(0, 12000)}` : ""}`,
    );
  });

export type ArtigoIntegral = {
  referencia: string;
  /** Título do artigo (rubrica) que vem antes dele na lei, ex.: "Falso reconhecimento de firma ou letra" (CP, art. 300). */
  rubrica?: string;
  texto: string;
  paragrafos?: string[];
  /** Hierarquia do dispositivo, para o sumário em árvore. */
  titulo?: string;
  capitulo_lei?: string;
  secao?: string;
};


export type LeiIntegral = {
  materia: string;
  capitulo: string;
  base_legal: string;
  artigos: ArtigoIntegral[];
  observacao?: string;
};

/** Texto integral (estilo Vade Mecum) dos artigos do capítulo cobrado no edital. */
export const leiIntegral = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        materia: z.string().trim().min(2).max(400),
        capitulo: z.string().trim().min(2).max(400),
        contexto: z
          .string()
          .trim()
          .nullable()
          .transform((v) => (v ? v.slice(0, 40000) : v)),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    return await runAIJson<LeiIntegral>(
      `Você reproduz legislação brasileira como em um Vade Mecum.
Transcreva o TEXTO INTEGRAL e literal dos artigos do capítulo/tópico pedido, na ordem legal, sem resumir, sem comentar e sem parafrasear.
Em "texto" coloque o caput completo; em "paragrafos" coloque, um por item, os parágrafos, incisos e alíneas com sua numeração original (§ 1º, I, a) ...).
Use a redação vigente e atualizada. Se algum dispositivo foi revogado, escreva "(Revogado)".
Não use marcação de cores nem negrito. Não invente artigos: se não tiver certeza da redação exata, informe isso em "observacao".
Para cada artigo informe também a hierarquia da lei em que ele está: "titulo" (ex.: "TÍTULO XI — Dos Crimes contra a Administração Pública"),
"capitulo_lei" (ex.: "CAPÍTULO I — Dos Crimes Praticados por Funcionário Público") e "secao" (ex.: "Seção I"), usando "" quando não houver.
Formato JSON: {"materia":string,"capitulo":string,"base_legal":string,"artigos":[{"referencia":string,"texto":string,"paragrafos":string[],"titulo":string,"capitulo_lei":string,"secao":string}],"observacao":string}`,

      `Matéria: ${data.materia}. Capítulo/tópico cobrado no edital: ${data.capitulo}.
${data.contexto ? `Referência cadastrada pelo candidato (edital/leis):\n${data.contexto.slice(0, 12000)}` : ""}`,
    );
  });



export type MateriaExtraida = {
  nome: string;
  grupo: "Conhecimento Geral" | "Conhecimento Específico";
  topicos: string[];
};

/** Texto máximo enviado à IA de cada vez — editais longos são lidos em partes. */
export const LIMITE_BLOCO_EDITAL = 30_000;

/** Texto máximo aceito no campo do conteúdo programático. */
export const LIMITE_EDITAL = 500_000;

/** Divide o texto em blocos de até `limite` caracteres, quebrando sempre no fim de uma linha. */
function dividirEmBlocos(texto: string, limite: number): string[] {
  const blocos: string[] = [];
  let atual = "";
  const empurrar = () => {
    if (atual) {
      blocos.push(atual);
      atual = "";
    }
  };
  for (const linha of texto.split(/\r?\n/)) {
    if (linha.length > limite) {
      empurrar();
      for (let i = 0; i < linha.length; i += limite) blocos.push(linha.slice(i, i + limite));
      continue;
    }
    const candidato = atual ? `${atual}\n${linha}` : linha;
    if (candidato.length > limite) {
      empurrar();
      atual = linha;
    } else {
      atual = candidato;
    }
  }
  empurrar();
  return blocos;
}

/** Junta nomes à lista sem repetir (comparação sem caixa). */
function acrescentar(destino: string[], novos: string[] | undefined) {
  for (const n of novos ?? []) {
    const v = (n ?? "").trim();
    if (v && !destino.some((x) => x.toLowerCase() === v.toLowerCase())) destino.push(v);
  }
}

const SISTEMA_EDITAL = `Você organiza o conteúdo programático de editais de concursos públicos brasileiros.
Leia o texto e liste as MATÉRIAS cobradas, classificando cada uma como "Conhecimento Geral"
(português, matemática/raciocínio lógico, informática, atualidades, legislação básica de cidadania)
ou "Conhecimento Específico" (matérias técnicas do cargo).
Para cada matéria, liste os tópicos/capítulos exatamente como cobrados no edital, sem resumir nem omitir itens.
Liste também os CARGOS previstos no edital, com o nome exato (ex.: "Escrivão de Polícia Civil").
Liste ainda as BANCAS organizadoras citadas no edital, com a sigla usual (ex.: "Cebraspe", "FGV", "FCC", "Vunesp").
Não invente matérias, cargos nem bancas que não estejam no texto.
Formato JSON: {"cargos":string[],"bancas":string[],"materias":[{"nome":string,"grupo":"Conhecimento Geral"|"Conhecimento Específico","topicos":string[]}]}`;

export const extrairMateriasEdital = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        texto: z.string().trim().min(20).max(LIMITE_EDITAL),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const blocos = dividirEmBlocos(data.texto, LIMITE_BLOCO_EDITAL);
    const materias: MateriaExtraida[] = [];
    const cargos: string[] = [];
    const bancas: string[] = [];

    for (const [i, bloco] of blocos.entries()) {
      const resultado = await runAIJson<{
        materias: MateriaExtraida[];
        cargos?: string[];
        bancas?: string[];
      }>(
        SISTEMA_EDITAL,
        blocos.length > 1
          ? `Texto do edital — parte ${i + 1} de ${blocos.length}:\n${bloco}`
          : `Texto do edital:\n${bloco}`,
      );
      for (const m of resultado.materias ?? []) {
        const nome = (m?.nome ?? "").trim();
        if (!nome) continue;
        const alvo = materias.find((x) => x.nome.toLowerCase() === nome.toLowerCase());
        if (alvo) {
          for (const t of m.topicos ?? []) {
            const topico = (t ?? "").trim();
            if (topico && !alvo.topicos.some((x) => x.toLowerCase() === topico.toLowerCase())) {
              alvo.topicos.push(topico);
            }
          }
          continue;
        }
        const topicos: string[] = [];
        for (const t of m.topicos ?? []) {
          const topico = (t ?? "").trim();
          if (topico && !topicos.some((x) => x.toLowerCase() === topico.toLowerCase())) {
            topicos.push(topico);
          }
        }
        materias.push({
          nome,
          grupo:
            m.grupo === "Conhecimento Geral" ? "Conhecimento Geral" : "Conhecimento Específico",
          topicos,
        });
      }
      acrescentar(cargos, resultado.cargos);
      acrescentar(bancas, resultado.bancas);
    }

    return { materias, cargos, bancas, partes: blocos.length };
  });


export type RelevanciaMateriaEdital = {
  nome: string;
  relevancia: number;
  topicos: { nome: string; relevancia_disciplina: number }[];
};

/** Estima, com base no histórico da banca/cargo, a relevância das matérias e tópicos do edital. */
export const estimarRelevanciaEdital = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        banca: z.string().trim().max(120).optional(),
        cargo: z.string().trim().max(160).optional(),
        materias: z
          .array(
            z.object({
              nome: z.string().trim().min(1).max(200),
              topicos: z.array(z.string().trim().max(1000)).max(400),
            }),
          )
          .min(1)
          .max(200),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const lista = data.materias
      .map((m) => `- ${m.nome}: ${m.topicos.join("; ") || "sem tópicos informados"}`)
      .join("\n");

    const result = await runAIJson<{ materias: RelevanciaMateriaEdital[] }>(
      `Você analisa a incidência histórica de assuntos em provas de concurso público no Brasil.
Para cada matéria informada, estime "relevancia": o percentual do TOTAL de questões da prova
que costuma cair naquela matéria (a soma das matérias deve ficar próxima de 100).
Para cada tópico, estime "relevancia_disciplina": o percentual das questões DAQUELA matéria
que costuma cair no tópico (a soma dos tópicos de uma matéria deve ficar próxima de 100).
Use até duas casas decimais. Não crie matérias nem tópicos que não estejam na lista.
Formato JSON: {"materias":[{"nome":string,"relevancia":number,"topicos":[{"nome":string,"relevancia_disciplina":number}]}]}`,
      `Banca: ${data.banca || "não informada"}. Cargo: ${data.cargo || "não informado"}.
Matérias e tópicos do edital:
${lista}`,
    );
    return result.materias ?? [];
  });

export type ExplicacaoQuestao = {
  explicacao: string;
  alternativas: { letra: string; explicacao: string }[];
};

/** Explica, sob demanda, uma questão já extraída de um PDF (só gasta crédito no clique). */
export const explicarQuestao = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        banca: z.string().trim().max(60),
        materia: z.string().trim().max(400),
        enunciado: z.string().trim().min(10).max(4000),
        alternativas: z
          .array(
            z.object({
              letra: z.string().trim().max(10),
              texto: z.string().trim().max(600),
              correta: z.boolean(),
            }),
          )
          .min(2)
          .max(6),
        contexto: z
          .string()
          .trim()
          .nullable()
          .transform((v) => (v ? v.slice(0, 60000) : v)),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const gabarito = data.alternativas.find((a) => a.correta)?.letra;
    const lista = data.alternativas.map((a) => `${a.letra}) ${a.texto}`).join("\n");

    return await runAIJson<ExplicacaoQuestao>(
      `Você é professor de concursos e comenta questões no padrão da banca ${data.banca}.
Explique a questão passo a passo: uma explicação geral e uma explicação por alternativa,
dizendo por que cada uma está correta ou errada e citando lei/artigo ou regra gramatical quando cabível.
${gabarito ? `O gabarito oficial é a alternativa ${gabarito}.` : "O gabarito não é conhecido: indique a alternativa correta com justificativa na explicação geral."}
${COR_INSTRUCOES}
Formato JSON: {"explicacao":string,"alternativas":[{"letra":string,"explicacao":string}]}`,
      `Matéria: ${data.materia}
Enunciado: ${data.enunciado}
Alternativas:
${lista}
${data.contexto ? `\nMaterial de apoio do candidato:\n${data.contexto}` : ""}`,
    );
  });
