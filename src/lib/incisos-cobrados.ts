/**
 * Incisos cobrados — estrela dourada (MÓDULO DE INCISOS).
 *
 * Fonte: `~/workspace/goals/concurseiro-inteligente-study-app/hidden_files/top7/incisos-classificados.md`
 * (30 Nov 2026; 83 pares: 38 do v4 PC-BA + 45 da Fase 1 TJ SP/VUNESP).
 * Este módulo é SÓ dados + consulta; nada aqui renderiza estrela nenhuma.
 * A integração na tela de Leis está especificada no relatório de entrega
 * (não neste arquivo).
 *
 * Regras aplicadas (as do arquivo-fonte, sem inventar dado):
 * - SÓ entram as listas "Cobrados" de cada artigo. As listas "Só em
 *   distrator" NUNCA ganham estrela.
 * - As 3 promoções "por negação" do arquivo entram como cobradas:
 *   Lei 11.370/2009, art. 3º, VIII (inciso); CF, art. 226, § 2º e CP,
 *   art. 24, § 2º (parágrafos — ver `paragrafos`, abaixo).
 * - Parágrafo (§) NÃO é inciso: parágrafos cobrados ficam em `paragrafos`
 *   e NÃO entram na contagem de incisos. Inciso pendurado num parágrafo
 *   (ex.: "§ 3º, IV") É inciso e entra na contagem.
 *
 * Rótulos: algarismo romano do inciso ("V", "VII"); com o parágrafo quando
 * o inciso é de um parágrafo ("§ 3º, IV", "§ 1º, I"); com a alínea quando
 * a cobrança é da alínea ("I, a", "I, c"); "parágrafo único, I" para o
 * inciso I do parágrafo único (CF, art. 194).
 *
 * CONTAGENS REAIS (reconciliadas com as listas "Cobrados" do arquivo):
 * - 90 incisos distintos cobrados (o Resumo do arquivo diz 103 — divergência,
 *   ver abaixo; o número NÃO foi forçado).
 * - 39 artigos com pelo menos 1 inciso cobrado (o arquivo diz 46).
 * - 11 leis com pelo menos 1 inciso cobrado (o "26 leis" do arquivo é o
 *   total de leis CITADAS no arquivo, não de leis com inciso cobrado).
 *
 * Por que 90 e não 103 (divergência exata, por lote):
 * - v4-a (Pares 1–13): o Resumo diz 23; as listas "Cobrados" somam 11.
 *   Os v4 Pares 1, 2 e 3 NÃO aparecem em nenhuma seção do arquivo
 *   (grep por "v4 Par 1,", "v4 Par 2," e "v4 Par 3," retorna zero) — os
 *   12 incisos que faltam para 23 não estão no corpo do arquivo.
 * - v4-b (Pares 14–26): o Resumo diz 25; as listas "Cobrados" somam 28
 *   (excesso de 3; não dá para identificar quais 3, porque os arquivos
 *   parciais de extração citados no rodapé do arquivo-fonte
 *   — `incisos-v4-a.md` etc. — não existem na pasta `hidden_files/top7/`).
 * - v4-c (Pares 27–38): 13 = 13. f1-a (Pares 1–16): 0 = 0.
 *   f1-b (Pares 17–30): 28 = 28.
 * - f1-c (Pares 31–45): o Resumo diz 16; as listas "Cobrados" somam 12
 *   (faltam 4, sem identificação possível no corpo do arquivo).
 * - Bruto por lote: 11 + 28 + 13 + 0 + 28 + 12 = 92; menos as 2
 *   sobreposições contadas uma só vez (CF, art. 12, § 3º, IV e § 4º, I,
 *   cobrados no v4 Par 7 e na Fase 1 Par 19) = 90.
 * - Os itens de Dúvida 3, 23 e 24 do arquivo (CF, art. 5º, XXII; CF,
 *   art. 40, § 1º, I e II; CF, art. 41, § 1º, I e II) afirmam que esses
 *   5 incisos "foram contados como cobrados", mas NENHUM deles consta da
 *   lista "Cobrados" do seu artigo (XXII está em "Só em distrator" do
 *   art. 5º; arts. 40 e 41 trazem "Cobrados: nenhum inciso"). Pela regra
 *   "só as listas Cobrados", ficaram FORA. Mesmo somando os 5, o total
 *   seria 95 — ainda 8 abaixo dos 103 do Resumo.
 *
 * Decisão — os 2 incisos que aparecem nas duas seções:
 * - CPP, art. 394, § 1º, I: COBRADO. É gabarito na Fase 1 Par 35, Q68
 *   (variante a) e só distrator (verdadeiro) na Fase 1 Par 33, Q64
 *   (variante c, alt. D). A regra é "só em distrator nunca ganha
 *   estrela" — este NÃO está só em distrator, então entra ("§ 1º, I").
 * - Lei 13.146/2015, art. 9º, VII: COBRADO. O Resumo afirma que ele
 *   aparece nas duas seções, mas no corpo do arquivo ele consta SÓ na
 *   lista "Cobrados" (Fase 1 Par 45, Q87, original, gab. B); a seção do
 *   art. 9º traz "Só em distrator: nenhum" e nenhuma outra seção o cita
 *   como distrator. Mantido como cobrado ("VII"); a afirmação do Resumo
 *   não se confirma no corpo.
 *
 * Chaves de lei: usam os nomes exatos do campo `lei` de LEITURA_RESUMIDA
 * (`src/lib/leis-resumidas.ts`) quando a lei está na leitura. As 4 leis
 * com incisos cobrados que NÃO estão na leitura (11.370, 12.209, 7.210,
 * 8.069) usam a forma curta "Lei NNNN/AAAA", a mesma do campo `lei` de
 * `src/lib/existe-ou-inventado.ts` ("Lei 11.370/2009"). A consulta
 * normaliza o nome recebido (caixa, acento, "nº", espaços), então aceita
 * também o nome do cabeçalho do PDF que o LeiIntegral usa como
 * `baseLegal` (ex.: "CONSTITUIÇÃO FEDERAL", "CÓDIGO PENAL",
 * "LEI Nº 8.429/1992").
 *
 * O QUE FICOU DE FORA (artigos do arquivo SEM entrada de leitura no app,
 * conferido contra LEITURA_RESUMIDA no clone em 30 Nov 2026 — a estrela
 * destes artigos só poderá aparecer depois que a entrada for criada):
 * - Constituição Federal de 1988: arts. 1º, 3º, 14 e 194 (a leitura tem
 *   só 5, 6, 7, 8, 9, 10, 11, 12, 13, 37 a 41 e 92).
 * - Código Penal (DL 2.848/1940): arts. 7º, 28, 121 e 129 (a leitura tem
 *   293 a 305, 307, 308, 311-A, 312 a 317, 319, 320, 322, 324 a 327,
 *   328 a 333, 335 a 337, 339 a 347, 357 e 359 — o 296 está dentro de
 *   293 a 305).
 * - Código de Processo Penal (DL 3.689/1941): arts. 6º, 13, 226 e 243
 *   (a leitura tem 251 a 258, 261 a 267, 274, 351 a 372, 394 a 497,
 *   531, 533 a 537, 541 a 548 e 574 a 667 — 254, 394 e 397 estão dentro).
 * - Lei nº 8.429/1992 (Improbidade Administrativa): art. 12 (a leitura
 *   tem 9, 10, 11, 13, 16 e 23).
 * - Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP):
 *   art. 242 (a leitura tem 3, 60, 75 e 171 a 175).
 * - Lei 7.210/1984 (LEP): arts. 25 e 26 — lei sem nenhuma entrada.
 * - Lei 8.069/1990 (ECA): arts. 101 e 112 — lei sem nenhuma entrada.
 * - Lei 11.370/2009 (Lei Orgânica da PC-BA): arts. 3º, 8º, 19 e 90 —
 *   lei sem nenhuma entrada.
 * - Lei 12.209/2011: art. 7º — lei sem nenhuma entrada.
 * - Total: 23 dos 39 artigos com incisos cobrados estão sem leitura;
 *   16 já têm leitura (CF 5, 7, 12, 37; CP 296; CPC 311, 356, 505;
 *   CPP 254, 394, 397; Lei 8.429 9, 10, 11; Lei 10.261 75; Lei 13.146 9).
 * - Todas as 16 leis da PC-BA do arquivo (11.370, 14.133, 13.303, 6.677,
 *   12.209, 8.069, 10.826, 7.716, 12.850, 11.340, 9.807, 9.455, 7.210,
 *   7.492, 10.741, DUDH) não têm NENHUMA entrada em LEITURA_RESUMIDA.
 * - Outros artigos do arquivo sem entrada (sem inciso cobrado, só para
 *   registro): Lei 10.261 arts. 52, 57, 241 e 243; Lei 8.429 arts. 1º e
 *   2º; CPC art. 1.043 (a leitura de recursos vai só até 1.026); Normas
 *   da Corregedoria arts. 6º a 11, 13 e 80 a 86 e Res. TJSP 963/2025
 *   arts. 9º a 14 — as duas últimas LEIS têm entradas na leitura, mas só
 *   por tópico, sem número de artigo (por isso os artigos não entram).
 * - Os flags "na leitura resumida: SIM/NÃO" do arquivo-fonte conferem
 *   com o clone para todos os 39 artigos com incisos cobrados.
 */

/** Incisos e parágrafos cobrados de um artigo. */
export type IncisosDoArtigo = {
  /** Rótulos dos incisos cobrados (algarismos romanos; com "§ N, " quando o inciso é de um parágrafo; com ", a" quando a cobrança é da alínea). */
  incisos: string[];
  /**
   * Parágrafos cobrados SEM inciso. Só as 2 promoções por negação do
   * arquivo entram aqui (CF, art. 226, § 2º; CP, art. 24, § 2º) — os
   * demais "§§ cobrados" do arquivo não fazem parte deste módulo de
   * incisos e NÃO entram na contagem.
   */
  paragrafos: string[];
};

/**
 * Tabela de incisos cobrados: lei (nome canônico, ver cabeçalho) →
 * número do artigo → incisos/parágrafos cobrados.
 */
export const INCISOS_COBRADOS: Record<string, Record<number, IncisosDoArtigo>> = {
  "Constituição Federal de 1988": {
    1: { incisos: ["I"], paragrafos: [] },
    3: { incisos: ["III"], paragrafos: [] },
    5: {
      incisos: ["X", "XI", "XXXVIII", "XLV", "XLVII", "LXIV", "LXVIII", "LXIX", "LXX", "LXXIII", "LXXVII"],
      paragrafos: [],
    },
    7: { incisos: ["VI", "XIV", "XXIX"], paragrafos: [] },
    12: {
      incisos: ["I, c", "II, b", "§ 3º, IV", "§ 3º, V", "§ 3º, VII", "§ 4º, I"],
      paragrafos: [],
    },
    14: { incisos: ["§ 8º, II"], paragrafos: [] },
    37: { incisos: ["VI", "XI", "XIII", "XVII"], paragrafos: [] },
    194: { incisos: ["parágrafo único, I"], paragrafos: [] },
    // § 2º cobrado por negação (v4 Par 12, Q20) — parágrafo, não inciso.
    226: { incisos: [], paragrafos: ["§ 2º"] },
  },
  "Código Penal (DL 2.848/1940)": {
    7: { incisos: ["I, b", "I, c", "I, d"], paragrafos: [] },
    // § 2º cobrado por negação (v4 Par 13, Q25) — parágrafo, não inciso.
    24: { incisos: [], paragrafos: ["§ 2º"] },
    28: { incisos: ["I"], paragrafos: [] },
    // § 2º, VI revogado pela Lei 14.994/2024 (hoje art. 121-A); registrado como cobrado na forma histórica, como no arquivo-fonte.
    121: { incisos: ["§ 2º, VI"], paragrafos: [] },
    129: { incisos: ["§ 1º, IV", "§ 2º, I", "§ 2º, IV"], paragrafos: [] },
    296: { incisos: ["I", "II", "§ 1º, II"], paragrafos: [] },
  },
  "Código de Processo Civil (Lei 13.105/2015)": {
    311: { incisos: ["I", "IV"], paragrafos: [] },
    356: { incisos: ["II"], paragrafos: [] },
    505: { incisos: ["I"], paragrafos: [] },
  },
  "Código de Processo Penal (DL 3.689/1941)": {
    6: { incisos: ["I"], paragrafos: [] },
    13: { incisos: ["I", "II", "IV"], paragrafos: [] },
    226: { incisos: ["I", "II"], paragrafos: [] },
    243: { incisos: ["II"], paragrafos: [] },
    254: { incisos: ["II", "IV"], paragrafos: [] },
    // § 1º, I também aparece como distrator (verdadeiro) na Fase 1 Par 33, Q64 — mantido como cobrado porque é gabarito na Fase 1 Par 35, Q68.
    394: { incisos: ["§ 1º, I", "§ 1º, II"], paragrafos: [] },
    397: { incisos: ["I"], paragrafos: [] },
  },
  "Lei 7.210/1984": {
    25: { incisos: ["I", "II"], paragrafos: [] },
    26: { incisos: ["I"], paragrafos: [] },
  },
  "Lei 8.069/1990": {
    101: { incisos: ["VII", "IX"], paragrafos: [] },
    112: { incisos: ["I", "II", "IV", "VI"], paragrafos: [] },
  },
  "Lei nº 8.429/1992 (Improbidade Administrativa)": {
    9: { incisos: ["I"], paragrafos: [] },
    10: { incisos: ["V", "XII"], paragrafos: [] },
    11: { incisos: ["VI", "VII"], paragrafos: [] },
    12: { incisos: ["I"], paragrafos: [] },
  },
  "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)": {
    75: { incisos: ["§ 2º, I", "§ 2º, II"], paragrafos: [] },
    242: { incisos: ["II", "VII"], paragrafos: [] },
  },
  "Lei 11.370/2009": {
    // VIII cobrado por negação (v4 Par 6, Q60: a correta é "Divisibilidade" como resposta ao "NÃO apresenta um princípio").
    3: { incisos: ["VIII"], paragrafos: [] },
    8: { incisos: ["I", "II", "III", "IV"], paragrafos: [] },
    19: { incisos: ["V"], paragrafos: [] },
    90: { incisos: ["I, a", "II", "III", "IV", "V", "VI", "XXIII", "XXVI"], paragrafos: [] },
  },
  "Lei 12.209/2011": {
    7: { incisos: ["I"], paragrafos: [] },
  },
  "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)": {
    // VII também consta no Resumo do arquivo como "nas duas seções", mas no corpo só aparece como cobrado (Fase 1 Par 45, Q87) — ver cabeçalho.
    9: { incisos: ["VII"], paragrafos: [] },
  },
};

/** Normaliza um nome de lei para comparação (caixa, acentos, "nº", pontuação e espaços somem; tokens de 1 letra somem). */
function normalizarLei(nome: string): string {
  return nome
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((t) => t.length > 1)
    .join(" ");
}

/**
 * Apelidos aceitos por lei canônica: o nome de LEITURA_RESUMIDA, o nome do
 * cabeçalho do PDF (o que o LeiIntegral usa como `baseLegal`) e a forma
 * curta "Lei NNNN/AAAA". A consulta casa pelo nome normalizado exato ou,
 * quando o nome traz número e ano, pelo número da lei.
 */
const ALIAS_LEI: [string, string[]][] = [
  [
    "Constituição Federal de 1988",
    ["Constituição Federal de 1988", "Constituição Federal", "Constituição da República Federativa do Brasil", "CF/1988"],
  ],
  [
    "Código Penal (DL 2.848/1940)",
    ["Código Penal (DL 2.848/1940)", "Código Penal", "Decreto-Lei 2.848/1940", "DL 2.848/1940"],
  ],
  [
    "Código de Processo Civil (Lei 13.105/2015)",
    ["Código de Processo Civil (Lei 13.105/2015)", "Código de Processo Civil", "Lei 13.105/2015"],
  ],
  [
    "Código de Processo Penal (DL 3.689/1941)",
    ["Código de Processo Penal (DL 3.689/1941)", "Código de Processo Penal", "Decreto-Lei 3.689/1941"],
  ],
  ["Lei 7.210/1984", ["Lei 7.210/1984", "Lei nº 7.210/1984", "Lei de Execução Penal", "LEP"]],
  ["Lei 8.069/1990", ["Lei 8.069/1990", "Lei nº 8.069/1990", "Estatuto da Criança e do Adolescente", "ECA"]],
  [
    "Lei nº 8.429/1992 (Improbidade Administrativa)",
    ["Lei nº 8.429/1992 (Improbidade Administrativa)", "Lei 8.429/1992", "Lei nº 8.429/1992"],
  ],
  [
    "Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)",
    ["Lei nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis de SP)", "Lei 10.261/1968"],
  ],
  [
    "Lei 11.370/2009",
    ["Lei 11.370/2009", "Lei nº 11.370/2009", "Lei Estadual nº 11.370/2009", "Lei Orgânica da Polícia Civil do Estado da Bahia"],
  ],
  ["Lei 12.209/2011", ["Lei 12.209/2011", "Lei nº 12.209/2011"]],
  [
    "Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)",
    ["Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência)", "Lei 13.146/2015"],
  ],
];

const MAPA_ALIAS = new Map<string, string>();
for (const [canonico, apelidos] of ALIAS_LEI) {
  for (const apelido of apelidos) MAPA_ALIAS.set(normalizarLei(apelido), canonico);
}

/** Chave número/ano da lei ("84291992" para 8.429/1992), para casar nomes que trazem o número. */
const MAPA_NUMERO_LEI = new Map<string, string>();
for (const [canonico] of ALIAS_LEI) {
  const m = /(\d[\d.]*)\s*\/\s*(\d{4})/.exec(canonico);
  if (m) MAPA_NUMERO_LEI.set(`${m[1]!.replace(/\D/g, "")}${m[2]}`, canonico);
}

/** Resolve o nome recebido (leitura resumida, cabeçalho do PDF ou forma curta) para a chave canônica da tabela; `null` quando a lei não tem incisos cobrados. */
export function resolverLeiIncisos(lei: string): string | null {
  const normalizado = normalizarLei(lei);
  if (!normalizado) return null;
  const porApelido = MAPA_ALIAS.get(normalizado);
  if (porApelido) return porApelido;
  const m = /(\d[\d.]*)\s*\/\s*(\d{4})/.exec(lei);
  if (m) return MAPA_NUMERO_LEI.get(`${m[1]!.replace(/\D/g, "")}${m[2]}`) ?? null;
  return null;
}

function entradaDoArtigo(lei: string, numeroArtigo: number): IncisosDoArtigo | null {
  const canonico = resolverLeiIncisos(lei);
  if (!canonico) return null;
  return INCISOS_COBRADOS[canonico]?.[numeroArtigo] ?? null;
}

/**
 * Rótulos dos incisos cobrados de um artigo (algarismos romanos; com
 * "§ N, " quando o inciso é de um parágrafo; com ", a" quando a cobrança
 * é da alínea). Devolve `[]` quando a lei/artigo não tem inciso cobrado —
 * inclusive quando o artigo não tem entrada de leitura no app (nada a
 * estrelar; não improvisar).
 */
export function incisosCobradosDoArtigo(lei: string, numeroArtigo: number): string[] {
  return [...(entradaDoArtigo(lei, numeroArtigo)?.incisos ?? [])];
}

/**
 * Parágrafos cobrados SEM inciso de um artigo (só as 2 promoções por
 * negação: CF, art. 226, § 2º; CP, art. 24, § 2º). Devolve `[]` nos
 * demais casos.
 */
export function paragrafosCobradosDoArtigo(lei: string, numeroArtigo: number): string[] {
  return [...(entradaDoArtigo(lei, numeroArtigo)?.paragrafos ?? [])];
}

/** `true` quando o artigo tem pelo menos 1 inciso cobrado. */
export function temIncisosCobrados(lei: string, numeroArtigo: number): boolean {
  return incisosCobradosDoArtigo(lei, numeroArtigo).length > 0;
}

const RE_PARAGRAFO = /^§\s*(\d+)[º°]?/;
const RE_PARAGRAFO_UNICO = /^Parágrafo\s+único\b/;
const RE_INCISO = /^([IVXLCDM]{1,8})\s*[-–—]\s/;
const RE_ALINEA = /^([a-z])\)\s/;

/**
 * Para cada string de `paragrafos` (saída de `partirCorpo`, em
 * vademecum.ts), diz se ela carrega um inciso ou parágrafo cobrado — a
 * estrela dourada do parágrafo. Percorre em ordem rastreando o contexto
 * (§ corrente ou "parágrafo único") e o inciso corrente, porque
 * `partirCorpo` separa § e inciso em strings distintas. Rótulos
 * construídos: "V" (caput), "§ 3º, IV", "parágrafo único, I", "I, a".
 * Texto de continuação (sem marcador) e artigos sem inciso cobrado
 * devolvem `false` — nada a estrelar, sem improvisar.
 */
export function incisosCobradosPorParagrafo(
  lei: string,
  numeroArtigo: number,
  paragrafos: string[],
): boolean[] {
  const entrada = entradaDoArtigo(lei, numeroArtigo);
  if (!entrada) return paragrafos.map(() => false);
  return marcarParagrafosCobrados(entrada, paragrafos);
}

/**
 * Mesma marcação, com a entrada vinda de outra contagem (incisos
 * contados das questões da banca do estudo, ex.: FCC): rótulos
 * "XIV", "§ 3º, V", "I, i", "§ 1º", "parágrafo único".
 */
export function marcarParagrafosCobrados(
  entrada: IncisosDoArtigo,
  paragrafos: string[],
): boolean[] {
  const cobrados = new Set([...entrada.incisos, ...entrada.paragrafos]);
  if (cobrados.size === 0) return paragrafos.map(() => false);
  let contexto = "";
  let incisoCorrente = "";
  return paragrafos.map((bruto) => {
    const p = bruto.trim();
    const mPar = RE_PARAGRAFO.exec(p);
    if (mPar) {
      contexto = `§ ${mPar[1]}º`;
      incisoCorrente = "";
      return cobrados.has(contexto);
    }
    if (RE_PARAGRAFO_UNICO.test(p)) {
      contexto = "parágrafo único";
      incisoCorrente = "";
      return cobrados.has(contexto);
    }
    const mInc = RE_INCISO.exec(p);
    if (mInc) {
      const rotulo = contexto ? `${contexto}, ${mInc[1]}` : mInc[1]!;
      incisoCorrente = rotulo;
      return cobrados.has(rotulo);
    }
    const mAl = RE_ALINEA.exec(p);
    if (mAl && incisoCorrente) {
      return cobrados.has(`${incisoCorrente}, ${mAl[1]}`);
    }
    return false;
  });
}

/** Contagens reconciliadas com as listas "Cobrados" do arquivo-fonte: 90 incisos, 39 artigos, 11 leis. */
export function contarIncisosCobrados(): { incisos: number; artigos: number; leis: number } {
  let incisos = 0;
  let artigos = 0;
  for (const porArtigo of Object.values(INCISOS_COBRADOS)) {
    for (const entrada of Object.values(porArtigo)) {
      if (entrada.incisos.length > 0) {
        artigos += 1;
        incisos += entrada.incisos.length;
      }
    }
  }
  return { incisos, artigos, leis: Object.keys(INCISOS_COBRADOS).length };
}
