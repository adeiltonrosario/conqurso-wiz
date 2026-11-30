/**
 * Guias locais da tela de Redação / Estudo de Caso.
 *
 * Conteúdo fixo, sem IA e sem gastar crédito. O esboço (gerador de
 * introdução/desenvolvimento/conclusão em `redacao-local.ts`) continua sendo
 * a base de iniciar; estes guias apoiam cada parte dele.
 *
 * Contexto das provas:
 * - PC-BA — Investigador (06/12/2026): discursiva à tarde com 4 questões,
 *   nota mínima 70. Resposta direta, citando o artigo — não é redação de
 *   35 linhas.
 * - TJ SP — Escrevente (14/03/2027): redação dissertativo-argumentativa.
 * - TJ SP — Oficial de Justiça (14/03/2027): 2 questões sobre
 *   Conhecimentos Específicos, com resposta direta citando o artigo.
 */

export type GuiaBloco = {
  titulo: string;
  itens: string[];
};

export type PassoCaso = {
  passo: string;
  texto: string;
};

export type ComentarioParte = {
  parte: string;
  texto: string;
};

export type ExemploRedacao = {
  tema: string;
  introducao: string;
  desenvolvimento: string[];
  conclusao: string;
  comentarios: ComentarioParte[];
};

export type ExemploCaso = {
  caso: string;
  pergunta: string;
  resposta: string;
  analise: string[];
};

export type ContextoProva = {
  prova: string;
  texto: string;
};

/** O que uma boa introdução tem que ter: 1 parágrafo, contexto + tese. */
export const GUIA_INTRODUCAO: GuiaBloco = {
  titulo: "O que uma boa introdução tem que ter",
  itens: [
    "1 parágrafo só.",
    "Comece com o contexto: onde o tema aparece na vida real.",
    "Termine com a tese em uma frase: o que você vai defender.",
    "Não enrole: a banca quer saber logo a sua posição.",
  ],
};

/** O que cada argumento do desenvolvimento tem que ter. */
export const GUIA_DESENVOLVIMENTO: GuiaBloco = {
  titulo: "O que cada argumento tem que ter",
  itens: [
    "1 parágrafo para cada argumento (2 argumentos = 2 parágrafos).",
    "Cada parágrafo tem: a ideia + o exemplo ou dado que prova a ideia.",
    "Sem exemplo, o argumento fica vazio — use um exemplo do edital ou da vida real.",
    "Ligue os parágrafos com conectivos: além disso, por outro lado, portanto.",
  ],
};

/** O que a conclusão tem que ter: tese + proposta de intervenção. */
export const GUIA_CONCLUSAO: GuiaBloco = {
  titulo: "O que a conclusão tem que ter",
  itens: [
    "Retome a tese com outras palavras.",
    "Traga a proposta de intervenção: quem faz, o quê e como.",
    "Não traga argumento novo na conclusão.",
  ],
};

/** Método passo a passo do estudo de caso. */
export const METODO_ESTUDO_DE_CASO: PassoCaso[] = [
  {
    passo: "1. Leia o caso e sublinhe os fatos",
    texto:
      "O que aconteceu, quem fez o quê, quando e onde. Sem os fatos, não dá para achar a lei.",
  },
  {
    passo: "2. Ache a questão jurídica: qual lei, qual artigo",
    texto:
      "Pergunte: qual regra resolve este caso? Procure o artigo exato — o número e o inciso.",
  },
  {
    passo: "3. Aplique o artigo aos fatos, um por um",
    texto:
      "Pegue cada fato e veja se ele se encaixa no artigo. Fato que não se encaixa, não entra na resposta.",
  },
  {
    passo: "4. Responda direto, citando o artigo, sem enrolar",
    texto:
      "Comece com a conclusão (sim ou não, é falta ou não é falta) e depois o artigo que prova. Na PC-BA são 4 questões e a nota mínima é 70 — resposta direta vale ponto.",
  },
];

/** Checklist antes de entregar a resposta. */
export const CHECKLIST_ENTREGA: GuiaBloco = {
  titulo: "Checklist antes de entregar",
  itens: [
    "Respondi o que foi perguntado? (Não respondi outra coisa.)",
    "Citei o artigo? (Lei, número do artigo e inciso.)",
    "A conclusão responde o caso? (A última frase diz o que acontece no caso.)",
    "Li a resposta de novo antes de entregar?",
  ],
};

/** Como cada prova cobra a parte discursiva. */
export const CONTEXTO_PROVAS: ContextoProva[] = [
  {
    prova: "PC-BA — Investigador (06/12/2026)",
    texto:
      "Discursiva à tarde: 4 questões, nota mínima 70. Resposta direta, citando o artigo — não é redação de 35 linhas. Use o método do estudo de caso.",
  },
  {
    prova: "TJ SP — Escrevente (14/03/2027)",
    texto:
      "Redação dissertativo-argumentativa. Use o esboço: introdução, desenvolvimento e conclusão.",
  },
  {
    prova: "TJ SP — Oficial de Justiça (14/03/2027)",
    texto:
      "2 questões sobre Conhecimentos Específicos. Resposta direta, citando o artigo — use o método do estudo de caso.",
  },
];

/** Exemplo resolvido de redação, com tema do edital, mostrando cada parte. */
export const EXEMPLO_REDACAO: ExemploRedacao = {
  tema: "Os desafios da segurança pública no Brasil",
  introducao:
    "A segurança pública é um dos maiores desafios do Brasil. Apesar de a Constituição garantir a segurança como direito de todos e dever do Estado, a violência continua alta em muitas cidades. Diante disso, é preciso reconhecer que o problema não se resolve só com mais policiamento: ele exige investigação eficiente, integração entre os órgãos e prevenção.",
  desenvolvimento: [
    "Em primeiro lugar, a falta de integração entre os órgãos de segurança enfraquece o combate ao crime. Quando as polícias não compartilham informações, a investigação demora e o criminoso se aproveita das brechas. Um exemplo é a investigação de roubos de carga, que depende de dados de vários estados para identificar quadrilhas.",
    "Além disso, a prevenção é tão importante quanto a repressão. Investir em inteligência policial e em programas sociais nas comunidades mais violentas reduz o número de crimes antes que eles aconteçam. Por isso, a segurança pública precisa unir repressão qualificada e prevenção.",
  ],
  conclusao:
    "Diante do exposto, fica claro que a segurança pública melhora quando investigação, integração e prevenção andam juntas. Cabe ao Estado investir em inteligência policial e na integração dos órgãos de segurança, com sistemas compartilhados e formação contínua dos policiais, para que a população viva com mais segurança.",
  comentarios: [
    {
      parte: "Introdução",
      texto:
        "Contexto + tese em uma frase: o problema não se resolve só com mais policiamento.",
    },
    {
      parte: "Desenvolvimento",
      texto:
        "Cada argumento em 1 parágrafo, com exemplo: integração (exemplo do roubo de carga) e prevenção (inteligência policial e programas sociais).",
    },
    {
      parte: "Conclusão",
      texto:
        "Retoma a tese e traz a proposta: quem faz (o Estado), o quê (investir em inteligência policial e integração) e como (sistemas compartilhados e formação contínua).",
    },
  ],
};

/**
 * Caso resolvido de exemplo, com tema do edital (Lei 11.370/2009, art. 90).
 * A resposta é direta e cita o artigo — é o formato da discursiva da PC-BA.
 */
export const EXEMPLO_CASO: ExemploCaso = {
  caso: "Um policial civil ausentou-se do serviço durante o expediente, sem prévia autorização do chefe imediato, para resolver assuntos particulares. Ele voltou ao trabalho no mesmo dia.",
  pergunta: "A conduta constitui falta disciplinar? Qual?",
  resposta:
    "Sim. A conduta é falta disciplinar prevista no art. 90, I, a, da Lei nº 11.370/2009: ausentar-se do serviço durante o expediente, sem prévia autorização do chefe imediato.",
  analise: [
    "Fato 1: ele se ausentou do serviço durante o expediente — é o primeiro elemento do art. 90, I, a.",
    "Fato 2: ele não tinha prévia autorização do chefe imediato — é o segundo elemento do art. 90, I, a.",
    "Os dois elementos estão no caso, por isso é falta. Se ele tivesse prévia autorização, não seria falta — a lei diz “sem prévia autorização”.",
    "Resposta direta: sim, é falta — art. 90, I, a. Não precisa contar a história toda de novo.",
  ],
};
