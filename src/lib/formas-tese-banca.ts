/**
 * Formas de pedir a tese — Cebraspe e FCC (pedido do dono, 19/12/2026:
 * "Ache isso nas bancas cespe e fcc", mostrando o cartão da VUNESP).
 *
 * Contado das questões reais de Língua Portuguesa já no acervo do
 * aplicativo (comando = último parágrafo do enunciado):
 * - Cebraspe: 44 questões de Português do estudo Agente + 19 do
 *   Policial Penal (provas PC PE 2024, PC PB 2022, PC RO 2022,
 *   SERES/PE 2022).
 * - FCC: 354 questões de Português do acervo TRT/FCC.
 * Só entra forma que apareceu em questão real; exemplo com prova,
 * ano, questão e gabarito conferidos no acervo. Nada inventado.
 */
export interface FormaTese {
  /** Trecho literal do comando, com a palavra que pede a tese. */
  comando: string;
  /** Palavra/expressão grifada dentro do comando. */
  grifo: string;
  /** O que a forma pede, em linguagem simples. */
  pede: string;
  /** Questão real do acervo onde a forma apareceu. */
  exemplo: string;
  /** Quantas vezes a forma apareceu nos comandos contados. */
  vezes: number;
}

export interface CartaoTeseBanca {
  banca: string;
  baseContagem: string;
  formas: FormaTese[];
  ondeMora: string;
  armadilha: string;
  frase: string;
}

export const TESE_CEBRASPE: CartaoTeseBanca = {
  banca: "Cebraspe",
  baseContagem:
    "Contado dos comandos das questões reais de Português do acervo Cebraspe (PC PE 2024, PC PB 2022, PC RO 2022 e SERES/PE 2022).",
  formas: [
    {
      comando: "Assinale a opção em que é corretamente resumida a posição assumida pelo autor",
      grifo: "posição assumida pelo autor",
      pede: "é a tese com outro nome: o que o autor defende na discussão inteira, resumido numa alternativa só.",
      exemplo: "PC RO 2022, Q1, gabarito E: “defesa do lugar da imaginação nas práticas científicas”.",
      vezes: 1,
    },
    {
      comando: "No texto, o autor assume posicionamento contrário",
      grifo: "assume posicionamento contrário",
      pede: "pede contra o quê o autor se posiciona — a tese dele pelo avesso: ache o que ele derruba.",
      exemplo: "PC PE 2024 (Escrivão), Q26, gabarito A.",
      vezes: 1,
    },
    {
      comando: "A partir das ideias veiculadas no texto, é correto inferir que",
      grifo: "é correto inferir",
      pede: "inferir é concluir do texto: a alternativa certa é a conclusão que o autor sustenta, não um detalhe copiado.",
      exemplo: "PC PE 2024 (Agente), Q21, gabarito A.",
      vezes: 1,
    },
    {
      comando: "Depreende-se do texto que",
      grifo: "Depreende-se",
      pede: "mesma coisa que inferir: o que se conclui das ideias do autor.",
      exemplo:
        "PC PB 2022, Q3, gabarito D: polícia comunitária implica “a busca pelo bem-estar coletivo no trabalho conjunto da polícia e da sociedade”.",
      vezes: 1,
    },
    {
      comando: "De acordo com o texto",
      grifo: "De acordo com o texto",
      pede: "só vale o que o texto sustenta; alternativa com ideia de fora, mesmo verdadeira no mundo, cai.",
      exemplo: "PC PB 2022, Q1, gabarito D; PC RO 2022, Q9, gabarito A.",
      vezes: 2,
    },
    {
      comando: "ao qualificar o mundo estudado como “um mundo que não foi feito para ser catalogado”, o autor indica",
      grifo: "o autor indica",
      pede: "o autor indica = o autor aponta a ideia dele naquele trecho; volte ao trecho citado e ache o que ele defende ali.",
      exemplo: "PC RO 2022, Q3, gabarito D.",
      vezes: 1,
    },
    {
      comando: "Infere-se da leitura do texto que, na perspectiva do autor",
      grifo: "na perspectiva do autor",
      pede: "perspectiva do autor é o ponto de vista dele: nos itens I, II e III, só fica o item que repete a tese; item com ideia trocada derruba a combinação.",
      exemplo:
        "SERES/PE 2022, Q8, gabarito D (itens II e III certos): atentar para as três dimensões do tempo é compromisso ético.",
      vezes: 1,
    },
    {
      comando: "Segundo o autor do texto",
      grifo: "Segundo o autor",
      pede: "segundo o autor = na tese dele; confira item por item contra o texto.",
      exemplo: "SERES/PE 2022, Q8, item I (errado: a memória não é para preservar a tradição).",
      vezes: 1,
    },
  ],
  ondeMora:
    "Na Cebraspe a tese mora na conclusão e nos conectivos de oposição: “no entanto”, “entretanto”, “a despeito de” — o que vem depois deles é a ideia do autor; o que vem antes costuma ser a ideia derrubada.",
  armadilha:
    "Armadilha da banca: a alternativa copia palavras do texto mas troca um elemento (quem faz, o prazo, a causa) ou traz a ideia derrubada como se fosse a tese. Em questão de itens I, II e III, um item trocado derruba todas as combinações com ele.",
  frase:
    "Cebraspe: posição assumida, posicionamento contrário, inferir, depreende-se, de acordo com o texto, perspectiva do autor — tudo pede a tese. Item trocado derruba a combinação.",
};

export const TESE_FCC: CartaoTeseBanca = {
  banca: "FCC",
  baseContagem:
    "Contado dos comandos das 354 questões reais de Português do acervo TRT/FCC (2022–2025).",
  formas: [
    {
      comando: "Depreende-se do texto que",
      grifo: "Depreende-se",
      pede: "é a forma mais repetida da FCC: o que se conclui das ideias do autor, não o detalhe copiado.",
      exemplo: "TRT 22ª 2022 (Analista), Q1, gabarito C; TRT 18ª 2023 (Técnico), Q13, gabarito E.",
      vezes: 6,
    },
    {
      comando: "o autor considera que",
      grifo: "autor considera",
      pede: "considera = julga, defende: é a tese do autor sobre o assunto.",
      exemplo:
        "TRT 9ª 2022 (Analista), Q1, gabarito C: o progresso no controle do planeta não vira vantagem para a vida nem para a felicidade.",
      vezes: 4,
    },
    {
      comando: "De acordo com o texto",
      grifo: "De acordo com o texto",
      pede: "só o que o texto sustenta entra; ideia de fora cai, mesmo sendo verdade no mundo.",
      exemplo: "TRT 14ª 2022 (Técnico), Q1.",
      vezes: 3,
    },
    {
      comando: "Conforme argumenta o autor",
      grifo: "argumenta",
      pede: "igual à VUNESP: argumenta pede o que o autor defende; no texto a mesma ideia vem com outra palavra.",
      exemplo:
        "TRT 21ª 2023 (Técnico), Q1, gabarito C: a promessa feita já pressupõe dúvida sobre o prometido.",
      vezes: 2,
    },
    {
      comando: "Segundo o autor do texto",
      grifo: "Segundo o autor",
      pede: "segundo o autor = na tese dele; a alternativa certa repete a conclusão, com as palavras trocadas.",
      exemplo: "TRT 21ª 2023 (Analista), Q1, gabarito C: há limites da ciência e da própria Natureza.",
      vezes: 2,
    },
    {
      comando: "o autor alerta, sobretudo, contra",
      grifo: "alerta, sobretudo, contra",
      pede: "alerta contra = a tese pelo avesso: ache contra o quê ele alerta; “sobretudo” marca o principal.",
      exemplo:
        "TRT 2ª 2025 (Técnico), Q1, gabarito E: contra as ações que ignoram a proteção à saúde das pessoas e dos ecossistemas.",
      vezes: 1,
    },
    {
      comando: "O autor propõe que, para que se estabeleçam novas formas de estar no mundo, é preciso",
      grifo: "autor propõe",
      pede: "propõe pede a saída que o autor defende — a tese como proposta.",
      exemplo:
        "TRT 2ª 2025 (Técnico), Q4, gabarito D: haver convergência entre objetivos pessoais, sociais e ambientais.",
      vezes: 1,
    },
    {
      comando: "Infere-se do texto",
      grifo: "Infere-se",
      pede: "inferir é concluir: a certa é a conclusão sustentada pelo texto inteiro.",
      exemplo: "TRT 15ª 2025 (Técnico TI), Q1, gabarito B.",
      vezes: 1,
    },
  ],
  ondeMora:
    "Na FCC a tese mora na conclusão do texto e depois do “mas”, do “ao contrário”, do “embora” — igual à VUNESP. O comando costuma vir curto, no fim do texto, e as alternativas são longas: compare uma a uma com a conclusão.",
  armadilha:
    "Armadilha da banca: alternativa longa que copia o texto e troca um elemento no meio (negação, causa invertida, “somente/apenas”), ou a ideia derrubada vestida de tese. “Narrador” na FCC, nas questões contadas, pediu figura de linguagem e gramática — não tese.",
  frase:
    "FCC: depreende-se, autor considera, de acordo com o texto, argumenta, segundo o autor, alerta contra, propõe, infere-se — tudo pede a tese. Alternativa longa, um elemento trocado.",
};

/** Cartão da banca do estudo ativo; null fora de Cebraspe/FCC. */
export function cartaoTeseDaBanca(banca: string): CartaoTeseBanca | null {
  const b = banca.trim().toLowerCase();
  if (b.includes("cebraspe") || b.includes("cespe")) return TESE_CEBRASPE;
  if (b.includes("fcc")) return TESE_FCC;
  return null;
}
