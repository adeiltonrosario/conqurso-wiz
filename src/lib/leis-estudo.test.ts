import { describe, expect, it } from "vitest";
import { leisDaMateriaEstudo, leisProcessualCivilComCatalogo } from "./leis-estudo";

describe("leis para ler das outras bancas — mesmo esboço VUNESP", () => {
  it("Cebraspe: Penal, CPP, Constitucional, Administrativo e Execução têm lei para ler", () => {
    expect(leisDaMateriaEstudo("Direito Penal")[0]?.titulo).toContain("Código Penal");
    expect(leisDaMateriaEstudo("Direito Processual Penal")[0]?.titulo).toContain(
      "Código de Processo Penal",
    );
    expect(leisDaMateriaEstudo("Direito Constitucional")[0]?.titulo).toContain("Constituição");
    expect(leisDaMateriaEstudo("Execução Penal")[0]?.titulo).toContain("Execução Penal");
    expect(leisDaMateriaEstudo("Direito Administrativo").length).toBeGreaterThan(2);
    for (const materia of ["Direito Penal", "Execução Penal", "Legislação Especial"]) {
      expect(leisDaMateriaEstudo(materia).every((l) => l.url?.startsWith("https://"))).toBe(true);
    }
  });

  it("FCC/TRT: Trabalho, Civil e Processo Civil têm lei para ler", () => {
    expect(leisDaMateriaEstudo("Direito do Trabalho")[0]?.titulo).toContain("Trabalho");
    expect(leisDaMateriaEstudo("Direito Processual do Trabalho")[0]?.titulo).toContain("Trabalho");
    expect(leisDaMateriaEstudo("Direito Civil")[0]?.titulo).toContain("Código Civil");
    expect(leisDaMateriaEstudo("Direito Processual Civil")[0]?.titulo).toContain(
      "Código de Processo Civil",
    );
    expect(leisDaMateriaEstudo("Legislação").length).toBeGreaterThan(0);
    expect(leisDaMateriaEstudo("Direitos da Pessoa com Deficiência")[0]?.titulo).toContain(
      "Inclusão",
    );
  });

  it("FCC: leis dos artigos contados abrem (PPP, LOAS, passe livre, tratados, étnico-racial)", () => {
    const adm = leisDaMateriaEstudo("Direito Administrativo").map((l) => l.titulo);
    expect(adm.some((t) => t.includes("11.079/2004"))).toBe(true);
    expect(adm.some((t) => t.includes("11.107/2005"))).toBe(true);
    expect(adm.some((t) => t.includes("8.987/1995"))).toBe(true);
    expect(
      leisDaMateriaEstudo("Direito Previdenciário").some((l) => l.titulo.includes("8.742/1993")),
    ).toBe(true);
    expect(
      leisDaMateriaEstudo("Direitos da Pessoa com Deficiência").some((l) =>
        l.titulo.includes("8.899/1994"),
      ),
    ).toBe(true);
    const dh = leisDaMateriaEstudo("Direitos Humanos").map((l) => l.titulo);
    expect(dh.some((t) => t.includes("Pacto Internacional sobre Direitos Civis e Políticos"))).toBe(true);
    expect(dh.some((t) => t.includes("Protocolo de São Salvador"))).toBe(true);
    expect(dh.some((t) => t.includes("Estatuto de Roma"))).toBe(true);
    const etnico = leisDaMateriaEstudo(
      "Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero",
    );
    expect(etnico.length).toBeGreaterThan(0);
    expect(etnico.some((l) => l.titulo.includes("12.288/2010") && l.url?.startsWith("https://"))).toBe(true);
    // Lei baiana estadual: título e aviso, sem link inventado.
    expect(etnico.filter((l) => l.titulo.includes("Bahia")).every((l) => l.url === null && l.nota)).toBe(true);
  });

  it("Processual Civil: CPC, Lei 9.099 e Lei 12.153 separadas; catálogo completa a que falta", () => {
    const titulos = leisDaMateriaEstudo("Direito Processual Civil").map((l) => l.titulo);
    expect(titulos.some((t) => t.includes("13.105/2015"))).toBe(true);
    expect(titulos.some((t) => t.includes("9.099/1995"))).toBe(true);
    expect(titulos.some((t) => t.includes("12.153/2009"))).toBe(true);
    // Só a 9.099 salva: CPC e JEFP entram do catálogo, sem duplicar a salva.
    const salvas = [
      {
        id: "salva-9099",
        titulo: "Lei n.º 9.099/95",
        url: "acervo:lei-9099",
        anexo: "Lei n.º 9.099/95",
      },
    ];
    const leis = leisProcessualCivilComCatalogo(salvas);
    expect(leis).toHaveLength(3);
    expect(leis[0]).toBe(salvas[0]);
    expect(leis.some((l) => l.titulo.includes("13.105/2015") && l.url.includes("planalto"))).toBe(
      true,
    );
    expect(leis.some((l) => l.titulo.includes("12.153/2009"))).toBe(true);
    // CPC já salvo não duplica.
    const comCpc = leisProcessualCivilComCatalogo([
      ...salvas,
      {
        id: "salva-cpc",
        titulo: "Código de Processo Civil — Lei nº 13.105/2015",
        url: "acervo:cpc",
      },
    ]);
    expect(comCpc.filter((l) => l.titulo.includes("13.105"))).toHaveLength(1);
  });

  it("lei estadual/local entra sem link inventado; matéria básica não tem lei", () => {
    const pe = leisDaMateriaEstudo("Legislação Estadual PE");
    expect(pe.length).toBeGreaterThan(0);
    expect(pe.every((l) => l.url === null && l.nota)).toBe(true);
    expect(leisDaMateriaEstudo("Língua Portuguesa")).toEqual([]);
    expect(leisDaMateriaEstudo("Informática")).toEqual([]);
  });
});

describe("seletor de lei da matéria — catálogo completa e fallback não troca de lei", () => {
  it("Processual Civil: seletor lista CPC, 9.099 e 12.153 mesmo com só duas salvas", async () => {
    const { opcoesSeletorLei } = await import("./leis-estudo");
    const salvas = [
      { nome: "Lei n.º 9.099/95", chars: 1000 },
      { nome: "Lei n.º 12.153/2009", chars: 800 },
      { nome: "Código Penal", chars: 2000 },
    ];
    const opcoes = opcoesSeletorLei("Direito Processual Civil", salvas);
    const titulos = opcoes.map((o) => o.titulo);
    expect(titulos.some((t) => t.includes("13.105/2015"))).toBe(true);
    expect(titulos.some((t) => t.includes("9.099"))).toBe(true);
    expect(titulos.some((t) => t.includes("12.153"))).toBe(true);
    const cpc = opcoes.find((o) => o.titulo.includes("13.105"))!;
    expect(cpc.tipo).toBe("catalogo");
    expect(cpc.url).toContain("planalto");
    expect(cpc.daMateria).toBe(true);
    // Salva não duplica com o catálogo.
    expect(opcoes.filter((o) => o.titulo.includes("9.099"))).toHaveLength(1);
    expect(opcoes.filter((o) => o.titulo.includes("12.153"))).toHaveLength(1);
  });

  it("fallback do link só cai na lei salva correspondente, nunca na primeira da matéria", async () => {
    const { leiSalvaCorrespondente } = await import("./leis-estudo");
    const salvas = [{ nome: "Lei n.º 9.099/95" }, { nome: "Lei n.º 12.153/2009" }];
    expect(
      leiSalvaCorrespondente(
        { titulo: "Código de Processo Civil — Lei nº 13.105/2015", url: "https://x/l13105.htm" },
        salvas,
      ),
    ).toBeNull();
    expect(
      leiSalvaCorrespondente({ titulo: "Lei nº 9.099/1995", url: "https://x/l9099.htm" }, salvas),
    ).toBe("Lei n.º 9.099/95");
    expect(
      leiSalvaCorrespondente(
        { titulo: "Lei nº 12.153/2009", anexo: "Lei n.º 12.153/2009" },
        salvas,
      ),
    ).toBe("Lei n.º 12.153/2009");
  });
});

describe("completação de artigo ausente — lei salva só pelo nome", () => {
  it("CPP salvo como 'Código de Processo Penal' casa com o catálogo 3.689/1941", async () => {
    const { leiDoCatalogoParaCompletar } = await import("./leis-estudo");
    const r = leiDoCatalogoParaCompletar("Direito Processual Penal", "Código de Processo Penal");
    expect(r?.numero).toBe("3689");
    expect(r?.ano).toBe(1941);
    expect(r?.url).toContain("del3689");
  });
  it("CP e CPC salvos só pelo nome também casam; lei de outra matéria não", async () => {
    const { leiDoCatalogoParaCompletar } = await import("./leis-estudo");
    expect(leiDoCatalogoParaCompletar("Direito Penal", "Código Penal")?.numero).toBe("2848");
    expect(
      leiDoCatalogoParaCompletar("Direito Processual Civil", "Código de Processo Civil")?.numero,
    ).toBe("13105");
    expect(
      leiDoCatalogoParaCompletar("Direito Processual Penal", "Código de Processo Civil"),
    ).toBeNull();
  });
  it("CF salva como 'Constituição Federal de 1988' casa com o título longo do catálogo (art. 37)", async () => {
    const { leiDoCatalogoParaCompletar } = await import("./leis-estudo");
    for (const identidade of ["Constituição Federal de 1988", "Constituição Federal", "CF/88"]) {
      const r = leiDoCatalogoParaCompletar("Direito Constitucional", identidade);
      expect(r?.url, identidade).toContain("constituicao/constituicao.htm");
      expect(r?.ano, identidade).toBe(1988);
    }
    // Constituição estadual não é a Federal: não casa.
    expect(
      leiDoCatalogoParaCompletar("Direito Constitucional", "Constituição do Estado de São Paulo"),
    ).toBeNull();
  });
});

describe("leis do TJ SP só na VUNESP — Lei 10.261 e Normas abrem/completam", () => {
  it("Administrativo VUNESP tem Estatuto SP e Improbidade; outra banca não vaza SP", () => {
    const vunesp = leisDaMateriaEstudo("Direito Administrativo", "VUNESP").map((l) => l.titulo);
    expect(vunesp.some((t) => t.includes("10.261/1968"))).toBe(true);
    expect(vunesp.some((t) => t.includes("8.429/1992"))).toBe(true);
    for (const banca of ["CEBRASPE", "FCC", undefined]) {
      const titulos = leisDaMateriaEstudo("Direito Administrativo", banca).map((l) => l.titulo);
      expect(titulos.some((t) => t.includes("10.261"))).toBe(false);
    }
  });
  it("Legislação Interna VUNESP: Normas + Res. 963/850 e Regimento com texto oficial embutido", async () => {
    const leis = leisDaMateriaEstudo("Legislação Interna", "VUNESP");
    expect(leis).toHaveLength(4);
    expect(leis[0]?.titulo).toContain("Normas da Corregedoria");
    expect(leis[0]?.url).toContain("tjsp.jus.br");
    const { lerVadeMecum } = await import("./vademecum");
    const esperado: [string, string[]][] = [
      ["850/2021", ["3", "8"]],
      ["963/2025", ["11"]],
      ["Regimento Interno", ["134"]],
    ];
    for (const [trecho, artigos] of esperado) {
      const lei = leis.find((l) => l.titulo.includes(trecho));
      expect(lei?.texto, trecho).toBeTruthy();
      const refs = lerVadeMecum(lei!.texto!)
        .flatMap((l) => l.artigos)
        .map((a) => a.referencia.replace(/\D/g, ""));
      for (const n of artigos) expect(refs, `${trecho} art. ${n}`).toContain(n);
    }
    for (const banca of ["FCC", "CEBRASPE", undefined]) {
      const titulos = leisDaMateriaEstudo("Legislação Interna", banca).map((l) => l.titulo);
      expect(titulos.some((t) => /Corregedoria|850\/2021|963\/2025/.test(t))).toBe(false);
    }
  });
  it("completação casa Normas e Estatuto pelo nome salvo", async () => {
    const { leiDoCatalogoParaCompletar } = await import("./leis-estudo");
    const normas = leiDoCatalogoParaCompletar(
      "Legislação Interna",
      "Normas de Serviço Ofícios de Justiça Tomo I",
      "VUNESP",
    );
    expect(normas?.url).toContain("NSCGJTomoICompleta");
    const estatuto = leiDoCatalogoParaCompletar(
      "Direito Administrativo",
      "Estatuto dos Funcionários Públicos Civis do Estado",
      "VUNESP",
    );
    expect(estatuto?.numero).toBe("10261");
    expect(estatuto?.ano).toBe(1968);
    expect(estatuto?.url).toContain("al.sp.gov.br");
    // Sem banca VUNESP, lei de SP não completa em estudo de outra banca.
    expect(
      leiDoCatalogoParaCompletar("Legislação Interna", "Normas da Corregedoria", "FCC"),
    ).toBeNull();
  });
});
