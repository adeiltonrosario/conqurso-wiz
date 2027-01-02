import { describe, expect, it } from "vitest";
import { lerVadeMecum, montarArvoreLei, referenciaArtigo } from "./vademecum";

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

describe("lerVadeMecum — Lei 9.099 salva: art. 3º não fica fundido no art. 2º", () => {
  const texto9099 = [
    "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
    "CAPÍTULO I",
    "Disposições Gerais",
    "Art. 1º Os Juizados Especiais Cíveis e Criminais serão criados pela União e pelos Estados.",
    "Art. 2º O processo orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, buscando, sempre que possível, a conciliação ou a transação.",
    "CAPÍTULO II",
    "DOS JUIZADOS ESPECIAIS CÍVEIS",
    "SEÇÃO I",
    "DA COMPETÊNCIA",
    "ART. 3º O Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cíveis de menor complexidade, assim consideradas:",
    "I - as causas cujo valor não exceda a quarenta vezes o salário mínimo;",
    "II - as enumeradas no art. 275, inciso II, do Código de Processo Civil;",
    "III - a ação de despejo para uso próprio;",
    "IV - as ações possessórias sobre bens imóveis de valor não excedente ao fixado no inciso I deste artigo.",
    "§ 1º Compete ao Juizado Especial promover a execução dos seus julgados.",
    "Art. 4º É competente, para as causas previstas nesta Lei, o Juizado do foro do domicílio do réu.",
    "Art . 8º Não poderão ser partes o incapaz e o preso. § 1o Somente serão admitidas a propor ação perante o Juizado Especial: I. as pessoas físicas capazes; II. as microempresas; III. as pessoas jurídicas qualificadas como Organização da Sociedade Civil de Interesse Público. § 2º O maior de dezoito anos poderá ser autor.",
    "Art. 9º Nas causas de valor até vinte salários mínimos, as partes comparecerão pessoalmente.",
  ].join("\n");

  it("separa arts. 2º e 3º na forma salva, sem perder texto nem duplicar", () => {
    const leis = lerVadeMecum(texto9099);
    expect(leis).toHaveLength(1);
    // Cabeçalho oficial inteiro: o ano não se perde do nome da lei.
    expect(leis[0]!.nome).toContain("9.099");
    expect(leis[0]!.nome).toContain("1995");
    const artigos = leis[0]!.artigos;
    expect(artigos.map((a) => a.referencia)).toEqual([
      "Art. 1º",
      "Art. 2º",
      "Art. 3º",
      "Art. 4º",
      "Art. 8º",
      "Art. 9º",
    ]);
    const art2 = artigos[1]!;
    const art3 = artigos[2]!;
    expect(art2.texto).toContain("oralidade");
    expect(art2.texto).not.toContain("despejo para uso próprio");
    expect((art2.paragrafos ?? []).join(" ")).not.toContain("possessórias");
    expect(art3.texto).toContain("menor complexidade");
    expect(art3.paragrafos).toEqual([
      "I - as causas cujo valor não exceda a quarenta vezes o salário mínimo;",
      "II - as enumeradas no art. 275, inciso II, do Código de Processo Civil;",
      "III - a ação de despejo para uso próprio;",
      "IV - as ações possessórias sobre bens imóveis de valor não excedente ao fixado no inciso I deste artigo.",
      "§ 1º Compete ao Juizado Especial promover a execução dos seus julgados.",
    ]);
    // Vizinhos intactos e referência cruzada não vira artigo.
    expect(artigos[3]?.texto).toContain("domicílio do réu");
    expect(artigos.some((a) => a.referencia === "Art. 275")).toBe(false);
  });

  it("art. 8º com espaço antes do ponto e incisos com ponto separam", () => {
    const artigos = lerVadeMecum(texto9099)[0]!.artigos;
    const art8 = artigos.find((a) => a.referencia === "Art. 8º")!;
    expect(art8.texto).toContain("Não poderão ser partes");
    expect(art8.paragrafos!.some((p) => p.startsWith("§ 1o"))).toBe(true);
    expect(art8.paragrafos!.some((p) => p.startsWith("III."))).toBe(true);
    expect(art8.paragrafos!.some((p) => p.startsWith("§ 2º"))).toBe(true);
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

describe("CP salvo conferido no publicado — título do 296 repetido e ordem", () => {
  it("rubrica repetida do art. 296 perde para o título grudado no fim do anterior", () => {
    // Formato conferido em Leis: 297, 298, 300 e 301 exibiam
    // "Falsificação do selo ou sinal público" (título do 296) e o título
    // certo continuava grudado no fim do artigo anterior.
    const selo = "Falsificação do selo ou sinal público";
    const texto = [
      "CÓDIGO PENAL",
      selo,
      "Art. 296 Falsificar, fabricando-os ou alterando-os, selo público: Pena - reclusão, de dois a seis anos, e multa. § 2º Se o agente é funcionário público, aumenta-se a pena de sexta parte. Falsificação de documento público",
      selo,
      "Art. 297 Falsificar, no todo ou em parte, documento público: Pena - reclusão, de dois a seis anos, e multa. § 4º Nas mesmas penas incorre quem omite nome do segurado em documento de prestação de serviços. (Incluído pela Lei nº 9.983, de 2000) Falsificação de documento particular (Redação dada pela Lei nº 12.737, de 2012) Vigência",
      selo,
      "Art. 298 Falsificar, no todo ou em parte, documento particular: Pena - reclusão, de um a cinco anos, e multa. Falsificação de cartão de crédito ou débito (Incluído pela Lei nº 12.737, de 2012) Vigência Parágrafo único. Para fins do disposto no caput, equipara-se a documento particular o cartão de crédito ou débito.",
      "Falsidade ideológica",
      "Art. 299 Omitir, em documento público ou particular, declaração que dele devia constar: Pena - reclusão, de um a cinco anos, e multa. Parágrafo único - Se o agente é funcionário público, aumenta-se a pena de sexta parte. Falso reconhecimento de firma ou letra",
      selo,
      "Art. 300 Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que o não seja: Pena - reclusão, de um a cinco anos, e multa, se o documento é público ou particular. Certidão ou atestado ideologicamente falso",
      selo,
      "Art. 301 Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância: Pena - detenção, de dois meses a um ano. Falsidade material de atestado ou certidão § 1º Se o agente é médico, a pena é de detenção, de um mês a um ano. § 2º Se o crime é praticado com o fim de lucro, aplica-se também a multa.",
      selo,
      "Art. 302 Dar o médico, no exercício da sua profissão, atestado falso: Pena - detenção, de um mês a um ano. Fraudes em certames de interesse público",
      selo,
      "Art. 311-A Utilizar ou divulgar, indevidamente, conteúdo sigiloso de processo seletivo: Pena - detenção, de um a quatro anos, e multa. Peculato",
      selo,
      "Art. 312 Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo: Pena - reclusão, de dois a doze anos, e multa. Peculato mediante erro de outrem",
      selo,
      "Art. 313 Apropriar-se de dinheiro ou qualquer utilidade que, no exercício do cargo, recebeu por erro de outrem: Pena - reclusão, de um a quatro anos, e multa.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    const porNumero = new Map(artigos.map((a) => [a.referencia, a]));
    expect(porNumero.get("Art. 296")!.rubrica).toBe(selo);
    expect(porNumero.get("Art. 297")!.rubrica).toBe("Falsificação de documento público");
    expect(porNumero.get("Art. 298")!.rubrica).toBe("Falsificação de documento particular");
    // Subtítulo interno do 298 não rouba o título certo do 299.
    expect(porNumero.get("Art. 299")!.rubrica).toBe("Falsidade ideológica");
    expect(porNumero.get("Art. 300")!.rubrica).toBe("Falso reconhecimento de firma ou letra");
    expect(porNumero.get("Art. 301")!.rubrica).toBe("Certidão ou atestado ideologicamente falso");
    // Título do 302 grudado no fim do caput do 301, antes dos parágrafos.
    expect(porNumero.get("Art. 302")!.rubrica).toBe("Falsidade material de atestado ou certidão");
    expect(porNumero.get("Art. 311-A")!.rubrica).toBe(
      "Fraudes em certames de interesse público",
    );
    expect(porNumero.get("Art. 312")!.rubrica).toBe("Peculato");
    expect(porNumero.get("Art. 313")!.rubrica).toBe("Peculato mediante erro de outrem");
    for (const a of artigos.slice(1)) {
      const corpo = `${a.texto} ${(a.paragrafos ?? []).join(" ")}`;
      expect(corpo).not.toContain("Falsificação de documento particular");
      expect(corpo).not.toContain("Falso reconhecimento");
      expect(corpo).not.toContain("Certidão ou atestado");
      expect(corpo).not.toContain("Falsidade material de atestado");
    }
    expect(artigos.map((a) => a.referencia)).toEqual([
      "Art. 296",
      "Art. 297",
      "Art. 298",
      "Art. 299",
      "Art. 300",
      "Art. 301",
      "Art. 302",
      "Art. 311-A",
      "Art. 312",
      "Art. 313",
    ]);
  });

  it("árvore preserva a ordem legal mesmo com capítulo lido diferente no meio", () => {
    const mk = (n: number, capitulo: string) => ({
      artigo: {
        referencia: `Art. ${n}`,
        texto: "texto",
        paragrafos: [],
        titulo: "TÍTULO X",
        capitulo_lei: capitulo,
        secao: "",
      },
      indice: n,
    });
    const itens = [
      mk(297, "CAPÍTULO II"),
      mk(298, "CAPÍTULO II"),
      mk(299, "CAPÍTULO III DA FALSIDADE DOCUMENTAL"),
      mk(300, "CAPÍTULO II"),
      mk(301, "CAPÍTULO II"),
      mk(311, "CAPÍTULO II"),
    ];
    const ordem = montarArvoreLei(itens).flatMap((t) =>
      t.capitulos.flatMap((c) => c.secoes.flatMap((s) => s.artigos.map((a) => a.artigo.referencia))),
    );
    expect(ordem).toEqual(["Art. 297", "Art. 298", "Art. 299", "Art. 300", "Art. 301", "Art. 311"]);
  });
});

describe("CP salvo conferido — 306 longo, 308/310 sem título, 312 Peculato, duplicação", () => {
  it("título longo do 306 entra; 308 e 310 perdem o título repetido do 296; 312 ganha Peculato", () => {
    const selo = "Falsificação do selo ou sinal público";
    const longo306 =
      "Falsificação do sinal empregado no contraste de metal precioso ou na fiscalização alfandegária, ou para outros fins";
    const texto = [
      "CÓDIGO PENAL",
      selo,
      "Art. 296 Falsificar selo público: Pena - reclusão, de dois a seis anos, e multa.",
      "Supressão de documento",
      "Art. 305 Destruir documento público ou particular verdadeiro: Pena - reclusão, de dois a seis anos, e multa, se o documento é particular. CAPÍTULO IV DE OUTRAS FALSIDADES " +
        longo306,
      selo,
      "Art. 306 Falsificar marca ou sinal empregado pelo poder público: Pena - reclusão, de dois a seis anos, e multa. Parágrafo único - Se a marca é de fiscalização sanitária: Pena - detenção, de um a três anos, e multa.",
      "Falsa identidade",
      "Art. 307 Atribuir-se falsa identidade para obter vantagem: Pena - detenção, de três meses a um ano, ou multa.",
      selo,
      "Art. 308 Usar, como próprio, documento de identidade alheia: Pena - detenção, de quatro meses a dois anos, e multa.",
      "Fraude de lei sobre estrangeiro",
      "Art. 309 Usar o estrangeiro nome que não é o seu: Pena - detenção, de um a três anos, e multa. Parágrafo único - Atribuir a estrangeiro falsa qualidade para promover-lhe a entrada em território nacional: Pena - reclusão, de um a quatro anos, e multa.",
      selo,
      "Art. 310 Prestar-se a figurar como proprietário de ação pertencente a estrangeiro: Pena - detenção, de seis meses a três anos, e multa.",
      "Fraudes em certames de interesse público",
      "Art. 311-A Utilizar conteúdo sigiloso de processo seletivo: Pena - detenção, de um a quatro anos, e multa. TÍTULO XI DOS CRIMES CONTRA A ADMINISTRAÇÃO PÚBLICA CAPÍTULO I DOS CRIMES PRATICADOS POR FUNCIONÁRIO PÚBLICO CONTRA A ADMINISTRAÇÃO EM GERAL Peculato",
      selo,
      "Art. 312 Apropriar-se o funcionário público de dinheiro de que tem a posse em razão do cargo: Pena - reclusão, de dois a doze anos, e multa. Peculato mediante erro de outrem",
      selo,
      "Art. 313 Apropriar-se de dinheiro que recebeu por erro de outrem: Pena - reclusão, de um a quatro anos, e multa.",
    ].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    const porNumero = new Map(artigos.map((a) => [a.referencia, a]));
    expect(porNumero.get("Art. 306")!.rubrica).toBe(longo306);
    expect(porNumero.get("Art. 307")!.rubrica).toBe("Falsa identidade");
    // Arts. 308 e 310 não têm título na lei: nada de repetir o do 296.
    expect(porNumero.get("Art. 308")!.rubrica).toBeUndefined();
    expect(porNumero.get("Art. 309")!.rubrica).toBe("Fraude de lei sobre estrangeiro");
    expect(porNumero.get("Art. 310")!.rubrica).toBeUndefined();
    expect(porNumero.get("Art. 312")!.rubrica).toBe("Peculato");
    expect(porNumero.get("Art. 312")!.capitulo_lei).not.toContain("Peculato");
    expect(porNumero.get("Art. 313")!.rubrica).toBe("Peculato mediante erro de outrem");
    const corpo305 = `${porNumero.get("Art. 305")!.texto} ${(porNumero.get("Art. 305")!.paragrafos ?? []).join(" ")}`;
    expect(corpo305).not.toContain("Falsificação do sinal empregado");
  });

  it("bloco repetido no arquivo não duplica artigo (Top 7 sem repetir)", () => {
    const bloco = [
      "Falsificação de documento público",
      "Art. 297 Falsificar documento público: Pena - reclusão, de dois a seis anos, e multa.",
      "Falsificação de documento particular",
      "Art. 298 Falsificar documento particular: Pena - reclusão, de um a cinco anos, e multa.",
    ];
    const texto = ["CÓDIGO PENAL", ...bloco, ...bloco].join("\n");
    const artigos = lerVadeMecum(texto)[0]!.artigos;
    expect(artigos.map((a) => a.referencia)).toEqual(["Art. 297", "Art. 298"]);
  });

  it("árvore não repete cabeçalho de capítulo com e sem subtítulo", () => {
    const mk = (n: number, capitulo: string) => ({
      artigo: {
        referencia: `Art. ${n}`,
        texto: "texto",
        paragrafos: [],
        titulo: "TÍTULO X",
        capitulo_lei: capitulo,
        secao: "",
      },
      indice: n,
    });
    const itens = [
      mk(297, "CAPÍTULO III DA FALSIDADE DOCUMENTAL"),
      mk(298, "CAPÍTULO III"),
      mk(299, "CAPÍTULO III DA FALSIDADE DOCUMENTAL Falsificação do selo ou sinal público"),
      mk(300, "CAPÍTULO III DA FALSIDADE DOCUMENTAL"),
    ];
    const arvore = montarArvoreLei(itens);
    expect(arvore).toHaveLength(1);
    expect(arvore[0]!.capitulos).toHaveLength(1);
    expect(arvore[0]!.capitulos[0]!.nome).toContain("FALSIDADE DOCUMENTAL");
    expect(arvore[0]!.capitulos[0]!.nome).not.toContain("Falsificação do selo");
  });
});

describe("completarArtigosAusentes — texto salvo que omite artigo do edital", () => {
  it("Lei 9.099 salva sem o art. 3º: completa pelo oficial na ordem, sem duplicar nem trocar o salvo", async () => {
    const { completarArtigosAusentes } = await import("./vademecum");
    const salva = lerVadeMecum(
      [
        "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
        "CAPÍTULO I",
        "Disposições Gerais",
        "Art. 1º Os Juizados Especiais Cíveis e Criminais serão criados pela União e pelos Estados.",
        "Art. 2º O processo orientar-se-á pelos critérios da oralidade e da celeridade.",
        "CAPÍTULO II",
        "DOS JUIZADOS ESPECIAIS CÍVEIS",
        "Art. 4º É competente o Juizado do foro do domicílio do réu.",
        "Art. 8º Não poderão ser partes o incapaz e o preso.",
      ].join("\n"),
    )[0]!;
    const oficial = lerVadeMecum(
      [
        "LEI Nº 9.099, DE 26 DE SETEMBRO DE 1995",
        "Art. 2º O processo orientar-se-á pelos critérios da oralidade, simplicidade e celeridade.",
        "Capítulo II",
        "Dos Juizados Especiais Cíveis",
        "Seção I",
        "Da Competência",
        "Art. 3º O Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cíveis de menor complexidade, assim consideradas:",
        "I - as causas cujo valor não exceda a quarenta vezes o salário mínimo;",
        "III - a ação de despejo para uso próprio;",
        "IV - as ações possessórias sobre bens imóveis.",
        "§ 1º Compete ao Juizado Especial promover a execução dos seus julgados.",
        "Art. 4º É competente o Juizado do foro do domicílio do réu.",
      ].join("\n"),
    )[0]!;
    const { artigos, completados } = completarArtigosAusentes(salva.artigos, oficial.artigos);
    expect(completados).toEqual(["3"]);
    expect(artigos.map((a) => a.referencia)).toEqual([
      "Art. 1º",
      "Art. 2º",
      "Art. 3º",
      "Art. 4º",
      "Art. 8º",
    ]);
    // O salvo não é sobrescrito: art. 2º continua o texto salvo.
    expect(artigos[1]!.texto).toBe(salva.artigos[1]!.texto);
    const art3 = artigos[2]!;
    expect(art3.texto).toContain("menor complexidade");
    expect(art3.paragrafos!.some((p) => p.startsWith("III -"))).toBe(true);
    expect(art3.paragrafos!.some((p) => p.startsWith("IV -"))).toBe(true);
    expect(art3.paragrafos!.some((p) => p.startsWith("§ 1º"))).toBe(true);
    // Completar de novo não duplica.
    expect(completarArtigosAusentes(artigos, oficial.artigos).completados).toEqual([]);
  });
});

describe("filtro Top 7 mostra todos — milhar e completação (27/12/2026)", () => {
  it("CPC: Art. 1.004/1.012/1.021/1.026 não viram Art. 1", async () => {
    const { referenciaArtigo, numeroArtigo } = await import("./vademecum");
    const lei = lerVadeMecum(
      [
        "LEI Nº 13.105, DE 16 DE MARÇO DE 2015",
        "Art. 997. Cada parte interporá o recurso independentemente.",
        "Art. 998. O recorrente poderá desistir do recurso.",
        "Art. 1.004. O prazo para interposição de recurso conta-se da data da intimação.",
        "Art. 1.012. A apelação terá efeito suspensivo.",
        "Art. 1.021. Contra decisão monocrática caberá agravo interno.",
        "Art. 1.026. Os embargos de declaração não possuem efeito suspensivo.",
      ].join("\n"),
    )[0]!;
    expect(lei.artigos.map(referenciaArtigo)).toEqual([
      "997", "998", "1004", "1012", "1021", "1026",
    ]);
    expect(lei.artigos.map(numeroArtigo)).toEqual([997, 998, 1004, 1012, 1021, 1026]);
  });

  it("completa só os faltantes do Top 7, inclusive fundido no anterior do oficial", async () => {
    const { completarArtigosAusentes, referenciaArtigo } = await import("./vademecum");
    const salva = lerVadeMecum(
      [
        "LEI Nº 12.153, DE 22 DE DEZEMBRO DE 2009",
        "Art. 2º Compete ao Juizado Especial da Fazenda Pública processar causas.",
        "Art. 3º O juiz poderá, de ofício, deferir providências cautelares.",
        "Art. 7º Não haverá prazo em dobro para a Fazenda Pública.",
        "Art. 8º Os representantes judiciais poderão conciliar e transigir.",
        "Art. 13. Tratando-se de obrigação de pequeno valor, o pagamento será feito.",
      ].join("\n"),
    )[0]!;
    const oficial = lerVadeMecum(
      [
        "LEI Nº 12.153, DE 22 DE DEZEMBRO DE 2009",
        "Art. 13. Tratando-se de obrigação de pequeno valor, o pagamento será feito no prazo. Art. 18. É cabível o pedido de uniformização de interpretação de lei quando houver divergência entre decisões sobre questões de direito material.",
        "Art. 19. Aplica-se subsidiariamente o disposto na Lei dos Juizados Especiais.",
        "Art. 20. Esta Lei entra em vigor na data de sua publicação oficial.",
      ].join("\n"),
    )[0]!;
    const { artigos, completados } = completarArtigosAusentes(salva.artigos, oficial.artigos, ["18"]);
    expect(completados).toEqual(["18"]);
    expect(artigos.map(referenciaArtigo)).toEqual(["2", "3", "7", "8", "13", "18"]);
    expect(artigos.at(-1)!.texto).toContain("uniformização");
  });

  it("ADCT é lei separada: arts. 41/92 não duplicam na CF", () => {
    const leis = lerVadeMecum([
      "CONSTITUIÇÃO FEDERAL",
      "Art. 41. São estáveis após três anos de efetivo exercício os servidores nomeados.",
      "Art. 92. São órgãos do Poder Judiciário: I - o Supremo Tribunal Federal; I-A - o Conselho Nacional de Justiça; II - o Superior Tribunal de Justiça.",
      "ATO DAS DISPOSIÇÕES CONSTITUCIONAIS TRANSITÓRIAS",
      "Art. 41. Os Poderes Executivo, Legislativo e Judiciário publicarão os valores.",
      "Art. 92. Fica criado o Fundo de Combate e Erradicação da Pobreza.",
    ].join("\n"));
    expect(leis).toHaveLength(2);
    expect(leis[0]!.artigos.map(referenciaArtigo)).toEqual(["41", "92"]);
    expect(leis[0]!.artigos[1]!.paragrafos?.some((x) => x.startsWith("I-A"))).toBe(true);
    expect(leis[1]!.nome).toContain("TRANSITÓRIAS");
  });

  it("completa art. 396 com caput vigente, não redação antiga nem citação", async () => {
    const { completarArtigosAusentes } = await import("./vademecum");
    const salvos = lerVadeMecum("CÓDIGO DE PROCESSO PENAL\nArt. 395. A denúncia ou queixa será rejeitada quando for manifestamente inepta.\nArt. 397. Após o cumprimento do disposto no art. 396 deste Código, o juiz deverá absolver sumariamente o acusado.")[0]!.artigos;
    const oficiais = lerVadeMecum([
      "CÓDIGO DE PROCESSO PENAL",
      "Art. 396. (Revogado pela Lei nº 11.719, de 2008).",
      "Art. 396. Nos procedimentos ordinário e sumário, oferecida a denúncia ou queixa, o juiz, se não a rejeitar liminarmente, recebê-la-á e ordenará a citação do acusado para responder à acusação, por escrito, no prazo de 10 (dez) dias.",
    ].join("\n"))[0]!.artigos;
    const { artigos, completados } = completarArtigosAusentes(salvos, oficiais, ["396"]);
    expect(completados).toEqual(["396"]);
    expect(artigos.find((a) => referenciaArtigo(a) === "396")!.texto).toContain("procedimentos ordinário e sumário");
  });
});

describe("lerVadeMecum — ordem legal sem mescla (02/01/2027)", () => {
  it("CF: art. 77 fora de ordem volta para depois do 30, um bloco por artigo", () => {
    const texto = [
      "CONSTITUIÇÃO DA REPÚBLICA FEDERATIVA DO BRASIL DE 1988",
      "Art. 1º A República Federativa do Brasil constitui-se em Estado Democrático de Direito.",
      "Art. 2º São Poderes da União o Legislativo, o Executivo e o Judiciário.",
      "Art. 28. A organização dos Estados, do Distrito Federal e dos Municípios.",
      "Art. 29. O Município reger-se-á por lei orgânica, votada em dois turnos.",
      "Art. 77. A eleição do Presidente da República realizar-se-á no primeiro domingo de outubro.",
      "Art. 30. Compete aos Municípios legislar sobre assuntos de interesse local.",
      "Art. 29. O Município reger-se-á por lei orgânica.",
    ].join("\n");
    const artigos = lerVadeMecum(texto).flatMap((l) => l.artigos);
    expect(artigos.map((a) => a.referencia)).toEqual([
      "Art. 1º", "Art. 2º", "Art. 28", "Art. 29", "Art. 30", "Art. 77",
    ]);
    // duplicado fica a ocorrência mais completa
    expect(artigos[3]?.texto).toContain("dois turnos");
  });

  it("Lei 8.112: começa no art. 1º, 13 depois do 3º, sem mesclar 13+1º", () => {
    const texto =
      "LEI Nº 8.112, DE 11 DE DEZEMBRO DE 1990 TÍTULO I DAS DISPOSIÇÕES PRELIMINARES " +
      "Art. 13. A posse dar-se-á pela assinatura do respectivo termo. " +
      "Art. 1º Esta Lei institui o Regime Jurídico dos Servidores Públicos Civis da União. " +
      "Art. 2º Para os efeitos desta Lei, servidor é a pessoa legalmente investida em cargo público. " +
      "Art. 3º Cargo público é o conjunto de atribuições e responsabilidades. " +
      "Parágrafo único. Os cargos públicos são acessíveis a todos os brasileiros.";
    const artigos = lerVadeMecum(texto).flatMap((l) => l.artigos);
    expect(artigos.map((a) => a.referencia)).toEqual(["Art. 1º", "Art. 2º", "Art. 3º", "Art. 13"]);
    expect(artigos[0]!.texto).not.toContain("posse");
    expect((artigos[2]?.paragrafos ?? []).join(" ")).toContain("Parágrafo único");
  });

  it("CP: título Embriaguez sobre o art. 28, não sobre o 29; 311-A entre 311 e 312", () => {
    const texto =
      "CÓDIGO PENAL Embriaguez Art. 28. Não excluem a imputabilidade penal: I - a emoção ou a paixão; " +
      "II - a embriaguez, voluntária ou culposa. Parágrafo único. A embriaguez acidental completa isenta de pena. " +
      "Concurso de pessoas Art. 29. Quem, de qualquer modo, concorre para o crime incide nas penas. " +
      "Art. 312. Apropriar-se o funcionário público de dinheiro de que tem a posse. " +
      "Art. 311. Fraudar certame de interesse público. Art. 311-A. Utilizar conteúdo sigiloso de concurso.";
    const artigos = lerVadeMecum(texto).flatMap((l) => l.artigos);
    expect(artigos.map((a) => a.referencia)).toEqual([
      "Art. 28", "Art. 29", "Art. 311", "Art. 311-A", "Art. 312",
    ]);
    expect(artigos[0]!.rubrica).toBe("Embriaguez");
    expect(artigos[1]!.rubrica).toBe("Concurso de pessoas");
  });

  it("lei densa com número faltando ganha lacuna nomeada, sem inventar texto", () => {
    const partes = ["LEI Nº 8.112, DE 11 DE DEZEMBRO DE 1990"];
    for (let n = 1; n <= 12; n++) {
      if (n === 6) continue;
      partes.push(`Art. ${n}${n <= 9 ? "º" : ""} Texto vigente do artigo ${n} desta lei, com conteúdo suficiente.`);
    }
    const artigos = lerVadeMecum(partes.join(" ")).flatMap((l) => l.artigos);
    const lacuna = artigos.find((a) => a.referencia === "Art. 6º");
    expect(lacuna?.texto).toContain("lacuna nomeada");
    expect(artigos.map((a) => a.referencia)).toEqual(
      Array.from({ length: 12 }, (_, i) => `Art. ${i + 1}${i + 1 <= 9 ? "º" : ""}`),
    );
  });

  it("texto oficial CF/8.112/CP: caput completo, Embriaguez dentro do art. 28", () => {
    const cf = lerVadeMecum([
      "CONSTITUIÇÃO DA REPÚBLICA FEDERATIVA DO BRASIL DE 1988",
      "TÍTULO I",
      "Dos Princípios Fundamentais",
      "Art. 1º A República Federativa do Brasil, formada pela união indissolúvel dos Estados e Municípios e do Distrito Federal, constitui-se em Estado Democrático de Direito e tem como fundamentos:",
      "I - a soberania;",
      "Parágrafo único. Todo o poder emana do povo, que o exerce por meio de representantes eleitos ou diretamente, nos termos desta Constituição.",
      "Art. 2º São Poderes da União, independentes e harmônicos entre si, o Legislativo, o Executivo e o",
      "Judiciário.",
      "Art. 3º Constituem objetivos fundamentais da República Federativa do Brasil:",
      "Art. 5º Todos são iguais perante a lei, sem distinção de qualquer natureza.",
    ].join("\n"))[0]!;
    const porRef = new Map(cf.artigos.map((a) => [a.referencia, a]));
    expect(porRef.get("Art. 1º")!.texto).toContain("A República Federativa do Brasil, formada");
    expect(porRef.get("Art. 2º")!.rubrica).toBeUndefined();
    expect(porRef.get("Art. 2º")!.texto).toContain("o Judiciário.");
    expect(porRef.get("Art. 3º")!.rubrica).toBeUndefined();
    expect(porRef.get("Art. 5º")!.texto).toContain("Todos são iguais perante a lei");

    const lei = lerVadeMecum([
      "LEI Nº 8.112, DE 11 DE DEZEMBRO DE 1990",
      "PUBLICAÇÃO CONSOLIDADA DA LEI Nº 8.112, DE 11 DE DEZEMBRO DE 1990, DETERMINADA PELO",
      "ART. 13 DA LEI Nº 9.527, DE 10 DE DEZEMBRO DE 1997.",
      "Art. 1 o Esta Lei institui o Regime Jurídico dos Servidores Públicos Civis da União.",
      "Art. 39. O disposto no artigo anterior aplica-se aos titulares de assessoria.",
      "Vantagens",
      "Art. 40. Vencimento é a retribuição pecuniária pelo exercício de cargo público.",
      "Art. 41. Remuneração é o vencimento do cargo efetivo.",
    ].join("\n"))[0]!;
    expect(lei.nome).toContain("8.112");
    expect(lei.artigos.map((a) => a.referencia)).toEqual(["Art. 1º", "Art. 39", "Art. 40", "Art. 41"]);
    expect(lei.artigos[0]!.texto).toMatch(/^Esta Lei institui/);

    const cp = lerVadeMecum([
      "DECRETO-LEI N o 2.848, DE 7 DE DEZEMBRO DE 1940",
      "Emoção e paixão",
      "Art. 28 - Não excluem a imputabilidade penal:",
      "I - a emoção ou a paixão;",
      "Embriaguez",
      "II - a embriaguez, voluntária ou culposa, pelo álcool ou substância de efeitos análogos.",
      "§ 1º - É isento de pena o agente que, por embriaguez completa, era inteiramente incapaz.",
      "TÍTULO IV",
      "DO CONCURSO DE PESSOAS",
      "Art. 29 - Quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas.",
    ].join("\n"))[0]!;
    expect(cp.nome).toContain("2.848");
    expect(cp.artigos[0]!.rubrica).toBe("Emoção e paixão");
    expect(cp.artigos[0]!.paragrafos?.join(" ")).toContain("Embriaguez");
    expect(cp.artigos[1]!.rubrica).not.toBe("Embriaguez");
  });
});
