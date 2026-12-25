/**
 * Direto ao ponto dos estudos novos (Cebraspe/FCC) na MESMA forma do
 * print da VUNESP (19/12/2026): assunto com posição e estrela, questão
 * com "Comando:" e grifo verde só no que decide, alternativa correta
 * verde com "Onde está a resposta: artigo ★" dentro dela.
 * Só dado real da questão/contagem da banca — nada inventado.
 */
import { artigoDaQuestao } from "./artigos-cobrados-banca";
import { grifoDoComando, resolverGrifoLei, separarComando } from "./direto-ao-ponto";
import { nivelEstrelaAssunto, parteDaMateriaEstudo } from "./estrutura-estudo";
import { comandoDaQuestao, fundamentoQuestao } from "./fundamento-questao";

export type QuestaoDiretoEstudo = {
  id: string;
  prova: string;
  ano: number;
  cargo: string;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
  trocaBanca?: string | null;
};

export type AssuntoContado = { assunto: string; questoes: number; provas?: number };

export type GrupoDiretoEstudo = {
  assunto: string;
  /** Posição no Top 7 contado da banca (1 = mais cobrado), ou null. */
  posicao: number | null;
  /** Nível de estrela da posição, ou null sem classificação. */
  estrelas: 5 | 4 | 3 | 2 | 1 | null;
  questoes: QuestaoDiretoEstudo[];
};

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();

/**
 * Agrupa as questões da matéria pelo assunto, na ordem contada da
 * banca (Top 7 primeiro, com posição e estrela). Assunto fora da
 * contagem vai para "Outros assuntos da matéria", nunca escondido.
 */
export function agruparDiretoEstudo(
  questoes: QuestaoDiretoEstudo[],
  assuntosContados: AssuntoContado[],
): GrupoDiretoEstudo[] {
  const grupos = new Map<number, QuestaoDiretoEstudo[]>();
  const outros: QuestaoDiretoEstudo[] = [];
  // Cabeça do tema, sem detalhe entre parênteses/depois do travessão:
  // "Regimento Interno do TRT (órgãos, competência…)" da questão casa
  // com "Regimento Interno do TRT da prova (local)" contado — sem
  // isto o item contado ficava com Por prova vazio (FCC, 20/12/2026).
  const cabeca = (s: string) =>
    norm(s)
      .split("(")[0]!
      .split(" — ")[0]!
      .replace(/ da prova$/, "")
      .trim();
  const tokens = (s: string) =>
    new Set(
      cabeca(s)
        .split(/[^a-z0-9.]+/)
        .filter((t) => t.length > 2)
        .map((t) => t.replace(/oes$/, "ao").replace(/s$/, "")),
    );
  for (const q of questoes) {
    const alvo = norm(q.assunto ?? "");
    let i = alvo ? assuntosContados.findIndex((a) => norm(a.assunto) === alvo) : -1;
    if (i < 0 && alvo.length >= 8) {
      i = assuntosContados.findIndex((a) => {
        const nome = norm(a.assunto);
        return nome.length >= 8 && (alvo.includes(nome) || nome.includes(alvo));
      });
    }
    if (i < 0 && alvo) {
      const tq = tokens(q.assunto ?? "");
      let melhor = 0;
      assuntosContados.forEach((a, j) => {
        const ta = tokens(a.assunto);
        const comuns = [...tq].filter((t) => ta.has(t)).length;
        const casa =
          comuns >= 2 && (comuns === tq.size || comuns === ta.size);
        if (casa && comuns > melhor) {
          melhor = comuns;
          i = j;
        }
      });
    }
    if (i < 0) outros.push(q);
    else grupos.set(i, [...(grupos.get(i) ?? []), q]);
  }
  const ordenados: GrupoDiretoEstudo[] = [...grupos.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([i, lista]) => ({
      assunto: assuntosContados[i]!.assunto,
      posicao: i + 1,
      estrelas: nivelEstrelaAssunto(i, assuntosContados[i]!.questoes),
      questoes: lista,
    }));
  if (outros.length > 0)
    ordenados.push({ assunto: "Outros assuntos da matéria", posicao: null, estrelas: null, questoes: outros });
  return ordenados;
}

/** Texto-base separado do comando, como na VUNESP (olho se longo). */
export function separarTextoComandoEstudo(enunciado: string): {
  texto: string[];
  comando: string;
  textoLongo: boolean;
  paragrafoDestacado: number | null;
} {
  const separada = separarComando(enunciado);
  if (separada.texto.length > 0) return separada;
  // Caso concreto e comando na mesma massa: o comando é a última
  // frase; o que vem antes é o texto/caso.
  const comando = comandoDaQuestao(enunciado);
  const limpo = enunciado.replace(/\s+/g, " ").trim();
  const i = comando.length >= 30 ? limpo.lastIndexOf(comando.replace(/…$/, "")) : -1;
  if (i > 80) {
    const texto = [limpo.slice(0, i).trim()];
    return {
      texto,
      comando: limpo.slice(i).trim(),
      textoLongo: texto[0]!.length > 600,
      paragrafoDestacado: null,
    };
  }
  return { texto: [], comando: enunciado.trim(), textoLongo: false, paragrafoDestacado: null };
}

/**
 * Trecho do comando a grifar em verde: só o que decide. Lei: linha do
 * artigo conferida (manual/automática) ou a citação do artigo no
 * comando. Demais: padrão de comando da VUNESP. Sem padrão, sem grifo.
 */
export function grifoComandoEstudo(q: QuestaoDiretoEstudo, comando: string): string | null {
  if (parteDaMateriaEstudo(q.materia) === "leis") {
    const grifo = resolverGrifoLei({
      id: q.id,
      comando,
      artigoGuardado: artigoDaQuestao(q),
    });
    if (grifo.trecho && comando.includes(grifo.trecho)) return grifo.trecho;
    const citacao = comando.match(/\bart(?:igo)?\.?\s*\d{1,4}\s*[ºo]?[^,.;]{0,40}/i);
    if (citacao?.[0]) return citacao[0].trim();
  }
  return grifoDoComando(comando)?.trecho ?? null;
}

/**
 * Linha dentro da alternativa correta verde, como no print:
 * "Onde está a resposta: art. 344, parágrafo único, do Código Penal ★
 * — "texto do artigo"". Artigo só com citação explícita na questão;
 * texto por extenso só quando conferido; o resto é a explicação
 * completa ligada ao comando.
 */
export function ondeRespostaEstudo(q: QuestaoDiretoEstudo): string {
  const fundamento = fundamentoQuestao(q);
  if (parteDaMateriaEstudo(q.materia) !== "leis") return `Onde está a resposta: ${fundamento}`;
  const artigo = artigoDaQuestao(q);
  const grifo = resolverGrifoLei({ id: q.id, comando: q.enunciado, artigoGuardado: artigo });
  const rotulo = grifo.artigo ?? artigo;
  if (!rotulo) return `Onde está a resposta: ${fundamento}`;
  const extenso = grifo.textoArtigo
    ? ` — "${grifo.textoArtigo}"`
    : " — texto deste dispositivo ainda não transcrito no acervo.";
  return `Onde está a resposta: ${rotulo} ★${extenso} ${fundamento}`;
}
