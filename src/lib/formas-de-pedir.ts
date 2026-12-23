/**
 * Formas de pedir entre matérias e assuntos (pedido do dono,
 * 23/12/2026: "Nessa área não pode ficar apenas essa informação,
 * deve ter uma seta para passar para outras forma de pedir entre
 * outras matérias e assuntos" + "TEM QUE SER EM TODO APLICATIVO
 * ESSA FUNÇÃO. IDEPENDENTE DA BANCA").
 *
 * O primeiro cartão continua sendo o das formas de pedir a tese
 * (VUNESP: as 6 formas; Cebraspe/FCC: as 8 contadas). A seta passa
 * para um cartão por matéria do estudo ativo, com até 6 formas de
 * pedir CONTADAS dos comandos reais das questões daquela banca no
 * acervo — cada forma com quantas vezes apareceu e um exemplo real
 * (comando literal, prova, ano e questão). Nada inventado: matéria
 * sem questão contada mostra a lacuna.
 */
import { mesmaMateriaEdital } from "./edital";
import { comandoDaQuestao } from "./fundamento-questao";

export type QuestaoFormaPedir = {
  materia: string;
  assunto?: string | null;
  enunciado: string;
  prova?: string;
  ano?: number;
  numero?: number;
};

export type FormaContada = {
  /** Frase do comando que pede (a forma de pedir). */
  rotulo: string;
  /** Quantas questões reais pediram assim. */
  vezes: number;
  /** Comando literal de uma questão real com essa forma. */
  exemploComando: string;
  /** Prova · ano · questão · assunto do exemplo. */
  exemploOrigem: string;
};

export type CartaoFormasMateria = {
  materia: string;
  questoes: QuestaoFormaPedir[];
  total: number;
  assuntos: { assunto: string; questoes: number }[];
  formas: FormaContada[];
};

function semAcento(t: string): string {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Formas de pedir reconhecidas no comando literal, da mais
 * específica para a mais genérica. Cada questão conta uma vez, na
 * primeira forma que o comando dela traz.
 */
const FORMAS: { rotulo: string; teste: RegExp }[] = [
  { rotulo: "incorreta / exceto — pede a errada", teste: /\b(incorret[ao]|errad[ao]|exceto|nao se aplica|indevid[ao])\b/ },
  { rotulo: "constitui crime de…", teste: /constitui crime|tipifica|crime de/ },
  { rotulo: "cabe / é cabível", teste: /\bcabe\b|e cabivel|cabivel/ },
  { rotulo: "prazo — em quanto tempo", teste: /\bprazo\b/ },
  { rotulo: "compete / competência — quem decide", teste: /\bcompete\b|competencia/ },
  { rotulo: "é vedado / é proibido", teste: /e vedad[ao]|e proibid[ao]|vedada a|proibida a/ },
  { rotulo: "respectivamente — fila de pares", teste: /respectivamente/ },
  { rotulo: "reescrita sem prejuízo do sentido", teste: /reescrit|reescrev|sem (prejuizo|alteracao) (do|de) sentido|mantem.*sentido|redacao alternativa/ },
  { rotulo: "sinônimo / antônimo / sentido da palavra", teste: /sinonim|antonim|significa|sentido d[aeo] (palavra|expressao|termo)/ },
  { rotulo: "gramática nomeada (crase, regência, concordância…)", teste: /crase|regencia|concordancia|pontuacao|colocacao pronominal|correcao gramatical/ },
  { rotulo: "tese do autor (argumenta, concluiu, defende…)", teste: /argumenta|concluiu|defende|posiciona|deixa claro|ponto de vista|ideia (central|principal)|tese|narrador/ },
  { rotulo: "de acordo com / segundo / conforme", teste: /de acordo com|segundo (o|a)|conforme/ },
  { rotulo: "acerca de / a respeito de / sobre", teste: /acerca d|a respeito d|no tocante|em relacao a|\bsobre\b/ },
  { rotulo: "considere / analise as afirmativas (I, II, III)", teste: /considere|analise as afirmativas|afirmativas|assertivas/ },
  { rotulo: "julgue — certo ou errado", teste: /\bjulgue\b|certo ou errado/ },
  { rotulo: "é correto afirmar / assinale a correta", teste: /e correto afirmar|esta correto|assinale a (alternativa|opcao) correta|e correto o que se afirma/ },
  { rotulo: "assinale a alternativa / opção", teste: /assinale/ },
  { rotulo: "calcule / o resultado / o valor", teste: /calcule|resultado|valor de|quanto (e|vale|custa)/ },
  { rotulo: "quantos / quanto", teste: /\bquant[oa]s?\b/ },
  { rotulo: "qual / quais", teste: /\bqua(l|is)\b/ },
  { rotulo: "quem", teste: /\bquem\b/ },
  { rotulo: "onde", teste: /\bonde\b/ },
  { rotulo: "quando", teste: /\bquando\b/ },
  { rotulo: "como", teste: /\bcomo\b/ },
  { rotulo: "por que", teste: /por ?que/ },
  { rotulo: "caracteriza / característica", teste: /caracteriz|caracteristica/ },
  { rotulo: "conceito / entende-se por", teste: /conceito|entende-se|define-se|denomina-se/ },
  { rotulo: "função / finalidade", teste: /\bfuncao\b|finalidade/ },
  { rotulo: "atalho / tecla do programa", teste: /atalho|tecla|ctrl|alt\+/ },
  { rotulo: "porcentagem / fração / proporção / razão", teste: /porcent|fracao|proporc|\brazao\b/ },
  { rotulo: "sequência — próximo termo", teste: /sequencia|proximo (termo|numero|elemento)/ },
  { rotulo: "probabilidade / chance", teste: /probabilidade|\bchance\b/ },
  { rotulo: "média / mediana / moda", teste: /\bmedia\b|mediana|\bmoda\b/ },
  { rotulo: "área / perímetro / volume da figura", teste: /\barea\b|perimetro|volume/ },
  { rotulo: "tabela / gráfico", teste: /tabela|grafico/ },
];

/** Forma de pedir do comando literal; sem forma nomeada, comando direto do caso. */
export function formaDoComando(comando: string, materia = ""): string {
  const c = semAcento(comando);
  const portugues = /portugues|interpretacao/.test(semAcento(materia));
  for (const f of FORMAS) {
    // "Tese do autor" só é forma de Português: em Direito, "autor"
    // é quem entra com a ação e "tese" é a da defesa — outra coisa.
    if (!portugues && f.rotulo.startsWith("tese do autor")) continue;
    if (f.teste.test(c)) return f.rotulo;
  }
  return "comando direto sobre o caso";
}

function origemExemplo(q: QuestaoFormaPedir): string {
  const partes = [
    q.prova,
    q.ano ? String(q.ano) : null,
    q.numero ? `Q${q.numero}` : null,
    q.assunto?.trim() || null,
  ].filter((p): p is string => !!p && !q.prova?.includes(p));
  return partes.join(" · ");
}

/** Até 6 formas mais pedidas, contadas das questões reais dadas. */
export function formasContadas(questoes: QuestaoFormaPedir[], limite = 6): FormaContada[] {
  const mapa = new Map<string, FormaContada>();
  for (const q of questoes) {
    const comando = comandoDaQuestao(q.enunciado);
    if (!comando) continue;
    const rotulo = formaDoComando(comando, q.materia);
    const atual = mapa.get(rotulo);
    if (atual) {
      atual.vezes += 1;
    } else {
      mapa.set(rotulo, {
        rotulo,
        vezes: 1,
        exemploComando: comando,
        exemploOrigem: origemExemplo(q),
      });
    }
  }
  return [...mapa.values()]
    .sort((a, b) => b.vezes - a.vezes || a.rotulo.localeCompare(b.rotulo, "pt-BR"))
    .slice(0, limite);
}

/** Assuntos mais cobrados da matéria, contados das questões reais. */
export function assuntosContados(
  questoes: QuestaoFormaPedir[],
  limite = 8,
): { assunto: string; questoes: number }[] {
  const mapa = new Map<string, number>();
  for (const q of questoes) {
    const assunto = q.assunto?.trim();
    if (assunto) mapa.set(assunto, (mapa.get(assunto) ?? 0) + 1);
  }
  return [...mapa.entries()]
    .map(([assunto, n]) => ({ assunto, questoes: n }))
    .sort((a, b) => b.questoes - a.questoes || a.assunto.localeCompare(b.assunto, "pt-BR"))
    .slice(0, limite);
}

/**
 * Um cartão por matéria, na ordem das matérias do estudo ativo
 * (o edital filtra; questão de matéria fora da lista não entra).
 * Sem lista, as matérias saem das próprias questões.
 */
export function cartoesFormasDePedir(
  questoes: QuestaoFormaPedir[],
  materias: string[],
): CartaoFormasMateria[] {
  const nomes = materias.length
    ? [...new Set(materias)]
    : [...new Set(questoes.map((q) => q.materia))];
  return nomes.map((materia) => {
    const daMateria = questoes.filter((q) => mesmaMateriaEdital(q.materia, materia));
    return {
      materia,
      questoes: daMateria,
      total: daMateria.length,
      assuntos: assuntosContados(daMateria),
      formas: formasContadas(daMateria),
    };
  });
}
