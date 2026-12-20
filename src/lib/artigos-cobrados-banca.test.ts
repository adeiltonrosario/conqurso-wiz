import { describe, expect, it } from "vitest";
import {
  artigoDaQuestao,
  artigosCobradosDaLei,
  artigosCobradosDaMateria,
  questoesDoArtigoCobrado,
  rotulosArtigosDaQuestao,
} from "./artigos-cobrados-banca";
import questoesTrt from "./questoes-trt.json";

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

  it("Top 7 da CLT: só artigo da CLT, matéria comum junta (print 19/12/2026)", () => {
    const clt = artigosCobradosDaLei(
      questoesTrt as never,
      "Direito do Trabalho",
      "Consolidação das Leis do Trabalho — Decreto-Lei nº 5.452/1943",
    );
    // Nenhum artigo de outra lei (Constituição) no Top 7 da CLT.
    expect(clt.every((a) => a.rotulo.endsWith("— CLT"))).toBe(true);
    // Direito (Analista) + Noções (Técnico) contados juntos.
    expect(clt[0]).toMatchObject({ rotulo: "Art. 193 — CLT", questoes: 7 });
    expect(clt.slice(0, 7).map((a) => a.rotulo)).toEqual([
      "Art. 193 — CLT",
      "Art. 461 — CLT",
      "Art. 163 — CLT",
      "Art. 139 — CLT",
      "Art. 428 — CLT",
      "Art. 487 — CLT",
      "Art. 130 — CLT",
    ]);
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
