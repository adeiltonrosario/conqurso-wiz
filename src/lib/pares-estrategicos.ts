/**
 * Prova em pares — tipos e utilitários do deck da Prova Estratégica v4
 * (PC-BA Investigador, AOCP, 38 pares).
 *
 * Os dados vivem em `prova-estrategica-v4.ts` (gerado de
 * `hidden_files/v4/converter_pares_para_ts.py` a partir do Markdown da v4 —
 * NÃO editar à mão). Aqui ficam só os tipos e as funções que a UI usa:
 * o inciso que decide (★) vem de `incisos-cobrados.ts` — nada é inventado.
 *
 * Modalidade aprovada pelo dono (30/11/2026): cada questão em 3 versões
 * (original + 2 variantes, outra alternativa vira a certa) e, nas respostas,
 * o artigo escrito + o inciso que decide marcado com ★. Só ACRESCENTA:
 * nada do que já existe no app (Prova de 20, banco, seções) foi alterado.
 */
import type { Questao } from "./ai.functions";
import {
  incisosCobradosDoArtigo,
  paragrafosCobradosDoArtigo,
  resolverLeiIncisos,
} from "./incisos-cobrados";
import { PARES_V4 } from "./prova-estrategica-v4";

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

export type ParEstrategico = {
  id: number;
  titulo: string;
  bloco: string;
  materia: string;
  leitura: LeituraBloco[];
  insight: string;
  questoes: ParQuestao[];
};

export { PARES_V4 };

/** Contagens do deck, calculadas dos dados (não fixadas à mão). */
export function contagemPares(): {
  pares: number;
  questoesReais: number;
  treino: number;
  versoes: number;
} {
  let questoesReais = 0;
  let treino = 0;
  let versoes = 0;
  for (const par of PARES_V4) {
    for (const q of par.questoes) {
      if (q.treino) treino += 1;
      else questoesReais += 1;
      versoes += q.versoes.length;
    }
  }
  return { pares: PARES_V4.length, questoesReais, treino, versoes };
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
 * Números de artigo de um cabeçalho de leitura ("art. 3º" → [3];
 * "arts. 312 a 317" → [312..317]; "art. 24 (caput, §2º e §3º)" → [24]).
 * Sufixos ("313-A") colapsam para o número base, como no módulo de
 * incisos — hoje nenhum artigo com sufixo tem inciso cobrado.
 */
export function extrairNumerosArtigo(artigo: string): number[] {
  const base = /arts?\.?\s*(\d+)/i.exec(artigo);
  if (!base) return [];
  const inicio = Number(base[1]);
  const fim = /arts?\.?\s*\d+\s*(?:a|–|-)\s*(\d+)/i.exec(artigo);
  if (!fim) return [inicio];
  const ultimo = Number(fim[1]);
  if (ultimo <= inicio || ultimo - inicio > 30) return [inicio];
  const numeros: number[] = [];
  for (let n = inicio; n <= ultimo; n += 1) numeros.push(n);
  return numeros;
}

export type IncisoQueDecide = {
  /** Lei como está no arquivo. */
  lei: string;
  /** Artigo como está no arquivo. */
  artigo: string;
  /** Rótulos cobrados ("VIII", "I", "§ 2º"...). */
  incisos: string[];
};

/**
 * O inciso que decide de um par: para cada bloco da leitura, resolve a lei
 * no módulo de incisos e devolve os incisos/parágrafos cobrados daquele
 * artigo. Lei sem entrada no módulo (ex.: 13.303/2016, 14.133/2021) ou
 * cabeçalho temático (sem artigo) devolve nada — nunca se improvisa.
 */
export function incisosQueDecidem(par: ParEstrategico): IncisoQueDecide[] {
  const porArtigo = new Map<string, IncisoQueDecide>();
  for (const bloco of par.leitura) {
    const lei = ABREVIACAO_LEI[bloco.lei] ?? bloco.lei;
    if (!resolverLeiIncisos(lei)) continue;
    for (const numero of extrairNumerosArtigo(bloco.artigo)) {
      const incisos = [
        ...incisosCobradosDoArtigo(lei, numero),
        ...paragrafosCobradosDoArtigo(lei, numero),
      ];
      if (incisos.length === 0) continue;
      const chave = `${bloco.lei}|${bloco.artigo}`;
      const existente = porArtigo.get(chave);
      if (existente) {
        for (const inciso of incisos) {
          if (!existente.incisos.includes(inciso)) existente.incisos.push(inciso);
        }
      } else {
        porArtigo.set(chave, {
          lei: bloco.lei,
          artigo: bloco.artigo,
          incisos: [...incisos],
        });
      }
    }
  }
  return [...porArtigo.values()];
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
  par: ParEstrategico,
  questao: ParQuestao,
  versao: ParVersao,
  grupo: "Conhecimento Geral" | "Conhecimento Específico",
): Questao {
  const numero = Number(questao.id.replace(/^V-Q/, "").replace(/^Q/, "")) || undefined;
  return {
    id: `par-v4:${par.id}:${versao.id}`,
    banca: "AOCP",
    grupo,
    materia: par.materia,
    assunto: par.titulo,
    origem: "Prova Estratégica v4 · PC-BA",
    prova: "Prova Estratégica v4",
    ...(numero !== undefined ? { numero } : {}),
    enunciado: versao.enunciado,
    alternativas: versao.alternativas.map((a) => ({
      letra: a.letra,
      texto: a.texto,
      correta: a.correta,
      explicacao: versao.porquePorAlternativa[a.letra] ?? "",
    })),
    explicacao: versao.porque,
  };
}
