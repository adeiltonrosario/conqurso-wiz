/**
 * Prova em pares — tipos e utilitários dos decks das Provas Estratégicas
 * (v4 PC-BA/AOCP, VUNESP Fase 1 e Fase 2 — TJ SP).
 *
 * Os dados vivem em `prova-estrategica-v4.ts`, `vunesp-fase1.ts` e
 * `vunesp-fase2.ts` (gerados dos Markdowns — NÃO editar à mão). Aqui ficam
 * só os tipos e as funções que a UI usa: o inciso que decide (★) vem de
 * `incisos-cobrados.ts` — nada é inventado.
 *
 * Modalidade aprovada pelo dono (30/11/2026): cada questão em 3 versões
 * (original + 2 variantes, outra alternativa vira a certa) e, nas respostas,
 * o artigo escrito + o inciso que decide marcado com ★. Só ACRESCENTA:
 * nada do que já existe no app (Prova de 20, banco, seções) foi alterado.
 */
import type { Questao } from "./ai.functions";
import {
  incisosCobradosDoArtigo,
  incisosTreinadosVarianteDoArtigo,
  paragrafosCobradosDoArtigo,
  resolverLeiIncisos,
} from "./incisos-cobrados";
import { PARES_V4 } from "./prova-estrategica-v4";
import { PARES_FASE1 } from "./vunesp-fase1";
import { PARES_FASE2 } from "./vunesp-fase2";

export type ParVersaoTipo = "original" | "variante";

export type ParAlternativa = {
  letra: string;
  texto: string;
  correta: boolean;
  /** Glosa da alternativa correta ("— ..."), quando o arquivo traz. */
  glosa?: string;
};

export type ParVersao = {
  /** "Q1" (original) ou "Q1-a" (variante da letra a). */
  id: string;
  /** "Forma A", "Forma B" ou "Variante a)". */
  rotulo: string;
  tipo: ParVersaoTipo;
  enunciado: string;
  alternativas: ParAlternativa[];
  /** Letra da correta, em maiúscula ("A".."E"). */
  gabarito: string;
  /** Introdução do "Por quê:" (antes dos segmentos por alternativa). */
  porque: string;
  /** Segmentos do "Por quê:" por letra ("a".."e"). */
  porquePorAlternativa: Record<string, string>;
  /** Nota de divergência registrada no arquivo (só Fase 2, Par 1, Q1). */
  atencao?: string;
  /**
   * Áudio da explicação desta versão (ex.: "/aulas/..."), quando houver.
   * O cartão da questão mostra o player junto com a explicação transcrita
   * ("Por quê:"). Ausente = sem áudio — nada muda no cartão. Nenhum áudio
   * é gerado por este campo; ele só diz onde o arquivo está.
   */
  audio?: string;
};

export type ParQuestao = {
  /** "Q1".."Q58" ou "V-Q3" (variação de treino). */
  id: string;
  forma: "A" | "B";
  /** Variação de treino (só 1 versão, sem variantes). */
  treino: boolean;
  /** Fonte como no arquivo (banca, prova, Qconcursos, gabarito). */
  fonte: string;
  gabaritoOriginal: string;
  versoes: ParVersao[];
};

export type LeituraBloco = {
  /** Nome da lei como no arquivo ("Lei 11.370/2009", "CF", "CP"...). */
  lei: string;
  /** "art. 3º", "arts. 312 a 317", "" quando o cabeçalho é temático. */
  artigo: string;
  titulo: string;
  /** Texto do artigo (com `{{negrito|...}}` para o `Marcado`). */
  texto: string;
  /** "Informações-chave:" do arquivo, quando há. */
  chaves?: string;
};

/** Em qual edital o assunto do par está (só nos decks VUNESP). */
export type MarcaPar = "AMBOS" | "ESCREVENTE" | "OFICIAL";

export type ParEstrategico = {
  id: number;
  titulo: string;
  bloco: string;
  materia: string;
  marca?: MarcaPar;
  leitura: LeituraBloco[];
  insight: string;
  questoes: ParQuestao[];
};

export { PARES_V4, PARES_FASE1, PARES_FASE2 };

/** Um deck de pares: um documento (v4, Fase 1 ou Fase 2). */
export type DeckPares = {
  id: "v4" | "fase1" | "fase2";
  /** Título da seção no app. */
  titulo: string;
  /** Linha de apresentação do deck. */
  subtitulo: string;
  banca: "AOCP" | "VUNESP";
  /** Origem gravada nas respostas registradas na Revisão. */
  origem: string;
  /** Nome da prova gravado nas respostas registradas na Revisão. */
  prova: string;
  /** Prefixo dos ids de versão (`par-v4:`, `par-f1:`, `par-f2:`). */
  prefixo: string;
  pares: ParEstrategico[];
};

export const DECK_V4: DeckPares = {
  id: "v4",
  titulo: "Prova em pares — PC-BA (AOCP)",
  subtitulo: "Os 38 pares da Prova Estratégica v4",
  banca: "AOCP",
  origem: "Prova Estratégica v4 · PC-BA",
  prova: "Prova Estratégica v4",
  prefixo: "par-v4",
  pares: PARES_V4,
};

export const DECK_FASE1: DeckPares = {
  id: "fase1",
  titulo: "Fase 1 — Língua Portuguesa, Direito, Legislação Interna e PcD",
  subtitulo: "Os 45 pares da Prova Estratégica VUNESP — Fase 1",
  banca: "VUNESP",
  origem: "Prova Estratégica VUNESP Fase 1 · TJ SP",
  prova: "Prova Estratégica VUNESP Fase 1",
  prefixo: "par-f1",
  pares: PARES_FASE1,
};

export const DECK_FASE2: DeckPares = {
  id: "fase2",
  titulo: "Fase 2 — Informática, Raciocínio Lógico e Matemática",
  subtitulo: "Os 26 pares da Prova Estratégica VUNESP — Fase 2",
  banca: "VUNESP",
  origem: "Prova Estratégica VUNESP Fase 2 · TJ SP",
  prova: "Prova Estratégica VUNESP Fase 2",
  prefixo: "par-f2",
  pares: PARES_FASE2,
};

/**
 * Decks da banca do estudo ativo: só VUNESP tem pares na tela
 * (Fase 1 + Fase 2, 71 pares do TJ SP). Correção 25/12/2026
 * (defeito 5, decisão do dono): o deck AOCP/PC-BA (v4) sai da tela
 * dos estudos atuais SEM apagar o dado nem resposta antiga —
 * `DECK_V4`/`PARES_V4` continuam guardados e as respostas já
 * registradas na Revisão não são tocadas. Cebraspe/FCC não têm
 * pares: lacuna nomeada, variante não se inventa.
 */
export function decksDaBanca(bancaAtual: string): DeckPares[] {
  const banca = bancaAtual.trim().toUpperCase();
  if (banca === "VUNESP") return [DECK_FASE1, DECK_FASE2];
  return [];
}

/** Total de pares VUNESP na tela (Fase 1 + Fase 2), contado do dado. */
export function totalParesVunesp(): number {
  return DECK_FASE1.pares.length + DECK_FASE2.pares.length;
}

/** Lacuna nomeada dos pares fora da VUNESP — texto exato da correção. */
export function textoSemParesDaBanca(bancaAtual: string): string {
  const banca = bancaAtual.trim() || "desta banca";
  return `Ainda sem pares ${banca} no acervo. Os pares existentes são da VUNESP (TJ SP) e não aparecem neste estudo.`;
}

/** Contagens do deck, calculadas dos dados (não fixadas à mão). */
export function contagemPares(pares: ParEstrategico[]): {
  pares: number;
  questoesReais: number;
  treino: number;
  versoesReais: number;
  versoesTreino: number;
  versoes: number;
} {
  let questoesReais = 0;
  let treino = 0;
  let versoesReais = 0;
  let versoesTreino = 0;
  for (const par of pares) {
    for (const q of par.questoes) {
      if (q.treino) {
        treino += 1;
        versoesTreino += q.versoes.length;
      } else {
        questoesReais += 1;
        versoesReais += q.versoes.length;
      }
    }
  }
  return {
    pares: pares.length,
    questoesReais,
    treino,
    versoesReais,
    versoesTreino,
    versoes: versoesReais + versoesTreino,
  };
}

/**
 * Abreviações usadas nos cabeçalhos de leitura da v4. O
 * `resolverLeiIncisos` descarta tokens de 1 letra, então "CF" sozinho não
 * resolve — a expansão é feita aqui, no nosso código, sem tocar no módulo.
 */
const ABREVIACAO_LEI: Record<string, string> = {
  CF: "Constituição Federal de 1988",
  CP: "Código Penal (DL 2.848/1940)",
  CPP: "Código de Processo Penal (DL 3.689/1941)",
  CPC: "Código de Processo Civil (Lei 13.105/2015)",
  LEP: "Lei 7.210/1984",
  ECA: "Lei 8.069/1990",
};

/**
 * Artigos EXATOS de um cabeçalho de leitura ("art. 3º" → [3];
 * "arts. 307 e 308" → [307, 308]). Faixa ("arts. 312 a 317") NÃO
 * expande: faixa organiza a leitura, mas não evidencia artigo
 * individual nem gera estrela de inciso (seção 19 do PRD).
 */
export function extrairNumerosArtigo(artigo: string): number[] {
  const m = /\barts?\.?\s*(.+)$/i.exec(artigo);
  if (!m) return [];
  let corpo = m[1] ?? "";
  const paren = corpo.indexOf(" (");
  if (paren >= 0) corpo = corpo.slice(0, paren);
  const numeros: number[] = [];
  for (const segmento of corpo.split(/,|\s+e\s+/)) {
    const seg = segmento.trim();
    if (!seg || seg.startsWith("§")) continue;
    if (/^\d+\s*(?:a|–|-)\s*\d+/.test(seg)) continue; // faixa não evidencia
    const unico = /^(\d+)/.exec(seg);
    if (unico) numeros.push(Number(unico[1]));
  }
  return numeros;
}

export type IncisoQueDecide = {
  /** Lei como está no arquivo. */
  lei: string;
  /** Artigo como está no arquivo. */
  artigo: string;
  /** Rótulos cobrados na original ("VIII", "I", "§ 2º"...) — estrela. */
  incisos: string[];
  /** Só de variante construída: separado, sem estrela (seção 19). */
  treinadosVariante: string[];
};

/**
 * O inciso que decide de um par: para cada bloco da leitura, resolve a lei
 * no módulo de incisos e devolve os incisos/parágrafos cobrados daquele
 * artigo. Lei sem entrada no módulo (ex.: 13.303/2016, 14.133/2021) ou
 * cabeçalho temático (sem artigo) devolve nada — nunca se improvisa.
 */
export function incisosQueDecidem(
  par: ParEstrategico,
  banca = "VUNESP",
): IncisoQueDecide[] {
  const porArtigo = new Map<string, IncisoQueDecide>();
  for (const bloco of par.leitura) {
    const lei = ABREVIACAO_LEI[bloco.lei] ?? bloco.lei;
    if (!resolverLeiIncisos(lei)) continue;
    for (const numero of extrairNumerosArtigo(bloco.artigo)) {
      const incisos = [
        ...incisosCobradosDoArtigo(lei, numero, banca, par.materia),
        ...paragrafosCobradosDoArtigo(lei, numero, banca, par.materia),
      ];
      const variante = incisosTreinadosVarianteDoArtigo(lei, numero, banca, par.materia);
      if (incisos.length === 0 && variante.length === 0) continue;
      const chave = `${bloco.lei}|${bloco.artigo}`;
      const existente = porArtigo.get(chave);
      if (existente) {
        for (const inciso of incisos) {
          if (!existente.incisos.includes(inciso)) existente.incisos.push(inciso);
        }
        for (const inciso of variante) {
          if (!existente.treinadosVariante.includes(inciso))
            existente.treinadosVariante.push(inciso);
        }
      } else {
        porArtigo.set(chave, {
          lei: bloco.lei,
          artigo: bloco.artigo,
          incisos: [...incisos],
          treinadosVariante: [...variante],
        });
      }
    }
  }
  return [...porArtigo.values()];
}

/** Uma resposta certa da caixa "Para ler e gravar" de um par. */
export type RespostaCertaDoPar = {
  /** "Q10" ou "V-Q10". */
  questaoId: string;
  /** Letra da correta na versão original, em minúscula ("a".."e"). */
  letra: string;
  /** Texto da alternativa correta. */
  texto: string;
  /** Sentido da correta, quando o arquivo traz. */
  glosa?: string;
};

/**
 * As respostas certas do par: para cada questão, a alternativa correta da
 * versão ORIGINAL (a canônica) com o seu sentido (glosa). As variantes não
 * entram — a lista é o que gravar, não o treino.
 */
export function respostasCertasDoPar(par: ParEstrategico): RespostaCertaDoPar[] {
  const lista: RespostaCertaDoPar[] = [];
  for (const questao of par.questoes) {
    const original =
      questao.versoes.find((v) => v.tipo === "original") ?? questao.versoes[0];
    if (!original) continue;
    const correta = original.alternativas.find((a) => a.correta);
    if (!correta) continue;
    lista.push({
      questaoId: questao.id,
      letra: correta.letra,
      texto: correta.texto,
      ...(correta.glosa ? { glosa: correta.glosa } : {}),
    });
  }
  return lista;
}

/** O bloco de leitura é uma "Frase" de gravar (lei ou título "Frase"). */
function ehBlocoFrase(bloco: LeituraBloco): boolean {
  return (
    bloco.lei.trim().toLowerCase() === "frase" ||
    bloco.titulo.trim().toLowerCase() === "frase"
  );
}

/**
 * A frase de gravar do par: o texto do bloco de leitura "Frase", quando o
 * arquivo traz um. Desde 30/11/2026 os 3 decks trazem uma frase por par,
 * escrita nos documentos-fonte. Nunca se inventa uma.
 */
export function fraseDeGravarDoPar(par: ParEstrategico): string | undefined {
  const bloco = par.leitura.find(ehBlocoFrase);
  const texto = bloco?.texto.trim();
  return texto ? texto : undefined;
}

/** Blocos da leitura sem o bloco "Frase" (ele vai na frase de gravar). */
export function blocosLeituraSemFrase(par: ParEstrategico): LeituraBloco[] {
  return par.leitura.filter((b) => !ehBlocoFrase(b));
}

/**
 * O par está concluído: todas as versões respondidas. `respostas` usa os
 * ids `${prefixo}:${par.id}:${versao.id}` da seção — as mesmas chaves do
 * "Repetir embaralhando", que zera as respostas do par e esconde a caixa.
 */
export function parConcluido(
  par: ParEstrategico,
  respostas: Record<string, string>,
  prefixo: string,
): boolean {
  const versoes = par.questoes.flatMap((q) => q.versoes);
  if (versoes.length === 0) return false;
  return versoes.every(
    (v) => respostas[`${prefixo}:${par.id}:${v.id}`] !== undefined,
  );
}

/** Embaralhamento determinístico (mulberry32) — "Repetir embaralhando". */
export function embaralharComSemente<T>(itens: readonly T[], semente: number): T[] {
  const copia = [...itens];
  let s = semente >>> 0;
  const proximo = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(proximo() * (i + 1));
    [copia[i], copia[j]] = [copia[j]!, copia[i]!];
  }
  return copia;
}

/**
 * Uma versão do par como `Questao` do app, para registrar o acerto/erro
 * na Revisão (`registrarResposta`) — a mesma função que as questões do
 * banco usam. O gabarito vem da versão (a alternativa em negrito no
 * arquivo); a explicação é o "Por quê:" da versão.
 */
export function versaoParaQuestao(
  deck: DeckPares,
  par: ParEstrategico,
  questao: ParQuestao,
  versao: ParVersao,
  grupo: "Conhecimento Geral" | "Conhecimento Específico",
): Questao {
  const numero = Number(questao.id.replace(/^V-Q/, "").replace(/^Q/, "")) || undefined;
  return {
    id: `${deck.prefixo}:${par.id}:${versao.id}`,
    banca: deck.banca,
    grupo,
    materia: par.materia,
    assunto: par.titulo,
    origem: deck.origem,
    prova: deck.prova,
    ...(numero !== undefined ? { numero } : {}),
    enunciado: versao.enunciado,
    alternativas: versao.alternativas.map((a) => ({
      letra: a.letra,
      texto: a.texto,
      correta: a.correta,
      explicacao: versao.porquePorAlternativa[a.letra] ?? "",
    })),
    explicacao: versao.porque,
    ...(versao.audio ? { audio: versao.audio } : {}),
  };
}
