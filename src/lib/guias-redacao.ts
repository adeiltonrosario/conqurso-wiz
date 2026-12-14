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
  /** Exemplo pronto logo abaixo do comando (aula do esqueleto universal). */
  exemplo?: string;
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

/**
 * Esqueleto universal do dono (arquivo "TIPO REDAÇÃO PARA TODAS AS PROVAS"):
 * o mesmo esqueleto monta qualquer tema de dissertação argumentativa.
 * Só muda o tema e o tom da manchete; os comandos de abertura são os mesmos.
 */
export const ESQUELETO_UNIVERSAL: { titulo: string; frase: string; passos: PassoCaso[] } = {
  titulo: "Esqueleto universal — para qualquer tema",
  frase: "Manchete, Brasil, dois seja — desenvolve cada seja, conclui propondo.",
  passos: [
    {
      passo: "Introdução 1 — Manchete",
      texto:
        "Assunto ruim, manchete negativa: “O crescente [tema] tem se tornado uma manchete preocupante em diversos países.” Assunto bom, manchete positiva: “[Tema] é amplamente reconhecido(a) como uma das práticas mais enriquecedoras para o desenvolvimento humano.”",
      exemplo:
        "Exemplo (assunto ruim): “O crescente uso de drogas entre jovens tem se tornado uma manchete preocupante em diversos países.” Exemplo (assunto bom): “A leitura é amplamente reconhecida como uma das práticas mais enriquecedoras para o desenvolvimento humano.”",
    },
    {
      passo: "Introdução 2 — Transição para o Brasil",
      texto:
        "Sempre uma frase remetendo ao Brasil: “Igualmente, essa realidade se mostra também no Brasil, onde índices alarmantes revelam...” ou “Entretanto, no Brasil, essa realidade não se consolida plenamente, pois...”.",
      exemplo:
        "Exemplo: “Igualmente, essa realidade se mostra também no Brasil, onde índices alarmantes revelam a expansão do consumo precoce.” Ou: “Entretanto, no Brasil, essa realidade não se consolida plenamente, pois os índices de hábitos de leitura ainda são inferiores ao esperado.”",
    },
    {
      passo: "Introdução 3 — Duas causas claras, com os dois seja",
      texto:
        "“Seja pela [causa 1], seja pela [causa 2], o problema continua a avançar” (ou “o problema se perpetua no país”). As duas causas serão retomadas nos dois desenvolvimentos.",
      exemplo:
        "Exemplo: “Seja pela vulnerabilidade social que expõe adolescentes a ambientes de risco, seja pela ausência de políticas públicas eficazes de prevenção, o problema continua a avançar.”",
    },
    {
      passo: "Introdução 4 — Fechamento",
      texto: "Sempre a mesma frase: “Diante da importância do tema, cabe uma análise mais aprofundada.”",
      exemplo:
        "Exemplo: “Diante da importância do tema, cabe uma análise mais aprofundada.” É a mesma frase em qualquer tema — só copiar.",
    },
    {
      passo: "Desenvolvimento 1 — Explique o 1º seja",
      texto:
        "“[Causa 1] é um dos elementos centrais para compreender...” + exemplo concreto + “Além disso,...” + “Como consequência,...”.",
      exemplo:
        "Exemplo: “A vulnerabilidade social é um dos elementos centrais para compreender o avanço do consumo de drogas entre jovens brasileiros... Além disso, a ausência de espaços de lazer... Como consequência, aumentam os índices de evasão escolar, violência urbana e internações hospitalares.”",
    },
    {
      passo: "Desenvolvimento 2 — Explique o 2º seja",
      texto:
        "“Outro fator determinante é [causa 2].” + “Embora existam...” + “Pesquisas têm mostrado que..., o que demonstra...”.",
      exemplo:
        "Exemplo: “Outro fator determinante é a insuficiência das políticas públicas voltadas à prevenção. Embora existam programas educacionais, eles são pontuais... Pesquisas nacionais têm mostrado que muitos adolescentes experimentam drogas por curiosidade..., o que demonstra a urgência de ações contínuas e estruturadas.”",
    },
    {
      passo: "Conclusão — Proposta + retomada do tema",
      texto:
        "“Diante do exposto, é imprescindível que o Estado...” + “Além disso,...” + “Assim, somente com iniciativas integradas entre governo, escola e família será possível...” e ponto final.",
      exemplo:
        "Exemplo: “Diante do exposto, é imprescindível que o Estado fortaleça políticas de prevenção... Além disso, campanhas nacionais permanentes devem ser implementadas... Assim, somente com iniciativas integradas entre governo, escola e família será possível enfrentar de forma efetiva o avanço do consumo de drogas entre adolescentes...”",
    },
  ],
};

/** Os dois exemplos completos do arquivo do dono, no esqueleto universal. */
export const EXEMPLOS_ESQUELETO_UNIVERSAL: ExemploRedacao[] = [
  {
    tema: "O aumento do uso de drogas entre jovens",
    introducao:
      "O crescente uso de drogas entre jovens tem se tornado uma manchete preocupante em diversos países. Igualmente, essa realidade se mostra também no Brasil, onde índices alarmantes revelam a expansão do consumo precoce. Seja pela vulnerabilidade social que expõe adolescentes a ambientes de risco, seja pela ausência de políticas públicas eficazes de prevenção, o problema continua a avançar. Diante da importância do tema, cabe uma análise mais aprofundada.",
    desenvolvimento: [
      "A vulnerabilidade social é um dos elementos centrais para compreender o avanço do consumo de drogas entre jovens brasileiros. Em comunidades marcadas pela desigualdade, a falta de oportunidades profissionais e educacionais cria um cenário propício para que adolescentes sejam aliciados por traficantes, que enxergam nesses grupos uma mão de obra facilmente manipulável. Além disso, a ausência de espaços de lazer, cultura e esporte faz com que muitos jovens encontrem nas drogas uma falsa sensação de pertencimento e alívio emocional. Como consequência, aumentam os índices de evasão escolar, violência urbana e internações hospitalares.",
      "Outro fator determinante é a insuficiência das políticas públicas voltadas à prevenção. Embora existam programas educacionais, eles são pontuais, fragmentados e incapazes de acompanhar a velocidade com que o tráfico alcança novos territórios. A falta de profissionais especializados nas escolas e a inexistência de campanhas permanentes de conscientização contribuem para que o jovem permaneça desinformado sobre riscos reais. Pesquisas nacionais têm mostrado que muitos adolescentes experimentam drogas por curiosidade, influenciados pela banalização do tema nas redes sociais, o que demonstra a urgência de ações contínuas e estruturadas.",
    ],
    conclusao:
      "Diante do exposto, é imprescindível que o Estado fortaleça políticas de prevenção, amplie o acesso a atividades educativas e culturais e ofereça apoio psicológico contínuo aos jovens em situação de vulnerabilidade. Além disso, campanhas nacionais permanentes devem ser implementadas para combater a desinformação e reduzir a influência do tráfico. Assim, somente com iniciativas integradas entre governo, escola e família será possível enfrentar de forma efetiva o avanço do consumo de drogas entre adolescentes e promover uma sociedade mais saudável e consciente.",
    comentarios: [
      {
        parte: "Introdução",
        texto:
          "Manchete negativa + transição para o Brasil + dois seja (vulnerabilidade social; ausência de políticas públicas) + fechamento fixo.",
      },
      {
        parte: "Desenvolvimento",
        texto:
          "Cada parágrafo explica um seja: o 1º com “Além disso” e “Como consequência”; o 2º com “Outro fator determinante”, “Embora existam” e “Pesquisas nacionais têm mostrado”.",
      },
      {
        parte: "Conclusão",
        texto:
          "“Diante do exposto” + proposta + “Além disso” + “Assim, somente com... será possível” retomando o tema.",
      },
    ],
  },
  {
    tema: "A importância da leitura na formação do indivíduo",
    introducao:
      "A leitura é amplamente reconhecida como uma das práticas mais enriquecedoras para o desenvolvimento humano. Entretanto, no Brasil, essa realidade não se consolida plenamente, pois os índices de hábitos de leitura ainda são inferiores ao esperado. Seja pela falta de acesso a livros de qualidade, seja pela ausência de incentivo familiar e escolar contínuo, o problema se perpetua no país. Diante da importância do tema, cabe uma análise mais aprofundada.",
    desenvolvimento: [
      "A leitura desempenha papel fundamental na formação crítica, intelectual e emocional do indivíduo. Por meio dela, o leitor amplia vocabulário, exercita a imaginação, melhora a escrita e desenvolve maior capacidade argumentativa. Entretanto, no Brasil, muitas famílias não possuem livros em casa, e o hábito de leitura é frequentemente substituído por conteúdos rápidos e superficiais das redes sociais. Essa realidade compromete o desenvolvimento cognitivo e limita o potencial educacional de milhões de jovens, prejudicando seu desempenho escolar e sua inserção profissional futura.",
      "Outro aspecto relevante refere-se ao acesso limitado a bibliotecas e materiais de qualidade. Em diversas regiões, bibliotecas públicas são escassas, e escolas carecem de acervos atualizados. Além disso, faltam políticas permanentes que incentivem a leitura desde a infância, como clubes de leitura, projetos interdisciplinares e campanhas de valorização do livro. Pesquisas mostram que crianças estimuladas a ler desde cedo desenvolvem maior capacidade de concentração e compreensão textual, reforçando a importância de estratégias institucionais que aproximem o estudante do universo literário.",
    ],
    conclusao:
      "Portanto, torna-se essencial que o poder público amplie investimentos em bibliotecas, distribua livros a famílias de baixa renda e incentive práticas de leitura nas escolas. Somado a isso, campanhas midiáticas e projetos comunitários podem despertar o interesse da população pelo universo literário. Com iniciativas conjuntas, Brasil poderá fortalecer a cultura da leitura e garantir que mais indivíduos se beneficiem dos inúmeros potenciais da leitura.",
    comentarios: [
      {
        parte: "Introdução",
        texto:
          "Manchete positiva + “Entretanto, no Brasil,...” + dois seja (falta de acesso a livros; ausência de incentivo) + fechamento fixo.",
      },
      {
        parte: "Desenvolvimento",
        texto:
          "O 1º parágrafo traz os benefícios e o diagnóstico; o 2º explica o acesso e o incentivo, com “Além disso” e “Pesquisas mostram”.",
      },
      {
        parte: "Conclusão",
        texto:
          "“Portanto” + proposta do poder público + “Somado a isso” + retomada: fortalecer a cultura da leitura.",
      },
    ],
  },
];
