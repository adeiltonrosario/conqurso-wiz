import { MODELOS_REDACAO } from "./acervo";
import { METODO_ESTUDO_DE_CASO } from "./guias-redacao";

export type ModeloRedacao = (typeof MODELOS_REDACAO)[number];

export type RedacaoLocal = {
  titulo: string;
  introducao: string;
  desenvolvimento: string[];
  conclusao: string;
};

function primeiraMaiuscula(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function limparTema(tema: string): string {
  return tema
    .replace(/\s+/g, " ")
    .replace(/[.:;!?]+$/, "")
    .trim();
}

export function gerarTitulo(tema: string): string {
  const limpo = limparTema(tema);
  if (!limpo) return "Redação dissertativa-argumentativa";
  const conectores = ["Reflexões sobre", "A importância de", "Desafios de", "Perspectivas sobre"];
  const base = conectores[limpo.length % conectores.length];
  return `${base} ${primeiraMaiuscula(limpo)}`;
}

function marcarConectivo(
  texto: string,
  palavra: string,
  cor: "azul" | "vermelho" | "amarelo",
): string {
  const regex = new RegExp(`\\b(${palavra})\\b`, "gi");
  return texto.replace(regex, `{{${cor}|$1}}`);
}

/**
 * Marca conectivos e termos-chave com as cores do sistema.
 * Azul: adição/conclusão. Vermelho: oposição/ressalva. Amarelo: ênfase/termos-chave.
 */
export function marcarConectivos(texto: string): string {
  const azul = [
    "além disso",
    "ademais",
    "portanto",
    "assim",
    "logo",
    "desse modo",
    "por conseguinte",
    "dessa forma",
    "também",
    "e",
    "enfim",
  ];
  const vermelho = [
    "porém",
    "contudo",
    "todavia",
    "entretanto",
    "apesar de",
    "embora",
    "ainda que",
    "mesmo que",
    "no entanto",
  ];
  const amarelo = [
    "fundamental",
    "essencial",
    "importante",
    "necessário",
    "urgente",
    "imprescindível",
    "relevante",
    "preocupante",
  ];

  // Não mexe no que já está marcado (ex.: comando em {{negrito|…}} fica inteiro).
  return texto
    .split(/(\{\{[^{}]*\}\})/g)
    .map((parte) => {
      if (parte.startsWith("{{")) return parte;
      let resultado = parte;
      // Ordenar por tamanho decrescente para não quebrar expressões compostas.
      for (const palavra of [...azul].sort((a, b) => b.length - a.length)) {
        resultado = marcarConectivo(resultado, palavra, "azul");
      }
      for (const palavra of [...vermelho].sort((a, b) => b.length - a.length)) {
        resultado = marcarConectivo(resultado, palavra, "vermelho");
      }
      for (const palavra of [...amarelo].sort((a, b) => b.length - a.length)) {
        resultado = marcarConectivo(resultado, palavra, "amarelo");
      }
      return resultado;
    })
    .join("");
}

function contextualizacao(tema: string): string {
  return `No cenário contemporâneo, o tema ${tema} tornou-se alvo de intensos debates na sociedade brasileira.`;
}

function tese(tema: string): string {
  return `Diante disso, é fundamental compreender que ${tema} exige uma abordagem integrada e efetiva.`;
}

function encaminhamento(): string {
  return `Nesse sentido, o presente texto analisará as principais questões envolvidas, apresentando argumentos que justifiquem essa posição.`;
}

/** Esqueleto universal do dono: vale para qualquer tema de dissertação argumentativa. */
export function ehEsqueletoUniversal(modelo: string): boolean {
  return modelo.includes("Esqueleto universal");
}

function introducaoEsqueletoUniversal(tema: string): string {
  return marcarConectivos(
    `[Manchete negativa, se o assunto é ruim: “O crescente ${tema} {{negrito|tem se tornado uma manchete preocupante em diversos países}}.” Manchete positiva, se o assunto é bom: “${primeiraMaiuscula(tema)} {{negrito|é amplamente reconhecido(a) como uma das práticas mais enriquecedoras para o desenvolvimento humano}}.”] {{negrito|Igualmente, essa realidade se mostra também no Brasil, onde}} [índice ou dado do tema no Brasil]. {{negrito|Seja pela}} [causa 1], {{negrito|seja pela}} [causa 2], {{negrito|o problema continua a avançar}}. {{negrito|Diante da importância do tema, cabe uma análise mais aprofundada.}}`,
  );
}

function desenvolvimentoEsqueletoUniversal(tema: string): string[] {
  return [
    marcarConectivos(
      `[Causa 1] {{negrito|é um dos elementos centrais para compreender}} ${tema} no Brasil. [Explique a causa 1 com um exemplo concreto da vida real.] {{negrito|Além disso}}, [segundo efeito da causa 1]. {{negrito|Como consequência}}, [consequências: o que piora por causa disso].`,
    ),
    marcarConectivos(
      `{{negrito|Outro fator determinante é}} [causa 2]. {{negrito|Embora existam}} [o que já existe para enfrentar o problema], [por que isso ainda não basta]. {{negrito|Pesquisas têm mostrado que}} [dado ou comprovação], {{negrito|o que demonstra}} a urgência de ações contínuas e estruturadas.`,
    ),
  ];
}

function conclusaoEsqueletoUniversal(tema: string): string {
  return marcarConectivos(
    `{{negrito|Diante do exposto, é imprescindível que o Estado}} [proposta 1: quem faz, o quê e como]. {{negrito|Além disso}}, [proposta 2]. {{negrito|Assim, somente com iniciativas integradas entre governo, escola e família será possível}} [retomada do tema: enfrentar ${tema} e o resultado esperado].`,
  );
}

/** Roupa de tribunal: o mesmo esqueleto, com termos rebuscados e jurídicos. */
export function ehRoupaDeTribunal(modelo: string): boolean {
  return modelo.includes("Roupa de tribunal");
}

function introducaoTribunal(tema: string, modelo: string): string {
  const causas =
    `{{negrito|Seja em razão de}} [causa 1], {{negrito|seja em virtude de}} [causa 2], ` +
    (modelo.includes("tema-valor")
      ? `{{negrito|o problema se perpetua no país}}.`
      : `{{negrito|o problema persiste}}.`);
  const fechamento = `{{negrito|Diante da relevância da matéria, impõe-se análise aprofundada.}}`;
  if (modelo.includes("tema-valor")) {
    return marcarConectivos(
      `{{negrito|É incontroverso que}} ${tema} {{negrito|constitui uma das práticas mais enriquecedoras para o desenvolvimento humano}}. {{negrito|No cenário nacional, tal realidade não se consolida plenamente}}, pois [índice ou dado do tema no Brasil]. ${causas} ${fechamento}`,
    );
  }
  if (modelo.includes("tema-jurídico")) {
    return marcarConectivos(
      `{{negrito|À luz da Constituição Federal}}, ${tema} {{negrito|constitui garantia fundamental}} de todo cidadão. {{negrito|No cenário nacional}}, tal garantia, contudo, {{negrito|não se consolida plenamente}}, pois [obstáculo concreto no Brasil]. ${causas} ${fechamento}`,
    );
  }
  return marcarConectivos(
    `{{negrito|Constata-se a crescente incidência de}} ${tema}, {{negrito|realidade que se apresenta como preocupante em diversos países}}. {{negrito|No cenário nacional, tal fenômeno igualmente se verifica}}, com [índices ou dado do tema no Brasil]. ${causas} ${fechamento}`,
  );
}

function desenvolvimentoTribunal(tema: string): string[] {
  return [
    marcarConectivos(
      `[Causa 1] {{negrito|é elemento central para a compreensão de}} ${tema} no Brasil. [Explique a causa 1 com um exemplo concreto da vida real.] {{negrito|Além disso}}, [segundo efeito da causa 1]. {{negrito|Como consequência}}, [consequências: o que piora por causa disso].`,
    ),
    marcarConectivos(
      `{{negrito|Outro fator determinante consiste em}} [causa 2]. {{negrito|Embora existam}} [o que já existe para enfrentar o problema], {{negrito|revelam-se insuficientes}} para [resolver o problema]. {{negrito|Pesquisas têm demonstrado que}} [dado ou comprovação], {{negrito|o que evidencia}} a urgência de ações contínuas e estruturadas.`,
    ),
  ];
}

function conclusaoTribunal(tema: string, modelo: string): string {
  const abertura = modelo.includes("tema-jurídico")
    ? `{{negrito|Diante do exposto, impõe-se, portanto, a adoção de medidas pelo Estado}}, com [proposta 1: quem faz, o quê e como].`
    : `{{negrito|Diante do exposto, é imprescindível que o Poder Público}} [proposta 1: quem faz, o quê e como].`;
  return marcarConectivos(
    `${abertura} {{negrito|Além disso}}, [proposta 2]. {{negrito|Assim, somente mediante atuação integrada entre Estado, escola e família será possível}} [retomada do tema: enfrentar ${tema} e o resultado esperado].`,
  );
}

export function gerarIntroducao(tema: string, modelo: string): string {
  const limpo = limparTema(tema);
  if (ehEsqueletoUniversal(modelo)) return introducaoEsqueletoUniversal(limpo);
  if (ehRoupaDeTribunal(modelo)) return introducaoTribunal(limpo, modelo);
  return marcarConectivos(`${contextualizacao(limpo)} ${tese(limpo)} ${encaminhamento()}`);
}

export function gerarDesenvolvimento(tema: string, modelo: string): string[] {
  const limpo = limparTema(tema);

  if (ehEsqueletoUniversal(modelo)) {
    return desenvolvimentoEsqueletoUniversal(limpo);
  }

  if (ehRoupaDeTribunal(modelo)) {
    return desenvolvimentoTribunal(limpo);
  }

  if (modelo.includes("comparativa")) {
    return [
      marcarConectivos(
        `Em primeiro lugar, é preciso observar as causas que levam ${limpo} a configurar-se como problema social relevante. Fatores históricos, econômicos e culturais contribuem para essa realidade, exigindo uma análise cuidadosa.`,
      ),
      marcarConectivos(
        `Por outro lado, as consequências de ${limpo} são igualmente preocupantes. A inação ou a adoção de medidas insuficientes pode agravar desigualdades, comprometer direitos e afetar a qualidade de vida da população.`,
      ),
      marcarConectivos(
        `Assim, a comparação entre causas e consequências demonstra que a questão não admite soluções simplistas, mas sim ações coordenadas entre os diversos setores da sociedade.`,
      ),
    ];
  }

  if (modelo.includes("jurídico")) {
    return [
      marcarConectivos(
        `Primeiramente, a análise de ${limpo} deve considerar a legislação vigente e os princípios que norteiam o ordenamento jurídico brasileiro. A Constituição Federal de 1988 estabelece diretrizes fundamentais que se aplicam ao tema.`,
      ),
      marcarConectivos(
        `Ademais, a jurisprudência dos tribunais superiores tem reconhecido a relevância do assunto, consolidando entendimentos que devem ser observados na aplicação concreta da norma.`,
      ),
      marcarConectivos(
        `Portanto, a fundamentação legal oferece subsídios robustos para a compreensão do problema e para a proposição de soluções compatíveis com o sistema de direito nacional.`,
      ),
    ];
  }

  if (modelo.includes("dados")) {
    return [
      marcarConectivos(
        `Inicialmente, dados recentes indicam que ${limpo} afeta parcela significativa da população, configurando-se como desafio prioritário para as políticas públicas.`,
      ),
      marcarConectivos(
        `Além disso, especialistas da área têm alertado para os riscos da manutenção do status quo, destacando a necessidade de intervenção coordenada entre Estado e sociedade.`,
      ),
      marcarConectivos(
        `Dessa forma, a convergência entre evidências empíricas e análises técnicas reforça a urgência de medidas estruturantes.`,
      ),
    ];
  }

  // Padrão: tese + 2 argumentos
  return [
    marcarConectivos(
      `Em primeiro plano, ${limpo} representa um desafio que demanda atenção imediata, uma vez que seus efeitos se estendem por diferentes camadas da sociedade. A omissão do Estado e a desinformação da população agravam ainda mais o cenário.`,
    ),
    marcarConectivos(
      `Por conseguinte, é necessário investir em ações preventivas e corretivas que promovam a conscientização e garantam o acesso a direitos fundamentais. A educação e a fiscalização aparecem como instrumentos centrais nesse processo.`,
    ),
  ];
}

export function gerarConclusao(tema: string, modelo: string): string {
  const limpo = limparTema(tema);
  if (ehEsqueletoUniversal(modelo)) return conclusaoEsqueletoUniversal(limpo);
  if (ehRoupaDeTribunal(modelo)) return conclusaoTribunal(limpo, modelo);
  return marcarConectivos(
    `Diante do exposto, fica evidente que ${limpo} constitui questão de relevante importância para o desenvolvimento social. Assim, torna-se urgente a adoção de políticas públicas integradas, além do engajamento da sociedade civil, a fim de superar os obstáculos identificados e construir uma realidade mais justa e efetiva.`,
  );
}

export function gerarRedacaoLocal(tema: string, modelo: string): RedacaoLocal {
  return {
    titulo: gerarTitulo(tema),
    introducao: gerarIntroducao(tema, modelo),
    desenvolvimento: gerarDesenvolvimento(tema, modelo),
    conclusao: gerarConclusao(tema, modelo),
  };
}

/** Troca de tipo da tela: redação dissertativa ou estudo de caso. Sem IA. */
export type TipoTexto = "redacao" | "estudo-de-caso";

export function ehEstudoDeCaso(modelo: string): boolean {
  return modelo.includes("Estudo de caso");
}

/** Modelos de cada tipo: o jurídico/caso só aparece no estudo de caso. */
export function modelosDoTipo(tipo: TipoTexto): string[] {
  return MODELOS_REDACAO.filter((m) =>
    tipo === "estudo-de-caso" ? ehEstudoDeCaso(m) : !ehEstudoDeCaso(m),
  );
}

/**
 * Esboço local do estudo de caso, seguindo o método de 4 passos já
 * existente: fatos, questão jurídica/artigo, aplicação e resposta direta.
 */
export function gerarEstudoDeCasoLocal(caso: string): RedacaoLocal {
  const limpo = limparTema(caso);
  const [passo1, passo2, passo3, passo4] = METODO_ESTUDO_DE_CASO;
  return {
    titulo: "Estudo de caso",
    introducao: marcarConectivos(
      `{{negrito|${passo1!.passo}:}} [fatos do caso: ${limpo} — o que aconteceu, quem fez o quê, quando e onde]. {{negrito|${passo2!.passo}:}} [lei, artigo e inciso que resolvem o caso].`,
    ),
    desenvolvimento: [
      marcarConectivos(
        `{{negrito|${passo3!.passo}:}} [pegue cada fato e veja se ele se encaixa no artigo; fato que não se encaixa, não entra na resposta].`,
      ),
      marcarConectivos(
        `{{negrito|Fundamentação:}} [artigo escrito por extenso e inciso que decide, aplicado aos fatos do caso].`,
      ),
    ],
    conclusao: marcarConectivos(
      `{{negrito|${passo4!.passo}:}} [conclusão direta — sim ou não, é falta ou não é falta — citando o artigo que prova].`,
    ),
  };
}
