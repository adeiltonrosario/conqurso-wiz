import { useEffect, useState } from "react";
import { mesmaLei } from "./leis-resumidas";
import { numeroDaReferencia } from "./pergunta-mae";

/**
 * Frase do dedo-duro (desenho aprovado pelo dono em 01/01/2027):
 * faixa amarela sempre visível no cabeçalho do artigo, ao lado de
 * "Art. N" e das estrelas, em TODAS as leis/matérias de lei/bancas.
 * Padrão dele: nome formado das palavras do próprio artigo + verbo
 * de ação + número do artigo como quantidade + detalhe que decide
 * ("FAFASELO alterou 296 sinais da sexta parte").
 *
 * Preenchida só onde há frase montada (nesta entrega: os 40 artigos
 * do Top 7 de Direito Penal). Nas demais leis, espaço reservado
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
  "307": "AFAI atribuiu-se 307 identidades falsas, dizendo ser outro",
  "308": "USIDOAL usou 308 documentos de identidade alheios",
  "311-A": "UDISICE divulgou 311 conteúdos sigilosos de certame, funcionário mais um terço",
  "312": "FUPOAPDE desviou 312 dinheiros da posse do cargo, de 2 a 12 anos",
  "313": "Aprecaer apropriou-se de 313 dinheiros recebidos por erro",
  "314": "FUEXSOIN extraviou 314 livros oficiais da sua guarda",
  "315": "FUDIVEPU deu aplicação diversa a 315 verbas públicas, detenção de 1 a 3 meses",
  "316": "FUEXVAIN exigiu 316 vantagens indevidas — concussão",
  "317": "FUSOREVA solicitou e recebeu 317 vantagens indevidas — corrupção passiva",
  "328": "USUFUPU usurpou 328 funções públicas, com vantagem vira reclusão",
  "329": "OPREATOLE resistiu a 329 atos legais com violência e ameaça",
  "330": "DESORLE desobedeceu a 330 ordens legais",
  "331": "DESAFUPU desacatou 331 funcionários no exercício da função",
  "332": "SOEXCOVA vendeu 332 influências sobre funcionário público",
  "333": "OFPROVA ofereceu 333 vantagens ao funcionário — corrupção ativa",
  "335": "IMPEFRACON fraudou 335 concorrências e hastas públicas",
  "336": "RAINCOSE rasgou 336 editais e violou selos",
  "337": "SUINLIPRO subtraiu 337 livros e processos da custódia",
  "339": "DACAINO deu causa a 339 procedimentos contra inocente",
  "340": "PROACRI provocou 340 autoridades com crime inventado, sem apontar ninguém",
  "341": "ACUSI acusou-se de 341 crimes de outro",
  "342": "TEPEFACA calou a verdade em 342 depoimentos e perícias",
  "343": "DAOFPROVA comprou 343 depoimentos de testemunha e perito",
  "344": "COAVIO ameaçou 344 autoridades e partes do processo",
  "345": "FAJUPROMA fez justiça com as próprias 345 mãos, pretensão legítima",
  "347": "INOARLU inovou 347 lugares e coisas para induzir juiz e perito",
  "357": "SOREPREINJU recebeu 357 vantagens a pretexto de influir em juiz e jurado",
};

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
export function fraseConferida(
  materia: string,
  lei: string,
  referencia: string,
  revogado = false,
): string | null {
  if (revogado) return null;
  const m = normalizar(materia);
  if (!m.includes("penal") || m.includes("processual") || m.includes("processo")) return null;
  if (!mesmaLei("Código Penal (DL 2.848/1940)", lei)) return null;
  return FRASES_DEDO_DURO_PENAL[numeroDaReferencia(referencia)] ?? null;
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
  const identidade = mesmaLei("Código Penal (DL 2.848/1940)", lei)
    ? "codigo-penal"
    : normalizar(lei);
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
