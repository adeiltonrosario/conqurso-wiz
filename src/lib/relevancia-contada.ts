/**
 * Relevância contada — substitui a estimativa da IA no "Detalhamento do
 * edital" (EditalRelevancia.tsx).
 *
 * REGRA: nenhum número aqui é estimativa. Tudo vem de contagem de provas
 * reais, já verificada e guardada no repo:
 *  - peso por matéria: `calcularPesoPorMateria` sobre as 22 provas de
 *    `PROVAS_CONTADAS` (src/lib/incidencia-provas.ts);
 *  - peso por tópico: `questoes` de `LEITURA_RESUMIDA` e de
 *    `ASSUNTOS_CONTADOS`, com o denominador documentado em cada regra;
 *  - macros: agrupamentos diretos do que estudar primeiro, só com
 *    contagem verificada.
 *
 * Atualização 26/11/2026: entraram as 8 provas oficiais VUNESP de
 * 2024 (o Simulado do Qconcursos, 17/07/2024, NÃO entra, por decisão
 * do usuário). Denominadores atualizados: Português 282 → 306,
 * subtópicos 136 → 180, Administrativo 39 → 52, Legislação Interna
 * 25 → 30, Matemática 34 → 45, Informática 79 → 93, Raciocínio
 * Lógico 62 → 80, Atualidades 25 → 28. Constitucional (40) e
 * Processo Penal (40) inalterados.
 *
 * O que NÃO tem contagem verificada fica SEM valor (undefined) — nunca
 * zero inventado e nunca excluído da lista. O tópico continua aparecendo
 * no fim, marcado "sem contagem", para estudar do zero.
 *
 * Dois cuidados de casamento, documentados onde se aplicam:
 *  1. O Qconcursos rotula "Legislação Estadual" o que no edital 2027 é
 *     Direito Administrativo (Lei 10.261/68), e "Legislação dos TJs" o
 *     que no edital 2027 é Legislação Interna (Normas da Corregedoria).
 *     Por isso, para VUNESP + Escrevente, Direito Administrativo soma
 *     "Direito Administrativo" (Improbidade) + "Legislação Estadual"
 *     (Lei 10.261) = 36 questões em 5 provas = 7,7%; e Legislação
 *     Interna soma "Legislação dos Tribunais de Justiça (TJs)" (20)
 *     + "Legislação Interna" (8, só na 2025, já no rótulo novo) = 28
 *     em 5 provas = 6,0%. (Correção 07/12/2026: Escrevente 2025
 *     Adm 6→3 e LegInt 5→8, verificados na prova; total segue 70.)
 *     Esse alias só vale para esse escopo — em outro concurso, a
 *     "Legislação Estadual" é outra coisa (ex.: PC-BA, Lei 11.370/09).
 *  2. Pesos por tópico são pisos quando a contagem é um subconjunto
 *     citado (ex.: as seções do Capítulo VII somam 9 das 11 questões
 *     de arts. 37–41; as 2 restantes não foram atribuídas por seção
 *     na fonte). A soma dos tópicos de uma matéria pode ficar abaixo
 *     de 100% — o resto é o que não foi classificado por tópico.
 */

import {
  ASSUNTOS_CONTADOS,
  chaveMateria,
  escoposPeso,
  PROVAS_CONTADAS,
  type EscopoPeso,
  type ProvaContada,
} from "./incidencia-provas";
import { LEITURA_RESUMIDA } from "./leis-resumidas";
import {
  ANALISE_CEBRASPE_COMUNS,
  ANALISE_CEBRASPE_ESPECIFICOS_AGENTE,
  ANALISE_CEBRASPE_ESPECIFICOS_PENAL,
  type MateriaAnaliseCebraspe,
} from "./analise-cebraspe";
import {
  ANALISE_TRT_COMUNS,
  ANALISE_TRT_ESPECIFICOS_01,
  ANALISE_TRT_ESPECIFICOS_08,
  ANALISE_TRT_ESPECIFICOS_09,
  cargoFccDoAcervo,
  type MateriaAnaliseTrt,
} from "./analise-trt";
import { ANALISE_PGE_BA_ASSISTENTE } from "./analise-pge-ba";

/* ------------------------------------------------------------------ */
/* Normalização                                                        */
/* ------------------------------------------------------------------ */

const semAcento = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/** Normaliza um texto para casamento por palavra-chave. */
function normalizar(texto: string): string {
  return semAcento(texto).replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
}

function escaparRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Verdadeiro se todas as frases aparecem no texto, com fronteira de palavra. As frases passam pela mesma normalização do texto (ex.: "10.261" vira "10 261"). */
function contemFrases(textoNormalizado: string, frases: string[]): boolean {
  return frases.every((f) => {
    const frase = normalizar(f);
    return frase.length > 0 && new RegExp(`\\b${escaparRegex(frase)}\\b`).test(textoNormalizado);
  });
}

/** Arredonda um % para 1 casa decimal, como em incidencia-provas.ts. */
function pct1(questoes: number, total: number): number {
  return Math.round((questoes / total) * 1000) / 10;
}

/* ------------------------------------------------------------------ */
/* Escopo contado (banca + cargo)                                     */
/* ------------------------------------------------------------------ */

/** Tira "fundação"/"instituto" da banca, para casar "Fundação VUNESP" com "VUNESP". */
function bancaSemPrefixo(banca: string): string {
  return normalizar(banca).replace(/\b(fundacao|instituto)\b/g, "").replace(/\s+/g, " ").trim();
}

function escopoPara(banca: string | undefined, cargo: string | undefined): EscopoPeso | null {
  if (!banca || !cargo) return null;
  const b = bancaSemPrefixo(banca);
  const c = normalizar(cargo);
  return (
    escoposPeso().find((e) => {
      const eb = bancaSemPrefixo(e.banca);
      const ec = normalizar(e.cargo);
      const bancaOk = eb.includes(b) || b.includes(eb);
      // Cargo: o escopo tem que conter o cargo pedido (não o contrário),
      // senão "Investigador de Polícia Civil" casaria com "Investigador
      // de Polícia" (PC-SP) em vez de "Investigador de Polícia Civil" (PC-PA).
      const cargoOk = ec.includes(c);
      return bancaOk && cargoOk;
    }) ?? null
  );
}

/* ------------------------------------------------------------------ */
/* Peso por matéria                                                    */
/* ------------------------------------------------------------------ */

/**
 * Aliases de rótulo, só para VUNESP + Escrevente Técnico Judiciário
 * (edital 2027): o rótulo contado no Qconcursos e o nome da matéria
 * no edital 2027. O casamento é por nome exato normalizado, não por
 * chave — "Legislação Estadual" e "Legislação dos TJs" têm a mesma
 * chave ("legislacao") e não podem se misturar.
 */
const ALIASES_ESCOPO_ESCREVENTE: Record<string, string[]> = {
  "Direito Administrativo": ["Direito Administrativo", "Legislação Estadual"],
  // A 2025 já vem no rótulo novo "Legislação Interna" (8 questões: 4
  // itens novos + 4 Corregedoria — correção 07/12/2026, era 5); as
  // antigas vêm como "Legislação dos Tribunais de Justiça (TJs)" (só
  // Corregedoria, 5 por prova). Nenhuma prova tem os dois rótulos,
  // então não há dupla contagem.
  "Legislação Interna": ["Legislação dos Tribunais de Justiça (TJs)", "Legislação Interna"],
};

function ehEscopoEscrevente(banca: string | undefined, cargo: string | undefined): boolean {
  return (
    bancaSemPrefixo(banca ?? "").includes("vunesp") &&
    normalizar(cargo ?? "").includes("escrevente")
  );
}

/**
 * Peso combinado de um conjunto de rótulos contados, somando as questões
 * e usando como total a soma das provas em que PELO MENOS UM deles foi
 * contado (cada prova uma só vez — os dois rótulos aparecem nas mesmas
 * provas, então somar os totais dobraria a base).
 */
function pesoCombinado(
  provas: ProvaContada[],
  rotulos: string[],
): { questoes: number; total: number; provas: number } | null {
  const norm = rotulos.map((r) => normalizar(r));
  const relevantes = provas.filter((p) =>
    p.disciplinas.some((d) => norm.includes(normalizar(d.materia))),
  );
  if (!relevantes.length) return null;
  const questoes = relevantes.reduce(
    (s, p) =>
      s +
      p.disciplinas
        .filter((d) => norm.includes(normalizar(d.materia)))
        .reduce((a, d) => a + d.questoes, 0),
    0,
  );
  const total = relevantes.reduce((s, p) => s + p.totalQuestoes, 0);
  return { questoes, total, provas: relevantes.length };
}

export type RelevanciaMateriaContada = {
  /** Nome da matéria como está no edital ativo. */
  materia: string;
  /** Peso da matéria na prova (%), contado. undefined = sem contagem verificada. */
  relevancia?: number | undefined;
  /** Questões contadas da matéria no escopo (para conferir). */
  questoes?: number | undefined;
  /** Provas em que a matéria foi contada. */
  provas?: number | undefined;
  /** Peso de cada tópico dentro da matéria (%), contado. Só tópicos com contagem. */
  relevanciaTopicos: Record<string, number>;
  /** Tópicos do edital sem contagem verificada — continuam na lista, no fim. */
  semContagem: string[];
};

/* ------------------------------------------------------------------ */
/* Peso por tópico                                                     */
/* ------------------------------------------------------------------ */

/**
 * Regra de peso por tópico: o tópico do edital casa quando todas as
 * `chaves` aparecem nele (fronteira de palavra) e nenhuma de `excluir`
 * aparece. O peso é questoes / totalMateria.
 *
 * Fontes, por matéria (denominador = total de questões da matéria nas
 * provas de referência):
 *  - Língua Portuguesa (ASSUNTOS_CONTADOS, banca VUNESP): total 306
 *    = 24×9 Escrevente + 20×2 Oficial + 16 Escrevente 2025 + 10
 *    Analista 2025 + 12 Assistente 2024 + 12 Psicólogo 2024.
 *    Subtópicos de Sintaxe (concordância, colocação, regência) e
 *    Pontuação vêm de LEITURA_RESUMIDA, total 180 = 24×5 PDFs + 16
 *    Escrevente 2025 + 20 Oficial 2024 + 12 Assistente 2024 + 12
 *    Psicólogo 2024. Os subtópicos se sobrepõem (a 2025 Q04 testa
 *    concordância, regência e colocação juntas e conta nas três; Q14
 *    e Q16 são concordância) — por isso a soma deles passa de 100%
 *    da Sintaxe, como antes.
 *  - Direito Constitucional: total 40 = 35 (7×5 PDFs) + 5 (2025).
 *    Art. 5º (18) e arts. 37–41 (11) têm `questoes` em
 *    LEITURA_RESUMIDA; art. 12 (5), art. 7º (4), art. 8º (1) e
 *    art. 92 (1) vêm das questões citadas no `exemplo` desses itens
 *    — e somam 18+11+5+4+1+1 = 40, o total conhecido, por isso a
 *    conta fecha. As seções do Capítulo VII usam a divisão citada:
 *    Seção I (arts. 37–38) 5, Seção II (arts. 39–41) 4 — piso, pois
 *    2 das 11 não foram atribuídas por seção na fonte.
 *  - Matemática (45 = 30 + 4 da 2025 + 3 Oficial + 4 Assistente + 4
 *    Psicólogo), Informática (93 = 70 + 9 da 2025 + 8 Oficial + 3
 *    Assistente + 3 Psicólogo), Raciocínio Lógico (80 = 50 + 7 da
 *    2025 + 5 da Analista 2025 + 6 Oficial + 6 Assistente + 6
 *    Psicólogo), Atualidades (28 = 22 + 3 da 2025 + 1 Oficial + 1
 *    Assistente + 1 Psicólogo): `questoes` de LEITURA_RESUMIDA e
 *    dos relatórios de 2024 e 2025.
 *  - Direito Processual Penal, arts. 251–258: 6 questões — "1 por
 *    prova, sempre", total 40 = 35 + 5 (2025).
 *  - Direito Administrativo: total 52 = 31 (Lei 10.261) + 21
 *    (Improbidade) em 8 provas. Lei 10.261, arts. 239–323: 31/52 =
 *    59,6%; arts. 30, 60 e 75 (faixa 1–86) + art. 3º: 4/52 = 7,7% —
 *    a faixa 1–86 saiu da lista de nunca cobrados na 2025; só
 *    171–175 segue sem cobrança. Lei 8.429/92: 21/52 = 40,4%.
 *  - Legislação Interna: total 30 = 26 (Corregedoria, 5 por prova
 *    em 5 provas) + 4 (2025: Res. 963, Res. 850, LC 1.111,
 *    Regimento Interno, 1 cada). Corregedoria 26/30 = 86,7%;
 *    cada item novo 1/30 = 3,3%.
 *  - Demais tópicos de Direito (Penal, Proc. Penal, Proc. Civil):
 *    só há `provas`, sem contagem de questões por artigo — ficam
 *    undefined, sem inventar.
 */
type RegraPesoTopico = {
  materia: string;
  chaves: string[];
  excluir?: string[];
  questoes: number;
  totalMateria: number;
  fonte: string;
};

const REGRAS_TOPICOS: RegraPesoTopico[] = [
  /* Língua Portuguesa — ASSUNTOS_CONTADOS, total 306 */
  { materia: "Língua Portuguesa", chaves: ["nocoes gerais"], questoes: 38, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Noções Gerais 38 em 8 provas" },
  { materia: "Língua Portuguesa", chaves: ["interpretacao"], excluir: ["nocoes gerais"], questoes: 96, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Interpretação de Textos 96 em 14 provas (72 + 12 Oficial 2024 + 6 Assistente 2024 + 6 Psicólogo 2024)" },
  { materia: "Língua Portuguesa", chaves: ["sintaxe"], questoes: 29, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Sintaxe 29 em 8 provas (18 + 5 Oficial + 4 Assistente + 2 Psicólogo)" },
  { materia: "Língua Portuguesa", chaves: ["significacao"], questoes: 19, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Significação Contextual 19 em 6 provas (12 + 6 Oficial + 1 Psicólogo)" },
  { materia: "Língua Portuguesa", chaves: ["sinonimo"], questoes: 19, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Significação Contextual 19 em 6 provas (sinônimos/antônimos)" },
  { materia: "Língua Portuguesa", chaves: ["antonimo"], questoes: 19, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Significação Contextual 19 em 6 provas (sinônimos/antônimos)" },
  { materia: "Língua Portuguesa", chaves: ["sentido"], questoes: 19, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Significação Contextual 19 em 6 provas (sentido próprio/figurado)" },
  { materia: "Língua Portuguesa", chaves: ["morfologia"], questoes: 11, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Morfologia 11 em 4 provas (3 + 4 Oficial + 2 Assistente + 2 Psicólogo)" },
  { materia: "Língua Portuguesa", chaves: ["classes de palavras"], questoes: 11, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Morfologia 11 em 4 provas" },
  { materia: "Língua Portuguesa", chaves: ["crase"], questoes: 17, totalMateria: 306, fonte: "ASSUNTOS_CONTADOS: Crase 17 em 15 provas (direta 7, regência mascarada 3, outro assunto 1, lacunas 6 — lacunas incorporadas por decisão do usuário) — tratar como alta prioridade" },
  /* Língua Portuguesa — LEITURA_RESUMIDA, total 180 */
  { materia: "Língua Portuguesa", chaves: ["concordancia"], questoes: 11, totalMateria: 180, fonte: "LEITURA_RESUMIDA: Concordância 11 em 6 provas (8 + Oficial Q05 + Assistente Q07 e Psicólogo Q06, voz passiva)" },
  { materia: "Língua Portuguesa", chaves: ["colocacao"], questoes: 6, totalMateria: 180, fonte: "LEITURA_RESUMIDA: Colocação pronominal 6 em 5 provas (4 + Oficial Q11 e Q20)" },
  { materia: "Língua Portuguesa", chaves: ["regencia"], questoes: 6, totalMateria: 180, fonte: "LEITURA_RESUMIDA: Regência 6 em 7 provas (3 + Oficial Q16 + Assistente Q12 + Psicólogo Q12)" },
  { materia: "Língua Portuguesa", chaves: ["pontuacao"], questoes: 9, totalMateria: 180, fonte: "LEITURA_RESUMIDA: Pontuação 9 em 8 provas (7 + Oficial Q04 + Psicólogo Q03)" },
  /* Direito Constitucional — total 40 */
  { materia: "Direito Constitucional", chaves: ["titulo ii", "capitulo i"], questoes: 18, totalMateria: 40, fonte: "LEITURA_RESUMIDA: Art. 5º, 18 questões em 6 provas (16 + 2025 Q31 e Q32)" },
  { materia: "Direito Constitucional", chaves: ["titulo ii", "capitulo ii"], questoes: 6, totalMateria: 40, fonte: "LEITURA_RESUMIDA: Art. 7º (5) + Art. 8º (1), citados no exemplo (correção 05/12/2026: entra a 2024-09-08 Q46, art. 7º, PDF oficial)" },
  { materia: "Direito Constitucional", chaves: ["titulo ii", "capitulo iii"], questoes: 6, totalMateria: 40, fonte: "LEITURA_RESUMIDA: Art. 12, 6 questões citadas no exemplo (correção 05/12/2026: entra a 2023-05-28 Q51)" },
  { materia: "Direito Constitucional", chaves: ["titulo iii", "capitulo vii", "secao i"], questoes: 6, totalMateria: 40, fonte: "LEITURA_RESUMIDA: Arts. 37–38, 6 citadas (piso; 2 das 12 de arts. 37–41 sem seção atribuída — correção 05/12/2026: entra a 2024-09-08 Q49, art. 37, XVI, PDF oficial)" },
  { materia: "Direito Constitucional", chaves: ["titulo iii", "capitulo vii", "secao ii"], questoes: 4, totalMateria: 40, fonte: "LEITURA_RESUMIDA: Arts. 39–41, 4 citadas (piso; 2 das 12 de arts. 37–41 sem seção atribuída)" },
  { materia: "Direito Constitucional", chaves: ["artigo 92"], questoes: 1, totalMateria: 40, fonte: "LEITURA_RESUMIDA: Art. 92, 1 questão (2023-05-28 Q50); 0 em 2025" },
  /* Direito Processual Penal — total 40 */
  { materia: "Direito Processual Penal", chaves: ["251"], questoes: 6, totalMateria: 40, fonte: "LEITURA_RESUMIDA: Arts. 251–258, 1 por prova de Escrevente (5 + 2025 Q21) — zero no Oficial 2024" },
  /* Direito Administrativo — total 52 */
  { materia: "Direito Administrativo", chaves: ["10.261", "239"], questoes: 31, totalMateria: 52, fonte: "PROVAS_CONTADAS: Lei 10.261/68 arts. 239–323, 31 em 8 provas (22 + 5 Oficial Q55–Q58, Q60 + 2 Assistente Q55, Q56 + 2 Psicólogo Q55, Q56)" },
  { materia: "Direito Administrativo", chaves: ["10.261", "1"], questoes: 4, totalMateria: 52, fonte: "LEITURA_RESUMIDA: Lei 10.261/68 arts. 30, 60 e 75, 3 questões na Escrevente 2025 (Q36–Q38) + art. 3º na Oficial 2024 Q55 — a faixa 1–86 saiu da lista de nunca cobrados" },
  { materia: "Direito Administrativo", chaves: ["8.429"], questoes: 21, totalMateria: 52, fonte: "PROVAS_CONTADAS: Improbidade, 21 em 8 provas (17 + 2 Oficial Q61, Q62 + 1 Assistente Q57 + 1 Psicólogo Q57)" },
  /* Legislação Interna — total 30 */
  { materia: "Legislação Interna", chaves: ["850"], questoes: 1, totalMateria: 30, fonte: "LEITURA_RESUMIDA: Res. TJSP 850/2021, 1 questão (2025 Q43)" },
  { materia: "Legislação Interna", chaves: ["963"], questoes: 1, totalMateria: 30, fonte: "LEITURA_RESUMIDA: Res. TJSP 963/2025, 1 questão (2025 Q42)" },
  { materia: "Legislação Interna", chaves: ["1.111"], questoes: 1, totalMateria: 30, fonte: "LEITURA_RESUMIDA: LC 1.111/2010, 1 questão (2025 Q44)" },
  { materia: "Legislação Interna", chaves: ["regimento"], questoes: 1, totalMateria: 30, fonte: "LEITURA_RESUMIDA: Regimento Interno, 1 questão (2025 Q45)" },
  { materia: "Legislação Interna", chaves: ["corregedoria"], questoes: 26, totalMateria: 30, fonte: "LEITURA_RESUMIDA: Normas da Corregedoria, 26 em 6 provas (25 nos 6 subitens + 08/09 Q63, certidões, sem subitem — correção 05/12/2026; Oficial Q74, Q77 e Q78 sem subitem atribuído)" },
  /* Matemática — total 45 */
  { materia: "Matemática", chaves: ["porcentagem"], questoes: 11, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Porcentagem e juros simples, 11 em 8 provas (7 + reaplicação Q71, Q74 + Assistente Q67 + Psicólogo Q68)" },
  { materia: "Matemática", chaves: ["juros"], questoes: 11, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Porcentagem e juros simples, 11 em 8 provas (7 + reaplicação Q71, Q74 + Assistente Q67 + Psicólogo Q68)" },
  { materia: "Matemática", chaves: ["sistema de equacoes"], questoes: 6, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Sistema de equações do 1º grau, 6 questões (4 identificadas em 3 provas + 2 sem prova/número nas fontes lidas; 0 em 2025 — a Q51 foi classificada como razão e proporção)" },
  { materia: "Matemática", chaves: ["media"], questoes: 9, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Média aritmética, 9 em 7 provas (7 identificadas + 2 sem prova/número nas fontes lidas)" },
  { materia: "Matemática", chaves: ["geometria"], questoes: 7, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Geometria, 7 em 5 provas (5 identificadas + 2 sem prova/número nas fontes lidas)" },
  { materia: "Matemática", chaves: ["pitagoras"], questoes: 7, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Geometria (ternos pitagóricos), 7 em 5 provas" },
  { materia: "Matemática", chaves: ["razao"], questoes: 8, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Razão e proporção, 8 em 5 provas (7 identificadas + 1 sem prova/número; a citação '08/09 Q75' é da versão Qconcursos)" },
  { materia: "Matemática", chaves: ["proporcao"], questoes: 8, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Razão e proporção, 8 em 5 provas (7 identificadas + 1 sem prova/número; a citação '08/09 Q75' é da versão Qconcursos)" },
  { materia: "Matemática", chaves: ["tabela"], questoes: 4, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Tabelas e gráficos, 4 em 3 provas (2 + reaplicação Q75 + Oficial Q84)" },
  { materia: "Matemática", chaves: ["grafico"], questoes: 4, totalMateria: 45, fonte: "LEITURA_RESUMIDA: Tabelas e gráficos, 4 em 3 provas (2 + reaplicação Q75 + Oficial Q84)" },
  /* Noções de Informática — total 93 */
  { materia: "Noções de Informática", chaves: ["windows"], questoes: 19, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Windows e Explorador, 19 em 5 provas (17 + Oficial Q93 + Psicólogo Q58)" },
  { materia: "Noções de Informática", chaves: ["explorador"], questoes: 19, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Windows e Explorador, 19 em 5 provas (17 + Oficial Q93 + Psicólogo Q58)" },
  { materia: "Noções de Informática", chaves: ["excel"], questoes: 18, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Excel, 18 em 7 provas (14 + Oficial Q94, Q98 + Assistente Q59 + Psicólogo Q59)" },
  { materia: "Noções de Informática", chaves: ["word"], questoes: 15, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Word, 15 em 5 provas (13 + Oficial Q95 + Assistente Q58)" },
  { materia: "Noções de Informática", chaves: ["internet"], questoes: 15, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Internet e URL, 15 em 7 provas (11 + Oficial Q97, Q100 + Assistente Q60 + Psicólogo Q60)" },
  { materia: "Noções de Informática", chaves: ["url"], questoes: 15, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Internet e URL, 15 em 7 provas (11 + Oficial Q97, Q100 + Assistente Q60 + Psicólogo Q60)" },
  { materia: "Noções de Informática", chaves: ["correio"], questoes: 11, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Correio eletrônico, 11 em 5 provas (10 + Oficial Q99)" },
  { materia: "Noções de Informática", chaves: ["e-mail"], questoes: 11, totalMateria: 93, fonte: "LEITURA_RESUMIDA: Correio eletrônico, 11 em 5 provas (10 + Oficial Q99)" },
  { materia: "Noções de Informática", chaves: ["teams"], questoes: 10, totalMateria: 93, fonte: "LEITURA_RESUMIDA: MS Teams, 10 em 4 provas (9 + Oficial Q96)" },
  { materia: "Noções de Informática", chaves: ["onedrive"], questoes: 3, totalMateria: 93, fonte: "LEITURA_RESUMIDA: OneDrive, 3 questões (2025 Q55 + reaplicação Q87 + Oficial Q97)" },
  /* Raciocínio Lógico — total 80 */
  { materia: "Raciocínio Lógico", chaves: ["deducao"], questoes: 33, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Dedução e estruturas lógicas, 33 em 10 provas (23 + 3 Oficial + 4 Assistente + 3 Psicólogo)" },
  { materia: "Raciocínio Lógico", chaves: ["estruturas logicas"], questoes: 33, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Dedução e estruturas lógicas, 33 em 10 provas" },
  { materia: "Raciocínio Lógico", chaves: ["sequencia"], questoes: 18, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Sequências, 18 em 10 provas (15 + 1 Oficial + 1 Assistente + 1 Psicólogo)" },
  { materia: "Raciocínio Lógico", chaves: ["negacao"], questoes: 15, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Negação e equivalência, 15 em 8 provas (14 + Oficial Q88; Psicólogo Q63 anulada)" },
  { materia: "Raciocínio Lógico", chaves: ["equivalencia"], questoes: 15, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Negação e equivalência, 15 em 8 provas" },
  { materia: "Raciocínio Lógico", chaves: ["diagrama"], questoes: 10, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Diagramas lógicos e conjuntos, 10 em 7 provas (9 + Oficial Q90)" },
  { materia: "Raciocínio Lógico", chaves: ["conjunto"], questoes: 10, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Diagramas lógicos e conjuntos, 10 em 7 provas" },
  { materia: "Raciocínio Lógico", chaves: ["orientacao", "espacial"], questoes: 2, totalMateria: 80, fonte: "LEITURA_RESUMIDA: Orientação Espacial e Temporal, 2 em 2 provas (Assistente Q62, Psicólogo Q61)" },
  /* Atualidades — total 28 (recontagem questão por questão
     27/12/2026: Internacional 13, Política 9, Saúde 3, Ciência 3 —
     o empate 11 × 11 não existia; soma fecha os 28) */
  { materia: "Atualidades", chaves: ["politica"], questoes: 9, totalMateria: 28, fonte: "LEITURA_RESUMIDA: Política nacional e Judiciário, 9 em 6 provas (recontagem 27/12/2026; Assistente Q54 é Internacional)" },
  { materia: "Atualidades", chaves: ["judiciario"], questoes: 9, totalMateria: 28, fonte: "LEITURA_RESUMIDA: Política nacional e Judiciário, 9 em 6 provas (recontagem 27/12/2026)" },
  { materia: "Atualidades", chaves: ["internacional"], questoes: 13, totalMateria: 28, fonte: "LEITURA_RESUMIDA: Internacional, 13 em 7 provas (recontagem 27/12/2026; entram 2021 Q67 e Assistente Q54)" },
  { materia: "Atualidades", chaves: ["saude"], questoes: 3, totalMateria: 28, fonte: "LEITURA_RESUMIDA: Saúde, 3 em 2 provas (0 em 2025)" },
  { materia: "Atualidades", chaves: ["ciencia"], questoes: 3, totalMateria: 28, fonte: "LEITURA_RESUMIDA: Ciência e tecnologia, 3 em 2 provas (recontagem 27/12/2026; entra reaplicação Q65, terremoto)" },
  { materia: "Atualidades", chaves: ["tecnologia"], questoes: 3, totalMateria: 28, fonte: "LEITURA_RESUMIDA: Ciência e tecnologia, 3 em 2 provas (recontagem 27/12/2026)" },
];

/** Peso contado de um tópico dentro da matéria, ou undefined (sem contagem). */
export function relevanciaTopicoContada(materia: string, topico: string): number | undefined {
  const chave = chaveMateria(materia);
  const texto = normalizar(topico);
  for (const regra of REGRAS_TOPICOS) {
    if (chaveMateria(regra.materia) !== chave) continue;
    if (!contemFrases(texto, regra.chaves)) continue;
    if (regra.excluir && contemFrases(texto, regra.excluir)) continue;
    return pct1(regra.questoes, regra.totalMateria);
  }
  return undefined;
}

/* ------------------------------------------------------------------ */
/* Relevância contada por matéria + tópicos                            */
/* ------------------------------------------------------------------ */

/**
 * Calcula a relevância contada para as matérias do edital ativo.
 * Matéria: peso % contado no escopo (banca + cargo). Tópico: peso %
 * dentro da matéria, quando há contagem verificada. Tópico sem
 * contagem vai para `semContagem` — continua na lista, sem valor.
 * Fora do escopo Escrevente, os tópicos ficam sem contagem (as
 * tabelas acima são dos 5 PDFs de Escrevente); o peso por matéria
 * continua valendo, quando há escopo contado.
 */
export function calcularRelevanciaContada(
  banca: string | undefined,
  cargo: string | undefined,
  materias: { nome: string; topicos: string[] }[],
): RelevanciaMateriaContada[] {
  const escopo = escopoPara(banca, cargo);
  const escrevente = ehEscopoEscrevente(banca, cargo);
  const provasEscopo = escopo?.provas ?? [];

  return materias.map((m) => {
    const aliases = escrevente ? (ALIASES_ESCOPO_ESCREVENTE[m.nome] ?? null) : null;
    let peso: { questoes: number; total: number; provas: number } | null = null;
    if (aliases) {
      peso = pesoCombinado(provasEscopo, aliases);
    } else if (escopo) {
      const chave = chaveMateria(m.nome);
      const rotulos = PROVAS_CONTADAS.flatMap((p) => p.disciplinas.map((d) => d.materia)).filter(
        (nome, i, arr) => chaveMateria(nome) === chave && arr.indexOf(nome) === i,
      );
      // Peso da matéria no escopo: soma das questões dos rótulos que
      // casam por chave, nas provas do escopo.
      const combinados = pesoCombinado(
        provasEscopo,
        rotulos.length ? rotulos : [m.nome],
      );
      peso = combinados;
    }

    const relevanciaTopicos: Record<string, number> = {};
    const semContagem: string[] = [];
    if (escrevente) {
      for (const t of m.topicos) {
        const v = relevanciaTopicoContada(m.nome, t);
        if (v == null) semContagem.push(t);
        else relevanciaTopicos[t] = v;
      }
    } else {
      semContagem.push(...m.topicos);
    }

    return {
      materia: m.nome,
      relevancia: peso ? pct1(peso.questoes, peso.total) : undefined,
      questoes: peso?.questoes,
      provas: peso?.provas,
      relevanciaTopicos,
      semContagem,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Macros diretos — o que estudar primeiro                             */
/* ------------------------------------------------------------------ */

export type MacroEstudo = {
  id: string;
  /** Título curto e direto. */
  titulo: string;
  /** Matéria principal, para o link "Ir para questões". */
  materia: string;
  /** Todas as matérias que o macro atravessa. */
  materias: string[];
  /** O que estudar, em uma linha. */
  descricao: string;
  /** Itens contados do macro, com o peso de cada um. */
  itens: string[];
  /** Questões contadas do macro, quando o total é verificado. */
  questoes?: number | undefined;
  /** Em quantas provas o macro foi identificado. */
  provas: number;
  /** Taxa por prova, quando verificada (ex.: "13 a 14 por prova"). */
  questoesPorProva?: string | undefined;
  /** Menor taxa por prova verificada (para o teste do Bloco servidor). */
  questoesPorProvaMin?: number | undefined;
  /** Maior taxa por prova verificada. */
  questoesPorProvaMax?: number | undefined;
  /** Texto curto do peso, como aparece na tela. */
  pesoTexto: string;
  /** Aviso quando o número é um piso verificado, não o total. */
  observacao?: string | undefined;
};

/**
 * Macros de Escrevente (VUNESP), ordenados por questões por prova.
 * Só entra o que tem contagem verificada nas fontes citadas em cada
 * item — nada de estimativa. Onde a contagem é um piso (questões
 * citadas no `exemplo`, sem o total fechado), o `observacao` diz isso.
 */
export const MACROS_ESCREVENTE: MacroEstudo[] = [
  {
    id: "bloco-servidor",
    titulo: "Bloco servidor — Lei 10.261 + Improbidade + Normas da Corregedoria",
    materia: "Direito Administrativo",
    materias: ["Direito Administrativo", "Legislação Interna"],
    descricao: "O maior conjunto da prova: Estatuto, Improbidade e Normas da Corregedoria juntos.",
    itens: [
      "Lei 10.261/68 (Estatuto) — 5 por prova no formato antigo; 3 em 2025",
      "Lei 8.429/92 (Improbidade) — 2 a 3 por prova",
      "Normas da Corregedoria — 5 por prova no formato antigo; 1 em 2025",
    ],
    provas: 6,
    questoesPorProva: "13 a 14 por prova no formato antigo; 7 em 2025",
    questoesPorProvaMin: 7,
    questoesPorProvaMax: 14,
    pesoTexto: "13 a 14 por prova no formato antigo; 12 no Oficial 2024; 7 em 2025 (11 com toda a Legislação Interna)",
  },
  {
    id: "deducao-sequencias-negacao",
    titulo: "Raciocínio Lógico — dedução, sequências e negação/equivalência",
    materia: "Raciocínio Lógico",
    materias: ["Raciocínio Lógico"],
    descricao: "Dedução, sequências e negação/equivalência somam quase todas as questões de RL.",
    itens: [
      "Dedução e estruturas lógicas — 33 questões",
      "Sequências — 18 questões",
      "Negação e equivalência — 15 questões",
    ],
    questoes: 66,
    provas: 10,
    pesoTexto: "66 das 80 questões de RL em 10 provas",
  },
  {
    id: "trio-escritorio",
    titulo: "Informática — Windows, Excel e Word",
    materia: "Noções de Informática",
    materias: ["Noções de Informática"],
    descricao: "O trio do escritório: Windows, Excel e Word são mais da metade da Informática.",
    itens: [
      "Windows e Explorador — 19 questões",
      "Excel — 18 questões",
      "Word — 15 questões",
    ],
    questoes: 52,
    provas: 9,
    pesoTexto: "52 questões em 9 provas",
  },
  {
    id: "sintaxe-reescrita",
    titulo: "Português — Sintaxe e reescrita",
    materia: "Língua Portuguesa",
    materias: ["Língua Portuguesa"],
    descricao: "Concordância, regência e colocação cobradas juntas, quase sempre dentro de reescrita.",
    itens: ["Sintaxe (concordância, regência e colocação) — 48 questões"],
    questoes: 48,
    provas: 9,
    pesoTexto: "48 questões em 9 provas",
  },
  {
    id: "interpretacao",
    titulo: "Português — Interpretação de Textos",
    materia: "Língua Portuguesa",
    materias: ["Língua Portuguesa"],
    descricao: "O assunto que mais cai na prova: texto longo + alternativa que resume o que o texto diz.",
    itens: ["Interpretação de Textos — 96 questões"],
    questoes: 96,
    provas: 14,
    pesoTexto: "96 questões em 14 provas — 31,4% do Português",
  },
  {
    id: "normas-corregedoria",
    titulo: "Legislação Interna — Normas da Corregedoria, 100% literais",
    materia: "Legislação Interna",
    materias: ["Legislação Interna"],
    descricao: "Sistema informatizado, consulta e carga, correição 1 vez por ano — decore o texto da norma. Na 2025, caíram também os 4 itens novos (Res. 963, Res. 850, LC 1.111 e Regimento Interno), 1 questão cada.",
    itens: [
      "Normas da Corregedoria — 5 por prova no formato antigo; 1 em 2025",
      "Res. 963/2025, Res. 850/2021, LC 1.111/2010 e Regimento Interno — 1 cada em 2025",
    ],
    provas: 6,
    questoesPorProva: "5 por prova no formato antigo; 1 em 2025",
    questoesPorProvaMin: 1,
    questoesPorProvaMax: 5,
    pesoTexto: "5 por prova no formato antigo; 1 em 2025",
  },
  {
    id: "contas-matematica",
    titulo: "Matemática — porcentagem, sistema de equações e média",
    materia: "Matemática",
    materias: ["Matemática"],
    descricao: "As três contas que mais caem: porcentagem/juros, sistema de equações e média.",
    itens: [
      "Porcentagem e juros simples — 11 questões",
      "Sistema de equações do 1º grau — 6 questões",
      "Média aritmética — 9 questões",
    ],
    questoes: 26,
    provas: 9,
    pesoTexto: "26 questões em 9 provas",
  },
  {
    id: "noticiario",
    titulo: "Atualidades — política nacional e internacional",
    materia: "Atualidades",
    materias: ["Atualidades"],
    descricao: "A resposta está no próprio texto da questão — a errada troca um detalhe (lugar, data, número, órgão).",
    itens: [
      "Internacional — 13 questões",
      "Política nacional e Judiciário — 9 questões",
    ],
    questoes: 22,
    provas: 9,
    pesoTexto: "22 das 28 questões de Atualidades em 9 provas",
  },
  {
    id: "improbidade",
    titulo: "Direito Administrativo — Improbidade (Lei 8.429/92)",
    materia: "Direito Administrativo",
    materias: ["Direito Administrativo"],
    descricao: "Só há improbidade com dolo, nunca com culpa; prescrição em 8 anos (art. 23).",
    itens: [
      "Arts. 9º e 11 (atos de improbidade)",
      "Representação, indisponibilidade e acordo de não persecução",
      "Art. 23 (prescrição — 8 anos)",
      "Art. 13 — declaração de bens na posse (Oficial Q62)",
    ],
    provas: 6,
    questoesPorProva: "2 a 3 por prova",
    questoesPorProvaMin: 2,
    questoesPorProvaMax: 3,
    pesoTexto: "2 a 3 questões por prova",
  },
  {
    id: "servidores-37-41",
    titulo: "Direito Constitucional — Servidores (arts. 37 a 41)",
    materia: "Direito Constitucional",
    materias: ["Direito Constitucional"],
    descricao: "Improbidade (§4º do art. 37), responsabilidade civil (§6º), aposentadoria (art. 40) e estabilidade (art. 41).",
    itens: ["Administração Pública e servidores (arts. 37 a 41) — 12 questões"],
    questoes: 12,
    provas: 6,
    pesoTexto: "12 questões em 6 provas — 30% do Constitucional",
  },
  {
    id: "fe-publica-funcionario",
    titulo: "Direito Penal — fé pública (arts. 293–305) e funcionário (arts. 312–317)",
    materia: "Direito Penal",
    materias: ["Direito Penal"],
    descricao: "Falsidade ideológica (art. 299), peculato e corrupção passiva (crime formal).",
    itens: [
      "Crimes contra a fé pública — Falsidade documental e de moeda (arts. 293 a 305)",
      "Crimes contra a Administração Pública — Funcionário contra a Administração (arts. 312 a 317)",
    ],
    questoes: 10,
    provas: 6,
    pesoTexto: "10 questões citadas em 6 provas",
    observacao: "Piso verificado — são as questões citadas no exemplo; o Penal tem 6 questões por prova no formato antigo e 4 em 2025.",
  },
  {
    id: "acoes-constitucionais",
    titulo: "Direito Constitucional — Ações constitucionais (art. 5º: LXX, LXXIII, XLVII)",
    materia: "Direito Constitucional",
    materias: ["Direito Constitucional"],
    descricao: "Ação popular (LXXIII), mandado de segurança coletivo (LXX, 1 ano) e penas vedadas (XLVII) — a pegadinha troca uma palavra ou um prazo.",
    itens: [
      "LXXIII ação popular — 3 questões",
      "LXX mandado de segurança coletivo — 2 questões",
      "XLVII penas vedadas — 3 questões",
    ],
    questoes: 8,
    provas: 6,
    pesoTexto: "8 questões citadas em 6 provas",
    observacao: "Piso verificado — o art. 5º tem 18 questões em 6 provas; 8 são das ações LXX, LXXIII e XLVII citadas.",
  },
  {
    id: "impedimento-suspeicao",
    titulo: "Processo Penal — impedimento e suspeição (CPP arts. 251–258)",
    materia: "Direito Processual Penal",
    materias: ["Direito Processual Penal"],
    descricao: "Juiz impedido ou suspeito não pode julgar — 1 questão em cada prova de Escrevente.",
    itens: ["Sujeitos do processo — Impedimento e suspeição do juiz (arts. 251 a 258) — 6 questões"],
    questoes: 6,
    provas: 6,
    pesoTexto: "1 por prova de Escrevente — 6 em 6 provas",
  },
  {
    id: "pcd-prioritario-trabalho",
    titulo: "Estatuto PcD — atendimento prioritário e trabalho",
    materia: "Estatuto da Pessoa com Deficiência",
    materias: ["Estatuto da Pessoa com Deficiência"],
    descricao: "O atendimento prioritário se estende ao acompanhante; trabalho com apoio, respeitando o perfil vocacional.",
    itens: [
      "Estatuto da Pessoa com Deficiência — Atendimento prioritário (arts. 1º a 13)",
      "Estatuto da Pessoa com Deficiência — Direito ao trabalho (arts. 34 a 38)",
    ],
    questoes: 8,
    provas: 5,
    pesoTexto: "8 questões citadas em 5 provas",
    observacao: "Piso verificado — o PcD tem 2 questões por prova em 2021, 2023, 2024-09-08 e 2024-11-24, e 1 em 2025, e 2 no Oficial 2024.",
  },
  {
    id: "crase-mascarada",
    titulo: "Português — Crase mascarada pela regência",
    materia: "Língua Portuguesa",
    materias: ["Língua Portuguesa"],
    descricao: "A crase quase nunca vem com o nome 'crase' no comando — ela se mascara de regência. Tratar como alta prioridade.",
    itens: ["Crase — 17 questões (direta 7, regência mascarada 3, outro assunto 1, lacunas 6)"],
    questoes: 17,
    provas: 15,
    pesoTexto: "17 questões em 15 provas — alta prioridade (★★★)",
  },
  {
    id: "tutela-provisoria",
    titulo: "Processo Civil — tutela provisória (CPC arts. 294–311)",
    materia: "Direito Processual Civil",
    materias: ["Direito Processual Civil"],
    descricao: "Tutela de urgência e de evidência: a caução tem de ser real ou fidejussória idônea.",
    itens: ["Arts. 294 a 311 — 5 questões citadas"],
    questoes: 5,
    provas: 5,
    pesoTexto: "5 questões citadas em 5 provas",
    observacao: "Piso verificado — citadas em 2018 Q40, 2021 Q40, 2023-05-28 Q40 e 2024-09-08 Q40 (tutela antecipada antecedente, PDF oficial). Reaplicação 2024-11-24 Q40 (art. 311, tutela da evidência). Zero em 2025 e no Oficial 2024: a tutela provisória não caiu na primeira prova do formato novo.",
  },
];

/**
 * Macro de uma matéria contada, no formato curto da VUNESP
 * (20/12/2026): título com os assuntos líderes, descrição curta sem
 * repetir o título nem o total, e peso contado em uma linha. Antes a
 * FCC repetia o total na descrição, no peso e nos itens.
 */
function macroDaMateriaContada(
  prefixo: string,
  m: { materia: string; total: string; assuntos: { assunto: string; questoes: number; provas?: number }[]; nota?: string },
): MacroEstudo | null {
  const lideres = m.assuntos.slice(0, 2);
  if (lideres.length === 0) return null;
  const questoes = lideres.reduce((soma, a) => soma + a.questoes, 0);
  const provas = Math.max(...lideres.map((a) => a.provas ?? 0), 0);
  const totalMateria = Number(m.total.match(/\d+/)?.[0] ?? NaN);
  const pct =
    Number.isFinite(totalMateria) && totalMateria > questoes
      ? Math.round((questoes / totalMateria) * 100)
      : null;
  // Nota longa não vira descrição: descrição é curta como na
  // VUNESP, e a nota vai inteira na observação, sem corte.
  const descricao =
    (m.nota && m.nota.length <= 90 ? m.nota : undefined) ??
    (lideres.length === 1
      ? "É o assunto líder da matéria nas provas contadas — comece por ele."
      : pct != null && pct >= 60
        ? "Os dois líderes são mais de metade da matéria — comece por eles."
        : pct != null && pct >= 40
          ? "Os dois líderes são quase metade da matéria — comece por eles."
          : "Os dois assuntos que mais caem nesta matéria — comece por eles.");
  return {
    id: `${prefixo}-${m.materia.toLowerCase().replace(/[^a-z0-9]+/gi, "-")}`,
    titulo: `${m.materia} — ${lideres.map((a) => a.assunto).join(" + ")}`,
    materia: m.materia,
    materias: [m.materia],
    descricao,
    itens: lideres.map(
      (a) => `${a.assunto} — ${a.questoes} questões${a.provas ? ` em ${a.provas} provas` : ""}`,
    ),
    questoes,
    provas,
    ...(m.nota && m.nota.length > 90 ? { observacao: m.nota } : {}),
    pesoTexto:
      pct != null
        ? `${questoes} das ${totalMateria} questões contadas da matéria — ${pct}%`
        : `${questoes} questões contadas${provas ? ` em ${provas} prova${provas > 1 ? "s" : ""}` : ""}`,
  } satisfies MacroEstudo;
}

function macrosDasMateriasContadas(
  prefixo: string,
  materias: { materia: string; total: string; assuntos: { assunto: string; questoes: number; provas?: number }[]; nota?: string }[],
): MacroEstudo[] {
  return materias
    .map((m) => macroDaMateriaContada(prefixo, m))
    .filter((m): m is MacroEstudo => m != null)
    .sort((a, b) => (b.questoes ?? 0) - (a.questoes ?? 0));
}

/**
 * Macros FCC/TRT por cargo (08, 01 e 09), montados dos assuntos mais
 * cobrados já contados na análise TRT/FCC: um macro por matéria do
 * cargo (comuns juntas, específicos separados), com os dois assuntos
 * líderes e a soma contada deles. Ordenados do maior para o menor —
 * "Foque primeiro" no Detalhamento do edital, como na VUNESP.
 */
export function macrosFccDoCargo(cargo: "08" | "01" | "09"): MacroEstudo[] {
  const especificos =
    cargo === "01"
      ? ANALISE_TRT_ESPECIFICOS_01
      : cargo === "09"
        ? ANALISE_TRT_ESPECIFICOS_09
        : ANALISE_TRT_ESPECIFICOS_08;
  const materias: MateriaAnaliseTrt[] = [...ANALISE_TRT_COMUNS, ...especificos];
  return macrosDasMateriasContadas(`fcc-${cargo}`, materias);
}

/**
 * Macros Cebraspe por cargo (Agente PC PE / Policial Penal PE), da
 * análise contada Cebraspe: comuns juntas, específicos separados.
 * Assunto que só caiu no outro cargo sai dos líderes deste cargo —
 * conformidade com o edital (ex.: inquérito policial é do Agente;
 * no Penal, legislação penal especial é matéria separada).
 */
export function macrosCebraspeDoCargo(cargo: "agente" | "penal"): MacroEstudo[] {
  const foraDoCargo =
    cargo === "penal"
      ? ["(só Agente)", "Legislação penal especial", "Estatuto do Policial Civil"]
      : ["(só Penal)", "Código Penitenciário"];
  // A nota da matéria comum fala dos dois cargos; no macro deste
  // cargo ela confundiria — a descrição curta padrão assume.
  const comuns: MateriaAnaliseCebraspe[] = ANALISE_CEBRASPE_COMUNS.map(
    ({ nota: _nota, ...m }) => ({
      ...m,
      assuntos: m.assuntos.filter((a) => !foraDoCargo.some((f) => a.assunto.includes(f))),
    }),
  );
  const especificos =
    cargo === "agente" ? ANALISE_CEBRASPE_ESPECIFICOS_AGENTE : ANALISE_CEBRASPE_ESPECIFICOS_PENAL;
  return macrosDasMateriasContadas(`cebraspe-${cargo}`, [...comuns, ...especificos]);
}

/**
 * Macros do concurso ativo: VUNESP + Escrevente, FCC/TRT cargos do
 * acervo (08, 01 e 09) e Cebraspe Agente/Policial Penal, sempre de
 * contagem verificada. Outro concurso volta lista vazia — sem
 * inventar macro.
 */
export function macrosDoConcurso(
  banca: string | undefined,
  cargo: string | undefined,
): MacroEstudo[] {
  if (ehEscopoEscrevente(banca, cargo)) return MACROS_ESCREVENTE;
  if (
    bancaSemPrefixo(banca ?? "").includes("fcc") &&
    normalizar(cargo ?? "").includes("assistente de procuradoria")
  )
    return macrosDasMateriasContadas("fcc-pge-ba-assistente", ANALISE_PGE_BA_ASSISTENTE);
  const cargoFcc = cargoFccDoAcervo({
    banca: banca ?? null,
    cargo: { nome: cargo ?? "" },
  });
  if (cargoFcc) return macrosFccDoCargo(cargoFcc);
  if (bancaSemPrefixo(banca ?? "").includes("cebraspe")) {
    const nome = normalizar(cargo ?? "");
    if (nome.includes("policial penal")) return macrosCebraspeDoCargo("penal");
    if (nome.includes("agente") && nome.includes("policia")) return macrosCebraspeDoCargo("agente");
  }
  return [];
}

/* ------------------------------------------------------------------ */
/* Sanidade interna (usada pelos testes)                               */
/* ------------------------------------------------------------------ */

/** Quantas provas contadas existem no repo. */
export function totalProvasContadas(): number {
  return PROVAS_CONTADAS.length;
}

/** Itens de leitura resumida usados como fonte dos pesos por tópico. */
export function fontesLeituraResumida(): number {
  return LEITURA_RESUMIDA.length;
}

/** Assuntos contados usados como fonte dos pesos de Português. */
export function fontesAssuntosContados(): number {
  return ASSUNTOS_CONTADOS.length;
}
