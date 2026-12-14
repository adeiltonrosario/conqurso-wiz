/**
 * Alternativa correta transcrita na tabela "Por prova" — pedido do
 * dono, 14/12/2026: "transcrever a alternativa correta na tabela,
 * matéria por matéria", começando por Língua Portuguesa (Semana 1).
 *
 * REGRA: só entra texto que a base do aplicativo já sustenta —
 * questões do acervo com alternativas e gabarito verificados
 * (Pares Fase 1/2 na versão original, Treino de Crase e Cadernos
 * Muse treináveis), casando prova + número da questão + gabarito
 * da linha da tabela. Nunca texto reconstruído de memória: linha
 * sem casamento exato devolve null e a tela mostra "—" (lacuna
 * para extração das provas oficiais nas próximas levas). Gabarito
 * divergente por versão da prova também fica "—" nesta leva — a
 * letra da linha e a da fonte precisam ser a mesma.
 *
 * A transcrição é matéria por matéria: `MATERIAS_TRANSCRITAS` diz
 * quais matérias já foram preenchidas. Hoje só Língua Portuguesa;
 * as demais mostram a coluna com "—" até a leva delas.
 *
 * Ampliação autorizada pelo dono em 14/12/2026 ("Pode transcrever
 * as outras provas, sem problema essa parte é um dado baseado no
 * assunto e não na prova"): linha sem casamento exato pode receber
 * a alternativa correta de uma questão real de OUTRA prova/cargo
 * VUNESP do acervo, casando pelo assunto/subassunto da linha e
 * pelo gabarito, sempre com a prova de origem indicada na célula
 * ("exemplo do assunto — …") para não fingir que é daquela prova.
 * Cada questão do acervo serve de exemplo uma única vez; conflito
 * ou gabarito divergente na prova da linha continua "—".
 */
import { QUESTOES_CADERNO_MUSE } from "./caderno-muse";
import { QUESTOES_CADERNO_MUSE_2 } from "./caderno-muse-2";
import { QUESTOES_CADERNO_MUSE_3 } from "./caderno-muse-3";
import { QUESTOES_CADERNO_MUSE_4 } from "./caderno-muse-4";
import { QUESTOES_CADERNO_MUSE_5 } from "./caderno-muse-5";
import { parseQuestoesPorProva, subassuntoDaQuestao, type LinhaQuestaoPorProva } from "./guia-top7";
import { LEITURA_RESUMIDA } from "./leis-resumidas";
import { QUESTOES_CRASE_TREINO } from "./treino-crase";
import { PARES_FASE1 } from "./vunesp-fase1";
import { PARES_FASE2 } from "./vunesp-fase2";

/** Matérias já preenchidas, leva a leva (14/12/2026: Português). */
const MATERIAS_TRANSCRITAS = new Set(["Língua Portuguesa"]);

type EntradaBanco = {
  /** "cargo|ano[-variante]|número" — ex.: "Oficial|2024|1"; null fora das provas contadas. */
  chave: string | null;
  gabarito: string;
  texto: string;
  materia: string;
  /** Assunto/título da questão no acervo, para casar pelo assunto. */
  assunto: string;
  /** Prova de origem legível — ex.: "Contador Judiciário TJ-SP 2025, Q01". */
  origem: string;
};

export type AlternativaCorreta = {
  texto: string;
  /** null = transcrição da própria prova da linha; senão, exemplo do assunto com a origem. */
  origem: string | null;
};

/**
 * Chave da linha da tabela a partir do rótulo de prova contado.
 * Rótulos nus (2018, 2021, 2023, 2025) são Escrevente TJ SP;
 * "2024" nu também é Escrevente 2024 sem variante identificada —
 * não casa com 08/09 nem reaplicação, fica lacuna honesta.
 */
function chaveDaLinha(linha: LinhaQuestaoPorProva): string | null {
  const numero = Number(linha.questao.replace(/^Q/, ""));
  if (!Number.isFinite(numero) || numero <= 0) return null;
  const prova = linha.prova.trim();
  if (/^\d{4}$/.test(prova)) return `Escrevente|${prova}|${numero}`;
  if (prova === "2024 (08/09)") return `Escrevente|2024-09|${numero}`;
  if (prova === "Reaplicação 2024") return `Escrevente|2024-reap|${numero}`;
  if (prova === "Escrevente 2025") return `Escrevente|2025|${numero}`;
  if (prova === "Oficial 2024") return `Oficial|2024|${numero}`;
  if (prova === "Analista 2025") return `AnalistaSistemas|2025|${numero}`;
  if (prova === "Assistente 2024") return `Assistente|2024|${numero}`;
  if (prova === "Psicólogo 2024") return `Psicologo|2024|${numero}`;
  return null;
}

/**
 * Cargo+ano a partir de um texto de fonte/prova do acervo. Só
 * provas VUNESP do TJ SP dos cargos contados na tabela; qualquer
 * outra (Contador, ARSESP, Paulínia, simulado, outra banca) fica
 * fora — não casa com linha nenhuma.
 */
function cargoAnoDaFonte(fonte: string, anoInformado?: number): string | null {
  if (!/VUNESP/.test(fonte) || !/TJ-?SP/.test(fonte)) return null;
  const ano = anoInformado ?? Number(fonte.match(/\b(20\d{2})\b/)?.[1]);
  if (!ano) return null;
  if (/Oficial de Justiça/.test(fonte)) return `Oficial|${ano}`;
  if (/Analista de Sistemas/.test(fonte)) return `AnalistaSistemas|${ano}`;
  if (/Assistente Social/.test(fonte)) return `Assistente|${ano}`;
  if (/Psicólogo/.test(fonte)) return `Psicologo|${ano}`;
  if (/Escrevente/.test(fonte)) {
    if (/reaplicação/i.test(fonte)) return `Escrevente|${ano}-reap`;
    if (/08\/09|09\/2024|setembro/i.test(fonte)) return `Escrevente|${ano}-09`;
    return `Escrevente|${ano}`;
  }
  return null;
}

/** Texto transcrito sem os marcadores de destaque do app ({{negrito|…}}). */
function limparTexto(texto: string): string {
  return texto.replace(/\{\{[^|}]+\|([^}]*)\}\}/g, "$1").trim();
}

/** Rótulo curto da prova de origem a partir da fonte do acervo. */
function origemDaFonte(fonte: string, numero: number | null): string {
  const limpa = fonte
    .replace(/^VUNESP\s*[—,]?\s*/, "")
    .split(/— Qconcursos|; gabarito|, gabarito/)[0] ?? ""
    .replace(/\s+/g, " ")
    .trim()
    .replace(/,$/, "");
  const q = numero ? `, Q${String(numero).padStart(2, "0")}` : "";
  return /\bQ\d{1,3}\b/.test(limpa) ? limpa : `${limpa}${q}`;
}

let banco: EntradaBanco[] | null = null;

function bancoDeAlternativas(): EntradaBanco[] {
  if (banco) return banco;
  const entradas: EntradaBanco[] = [];

  // Pares Fase 1/2: só a versão original (variantes trocam a certa)
  // e só questões reais (treino não é prova).
  for (const pares of [PARES_FASE1, PARES_FASE2]) {
    for (const par of pares) {
      for (const questao of par.questoes) {
        if (questao.treino || !/VUNESP/.test(questao.fonte)) continue;
        const cargoAno = cargoAnoDaFonte(questao.fonte);
        const numero = Number(questao.fonte.match(/, Q(\d{1,3})\b/)?.[1]);
        if (!numero) continue;
        const original =
          questao.versoes.find((v) => v.tipo === "original") ?? questao.versoes[0];
        const correta = original?.alternativas.find((a) => a.correta);
        if (!correta?.texto.trim()) continue;
        entradas.push({
          chave: cargoAno ? `${cargoAno}|${numero}` : null,
          gabarito: questao.gabaritoOriginal.toUpperCase(),
          texto: limparTexto(correta.texto),
          materia: par.materia,
          assunto: par.titulo,
          origem: origemDaFonte(questao.fonte, numero),
        });
      }
    }
  }

  // Treino de Crase: alternativas verificadas nos PDFs das provas;
  // a letra é a posição da correta na versão consultada.
  for (const questao of QUESTOES_CRASE_TREINO) {
    if (!/VUNESP/.test(questao.prova)) continue;
    const cargoAno = cargoAnoDaFonte(questao.prova, questao.ano);
    const indice = questao.alternativas.findIndex((a) => a.correta);
    const correta = questao.alternativas[indice];
    if (indice < 0 || !correta?.texto.trim()) continue;
    entradas.push({
      chave: cargoAno ? `${cargoAno}|${questao.numero}` : null,
      gabarito: "ABCDE"[indice] ?? "",
      texto: limparTexto(correta.texto),
      materia: "Língua Portuguesa",
      assunto: "Crase",
      origem: origemDaFonte(`${questao.prova} ${questao.ano}`, questao.numero),
    });
  }

  // Cadernos Muse 1–5: só treináveis (enunciado + alternativas +
  // gabarito oficial verificados), com número na prova informado.
  const cadernos = [
    ...QUESTOES_CADERNO_MUSE,
    ...QUESTOES_CADERNO_MUSE_2,
    ...QUESTOES_CADERNO_MUSE_3,
    ...QUESTOES_CADERNO_MUSE_4,
    ...QUESTOES_CADERNO_MUSE_5,
  ];
  for (const questao of cadernos) {
    if (questao.status !== "treinavel" || questao.numero === null) continue;
    if (!/VUNESP/.test(questao.prova)) continue;
    const cargoAno = cargoAnoDaFonte(questao.prova, questao.ano);
    const indice = questao.alternativas.findIndex((a) => a.correta);
    const correta = questao.alternativas[indice];
    if (indice < 0 || !correta?.texto.trim()) continue;
    entradas.push({
      chave: cargoAno ? `${cargoAno}|${questao.numero}` : null,
      gabarito: "ABCDE"[indice] ?? "",
      texto: limparTexto(correta.texto),
      materia: questao.materia,
      assunto: questao.assunto ?? "",
      origem: origemDaFonte(`${questao.prova} ${questao.ano}`, questao.numero),
    });
  }

  banco = entradas;
  return banco;
}

/** Grupos de assunto: item da tabela × assunto da questão do acervo. */
const GRUPOS_ASSUNTO: { item: RegExp; acervo: RegExp }[] = [
  { item: /Interpretação|Noções Gerais/, acervo: /interpreta|tese|ideia central|o que o texto afirma/i },
  { item: /Significação/, acervo: /significa|sinônim|antônim|sentido figurado|substitui|conectivo|relações de sentido/i },
  { item: /Sintaxe/, acervo: /sintaxe|concord|regên|coloca|conectivo|reescrita|coesão/i },
  { item: /Morfologia/, acervo: /morfolog|classes de palavras|flexão|preposi|pronome|advérbio/i },
  { item: /^Crase$/, acervo: /crase/i },
  { item: /^Pontuação$/, acervo: /pontua/i },
  { item: /^Concordância/, acervo: /concord/i },
  { item: /^Colocação/, acervo: /coloca/i },
  { item: /^Regência/, acervo: /regên/i },
];

/** Palavras do subassunto da linha que pontuam o exemplo do acervo. */
const PALAVRAS_SUBASSUNTO =
  /tese|ideia geral|objetivo|sinônim|antônim|sentido figurado|substitui|reescrita|concord|regên|coloca|crase|pontua|vírgula|conectivo|coesão|voz passiva|pronome|advérbio|preposi|verbo|figuras|denota|conota|crítica|narrador|título/i;

function pontuarExemplo(
  item: { materia: string; artigo: string },
  linha: LinhaQuestaoPorProva,
  entrada: EntradaBanco,
): number | null {
  if (entrada.materia !== item.materia) return null;
  const grupo = GRUPOS_ASSUNTO.find((g) => g.item.test(item.artigo));
  if (!grupo || !grupo.acervo.test(entrada.assunto)) return null;
  // Gabarito igual pontua, mas não é exigido: o exemplo é de outra
  // prova e o que vale é o texto da alternativa correta dela.
  let pontos = entrada.gabarito === linha.gabarito ? 2 : 1;
  const sub = subassuntoDaQuestao(item, linha) ?? "";
  const palavras = `${sub} ${linha.cobrou}`.match(new RegExp(PALAVRAS_SUBASSUNTO, "gi")) ?? [];
  for (const palavra of new Set(palavras.map((w) => w.toLowerCase()))) {
    if (entrada.assunto.toLowerCase().includes(palavra)) pontos += 2;
  }
  return pontos;
}

let exemplosAlocados: Map<string, AlternativaCorreta> | null = null;

/**
 * Alocação dos exemplos de outras provas: cada questão do acervo
 * serve uma única vez, para a primeira linha (na ordem da tabela)
 * do mesmo assunto/subassunto e gabarito, sem casamento exato.
 * Questões que já são a fonte exata de alguma linha não viram
 * exemplo em outra (o texto não se repete na tabela).
 */
function alocarExemplos(): Map<string, AlternativaCorreta> {
  if (exemplosAlocados) return exemplosAlocados;
  const alocados = new Map<string, AlternativaCorreta>();
  const bancoTodo = bancoDeAlternativas();
  const chavesDasLinhas = new Set<string>();
  const itens = LEITURA_RESUMIDA.filter((i) => MATERIAS_TRANSCRITAS.has(i.materia));
  for (const item of itens) {
    for (const linha of parseQuestoesPorProva(item.exemplo)) {
      const chave = chaveDaLinha(linha);
      if (chave) chavesDasLinhas.add(chave);
    }
  }
  const pool = bancoTodo.filter(
    (e, indice) =>
      !(e.chave && chavesDasLinhas.has(e.chave)) &&
      bancoTodo.findIndex((o) => o.texto.toLowerCase().replace(/[^a-zà-ú0-9]/gi, "") === e.texto.toLowerCase().replace(/[^a-zà-ú0-9]/gi, "")) === indice,
  );
  const usados = new Set<EntradaBanco>();
  // Itens específicos (Concordância, Colocação, Regência, Pontuação,
  // Crase) alocam antes dos amplos (Sintaxe, Interpretação), para o
  // exemplo de concordância não ser consumido pela tabela de Sintaxe.
  const especificidade = (artigo: string) =>
    /^(Concordância|Colocação|Regência|Pontuação|Crase)/.test(artigo) ? 0 : 1;
  const itensOrdenados = [...itens].sort(
    (a, b) => especificidade(a.artigo) - especificidade(b.artigo),
  );
  for (const item of itensOrdenados) {
    for (const linha of parseQuestoesPorProva(item.exemplo)) {
      const chave = chaveDaLinha(linha);
      // Casamento exato, conflito ou gabarito divergente: sem exemplo.
      if (chave && bancoTodo.some((e) => e.chave === chave)) continue;
      const candidatos = pool
        .filter((e) => !usados.has(e))
        .map((e) => ({ e, pontos: pontuarExemplo(item, linha, e) }))
        .filter((c): c is { e: EntradaBanco; pontos: number } => c.pontos !== null)
        .sort((a, b) => b.pontos - a.pontos || a.e.origem.localeCompare(b.e.origem));
      const escolhido = candidatos[0]?.e;
      if (!escolhido) continue;
      usados.add(escolhido);
      alocados.set(`${item.artigo}|${linha.prova}|${linha.questao}`, {
        texto: escolhido.texto,
        origem: `exemplo do assunto — ${escolhido.origem}`,
      });
    }
  }
  exemplosAlocados = alocados;
  return alocados;
}

/**
 * Alternativa correta da linha: transcrição da própria prova
 * (casando prova + questão + gabarito) ou, sem casamento exato,
 * exemplo do mesmo assunto de outra prova VUNESP do acervo, com a
 * origem indicada. Devolve null (tela mostra "—") quando a
 * matéria ainda não entrou na leva, a linha não tem gabarito,
 * duas fontes da própria prova conflitam, o gabarito diverge por
 * versão, ou nenhum exemplo do assunto sobrou no acervo.
 */
export function alternativaCorretaDaQuestao(
  item: { materia: string; artigo: string },
  linha: LinhaQuestaoPorProva,
): AlternativaCorreta | null {
  if (!MATERIAS_TRANSCRITAS.has(item.materia)) return null;
  const chave = chaveDaLinha(linha);
  if (chave) {
    const daProva = bancoDeAlternativas().filter((e) => e.chave === chave);
    if (daProva.length > 0 && linha.gabarito) {
      const textos = new Set(
        daProva.filter((e) => e.gabarito === linha.gabarito).map((e) => e.texto),
      );
      if (textos.size !== 1) return null;
      return { texto: [...textos][0] ?? "", origem: null };
    }
  }
  return alocarExemplos().get(`${item.artigo}|${linha.prova}|${linha.questao}`) ?? null;
}
