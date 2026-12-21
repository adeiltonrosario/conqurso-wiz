import { describe, expect, it } from "vitest";
import { lerVadeMecum } from "./vademecum";

describe("lerVadeMecum — incisos romanos longos separam", () => {
  it("CF art. 5º: XXXVIII, LXVIII e LXXVII viram parágrafos próprios (não ficam grudados no inciso anterior)", () => {
    const texto = [
      "CONSTITUIÇÃO FEDERAL",
      "Art. 5º Todos são iguais perante a lei. X - texto do inciso X. XI - texto do inciso XI. LXVIII - texto do LXVIII. LXXVII - texto do LXXVII.",
    ].join("\n");
    const leis = lerVadeMecum(texto);
    expect(leis).toHaveLength(1);
    const artigo = leis[0]!.artigos[0]!;
    expect(artigo.referencia).toBe("Art. 5º");
    expect(artigo.paragrafos).toEqual([
      "X - texto do inciso X.",
      "XI - texto do inciso XI.",
      "LXVIII - texto do LXVIII.",
      "LXXVII - texto do LXXVII.",
    ]);
  });
});

describe("lerVadeMecum — título do artigo (rubrica) vai para o artigo dele", () => {
  it("CP arts. 299 a 301 achatados: título não fica grudado no artigo anterior", () => {
    const texto = [
      "CÓDIGO PENAL",
      "Art. 299 Omitir, em documento público ou particular, declaração que dele devia constar, com o fim de prejudicar direito: Pena - reclusão, de um a cinco anos, e multa, se o documento é público. Parágrafo único - Se o agente é funcionário público, aumenta-se a pena de sexta parte. Falso reconhecimento de firma ou letra Art. 300 Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que não seja: Pena - reclusão, de um a cinco anos, e multa, se o documento é público. Certidão ou atestado ideologicamente falso Art. 301 Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância: Pena - detenção, de dois meses a um ano.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos.map((a) => a.referencia)).toEqual(["Art. 299", "Art. 300", "Art. 301"]);
    expect(artigos[0]!.rubrica).toBeUndefined();
    expect(artigos[0]!.texto).not.toContain("Falso reconhecimento");
    expect(artigos[0]!.paragrafos!.join(" ")).not.toContain("Falso reconhecimento");
    expect(artigos[1]!.rubrica).toBe("Falso reconhecimento de firma ou letra");
    expect(artigos[1]!.texto).toContain("Reconhecer, como verdadeira");
    expect(artigos[1]!.texto).not.toContain("Certidão ou atestado");
    expect(artigos[2]!.rubrica).toBe("Certidão ou atestado ideologicamente falso");
  });

  it("formato salvo do CP arts. 298 a 301: título colado no ponto final e anotação Vigência grudada", () => {
    const texto = [
      "CÓDIGO PENAL",
      "Art. 298 Falsificar, no todo ou em parte, documento particular: Pena - reclusão, de um a cinco anos, e multa. (Redação dada pela Lei nº 12.737, de 2012) Vigência Falsidade ideológica Art. 299 Omitir, em documento público ou particular, declaração que dele devia constar: Pena - reclusão, de um a cinco anos, e multa. Parágrafo único - Se o agente é funcionário público, aumenta-se a pena de sexta parte.Falso reconhecimento de firma ou letra Art. 300 Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que não seja: Pena - reclusão, de um a cinco anos, e multa, se o documento é público ou particular.Certidão ou atestado ideologicamente falso Art. 301 Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância: Pena - detenção, de dois meses a um ano.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos.map((a) => a.referencia)).toEqual(["Art. 298", "Art. 299", "Art. 300", "Art. 301"]);
    expect(artigos[0]!.rubrica).toBeUndefined();
    expect(artigos[0]!.texto).not.toContain("Vigência");
    expect(artigos[0]!.texto).not.toContain("Falsidade ideológica");
    expect(artigos[1]!.rubrica).toBe("Falsidade ideológica");
    expect(artigos[1]!.paragrafos!.join(" ")).not.toContain("Falso reconhecimento");
    expect(artigos[2]!.rubrica).toBe("Falso reconhecimento de firma ou letra");
    expect(artigos[2]!.texto).not.toContain("Certidão ou atestado");
    expect(artigos[3]!.rubrica).toBe("Certidão ou atestado ideologicamente falso");
  });

  it("formato real do Planalto CP arts. 297 a 301: título quebrado em linhas e anotação depois do título", () => {
    const texto = [
      "CÓDIGO PENAL",
      "Art. 296 - Falsificar, fabricando-os ou alterando-os:",
      "Pena - reclusão, de dois a seis anos, e multa.",
      "§ 2º - Se o agente é funcionário público, aumenta-se a pena de sexta parte.",
      "Falsificação de",
      "documento público",
      "Art. 297 - Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro:",
      "Pena - reclusão, de dois a seis anos, e multa.",
      "§ 4o Nas mesmas penas incorre quem omite, nos documentos mencionados no § 3o, nome do segurado e seus dados pessoais, a remuneração, a vigência do contrato de trabalho ou de prestação de serviços. (Incluído pela Lei nº 9.983, de 2000)",
      "Falsificação",
      "de documento particular (Redação dada pela Lei nº 12.737, de 2012) Vigência",
      "Art. 298 -",
      "Falsificar, no todo ou em parte, documento particular ou alterar documento particular verdadeiro:",
      "Pena - reclusão, de um a cinco anos, e multa.",
      "Falsificação de cartão (Incluído pela Lei nº 12.737, de 2012) Vigência",
      "Parágrafo único. Para fins do disposto no caput, equipara-se a documento particular o cartão de crédito ou débito. (Incluído pela Lei nº 12.737, de 2012) Vigência",
      "Falsidade ideológica",
      "Art.",
      "299 - Omitir, em documento público ou particular, declaração que dele devia constar:",
      "Pena - reclusão, de um a cinco anos, e multa.",
      "Parágrafo único - Se o agente é funcionário público, aumenta-se a pena de sexta parte.",
      "Falso reconhecimento de",
      "firma ou letra",
      "Art. 300 - Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que o não seja:",
      "Pena - reclusão, de um a cinco anos, e multa, se o documento é público; e de um a três anos, e multa, se o documento é particular.",
      "Certidão ou atestado",
      "ideologicamente falso",
      "Art. 301 - Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância:",
      "Pena - detenção, de dois meses a um ano.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    const porNumero = new Map(artigos.map((a) => [a.referencia, a]));
    expect(porNumero.get("Art. 297")!.rubrica).toBe("Falsificação de documento público");
    expect(porNumero.get("Art. 298")!.rubrica).toBe("Falsificação de documento particular");
    expect(porNumero.get("Art. 299")!.rubrica).toBe("Falsidade ideológica");
    expect(porNumero.get("Art. 300")!.rubrica).toBe("Falso reconhecimento de firma ou letra");
    expect(porNumero.get("Art. 301")!.rubrica).toBe("Certidão ou atestado ideologicamente falso");
    for (const a of artigos) {
      expect(a.rubrica).not.toBe("Vigência");
      expect(a.texto).not.toContain("Falso reconhecimento");
      expect(a.texto).not.toContain("Certidão ou atestado");
      expect((a.paragrafos ?? []).join(" ")).not.toContain("Falsificação de documento particular");
    }
  });

  it("título legítimo Vigência da lei não perde a primeira palavra", () => {
    const texto = [
      "LEI Nº 9.999, DE 1 DE JANEIRO DE 2020",
      "Art. 1º Esta Lei dispõe sobre o assunto. Vigência da lei Art. 2º Esta Lei entra em vigor na data de sua publicação.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos[1]!.rubrica).toBe("Vigência da lei");
  });

  it("formato com linhas: rubrica do primeiro artigo após capítulo e subtítulo", () => {
    const texto = [
      "CÓDIGO PENAL",
      "TÍTULO X",
      "DOS CRIMES CONTRA A FÉ PÚBLICA",
      "CAPÍTULO III",
      "DA FALSIDADE DOCUMENTAL",
      "Falsificação de documento público",
      "Art. 297 Falsificar, no todo ou em parte, documento público: Pena - reclusão, de dois a seis anos, e multa.",
      "Falsificação de documento particular",
      "Art. 298 Falsificar, no todo ou em parte, documento particular: Pena - reclusão, de um a cinco anos, e multa.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos[0]!.rubrica).toBe("Falsificação de documento público");
    expect(artigos[0]!.capitulo_lei).toContain("FALSIDADE DOCUMENTAL");
    expect(artigos[0]!.texto).not.toContain("Falsificação de documento particular");
    expect(artigos[1]!.rubrica).toBe("Falsificação de documento particular");
  });

  it("capítulo sem rubrica: subtítulo não é roubado como título do artigo", () => {
    const texto = [
      "CÓDIGO PENAL",
      "CAPÍTULO I",
      "DOS CRIMES CONTRA A VIDA",
      "Art. 121 Matar alguem: Pena - reclusão, de seis a vinte anos.",
      "Art. 122 Induzir ou instigar alguém a suicidar-se: Pena - reclusão, de dois a seis anos.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos[0]!.rubrica).toBeUndefined();
    expect(artigos[0]!.capitulo_lei).toContain("CRIMES CONTRA A VIDA");
    expect(artigos[1]!.rubrica).toBeUndefined();
  });

  it("referência cruzada dentro do artigo não vira título", () => {
    const texto = [
      "LEI Nº 8.112, DE 11 DE DEZEMBRO DE 1990",
      "Art. 1º Esta Lei institui o regime jurídico dos servidores. Aplica-se o disposto no Art. 2º desta Lei aos casos omissos.",
      "Art. 2º Para os efeitos desta Lei, servidor é a pessoa legalmente investida em cargo público.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos[0]!.texto).toContain("Aplica-se o disposto no");
    expect(artigos[1]!.rubrica).toBeUndefined();
  });
});

describe("lerVadeMecum — reparo do título grudado no artigo anterior (texto salvo na conta)", () => {
  it("CP arts. 297 a 301 salvos: sem pontuação antes do título, nota de rodapé e anotação depois do título", () => {
    const texto = [
      "CÓDIGO PENAL",
      "Art. 296 Falsificar, fabricando-os ou alterando-os, selo público: Pena - reclusão, de dois a seis anos, e multa. § 2º Se o agente é funcionário público, aumenta-se a pena de sexta parte Falsificação de documento público1 Art. 297 Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro: Pena - reclusão, de dois a seis anos, e multa. § 4º Nas mesmas penas incorre quem omite, nos documentos mencionados, nome do segurado e seus dados pessoais Falsificação de documento particular (Redação dada pela Lei nº 12.737, de 2012) Vigência Art. 298 Falsificar, no todo ou em parte, documento particular ou alterar documento particular verdadeiro: Pena - reclusão, de um a cinco anos, e multa. Parágrafo único. Para fins do disposto no caput, equipara-se a documento particular o cartão de crédito ou débito Falsidade ideológica Art. 299 Omitir, em documento público ou particular, declaração que dele devia constar: Pena - reclusão, de um a cinco anos, e multa. Parágrafo único - Se o agente é funcionário público, aumenta-se a pena de sexta parte Falso reconhecimento de firma ou letra Art. 300 Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que o não seja: Pena - reclusão, de um a cinco anos, e multa, se o documento é público ou particular Certidão ou atestado ideologicamente falso Art. 301 Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância: Pena - detenção, de dois meses a um ano.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    const porNumero = new Map(artigos.map((a) => [a.referencia, a]));
    expect(porNumero.get("Art. 297")!.rubrica).toBe("Falsificação de documento público");
    expect(porNumero.get("Art. 298")!.rubrica).toBe("Falsificação de documento particular");
    expect(porNumero.get("Art. 299")!.rubrica).toBe("Falsidade ideológica");
    expect(porNumero.get("Art. 300")!.rubrica).toBe("Falso reconhecimento de firma ou letra");
    expect(porNumero.get("Art. 301")!.rubrica).toBe("Certidão ou atestado ideologicamente falso");
    for (const a of artigos) {
      const corpo = `${a.texto} ${(a.paragrafos ?? []).join(" ")}`;
      expect(a.rubrica).not.toBe("Vigência");
      expect(corpo).not.toContain("Falsificação de documento público");
      expect(corpo).not.toContain("Falsificação de documento particular");
      expect(corpo).not.toContain("Falso reconhecimento");
      expect(corpo).not.toContain("Certidão ou atestado");
    }
    // O texto do artigo anterior fica inteiro, só sem o título do seguinte.
    expect(porNumero.get("Art. 296")!.paragrafos!.join(" ")).toContain("sexta parte");
    expect(porNumero.get("Art. 297")!.paragrafos!.join(" ")).toContain("dados pessoais");
    expect(porNumero.get("Art. 299")!.paragrafos!.join(" ")).toContain("sexta parte");
  });

  it("hierarquia colada no título: capítulo fica no capítulo e título vai para o artigo", () => {
    const texto = [
      "CÓDIGO PENAL",
      "Art. 296 Falsificar selo público: Pena - reclusão, de dois a seis anos, e multa. CAPÍTULO III DA FALSIDADE DOCUMENTAL Falsificação de documento público Art. 297 Falsificar, no todo ou em parte, documento público: Pena - reclusão, de dois a seis anos, e multa.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    const art297 = artigos.find((a) => a.referencia === "Art. 297")!;
    expect(art297.rubrica).toBe("Falsificação de documento público");
    expect(art297.capitulo_lei).toContain("FALSIDADE DOCUMENTAL");
    expect(art297.capitulo_lei).not.toContain("Falsificação de documento público");
    const art296 = artigos.find((a) => a.referencia === "Art. 296")!;
    expect(`${art296.texto} ${(art296.paragrafos ?? []).join(" ")}`).not.toContain(
      "Falsificação de documento público",
    );
  });

  it("artigo sem rubrica não rouba frase completa nem nome de instituição do anterior", () => {
    const texto = [
      "LEI Nº 9.999, DE 1 DE JANEIRO DE 2020",
      "Art. 1º Esta Lei dispõe sobre o assunto. Aplica-se o disposto neste artigo aos servidores públicos. Art. 2º O regulamento disporá sobre a forma de execução desta Lei, na forma da Lei Complementar Art. 3º Esta Lei entra em vigor na data de sua publicação.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos[1]!.rubrica).toBeUndefined();
    expect(artigos[2]!.rubrica).toBeUndefined();
    expect(artigos[0]!.texto).toContain("Aplica-se o disposto neste artigo aos servidores públicos.");
    expect(artigos[1]!.texto).toContain("Lei Complementar");
  });
});
