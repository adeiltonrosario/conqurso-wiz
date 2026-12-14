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

/**
 * Áudios das aulas de redação (voz da Ária, um áudio por aula, nunca
 * emendados). Os arquivos ficam em `public/aulas/` e sobem pelo upload
 * web do GitHub (o conector rejeita binário), no mesmo padrão das
 * outras aulas — ex.: `matematica-tecela-regra-de-tres-voz-aria.mp3`.
 * O código só referencia o caminho; o MP3 entra depois da aprovação
 * do dono, com exatamente este nome, senão o player fica invisível.
 */
export type AudioAulaRedacao = {
  /** Nome da aula no cartão do player, no topo da parte Redação. */
  titulo: string;
  /** Duração do áudio aprovado. */
  duracao: string;
  /** Frase para gravar daquela aula. */
  frase: string;
  /** Rótulo do player: diz qual aula é e a duração. */
  rotulo: string;
  /** O que o senhor vai ouvir, em uma frase. */
  descricao: string;
  /** Caminho do áudio no app (`public/aulas/...`). */
  audio: string;
};

export const AUDIO_MODELO_UNIVERSAL: AudioAulaRedacao = {
  titulo: "Modelo universal",
  duracao: "7min09s",
  frase: "Manchete, Brasil, dois seja — desenvolve cada seja, conclui propondo.",
  rotulo: "Áudio — Modelo universal (voz da Ária, 7min09s)",
  descricao:
    "Ouça os comandos um por vez, onde cada comando entra na redação e, no fim, a redação montada lida inteira.",
  audio: "/aulas/redacao-modelo-universal-voz-aria.mp3",
};

export const AUDIO_ROUPA_DE_TRIBUNAL: AudioAulaRedacao = {
  titulo: "Roupa de tribunal",
  duracao: "7min39s",
  frase: "Mesmo esqueleto, roupa de tribunal.",
  rotulo: "Áudio — Roupa de tribunal (voz da Ária, 7min39s)",
  descricao:
    "Ouça os comandos um por vez, onde cada comando entra nos 3 modelos (tema-problema, tema-valor e tema-jurídico) e, no fim, a redação montada lida inteira.",
  audio: "/aulas/redacao-roupa-de-tribunal-voz-aria.mp3",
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

/**
 * Comandos/frases-modelo do esqueleto (versão simples e Roupa de tribunal).
 * Na aula, nos exemplos e no esboço eles ficam em NEGRITO, para o dono saber
 * onde são colocados; o preenchimento (tema, causas, exemplos) fica normal.
 */
export const COMANDOS_EM_NEGRITO: string[] = [
  // Versão simples
  "tem se tornado uma manchete preocupante em diversos países",
  "é amplamente reconhecida como uma das práticas mais enriquecedoras para o desenvolvimento humano",
  "é amplamente reconhecido(a) como uma das práticas mais enriquecedoras para o desenvolvimento humano",
  "Igualmente, essa realidade se mostra também no Brasil, onde índices alarmantes revelam",
  "Igualmente, essa realidade se mostra também no Brasil, onde",
  "Entretanto, no Brasil, essa realidade não se consolida plenamente, pois",
  "Entretanto, no Brasil",
  "Seja pela",
  "seja pela",
  "o problema continua a avançar",
  "o problema se perpetua no país",
  "Diante da importância do tema, cabe uma análise mais aprofundada",
  "é um dos elementos centrais para compreender",
  "cria um cenário propício para",
  "desempenha papel fundamental",
  "Além disso",
  "Como consequência",
  "Outro fator determinante é",
  "Outro aspecto relevante refere-se",
  "Embora existam",
  "Pesquisas nacionais têm mostrado que",
  "Pesquisas têm mostrado que",
  "Pesquisas mostram que",
  "o que demonstra",
  "Diante do exposto, é imprescindível que o Estado",
  "é imprescindível que o Estado",
  "Somado a isso",
  "torna-se essencial que o poder público",
  "Com iniciativas conjuntas",
  "Assim, somente com iniciativas integradas entre governo, escola e família será possível",
  "Assim, somente com",
  "será possível",
  // Roupa de tribunal
  "Constata-se a crescente incidência de",
  "realidade que se apresenta como preocupante em diversos países",
  "No cenário nacional, tal fenômeno igualmente se verifica",
  "No cenário nacional, tal realidade não se consolida plenamente",
  "No cenário nacional",
  "não se consolida plenamente",
  "Seja em razão da",
  "seja em razão da",
  "Seja em razão de",
  "seja em razão de",
  "seja em virtude da",
  "seja em virtude de",
  "o problema persiste",
  "Diante da relevância da matéria, impõe-se análise aprofundada",
  "É incontroverso que",
  "constitui uma das práticas mais enriquecedoras para o desenvolvimento humano",
  "é elemento central para a compreensão",
  "cria cenário propício",
  "Outro fator determinante consiste",
  "revelam-se pontuais, fragmentados",
  "revelam-se insuficientes",
  "Pesquisas nacionais têm demonstrado que",
  "Pesquisas têm demonstrado que",
  "o que evidencia",
  "Diante do exposto, é imprescindível que o Poder Público",
  "é imprescindível que o Poder Público",
  "Assim, somente mediante atuação integrada entre Estado, escola e família será possível",
  "somente mediante atuação integrada",
  "À luz da Constituição Federal",
  "o acesso à Justiça constitui garantia fundamental",
  "constitui garantia fundamental",
  "impõe-se, portanto, a adoção de medidas pelo Estado",
  // Trocas do "seja"
  "quer pela",
  "quer por",
  "tanto pela",
  "tanto por",
  "quanto pela",
  "quanto por",
  "em decorrência da",
  "em decorrência de",
  "Portanto",
].sort((a, b) => b.length - a.length);

function escaparRegex(texto: string): string {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Coloca os comandos em negrito (marcação {{negrito|…}}, renderizada por
 * `Marcado` e pela prévia do campo editável). O preenchimento fica normal.
 * Não mexe no que já está marcado e não negrita duas vezes o mesmo trecho.
 */
export function destacarComandos(texto: string): string {
  if (!texto) return texto;
  const guardados: string[] = [];
  const resultado = texto
    .split(/(\{\{[^{}]*\}\})/g)
    .map((parte) => {
      if (parte.startsWith("{{")) return parte;
      let atual = parte;
      for (const comando of COMANDOS_EM_NEGRITO) {
        const regex = new RegExp(`(?<![\\p{L}])(${escaparRegex(comando)})(?![\\p{L}])`, "giu");
        atual = atual.replace(regex, (trecho) => {
          guardados.push(`{{negrito|${trecho}}}`);
          return `\u0001${guardados.length - 1}\u0002`;
        });
      }
      return atual;
    })
    .join("");
  return resultado.replace(/\u0001(\d+)\u0002/g, (_, n: string) => guardados[Number(n)] ?? "");
}

/** Trocas do "seja... seja..." — a principal é a de tribunal. */
export const TROCAS_DO_SEJA: { forma: string; exemplo: string; nota?: string }[] = [
  {
    forma: "seja em razão de / seja em virtude de",
    exemplo:
      "Seja em razão da vulnerabilidade social, seja em virtude da ausência de políticas públicas, o problema persiste.",
    nota: "É a troca principal, a mais de tribunal: mantém a estrutura dos dois seja.",
  },
  {
    forma: "quer por... quer por...",
    exemplo:
      "Quer pela vulnerabilidade social, quer pela ausência de políticas públicas, o problema persiste.",
  },
  {
    forma: "tanto por... quanto por...",
    exemplo:
      "Tanto pela vulnerabilidade social quanto pela ausência de políticas públicas, o problema persiste.",
  },
  {
    forma: "em decorrência de... e de...",
    exemplo:
      "Em decorrência da vulnerabilidade social e da ausência de políticas públicas, o problema persiste.",
    nota: "Junta as duas causas numa frase só.",
  },
];

export type ModeloTribunal = {
  titulo: string;
  quando: string;
  passos: PassoCaso[];
  exemplo: ExemploRedacao;
};

/**
 * Os 3 modelos "Roupa de tribunal": o mesmo esqueleto universal, com termos
 * rebuscados e jurídicos. Frase para gravar: "Mesmo esqueleto, roupa de tribunal."
 */
export const MODELOS_ROUPA_DE_TRIBUNAL: ModeloTribunal[] = [
  {
    titulo: "Roupa de tribunal 1 — Tema-problema (assunto ruim)",
    quando: "Use quando o tema é um problema: drogas, violência, evasão escolar, desemprego.",
    passos: [
      {
        passo: "Introdução 1 — Manchete de tribunal",
        texto: "“Constata-se a crescente incidência de [tema], realidade que se apresenta como preocupante em diversos países.”",
        exemplo:
          "Exemplo: “Constata-se a crescente incidência do consumo de drogas entre jovens, realidade que se apresenta como preocupante em diversos países.”",
      },
      {
        passo: "Introdução 2 — Transição para o Brasil",
        texto: "“No cenário nacional, tal fenômeno igualmente se verifica, com índices alarmantes que revelam...”",
        exemplo:
          "Exemplo: “No cenário nacional, tal fenômeno igualmente se verifica, com índices alarmantes que revelam a expansão do consumo precoce.”",
      },
      {
        passo: "Introdução 3 — Duas causas, com seja em razão / em virtude",
        texto:
          "“Seja em razão de [causa 1], seja em virtude de [causa 2], o problema persiste.” As duas causas serão retomadas nos dois desenvolvimentos.",
        exemplo:
          "Exemplo: “Seja em razão da vulnerabilidade social que expõe adolescentes a ambientes de risco, seja em virtude da ausência de políticas públicas eficazes de prevenção, o problema persiste.”",
      },
      {
        passo: "Introdução 4 — Fechamento",
        texto: "Sempre a mesma frase: “Diante da relevância da matéria, impõe-se análise aprofundada.”",
        exemplo: "Exemplo: “Diante da relevância da matéria, impõe-se análise aprofundada.”",
      },
      {
        passo: "Desenvolvimento 1 — Explique a 1ª causa",
        texto:
          "“[Causa 1] é elemento central para a compreensão de...” + exemplo concreto + “Além disso,...” + “Como consequência, verificam-se...”.",
        exemplo:
          "Exemplo: “A vulnerabilidade social é elemento central para a compreensão do avanço do consumo de drogas entre jovens brasileiros... Além disso, a ausência de espaços de lazer... Como consequência, verificam-se o aumento da evasão escolar, da violência urbana e das internações hospitalares.”",
      },
      {
        passo: "Desenvolvimento 2 — Explique a 2ª causa",
        texto:
          "“Outro fator determinante consiste em [causa 2].” + “Embora existam..., revelam-se pontuais, fragmentados...” + “Pesquisas nacionais têm demonstrado que..., o que evidencia...”.",
        exemplo:
          "Exemplo: “Outro fator determinante consiste na insuficiência das políticas públicas voltadas à prevenção. Embora existam programas educacionais, revelam-se pontuais, fragmentados... Pesquisas nacionais têm demonstrado que muitos adolescentes experimentam drogas por curiosidade..., o que evidencia a urgência de ações contínuas e estruturadas.”",
      },
      {
        passo: "Conclusão — Proposta + retomada do tema",
        texto:
          "“Diante do exposto, é imprescindível que o Poder Público...” + “Além disso,...” + “Assim, somente mediante atuação integrada entre Estado, escola e família será possível...” e ponto final.",
        exemplo:
          "Exemplo: “Diante do exposto, é imprescindível que o Poder Público fortaleça as políticas de prevenção... Além disso, campanhas nacionais permanentes devem ser implementadas... Assim, somente mediante atuação integrada entre Estado, escola e família será possível enfrentar, de forma efetiva, o avanço do consumo de drogas entre adolescentes...”",
      },
    ],
    exemplo: {
      tema: "O aumento do uso de drogas entre jovens",
      introducao:
        "Constata-se a crescente incidência do consumo de drogas entre jovens, realidade que se apresenta como preocupante em diversos países. No cenário nacional, tal fenômeno igualmente se verifica, com índices alarmantes que revelam a expansão do consumo precoce. Seja em razão da vulnerabilidade social que expõe adolescentes a ambientes de risco, seja em virtude da ausência de políticas públicas eficazes de prevenção, o problema persiste. Diante da relevância da matéria, impõe-se análise aprofundada.",
      desenvolvimento: [
        "A vulnerabilidade social é elemento central para a compreensão do avanço do consumo de drogas entre jovens brasileiros. Em comunidades marcadas pela desigualdade, a escassez de oportunidades profissionais e educacionais cria cenário propício ao aliciamento de adolescentes por traficantes, que neles enxergam mão de obra facilmente manipulável. Além disso, a ausência de espaços de lazer, cultura e esporte faz com que muitos jovens encontrem nas drogas falsa sensação de pertencimento e alívio emocional. Como consequência, verificam-se o aumento da evasão escolar, da violência urbana e das internações hospitalares.",
        "Outro fator determinante consiste na insuficiência das políticas públicas voltadas à prevenção. Embora existam programas educacionais, revelam-se pontuais, fragmentados e incapazes de acompanhar a velocidade com que o tráfico alcança novos territórios. A falta de profissionais especializados nas escolas e a inexistência de campanhas permanentes de conscientização contribuem para que o jovem permaneça desinformado quanto aos riscos reais. Pesquisas nacionais têm demonstrado que muitos adolescentes experimentam drogas por curiosidade, influenciados pela banalização do tema nas redes sociais, o que evidencia a urgência de ações contínuas e estruturadas.",
      ],
      conclusao:
        "Diante do exposto, é imprescindível que o Poder Público fortaleça as políticas de prevenção, amplie o acesso a atividades educativas e culturais e ofereça apoio psicológico contínuo aos jovens em situação de vulnerabilidade. Além disso, campanhas nacionais permanentes devem ser implementadas para combater a desinformação e reduzir a influência do tráfico. Assim, somente mediante atuação integrada entre Estado, escola e família será possível enfrentar, de forma efetiva, o avanço do consumo de drogas entre adolescentes e promover uma sociedade mais saudável e consciente.",
      comentarios: [
        {
          parte: "Introdução",
          texto:
            "“Constata-se a crescente incidência” + “No cenário nacional” + seja em razão / em virtude + fechamento “Diante da relevância da matéria, impõe-se análise aprofundada”.",
        },
        {
          parte: "Desenvolvimento",
          texto:
            "Cada parágrafo explica uma causa: o 1º com “Além disso” e “Como consequência, verificam-se”; o 2º com “Outro fator determinante consiste”, “Embora existam” e “o que evidencia”.",
        },
        {
          parte: "Conclusão",
          texto:
            "“Diante do exposto, é imprescindível que o Poder Público” + proposta + “Além disso” + “Assim, somente mediante atuação integrada... será possível”.",
        },
      ],
    },
  },
  {
    titulo: "Roupa de tribunal 2 — Tema-valor (assunto bom)",
    quando: "Use quando o tema é um valor: leitura, educação, esporte, cultura, solidariedade.",
    passos: [
      {
        passo: "Introdução 1 — Manchete de tribunal",
        texto: "“É incontroverso que [tema] constitui uma das práticas mais enriquecedoras para o desenvolvimento humano.”",
        exemplo:
          "Exemplo: “É incontroverso que a leitura constitui uma das práticas mais enriquecedoras para o desenvolvimento humano.”",
      },
      {
        passo: "Introdução 2 — Transição para o Brasil",
        texto: "“No cenário nacional, tal realidade não se consolida plenamente, pois...”",
        exemplo:
          "Exemplo: “No cenário nacional, tal realidade não se consolida plenamente, pois os índices de hábitos de leitura ainda se mostram inferiores ao esperado.”",
      },
      {
        passo: "Introdução 3 — Duas causas, com seja em razão / em virtude",
        texto:
          "“Seja em razão de [causa 1], seja em virtude de [causa 2], o problema se perpetua no país.” As duas causas serão retomadas nos dois desenvolvimentos.",
        exemplo:
          "Exemplo: “Seja em razão da falta de acesso a livros de qualidade, seja em virtude da ausência de incentivo familiar e escolar contínuo, o problema se perpetua no país.”",
      },
      {
        passo: "Introdução 4 — Fechamento",
        texto: "Sempre a mesma frase: “Diante da relevância da matéria, impõe-se análise aprofundada.”",
        exemplo: "Exemplo: “Diante da relevância da matéria, impõe-se análise aprofundada.”",
      },
      {
        passo: "Desenvolvimento 1 — Benefícios + diagnóstico",
        texto:
          "“[Tema] desempenha papel fundamental na formação...” + benefícios + “Entretanto, no Brasil,...” + o que isso compromete.",
        exemplo:
          "Exemplo: “A leitura desempenha papel fundamental na formação crítica, intelectual e emocional do indivíduo... Entretanto, no Brasil, muitas famílias não possuem livros em casa... Tal realidade compromete o desenvolvimento cognitivo...”",
      },
      {
        passo: "Desenvolvimento 2 — Explique a 2ª causa",
        texto:
          "“Outro fator determinante consiste em [causa 2].” + “Além disso,...” + “Pesquisas têm demonstrado que..., o que evidencia...”.",
        exemplo:
          "Exemplo: “Outro fator determinante consiste no acesso limitado a bibliotecas e materiais de qualidade... Além disso, faltam políticas permanentes que incentivem a leitura desde a infância... Pesquisas têm demonstrado que crianças estimuladas a ler desde cedo desenvolvem maior capacidade de concentração e compreensão textual, o que evidencia a importância de estratégias institucionais...”",
      },
      {
        passo: "Conclusão — Proposta + retomada do tema",
        texto:
          "“Diante do exposto, é imprescindível que o Poder Público...” + “Além disso,...” + “Assim, somente mediante atuação integrada entre Estado, escola e família será possível...” e ponto final.",
        exemplo:
          "Exemplo: “Diante do exposto, é imprescindível que o Poder Público amplie os investimentos em bibliotecas... Além disso, campanhas midiáticas e projetos comunitários devem ser implementados... Assim, somente mediante atuação integrada entre Estado, escola e família será possível fortalecer a cultura da leitura...”",
      },
    ],
    exemplo: {
      tema: "A importância da leitura na formação do indivíduo",
      introducao:
        "É incontroverso que a leitura constitui uma das práticas mais enriquecedoras para o desenvolvimento humano. No cenário nacional, tal realidade não se consolida plenamente, pois os índices de hábitos de leitura ainda se mostram inferiores ao esperado. Seja em razão da falta de acesso a livros de qualidade, seja em virtude da ausência de incentivo familiar e escolar contínuo, o problema se perpetua no país. Diante da relevância da matéria, impõe-se análise aprofundada.",
      desenvolvimento: [
        "A leitura desempenha papel fundamental na formação crítica, intelectual e emocional do indivíduo. Por meio dela, o leitor amplia o vocabulário, exercita a imaginação, aprimora a escrita e desenvolve maior capacidade argumentativa. Entretanto, no Brasil, muitas famílias não possuem livros em casa, e o hábito de leitura é frequentemente substituído por conteúdos rápidos e superficiais das redes sociais. Tal realidade compromete o desenvolvimento cognitivo e limita o potencial educacional de milhões de jovens, prejudicando seu desempenho escolar e sua inserção profissional futura.",
        "Outro fator determinante consiste no acesso limitado a bibliotecas e materiais de qualidade. Em diversas regiões, as bibliotecas públicas são escassas, e as escolas carecem de acervos atualizados. Além disso, faltam políticas permanentes que incentivem a leitura desde a infância, como clubes de leitura, projetos interdisciplinares e campanhas de valorização do livro. Pesquisas têm demonstrado que crianças estimuladas a ler desde cedo desenvolvem maior capacidade de concentração e compreensão textual, o que evidencia a importância de estratégias institucionais que aproximem o estudante do universo literário.",
      ],
      conclusao:
        "Diante do exposto, é imprescindível que o Poder Público amplie os investimentos em bibliotecas, distribua livros a famílias de baixa renda e incentive práticas de leitura nas escolas. Além disso, campanhas midiáticas e projetos comunitários devem ser implementados para despertar o interesse da população pelo universo literário. Assim, somente mediante atuação integrada entre Estado, escola e família será possível fortalecer a cultura da leitura e garantir que mais indivíduos se beneficiem dos inúmeros potenciais da leitura.",
      comentarios: [
        {
          parte: "Introdução",
          texto:
            "“É incontroverso que” + “No cenário nacional, tal realidade não se consolida plenamente” + seja em razão / em virtude + fechamento fixo de tribunal.",
        },
        {
          parte: "Desenvolvimento",
          texto:
            "O 1º parágrafo traz os benefícios e o diagnóstico, com “desempenha papel fundamental” e “Entretanto, no Brasil”; o 2º explica o acesso, com “Outro fator determinante consiste”, “Além disso” e “o que evidencia”.",
        },
        {
          parte: "Conclusão",
          texto:
            "“Diante do exposto, é imprescindível que o Poder Público” + proposta + “Além disso” + “Assim, somente mediante atuação integrada... será possível” retomando a cultura da leitura.",
        },
      ],
    },
  },
  {
    titulo: "Roupa de tribunal 3 — Tema-jurídico (Justiça, direitos e cidadania)",
    quando: "Use quando o tema é de Justiça, direitos ou cidadania: acesso à Justiça, direitos fundamentais, cidadania.",
    passos: [
      {
        passo: "Introdução 1 — Manchete de tribunal",
        texto: "“À luz da Constituição Federal, [tema] constitui garantia fundamental de todo cidadão.”",
        exemplo:
          "Exemplo: “À luz da Constituição Federal, o acesso à Justiça constitui garantia fundamental de todo cidadão.”",
      },
      {
        passo: "Introdução 2 — Transição para o Brasil",
        texto: "“No cenário nacional, tal garantia, contudo, não se consolida plenamente, pois...”",
        exemplo:
          "Exemplo: “No cenário nacional, tal garantia, contudo, não se consolida plenamente, pois parcela significativa da população ainda encontra obstáculos para exercer seus direitos.”",
      },
      {
        passo: "Introdução 3 — Duas causas, com seja em razão / em virtude",
        texto:
          "“Seja em razão de [causa 1], seja em virtude de [causa 2], o problema persiste.” As duas causas serão retomadas nos dois desenvolvimentos.",
        exemplo:
          "Exemplo: “Seja em razão da insuficiência de estruturas de atendimento jurídico gratuito, seja em virtude do desconhecimento da população acerca dos próprios direitos, o problema persiste.”",
      },
      {
        passo: "Introdução 4 — Fechamento",
        texto: "Sempre a mesma frase: “Diante da relevância da matéria, impõe-se análise aprofundada.”",
        exemplo: "Exemplo: “Diante da relevância da matéria, impõe-se análise aprofundada.”",
      },
      {
        passo: "Desenvolvimento 1 — Explique a 1ª causa",
        texto:
          "“[Causa 1] é elemento central para a compreensão de...” + exemplo concreto + “Além disso,...” + “Como consequência,...”.",
        exemplo:
          "Exemplo: “A insuficiência de estruturas de atendimento jurídico gratuito é elemento central para a compreensão da dificuldade de acesso à Justiça no Brasil... Além disso, a demora na tramitação dos processos desestimula a procura pelo Poder Judiciário. Como consequência, conflitos que poderiam ser resolvidos pela via judicial permanecem sem solução...”",
      },
      {
        passo: "Desenvolvimento 2 — Explique a 2ª causa",
        texto:
          "“Outro fator determinante consiste em [causa 2].” + “Embora existam..., revelam-se insuficientes...” + “o que evidencia...”.",
        exemplo:
          "Exemplo: “Outro fator determinante consiste no desconhecimento da população acerca dos próprios direitos. Embora existam canais de informação e atendimento ao cidadão, revelam-se, muitas vezes, pouco divulgados... o que evidencia que garantir direitos exige, também, torná-los conhecidos.”",
      },
      {
        passo: "Conclusão — Proposta + retomada do tema",
        texto:
          "“Diante do exposto, impõe-se, portanto, a adoção de medidas pelo Estado...” + “Além disso,...” + “Assim, somente mediante atuação integrada entre Estado, escola e família será possível...” e ponto final.",
        exemplo:
          "Exemplo: “Diante do exposto, impõe-se, portanto, a adoção de medidas pelo Estado, com a ampliação do atendimento jurídico gratuito... Além disso, campanhas permanentes de educação em direitos devem ser implementadas... Assim, somente mediante atuação integrada entre Estado, escola e família será possível assegurar, de forma efetiva, o acesso à Justiça como garantia fundamental e fortalecer a cidadania.”",
      },
    ],
    exemplo: {
      tema: "O acesso à Justiça como garantia fundamental",
      introducao:
        "À luz da Constituição Federal, o acesso à Justiça constitui garantia fundamental de todo cidadão. No cenário nacional, tal garantia, contudo, não se consolida plenamente, pois parcela significativa da população ainda encontra obstáculos para exercer seus direitos. Seja em razão da insuficiência de estruturas de atendimento jurídico gratuito, seja em virtude do desconhecimento da população acerca dos próprios direitos, o problema persiste. Diante da relevância da matéria, impõe-se análise aprofundada.",
      desenvolvimento: [
        "A insuficiência de estruturas de atendimento jurídico gratuito é elemento central para a compreensão da dificuldade de acesso à Justiça no Brasil. Em regiões afastadas dos grandes centros, a ausência de serviços de orientação e defesa gratuitas faz com que o cidadão desista de buscar a reparação de um direito violado. Além disso, a demora na tramitação dos processos desestimula a procura pelo Poder Judiciário. Como consequência, conflitos que poderiam ser resolvidos pela via judicial permanecem sem solução, o que fragiliza a confiança da população nas instituições.",
        "Outro fator determinante consiste no desconhecimento da população acerca dos próprios direitos. Embora existam canais de informação e atendimento ao cidadão, revelam-se, muitas vezes, pouco divulgados e de difícil compreensão para quem deles mais necessita. A falta de educação jurídica nas escolas e a escassez de campanhas permanentes de orientação contribuem para que o cidadão permaneça sem saber a quem recorrer. Tal cenário evidencia a urgência de ações contínuas de informação e orientação, o que demonstra que garantir direitos exige, também, torná-los conhecidos.",
      ],
      conclusao:
        "Diante do exposto, impõe-se, portanto, a adoção de medidas pelo Estado, com a ampliação do atendimento jurídico gratuito e a simplificação dos procedimentos. Além disso, campanhas permanentes de educação em direitos devem ser implementadas, para que o cidadão conheça os caminhos de acesso à Justiça. Assim, somente mediante atuação integrada entre Estado, escola e família será possível assegurar, de forma efetiva, o acesso à Justiça como garantia fundamental e fortalecer a cidadania.",
      comentarios: [
        {
          parte: "Introdução",
          texto:
            "“À luz da Constituição Federal” + “constitui garantia fundamental” + “No cenário nacional” + seja em razão / em virtude + fechamento fixo de tribunal.",
        },
        {
          parte: "Desenvolvimento",
          texto:
            "Cada parágrafo explica uma causa: o 1º com “é elemento central para a compreensão”, “Além disso” e “Como consequência”; o 2º com “Outro fator determinante consiste”, “Embora existam” e “o que demonstra”.",
        },
        {
          parte: "Conclusão",
          texto:
            "“Diante do exposto, impõe-se, portanto, a adoção de medidas pelo Estado” + “Além disso” + “Assim, somente mediante atuação integrada... será possível” retomando a garantia fundamental.",
        },
      ],
    },
  },
];
