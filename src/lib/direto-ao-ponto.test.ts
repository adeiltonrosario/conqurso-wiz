import { describe, expect, it } from "vitest";

import { questoesDiretoAoPonto, separarComando } from "./direto-ao-ponto";
import { daCadernoMuse2 } from "./prova-local";
import { questoesTreinaveis2 } from "./caderno-muse-2";
import type { EditalEstado } from "./edital";

describe("separarComando", () => {
  it("separa o comando do texto e destaca o 3º parágrafo apontado", () => {
    const enunciado = [
      "Leia o texto para responder às questões de 01 a 08.",
      "Choque de realidade",
      "Primeiro parágrafo do texto, com a abertura da notícia e os fatos principais relatados pelo editorialista naquela madrugada.",
      "Segundo parágrafo do texto, desenvolvendo o argumento central com exemplos e dados sobre o tema tratado.",
      "Terceiro parágrafo do texto: aqui aparecem os dois-pontos que a questão cobra, introduzindo a explicação seguinte.",
      "No 3º parágrafo do texto, o sinal de dois-pontos é empregado três vezes para introduzir",
    ].join("\n\n");

    const r = separarComando(enunciado);
    expect(r.comando).toBe(
      "No 3º parágrafo do texto, o sinal de dois-pontos é empregado três vezes para introduzir",
    );
    expect(r.texto).toHaveLength(5);
    expect(r.textoLongo).toBe(true);
    // Instrução e título não contam: o 3º é o parágrafo dos dois-pontos.
    expect(r.texto[r.paragrafoDestacado ?? -1]).toContain("dois-pontos");
    expect(r.termoApontado).toBe("3º parágrafo");
  });

  it("sem lugar claro no comando, não destaca parágrafo nenhum", () => {
    const enunciado = [
      "Texto longo da questão, com a tese do autor apresentada e defendida ao longo dos parágrafos seguintes do editorial.",
      "Segundo parágrafo, com a ideia que o autor derruba antes de concluir a sua posição sobre o tema.",
      "De acordo com o texto, é correto afirmar que",
    ].join("\n\n");

    const r = separarComando(enunciado);
    expect(r.comando).toBe("De acordo com o texto, é correto afirmar que");
    expect(r.paragrafoDestacado).toBeNull();
    expect(r.termoApontado).toBeNull();
  });

  it("questão curta sem texto-base: comando é o enunciado, sem olho", () => {
    const r = separarComando(
      "Nos termos da Lei nº 8.429/1992, constitui ato de improbidade que causa prejuízo ao erário",
    );
    expect(r.texto).toEqual([]);
    expect(r.textoLongo).toBe(false);
    expect(r.comando).toContain("improbidade");
  });

  it("não corta texto quando o último parágrafo não é comando claro", () => {
    const enunciado = [
      "Primeiro parágrafo de um texto qualquer, apresentando o assunto.",
      "E assim o autor encerra a sua argumentação, sem pergunta alguma ao candidato neste trecho final do texto.",
    ].join("\n\n");

    const r = separarComando(enunciado);
    expect(r.texto).toEqual([]);
    expect(r.comando).toBe(enunciado);
  });

  it("2º parágrafo: só ele destacado, título/fonte/nota fora da conta (Q6 Sintaxe 2025)", () => {
    const enunciado = [
      "Leia o texto para responder às questões de 01 a 08.",
      "Choque de realidade na Polônia",
      "A madrugada de 10 de setembro passado foi um divisor de águas: drones russos penetraram o espaço aéreo da Polônia.",
      "Moscou acusou Varsóvia de disseminar \"mitos\". Mas a escala, a origem e o momento não deixam dúvidas: foi uma operação de sondagem.",
      "A resposta não pode ser tímida nem só verbal. É preciso combinar três dimensões de defesa ativa.",
      "(Editorial. Adaptado)",
      'De acordo com a norma-padrão, o trecho destacado em "Vladimir Putin buscou testar tempo de resposta" (2o parágrafo) admite a reescrita:',
      '[Nota: os termos destacados são "a fim de" e "sobretudo".]',
    ].join("\n\n");

    const r = separarComando(enunciado);
    expect(r.comando).toContain("(2o parágrafo)");
    expect(r.termoApontado).toBe("2o parágrafo");
    // Só o 2º parágrafo do corpo: instrução, título e fonte não contam.
    expect(r.texto[r.paragrafoDestacado ?? -1]).toContain("Moscou acusou Varsóvia");
  });

  it("parágrafo apontado além do texto não destaca nada", () => {
    const enunciado = [
      "Único parágrafo do texto da questão, curto e direto ao assunto cobrado.",
      "No 5º parágrafo do texto, a expressão destacada significa",
    ].join("\n\n");

    const r = separarComando(enunciado);
    expect(r.paragrafoDestacado).toBeNull();
  });
});

import { grifoAutomatico, resolverGrifoLei } from "./direto-ao-ponto";

describe("grifo das questões de lei", () => {
  const comando320 =
    "Nos termos do Código Penal, é correto afirmar que a conduta do servidor que, por indulgência, deixa de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente, comete o crime de";
  const texto320 =
    "Deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente";

  it("automático grifa a linha que casa com o artigo (Q32 Penal)", () => {
    const trecho = grifoAutomatico(comando320, texto320);
    expect(trecho).toContain("responsabilizar subordinado que cometeu infração");
    expect(comando320).toContain(trecho ?? "");
  });

  it("automático não grifa sinônimo nem comando genérico", () => {
    expect(
      grifoAutomatico("por tolerância, não pune o subordinado que errou", texto320),
    ).toBeNull();
    expect(grifoAutomatico("Com base na Constituição Federal, é correto afirmar que", texto320)).toBeNull();
  });

  it("manual do acervo casa pelo trecho literal e traz o art. 320", () => {
    const g = resolverGrifoLei({ id: "acervo:qualquer", comando: comando320 });
    expect(g.artigo).toContain("320");
    expect(g.trecho).toContain("por indulgência");
    expect(g.origem).toBe("manual");
  });

  it("sem casamento, nenhum grifo inventado", () => {
    const g = resolverGrifoLei({
      id: "caderno:Q0000000",
      comando: "Com base na legislação nacional, é correto afirmar que",
      artigoGuardado: "CF, art. 37",
    });
    expect(g.trecho).toBeNull();
    expect(g.artigo).toBe("CF, art. 37");
  });
});


describe("questoesDiretoAoPonto — defeito Constitucional zerada (16/12/2026)", () => {
  const edital: EditalEstado = {
    texto: "",
    cargos: ["ESCREVENTE"],
    bancas: ["VUNESP"],
    bancaAtiva: "VUNESP",
    cargoAtivo: "ESCREVENTE",
    materias: [
      {
        id: "m1",
        nome: "DIREITO CONSTITUCIONAL",
        grupo: "Conhecimento Específico",
        bloco: "",
        topicos: ["Administração Pública"],
        banca: "VUNESP",
        cargo: "ESCREVENTE",
      },
    ],
  };

  it("questão Constitucional do Caderno Muse 2 aparece com VUNESP/Escrevente", () => {
    const todas = questoesTreinaveis2().map((q) => daCadernoMuse2(edital, q));
    const lista = questoesDiretoAoPonto(edital, todas, "DIREITO CONSTITUCIONAL");
    expect(lista.length).toBeGreaterThan(0);
    expect(lista.every((q) => q.materia === "Direito Constitucional")).toBe(true);
  });
});

import { agruparPorAssunto } from "./direto-ao-ponto";
import type { Questao } from "./ai.functions";

describe("assunto do edital manda, cargo não filtra (dono, 16/12/2026)", () => {
  const edital: EditalEstado = {
    texto: "",
    cargos: ["ESCREVENTE"],
    bancas: ["VUNESP"],
    bancaAtiva: "VUNESP",
    cargoAtivo: "ESCREVENTE",
    materias: [
      {
        id: "m1",
        nome: "LÍNGUA PORTUGUESA",
        grupo: "Conhecimento Geral",
        bloco: "",
        topicos: ["Interpretação de Textos"],
        banca: "VUNESP",
        cargo: "ESCREVENTE",
      },
    ],
  };

  const questao = (parcial: Partial<Questao>): Questao => ({
    id: "q1",
    banca: "VUNESP",
    grupo: "Conhecimento Geral",
    materia: "Língua Portuguesa",
    enunciado: "De acordo com o texto, é correto afirmar que",
    alternativas: [
      { letra: "A", texto: "certa", correta: true, explicacao: "" },
      { letra: "B", texto: "errada", correta: false, explicacao: "" },
    ],
    explicacao: "",
    ...parcial,
  });

  it("questão de outro cargo com assunto do edital aparece", () => {
    const oficial = questao({
      id: "oficial",
      cargo: "Oficial de Justiça",
      assunto: "Interpretação de Textos",
    });
    const lista = questoesDiretoAoPonto(edital, [oficial], "LÍNGUA PORTUGUESA");
    expect(lista.map((q) => q.id)).toEqual(["oficial"]);
  });

  it("grupos na ordem da relevância contada, outros por último", () => {
    const crase = questao({ id: "crase", assunto: "Crase" });
    const interpretacao = questao({
      id: "interp",
      cargo: "Oficial de Justiça",
      assunto: "Interpretação de Textos",
    });
    const semAssunto = questao({ id: "outra", assunto: "Assunto fora do Top 7 xyz" });
    const grupos = agruparPorAssunto([crase, semAssunto, interpretacao], "LÍNGUA PORTUGUESA");
    // Interpretação é o 1º do Top 7 de Português; Crase vem depois;
    // o que não casa vai para o grupo final, sem sumir.
    expect(grupos[0]?.assunto).toContain("Interpretação");
    expect(grupos[0]?.posicao).toBe(1);
    expect(grupos[0]?.estrelas).toBe(5);
    expect(grupos[1]?.assunto).toContain("Crase");
    expect(grupos[grupos.length - 1]?.assunto).toBe("Outros assuntos da matéria");
    expect(grupos.flatMap((g) => g.questoes.map((q) => q.id)).sort()).toEqual([
      "crase",
      "interp",
      "outra",
    ]);
  });
});

import { grifoDoComando } from "./direto-ao-ponto";

describe("grifo do comando (sem pintura total)", () => {
  it("interpretação: 'O autor argumenta que' grifa 'autor argumenta' e pede a tese", () => {
    const g = grifoDoComando("O autor argumenta que");
    expect(g?.trecho).toBe("autor argumenta");
    expect(g?.ondeOlhar).toContain("tese do autor");
  });

  it("comando com 'incorreta' grifa a negação e avisa da ideia derrubada", () => {
    const g = grifoDoComando("De acordo com o texto, é incorreta a afirmação de que");
    expect(g?.trecho).toBe("é incorreta");
    expect(g?.ondeOlhar).toContain("ideia derrubada");
  });

  it("respectivamente grifa a palavra e lembra a fila", () => {
    const g = grifoDoComando("Os termos sublinhados significam, respectivamente,");
    expect(g?.trecho).toBe("respectivamente");
    expect(g?.ondeOlhar).toContain("fila");
  });

  it("pediu o parágrafo: grifa só '2º parágrafo' no comando", () => {
    const g = grifoDoComando("No 2º parágrafo do texto, é incorreta a afirmação de que");
    expect(g?.trecho).toBe("2º parágrafo");
    expect(g?.ondeOlhar).toContain("olho");
  });

  it("comando genérico fica sem grifo inventado", () => {
    expect(grifoDoComando("De acordo com o texto, é correto afirmar que")).toBeNull();
    expect(grifoDoComando("Assinale a alternativa correta.")).toBeNull();
  });
});

import { agruparPorAssunto as agrupar } from "./direto-ao-ponto";
import { daCadernoMuse, daCadernoMuse3, daCadernoMuse4 } from "./prova-local";
import { questoesTreinaveis } from "./caderno-muse";
import { questoesTreinaveis3 } from "./caderno-muse-3";
import { questoesTreinaveis4 } from "./caderno-muse-4";

describe("Questão 6 Sintaxe 2025 não some nem perde o olho (dono, 16/12/2026)", () => {
  const edital: EditalEstado = {
    texto: "",
    cargos: ["ESCREVENTE"],
    bancas: ["VUNESP"],
    bancaAtiva: "VUNESP",
    cargoAtivo: "ESCREVENTE",
    materias: [
      {
        id: "m1",
        nome: "LÍNGUA PORTUGUESA",
        grupo: "Conhecimento Geral",
        bloco: "",
        topicos: ["Sintaxe"],
        banca: "VUNESP",
        cargo: "ESCREVENTE",
      },
    ],
  };

  it("Q3777323 real: olho, grifo no 2o parágrafo, destaque em Moscou", () => {
    const q = questoesTreinaveis().find((x) => x.id === "Q3777323");
    expect(q).toBeTruthy();
    for (const enunciado of [q!.enunciado, q!.enunciado.replace(/\n{2,}/g, "\n")]) {
      const r = separarComando(enunciado);
      expect(r.textoLongo).toBe(true);
      expect(r.termoApontado).toBe("2o parágrafo");
      expect(r.texto[r.paragrafoDestacado ?? -1]).toContain("Moscou acusou Varsóvia");
      expect(r.comando).toContain("admite a reescrita:");
    }
  });

  it("Q3777323 aparece na lista de Português, grupo Sintaxe", () => {
    const todas = [
      ...questoesTreinaveis().map((q) => daCadernoMuse(edital, q)),
      ...questoesTreinaveis2().map((q) => daCadernoMuse2(edital, q)),
      ...questoesTreinaveis3().map((q) => daCadernoMuse3(edital, q)),
      ...questoesTreinaveis4().map((q) => daCadernoMuse4(edital, q)),
    ];
    const pt = questoesDiretoAoPonto(edital, todas, "LÍNGUA PORTUGUESA");
    expect(pt.some((q) => q.id === "caderno:Q3777323" && q.numero === 6)).toBe(true);
    const sintaxe = agrupar(pt, "LÍNGUA PORTUGUESA").find((g) =>
      g.assunto.toLowerCase().includes("sintaxe"),
    );
    expect(sintaxe?.questoes.some((q) => q.id === "caderno:Q3777323")).toBe(true);
    // Nenhuma questão de Português com texto-base longo perde o olho.
    for (const q of pt) {
      if (q.enunciado.length > 1000) {
        expect(separarComando(q.enunciado).textoLongo, q.id).toBe(true);
      }
    }
  });
});
