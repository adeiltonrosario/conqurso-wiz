/**
 * Leis para ler dos estudos de outras bancas (ordem de Adeilton,
 * 19/12/2026): "Quando acessa o menu leis no curso da VUNESP de
 * escrevente mostra as leis para eu ler, mas nas outras bancas não
 * mostra" + "pegue mesmo esboço VUNESP e aplique outras bancas e
 * matérias — todas telas/matérias".
 *
 * Mesmo esboço do TJ SP: matéria de lei → lista de leis dela → tocar
 * abre os artigos para ler dentro do aplicativo (texto oficial do
 * Planalto, lido pelo mesmo caminho da tela Leis do TJ SP).
 * Lei estadual/local sem endereço oficial conferido entra só com o
 * título e o aviso honesto — link nunca é inventado.
 */
import textoRes850 from "./textos-tjsp/resolucao-850-2021.txt?raw";
import textoRes963 from "./textos-tjsp/resolucao-963-2025.txt?raw";
import textoRegimentoTjsp from "./textos-tjsp/regimento-interno-tjsp.txt?raw";



export type LeiParaLer = {
  titulo: string;
  /** Texto oficial para ler dentro do app; null = sem endereço conferido. */
  url: string | null;
  nota?: string;
  /** Nomes pelos quais o texto salvo pode estar chamado (casamento). */
  apelidos?: string[];
  /** Texto oficial embutido no aplicativo (PDF oficial do TJSP, 27/12/2026). */
  texto?: string;
};

const P = "https://www.planalto.gov.br/ccivil_03";
const lei = (arquivo: string) => `${P}/leis/${arquivo}.htm`;
const del = (arquivo: string) => `${P}/decreto-lei/${arquivo}.htm`;

const CF: LeiParaLer = {
  titulo: "Constituição da República Federativa do Brasil de 1988",
  url: `${P}/constituicao/constituicao.htm`,
};
const CP: LeiParaLer = {
  titulo: "Código Penal — Decreto-Lei nº 2.848/1940",
  url: del("del2848compilado"),
};
const CPP: LeiParaLer = {
  titulo: "Código de Processo Penal — Decreto-Lei nº 3.689/1941",
  url: del("del3689"),
};
const LEP: LeiParaLer = {
  titulo: "Lei de Execução Penal — Lei nº 7.210/1984",
  url: lei("l7210"),
};
const CLT: LeiParaLer = {
  titulo: "Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943",
  url: del("del5452compilado"),
};
const CC: LeiParaLer = {
  titulo: "Código Civil — Lei nº 10.406/2002",
  url: lei("l10406compilada"),
};
const CPC: LeiParaLer = {
  titulo: "Código de Processo Civil — Lei nº 13.105/2015",
  url: `${P}/_ato2015-2018/2015/lei/l13105.htm`,
};
const LEI_8112: LeiParaLer = {
  titulo: "Estatuto dos Servidores Públicos Federais — Lei nº 8.112/1990",
  url: lei("l8112cons"),
};
const LICITACOES: LeiParaLer = {
  titulo: "Lei de Licitações e Contratos — Lei nº 14.133/2021",
  url: `${P}/_ato2019-2022/2021/lei/l14133.htm`,
};
const IMPROBIDADE: LeiParaLer = {
  titulo: "Lei de Improbidade Administrativa — Lei nº 8.429/1992",
  url: lei("l8429"),
};
const PROCESSO_ADM: LeiParaLer = {
  titulo: "Processo Administrativo Federal — Lei nº 9.784/1999",
  url: lei("l9784"),
};
const DROGAS: LeiParaLer = { titulo: "Lei de Drogas — Lei nº 11.343/2006", url: lei("l11343") };
const ARMAS: LeiParaLer = {
  titulo: "Estatuto do Desarmamento — Lei nº 10.826/2003",
  url: lei("l10826"),
};
const ORG_CRIMINOSA: LeiParaLer = {
  titulo: "Organizações Criminosas — Lei nº 12.850/2013",
  url: lei("l12850"),
};
const ABUSO: LeiParaLer = {
  titulo: "Lei de Abuso de Autoridade — Lei nº 13.869/2019",
  url: lei("l13869"),
};
const HEDIONDOS: LeiParaLer = {
  titulo: "Lei dos Crimes Hediondos — Lei nº 8.072/1990",
  url: lei("l8072"),
};
const MARIA_PENHA: LeiParaLer = {
  titulo: "Lei Maria da Penha — Lei nº 11.340/2006",
  url: lei("l11340"),
};
const TORTURA: LeiParaLer = { titulo: "Crimes de Tortura — Lei nº 9.455/1997", url: lei("l9455") };
const ANTICORRUPCAO: LeiParaLer = {
  titulo: "Lei Anticorrupção — Lei nº 12.846/2013",
  url: lei("l12846"),
};
const LBI: LeiParaLer = {
  titulo: "Lei Brasileira de Inclusão — Lei nº 13.146/2015",
  url: lei("l13146"),
};
const ACESSIBILIDADE: LeiParaLer = {
  titulo: "Acessibilidade — Lei nº 10.098/2000",
  url: lei("l10098"),
};
const PACTO_SAO_JOSE: LeiParaLer = {
  titulo: "Pacto de São José da Costa Rica — Decreto nº 678/1992",
  url: `${P}/decreto/d0678.htm`,
};
const PREVIDENCIA: LeiParaLer = {
  titulo: "Planos de Benefícios da Previdência Social — Lei nº 8.213/1991",
  url: lei("l8213cons"),
};
const CTN: LeiParaLer = {
  titulo: "Código Tributário Nacional — Lei nº 5.172/1966",
  url: lei("l5172compilado"),
};
const JUIZADOS: LeiParaLer = {
  titulo: "Juizados Especiais Cíveis e Criminais — Lei nº 9.099/1995",
  url: lei("l9099"),
};
const JEFP: LeiParaLer = {
  titulo: "Juizados Especiais da Fazenda Pública — Lei nº 12.153/2009",
  url: lei("l12153"),
};
const PRISAO_TEMPORARIA: LeiParaLer = {
  titulo: "Prisão Temporária — Lei nº 7.960/1989",
  url: lei("l7960"),
};
const INTERCEPTACAO: LeiParaLer = {
  titulo: "Interceptação Telefônica — Lei nº 9.296/1996",
  url: lei("l9296"),
};
const ESTAB_FEDERAL: LeiParaLer = {
  titulo: "Estabelecimentos Penais Federais — Lei nº 11.671/2008",
  url: lei("l11671"),
};
/** Leis dos artigos contados FCC que faltavam no catálogo (23/12/2026):
 *  o artigo cobrado acendia na lista, mas a lei dele não abria. */
const PPP: LeiParaLer = {
  titulo: "Parceria Público-Privada — Lei nº 11.079/2004",
  url: `${P}/_ato2004-2006/2004/lei/l11079compilado.htm`,
};
const CONSORCIOS: LeiParaLer = {
  titulo: "Consórcios Públicos — Lei nº 11.107/2005",
  url: `${P}/_ato2004-2006/2005/lei/l11107.htm`,
};
const CONCESSOES: LeiParaLer = {
  titulo: "Concessões e Permissões de Serviços Públicos — Lei nº 8.987/1995",
  url: lei("l8987cons"),
};
const LOAS: LeiParaLer = {
  titulo: "Lei Orgânica da Assistência Social — Lei nº 8.742/1993",
  url: lei("l8742"),
};
const PASSE_LIVRE: LeiParaLer = {
  titulo: "Passe Livre Interestadual — Lei nº 8.899/1994",
  url: lei("l8899"),
};
const PIDCP: LeiParaLer = {
  titulo: "Pacto Internacional sobre Direitos Civis e Políticos — Decreto nº 592/1992",
  url: `${P}/decreto/1990-1994/d0592.htm`,
};
const SAO_SALVADOR: LeiParaLer = {
  titulo: "Protocolo de São Salvador — Decreto nº 3.321/1999",
  url: `${P}/decreto/d3321.htm`,
};
const ESTATUTO_ROMA: LeiParaLer = {
  titulo: "Estatuto de Roma do Tribunal Penal Internacional — Decreto nº 4.388/2002",
  url: `${P}/decreto/2002/d4388.htm`,
};
const IGUALDADE_RACIAL: LeiParaLer = {
  titulo: "Estatuto da Igualdade Racial — Lei nº 12.288/2010",
  url: `${P}/_ato2007-2010/2010/lei/l12288.htm`,
};
const RACISMO: LeiParaLer = {
  titulo: "Crimes de Preconceito de Raça ou de Cor — Lei nº 7.716/1989",
  url: lei("l7716"),
};
/**
 * Leis do TJ SP (VUNESP): sem elas no catálogo o texto da Lei
 * 10.261/1968 não abria e a completação das Normas da Corregedoria
 * nem começava — arts. 310, 315 e 420 fora do filtro (27/12/2026).
 * Só entram no estudo VUNESP: lei de outra banca não aparece.
 */
const ESTATUTO_SP: LeiParaLer = {
  titulo: "Estatuto dos Funcionários Públicos Civis de SP — Lei nº 10.261/1968",
  url: "https://www.al.sp.gov.br/repositorio/legislacao/lei/1968/lei-10261-28.10.1968.html",
  apelidos: ["estatuto dos funcionarios", "10261"],
};
const RES_850_TJSP: LeiParaLer = {
  titulo: "Resolução TJSP nº 850/2021 (teletrabalho)",
  url: "https://esaj.tjsp.jus.br/gcn-frontend-vue/legislacao/find/196070",
  texto: textoRes850,
  apelidos: ["850/2021", "resolucao 850", "teletrabalho"],
};
const RES_963_TJSP: LeiParaLer = {
  titulo: "Resolução TJSP nº 963/2025 (eproc)",
  url: "https://esaj.tjsp.jus.br/gcn-frontend-vue/legislacao/find/229313",
  texto: textoRes963,
  apelidos: ["963/2025", "resolucao 963", "eproc"],
};
const REGIMENTO_TJSP: LeiParaLer = {
  titulo: "Regimento Interno do Tribunal de Justiça de São Paulo",
  url: "https://www.tjsp.jus.br/download/portal/biblioteca/biblioteca/legislacao/regimentointernotjsp.pdf",
  texto: textoRegimentoTjsp,
  apelidos: ["regimento interno do tjsp", "regimento interno do tribunal de justica"],
};
const NORMAS_CGJ: LeiParaLer = {
  titulo: "Normas da Corregedoria Geral da Justiça (TJSP) — Tomo I",
  url: "https://www.tjsp.jus.br/Corregedoria/Comunicados/NSCGJTomoICompleta",
  apelidos: [
    "normas da corregedoria",
    "normas de servico",
    "corregedoria geral da justica",
    "nscgj",
  ],
};

function semLink(titulo: string, nota: string): LeiParaLer {
  return { titulo, url: null, nota };
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/**
 * Leis para ler de uma matéria jurídica, pelo nome dela — o mesmo
 * esboço em qualquer banca/cargo. Matéria sem lei catalogada devolve
 * lista vazia e a tela mostra o aviso honesto, sem inventar.
 */
export function leisDaMateriaEstudo(materia: string, banca?: string): LeiParaLer[] {
  const m = norm(materia);
  const vunesp = (banca ?? "").trim().toUpperCase() === "VUNESP";
  if (m.includes("execucao penal")) return [LEP, ESTAB_FEDERAL, CP];
  if (m.includes("processual penal") || m.includes("processo penal"))
    return [CPP, PRISAO_TEMPORARIA, INTERCEPTACAO, JUIZADOS];
  if (m.includes("legislacao especial"))
    return [ANTICORRUPCAO, ORG_CRIMINOSA, ARMAS, DROGAS, ABUSO, HEDIONDOS];
  if (m.includes("direito penal") || m === "penal")
    return [CP, DROGAS, ARMAS, ORG_CRIMINOSA, ABUSO, HEDIONDOS, MARIA_PENHA, TORTURA];
  if (m.includes("processual do trabalho") || m.includes("processo do trabalho"))
    return [CLT, CPC];
  if (m.includes("direito do trabalho") || m.includes("trabalhista")) return [CLT, CF];
  // Dentro da matéria, fora do código: CPC, Lei 9.099 e Lei 12.153 são
  // leis separadas da mesma matéria (edital TJ SP Escrevente).
  if (m.includes("processual civil") || m.includes("processo civil"))
    return [CPC, JUIZADOS, JEFP];
  if (m.includes("direito civil")) return [CC];
  if (m.includes("constitucional")) return [CF];
  if (m.includes("relacoes etnico") || m.includes("igualdade racial"))
    return [
      CF,
      IGUALDADE_RACIAL,
      RACISMO,
      MARIA_PENHA,
      semLink(
        "Constituição do Estado da Bahia — Capítulo XXIII, Do Negro",
        "Texto estadual: leia pelo site oficial da Assembleia Legislativa da Bahia.",
      ),
      semLink(
        "Estatuto da Igualdade Racial da Bahia — Lei estadual nº 13.182/2014",
        "Texto estadual: leia pelo site oficial da Assembleia Legislativa da Bahia.",
      ),
    ];
  if (m.includes("administrativo"))
    return vunesp
      ? [ESTATUTO_SP, IMPROBIDADE, CF, LEI_8112, LICITACOES, PROCESSO_ADM, PPP, CONSORCIOS, CONCESSOES, ABUSO]
      : [CF, LEI_8112, LICITACOES, IMPROBIDADE, PROCESSO_ADM, PPP, CONSORCIOS, CONCESSOES, ABUSO];
  if (m.includes("legislacao interna"))
    return vunesp
      ? [NORMAS_CGJ, RES_963_TJSP, RES_850_TJSP, REGIMENTO_TJSP]
      : [
          LEI_8112,
          CF,
          semLink(
            "Regimento Interno do tribunal deste edital",
            "Norma local do tribunal: leia pelo site oficial do TRT do seu edital.",
          ),
        ];
  if (m.includes("legislacao estadual") || m.includes("legislacao de pernambuco"))
    return [
      semLink(
        "Constituição do Estado de Pernambuco",
        "Texto estadual: leia pelo site oficial da Assembleia Legislativa de PE.",
      ),
      semLink(
        "Estatuto do Servidor de PE — Lei nº 6.123/1968",
        "Texto estadual: leia pelo site oficial da Assembleia Legislativa de PE.",
      ),
      semLink(
        "Estatuto do Policial Civil de PE — Lei nº 6.425/1972",
        "Texto estadual: leia pelo site oficial da Assembleia Legislativa de PE.",
      ),
      semLink(
        "Código Penitenciário de PE e PCCV — Lei Complementar nº 150/2009",
        "Texto estadual: leia pelo site oficial da Assembleia Legislativa de PE.",
      ),
    ];
  if (m.includes("etica"))
    return [
      semLink(
        "Código de Ética dos Servidores de PE — Decreto nº 46.852/2018",
        "Texto estadual: leia pelo site oficial do Governo de Pernambuco.",
      ),
      CF,
    ];
  if (m.includes("pessoa com deficiencia") || m.includes("deficiencia"))
    return [LBI, ACESSIBILIDADE, PASSE_LIVRE, CF];
  if (m.includes("direitos humanos"))
    return [CF, PACTO_SAO_JOSE, PIDCP, SAO_SALVADOR, ESTATUTO_ROMA];
  if (m.includes("previdenciario") || m.includes("previdencia"))
    return [PREVIDENCIA, LOAS, CF];
  if (m.includes("tributario")) return [CTN, CF];
  if (m.includes("regimento interno") || m === "legislacao" || m.includes("legislacao"))
    return [
      LEI_8112,
      CF,
      semLink(
        "Regimento Interno do tribunal deste edital",
        "Norma local do tribunal: leia pelo site oficial do TRT do seu edital.",
      ),
    ];
  if (m.includes("direito")) return [CF];
  return [];
}

export type LeiSelecionavel = {
  id: string;
  titulo: string;
  url: string;
  anexo?: string | undefined;
};

const numeroDaLei = (texto: string) => {
  const m = /(\d{1,2})\.(\d{3})\b/.exec(texto);
  return m ? `${m[1]}${m[2]}` : "";
};

/**
 * Processual Civil (TJ SP): as leis salvas do edital mandam; o catálogo
 * oficial só completa a que falta (defeito 25/12/2026: só a Lei 9.099
 * estava salva/selecionável e o CPC não aparecia). Nada do dado salvo é
 * alterado ou duplicado — lei já presente pelo número fica como está.
 */
export function leisProcessualCivilComCatalogo<T extends LeiSelecionavel>(
  salvas: T[],
): (T | LeiSelecionavel)[] {
  const presentes = new Set(
    salvas.flatMap((l) => [numeroDaLei(l.titulo), numeroDaLei(l.anexo ?? ""), numeroDaLei(l.url)]),
  );
  const faltantes = [CPC, JUIZADOS, JEFP]
    .filter((l) => !presentes.has(numeroDaLei(l.titulo)))
    .map((l) => ({
      id: `catalogo-${numeroDaLei(l.titulo)}`,
      titulo: l.titulo,
      url: l.url ?? "",
    }));
  return [...salvas, ...faltantes];
}

export type OpcaoSeletorLei = {
  valor: string;
  titulo: string;
  tipo: "salva" | "catalogo";
  url?: string;
  texto?: string;
  chars?: number;
  daMateria: boolean;
};

const numeroLeiTexto = (texto: string) => {
  const m = /(\d{1,3})\.(\d{3})\b/.exec(texto) ?? /\bl(\d{4,5})\.htm/i.exec(texto);
  return m ? `${m[1]}${m[2] ?? ""}`.replace(/^0+/, "") : "";
};

/**
 * Nome canônico para casar lei salva com o catálogo: apelido oficial da
 * mesma lei vira o mesmo nome. "Constituição Federal de 1988" (salva) e
 * "Constituição da República Federativa do Brasil de 1988" (catálogo)
 * não se contêm uma na outra — sem o apelido a completação nem começava
 * e o art. 37 ficou fora do filtro Constitucional (27/12/2026).
 * Constituição estadual NÃO casa: só os apelidos exatos abaixo.
 */
function nomeCanonicoLei(texto: string) {
  return norm(texto)
    .replace(/\bconstituicao da republica federativa do brasil\b/g, "constituicao federal")
    .replace(/\bcf\s*\/\s*88\b/g, "constituicao federal")
    .replace(/\bde\s+(19|20)\d{2}\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function mesmaLeiSalva(tituloCatalogo: string, nomeSalvo: string, apelidos: string[] = []) {
  const nCat = numeroLeiTexto(tituloCatalogo);
  const nSalva = numeroLeiTexto(nomeSalvo);
  if (nCat && nSalva) return nCat === nSalva;
  const a = nomeCanonicoLei(tituloCatalogo);
  const b = nomeCanonicoLei(nomeSalvo);
  if (apelidos.some((apelido) => b.includes(norm(apelido)))) return true;
  return b.length > 4 && (a === b || a.includes(b) || b.includes(a));
}

/**
 * Opções do seletor "Lei salva" da tela Leis: as leis da matéria vêm
 * primeiro, na ordem do catálogo oficial, usando a versão salva quando
 * ela existe e completando com o texto oficial a que falta (defeito
 * 25/12/2026: em Processual Civil o seletor listava 9.099 e 12.153
 * salvas, mas nenhum CPC). As demais leis salvas seguem depois, sem
 * duplicar a que o catálogo já representou.
 */
export function opcoesSeletorLei(
  materia: string,
  salvas: { nome: string; chars?: number | undefined; daMateria?: boolean | undefined }[],
  banca?: string,
): OpcaoSeletorLei[] {
  const catalogo = leisDaMateriaEstudo(materia, banca).filter((l) => l.url || l.texto);
  const usadas = new Set<string>();
  const daMateria: OpcaoSeletorLei[] = catalogo.map((lei) => {
    const salva = salvas.find(
      (s) => !usadas.has(s.nome) && mesmaLeiSalva(lei.titulo, s.nome, lei.apelidos),
    );
    if (salva) {
      usadas.add(salva.nome);
      return {
        valor: salva.nome,
        titulo: salva.nome,
        tipo: "salva" as const,
        ...(salva.chars !== undefined ? { chars: salva.chars } : {}),
        daMateria: true,
      };
    }
    return {
      valor: `catalogo:${lei.url ?? lei.titulo}`,
      titulo: lei.titulo,
      tipo: "catalogo" as const,
      url: lei.url ?? "",
      ...(lei.texto ? { texto: lei.texto } : {}),
      daMateria: true,
    };
  });
  const outras = salvas
    .filter((s) => !usadas.has(s.nome))
    .map((s) => ({
      valor: s.nome,
      titulo: s.nome,
      tipo: "salva" as const,
      ...(s.chars !== undefined ? { chars: s.chars } : {}),
      daMateria: !!s.daMateria,
    }));
  return [...daMateria, ...outras];
}

/**
 * Lei salva correspondente à lei aberta pelo link — só a MESMA lei
 * (anexo, número ou título). Sem correspondência, null: o fallback do
 * link nunca cai na primeira lei salva da matéria (defeito
 * 25/12/2026: abrir o CPC mostrava a Lei 9.099 salva).
 */
export function leiSalvaCorrespondente(
  lei: { titulo: string; url?: string | undefined; anexo?: string | undefined },
  salvas: { nome: string }[],
): string | null {
  const anexo = (lei.anexo ?? "").trim();
  if (anexo && salvas.some((s) => s.nome === anexo)) return anexo;
  const numero = numeroLeiTexto(lei.titulo) || numeroLeiTexto(lei.url ?? "");
  const achada = salvas.find((s) => {
    if (numero && numeroLeiTexto(s.nome) === numero) return true;
    return mesmaLeiSalva(lei.titulo, s.nome);
  });
  return achada?.nome ?? null;
}

/**
 * Lei do catálogo oficial correspondente à lei aberta, para completar
 * artigo do Top 7 ausente no texto salvo. Casa por número OU pelo nome:
 * o texto salvo do CPP chama-se só "Código de Processo Penal", sem
 * "3.689" — casando só por número a completação nem começava e os
 * arts. 396 e 654 ficaram fora do filtro (27/12/2026). Classe inteira:
 * qualquer código salvo só pelo nome (CP, CPP, CLT, CC, CPC).
 */
export function leiDoCatalogoParaCompletar(materia: string, identidade: string, banca?: string) {
  const catalogo = leisDaMateriaEstudo(materia, banca).find(
    (l) => l.url && mesmaLeiSalva(l.titulo, identidade, l.apelidos),
  );
  if (!catalogo?.url) return null;
  const numero = numeroLeiTexto(catalogo.titulo) || numeroLeiTexto(identidade);
  // Ano vem de "/1988" ou de "de 1988" (Constituição, sem barra).
  const ano = Number(/(?:\/|\bde\s+)(\d{4})\b/.exec(catalogo.titulo)?.[1] ?? 0);
  return { titulo: catalogo.titulo, url: catalogo.url, numero, ano };
}
