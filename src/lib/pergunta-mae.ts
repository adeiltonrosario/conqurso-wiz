import { useEffect, useState } from "react";

/**
 * Pergunta-mãe — leitura guiada (desenho aprovado pelo dono em
 * 30/12/2026, aplicação para todas as matérias de lei).
 *
 * Embaixo de cada artigo, faixa fechada; tocando abre o modelo da
 * matéria com as palavras-chave destacadas. Antes de ler, a
 * pergunta; durante, só o que decide; depois, resgate sem olhar
 * (método de leitura e memorização adaptado).
 *
 * Palavra-chave preenchida só onde há modelo conferido no texto da
 * lei (nesta entrega: os 40 artigos do Top 7 de Direito Penal
 * VUNESP Escrevente). Sem modelo conferido, lacuna nomeada com os
 * campos editáveis em branco — nunca palavra-chave inventada.
 *
 * A alteração do dono salva no aparelho e espelha na nuvem da
 * conta (chave "pergunta-mae" na tabela estado_estudo), mesmo
 * mecanismo das edições do Por prova, com lápide para o
 * "Restaurar padrão" não ressuscitar na sincronização.
 * Tocar não chama IA nem gasta crédito: o modelo vem dos dados.
 */

export type CampoPerguntaMae = { id: string; rotulo: string };
export type ModeloPerguntaMae = {
  id: string;
  campos: CampoPerguntaMae[];
  pergunta: string;
};

const MODELOS = {
  penal: {
    id: "penal",
    pergunta: "Quem fez o quê, com o quê, qual o detalhe que separa do vizinho — e a pena?",
    campos: [
      { id: "quem", rotulo: "Quem" },
      { id: "verbo", rotulo: "Verbo" },
      { id: "objeto", rotulo: "Objeto" },
      { id: "detalhe", rotulo: "Detalhe que separa" },
      { id: "pena", rotulo: "Pena" },
    ],
  },
  constitucional: {
    id: "constitucional",
    pergunta: "Quem manda, qual o limite e quem fica de fora?",
    campos: [
      { id: "quem-manda", rotulo: "Quem manda" },
      { id: "limite", rotulo: "Limite" },
      { id: "fora", rotulo: "Quem fica de fora" },
    ],
  },
  processo: {
    id: "processo",
    pergunta: "Quem decide, qual o prazo e de que forma?",
    campos: [
      { id: "quem-decide", rotulo: "Quem decide" },
      { id: "prazo", rotulo: "Prazo" },
      { id: "forma", rotulo: "Forma" },
    ],
  },
  administrativo: {
    id: "administrativo",
    pergunta: "Quem pode, qual o dever e qual a punição?",
    campos: [
      { id: "quem-pode", rotulo: "Quem pode" },
      { id: "dever", rotulo: "Dever" },
      { id: "punicao", rotulo: "Punição" },
    ],
  },
  direito: {
    id: "direito",
    pergunta: "Quem tem o direito, quem tem o dever e qual o prazo ou a consequência?",
    campos: [
      { id: "direito", rotulo: "Quem tem o direito" },
      { id: "dever", rotulo: "Quem tem o dever" },
      { id: "consequencia", rotulo: "Prazo ou consequência" },
    ],
  },
  geral: {
    id: "geral",
    pergunta: "Quem, o quê, qual o detalhe que decide e qual a consequência?",
    campos: [
      { id: "quem", rotulo: "Quem" },
      { id: "oque", rotulo: "O quê" },
      { id: "detalhe", rotulo: "Detalhe que decide" },
      { id: "consequencia", rotulo: "Consequência" },
    ],
  },
} satisfies Record<string, ModeloPerguntaMae>;

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Modelo da matéria: mesmo esboço em todas, só o miolo muda. */
export function modeloDaMateria(materia: string): ModeloPerguntaMae {
  const m = normalizar(materia);
  if (m.includes("processual") || m.includes("processo") || m.includes("juizado"))
    return MODELOS.processo;
  if (m.includes("penal") && !m.includes("execucao")) return MODELOS.penal;
  if (m.includes("execucao penal")) return MODELOS.processo;
  if (m.includes("constitucional")) return MODELOS.constitucional;
  if (
    m.includes("administrativ") ||
    m.includes("improbidade") ||
    m.includes("legislacao interna") ||
    m.includes("normas") ||
    m.includes("regimento") ||
    m.includes("etica")
  )
    return MODELOS.administrativo;
  if (
    m.includes("civil") ||
    m.includes("trabalho") ||
    m.includes("clt") ||
    m.includes("previdenci") ||
    m.includes("tribut") ||
    m.includes("eleitoral") ||
    m.includes("consumidor") ||
    m.includes("crianca") ||
    m.includes("deficiencia") ||
    m.includes("atualidades")
  )
    return MODELOS.direito;
  return MODELOS.geral;
}

/**
 * Palavras-chave conferidas — só os 40 artigos do Top 7 de Direito
 * Penal (grupos contados VUNESP Escrevente; 346 revogado fora).
 * Base: perguntas-mae-top7-penal-2026-12-29, penas e verbos
 * conferidos no texto do Código Penal.
 */
type Valores = Record<string, string>;
const p = (
  quem: string,
  verbo: string,
  objeto: string,
  detalhe: string,
  pena: string,
): Valores => ({
  quem,
  verbo,
  objeto,
  detalhe,
  pena,
});

export const PERGUNTA_MAE_PENAL: Record<string, Valores> = {
  "293": p(
    "qualquer pessoa",
    "falsificar, fabricando ou alterando",
    "papéis públicos (selo, papel selado, cautela de penhor, bilhete de loteria)",
    "papel de emissão do poder público",
    "reclusão 2 a 8 anos e multa",
  ),
  "294": p(
    "qualquer pessoa",
    "fabricar, adquirir, fornecer, possuir ou guardar",
    "petrechos de falsificação",
    "instrumento destinado a falsificar os papéis do art. 293",
    "reclusão 1 a 3 anos e multa",
  ),
  "295": p(
    "funcionário público",
    "cometer o crime dos arts. 293/294",
    "papéis públicos e petrechos",
    "prevalecendo-se do cargo: pena aumentada",
    "aumento de sexta parte",
  ),
  "296": p(
    "qualquer pessoa",
    "falsificar, fabricando ou alterando",
    "selo ou sinal público",
    "selo que autentica atos oficiais",
    "reclusão 2 a 6 anos e multa",
  ),
  "297": p(
    "qualquer pessoa",
    "falsificar ou alterar",
    "documento público verdadeiro",
    "público: pena maior que o particular (298)",
    "reclusão 2 a 6 anos e multa",
  ),
  "298": p(
    "qualquer pessoa",
    "falsificar ou alterar",
    "documento particular verdadeiro",
    "particular: pena menor que o público (297); cartão de crédito/débito equiparado",
    "reclusão 1 a 5 anos e multa",
  ),
  "299": p(
    "qualquer pessoa",
    "omitir ou inserir declaração falsa",
    "documento público ou particular",
    "documento verdadeiro, declaração falsa; fim de prejudicar direito, criar obrigação ou alterar a verdade",
    "público: reclusão 1 a 5 anos e multa; particular: 1 a 3 anos e multa",
  ),
  "300": p(
    "qualquer pessoa",
    "reconhecer firma ou letra falsa",
    "firma ou letra em documento",
    "reconhecer como verdadeira a que não é",
    "público: reclusão 1 a 5 anos e multa; particular: 1 a 3 anos e multa",
  ),
  "301": p(
    "funcionário, em razão de função pública",
    "atestar ou certificar falsamente",
    "fato ou circunstância em certidão ou atestado",
    "habilitar alguém a cargo público, isenção ou vantagem",
    "detenção 2 meses a 1 ano",
  ),
  "302": p(
    "médico, no exercício da profissão",
    "dar atestado falso",
    "atestado médico",
    "com fim de lucro, aplica-se também multa",
    "detenção 1 mês a 1 ano",
  ),
  "303": p(
    "qualquer pessoa",
    "reproduzir ou adulterar",
    "selo ou peça filatélica",
    "valor para coleção",
    "detenção 1 a 3 anos e multa",
  ),
  "304": p(
    "qualquer pessoa",
    "fazer uso",
    "papel falsificado ou alterado (arts. 293 a 302)",
    "usar é crime, mesmo sem falsificar",
    "a mesma pena do documento usado",
  ),
  "305": p(
    "qualquer pessoa",
    "destruir, suprimir ou ocultar",
    "documento público ou particular verdadeiro",
    "documento verdadeiro, próprio ou alheio, em benefício próprio ou de outrem",
    "público: reclusão 2 a 6 anos e multa; particular: 1 a 5 anos e multa",
  ),
  "307": p(
    "qualquer pessoa",
    "atribuir-se ou atribuir falsa identidade",
    "identidade falsa",
    "para obter vantagem ou causar dano; dizer que é outro (308 é usar o documento)",
    "detenção 3 meses a 1 ano ou multa, se não é crime mais grave",
  ),
  "308": p(
    "qualquer pessoa",
    "usar como próprio ou ceder",
    "documento de identidade alheio",
    "usar o documento do outro (307 é dizer que é outro)",
    "detenção 4 meses a 2 anos e multa, se não é crime mais grave",
  ),
  "311-A": p(
    "qualquer pessoa; funcionário aumenta",
    "utilizar ou divulgar indevidamente",
    "conteúdo sigiloso de certame",
    "concurso, exame público, seletivo de ensino superior ou exame previsto em lei; fim de beneficiar ou comprometer o certame",
    "reclusão 1 a 4 anos e multa; dano à Administração 2 a 6; funcionário +1/3",
  ),
  "312": p(
    "funcionário público",
    "apropriar-se ou desviar",
    "dinheiro, valor ou bem móvel, público ou particular",
    "posse em razão do cargo; proveito próprio ou alheio",
    "reclusão 2 a 12 anos e multa",
  ),
  "313": p(
    "funcionário público",
    "apropriar-se",
    "dinheiro ou utilidade recebida por erro de outrem",
    "recebeu por erro no exercício do cargo (312 é posse pelo cargo)",
    "reclusão 1 a 4 anos e multa",
  ),
  "314": p(
    "funcionário público",
    "extraviar, sonegar ou inutilizar",
    "livro oficial ou documento sob sua guarda",
    "guarda em razão do cargo",
    "reclusão 1 a 4 anos, se não é crime mais grave",
  ),
  "315": p(
    "funcionário público",
    "dar aplicação diversa da lei",
    "verbas ou rendas públicas",
    "aplicação diversa da estabelecida em lei",
    "detenção 1 a 3 meses ou multa",
  ),
  "316": p(
    "funcionário público",
    "EXIGIR vantagem indevida",
    "vantagem indevida, para si ou para outrem",
    "exigir é concussão; solicitar/receber é corrupção passiva (317)",
    "reclusão 2 a 12 anos e multa",
  ),
  "317": p(
    "funcionário público",
    "SOLICITAR, RECEBER ou ACEITAR PROMESSA de vantagem indevida",
    "vantagem indevida, para si ou para outrem",
    "solicitar/receber é corrupção passiva; exigir é concussão (316)",
    "reclusão 2 a 12 anos e multa",
  ),
  "328": p(
    "particular",
    "usurpar o exercício",
    "função pública",
    "se aufere vantagem, pena maior",
    "detenção 3 meses a 2 anos e multa; com vantagem, reclusão 2 a 5 anos e multa",
  ),
  "329": p(
    "particular",
    "opor-se à execução de ato legal",
    "ato legal de funcionário competente",
    "mediante violência ou ameaça",
    "detenção 2 meses a 2 anos, além da pena da violência",
  ),
  "330": p(
    "particular",
    "desobedecer",
    "ordem legal de funcionário público",
    "ordem legal (ilegal não obriga)",
    "detenção 15 dias a 6 meses e multa",
  ),
  "331": p(
    "particular",
    "desacatar",
    "funcionário público",
    "no exercício da função ou em razão dela",
    "detenção 6 meses a 2 anos ou multa",
  ),
  "332": p(
    "particular",
    "solicitar, exigir, cobrar ou obter vantagem",
    "vantagem a pretexto de influir em ato de funcionário público",
    "vende influência sobre funcionário em geral (357 é quem julga/ajuda no processo)",
    "reclusão 2 a 5 anos e multa",
  ),
  "333": p(
    "particular",
    "OFERECER ou PROMETER vantagem indevida",
    "vantagem a funcionário público",
    "particular oferece: corrupção ativa; funcionário solicita/recebe: passiva (317)",
    "reclusão 2 a 12 anos e multa",
  ),
  "335": p(
    "particular",
    "impedir, perturbar ou fraudar; afastar concorrente",
    "concorrência pública ou venda em hasta pública",
    "violência, grave ameaça, fraude ou oferecimento de vantagem",
    "detenção 6 meses a 2 anos ou multa, além da pena da violência",
  ),
  "336": p(
    "particular",
    "rasgar, inutilizar, conspurcar; violar selo ou sinal",
    "edital afixado ou selo/sinal de identificação",
    "edital por ordem de funcionário; selo para identificar ou cerrar objeto",
    "detenção 1 mês a 1 ano ou multa",
  ),
  "337": p(
    "particular",
    "subtrair ou inutilizar, total ou parcialmente",
    "livro oficial, processo ou documento",
    "confiado à custódia de funcionário ou de particular em serviço público",
    "reclusão 2 a 5 anos, se não é crime mais grave",
  ),
  "339": p(
    "qualquer pessoa",
    "dar causa a instauração de procedimento",
    "inquérito, processo, PAD, inquérito civil ou ação de improbidade contra alguém",
    "imputando crime/infração/ato ímprobo de quem sabe inocente",
    "reclusão 2 a 8 anos e multa",
  ),
  "340": p(
    "qualquer pessoa",
    "provocar ação de autoridade",
    "comunicação de crime ou contravenção que sabe não ter ocorrido",
    "crime inventado, sem apontar inocente (339 aponta)",
    "detenção 1 a 6 meses ou multa",
  ),
  "341": p(
    "qualquer pessoa",
    "acusar-se perante a autoridade",
    "crime inexistente ou praticado por outrem",
    "acusa a si mesmo",
    "detenção 3 meses a 2 anos ou multa",
  ),
  "342": p(
    "testemunha, perito, contador, tradutor ou intérprete",
    "fazer afirmação falsa, negar ou calar a verdade",
    "depoimento, perícia, cálculo, tradução ou interpretação",
    "em processo judicial/administrativo, inquérito ou juízo arbitral",
    "reclusão 2 a 4 anos e multa",
  ),
  "343": p(
    "qualquer pessoa",
    "dar, oferecer ou prometer vantagem",
    "vantagem a testemunha, perito, contador, tradutor ou intérprete",
    "comprar o depoimento falso (342 é quem mente)",
    "reclusão 3 a 4 anos e multa",
  ),
  "344": p(
    "qualquer pessoa",
    "usar violência ou grave ameaça",
    "autoridade, parte ou quem intervém no processo",
    "fim de favorecer interesse próprio ou alheio",
    "reclusão 1 a 4 anos e multa, além da pena da violência",
  ),
  "345": p(
    "qualquer pessoa",
    "fazer justiça pelas próprias mãos",
    "pretensão, ainda que legítima",
    "salvo quando a lei permite",
    "detenção 15 dias a 1 mês ou multa, além da pena da violência",
  ),
  "347": p(
    "qualquer pessoa",
    "inovar artificiosamente",
    "estado de lugar, coisa ou pessoa",
    "pendência de processo civil ou administrativo, para induzir a erro juiz ou perito",
    "detenção 3 meses a 2 anos e multa",
  ),
  "357": p(
    "qualquer pessoa",
    "solicitar ou receber dinheiro ou utilidade",
    "vantagem a pretexto de influir",
    "em juiz, jurado, MP, funcionário de justiça, perito, tradutor, intérprete ou testemunha (332 é funcionário em geral)",
    "reclusão 1 a 5 anos e multa",
  ),
};

/** Número do artigo a partir da referência ("Art. 311-A" → "311-A"). */
export function numeroDaReferencia(referencia: string): string {
  const m = normalizar(referencia).match(/(\d+(?:-[a-z])?)/);
  return m?.[1] ? m[1].toUpperCase() : "";
}

/**
 * Valores conferidos do artigo, ou null (lacuna nomeada).
 * Só o Código Penal em Direito Penal tem modelo preenchido nesta
 * entrega; as demais matérias de lei mostram os campos em branco.
 */
export function valoresConferidos(
  materia: string,
  lei: string,
  referencia: string,
): Valores | null {
  if (modeloDaMateria(materia).id !== "penal") return null;
  const l = normalizar(lei);
  if (!l.includes("penal") && !l.includes("2.848") && !l.includes("2848")) return null;
  return PERGUNTA_MAE_PENAL[numeroDaReferencia(referencia)] ?? null;
}

/* ---------- Alteração do dono: aparelho + nuvem da conta ---------- */

export type RegistroPerguntaMae = {
  valores: Valores;
  atualizadoEm: number;
  /** Lápide: restaurado pelo dono — impede a nuvem de ressuscitar. */
  apagado?: boolean;
};
export type MapaPerguntaMae = Record<string, RegistroPerguntaMae>;

const KEY = "concurseiro:pergunta-mae";
const EVENTO = "pergunta-mae:mudou";

/** Chave estável: matéria + lei + artigo (a mesma lei em outra banca é o mesmo artigo). */
export function chavePerguntaMae(materia: string, lei: string, referencia: string): string {
  return `${normalizar(materia)}|${normalizar(lei)}|${numeroDaReferencia(referencia) || normalizar(referencia)}`;
}

export function definirPerguntaMae(
  mapa: MapaPerguntaMae,
  chave: string,
  valores: Valores,
  agora: number = Date.now(),
): MapaPerguntaMae {
  const limpos: Valores = {};
  for (const [k, v] of Object.entries(valores)) if (v.trim()) limpos[k] = v.trim();
  return { ...mapa, [chave]: { valores: limpos, atualizadoEm: agora } };
}

export function restaurarPerguntaMae(
  mapa: MapaPerguntaMae,
  chave: string,
  agora: number = Date.now(),
): MapaPerguntaMae {
  return { ...mapa, [chave]: { valores: {}, atualizadoEm: agora, apagado: true } };
}

/** Funde aparelho e nuvem registro a registro: o mais novo manda. */
export function mesclarPerguntaMae(
  local: MapaPerguntaMae,
  remoto: MapaPerguntaMae,
): MapaPerguntaMae {
  const fundido: MapaPerguntaMae = { ...remoto };
  for (const [chave, registro] of Object.entries(local)) {
    const daNuvem = fundido[chave];
    if (!daNuvem || registro.atualizadoEm >= daNuvem.atualizadoEm) fundido[chave] = registro;
  }
  return fundido;
}

export function parsePerguntaMae(json: string | null): MapaPerguntaMae {
  if (!json) return {};
  try {
    const valor = JSON.parse(json) as unknown;
    if (!valor || typeof valor !== "object" || Array.isArray(valor)) return {};
    const mapa: MapaPerguntaMae = {};
    for (const [chave, registro] of Object.entries(valor)) {
      const r = registro as RegistroPerguntaMae;
      if (
        r &&
        typeof r === "object" &&
        r.valores &&
        typeof r.valores === "object" &&
        typeof r.atualizadoEm === "number" &&
        Object.values(r.valores).every((v) => typeof v === "string")
      ) {
        mapa[chave] = r;
      }
    }
    return mapa;
  } catch {
    return {};
  }
}

export function lerPerguntaMae(): MapaPerguntaMae {
  if (typeof window === "undefined") return {};
  return parsePerguntaMae(window.localStorage.getItem(KEY));
}

function gravarPerguntaMae(mapa: MapaPerguntaMae): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(mapa));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(EVENTO));
  return true;
}

/** Salva as palavras-chave alteradas. Retorna null, ou o problema. */
export function salvarPerguntaMae(chave: string, valores: Valores): string | null {
  if (!Object.values(valores).some((v) => v.trim()))
    return "Preencha ao menos uma palavra-chave antes de salvar.";
  if (!gravarPerguntaMae(definirPerguntaMae(lerPerguntaMae(), chave, valores)))
    return "Armazenamento do aparelho cheio — não salvou. Apague algo e tente de novo.";
  return null;
}

/** Restaura o padrão (volta o modelo conferido, ou a lacuna). */
export function apagarPerguntaMae(chave: string): boolean {
  return gravarPerguntaMae(restaurarPerguntaMae(lerPerguntaMae(), chave));
}

export function usePerguntaMae() {
  const [mapa, setMapa] = useState<MapaPerguntaMae>({});
  useEffect(() => {
    const ler = () =>
      setMapa(
        Object.fromEntries(
          Object.entries(lerPerguntaMae()).filter(
            ([, r]) => !r.apagado && Object.keys(r.valores).length > 0,
          ),
        ),
      );
    ler();
    window.addEventListener(EVENTO, ler);
    window.addEventListener("storage", ler);
    return () => {
      window.removeEventListener(EVENTO, ler);
      window.removeEventListener("storage", ler);
    };
  }, []);
  return mapa;
}
