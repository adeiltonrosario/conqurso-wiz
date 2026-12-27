/**
 * Busca o texto de uma lei a partir de um endereço (URL) público, sem gastar IA.
 * A página é baixada no servidor e convertida em texto simples, pronto para o
 * mesmo reconhecimento de artigos usado no texto colado (lerVadeMecum).
 */
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { baixarPagina, htmlParaTexto, urlSchema } from "./html-texto";
import { consolidarTexto, removerTachados } from "./legislacao-consolidar";

export { htmlParaTexto };

function tituloDaLei(texto: string) {
  const m = texto.match(
    /(LEI\s+(COMPLEMENTAR\s+)?N[º°.\s]*\s*[\d.]+[^\n]{0,60}|DECRETO[- ]LEI\s+N[º°.\s]*\s*[\d.]+[^\n]{0,60}|C[ÓO]DIGO\s+[A-ZÇÃÕÁÉÍÓÚ ]{3,60}|CONSTITUI[ÇC][ÃA]O[^\n]{0,60})/i,
  );
  return (m?.[0] ?? "").replace(/\s+/g, " ").trim();
}

/** Ano das leis clássicas que ficam em /ccivil_03/leis/ (sem ano no endereço). */
const ANOS: Record<string, number> = {
  "9099": 1995, "10826": 2003, "8112": 1990, "8666": 1993, "8069": 1990, "8078": 1990,
  "8429": 1992, "9455": 1997, "9605": 1998, "9784": 1999, "10406": 2002, "10741": 2003,
  "2848": 1940, "3689": 1941, "7210": 1984, "8072": 1990, "11343": 2006, "11340": 2006,
  "12850": 2013, "13869": 2019, "9503": 1997, "4898": 1965, "7716": 1989, "9613": 1998,
  "12846": 2013, "12527": 2011, "13105": 2015, "5869": 1973, "8137": 1990, "9296": 1996,
  "10257": 2001, "13146": 2015, "8935": 1994, "6015": 1973, "5172": 1966, "3365": 1941,
  "13964": 2019, "14133": 2021, "13709": 2018, "10520": 2002, "7347": 1985, "4657": 1942,
  "11079": 2004, "12153": 2009, "11107": 2005, "8987": 1995, "8742": 1993, "8899": 1994, "12288": 2010,
  "592": 1992, "3321": 1999, "4388": 2002, "678": 1992,
};

/** Endereço do Planalto → URN oficial do LexML. */
export function urnDoPlanalto(url: string): string | null {
  if (!/planalto\.gov\.br/i.test(url)) return null;
  const arq = /\/([a-z-]+?)(\d+)[^/]*\.htm/i.exec(url);
  if (!arq) return null;
  const pref = arq[1]!.toLowerCase();
  const num = String(Number(arq[2]));
  let tipo = "lei";
  if (pref.startsWith("lcp")) tipo = "lei.complementar";
  else if (pref.startsWith("del")) tipo = "decreto.lei";
  else if (pref.startsWith("d")) tipo = "decreto";
  else if (pref !== "l") return null;
  const ano = Number(/\/(\d{4})\//.exec(url)?.[1]) || ANOS[num];
  if (!ano) return null;
  return `urn:lex:br:federal:${tipo}:${ano};${num}`;
}

/** Busca o mesmo texto no espelho oficial do Senado (via LexML). */
async function baixarPeloSenado(url: string) {
  const urn = urnDoPlanalto(url);
  if (!urn) return null;
  const lex = await baixarPagina(`https://www.lexml.gov.br/urn/${urn}`);
  if (!lex.html) return null;
  const pub = /https?:\/\/legis\.senado\.leg\.br\/norma\/\d+\/publicacao\/\d+/i.exec(lex.html)?.[0];
  if (!pub) return null;
  const r = await baixarPagina(pub.replace(/^http:/, "https:"));
  return r.html ?? null;
}

const bloqueado = (html: string) => /Acesso Negado|requisi[çc][ãa]o foi bloqueada/i.test(html.slice(0, 3000));

async function baixar(url: string) {
  let r: { html?: string; erro?: string };
  try {
    r = await baixarPagina(url);
  } catch {
    r = { erro: "" };
  }
  if (r.html && !bloqueado(r.html)) return { html: r.html };
  const espelho = await baixarPeloSenado(url).catch(() => null);
  if (espelho) return { html: espelho };
  if (r.html) return { erro: "O site do Planalto bloqueou a leitura automática e não achei a lei no espelho oficial do Senado." };
  return { erro: r.erro ?? "" };
}

/** Baixa uma URL informada pelo candidato e devolve o texto da lei. */
export const buscarLeiPorUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) =>
    z
      .object({
        url: urlSchema,
        // Artigos cobrados revogados depois da prova (ex.: art. 108
        // das Normas da Corregedoria): o tachado oficial deles fica,
        // senão a completação do Top 7 nunca os traz (27/12/2026).
        manterRevogados: z
          .array(z.string().trim().regex(/^\d+(-[A-Z])?$/))
          .max(200)
          .optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    let r: Awaited<ReturnType<typeof baixar>>;
    try {
      r = await baixar(data.url);
    } catch {
      r = { erro: "" };
    }
    if ("erro" in r)
      return {
        ok: false as const,
        erro:
          r.erro ||
          "Não foi possível acessar o conteúdo da legislação. Verifique o endereço eletrônico ou tente novamente.",
      };
    const manter = new Set(data.manterRevogados ?? []);
    const { html, tachados } = removerTachados(r.html!, manter);
    const bruto = htmlParaTexto(html);
    if (bruto.length < 200) {
      return {
        ok: false as const,
        erro: "Não foi possível acessar o conteúdo da legislação. Verifique o endereço eletrônico ou tente novamente.",
      };
    }
    const inicio = bruto.search(/^(LEI|DECRETO|C[ÓO]DIGO|CONSTITUI)/m);
    const { texto, relatorio } = consolidarTexto(
      inicio > 0 ? bruto.slice(inicio) : bruto,
      tachados,
      manter,
    );
    if (!relatorio.artigosImportados) {
      return {
        ok: false as const,
        erro: "Não foi possível identificar com segurança a estrutura dos artigos. A importação automática foi interrompida para evitar erros no texto legal.",
      };
    }
    return {
      ok: true as const,
      titulo: tituloDaLei(texto),
      texto,
      chars: texto.length,
      url: data.url,
      relatorio,
      consultadoEm: new Date().toISOString(),
    };
  });

const ERAS: [number, number][] = [
  [1995, 1998],
  [1999, 2002],
  [2004, 2006],
  [2007, 2010],
  [2011, 2014],
  [2015, 2018],
  [2019, 2022],
  [2023, 2026],
];

/** Endereços prováveis da lei no site do Planalto. */
export function candidatosPlanalto(numero: string, ano: number, complementar: boolean) {
  const n = numero.replace(/\D/g, "");
  const base = "https://www.planalto.gov.br/ccivil_03";
  const arq = complementar ? `lcp${n}` : `l${n}`;
  const urls: string[] = [];
  const era = ERAS.find(([de, ate]) => ano >= de && ano <= ate);
  if (era) {
    const pasta = complementar ? "lcp" : "lei";
    urls.push(`${base}/_ato${era[0]}-${era[1]}/${ano}/${pasta}/${arq}.htm`);
  }
  urls.push(`${base}/leis/${complementar ? "lcp" : ""}${complementar ? `/lcp${n}` : `l${n}`}.htm`);
  urls.push(`${base}/leis/${arq}.htm`);
  urls.push(`${base}/leis/${arq.toUpperCase()}.htm`);
  // Decreto-lei (CP, CPP, CLT): endereço próprio, sem ele a via oficial
  // por número/ano nunca abria o código (27/12/2026).
  if (!complementar) urls.push(`${base}/decreto-lei/del${n}.htm`);
  return [...new Set(urls)];
}

/** Tenta achar a lei oficial no Planalto pelo número e ano. */
export const buscarLeiOficial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) =>
    z
      .object({
        numero: z.string().trim().min(1).max(20),
        ano: z.number().int().min(1900).max(2100),
        complementar: z.boolean().optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const urls = candidatosPlanalto(data.numero, data.ano, data.complementar ?? false);
    for (const url of urls) {
      try {
        const r = await baixar(url);
        if ("erro" in r) continue;
        const texto = htmlParaTexto(r.html!);
        if (texto.length > 500 && /Art\.?\s*1/i.test(texto)) {
          return {
            ok: true as const,
            titulo: tituloDaLei(texto),
            texto,
            chars: texto.length,
            url,
          };
        }
      } catch {
        // tenta o próximo endereço
      }
    }
    return {
      ok: false as const,
      erro: "Não encontrei essa lei automaticamente. Cole o link da lei no campo acima.",
    };
  });
