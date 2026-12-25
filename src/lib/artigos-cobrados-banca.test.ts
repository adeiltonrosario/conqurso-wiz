import { describe, expect, it } from "vitest";
import {
  artigoDaQuestao,
  artigosCobradosDaLei,
  incisosCobradosDaLei,
  artigosCobradosDaMateria,
  questoesDoArtigoCobrado,
  rotulosArtigosDaQuestao,
} from "./artigos-cobrados-banca";
import questoesTrt from "./questoes-trt.json";
import questoesAgente from "./questoes-cebraspe-agente.json";
import questoesPenal from "./questoes-cebraspe-penal.json";

const q = (over: Partial<Parameters<typeof artigosCobradosDaMateria>[0][number]>) => ({
  prova: "SERES/PE",
  ano: 2022,
  numero: 1,
  materia: "Execução Penal",
  assunto: null,
  enunciado: "",
  ...over,
});

describe("artigos cobrados por banca", () => {
  it("classifica pela contagem da banca, citação explícita e artigo identificado", () => {
    const artigos = artigosCobradosDaMateria(
      [
        q({ numero: 30, assunto: "Progressão de regime (art. 112, LEP)" }),
        q({ numero: 31, assunto: "Remição (art. 126, LEP)" }),
        q({ prova: "PC PE", ano: 2024, numero: 9, assunto: "Progressão (art. 112, LEP)" }),
        q({ numero: 32, assunto: "Falta grave sem artigo citado" }),
      ],
      "Execução Penal",
    );
    expect(artigos[0]).toMatchObject({
      rotulo: "Art. 112 — Lei de Execução Penal",
      questoes: 2,
      provas: 2,
    });
    // "Falta grave" sem citação: artigo identificado pelo conteúdo
    // conferido (art. 50 da LEP) também entra na classificação.
    expect(artigos).toHaveLength(3);
    expect(artigos.map((a) => a.rotulo)).toContain("Art. 50 — Lei de Execução Penal");
  });

  it("artigo identificado pelo conteúdo da certa, sem citação na questão (print Q31/Q32)", () => {
    const q31 = q({
      materia: "Noções de Direito Constitucional",
      enunciado:
        "De acordo com o que estabelece a Constituição Federal acerca das disposições gerais do Poder Judiciário,",
      alternativas: [
        "x",
        "y",
        "a promoção de magistrados por merecimento pressupõe dois anos de exercício na respectiva entrância e integrar o juiz a primeira quinta parte da lista de antiguidade desta, salvo se não houver com tais requisitos quem aceite o lugar vago.",
        "z",
        "w",
      ],
      gabarito: "C",
    });
    expect(artigoDaQuestao(q31)).toBe("art. 93, inciso II — Constituição Federal");
    const q32 = q({
      materia: "Noções de Direito Constitucional",
      enunciado:
        "De acordo com o que estabelece a Constituição Federal acerca dos direitos e garantias fundamentais,",
      alternativas: [
        "x",
        "y",
        "z",
        "w",
        "é assegurado a todos o acesso à informação e resguardado o sigilo da fonte, quando necessário ao exercício profissional.",
      ],
      gabarito: "E",
    });
    expect(artigoDaQuestao(q32)).toBe("art. 5º, inciso XIV — Constituição Federal");
    // Sem frase conferida que identifique, nada inventado.
    expect(
      artigoDaQuestao(
        q({
          materia: "Noções de Direito Constitucional",
          enunciado: "Sobre o tema, assinale a alternativa correta.",
          alternativas: ["a", "b", "c", "d", "e"],
          gabarito: "A",
        }),
      ),
    ).toBeNull();
  });

  it("artigo com inciso/parágrafo citado, forma Constitucional VUNESP", () => {
    const cons = (enunciado: string) =>
      artigoDaQuestao(q({ materia: "Direito Constitucional", enunciado }));
    expect(cons("Nos termos do art. 5º, inciso LXVII, da Constituição Federal, é vedada a prisão civil.")).toBe(
      "art. 5º, inciso LXVII — Constituição Federal",
    );
    expect(cons("Conforme o inciso XXI do art. 37 da Constituição, a licitação é regra.")).toBe(
      "art. 37, inciso XXI — Constituição Federal",
    );
    expect(cons("Direitos sociais do trabalhador (art. 7º)")).toBe(
      "art. 7º — Constituição Federal",
    );
    expect(
      artigoDaQuestao(
        q({ materia: "Direito Penal", enunciado: "O art. 344, parágrafo único, do Código Penal aumenta a pena." }),
      ),
    ).toBe("art. 344, parágrafo único — Código Penal");
    // Sem citação nem frase conferida, nada inventado.
    expect(cons("Sobre nacionalidade, assinale a alternativa correta.")).toBeNull();
  });

  it("CLT auditada FCC/TRT (25/12/2026): só 193 e 461 repetem; 163/487/130 a zero", () => {
    const fcc = (questoesTrt as never[]).map((x) => ({ ...(x as object), banca: "FCC" })) as never;
    const clt = artigosCobradosDaLei(
      fcc,
      "Direito do Trabalho",
      "Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943",
      "FCC",
    );
    expect(clt.every((a) => a.rotulo.endsWith("— CLT"))).toBe(true);
    expect(clt[0]).toMatchObject({ rotulo: "Art. 193 — CLT", questoes: 7 });
    expect(clt[1]).toMatchObject({ rotulo: "Art. 461 — CLT", questoes: 4 });
    const porRotulo = new Map(clt.map((a) => [a.rotulo, a.questoes]));
    expect(porRotulo.get("Art. 75-B — CLT")).toBe(1);
    expect(porRotulo.get("Art. 139 — CLT")).toBe(1);
    expect(porRotulo.get("Art. 428 — CLT")).toBe(1);
    // Tema amplo não estrela: caíram a zero na auditoria.
    for (const n of ["163", "487", "130"]) expect(porRotulo.has(`Art. ${n} — CLT`)).toBe(false);
    // Top 7 incompleto é lacuna nomeada na tela, não completado.
    expect(clt.length).toBeLessThan(7);
  });

  it("filtro 'Ver só o Top 7' na FCC deixa só os artigos evidenciados da lei aberta", () => {
    const fcc = (questoesTrt as never[]).map((x) => ({ ...(x as object), banca: "FCC" })) as never;
    const clt = artigosCobradosDaLei(
      fcc,
      "Direito do Trabalho",
      "Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943",
      "FCC",
    );
    // Mesma regra do painel LeisEstudoEsboco: soTop7 && número fora
    // dos 7 primeiros cobrados da lei → artigo fora da leitura.
    const numerosTop7 = new Set(
      clt.slice(0, 7).map((a) => a.rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1]),
    );
    const passa = (referencia: string) =>
      numerosTop7.has(referencia.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1] ?? "");
    expect(passa("Art. 193")).toBe(true);
    expect(passa("Art. 75-B")).toBe(true);
    expect(passa("Art. 75")).toBe(false); // sufixo não é o artigo puro
    expect(passa("Art. 1º")).toBe(false);
    expect(passa("Art. 163")).toBe(false); // zero na auditoria
    expect(passa("Art. 611-A")).toBe(false); // sem evidência ligada nesta contagem
  });

  it("matéria sem artigo identificado devolve vazio, sem inventar", () => {
    expect(
      artigosCobradosDaMateria([q({ assunto: "Assunto sem artigo" })], "Execução Penal"),
    ).toEqual([]);
  });
});

describe("questões ligadas ao artigo cobrado (guia do item, print 20/12/2026)", () => {
  it("Por prova do item lista só as questões daquele artigo, matéria comum junta", () => {
    const questoes = [
      q({ numero: 30, materia: "Noções de Direito do Trabalho", assunto: "Periculosidade (art. 193, CLT)" }),
      q({ numero: 31, materia: "Direito do Trabalho", assunto: "Adicional (art. 193, CLT)" }),
      q({ numero: 32, materia: "Direito do Trabalho", assunto: "Férias (art. 130, CLT)" }),
      q({ numero: 33, materia: "Direito Penal", assunto: "Furto (art. 155, CP)" }),
    ];
    expect(rotulosArtigosDaQuestao(questoes[0]!)).toEqual(["Art. 193 — CLT"]);
    expect(
      questoesDoArtigoCobrado(questoes, "Direito do Trabalho", "Art. 193 — CLT").map(
        (x) => x.numero,
      ),
    ).toEqual([30, 31]);
    // A contagem do item e a tabela do item usam a mesma regra.
    const artigos = artigosCobradosDaMateria(questoes, "Direito do Trabalho");
    expect(artigos[0]).toMatchObject({ rotulo: "Art. 193 — CLT", questoes: 2 });
  });
});

describe("crime da história não é o artigo cobrado (print 20/12/2026)", () => {
  it("furto no caso, corrupção passiva na certa: art. 317, não art. 155", () => {
    const questao = q({
      prova: "PC PE", ano: 2024, numero: 15, materia: "Direito Penal",
      assunto: "7 Crimes contra a administração pública.",
      enunciado: "O agente de polícia Júlio, ao tomar conhecimento da prática de um furto qualificado, solicitou dinheiro a um suspeito, com a promessa de não incluir o nome deste no relatório. A conduta de Júlio configura",
      alternativas: ["corrupção passiva.", "furto.", "roubo.", "peculato.", "concussão."],
      gabarito: "A",
    });
    expect(artigoDaQuestao(questao)).toContain("art. 317");
    expect(rotulosArtigosDaQuestao(questao)).toEqual(["Art. 317 — Código Penal"]);
  });
  it("furto no caso, lei penal no tempo no assunto: art. 2º, não art. 155", () => {
    const questao = q({
      prova: "PC PE", ano: 2024, numero: 12, materia: "Direito Penal",
      assunto: "Lei penal no tempo — irretroatividade",
      enunciado: "Sônia cometeu crime de furto em julho de 2023. Em agosto, nova lei aumentou a pena. A nova lei",
      alternativas: ["não se aplica, pois o princípio impede a retroatividade da legislação penal mais gravosa.", "aplica-se."],
      gabarito: "A",
    });
    expect(rotulosArtigosDaQuestao(questao)).toEqual(["Art. 2 — Código Penal"]);
  });
});

describe("incisos cobrados da banca em Leis (FCC, 23/12/2026)", () => {
  const cf = "Constituição da República Federativa do Brasil de 1988";
  it("inciso identificado/citado vira estrela dourada na lei certa", () => {
    const questoes = [
      q({
        materia: "Direito Constitucional",
        enunciado: "Assinale a alternativa correta.",
        alternativas: [
          "é assegurado a todos o acesso à informação e resguardado o sigilo da fonte, quando necessário ao exercício profissional.",
          "não", "talvez", "nunca", "sempre",
        ],
        gabarito: "A",
      }),
      q({
        numero: 2,
        materia: "Direito Constitucional",
        assunto: "Direitos e garantias fundamentais (art. 5º, inciso XIV, CF)",
        enunciado: "Sobre o acesso à informação, é correto afirmar que",
      }),
      q({
        numero: 3,
        materia: "Direito Constitucional",
        enunciado: "Assinale a alternativa correta.",
        alternativas: [
          "os cargos privativos de brasileiro nato são os previstos na Constituição.",
          "não", "talvez", "nunca", "sempre",
        ],
        gabarito: "A",
      }),
    ];
    const incisos = incisosCobradosDaLei(questoes, "Direito Constitucional", cf);
    expect(incisos.get("5")?.[0]).toMatchObject({ rotulo: "XIV", questoes: 2 });
    expect(incisos.get("12")?.[0]?.rotulo).toBe("§ 3º");
    // Lei aberta errada não recebe o inciso: sem vazamento entre leis.
    expect(
      incisosCobradosDaLei(questoes, "Direito Constitucional", "Código Civil — Lei nº 10.406/2002").size,
    ).toBe(0);
  });

  it("artigo do ADCT não marca o artigo de mesmo número da CF", () => {
    const questoes = [
      q({
        materia: "Direito do Trabalho",
        enunciado: "A estabilidade da gestante vai da confirmação da gravidez até cinco meses após o parto.",
        alternativas: ["estável", "não", "talvez", "nunca", "sempre"],
        gabarito: "A",
      }),
    ];
    expect(artigoDaQuestao(questoes[0]!)).toContain("ADCT");
    expect(incisosCobradosDaLei(questoes, "Direito do Trabalho", cf).size).toBe(0);
  });

  it("artigo com sufixo mantém o sufixo no rótulo (611-A, não 611)", () => {
    const questoes = [
      q({
        materia: "Direito do Trabalho",
        enunciado: "Assinale a alternativa correta.",
        alternativas: [
          "a convenção coletiva e o acordo coletivo de trabalho têm prevalência sobre a lei",
          "não", "talvez", "nunca", "sempre",
        ],
        gabarito: "A",
      }),
    ];
    expect(rotulosArtigosDaQuestao(questoes[0]!)).toEqual(["Art. 611-A — CLT"]);
  });

  it("acervo FCC real: CF tem incisos contados e a CLT não recebe inciso da CF", () => {
    const lista = questoesTrt as never;
    const daCf = incisosCobradosDaLei(lista, "Direito Constitucional", cf);
    expect(daCf.size).toBeGreaterThan(0);
    const daClt = incisosCobradosDaLei(
      lista,
      "Direito Constitucional",
      "Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943",
    );
    expect(daClt.size).toBe(0);
  });
});

describe("seção 19 do PRD — banca comprovada, sufixo, faixa e evidência", () => {
  it("questão sem banca ou de outra banca não sustenta o Top 7 da banca ativa", () => {
    const base = q({ materia: "Direito Penal", assunto: "Homicídio (art. 121, CP)" });
    expect(artigosCobradosDaMateria([base], "Direito Penal", "Cebraspe")).toEqual([]);
    expect(
      artigosCobradosDaMateria([{ ...base, banca: "VUNESP" }], "Direito Penal", "Cebraspe"),
    ).toEqual([]);
    expect(
      artigosCobradosDaMateria([{ ...base, banca: "FCC" }], "Direito Penal", "Cebraspe"),
    ).toEqual([]);
    const ok = artigosCobradosDaMateria(
      [{ ...base, banca: "Cebraspe", cargo: "Agente", gabarito: "E" }],
      "Direito Penal",
      "Cebraspe",
    );
    expect(ok[0]?.rotulo).toBe("Art. 121 — Código Penal");
    expect(ok[0]?.referencias[0]).toContain("Agente");
    expect(ok[0]?.referencias[0]).toContain("gab. E");
  });

  it("citação explícita preserva sufixo: 311-A não vira 311", () => {
    const questao = q({
      materia: "Direito Penal",
      assunto: "Fraude em certame (art. 311-A, CP)",
      enunciado: "Segundo o art. 311-A do Código Penal, assinale a correta.",
    });
    expect(rotulosArtigosDaQuestao(questao)).toEqual(["Art. 311-A — Código Penal"]);
    expect(artigoDaQuestao(questao)).toContain("311-A");
  });

  it("faixa citada não evidencia artigo individual", () => {
    const questao = q({
      materia: "Direito Penal",
      assunto: "Crimes contra a Administração (arts. 312 a 317, CP)",
      enunciado: "Sobre os arts. 312 a 317 do Código Penal, assinale a correta.",
      alternativas: ["a", "b", "c", "d", "e"],
      gabarito: "A",
    });
    expect(rotulosArtigosDaQuestao(questao)).toEqual([]);
  });

  it("Lei 8.112 casa o título oficial por extenso e não confunde com a 14.133", () => {
    const fcc = (questoesTrt as never[]).map((x) => ({ ...(x as object), banca: "FCC" })) as never;
    const legislacao = artigosCobradosDaLei(
      fcc,
      "Legislação",
      "Lei nº 8.112, de 11 de dezembro de 1990",
      "FCC",
    );
    // Auditoria FCC/TRT 25/12/2026: art. 143 tem zero questão
    // ajustada — não acende como cobrado nem completa o filtro.
    expect(legislacao.map((a) => a.rotulo)).not.toContain("Art. 143 — Lei nº 8.112/1990");
    expect(legislacao[0]).toMatchObject({ rotulo: "Art. 20 — Lei nº 8.112/1990", questoes: 2 });
    expect(legislacao.length).toBeLessThan(7);
    const adm = artigosCobradosDaLei(
      fcc,
      "Direito Administrativo",
      "Estatuto dos Servidores Públicos Federais — Lei nº 8.112/1990",
      "FCC",
    );
    expect(adm.map((a) => a.rotulo)).not.toContain("Art. 143 — Lei nº 8.112/1990");
    expect(adm[0]?.referencias.join(" ")).toContain("gab.");
  });

  it("Cebraspe real: dedupe por identidade (358) e art. 121 no Top 7 do CP com evidência", () => {
    type Q = { prova: string; ano: number; cargo: string; numero: number; materia: string };
    const vistas = new Set<string>();
    const juntas = [...(questoesAgente as Q[]), ...(questoesPenal as Q[])]
      .filter((x) => {
        const chave = [x.prova, x.ano, x.cargo, x.numero, x.materia].join("|");
        return vistas.has(chave) ? false : (vistas.add(chave), true);
      })
      .map((x) => ({ ...x, banca: "Cebraspe" })) as never;
    expect(juntas).toHaveLength(358);
    const cp = artigosCobradosDaLei(
      juntas,
      "Direito Penal",
      "Código Penal — Decreto-Lei nº 2.848/1940",
      "Cebraspe",
    );
    const top7 = cp.slice(0, 7).map((a) => a.rotulo);
    expect(top7).toContain("Art. 121 — Código Penal");
    const art121 = cp.find((a) => a.rotulo.startsWith("Art. 121"))!;
    expect(art121).toMatchObject({ questoes: 2, provas: 2 });
    expect(art121.referencias).toEqual([
      "PC PB 2022 · Agente de Investigação Q25 · gab. E",
      "PC RO 2022 · Agente de Polícia Civil Q69 · gab. E",
    ]);
    // Sem banca carimbada, nada sustenta a contagem.
    expect(artigosCobradosDaMateria(questoesAgente as never, "Direito Penal", "Cebraspe")).toEqual([]);
  });
});
