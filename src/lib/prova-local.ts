/**
 * Montagem da prova interativa SEM IA: usa as questões extraídas dos PDFs das
 * provas e as questões cadastradas manualmente no acervo.
 */
import type { Questao } from "./ai.functions";
import type { Acervo, QuestaoCadastrada } from "./acervo";
import { MATERIAS_ESPECIFICO } from "./acervo";
import { questoesTreinaveis, type QuestaoCadernoMuse } from "./caderno-muse";
import {
  questoesTreinaveis2,
  type QuestaoCadernoMuse2,
} from "./caderno-muse-2";
import { questoesTreinaveis3 } from "./caderno-muse-3";
import { questoesTreinaveis4 } from "./caderno-muse-4";
import { questoesTreinaveis5 } from "./caderno-muse-5";
import { EDITAIS_MATERIAS } from "./incidencia-provas";
import {
  artigosCobradosDaMateria,
  numerosDoArtigo,
  top7DaMateria,
} from "./leis-resumidas";
import {
  DECK_FASE1,
  DECK_FASE2,
  versaoParaQuestao,
  type DeckPares,
  type ParEstrategico,
} from "./pares-estrategicos";
import {
  grupoDaMateria,
  questaoPermitida,
  todasAsMaterias,
  topicosDaMateria,
  type EditalEstado,
  type GrupoEdital,
  type MateriaEdital,
} from "./edital";
import {
  classificarQuestao,
  NAO_CLASSIFICADA,
  questoesDaMateria,
  temGabarito,
  tituloDaQuestao,
} from "./questoes-pdf";
import { assuntoCanonico, corrigirAssuntoMisturado } from "./assunto-canonico";

function chave(t: string) {
  return t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Matéria e assunto declarados no cadastro da questão ("Matéria — Assunto").
 * A escolha do usuário manda: só cai na classificação por palavras-chave
 * quando o campo não corresponde a nenhuma matéria do edital.
 */
function declarados(edital: EditalEstado, q: QuestaoCadastrada) {
  const bruto = (q.assunto ?? "").trim();
  if (!bruto) return null;
  const [primeiro, ...resto] = bruto.split(/\s*[—–-]\s*/);
  const nomeMateria = (primeiro ?? "").trim();
  const topico = resto.join(" - ").trim();
  if (!nomeMateria) return null;
  const materia = todasAsMaterias(edital).find((m) => chave(m) === chave(nomeMateria));
  if (!materia) return null;
  if (!topico) return { materia };
  const topicos = topicosDaMateria(edital, materia);
  const achadoTopico = topicos.find((t) => chave(t) === chave(topico));
  return { materia, assunto: achadoTopico ?? topico };
}

/** Converte uma questão cadastrada à mão no acervo para o formato padrão. */
export function daCadastrada(edital: EditalEstado, q: QuestaoCadastrada): Questao {
  const escolhido = declarados(edital, q);
  const achado =
    escolhido ??
    classificarQuestao(edital, `${q.assunto} ${q.enunciado} ${q.alternativas.join(" ")}`);
  const materia = achado?.materia ?? NAO_CLASSIFICADA;
  const assunto = achado?.assunto;
  return {
    id: `acervo:${q.id}`,
    banca: q.banca,
    grupo:
      materia === NAO_CLASSIFICADA ? "Conhecimento Geral" : grupoDaMateria(edital, materia),
    materia,
    ...(assunto ? { assunto } : {}),
    titulo: tituloDaQuestao({
      materia,
      ...(assunto ? { assunto } : {}),
      banca: q.banca,
    }),
    origem: "Cadastrada no acervo",
    enunciado: q.enunciado,
    alternativas: q.alternativas.map((texto, i) => {
      const letra = q.formato === "certo-errado" ? texto : String.fromCharCode(65 + i);
      return {
        letra,
        texto,
        correta: q.correta.trim().toLowerCase() === letra.trim().toLowerCase(),
        explicacao: "",
      };
    }),
    explicacao: q.explicacao?.trim() ?? "",
  };
}

/** Prefixo das questões do Caderno Muse no banco (não colide com `pdf:`, `quest:` e `acervo:`). */
export const PREFIXO_CADERNO = "caderno:";

/** Uma questão do banco é do Caderno Muse (verificada, só leitura no Treinar). */
export function ehDoCaderno(q: Questao) {
  return q.id.startsWith(PREFIXO_CADERNO);
}

const LETRAS = "ABCDEFGH";

/**
 * Converte uma questão treinável do Caderno Muse para o formato padrão.
 * A banca é VUNESP (todas as 111 são de provas oficiais VUNESP); o `insight`
 * vira a explicação; quando não há assunto, o artigo cobrado ocupa o lugar.
 */
export function daCadernoMuse(edital: EditalEstado, q: QuestaoCadernoMuse): Questao {
  const assunto = q.assunto ?? q.artigo ?? undefined;
  return {
    id: `${PREFIXO_CADERNO}${q.id}`,
    banca: "VUNESP",
    grupo: grupoDaMateria(edital, q.materia),
    materia: q.materia,
    ...(assunto ? { assunto } : {}),
    titulo: tituloDaQuestao({
      materia: q.materia,
      ...(assunto ? { assunto } : {}),
      banca: "VUNESP",
      ...(q.ano ? { ano: q.ano } : {}),
    }),
    ...(q.ano ? { ano: q.ano } : {}),
    origem: "Caderno Muse",
    ...(q.prova ? { prova: q.prova } : {}),
    ...(typeof q.numero === "number" ? { numero: q.numero } : {}),
    ...(q.artigo ? { artigo: q.artigo } : {}),
    enunciado: q.enunciado,
    alternativas: q.alternativas.map((a, i) => ({
      letra: LETRAS[i] ?? "?",
      texto: a.texto,
      correta: a.correta,
      explicacao: a.porQue ?? "",
    })),
    explicacao: q.insight,
  };
}

/** Questões treináveis do Caderno Muse, já no formato padrão (103). */
export function questoesDoCaderno(edital: EditalEstado): Questao[] {
  return questoesTreinaveis()
    .map((q) => daCadernoMuse(edital, q))
    .filter((q) => q.enunciado.trim().length > 10);
}

/** Prefixo das questões do Caderno Muse 2 no banco (não colide com `caderno:`, `pdf:`, `quest:` e `acervo:`). */
export const PREFIXO_CADERNO_2 = "caderno2:";

/** Uma questão do banco é do Caderno Muse 2 (verificada, só leitura no Treinar). */
export function ehDoCaderno2(q: Questao) {
  return q.id.startsWith(PREFIXO_CADERNO_2);
}

/**
 * Converte uma questão treinável do Caderno Muse 2 para o formato padrão.
 * A banca é a da questão (nem todas são VUNESP); o `insight` vira a
 * explicação; quando não há assunto, o artigo cobrado ocupa o lugar. O
 * `cargo` e o `artigo` atravessam para a nuvem (colunas `cargo`/`artigo`).
 */
export function daCadernoMuse2(edital: EditalEstado, q: QuestaoCadernoMuse2): Questao {
  const assunto = q.assunto ?? q.artigo ?? undefined;
  return {
    id: `${PREFIXO_CADERNO_2}${q.id}`,
    banca: q.banca,
    grupo: grupoDaMateria(edital, q.materia),
    materia: q.materia,
    ...(assunto ? { assunto } : {}),
    titulo: tituloDaQuestao({
      materia: q.materia,
      ...(assunto ? { assunto } : {}),
      banca: q.banca,
      ...(q.ano ? { ano: q.ano } : {}),
    }),
    ...(q.ano ? { ano: q.ano } : {}),
    origem: "Caderno Muse 2",
    ...(q.prova ? { prova: q.prova } : {}),
    ...(typeof q.numero === "number" ? { numero: q.numero } : {}),
    ...(q.artigo ? { artigo: q.artigo } : {}),
    cargo: q.cargo,
    enunciado: q.enunciado,
    alternativas: q.alternativas.map((a, i) => ({
      letra: LETRAS[i] ?? "?",
      texto: a.texto,
      correta: a.correta,
      explicacao: a.porQue ?? "",
    })),
    explicacao: q.insight,
  };
}

/** Questões treináveis do Caderno Muse 2, já no formato padrão (53). */
export function questoesDoCaderno2(edital: EditalEstado): Questao[] {
  return questoesTreinaveis2()
    .map((q) => daCadernoMuse2(edital, q))
    .filter((q) => q.enunciado.trim().length > 10);
}

/** Prefixo das questões do Caderno Muse 3 no banco (não colide com `caderno:`, `caderno2:`, `pdf:`, `quest:` e `acervo:`). */
export const PREFIXO_CADERNO_3 = "caderno3:";

/** Uma questão do banco é do Caderno Muse 3 (verificada, só leitura no Treinar). */
export function ehDoCaderno3(q: Questao) {
  return q.id.startsWith(PREFIXO_CADERNO_3);
}

/**
 * Converte uma questão treinável do Caderno Muse 3 para o formato padrão.
 * A banca é VUNESP (todas as 47 são de provas oficiais VUNESP 2025); o
 * `insight` vira a explicação; quando não há assunto, o artigo cobrado
 * ocupa o lugar. Sem cargo, como o Muse 1 — vale para Escrevente e
 * Oficial (o grupo da matéria depende do edital do cargo).
 */
export function daCadernoMuse3(edital: EditalEstado, q: QuestaoCadernoMuse): Questao {
  const assunto = q.assunto ?? q.artigo ?? undefined;
  return {
    id: `${PREFIXO_CADERNO_3}${q.id}`,
    banca: "VUNESP",
    grupo: grupoDaMateria(edital, q.materia),
    materia: q.materia,
    ...(assunto ? { assunto } : {}),
    titulo: tituloDaQuestao({
      materia: q.materia,
      ...(assunto ? { assunto } : {}),
      banca: "VUNESP",
      ...(q.ano ? { ano: q.ano } : {}),
    }),
    ...(q.ano ? { ano: q.ano } : {}),
    origem: "Caderno Muse 3",
    ...(q.prova ? { prova: q.prova } : {}),
    ...(typeof q.numero === "number" ? { numero: q.numero } : {}),
    ...(q.artigo ? { artigo: q.artigo } : {}),
    enunciado: q.enunciado,
    alternativas: q.alternativas.map((a, i) => ({
      letra: LETRAS[i] ?? "?",
      texto: a.texto,
      correta: a.correta,
      explicacao: a.porQue ?? "",
    })),
    explicacao: q.insight,
  };
}

/** Questões treináveis do Caderno Muse 3, já no formato padrão (45). */
export function questoesDoCaderno3(edital: EditalEstado): Questao[] {
  return questoesTreinaveis3()
    .map((q) => daCadernoMuse3(edital, q))
    .filter((q) => q.enunciado.trim().length > 10);
}

/** Prefixo das questões do Caderno Muse 4 no banco (não colide com os anteriores). */
export const PREFIXO_CADERNO_4 = "caderno4:";

/** Uma questão do banco é do Caderno Muse 4 (verificada, só leitura no Treinar). */
export function ehDoCaderno4(q: Questao) {
  return q.id.startsWith(PREFIXO_CADERNO_4);
}

/**
 * Converte uma questão treinável do Caderno Muse 4 para o formato padrão.
 * Mesmo molde do Muse 3: banca VUNESP, sem cargo, insight vira explicação.
 */
export function daCadernoMuse4(edital: EditalEstado, q: QuestaoCadernoMuse): Questao {
  const assunto = q.assunto ?? q.artigo ?? undefined;
  return {
    id: `${PREFIXO_CADERNO_4}${q.id}`,
    banca: "VUNESP",
    grupo: grupoDaMateria(edital, q.materia),
    materia: q.materia,
    ...(assunto ? { assunto } : {}),
    titulo: tituloDaQuestao({
      materia: q.materia,
      ...(assunto ? { assunto } : {}),
      banca: "VUNESP",
      ...(q.ano ? { ano: q.ano } : {}),
    }),
    ...(q.ano ? { ano: q.ano } : {}),
    origem: "Caderno Muse 4",
    ...(q.prova ? { prova: q.prova } : {}),
    ...(typeof q.numero === "number" ? { numero: q.numero } : {}),
    ...(q.artigo ? { artigo: q.artigo } : {}),
    enunciado: q.enunciado,
    alternativas: q.alternativas.map((a, i) => ({
      letra: LETRAS[i] ?? "?",
      texto: a.texto,
      correta: a.correta,
      explicacao: a.porQue ?? "",
    })),
    explicacao: q.insight,
  };
}

/** Questões treináveis do Caderno Muse 4, já no formato padrão (17). */
export function questoesDoCaderno4(edital: EditalEstado): Questao[] {
  return questoesTreinaveis4()
    .map((q) => daCadernoMuse4(edital, q))
    .filter((q) => q.enunciado.trim().length > 10);
}

/** Prefixo das questões do Caderno Muse 5 no banco (não colide com os anteriores). */
export const PREFIXO_CADERNO_5 = "caderno5:";

/** Uma questão do banco é do Caderno Muse 5 (verificada, só leitura no Treinar). */
export function ehDoCaderno5(q: Questao) {
  return q.id.startsWith(PREFIXO_CADERNO_5);
}

/**
 * Converte uma questão treinável do Caderno Muse 5 para o formato padrão.
 * Mesmo molde do Muse 4: banca VUNESP, sem cargo, insight vira explicação.
 */
export function daCadernoMuse5(edital: EditalEstado, q: QuestaoCadernoMuse): Questao {
  const assunto = q.assunto ?? q.artigo ?? undefined;
  return {
    id: `${PREFIXO_CADERNO_5}${q.id}`,
    banca: "VUNESP",
    grupo: grupoDaMateria(edital, q.materia),
    materia: q.materia,
    ...(assunto ? { assunto } : {}),
    titulo: tituloDaQuestao({
      materia: q.materia,
      ...(assunto ? { assunto } : {}),
      banca: "VUNESP",
      ...(q.ano ? { ano: q.ano } : {}),
    }),
    ...(q.ano ? { ano: q.ano } : {}),
    origem: "Caderno Muse 5",
    ...(q.prova ? { prova: q.prova } : {}),
    ...(typeof q.numero === "number" ? { numero: q.numero } : {}),
    ...(q.artigo ? { artigo: q.artigo } : {}),
    enunciado: q.enunciado,
    alternativas: q.alternativas.map((a, i) => ({
      letra: LETRAS[i] ?? "?",
      texto: a.texto,
      correta: a.correta,
      explicacao: a.porQue ?? "",
    })),
    explicacao: q.insight,
  };
}

/** Questões treináveis do Caderno Muse 5, já no formato padrão (20). */
export function questoesDoCaderno5(edital: EditalEstado): Questao[] {
  return questoesTreinaveis5()
    .map((q) => daCadernoMuse5(edital, q))
    .filter((q) => q.enunciado.trim().length > 10);
}

/**
 * Edital do cargo (Escrevente/Oficial) montado a partir de
 * EDITAIS_MATERIAS — é o edital usado para converter as questões do
 * Caderno Muse 2 na importação para a nuvem, não o edital ativo na hora
 * (o grupo da matéria depende do edital do cargo). O grupo segue a mesma
 * regra de `grupoDaMateria` quando a matéria não está no edital ativo.
 */
export function editalDoCargo(cargo: string): EditalEstado {
  const chave = Object.keys(EDITAIS_MATERIAS).find((k) =>
    k.toLowerCase().includes(cargo.trim().toLowerCase()),
  );
  const nomes = chave ? EDITAIS_MATERIAS[chave]! : [];
  const materias: MateriaEdital[] = nomes.map((nome, i) => ({
    id: `cargo-${i}`,
    nome,
    grupo: (MATERIAS_ESPECIFICO.includes(nome)
      ? "Conhecimento Específico"
      : "Conhecimento Geral") as GrupoEdital,
    topicos: [],
    banca: "VUNESP",
    cargo,
  }));
  return {
    texto: "",
    materias,
    cargos: [cargo],
    bancas: ["VUNESP"],
    bancaAtiva: "VUNESP",
    cargoAtivo: cargo,
  };
}

/**
 * Questões originais dos pares VUNESP (Fase 1 + Fase 2), ligadas ao
 * banco pela matéria única do par e com o artigo da leitura — é o que
 * preenche Penal, Constitucional, Administrativo, Processual Penal/
 * Civil, Legislação Interna e PcD, que só viviam no modo pares e no
 * simulado (print 23/12/2026: cartões zerados). Só a versão ORIGINAL
 * de cada questão: as variantes continuam no modo pares/simulado,
 * para a mesma questão não contar 3 vezes. Questões de treino fora.
 */
export function questoesDosPares(edital: EditalEstado): Questao[] {
  const saida: Questao[] = [];
  for (const deck of [DECK_FASE1, DECK_FASE2] as DeckPares[]) {
    for (const par of deck.pares) {
      const materia = materiaUnicaDoPar(par);
      const grupo = grupoDaMateria(edital, materia);
      const artigoLeitura = [
        ...new Set(par.leitura.map((l) => l.artigo.trim()).filter((a) => a.length > 0)),
      ].join("; ");
      for (const questao of par.questoes) {
        if (questao.treino) continue;
        for (const versao of questao.versoes) {
          if (versao.tipo !== "original") continue;
          const convertida = versaoParaQuestao(deck, par, questao, versao, grupo);
          saida.push({
            ...convertida,
            materia,
            ...(artigoLeitura ? { artigo: artigoLeitura } : {}),
          });
        }
      }
    }
  }
  return saida.filter((q) => q.enunciado.trim().length > 10);
}

/**
 * Sem enunciado repetido: a mesma questão baixada em duas fontes
 * (caderno + par, nuvem + caderno) conta uma vez — fica a versão com
 * gabarito/explicação, e em empate a primeira (acervo/nuvem/caderno
 * entram antes dos pares).
 */
export function semEnunciadoRepetido(questoes: Questao[]): Questao[] {
  const qualidade = (q: Questao) =>
    (temGabarito(q) ? 2 : 0) + (q.explicacao?.trim() ? 1 : 0);
  const porEnunciado = new Map<string, Questao>();
  for (const q of questoes) {
    const k = chave(q.enunciado);
    if (!k) continue;
    const atual = porEnunciado.get(k);
    if (!atual || qualidade(q) > qualidade(atual)) porEnunciado.set(k, q);
  }
  const escolhidas = new Set(porEnunciado.values());
  return questoes.filter((q) => escolhidas.has(q));
}

/**
 * Banco local completo, já filtrado pelo edital/banca/cargo: PDFs e
 * acervo do dono + TODOS os Cadernos Muse (1 a 5 — o 4, de RL, e o 5,
 * de Matemática, estavam fora) + as originais dos pares VUNESP.
 * Ligar todas, principalmente o Top 7 (ordem do dono, 23/12/2026):
 * a prioridade do Top 7 é da montagem (`montarProvaLocal`, 3/4 das
 * vagas), não um corte no banco.
 */
export function bancoLocal(edital: EditalEstado, acervo: Acervo, extras: Questao[] = []) {
  const mapa = new Map<string, Questao>();
  for (const q of [...acervo.extraidas, ...extras]) mapa.set(q.id, q);
  for (const q of acervo.questoes) {
    const convertida = daCadastrada(edital, q);
    mapa.set(convertida.id, convertida);
  }
  for (const q of questoesDoCaderno(edital)) mapa.set(q.id, q);
  for (const q of questoesDoCaderno2(edital)) mapa.set(q.id, q);
  for (const q of questoesDoCaderno3(edital)) mapa.set(q.id, q);
  for (const q of questoesDoCaderno4(edital)) mapa.set(q.id, q);
  for (const q of questoesDoCaderno5(edital)) mapa.set(q.id, q);
  for (const q of questoesDosPares(edital)) {
    if (!mapa.has(q.id)) mapa.set(q.id, q);
  }
  // Assunto misturado não entra (23/12/2026): questão de lavagem de
  // dinheiro sob "artigos 293 a 305" sai com o assunto real do enunciado.
  return semEnunciadoRepetido(
    Array.from(mapa.values())
      .map(corrigirAssuntoMisturado)
      .filter((q) => questaoPermitida(edital, q)),
  );
}

export type ProvaDoBanco = {
  nome: string;
  questoes: Questao[];
  comGabarito: number;
};

/**
 * Provas reais presentes no banco, agrupadas pelo nome da prova —
 * tocar numa prova abre as questões dela, na ordem da prova (número),
 * como nas outras bancas. Questão sem prova de origem não entra.
 */
export function provasDoBanco(banco: Questao[]): ProvaDoBanco[] {
  const mapa = new Map<string, Questao[]>();
  for (const q of banco) {
    const nome = q.prova?.trim();
    if (!nome) continue;
    const lista = mapa.get(nome) ?? [];
    lista.push(q);
    mapa.set(nome, lista);
  }
  return Array.from(mapa, ([nome, questoes]) => {
    const ordenadas = [...questoes].sort(
      (a, b) =>
        (a.numero ?? Number.MAX_SAFE_INTEGER) - (b.numero ?? Number.MAX_SAFE_INTEGER) ||
        a.materia.localeCompare(b.materia, "pt-BR"),
    );
    return { nome, questoes: ordenadas, comGabarito: ordenadas.filter(temGabarito).length };
  }).sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

/** Questões de uma prova do banco, na ordem da prova; vazia se não existe. */
export function questoesDaProva(banco: Questao[], nome: string | null): Questao[] {
  if (!nome) return [];
  return provasDoBanco(banco).find((p) => p.nome === nome)?.questoes ?? [];
}

export type ProvaMontada = {
  questoes: Questao[];
  /** Quantas ainda faltam para atingir o alvo (0 quando completou). */
  faltam: number;
  /** Disponíveis na matéria, incluindo as sem gabarito. */
  disponiveis: number;
  semGabarito: number;
};

/**
 * Seleciona até `alvo` questões da matéria, principalmente do Top 7:
 * 3/4 das vagas (15 de 20) vão para os 7 assuntos/artigos mais cobrados da
 * matéria; o resto vai para os outros assuntos cobrados. Se o Top 7 não
 * tiver o suficiente, completa com os outros; se os outros não tiverem,
 * volta ao Top 7. Dentro de cada grupo, prioriza as que já têm gabarito
 * e explicação (questões resolvidas) e faz rodízio por assunto para não
 * concentrar tudo no mesmo tópico.
 */
export function montarProvaLocal(
  banco: Questao[],
  materia: string,
  alvo: number,
  assunto?: string | null,
): ProvaMontada {
  const naMateria = questoesDaMateria(banco, materia).filter(
    (q) => !assunto || q.assunto === assunto,
  );
  const pontuar = (q: Questao) =>
    (temGabarito(q) ? 2 : 0) + (q.explicacao?.trim() ? 1 : 0);
  const ordenar = (lista: Questao[]) =>
    [...lista].sort((a, b) => pontuar(b) - pontuar(a) || (a.numero ?? 0) - (b.numero ?? 0));

  /**
   * Casamento com o Top 7 da matéria — por NÚMERO de artigo (correção
   * 07/12/2026): a igualdade de rótulo não casava em 10 das 12 matérias
   * (ex.: Top 7 "Administração Pública e servidores (arts. 37 a 41)" vs
   * assunto da questão "Direitos Sociais — Greve e Lock-out"). O número
   * do artigo cobrado na questão (`artigo`, ou o `assunto` quando ele
   * traz o artigo) é comparado com os números do Top 7. Sem número de
   * artigo (Português e os tópicos temáticos), volta o rótulo — exato
   * ou por prefixo ("Interpretação de Textos: tese do autor" está
   * dentro de "Interpretação de Textos").
   */
  const top7Numeros = artigosCobradosDaMateria(materia).top7;
  const top7Rotulos = top7DaMateria(materia).map((t) => chave(t.artigo));
  const casaRotulo = (assunto: string, rotulo: string) =>
    assunto === rotulo ||
    (assunto.length >= 4 && rotulo.startsWith(assunto)) ||
    (rotulo.length >= 4 && assunto.startsWith(rotulo));
  const ehTop7 = (q: Questao) => {
    // Principalmente o Top 7: casa pelo número do artigo cobrado E
    // pelo rótulo do assunto (canônico) — um caminho não anula o
    // outro. Antes, assunto com número fora do Top 7 nem tentava o
    // rótulo, e sinônimo do assunto ("Significação das Palavras")
    // não casava com o nome do Top 7.
    const numeros = numerosDoArtigo(q.artigo ?? q.assunto ?? "");
    if ([...numeros].some((n) => top7Numeros.has(n))) return true;
    if (!q.assunto) return false;
    const assunto = chave(assuntoCanonico(q.materia, q.assunto) ?? q.assunto);
    return top7Rotulos.some((r) => casaRotulo(assunto, r));
  };

  // Rodízio por assunto para não concentrar tudo no mesmo tópico.
  const rodizio = (ordenadas: Questao[], n: number, jaEscolhidas: Set<string>) => {
    const porAssunto = new Map<string, Questao[]>();
    for (const q of ordenadas) {
      if (jaEscolhidas.has(q.id)) continue;
      const nomeAssunto = q.assunto ?? "—";
      const lista = porAssunto.get(nomeAssunto) ?? [];
      lista.push(q);
      porAssunto.set(nomeAssunto, lista);
    }
    const filas = Array.from(porAssunto.values());
    const escolhidas: Questao[] = [];
    let restou = true;
    while (escolhidas.length < n && restou) {
      restou = false;
      for (const fila of filas) {
        const proxima = fila.shift();
        if (!proxima) continue;
        restou = true;
        escolhidas.push(proxima);
        if (escolhidas.length >= n) break;
      }
    }
    return escolhidas;
  };

  const doTop7 = ordenar(naMateria.filter(ehTop7));
  const dosOutros = ordenar(naMateria.filter((q) => !ehTop7(q)));
  const escolhidas: Questao[] = [];
  const ids = new Set<string>();
  const pegar = (lista: Questao[], n: number) => {
    if (n <= 0) return;
    for (const q of rodizio(lista, n, ids)) {
      ids.add(q.id);
      escolhidas.push(q);
    }
  };
  pegar(doTop7, Math.ceil((alvo * 3) / 4));
  pegar(dosOutros, alvo - escolhidas.length);
  pegar(doTop7, alvo - escolhidas.length);

  return {
    questoes: escolhidas,
    faltam: Math.max(0, alvo - escolhidas.length),
    disponiveis: naMateria.length,
    semGabarito: escolhidas.filter((q) => !temGabarito(q)).length,
  };
}

/* ------------------------------------------------------------------ */
/* Simulado — 80 questões montadas do banco (Plano VUNESP)             */
/* ------------------------------------------------------------------ */

/**
 * Identidade do enunciado (stem) de uma questão do banco: duas versões
 * do mesmo enunciado (original + variantes do par) têm o mesmo stem.
 * Versão de par: id "par-f1:<par>:Q1" (original) ou "par-f1:<par>:Q1-a"
 * (variante) — o stem tira o sufixo "-a". Questão do banco: o próprio
 * id (o bancoSimulado já deduplica enunciados repetidos).
 */
export function stemDaQuestao(q: Questao): string {
  if (q.id.startsWith("par-")) return q.id.replace(/-[a-z]$/i, "");
  return q.id;
}

/**
 * Matéria única de um par (Fase 1 traz a matéria combinada, ex.
 * "Direito Constitucional e Direito Administrativo"). Regras na ordem,
 * pelo título do par — a banca aplica o mesmo assunto em outra matéria
 * para confundir, então o título (lei + artigo) é o que decide:
 * CF → Constitucional; Lei 8.429/1992 → Administrativo; Lei 10.261/1968
 * → Legislação Interna (arts. 60 e 75, confirmado pelo dono em
 * 07/12/2026); CP → Penal; CPP e Juizado Especial Criminal → CPP; CPC
 * e Juizados Especiais cíveis → CPC; Normas da Corregedoria e Res. TJSP
 * → Legislação Interna; Lei 13.146/2015 e PcD → PcD. Pares com matéria
 * já única (Fase 2 e Português) passam direto. Sem regra, devolve a
 * matéria como está — ela não casa com nenhuma matéria única e a
 * questão não entra na montagem por matéria.
 */
export function materiaUnicaDoPar(par: ParEstrategico): string {
  const materia = par.materia;
  if (!materia.includes(" e ")) return materia;
  const titulo = par.titulo;
  if (/Lei 10\.261/.test(titulo)) return "Legislação Interna";
  if (/Lei 8\.429/.test(titulo)) return "Direito Administrativo";
  if (/^CF,/.test(titulo)) return "Direito Constitucional";
  if (/CPP,/.test(titulo)) return "Direito Processual Penal";
  if (/CPC,/.test(titulo)) return "Direito Processual Civil";
  if (/CP,/.test(titulo)) return "Direito Penal";
  if (/Juizado Especial Criminal/.test(titulo)) return "Direito Processual Penal";
  if (/Juizados Especiais/.test(titulo)) return "Direito Processual Civil";
  if (/Normas da Corregedoria|Res\. TJSP/.test(titulo)) return "Legislação Interna";
  if (/Lei 13\.146|^PcD:/.test(titulo)) return "Estatuto da Pessoa com Deficiência";
  return materia;
}

/**
 * Tira do banco as questões com o mesmo enunciado de outra (o mesmo
 * enunciado registrado duas vezes, ex. Q2537612/Q2537614 no Muse 2 —
 * conta como 1 enunciado, não 2). Versões de par passam direto: as
 * variantes do mesmo enunciado têm ids diferentes de propósito.
 */
function dedupPorEnunciado(questoes: Questao[]): Questao[] {
  const vistos = new Set<string>();
  return questoes.filter((q) => {
    if (q.id.startsWith("par-")) return true;
    const k = chave(q.enunciado);
    if (vistos.has(k)) return false;
    vistos.add(k);
    return true;
  });
}

/**
 * Banco do simulado: o banco local (PDFs + acervo + Caderno Muse 1, 2 e 3)
 * mais as versões dos pares (Fase 1 + Fase 2, originais + variantes,
 * sem as de treino), com a matéria única do par e o artigo da leitura
 * (para o casamento Top 7 por número). Só entram questões VUNESP com
 * gabarito — não-VUNESP, inéditas do Qconcursos e sem gabarito ficam
 * fora. Não edita os arquivos dos pares (gerados do Markdown).
 */
export function bancoSimulado(
  edital: EditalEstado,
  acervo: Acervo,
  extras: Questao[] = [],
): Questao[] {
  const mapa = new Map<string, Questao>();
  for (const q of bancoLocal(edital, acervo, extras)) mapa.set(q.id, q);
  for (const deck of [DECK_FASE1, DECK_FASE2] as DeckPares[]) {
    for (const par of deck.pares) {
      const materia = materiaUnicaDoPar(par);
      const grupo = grupoDaMateria(edital, materia);
      // Todos os artigos da leitura do par (ex.: Par 26 lê art. 52,
      // 57, 60 e 75 — a leitura começa na posse, mas o cobrado é 60 e
      // 75): o casamento Top 7 aceita qualquer um deles.
      const artigoLeitura = [
        ...new Set(par.leitura.map((l) => l.artigo.trim()).filter((a) => a.length > 0)),
      ].join("; ");
      for (const questao of par.questoes) {
        if (questao.treino) continue;
        for (const versao of questao.versoes) {
          const convertida = versaoParaQuestao(deck, par, questao, versao, grupo);
          mapa.set(convertida.id, {
            ...convertida,
            materia,
            ...(artigoLeitura ? { artigo: artigoLeitura } : {}),
          });
        }
      }
    }
  }
  return dedupPorEnunciado(Array.from(mapa.values())).filter(
    (q) => q.banca.trim().toUpperCase() === "VUNESP" && temGabarito(q),
  );
}

export type DistribuicaoSimulado = Record<string, number>;

export type SimuladoMontado = {
  questoes: Questao[];
  porMateria: Record<string, { escolhidas: number; alvo: number; faltam: number }>;
  /** Enunciados reutilizados de outro simulado (outra versão). */
  stemsRepetidos: string[];
  faltam: number;
};

/**
 * Uma versão por enunciado (a original primeiro, quando disponível):
 * a unidade de montagem do simulado é o enunciado — a versão é
 * escolhida entre as do enunciado, nunca duas no mesmo simulado.
 */
function umaVersaoPorStem(questoes: Questao[]): Questao[] {
  const porStem = new Map<string, Questao[]>();
  for (const q of questoes) {
    const lista = porStem.get(stemDaQuestao(q)) ?? [];
    lista.push(q);
    porStem.set(stemDaQuestao(q), lista);
  }
  const escolhidas: Questao[] = [];
  for (const lista of porStem.values()) {
    const ordenada = [...lista].sort((a, b) =>
      a.id === stemDaQuestao(a) ? -1 : b.id === stemDaQuestao(b) ? 1 : 0,
    );
    escolhidas.push(ordenada[0]!);
  }
  return escolhidas;
}

/**
 * Monta um simulado a partir da distribuição por matéria
 * (ex.: DISTRIBUICAO_SIMULADO_ESCREVENTE), com a mesma regra da prova
 * de 20 (3/4 das vagas para o Top 7, rodízio por assunto, prioridade
 * para questões com gabarito e explicação — via montarProvaLocal).
 *
 * Repetição: `jaUsadas` são os ids de QUESTÃO usados nos simulados
 * anteriores (nunca repetem); `jaUsadosStems` são os enunciados usados
 * antes. 1ª passada: só enunciados inéditos. 2ª passada (fallback
 * autorizado): admite enunciados de simulados anteriores, mas só
 * versões nunca usadas — e nunca duas versões do mesmo enunciado no
 * mesmo simulado. Só entram questões VUNESP com gabarito. `faltam`
 * por matéria diz quantas vagas ficaram sem versão no banco.
 */
export function montarSimulado(
  banco: Questao[],
  distribuicao: DistribuicaoSimulado,
  jaUsadas: Set<string>,
  jaUsadosStems?: Set<string>,
): SimuladoMontado {
  const validas = banco.filter(
    (q) => q.banca.trim().toUpperCase() === "VUNESP" && temGabarito(q),
  );
  const stemsAnteriores = jaUsadosStems ?? new Set<string>();
  const escolhidas: Questao[] = [];
  const stemsRepetidos: string[] = [];
  const porMateria: SimuladoMontado["porMateria"] = {};
  const idsEscolhidos = new Set<string>();
  const stemsEscolhidos = new Set<string>();

  for (const [materia, alvo] of Object.entries(distribuicao)) {
    if (alvo <= 0) {
      porMateria[materia] = { escolhidas: 0, alvo, faltam: 0 };
      continue;
    }
    // 1ª passada: só enunciados inéditos (uma versão por enunciado).
    const frescas = validas.filter(
      (q) => !jaUsadas.has(q.id) && !stemsAnteriores.has(stemDaQuestao(q)),
    );
    const primeira = montarProvaLocal(umaVersaoPorStem(frescas), materia, alvo);
    for (const q of primeira.questoes) {
      idsEscolhidos.add(q.id);
      stemsEscolhidos.add(stemDaQuestao(q));
      escolhidas.push(q);
    }
    // 2ª passada: admite enunciados anteriores, só com outra versão.
    if (primeira.questoes.length < alvo) {
      const resto = validas.filter(
        (q) =>
          !jaUsadas.has(q.id) &&
          !idsEscolhidos.has(q.id) &&
          !stemsEscolhidos.has(stemDaQuestao(q)),
      );
      const segunda = montarProvaLocal(
        umaVersaoPorStem(resto),
        materia,
        alvo - primeira.questoes.length,
      );
      for (const q of segunda.questoes) {
        idsEscolhidos.add(q.id);
        stemsEscolhidos.add(stemDaQuestao(q));
        escolhidas.push(q);
        if (stemsAnteriores.has(stemDaQuestao(q))) {
          stemsRepetidos.push(stemDaQuestao(q));
        }
      }
    }
    const feitas = escolhidas.filter(
      (q) => q.materia.toLowerCase() === materia.toLowerCase(),
    ).length;
    porMateria[materia] = { escolhidas: feitas, alvo, faltam: alvo - feitas };
  }

  return {
    questoes: escolhidas,
    porMateria,
    stemsRepetidos,
    faltam: Object.values(porMateria).reduce((s, p) => s + p.faltam, 0),
  };
}
