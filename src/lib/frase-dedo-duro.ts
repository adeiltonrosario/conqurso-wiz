import { useEffect, useState } from "react";
import { mesmaLei } from "./leis-resumidas";

/**
 * Frase do dedo-duro (desenho aprovado pelo dono em 01/01/2027):
 * faixa amarela sempre visível no cabeçalho do artigo, ao lado de
 * "Art. N" e das estrelas, em TODAS as leis/matérias de lei/bancas.
 * Padrão dele: nome formado das palavras do próprio artigo + verbo
 * de ação + número do artigo como quantidade + detalhe que decide
 * ("FAFASELO alterou 296 sinais da sexta parte").
 *
 * Preenchida só onde há frase montada (40 de Penal + 113 de
 * CPP, CPC, Constitucional e Administrativo, Top 7 contado). Nas demais leis, espaço reservado
 * editável com lacuna nomeada — nada inventado. Artigo revogado
 * não mostra frase preenchida.
 *
 * A alteração do dono salva no aparelho e espelha na nuvem da
 * conta (chave "frase-dedo-duro" na tabela estado_estudo), mesmo
 * mecanismo da pergunta-mãe, com lápide para o "Restaurar padrão"
 * não ressuscitar na sincronização. Tocar não chama IA nem gasta
 * crédito: a frase vem dos dados.
 */

export const FRASES_DEDO_DURO_PENAL: Record<string, string> = {
  // Ordem dos 7 grupos do Top 7 contado (fé pública; Administração
  // da Justiça; funcionário contra a Administração; certames; falsa
  // identidade; particular contra a Administração; prestígio) — é a
  // ordem que a área "Frases do dedo-duro" mostra. Nunca lista
  // genérica/paralela: esta é a mesma fonte das faixas e dos cards.
  "293": "FAFAPAPU falsificou 293 papéis públicos de 2 a 8 anos",
  "294": "Fapapu guardou 294 petrechos de falsificação",
  "295": "FUPACASE aumentou 295 papéis da sexta parte",
  "296": "FAFASELO alterou 296 sinais da sexta parte",
  "297": "Fadopualve falsificou 297 documentos públicos de 2 a 6 anos",
  "298": "FADOPA falsificou 298 documentos particulares de 1 a 5 anos, cartão equiparado",
  "299": "ODEFA omitiu 299 declarações falsas no documento verdadeiro",
  "300": "Fureff reconheceu 300 firmas falsas",
  "301": "FUACEFA atestou 301 certidões falsas para cargo e vantagem",
  "302": "MEAFA deu 302 atestados médicos falsos, com lucro tem multa",
  "303": "RESEFI reproduziu 303 selos filatélicos de coleção",
  "304": "USOPAFA usou 304 papéis falsificados, mesma pena do documento",
  "305": "DESUODO destruiu 305 documentos verdadeiros em benefício próprio",
  "339": "DACAINO deu causa a 339 procedimentos contra inocente",
  "340": "PROACRI provocou 340 autoridades com crime inventado, sem apontar ninguém",
  "341": "ACUSI acusou-se de 341 crimes de outro",
  "342": "TEPEFACA calou a verdade em 342 depoimentos e perícias",
  "343": "DAOFPROVA comprou 343 depoimentos de testemunha e perito",
  "344": "COAVIO ameaçou 344 autoridades e partes do processo",
  "345": "FAJUPROMA fez justiça com as próprias 345 mãos, pretensão legítima",
  "347": "INOARLU inovou 347 lugares e coisas para induzir juiz e perito",
  "312": "FUPOAPDE desviou 312 dinheiros da posse do cargo, de 2 a 12 anos",
  "313": "Aprecaer apropriou-se de 313 dinheiros recebidos por erro",
  "314": "FUEXSOIN extraviou 314 livros oficiais da sua guarda",
  "315": "FUDIVEPU deu aplicação diversa a 315 verbas públicas, detenção de 1 a 3 meses",
  "316": "FUEXVAIN exigiu 316 vantagens indevidas — concussão",
  "317": "FUSOREVA solicitou e recebeu 317 vantagens indevidas — corrupção passiva",
  "311-A": "UDISICE divulgou 311 conteúdos sigilosos de certame, funcionário mais um terço",
  "307": "AFAI atribuiu-se 307 identidades falsas, dizendo ser outro",
  "308": "USIDOAL usou 308 documentos de identidade alheios",
  "328": "USUFUPU usurpou 328 funções públicas, com vantagem vira reclusão",
  "329": "OPREATOLE resistiu a 329 atos legais com violência e ameaça",
  "330": "DESORLE desobedeceu a 330 ordens legais",
  "331": "DESAFUPU desacatou 331 funcionários no exercício da função",
  "332": "SOEXCOVA vendeu 332 influências sobre funcionário público",
  "333": "OFPROVA ofereceu 333 vantagens ao funcionário — corrupção ativa",
  "335": "IMPEFRACON fraudou 335 concorrências e hastas públicas",
  "336": "RAINCOSE rasgou 336 editais e violou selos",
  "337": "SUINLIPRO subtraiu 337 livros e processos da custódia",
  "357": "SOREPREINJU recebeu 357 vantagens a pretexto de influir em juiz e jurado",
};

export const FRASES_DEDO_DURO_CPP: Record<string, string> = {
  "252": "JUIMPEDIDO(n) julgou 252 sogros peritos e recursos de si mesmo",
  "253": "JUPARENTE(n) serviu com 253 juízes parentes até o terceiro grau",
  "254": "JUSUSPEITO aconselhou 254 partes e virou amigo íntimo",
  "255": "EXSOGRO(n) julgou 255 pais e irmãos do ex-cônjuge",
  "263": "ACUNOMEOU trocou 263 defensores a todo tempo",
  "265": "DEFABANDONOU deixou 265 acusados com defensor dativo",
  "266": "DEFINTERROGA defendeu 266 acusados sem mandato no interrogatório",
  "274": "SERSUSPEITO estendeu 274 suspeições aos serventuários",
  "351": "CIMANDADO citou 351 réus por mandado, regra geral",
  "358": "CIMILITAR citou 358 militares pelo chefe do serviço",
  "362": "HORACERTA citou 362 réus e nomeou defensor dativo",
  "367": "REVELIA seguiu com 367 processos sem o acusado intimado",
  "368": "ROGATORIA citou 368 réus no estrangeiro e suspendeu a prescrição",
  "394": "RITOSUMARIO julgou 394 penas máximas de até três anos",
  "395": "REJEDENUNCIA rejeitou 395 denúncias ineptas sem justa causa",
  "396": "RECEBDENUNCIA recebeu 396 denúncias e deu dez dias à resposta",
  "397": "ABSOSUMARIA absolveu 397 réus sumariamente, prescrição extingue",
  "403": "MEMORIAIS alegou em 403 processos, cinco dias no ordinário",
  "414": "IMPRONUNCIA soltou 414 réus, prova nova traz nova denúncia",
  "421": "PRONUPRECLUSA mandou 421 autos ao Ministério Público",
  "447": "CONSELHO formou 447 conselhos de sentença do júri",
  "448": "SETEJURADOS julgou com 448 jurados, sete no conselho",
  "452": "MESMOCONSELHO julgou 452 processos no mesmo dia com aceite das partes",
  "581": "RESEPRESCRI recorreu de 581 prescrições e extinções da punibilidade",
  "600": "APELACONTRA arrazoou 600 apelações de contravenção em três dias",
  "621": "REVISAO reviu 621 condenações com prova nova de inocência",
  "630": "INDENIREVISAO indenizou 630 revisões procedentes a pedido",
  "654": "HABEAS impetrou 654 habeas corpus por qualquer pessoa",
};

export const FRASES_DEDO_DURO_JECRIM_9099: Record<string, string> = {
  "60": "CONEXAOJECRIM manteve 60 transações e composições no juízo comum",
  "66": "REUNAOLOCALIZADO mandou 66 réus ao juízo comum, rito sumário",
  "74": "COMPOSICAO homologou 74 composições e renunciou à representação",
  "82": "APELAJECRIM respondeu a 82 apelações em dez dias",
  "89": "SUSPENSAOCONDICIONAL suspendeu 89 processos com condições do juiz",
};

export const FRASES_DEDO_DURO_CPC: Record<string, string> = {
  "144": "JUIZIMPEDIDO(n) julgou 144 primos de quarto grau, impedido até o terceiro",
  "145": "JUIZSUSPEITO virou amigo íntimo de 145 partes",
  "148": "CHEFSUSPEITO suspeitou 148 chefes de secretaria amigos íntimos",
  "152": "ESCRIVAO compareceu a 152 audiências como chefe de secretaria",
  "155": "CHEFERESPONDE respondeu por 155 intimações erradas, regresso depois",
  "212": "PENHORAFORA penhorou 212 bens fora do horário sem autorização",
  "215": "FERIASFORENSES julgou 215 jurisdições voluntárias nas férias",
  "231": "CITAELETRONICA citou 231 réus no quinto dia útil da confirmação",
  "235": "JUIZINERTE mandou 235 autos ao substituto em dez dias",
  "244": "CITADOENTE(n) citou 244 doentes graves",
  "272": "PUBLICANOME publicou 272 intimações com nomes das partes e advogados",
  "300": "TUTELAURGENCIA caucionou 300 tutelas de urgência",
  "304": "TUTELAESTABILIZADA estabilizou 304 tutelas e extinguiu o processo",
  "308": "CAUTELARANTECEDENTE aditou 308 causas de pedir no pedido principal",
  "311": "TUTELAEVIDENCIA provou 311 evidências sem contraprova documental",
  "325": "PEDIDOALTERNATIVO pediu 325 pedidos alternativos",
  "332": "IMPROLIMINAR julgou 332 improcedências liminares por súmula de direito local",
  "334": "CONCILIACAO representou 334 partes com procuração específica",
  "356": "JULGAPARCIAL agravou de 356 julgamentos parciais do mérito",
  "453": "TESTEMUNHAVIDEO ouviu 453 testemunhas por videoconferência",
  "528": "ALIMENTOS executou 528 pensões alimentícias",
  "529": "CINQUENTAPORCENTO descontou 529 alimentos até metade da renda líquida",
  "997": "ADESIVO(n) conheceu 997 recursos adesivos sem o principal",
  "998": "DESISTENCIA desistiu de 998 recursos, repercussão geral continua",
  "1004": "MORTEADVOGADO restituiu 1004 prazos por morte do advogado",
  "1012": "APELASEMSUSPENSIVO apelou de 1012 tutelas provisórias confirmadas",
  "1021": "AGRAVOINTERNO depositou 1021 multas para outro recurso",
  "1026": "EMBARGOPROTELATORIO multou 1026 embargos protelatórios até dois por cento",
};

export const FRASES_DEDO_DURO_JECIVEL_9099: Record<string, string> = {
  "3": "DESPEJOPOSSESSORIA despejou 3 imóveis de uso próprio, possessória até quarenta salários",
  "8": "OSCIPPROPOE propôs 8 ações no juizado como OSCIP",
  "9": "MANDATOVERBAL advogou com 9 mandatos verbais",
  "12": "ATONOTURNO praticou 12 atos em horário noturno",
  "13": "OUTRACOMARCA cumpriu 13 atos em outra comarca por meio idôneo",
  "16": "SESSAOCONCILIACAO designou 16 sessões de conciliação em quinze dias",
  "19": "COMUNICAACTO comunicou 19 atos nos juizados especiais",
};

export const FRASES_DEDO_DURO_JEFP_12153: Record<string, string> = {
  "2": "DEMARCACAOEXCLUIDA excluiu 2 demarcações da fazenda pública",
  "3": "CAUTELARDEOFICIO decretou 3 cautelares de ofício contra a fazenda",
  "7": "SEMPRAZODOBRO(n) dobrou 7 prazos da fazenda pública",
  "8": "REPRESENTACONCILIA conciliou 8 acordos pela fazenda, transigiu e desistiu",
  "13": "SAQUEPEQUENOVALOR sacou 13 obrigações de pequeno valor sem alvará",
  "18": "UNIFORMIZATURMA reuniu 18 turmas do mesmo estado",
};

export const FRASES_DEDO_DURO_CF: Record<string, string> = {
  "5": "TODOSIGUAIS guardou 5 direitos: casa XI, sigilo XII, perigo XXV, tortura XLIII, pena XLVI e XLVII-a, preso LXIV, mandado coletivo LXX, ação popular LXXIII, gratuito LXXVI e LXXVII",
  "7": "TRABALHADOR protegeu 7 trabalhadores: salário VI, turno XIV, insalubre XXIII, creche XXV, sindicato XXVI, prazo XXIX",
  "8": "SINDICATO assegurou 8 dirigentes sindicais contra demissão, inciso VIII",
  "12": "NACIONALIDADE reconheceu 12 brasileiros: nascido I-c, naturalizado II-a, privativo §3º-II e VI",
  "37": "ADMINISTRAPUBLICA limitou 37 tetos XI, vencimentos XII e XIII, acumulação XVI-b, responsabilidade §6º e temporário §13",
  "38": "MANDATOELETIVO afastou 38 servidores eleitos, inciso V",
  "39": "SERVIDORPUBLICO remunerou 39 servidores, verba indenizatória §9º fora do teto",
  "40": "APOSENTADORIA aposentou 40 servidores: invalidez §1º-I, teto §2º, readaptação §4º-C, regime geral §13",
  "41": "ESTABILIDADE estabilizou 41 servidores, cargo extinto §3º em disponibilidade",
  "92": "ORGAOJUDICIARIO listou 92 órgãos do Judiciário, CNJ I-A e tribunais superiores II",
};

export const FRASES_DEDO_DURO_LEI_8429: Record<string, string> = {
  "1": "IMPROBIDADEDOLOSA puniu 1 improbidade só com dolo, vontade livre e consciente",
  "2": "AGENTEPUBLICO sujeitou 2 agentes transitórios sem remuneração à improbidade",
  "7": "REPRESENTAMP representou 7 improbidades ao Ministério Público",
  "8": "SUCESSORHERANCA cobrou 8 sucessores até o limite da herança",
  "9": "ENRIQUECIMENTO recebeu 9 vantagens indevidas: presente I, uso II, consultoria VIII",
  "11": "PRINCIPIOADMINISTRA violou 11 princípios: omitiu ato II, revelou segredo III, negou contas VI com dolo",
  "12": "SANCAOIMPROBIDADE sancionou 12 improbidades: enriquecimento I, princípio III",
  "13": "DECLARABENS declarou 13 bens e imposto de renda para tomar posse",
  "16": "INDISPONIBILIDADE bloqueou 16 bens, caução substitui §6º, agravo §9º",
  "17": "ACAOIMPROBIDADE propôs 17 ações de improbidade pelo Ministério Público",
};

export const FRASES_DEDO_DURO_LEI_10261: Record<string, string> = {
  "30": "REINTEGRACAO reintegrou 30 funcionários ao cargo por decisão judicial",
  "31": "REINTEGRARESSARCE ressarciu 31 reintegrações ao cargo ocupado",
  "57": "EXERCICIOFUNCIONARIO entrou em 57 exercícios do cargo",
  "60": "EXERCICIO30 entrou em exercício em 60 dias, trinta mais trinta ou exoneração",
  "75": "AFASTADESPORTO afastou 75 atletas sem prejuízo pelo Brasil e pelo Estado",
  "245": "RESPONSAPREJUIZO respondeu por 245 prejuízos à Fazenda, dolo ou culpa",
  "248": "INDENIZACAOFAZENDA pagou 248 indenizações à Fazenda Estadual",
  "256": "DEMISSAODINHEIRO demitiu 256 funcionários por aplicação indevida de dinheiros públicos, inciso IV",
  "257": "DEMISSAOBEM demitiu a bem do serviço 257 insubordinados e agressores, incisos IV e V",
  "259": "CASSAAPOSENTADORIA cassou 259 aposentadorias de inativos, inciso I",
  "261": "PRESCRICAOPUNIBILIDADE prescreveu 261 punibilidades, demissão em cinco anos inciso II",
  "266": "AFASTAPREVENTIVO afastou 266 servidores preventivamente até cento e oitenta dias, inciso I",
  "267-B": "RECONHECEFATOS reconheceu 267 fatos sem admitir culpa",
  "282": "ADVOGADODATIVO nomeou 282 advogados dativos ao acusado sem recursos",
  "283": "CINCOTESTEMUNHAS arrolou 283 testemunhas, até cinco por lado",
  "287": "TESTEMUNHASUBSTITUI substituiu 287 testemunhas não localizadas",
  "311": "INASSIDUIDADE defendeu 311 inassiduidades só com força maior ou coação",
  "314": "RECURSOSUSPENSIVO(n) suspendeu 314 recursos disciplinares",
  "321": "REVISAOJULGADA modificou 321 penas ou anulou o processo na revisão procedente",
};

/** Número do artigo, com milhar e sufixo: "Art. 1.026" → "1026", "Art. 267-B" → "267-B". */
function numeroDaReferencia(referencia: string): string {
  const m = normalizar(referencia).replace(/(\d)\.(\d{3})\b/g, "$1$2").match(/(\d+(?:-[a-z])?)/);
  return m?.[1] ? m[1].toUpperCase() : "";
}

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Frase preenchida do artigo, ou null (lacuna nomeada).
 * Casa a lei pela identidade (número/nome/apelido), nunca pelo nome
 * cru do PDF: "DECRETO-LEI Nº 2.848, DE 7 DE DEZEMBRO DE 1940" e
 * "CÓDIGO PENAL" são o mesmo Código Penal; o Código de Processo
 * Penal nunca casa. Artigo revogado não mostra frase preenchida.
 */
type EntradaFrase = { materia: string[]; materiaNome: string; leiCatalogo: string; frases: Record<string, string> };

/**
 * Frases por matéria + lei. Lei separada continua separada: a Lei
 * 9.099/1995 só casa dentro da matéria certa (civil ≠ penal), e
 * CPP ≠ CP ≠ CPC pelo casamento por identidade da lei.
 */
const ENTRADAS_FRASE: EntradaFrase[] = [
  { materia: ["penal"], materiaNome: "Direito Penal", leiCatalogo: "Código Penal (DL 2.848/1940)", frases: FRASES_DEDO_DURO_PENAL },
  { materia: ["processual penal", "processo penal"], materiaNome: "Direito Processual Penal", leiCatalogo: "Código de Processo Penal (DL 3.689/1941)", frases: FRASES_DEDO_DURO_CPP },
  { materia: ["processual penal", "processo penal"], materiaNome: "Direito Processual Penal", leiCatalogo: "Lei 9.099/1995", frases: FRASES_DEDO_DURO_JECRIM_9099 },
  { materia: ["processual civil", "processo civil"], materiaNome: "Direito Processual Civil", leiCatalogo: "Código de Processo Civil (Lei 13.105/2015)", frases: FRASES_DEDO_DURO_CPC },
  { materia: ["processual civil", "processo civil"], materiaNome: "Direito Processual Civil", leiCatalogo: "Lei 9.099/1995", frases: FRASES_DEDO_DURO_JECIVEL_9099 },
  { materia: ["processual civil", "processo civil"], materiaNome: "Direito Processual Civil", leiCatalogo: "Lei 12.153/2009", frases: FRASES_DEDO_DURO_JEFP_12153 },
  { materia: ["constitucional"], materiaNome: "Direito Constitucional", leiCatalogo: "Constituição Federal", frases: FRASES_DEDO_DURO_CF },
  { materia: ["administrativo"], materiaNome: "Direito Administrativo", leiCatalogo: "Lei 8.429/1992", frases: FRASES_DEDO_DURO_LEI_8429 },
  { materia: ["administrativo"], materiaNome: "Direito Administrativo", leiCatalogo: "Lei 10.261/1968", frases: FRASES_DEDO_DURO_LEI_10261 },
];

function entradaDaFrase(materia: string, lei: string): EntradaFrase | null {
  const m = normalizar(materia);
  for (const entrada of ENTRADAS_FRASE) {
    const materiaCasa = entrada.materia.some((nome) =>
      nome === "penal"
        ? m.includes("penal") && !m.includes("processual") && !m.includes("processo")
        : m.includes(nome),
    );
    if (materiaCasa && mesmaLei(entrada.leiCatalogo, lei)) return entrada;
  }
  return null;
}

export function fraseConferida(
  materia: string,
  lei: string,
  referencia: string,
  revogado = false,
): string | null {
  if (revogado) return null;
  const entrada = entradaDaFrase(materia, lei);
  if (!entrada) return null;
  return entrada.frases[numeroDaReferencia(referencia)] ?? null;
}

/* ---------- Alteração do dono: aparelho + nuvem da conta ---------- */

export type RegistroFraseDedoDuro = {
  frase: string;
  atualizadoEm: number;
  /** Lápide: restaurado pelo dono — impede a nuvem de ressuscitar. */
  apagado?: boolean;
};
export type MapaFraseDedoDuro = Record<string, RegistroFraseDedoDuro>;

const KEY = "concurseiro:frase-dedo-duro";
const EVENTO = "frase-dedo-duro:mudou";

/**
 * Chave estável: matéria + identidade da lei + artigo. O Código
 * Penal casa pela identidade em qualquer forma do nome salvo
 * (catálogo, apelido ou nome cru do PDF), para a alteração do dono
 * não se perder quando a forma do nome muda.
 */
export function chaveFraseDedoDuro(materia: string, lei: string, referencia: string): string {
  const entrada = entradaDaFrase(materia, lei);
  const identidade = entrada ? normalizar(entrada.leiCatalogo) : normalizar(lei);
  return `${normalizar(materia)}|${identidade}|${numeroDaReferencia(referencia) || normalizar(referencia)}`;
}

export function definirFraseDedoDuro(
  mapa: MapaFraseDedoDuro,
  chave: string,
  frase: string,
  agora: number = Date.now(),
): MapaFraseDedoDuro {
  return { ...mapa, [chave]: { frase: frase.trim(), atualizadoEm: agora } };
}

export function restaurarFraseDedoDuro(
  mapa: MapaFraseDedoDuro,
  chave: string,
  agora: number = Date.now(),
): MapaFraseDedoDuro {
  return { ...mapa, [chave]: { frase: "", atualizadoEm: agora, apagado: true } };
}

/** Funde aparelho e nuvem registro a registro: o mais novo manda. */
export function mesclarFraseDedoDuro(
  local: MapaFraseDedoDuro,
  remoto: MapaFraseDedoDuro,
): MapaFraseDedoDuro {
  const fundido: MapaFraseDedoDuro = { ...remoto };
  for (const [chave, registro] of Object.entries(local)) {
    const daNuvem = fundido[chave];
    if (!daNuvem || registro.atualizadoEm >= daNuvem.atualizadoEm) fundido[chave] = registro;
  }
  return fundido;
}

export function parseFraseDedoDuro(json: string | null): MapaFraseDedoDuro {
  if (!json) return {};
  try {
    const valor = JSON.parse(json) as unknown;
    if (!valor || typeof valor !== "object" || Array.isArray(valor)) return {};
    const mapa: MapaFraseDedoDuro = {};
    for (const [chave, registro] of Object.entries(valor)) {
      const r = registro as RegistroFraseDedoDuro;
      if (
        r &&
        typeof r === "object" &&
        typeof r.frase === "string" &&
        typeof r.atualizadoEm === "number"
      ) {
        mapa[chave] = r;
      }
    }
    return mapa;
  } catch {
    return {};
  }
}

export function lerFraseDedoDuro(): MapaFraseDedoDuro {
  if (typeof window === "undefined") return {};
  return parseFraseDedoDuro(window.localStorage.getItem(KEY));
}

function gravarFraseDedoDuro(mapa: MapaFraseDedoDuro): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(mapa));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(EVENTO));
  return true;
}

/** Salva a frase alterada. Retorna null, ou o problema. */
export function salvarFraseDedoDuro(chave: string, frase: string): string | null {
  if (!frase.trim()) return "Escreva a frase do dedo-duro antes de salvar.";
  if (!gravarFraseDedoDuro(definirFraseDedoDuro(lerFraseDedoDuro(), chave, frase)))
    return "Armazenamento do aparelho cheio — não salvou. Apague algo e tente de novo.";
  return null;
}

/** Restaura o padrão (volta a frase montada, ou a lacuna). */
export function apagarFraseDedoDuro(chave: string): boolean {
  return gravarFraseDedoDuro(restaurarFraseDedoDuro(lerFraseDedoDuro(), chave));
}

export function useFraseDedoDuro() {
  const [mapa, setMapa] = useState<MapaFraseDedoDuro>({});
  useEffect(() => {
    const ler = () =>
      setMapa(
        Object.fromEntries(
          Object.entries(lerFraseDedoDuro()).filter(([, r]) => !r.apagado && r.frase.trim()),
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

/**
 * Catálogo vivo das frases de lei para a área "Frases do dedo-duro"
 * (Revisar, 02/01/2027): derivado de ENTRADAS_FRASE, a mesma fonte
 * das faixas nos artigos/cards. Frase nova criada aqui entra na
 * área sozinha — nunca lista paralela.
 */
/**
 * Ordem dos 7 grupos do Top 7 Penal. Precisa ser lista explícita:
 * chave numérica de objeto em JS é ordenada sozinha em ordem
 * crescente, então a ordem escrita no registro acima não chega à
 * área — sem esta lista, Penal sai em ordem numérica, fora dos
 * grupos, e o 311-A cai no fim.
 */
export const ORDEM_ARTIGOS_PENAL_TOP7 = [
  "293", "294", "295", "296", "297", "298", "299", "300", "301", "302",
  "303", "304", "305", "339", "340", "341", "342", "343", "344", "345",
  "347", "312", "313", "314", "315", "316", "317", "311-A", "307", "308",
  "328", "329", "330", "331", "332", "333", "335", "336", "337", "357",
] as const;

export function catalogoFrasesLeis(): {
  materiaNome: string;
  leiCatalogo: string;
  /** Itens já na ordem de exibição (Top 7), nunca ordem de objeto. */
  itens: { artigo: string; frase: string }[];
}[] {
  return ENTRADAS_FRASE.map((e) => {
    const ordem =
      e.frases === FRASES_DEDO_DURO_PENAL
        ? [
            ...ORDEM_ARTIGOS_PENAL_TOP7.filter((a) => e.frases[a]),
            ...Object.keys(e.frases).filter(
              (a) => !(ORDEM_ARTIGOS_PENAL_TOP7 as readonly string[]).includes(a),
            ),
          ]
        : Object.keys(e.frases);
    return {
      materiaNome: e.materiaNome,
      leiCatalogo: e.leiCatalogo,
      itens: ordem.flatMap((artigo) =>
        e.frases[artigo] ? [{ artigo, frase: e.frases[artigo] }] : [],
      ),
    };
  });
}
