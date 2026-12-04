/**
 * Treino Caderno Muse 2 — as 55 questões extraídas do caderno de questões
 * do Qconcursos (plano "TJ-SP – Escrevente Técnico Judiciário"), com o
 * "inside" para descobrir a certa. Espelho de `caderno-muse.ts` + `cargo`,
 * `banca` (a banca de cada questão — nem todas são VUNESP) e `nivelTop7`.
 *
 * Fonte: `workspace/cadernos-vunesp/qconcursos-cadernos-2026-12-04.md`
 * (extração de 04/12/2026 no Chrome do dono; o navegador da nuvem foi
 * barrado pelo Cloudflare do Qconcursos). Nada aqui foi inventado: o
 * gabarito é casado pelo TEXTO da alternativa; `porQue` é null quando o
 * motivo não é determinável pelos dados; `insight` é o método de descobrir
 * a certa, com fundamento no comentário do gabarito.
 *
 * Composição: 7 de Atualidades + 21 de Improbidade Administrativa
 * (Lei nº 8.429/1992) + 27 de Direito Constitucional (Administração
 * Pública). Todas com `cargo: "Escrevente Técnico Judiciário"` — o
 * Oficial de Justiça entra depois, no mesmo arquivo.
 *
 * Status: "treinavel" = enunciado + 5 alternativas + gabarito verificados
 * (53). "pendente" = não entra no treino (2): Q1841100 (gabarito só em
 * vídeo, não confirmado) e Q3109778 (duplicata exata da Q3457999).
 *
 * Classificação Top 7 (`nivelTop7`): 5★ = 1º–2º da matéria, 4★ = 3º–4º,
 * 3★ = 5º–7º, 2★/1★ = cobrado fora do Top 7, 0 = sem contagem. Mapeada
 * pelo `artigo` (Direito) via `artigosCobradosDaMateria().niveis` ou
 * pelo `assunto` (demais) via `top7DaMateria()` — com a correção das
 * faixas do desenho §3.3: os itens em faixa ("Arts. 9º e 11" etc.) têm
 * `questoes: null` em LEITURA_RESUMIDA e o ranking literal os joga para
 * o fim; aqui valem as contagens dos `exemplo`. Ranking corrigido usado:
 * - Direito Administrativo: 1º 5★ Arts. 9º e 11 (6q/5p); 2º 5★ Penas
 *   disciplinares (6q/3p); 3º 4★ Processo disciplinar (5q/2p); 4º 4★
 *   Representação, indisponibilidade e acordo de não persecução (3q/3p);
 *   5º 3★ Reintegração (3q/3p); 6º 3★ Arts. 60 e 75 (2q/1p); 7º 3★
 *   Art. 13 (1q/1p); fora do Top 7: Art. 16, Art. 3º, Art. 10 e Art. 23
 *   (1q/1p cada) → 1★. Art. 12, Art. 1º, Art. 17, Art. 20 e Art. 7º/8º
 *   não estão nos itens contados → sem contagem (0).
 * - Direito Constitucional: 1º 5★ Art. 5º; 2º 5★ Arts. 37 a 41; 3º 4★
 *   Art. 12; 4º 4★ Art. 7º; 5º 3★ Art. 8º; 6º 3★ Art. 92.
 * - Atualidades: o assunto das 7 ("Atualidades do ano de 2026") não casa
 *   com nenhum tópico do Top 7 (Política nacional/Judiciário,
 *   Internacional, Saúde, Ciência e tecnologia) → sem contagem (0).
 * Resultado: 5★ = 30, 1★ = 6, sem contagem = 17 (treináveis).
 *
 * Ressalvas registradas (não inventadas, transcritas da fonte):
 * - Q3109780 e Q2537612 (Improbidade Q10/Q13): elaboradas com a redação
 *   anterior à Lei nº 14.230/21 — o gabarito publicado adota a redação
 *   antiga; na lei atual, só o dolo configura improbidade.
 * - Q2235416 (Constitucional C10): gabarito B do professor, mas a
 *   hipótese descrita é a readaptação (art. 37, § 13) e as alternativas
 *   não trazem essa palavra — a letra B traz "reintegração".
 * - Q85464 (Constitucional C25): alternativas C, D e E truncadas na
 *   página — reproduzido só o trecho visível, sem completar o texto.
 * - Q2537614 (Improbidade Q15): as alternativas A e B têm o mesmo texto
 *   na página; o gabarito publicado é B.
 * - Q85464 (Constitucional C25): a alternativa A também reproduz um
 *   dispositivo correto (art. 37, II); o gabarito publicado é B.
 * - Artigo que decide, quando a nota da fonte diverge do conteúdo da
 *   questão: Q3174069 (Improbidade Q7, prescrição) → Art. 23 (a nota
 *   dizia "arts. 7º e 8º"); Q3174062 (Constitucional C6, regime
 *   previdenciário do comissionado) → Art. 40 (a nota citava o art. 38,
 *   V); Q1841099 (Constitucional C14, perda do cargo estável) → Art. 41
 *   (a nota citava o art. 37, § 13, por engano de cópia da C10).
 *
 * Fonte de semente: o Treinar lê da nuvem depois da importação
 * (`questoes_extraidas`, origem "Caderno Muse 2"); este arquivo recria
 * as linhas se a nuvem se perder. Só as treináveis sobem; as pendentes
 * ficam aqui até serem resolvidas.
 */

import type { NivelEstrela } from "./leis-resumidas";
import type { QuestaoCadernoMuse } from "./caderno-muse";

/** Cargo do concurso a que a questão pertence. */
export type CargoCadernoMuse2 = "Escrevente Técnico Judiciário" | "Oficial de Justiça";

export type QuestaoCadernoMuse2 = QuestaoCadernoMuse & {
  /** Cargo da questão (todas as 55 são do plano Escrevente). */
  cargo: CargoCadernoMuse2;
  /** Banca da prova de origem (nem todas são VUNESP). */
  banca: string;
  /**
   * Nível do Top 7 da matéria (5/4/3/2/1/0), calculado com a correção
   * das faixas do desenho §3.3 — ver o cabeçalho. 0 = sem contagem.
   * Campo de auditoria, como `gabaritoFonte`: a nuvem não o guarda, o
   * Top 7 é calculado na leitura; a exibição nas cartas (§4.3.4 do
   * desenho) é passo separado.
   */
  nivelTop7: NivelEstrela;
};

/** Total de questões do Caderno Muse 2 (treináveis + pendentes). */
export const TOTAL_CADERNO_MUSE_2 = 55;

export const QUESTOES_CADERNO_MUSE_2: QuestaoCadernoMuse2[] = [
  /* ---------------------------------- Atualidades (7) ---------------------------------- */
  {
    "id": "Q4303841",
    "prova": "UNIOESTE — 2026 — Prefeitura de Assis Chateaubriand – PR — Contador",
    "ano": 2026,
    "numero": null,
    "materia": "Atualidades",
    "assunto": "Atualidades do ano de 2026",
    "artigo": null,
    "enunciado": "A edição de 2026 da Copa do Mundo da FIFA será realizada de forma conjunta por quais países?",
    "alternativas": [
      {
        "texto": "Inglaterra, Escócia, Irlanda do Norte e País de Gales.",
        "correta": false,
        "porQue": "As alternativas A e E trazem o mesmo texto — e não correspondem à lista oficial da FIFA para 2026."
      },
      {
        "texto": "Estados Unidos, México e Canadá.",
        "correta": true,
        "porQue": "Estados Unidos, México e Canadá são os três países-sede oficiais da Copa do Mundo de 2026."
      },
      {
        "texto": "Catar e Arábia Saudita.",
        "correta": false,
        "porQue": "Não corresponde à lista oficial da FIFA para 2026 — o Catar sediou a Copa de 2022."
      },
      {
        "texto": "Uruguai, Argentina e Paraguai.",
        "correta": false,
        "porQue": "Não corresponde à lista oficial da FIFA para 2026."
      },
      {
        "texto": "Inglaterra, Escócia, Irlanda do Norte e País de Gales.",
        "correta": false,
        "porQue": "As alternativas A e E trazem o mesmo texto — e não correspondem à lista oficial da FIFA para 2026."
      }
    ],
    "insight": "A Copa de 2026 é a primeira com três sedes: Estados Unidos, México e Canadá. As alternativas A e E são idênticas — elimine as duas de uma vez; o Catar sediou 2022, não 2026.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823839 (TJ-SP · Atualidades 1), questão Q4303841",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "UNIOESTE",
    "nivelTop7": 0
  },
  {
    "id": "Q4305842",
    "prova": "Instituto IDEAP — 2026 — Câmara de Itabirinha – MG — Auxiliar de Serviços Gerais",
    "ano": 2026,
    "numero": null,
    "materia": "Atualidades",
    "assunto": "Atualidades do ano de 2026",
    "artigo": null,
    "enunciado": "Realizada em 2026, a Copa do Mundo masculina da FIFA apresentou mudanças importantes em relação às edições anteriores, como o aumento do número de seleções participantes e a realização da competição em três países. Considerando essas informações e aspectos relacionados à organização de grandes eventos esportivos internacionais, assinale a alternativa correta:",
    "alternativas": [
      {
        "texto": "A realização da competição em três países significou que cada seleção participante disputou exclusivamente em um único país durante todo o torneio.",
        "correta": false,
        "porQue": "A disputa em três países não significa que cada seleção jogou num só país durante todo o torneio."
      },
      {
        "texto": "A ampliação do número de participantes para 48 seleções eliminou a necessidade de fases eliminatórias após a fase de grupos.",
        "correta": false,
        "porQue": "As 48 seleções não eliminaram as fases eliminatórias após a fase de grupos."
      },
      {
        "texto": "A conquista espanhola em 2026 representou o primeiro título mundial da seleção masculina do país, encerrando um jejum histórico em Copas.",
        "correta": false,
        "porQue": "A Espanha já era campeã mundial masculina (2010) — 2026 não foi o primeiro título."
      },
      {
        "texto": "A edição de 2026 combinou duas características inéditas na história da Copa do Mundo masculina: a participação de 48 seleções e a realização em três países-sede.",
        "correta": true,
        "porQue": "A edição de 2026 combinou 48 seleções e três países-sede — as duas características inéditas."
      }
    ],
    "insight": "Junte as duas novidades da edição de 2026: 48 seleções e três países-sede. A alternativa que traz as duas juntas é a certa; as outras inventam um efeito de cada novidade.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823839 (TJ-SP · Atualidades 1), questão Q4305842",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Instituto IDEAP",
    "nivelTop7": 0
  },
  {
    "id": "Q4125921",
    "prova": "Prefeitura de Bombinhas – SC — 2026 — Prefeitura de Bombinhas – SC — Historiador",
    "ano": 2026,
    "numero": null,
    "materia": "Atualidades",
    "assunto": "Atualidades do ano de 2026",
    "artigo": null,
    "enunciado": "Em relação a copa do mundo de 2026 assinale as alternativas corretas: I – A copa do mundo será em 3 países, Estados Unidos, Canadá e México. II – A copa do mundo terá início a partir do dia 11 de julho de 2026. III – Terão na copa do mundo 15 cidades-sede para os jogos. IV – Serão 48 seleções participantes. Assinale a alternativa correta:",
    "alternativas": [
      {
        "texto": "As afirmativas I, II e IV estão corretas.",
        "correta": false,
        "porQue": "Inclui a II, que erra a data de abertura (11 de junho, não 11 de julho)."
      },
      {
        "texto": "As afirmativas II, III e IV estão corretas.",
        "correta": false,
        "porQue": "Inclui a II e a III, ambas erradas: a abertura é em 11 de junho e são 16 cidades-sede, não 15."
      },
      {
        "texto": "As afirmativas II e III estão corretas.",
        "correta": false,
        "porQue": "Traz só a II e a III — as duas incorretas."
      },
      {
        "texto": "As afirmativas I e IV estão corretas.",
        "correta": true,
        "porQue": "I e IV estão corretas: três países-sede (Estados Unidos, Canadá e México) e 48 seleções."
      }
    ],
    "insight": "Confira item por item: I (3 países: EUA, Canadá e México) e IV (48 seleções) estão certos; II erra o mês (abertura em 11 de junho, não julho) e III erra o número de cidades (16, não 15). Só a alternativa com I e IV é a certa.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823839 (TJ-SP · Atualidades 1), questão Q4125921",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Prefeitura de Bombinhas – SC",
    "nivelTop7": 0
  },
  {
    "id": "Q4032239",
    "prova": "FUNDATEC — 2026 — Prefeitura de Bom Jesus – RS — Assistente Adm, Atendente de Farmácia, Fiscal Ambiental, Monitor, Tesoureiro e Visitador",
    "ano": 2026,
    "numero": null,
    "materia": "Atualidades",
    "assunto": "Atualidades do ano de 2026",
    "artigo": null,
    "enunciado": "Em março de 2026, em audiência na Comissão de Trabalho da Câmara dos Deputados, o ministro do Trabalho e Emprego destacou como prioridade a discussão sobre a redução da jornada semanal, mencionando um modelo atual de organização do trabalho que tem sido alvo de críticas, especialmente por parte da juventude trabalhadora. Esse modelo, cuja possível extinção vem sendo debatida, é conhecido como:",
    "alternativas": [
      {
        "texto": "Escala 6×1.",
        "correta": true,
        "porQue": "A escala 6×1 é o modelo de seis dias de trabalho por um de descanso, alvo do debate sobre a redução da jornada semanal."
      },
      {
        "texto": "Jornada 12×36.",
        "correta": false,
        "porQue": "Não é o modelo mencionado pelo ministro na audiência."
      },
      {
        "texto": "Banco de horas.",
        "correta": false,
        "porQue": "Não é o modelo mencionado pelo ministro na audiência."
      },
      {
        "texto": "Trabalho intermitente.",
        "correta": false,
        "porQue": "Não é o modelo mencionado pelo ministro na audiência."
      }
    ],
    "insight": "O debate é sobre a jornada semanal com um só dia de folga: a 'escala 6×1' (seis dias de trabalho, um de descanso). As outras opções são regimes diferentes (12×36, banco de horas, intermitente).",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823839 (TJ-SP · Atualidades 1), questão Q4032239",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "FUNDATEC",
    "nivelTop7": 0
  },
  {
    "id": "Q3824911",
    "prova": "Fundação CETAP — 2026 — Prefeitura de Viseu – PA — Professor de Educação Básica I",
    "ano": 2026,
    "numero": null,
    "materia": "Atualidades",
    "assunto": "Atualidades do ano de 2026",
    "artigo": null,
    "enunciado": "Mercosul defende medidas para proteção de crianças no ambiente digital. Declaração foi aprovada em cúpula de líderes, em Foz do Iguaçu. Os países do Mercosul — bloco formado por Argentina, Bolívia, Brasil, Paraguai e Uruguai — aprovaram neste sábado (20) uma declaração especial conjunta sobre proteção da infância e adolescência em ambientes digitais. (Fonte: Dol.com). Nesta declaração mencionada na reportagem, os países manifestaram preocupação com o aumento da incidência de crimes cibernéticos envolvendo crianças e adolescentes, como: I– assédio e intimidação (cyberbullying); II– violação de privacidade e dados pessoais; III– abuso e exploração sexual (grooming); IV– incitação a automutilação e suicídio, influenciados por tendências e desafios disseminados em ambientes digitais. Pode-se afirmar que completam o comando da questão os itens:",
    "alternativas": [
      {
        "texto": "I, II, III e IV.",
        "correta": true,
        "porQue": "Os quatro itens constam da declaração aprovada na cúpula do Mercosul."
      },
      {
        "texto": "I e II apenas.",
        "correta": false,
        "porQue": "Deixa de fora os itens III e IV, que também constam da declaração."
      },
      {
        "texto": "III e IV apenas.",
        "correta": false,
        "porQue": "Deixa de fora os itens I e II, que também constam da declaração."
      },
      {
        "texto": "II e IV apenas.",
        "correta": false,
        "porQue": "Deixa de fora os itens I e III, que também constam da declaração."
      }
    ],
    "insight": "A declaração lista quatro preocupações: cyberbullying, violação de privacidade e dados, grooming e incitação a automutilação e suicídio. Se todos os itens estão na declaração, a certa é a que traz os quatro.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823839 (TJ-SP · Atualidades 1), questão Q3824911",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Fundação CETAP",
    "nivelTop7": 0
  },
  {
    "id": "Q3826149",
    "prova": "Fundação CETAP — 2026 — Prefeitura de Viseu – PA — Professor de Ciências",
    "ano": 2026,
    "numero": null,
    "materia": "Atualidades",
    "assunto": "Atualidades do ano de 2026",
    "artigo": null,
    "enunciado": "Acompanhe ao vivo o lançamento do foguete Hanbit-Nano no CLA, Maranhão, nesta sexta-feira (19). Segurança e inovação marcam este evento histórico. (Fonte: Dol.com). Sobre este lançamento noticiado apenas não se pode afirmar:",
    "alternativas": [
      {
        "texto": "A Força Aérea Brasileira (FAB) que conduzirá a operação.",
        "correta": false,
        "porQue": "A FAB conduz a operação, conforme a notícia — pode-se afirmar."
      },
      {
        "texto": "Trata-se do primeiro lançamento comercial de um veículo espacial a partir do território nacional.",
        "correta": false,
        "porQue": "Foi o primeiro lançamento comercial a partir do território nacional, conforme a notícia — pode-se afirmar."
      },
      {
        "texto": "A empresa sul-coreana Innospace que desenvolveu o veículo espacial.",
        "correta": false,
        "porQue": "A Innospace, empresa sul-coreana, desenvolveu o veículo, conforme a notícia — pode-se afirmar."
      },
      {
        "texto": "O lançamento do foguete Hanbit-Nano, a partir do Centro de Lançamento de São Luiz (CLSL).",
        "correta": true,
        "porQue": "O centro é o de Alcântara (CLA), no Maranhão — 'Centro de Lançamento de São Luiz (CLSL)' não é o nome do local."
      }
    ],
    "insight": "A questão pede o que NÃO se pode afirmar. O lançamento foi a partir do Centro de Lançamento de Alcântara (CLA), no Maranhão — não de 'São Luiz (CLSL)'. Confira o nome do centro em cada alternativa.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823839 (TJ-SP · Atualidades 1), questão Q3826149",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Fundação CETAP",
    "nivelTop7": 0
  },
  {
    "id": "Q3826200",
    "prova": "Fundação CETAP — 2026 — Prefeitura de Viseu – PA — Professor de Educação Física",
    "ano": 2026,
    "numero": null,
    "materia": "Atualidades",
    "assunto": "Atualidades do ano de 2026",
    "artigo": null,
    "enunciado": "Fux libera que beneficiários do Bolsa Família voltem para as bets. Decisão foi do ministro do STF Luiz Fux, nesta sexta-feira (19). (Fonte: Dol.com). Leia as afirmações seguintes relacionadas ao assunto da reportagem do comando da questão e marque a alternativa correta: I– O ministro atendeu ao pedido liminar da Associação Nacional de Jogos e Loterias e determinou o desbloqueio de contas ativas e a reativação das contas que foram encerradas após a publicação da norma, que proibiu o cadastro de beneficiários do Bolsa Família e Benefício de Prestação Continuada (BPC) nas plataformas. II– O ministro Luiz Fux, do Supremo Tribunal Federal (STF) suspendeu, com a decisão, parte da norma do Ministério da Fazenda que impede o cadastro de beneficiários de programas sociais em sites de apostas eletrônicas, conhecidas como bets. III– O pedido liminar da Associação Nacional de Jogos e Loterias foi deferido integralmente, determinando a liberação para novos cadastros ou aberturas de novas contas para beneficiários de programas sociais em sites de apostas eletrônicas.",
    "alternativas": [
      {
        "texto": "Apenas as afirmações I e II estão corretas.",
        "correta": true,
        "porQue": "I e II descrevem a decisão: desbloqueio e reativação de contas e suspensão de parte da norma do Ministério da Fazenda."
      },
      {
        "texto": "Todas as afirmações estão corretas.",
        "correta": false,
        "porQue": "Inclui a III, que está errada: o pedido não foi deferido integralmente nem liberou novos cadastros."
      },
      {
        "texto": "Apenas as afirmações II e III estão corretas.",
        "correta": false,
        "porQue": "Inclui a III, que está errada, e exclui a I, que está certa."
      },
      {
        "texto": "Apenas as afirmações I e III estão corretas.",
        "correta": false,
        "porQue": "Inclui a III, que está errada: o pedido não foi deferido integralmente nem liberou novos cadastros."
      }
    ],
    "insight": "A liminar desbloqueou contas ativas e reativou as encerradas (I) e suspendeu parte da norma do Ministério da Fazenda (II). A III erra ao dizer 'integralmente' e liberar novos cadastros — a decisão não liberou novas contas.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823839 (TJ-SP · Atualidades 1), questão Q3826200",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Fundação CETAP",
    "nivelTop7": 0
  },
  /* ----------------- Direito Administrativo — Improbidade Administrativa (21) ----------------- */
  {
    "id": "Q3769019",
    "prova": "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2025,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 12",
    "enunciado": "A empresa Construções Rápidas Ltda. foi contratada pela Prefeitura de Y, após o regular trâmite licitatório, para a realização de obra de pavimentação de algumas ruas daquele município. Durante a execução do contrato, a empresa, intencionalmente, promoveu o superfaturamento da obra, mediante o desvio de parte dos recursos destinados à pavimentação. O dano ao erário foi devidamente confirmado e a conduta foi praticada dolosamente. A empresa é a principal empregadora na região e a sua falência poderá ter efeitos sociais e econômicos negativos na localidade. Considerando o teor da Lei nº 8.429/92 e as alterações promovidas pela Lei nº 14.230/21, assinale a alternativa que corresponde ao entendimento correto sobre a possibilidade de aplicação das sanções à pessoa jurídica.",
    "alternativas": [
      {
        "texto": "A empresa Construções Rápidas Ltda. não poderá ser responsabilizada por atos de improbidade administrativa, uma vez que a referida lei é aplicável somente a agentes públicos.",
        "correta": false,
        "porQue": "A lei alcança a pessoa jurídica beneficiária — não só os agentes públicos."
      },
      {
        "texto": "A empresa Construções Rápidas Ltda. não poderá ser responsabilizada por ato de improbidade administrativa, uma vez que a lei prevê expressamente que apenas os agentes públicos serão responsabilizados.",
        "correta": false,
        "porQue": "A lei alcança a pessoa jurídica beneficiária — não só os agentes públicos."
      },
      {
        "texto": "A empresa Construções Rápidas Ltda. poderá ser responsabilizada por ato de improbidade administrativa, estando sujeita às sanções previstas no art. 12 da Lei nº 8.429/92, sem prejuízo das demais sanções cabíveis, devendo o juiz, na fixação das sanções, desconsiderar os efeitos econômicos e sociais da decisão.",
        "correta": false,
        "porQue": "Erra ao dizer que o juiz deve desconsiderar os efeitos econômicos e sociais — o art. 12, § 3º manda considerá-los."
      },
      {
        "texto": "Na fixação das sanções à empresa Construções Rápidas Ltda., o juiz deverá considerar os efeitos econômicos e sociais das sanções, de modo a viabilizar a manutenção de suas atividades.",
        "correta": true,
        "porQue": "Art. 12, § 3º: na fixação das sanções, o juiz considera os efeitos econômicos e sociais, para viabilizar a manutenção das atividades."
      },
      {
        "texto": "Na fixação das sanções à empresa Construções Rápidas Ltda., o juiz deverá desconsiderar os efeitos econômicos e sociais das sanções, devendo fixar a penalidade mais severa em razão do dano causado ao erário.",
        "correta": false,
        "porQue": "Erra ao dizer que o juiz deve desconsiderar os efeitos econômicos e sociais e fixar a penalidade mais severa."
      }
    ],
    "insight": "Pessoa jurídica responde por improbidade. Na fixação da sanção, o juiz DEVE considerar os efeitos econômicos e sociais (art. 12, § 3º) — elimine as alternativas que dizem 'desconsiderar'.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3769019; gabarito oficial VUNESP 2025",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 0
  },
  {
    "id": "Q3769020",
    "prova": "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2025,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92 / Arts. 1º ao 3º",
    "artigo": "Art. 1º",
    "enunciado": "João da Silva, diretor-presidente da Organização da Sociedade Civil (OSC) denominada Esperança Viva, que mantém convênio com a Secretaria Municipal de Saúde e recebe recursos públicos para custeio de programas de saúde, e Maria Souza, servidora pública lotada no mesmo Município, em atuação conjunta, desviaram, em proveito próprio, a quantia de R$ 150.000,00 (cento e cinquenta mil reais), oriunda de recursos públicos federais, repassados ao Município por meio de convênio, mediante a prática de diversas fraudes. Com base na situação hipotética apresentada e na Lei n.º 8.429/1992 (Lei de Improbidade Administrativa), assinale a alternativa correta.",
    "alternativas": [
      {
        "texto": "João da Silva e Maria Souza serão responsabilizados, solidariamente, pelo ressarcimento do dano causado ao erário, e João da Silva não poderá ser considerado agente público, uma vez que não ocupa cargo público.",
        "correta": false,
        "porQue": "Erra ao negar que João seja agente público — dirigente de OSC que recebe recursos públicos é agente público (art. 1º, § 7º)."
      },
      {
        "texto": "João da Silva pode ser considerado agente público para fins de responsabilização por ato de improbidade administrativa, por ser dirigente de organização da sociedade civil (OSC) que recebe recursos públicos, mesmo que não ocupe cargo público, respondendo solidariamente com Maria Souza pelo ressarcimento do dano causado ao erário.",
        "correta": true,
        "porQue": "Art. 1º, § 7º: o dirigente de OSC que recebe recursos públicos é agente público para fins de improbidade e responde solidariamente pelo ressarcimento."
      },
      {
        "texto": "João da Silva não poderá ser considerado agente público para fins de responsabilização por ato de improbidade administrativa, uma vez que não ocupa cargo público.",
        "correta": false,
        "porQue": "Erra ao negar que João seja agente público — dirigente de OSC que recebe recursos públicos é agente público (art. 1º, § 7º)."
      },
      {
        "texto": "João da Silva e Maria Souza serão responsabilizados pelo ressarcimento do dano causado ao erário, todavia, apenas Maria Souza, por ser servidora pública, pode ser considerada agente público para fins de responsabilização por ato de improbidade administrativa.",
        "correta": false,
        "porQue": "Erra ao dizer que só Maria pode ser agente público — João também é, como dirigente de OSC (art. 1º, § 7º)."
      },
      {
        "texto": "A responsabilização por improbidade administrativa, pela prática da conduta narrada, é restrita a agentes públicos que ocupem cargos públicos, não abrangendo aqueles que integram organizações da sociedade civil (OSC).",
        "correta": false,
        "porQue": "Erra ao restringir a responsabilização a quem ocupa cargo público — a lei alcança o dirigente de OSC (art. 1º, § 7º)."
      }
    ],
    "insight": "Dirigente de OSC que recebe recursos públicos é agente público para a improbidade (art. 1º, § 7º) e responde solidariamente pelo ressarcimento. Elimine as alternativas que dizem que só quem tem cargo público é agente público.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3769020; gabarito oficial VUNESP 2025",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 0
  },
  {
    "id": "Q3769021",
    "prova": "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2025,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 9º",
    "enunciado": "João, servidor público municipal e atual secretário de Saúde do município Alfa, recebeu vantagem indevida de R$ 80.000,00 (oitenta mil reais) de um empresário, na qualidade de diretor-presidente de uma empresa prestadora de serviços à saúde, e, em troca, favoreceu a empresa em procedimentos licitatórios realizados pela Secretaria de Saúde, com direcionamento da licitação e consequente dispensa indevida de licitação, além de ter recebido, em outras oportunidades, vantagens indevidas de empresas prestadoras de serviços de saúde. Diante desse cenário, considerando a Lei de Improbidade Administrativa (Lei n.º 8.429/92) e suas alterações, assinale a alternativa correta.",
    "alternativas": [
      {
        "texto": "João praticou ato de improbidade administrativa que importa enriquecimento ilícito, estando sujeito, dentre outras sanções, à perda dos bens ou valores acrescidos ilicitamente ao patrimônio e ao pagamento de multa civil equivalente ao valor do acréscimo patrimonial.",
        "correta": true,
        "porQue": "Art. 12, I: no enriquecimento ilícito (art. 9º), as sanções incluem a perda dos bens acrescidos ilicitamente e a multa civil equivalente ao valor do acréscimo patrimonial."
      },
      {
        "texto": "João praticou ato de improbidade administrativa que causa prejuízo ao erário, estando sujeito, dentre outras sanções, à perda dos bens ou valores acrescidos ilicitamente ao patrimônio e ao pagamento de multa civil equivalente ao valor do dano.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não lesão ao erário (art. 10) — e a multa não é equivalente ao valor do dano."
      },
      {
        "texto": "João praticou ato de improbidade administrativa que importa enriquecimento ilícito, estando sujeito, dentre outras sanções, à perda dos bens ou valores acrescidos ilicitamente ao patrimônio e à suspensão dos direitos políticos por até 14 (quatorze) anos.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "João praticou ato de improbidade administrativa que atenta contra os princípios da administração pública, estando sujeito, dentre outras sanções, ao pagamento de multa civil de até 24 (vinte e quatro) vezes o valor da remuneração percebida pelo agente.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não ato contra os princípios (art. 11)."
      },
      {
        "texto": "João praticou ato de improbidade administrativa que importa enriquecimento ilícito, estando sujeito, dentre outras sanções, à proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente, ainda que por intermédio de pessoa jurídica da qual seja sócio majoritário, pelo prazo não superior a 14 (quatorze) anos.",
        "correta": false,
        "porQue": null
      }
    ],
    "insight": "Classifique o ato primeiro: receber vantagem para favorecer empresa é enriquecimento ilícito, art. 9º — elimine B (art. 10) e D (art. 11). Depois confira as sanções do art. 12, I uma a uma: perda dos bens acrescidos e multa igual ao acréscimo patrimonial (A).",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3769021; gabarito oficial VUNESP 2025",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q3252525",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário (reaplicação)",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 11",
    "enunciado": "Suponha que Arquibaldo, funcionário público estadual, no exercício da função pública, tenha dolosamente se negado a prestar contas, quando estava obrigado a fazê-lo, relativas à administração de recursos financeiros sob sua responsabilidade. Com base na Lei nº 8.429/92 (Lei de Improbidade Administrativa), com as alterações promovidas pela Lei nº 14.230/21, é correto afirmar que",
    "alternativas": [
      {
        "texto": "Arquibaldo praticou ato de improbidade administrativa que causa lesão ao erário, uma vez que o referido diploma legal, após a alteração promovida pela Lei nº 14.230/21, exige, para a configuração do ato, apenas a comprovação do nexo causal entre a conduta e o dano.",
        "correta": false,
        "porQue": "A conduta é ato contra os princípios (art. 11), não lesão ao erário (art. 10) — e a Lei nº 14.230/21 exige dolo e lesividade relevante, não só o nexo causal."
      },
      {
        "texto": "Arquibaldo não praticou ato de improbidade administrativa, uma vez que a recusa a prestar contas constitui apenas infração disciplinar, ainda que culposa, e não se enquadra em nenhuma das hipóteses previstas na Lei nº 8.429/92.",
        "correta": false,
        "porQue": "A recusa dolosa a prestar contas é hipótese do art. 11, VI — não é só infração disciplinar."
      },
      {
        "texto": "Arquibaldo não praticou ato de improbidade administrativa, uma vez que a conduta exigiria, para a sua configuração, a prática de ação dolosa de desvio de recursos públicos, sem a qual não há configuração do ato.",
        "correta": false,
        "porQue": "O art. 11, VI, não exige desvio de recursos — basta a recusa dolosa a prestar contas, com lesividade relevante."
      },
      {
        "texto": "Arquibaldo praticou ato de improbidade administrativa que causa lesão ao erário, uma vez que a conduta se enquadra entre as hipóteses do artigo 10 da Lei nº 8.429/92, desde que comprovado o dolo na conduta, sem a necessidade de comprovação de efetivo dano.",
        "correta": false,
        "porQue": "A conduta é ato contra os princípios (art. 11), não lesão ao erário (art. 10)."
      },
      {
        "texto": "Arquibaldo praticou ato de improbidade administrativa que atenta contra os princípios da administração pública, uma vez que a conduta se enquadra entre as hipóteses do artigo 11 da Lei nº 8.429/92, que exige a comprovação da lesividade relevante ao bem jurídico tutelado e do dolo na conduta.",
        "correta": true,
        "porQue": "Art. 11, VI, com os requisitos do art. 11, § 1º: a recusa dolosa a prestar contas atenta contra os princípios e exige lesividade relevante e dolo."
      }
    ],
    "insight": "Negar-se dolosamente a prestar contas é art. 11, VI (ato contra os princípios) — não art. 10. Depois da Lei nº 14.230/21, o art. 11 exige dolo e lesividade relevante: a alternativa certa traz os dois requisitos.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3252525; gabarito oficial VUNESP 2024 (reaplicação)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q3252526",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário (reaplicação)",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Da Indisponibilidade de Bens do Infrator e do Ressarcimento",
    "artigo": "Art. 16",
    "enunciado": "Com base na Lei nº 8.429/92 (Lei de Improbidade Administrativa), com as alterações promovidas pela Lei nº 14.230/21, assinale a alternativa correta a respeito do recurso cabível contra a decisão que deferir o pedido de indisponibilidade de bens do requerido.",
    "alternativas": [
      {
        "texto": "caberá apelação contra a decisão que deferir o pedido de indisponibilidade de bens do requerido.",
        "correta": false,
        "porQue": "Contra a decisão que defere a indisponibilidade não cabe apelação — cabe agravo de instrumento (art. 16, § 9º)."
      },
      {
        "texto": "caberá agravo interno contra a decisão que deferir o pedido de indisponibilidade de bens do requerido.",
        "correta": false,
        "porQue": "Contra a decisão que defere a indisponibilidade não cabe agravo interno — cabe agravo de instrumento (art. 16, § 9º)."
      },
      {
        "texto": "caberá agravo de instrumento contra a decisão que deferir o pedido de indisponibilidade de bens do requerido.",
        "correta": true,
        "porQue": "Art. 16, § 9º: contra a decisão que deferir a indisponibilidade de bens cabe agravo de instrumento."
      },
      {
        "texto": "não caberá recurso contra a decisão que deferir o pedido de indisponibilidade de bens do requerido.",
        "correta": false,
        "porQue": "Cabe recurso contra a decisão que defere a indisponibilidade: o agravo de instrumento (art. 16, § 9º)."
      },
      {
        "texto": "caberá embargos de divergência contra a decisão que deferir o pedido de indisponibilidade de bens do requerido.",
        "correta": false,
        "porQue": "Contra a decisão que defere a indisponibilidade não cabem embargos de divergência — cabe agravo de instrumento (art. 16, § 9º)."
      }
    ],
    "insight": "Indisponibilidade de bens deferida = decisão interlocutória: o recurso é o agravo de instrumento (art. 16, § 9º). Decore a dupla: indisponibilidade → agravo de instrumento.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3252526; gabarito oficial VUNESP 2024 (reaplicação)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 1
  },
  {
    "id": "Q3252527",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário (reaplicação)",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 20",
    "enunciado": "Com base na Lei nº 8.429/92 (Lei de Improbidade Administrativa), com as alterações promovidas pela Lei nº 14.230/21, assinale a alternativa correta.",
    "alternativas": [
      {
        "texto": "A perda da função pública e a suspensão dos direitos políticos só se efetivam com o trânsito em julgado da sentença condenatória.",
        "correta": true,
        "porQue": "Art. 20: a perda da função pública e a suspensão dos direitos políticos só se efetivam com o trânsito em julgado da sentença condenatória."
      },
      {
        "texto": "Nos casos de improcedência da ação de improbidade, haverá a condenação do autor da ação em honorários sucumbenciais, ainda que não seja demonstrada sua má-fé.",
        "correta": false,
        "porQue": "Na improcedência, não há condenação em honorários sem a demonstração de má-fé do autor."
      },
      {
        "texto": "A ação para a aplicação das sanções previstas na Lei n.º 8.429/92 prescreve em 5 (cinco) anos, contados a partir da data de encerramento do exercício do mandato, de cargo em comissão ou de função de confiança.",
        "correta": false,
        "porQue": "A prescrição é de 8 anos (art. 23), não de 5 — e o prazo não se conta do encerramento do mandato."
      },
      {
        "texto": "O prazo de prescrição previsto na Lei n.º 8.429/92 não se interrompe pelo ajuizamento da ação de improbidade administrativa.",
        "correta": false,
        "porQue": "O ajuizamento da ação interrompe o prazo de prescrição."
      },
      {
        "texto": "As sentenças civis e penais produzirão efeitos em relação à ação de improbidade administrativa quando concluírem pela ausência de provas da existência do fato ou da autoria, por exemplo.",
        "correta": false,
        "porQue": "As sentenças civis e penais só produzem efeitos na improbidade quando concluem pela inexistência do fato ou pela negativa de autoria — não pela mera ausência de provas."
      }
    ],
    "insight": "Perda da função e suspensão dos direitos políticos só valem depois do trânsito em julgado (art. 20). As outras alternativas trocam prazos e regras: prescrição é 8 anos (art. 23) e o ajuizamento interrompe o prazo.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3252527; gabarito oficial VUNESP 2024 (reaplicação)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 0
  },
  {
    "id": "Q3174069",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 23",
    "enunciado": "Narciso é ex-ocupante de cargo em comissão na Prefeitura Municipal de A, atualmente servidor efetivo no Município de B, e Cícero é particular e foi contratado por Narciso para prestar serviços ao Município de B. Narciso e Cícero incorreram em atos de improbidade administrativa durante o período em que Narciso atuou na Prefeitura Municipal de A. Considerando a Lei nº 8.429/1992 e as alterações promovidas pela Lei nº 14.230/2021, assinale a alternativa correta sobre a aplicabilidade das sanções previstas na referida lei a Narciso e Cícero.",
    "alternativas": [
      {
        "texto": "A ação para a aplicação das sanções previstas na Lei nº 8.429/1992 prescreve em 8 (oito) anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "A ação para a aplicação das sanções previstas na Lei nº 8.429/1992 prescreve em 5 (cinco) anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.",
        "correta": false,
        "porQue": "A prescrição é de 8 anos (art. 23), não de 5."
      },
      {
        "texto": "A ação para a aplicação das sanções previstas na Lei nº 8.429/1992 prescreve em 8 (oito) anos, contados a partir do término do exercício de mandato, de cargo em comissão ou de função de confiança.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "A ação para a aplicação das sanções previstas na Lei nº 8.429/1992 prescreve em 10 (dez) anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.",
        "correta": false,
        "porQue": "A prescrição é de 8 anos (art. 23), não de 10."
      },
      {
        "texto": "A ação para a aplicação das sanções previstas na Lei nº 8.429/1992 prescreve em 8 (oito) anos, contados a partir do término do exercício de mandato, de cargo em comissão ou de função de confiança, a respeito dos atos praticados por Narciso, e em 8 (oito) anos, contados a partir da ocorrência do fato, a respeito dos atos praticados por Cícero, ainda que haja concurso entre eles.",
        "correta": true,
        "porQue": "Gabarito oficial: 8 anos (art. 23) — do término do exercício para Narciso, ex-comissionado, e da ocorrência do fato para Cícero, particular, ainda que haja concurso."
      }
    ],
    "insight": "O prazo é 8 anos (art. 23). A certa é a que separa os dois termos iniciais: término do exercício para o ex-comissionado (Narciso) e ocorrência do fato para o particular (Cícero), ainda que haja concurso.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3174069; gabarito oficial VUNESP 2024",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 1
  },
  {
    "id": "Q3174070",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 12",
    "enunciado": "Com relação ao texto legal da Lei nº 8.429/1992 (Lei de Improbidade Administrativa), com as alterações promovidas pela Lei nº 14.230/2021, é correto afirmar que",
    "alternativas": [
      {
        "texto": "a multa civil é incompatível com o ressarcimento integral do dano.",
        "correta": false,
        "porQue": "A multa civil é compatível com o ressarcimento integral do dano — as sanções se somam."
      },
      {
        "texto": "a multa civil pode ser aumentada até o dobro, se o juiz considerar que, em virtude da situação econômica do réu, o valor calculado na forma dos incisos I a III do artigo 12 é ineficaz para reprovação e prevenção do ato de improbidade.",
        "correta": true,
        "porQue": "Art. 12, § 5º: a multa civil pode ser aumentada até o dobro quando o valor calculado for ineficaz para reprovação e prevenção, em virtude da situação econômica do réu."
      },
      {
        "texto": "a multa civil deve ser aplicada, no caso de lesão ao erário, em valor equivalente ao dobro do valor do dano.",
        "correta": false,
        "porQue": "Na lesão ao erário (art. 12, II), a multa é equivalente ao valor do dano — não ao dobro."
      },
      {
        "texto": "a multa civil, para os atos de improbidade que atentam contra os princípios da administração pública, é de até 10 (dez) vezes o valor da remuneração percebida pelo agente.",
        "correta": false,
        "porQue": "Nos atos contra os princípios (art. 12, III), a multa é de até 24 vezes a remuneração — não de até 10."
      },
      {
        "texto": "a multa civil é incompatível com a perda da função pública.",
        "correta": false,
        "porQue": "A multa civil é compatível com a perda da função pública — as sanções se somam."
      }
    ],
    "insight": "Multa civil se soma às outras sanções (ressarcimento, perda da função). O § 5º do art. 12 permite dobrá-la quando o valor for ineficaz para reprovar e prevenir, pela situação econômica do réu.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3174070; gabarito oficial VUNESP 2024",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 0
  },
  {
    "id": "Q3174071",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92 / Do Procedimento Administrativo e do Processo Judicial",
    "artigo": "Art. 17",
    "enunciado": "Com base na Lei nº 8.429/92 (Lei de Improbidade Administrativa), com as alterações promovidas pela Lei nº 14.230/21, é correto afirmar que a ação de improbidade administrativa",
    "alternativas": [
      {
        "texto": "será proposta pelo Ministério Público e, se houver lesão ao patrimônio público, o Ministério Público deverá requerer a intimação do ente lesado para que se manifeste acerca do interesse em intervir no feito e indicar os meios de prova que pretenda produzir, devendo ser intimado ainda que não integre a lide.",
        "correta": true,
        "porQue": "Arts. 17 e 17-B: a ação é proposta pelo Ministério Público; havendo lesão ao patrimônio público, o ente lesado é intimado a se manifestar, ainda que não integre a lide."
      },
      {
        "texto": "será proposta pelo Ministério Público, podendo também ser proposta pelo ente federativo lesado, desde que haja o interesse do Ministério Público na demanda, que atuará como parte na ação.",
        "correta": false,
        "porQue": "Depois da Lei nº 14.230/21, só o Ministério Público propõe a ação — o ente lesado não é autor."
      },
      {
        "texto": "será proposta pelo Ministério Público e, se houver lesão ao patrimônio público, o Ministério Público deverá requerer a intimação do ente lesado para que se manifeste acerca do interesse em intervir no feito e indicar os meios de prova que pretenda produzir, sendo desnecessária a intimação, ainda que o ente não integre a lide.",
        "correta": false,
        "porQue": "A intimação do ente lesado é obrigatória, ainda que não integre a lide — não é desnecessária."
      },
      {
        "texto": "será proposta pelo Ministério Público, podendo também ser proposta pelo ente federativo lesado, desde que haja o interesse do Ministério Público na demanda, que atuará como fiscal da lei na ação.",
        "correta": false,
        "porQue": "Depois da Lei nº 14.230/21, só o Ministério Público propõe a ação — o ente lesado não é autor."
      },
      {
        "texto": "será proposta pelo Ministério Público ou pelo ente lesado, devendo o Ministério Público, em qualquer hipótese, atuar como parte no processo.",
        "correta": false,
        "porQue": "Depois da Lei nº 14.230/21, só o Ministério Público propõe a ação — o ente lesado não é autor."
      }
    ],
    "insight": "Depois da Lei nº 14.230/21, a ação de improbidade é só do Ministério Público (art. 17). Havendo lesão ao patrimônio, o ente lesado é intimado a se manifestar — ainda que não integre a lide.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3174071; gabarito oficial VUNESP 2024",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 0
  },
  {
    "id": "Q3109780",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 10",
    "enunciado": "De acordo com a Lei nº 8.429/92, Lei de Improbidade Administrativa, é considerado ato de improbidade administrativa que causa lesão ao erário qualquer ação ou omissão, dolosa ou culposa, que enseje perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades referidas no artigo 1º da lei, com exceção de",
    "alternativas": [
      {
        "texto": "ordenar ou permitir a realização de despesas não autorizadas em lei ou regulamento.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "realizar operação financeira sem observância das normas legais e regulamentares ou aceitar garantia insuficiente ou inidônea.",
        "correta": true,
        "porQue": "Gabarito publicado (Qconcursos, 1º Simulado): o gabarito comentado adota a redação anterior à Lei nº 14.230/21."
      },
      {
        "texto": "conceder benefício administrativo ou fiscal sem a observância das formalidades legais ou regulamentares aplicáveis à espécie.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "praticar ato visando fim proibido em lei ou regulamento ou diverso daquele previsto, na regra de competência.",
        "correta": false,
        "porQue": null
      }
    ],
    "insight": "Questão de simulado com a redação anterior à Lei nº 14.230/21 (o art. 10, caput, admitia dolo ou culpa). Marque C como publicado e anote a ressalva: na lei atual, a culpa não configura improbidade.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3109780; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 1
  },
  {
    "id": "Q3109781",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 3º",
    "enunciado": "De acordo com a Lei nº 8.429/92, Lei de Improbidade Administrativa, Tício, particular que foi contratado por uma entidade privada que recebe incentivo fiscal do Estado, praticou ato de improbidade administrativa, por ação, que importou enriquecimento ilícito para si e para outros, obtendo vantagem indevida em razão do exercício da função. Em conformidade com as disposições da Lei de Improbidade Administrativa, Tício",
    "alternativas": [
      {
        "texto": "não poderá ser responsabilizado pela prática de ato de improbidade administrativa, pois não é agente público e a conduta não poderia configurar ato de improbidade administrativa.",
        "correta": false,
        "porQue": "O particular que induz ou concorre dolosamente para o ato responde como agente público (art. 3º)."
      },
      {
        "texto": "poderá ser responsabilizado pela prática de ato de improbidade administrativa, pois a lei alcança, na qualidade de agente público, aquele que, mesmo não sendo agente público, induz ou concorre dolosamente para a prática do ato de improbidade.",
        "correta": false,
        "porQue": "Falta o § 2º do art. 3º: responde também o particular que se beneficia direta ou indiretamente do ato."
      },
      {
        "texto": "poderá ser responsabilizado pela prática de ato de improbidade administrativa, pois a lei alcança, na qualidade de agente público, aquele que, mesmo não sendo agente público, induz ou concorre culposamente para a prática do ato de improbidade.",
        "correta": false,
        "porQue": "O art. 3º exige dolo — não basta a concorrência culposa."
      },
      {
        "texto": "poderá ser responsabilizado pela prática de ato de improbidade administrativa, pois a lei alcança, na qualidade de agente público, aquele que, mesmo não sendo agente público, induz ou concorre dolosamente para a prática do ato de improbidade, bem como o particular que se beneficia direta ou indiretamente do ato de improbidade.",
        "correta": true,
        "porQue": "Art. 3º, §§ 1º e 2º: responde como agente público quem induz ou concorre dolosamente para o ato, bem como o particular que se beneficia direta ou indiretamente dele."
      },
      {
        "texto": "não poderá ser responsabilizado pela prática de ato de improbidade administrativa, pois a conduta em tela não importa enriquecimento ilícito.",
        "correta": false,
        "porQue": "A conduta importa enriquecimento ilícito — Tício obteve vantagem indevida para si e para outros."
      }
    ],
    "insight": "Particular também responde: art. 3º alcança quem induz ou concorre DOLOSAMENTE e quem se beneficia do ato. A certa é a mais completa — a que traz o dolo e o benefício (§§ 1º e 2º).",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3109781; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 1
  },
  {
    "id": "Q3109782",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": null,
    "enunciado": "De acordo com a Lei nº 8.429/92, Lei de Improbidade Administrativa, julgue os itens a seguir: I. Ocorrendo a morte do agente público, os sucessores responderão pelo ressarcimento do dano ao erário, ainda que não haja disposição testamentária e até o segundo grau de parentesco, na forma da lei, até o limite do valor da herança. II. É vedado o ajuizamento de ação de improbidade administrativa exclusivamente contra o particular, sem a concomitante presença de agente público no polo passivo. III. A ação de improbidade é de natureza civil, devendo o réu ser citado para responder no prazo de 30 dias, podendo apresentar contestação, acompanhada de documentos e de rol de testemunhas, no prazo de 15 dias, contados da citação. IV. A ação de improbidade é imprescritível apenas em relação ao ressarcimento do dano causado ao erário, nos termos da Constituição Federal. Estão certos apenas os itens",
    "alternativas": [
      {
        "texto": "I e III.",
        "correta": false,
        "porQue": "O item I está incorreto: os sucessores respondem até o limite da herança, sem limite de segundo grau."
      },
      {
        "texto": "I e II.",
        "correta": false,
        "porQue": "O item I está incorreto: os sucessores respondem até o limite da herança, sem limite de segundo grau."
      },
      {
        "texto": "II e III.",
        "correta": true,
        "porQue": "II e III estão certos: é vedada a ação só contra o particular, sem agente público no polo passivo; e a ação é civil, com citação para responder em 30 dias e contestação em 15 dias."
      },
      {
        "texto": "I, II e IV.",
        "correta": false,
        "porQue": "Os itens I e IV estão incorretos: os sucessores respondem até o limite da herança, sem limite de segundo grau; e a ação de improbidade não é imprescritível — só o ressarcimento do dano é."
      },
      {
        "texto": "III e IV.",
        "correta": false,
        "porQue": "O item IV está incorreto: a ação de improbidade não é imprescritível — só o ressarcimento do dano é."
      }
    ],
    "insight": "Julgue item por item: I erra no 'segundo grau' (sucessores respondem até o limite da herança, sem esse limite); IV erra ao dizer que a ação é imprescritível (só o ressarcimento é). Sobram II e III.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q3109782; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 0
  },
  {
    "id": "Q2537612",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 1º",
    "enunciado": "Sobre a Lei de Improbidade Administrativa (Lei nº 8.429/92), assinale a alternativa correta, considerando o que dispõe a Lei nº 14.230/2021.",
    "alternativas": [
      {
        "texto": "Para fins de aplicação da lei de improbidade, somente é considerado agente público quem exerce cargo público, emprego público ou função pública.",
        "correta": false,
        "porQue": "O conceito de agente público é mais amplo: alcança quem exerce mandato, cargo, emprego ou função, ainda que transitoriamente e sem remuneração."
      },
      {
        "texto": "A Lei de Improbidade Administrativa adota o conceito de enriquecimento ilícito como qualquer ação ou omissão dolosa ou culposa do agente público, que enseje perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades referidas no artigo 1º da lei, com exceção de alguns casos previstos no artigo 10.",
        "correta": false,
        "porQue": "Mistura os conceitos: perda patrimonial, desvio e apropriação são do art. 10 (lesão ao erário), não do enriquecimento ilícito (art. 9º)."
      },
      {
        "texto": "O conceito de improbidade administrativa, conforme definido pela Lei nº 14.230/2021, é a ação ou omissão, dolosa ou culposa, que enseje, entre outros efeitos, a perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades referidas no artigo 1º da Lei nº 8.429/92.",
        "correta": true,
        "porQue": "Gabarito publicado (Qconcursos, 1º Simulado): adota a redação anterior à Lei nº 14.230/21 (dolosa ou culposa)."
      },
      {
        "texto": "O conceito de improbidade administrativa, conforme definido pela Lei nº 14.230/2021, é a ação ou omissão, dolosa, que enseje, entre outros efeitos, a perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades referidas no artigo 1º da Lei nº 8.429/92.",
        "correta": false,
        "porQue": "Pela Lei nº 14.230/21, a definição correta exige só o dolo — mas NÃO é o gabarito publicado desta questão, elaborada com a redação anterior."
      },
      {
        "texto": "Para fins de aplicação da lei de improbidade, é considerado agente público quem exerce cargo público, emprego público ou função pública, incluindo a pessoa jurídica de direito privado que exerça função pública.",
        "correta": false,
        "porQue": "A pessoa jurídica de direito privado não é agente público pelo só fato de exercer função pública — o conceito é de pessoa física."
      }
    ],
    "insight": "Armadilha: a questão foi elaborada com a redação anterior (dolosa ou culposa) e o gabarito publicado é C. Na lei atual (14.230/21), só o dolo configura improbidade (alternativa D) — marque C como publicado e anote a divergência.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q2537612; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 0
  },
  {
    "id": "Q2537613",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 1º",
    "enunciado": "De acordo com a Lei nº 8.429/92, Lei de Improbidade Administrativa, os atos de improbidade administrativa praticados por qualquer agente público, servidor ou não, contra a administração direta, indireta ou fundacional de qualquer dos Poderes da União, dos Estados, do Distrito Federal, dos Municípios, de Território, de empresa incorporada ao patrimônio público ou de entidade para cuja criação ou custeio o erário haja concorrido ou concorra com mais de cinquenta por cento do patrimônio ou da receita anual, serão punidos na forma desta lei. A respeito do dolo, conforme previsto na Lei nº 14.230/2021, é correto afirmar que",
    "alternativas": [
      {
        "texto": "o dolo consiste na vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 da lei, independentemente da tipificação da conduta prevista nos artigos 9º, 10 e 11.",
        "correta": false,
        "porQue": "O dolo exige a vontade de alcançar o resultado ilícito TIPIFICADO nos arts. 9º, 10 e 11 — não basta a vontade genérica."
      },
      {
        "texto": "o dolo consiste na vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 da lei, não bastando a voluntariedade do agente.",
        "correta": true,
        "porQue": "Art. 1º, § 2º: o dolo é a vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 — não basta a voluntariedade do agente."
      },
      {
        "texto": "o dolo consiste na vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 da lei, sendo suficiente a voluntariedade do agente.",
        "correta": false,
        "porQue": "A voluntariedade sozinha não basta — o art. 1º, § 2º exige a vontade de alcançar o resultado ilícito tipificado."
      },
      {
        "texto": "o dolo consiste na vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 da lei, independentemente da tipificação da conduta prevista nos artigos 9º, 10 e 11, e da voluntariedade do agente.",
        "correta": false,
        "porQue": "O dolo exige a vontade de alcançar o resultado ilícito TIPIFICADO nos arts. 9º, 10 e 11."
      },
      {
        "texto": "o dolo consiste na vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 da lei, não bastando a voluntariedade do agente, sendo necessário, ainda, o dolo específico de lesar o erário.",
        "correta": false,
        "porQue": "O art. 1º, § 2º não exige dolo específico de lesar o erário — basta a vontade de alcançar o resultado ilícito tipificado."
      }
    ],
    "insight": "Dolo na improbidade (art. 1º, § 2º): vontade livre e consciente de alcançar o resultado ilícito TIPIFICADO nos arts. 9º, 10 e 11. Não basta a voluntariedade — e não se exige dolo específico de lesar o erário.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q2537613; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 0
  },
  {
    "id": "Q2537614",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 1º",
    "enunciado": "Sobre a Lei de Improbidade Administrativa (Lei nº 8.429/92), assinale a alternativa correta, considerando o que dispõe a Lei nº 14.230/2021.",
    "alternativas": [
      {
        "texto": "Não configurará improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência, ainda que não pacificada, mesmo que não venha a ser posteriormente prevalecente nas decisões dos órgãos de controle ou dos tribunais do Poder Judiciário.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "Não configurará improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência, ainda que não pacificada, mesmo que não venha a ser posteriormente prevalecente nas decisões dos órgãos de controle ou dos tribunais do Poder Judiciário.",
        "correta": true,
        "porQue": "Art. 1º, § 8º: não configura improbidade a divergência interpretativa da lei baseada em jurisprudência, ainda que não pacificada, mesmo que não venha a prevalecer depois."
      },
      {
        "texto": "Não configurará improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência pacificada, mesmo que não venha a ser posteriormente prevalecente nas decisões dos órgãos de controle ou dos tribunais do Poder Judiciário.",
        "correta": false,
        "porQue": "O § 8º do art. 1º não exige jurisprudência pacificada — basta a divergência baseada em jurisprudência, ainda que não pacificada."
      },
      {
        "texto": "Não configurará improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência, ainda que não pacificada, desde que venha a ser posteriormente prevalecente nas decisões dos órgãos de controle ou dos tribunais do Poder Judiciário.",
        "correta": false,
        "porQue": "O § 8º do art. 1º não exige que a divergência venha a prevalecer depois — basta que seja baseada em jurisprudência."
      },
      {
        "texto": "Não configurará improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência pacificada, desde que venha a ser posteriormente prevalecente nas decisões dos órgãos de controle ou dos tribunais do Poder Judiciário.",
        "correta": false,
        "porQue": "O § 8º do art. 1º não exige jurisprudência pacificada nem prevalência posterior."
      }
    ],
    "insight": "Decore o § 8º do art. 1º: divergência interpretativa baseada em jurisprudência NÃO configura improbidade — ainda que a jurisprudência não seja pacificada e mesmo que não venha a prevalecer depois. As erradas sempre acrescentam 'pacificada' ou 'desde que prevaleça'. Anote: na página, as alternativas A e B têm o mesmo texto; o gabarito publicado é B.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q2537614; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 0
  },
  {
    "id": "Q2235424",
    "prova": "FCC — 2023 — TJ-BA — Técnico Judiciário — Escrevente",
    "ano": 2023,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 12",
    "enunciado": "De acordo com a Lei nº 8.429/1992, com a redação dada pela Lei nº 14.230/2021, na ação de improbidade administrativa, a multa civil, quando aplicada, será de valor equivalente",
    "alternativas": [
      {
        "texto": "a até 24 (vinte e quatro) vezes o valor da remuneração percebida pelo agente, quando o ato implicar enriquecimento ilícito.",
        "correta": false,
        "porQue": "A multa de até 24 vezes a remuneração é dos atos contra os princípios (art. 12, III) — não do enriquecimento ilícito."
      },
      {
        "texto": "a até 24 (vinte e quatro) vezes o valor da remuneração percebida pelo agente, quando o ato implicar lesão ao erário.",
        "correta": false,
        "porQue": "A multa de até 24 vezes a remuneração é dos atos contra os princípios (art. 12, III) — não da lesão ao erário."
      },
      {
        "texto": "ao valor do acréscimo patrimonial, quando o ato implicar lesão ao erário.",
        "correta": false,
        "porQue": "Na lesão ao erário (art. 12, II), a multa é equivalente ao valor do dano — não ao acréscimo patrimonial."
      },
      {
        "texto": "ao valor do acréscimo patrimonial, quando o ato implicar enriquecimento ilícito.",
        "correta": true,
        "porQue": "Art. 12, I: no enriquecimento ilícito, a multa civil é equivalente ao valor do acréscimo patrimonial."
      },
      {
        "texto": "ao valor do dano, quando o ato implicar enriquecimento ilícito.",
        "correta": false,
        "porQue": "No enriquecimento ilícito (art. 12, I), a multa é equivalente ao acréscimo patrimonial — não ao valor do dano."
      }
    ],
    "insight": "Decore a multa do art. 12 por inciso: I (enriquecimento ilícito) = valor do acréscimo; II (lesão ao erário) = valor do dano; III (princípios) = até 24 vezes a remuneração. A questão cruza os três — case o valor com o inciso.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q2235424; gabarito oficial FCC 2023",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "FCC",
    "nivelTop7": 0
  },
  {
    "id": "Q2263868",
    "prova": "VUNESP — 2023 — TJM-SP — Escrevente Técnico Judiciário",
    "ano": 2023,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Lei de Improbidade Administrativa – Lei nº 8.429/92",
    "artigo": "Art. 3º",
    "enunciado": "Determinado órgão público estadual celebrou contrato com a empresa Alpha Beta Ltda., para fornecimento de bens, em conformidade com as formalidades legais exigidas, no valor de R$ 100.000,00. Entretanto, o Secretário do referido órgão, na condução do certame licitatório, por meio de conduta dolosa, favoreceu o diretor da empresa Alpha Beta Ltda., que, também de forma dolosa, induziu os demais concorrentes a não participarem da licitação. Considerando a Lei de Improbidade Administrativa (Lei nº 8.429/92), com a redação dada pela Lei nº 14.230/2021, assinale a alternativa correta.",
    "alternativas": [
      {
        "texto": "A empresa Alpha Beta Ltda. não poderá ser responsabilizada pela prática de ato de improbidade administrativa, uma vez que apenas os agentes públicos são responsabilizados na forma da Lei nº 8.429/92.",
        "correta": false,
        "porQue": "A lei alcança quem induz ou concorre dolosamente para o ato (art. 3º) — não só os agentes públicos."
      },
      {
        "texto": "O Secretário estadual não poderá ser responsabilizado pela prática de ato de improbidade administrativa, uma vez que o ato de favorecimento de empresa em procedimento licitatório não se enquadra em nenhuma das hipóteses previstas na Lei nº 8.429/92.",
        "correta": false,
        "porQue": "Favorecer empresa em licitação, dolosamente, enquadra-se nas hipóteses da lei (arts. 9º, 10 e 11)."
      },
      {
        "texto": "A empresa Alpha Beta Ltda. poderá ser responsabilizada pela prática de ato de improbidade administrativa, uma vez que a referida lei, na qualidade de agente público, alcança aquele que, mesmo não sendo agente público, induz ou concorre dolosamente para a prática do ato de improbidade.",
        "correta": true,
        "porQue": "Art. 3º: a lei alcança, na qualidade de agente público, quem, mesmo não sendo agente público, induz ou concorre dolosamente para o ato de improbidade."
      },
      {
        "texto": "O Secretário estadual não poderá ser responsabilizado pela prática de ato de improbidade administrativa, uma vez que a conduta de favorecimento de empresa em procedimento licitatório não se enquadra em nenhuma das hipóteses previstas na Lei nº 8.429/92, ainda que dolosa.",
        "correta": false,
        "porQue": "Favorecer empresa em licitação, dolosamente, enquadra-se nas hipóteses da lei (arts. 9º, 10 e 11)."
      },
      {
        "texto": "A empresa Alpha Beta Ltda. poderá ser responsabilizada pela prática de ato de improbidade administrativa, uma vez que a referida lei, na qualidade de agente público, alcança aquele que, mesmo não sendo agente público, induz ou concorre culposamente para a prática do ato de improbidade.",
        "correta": false,
        "porQue": "O art. 3º exige dolo — não basta a concorrência culposa."
      }
    ],
    "insight": "Quem induz os concorrentes a não participar, dolosamente, responde como agente público (art. 3º). A pegadinha é o 'culposamente' da última alternativa: a lei exige dolo.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q2263868; gabarito oficial VUNESP 2023",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 1
  },
  {
    "id": "Q2176746",
    "prova": "VUNESP — 2023 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2023,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 9º",
    "enunciado": "Tício, Prefeito Municipal, dolosamente e em colaboração com Mévio, sócio de uma empresa privada, promoveu o enriquecimento ilícito de Mévio, em detrimento do patrimônio do município. A respeito da situação narrada, é correto afirmar, conforme a Lei nº 8.429/1992, com a redação dada pela Lei nº 14.230/2021, que",
    "alternativas": [
      {
        "texto": "Mévio praticou ato de improbidade administrativa que importa enriquecimento ilícito, uma vez que a conduta se enquadra no artigo 10 da Lei nº 8.429/92, que prevê a prática de ato de improbidade administrativa que causa prejuízo ao erário, com a conduta de permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente.",
        "correta": false,
        "porQue": "A conduta é do art. 9º (enriquecimento ilícito), não do art. 10 (lesão ao erário)."
      },
      {
        "texto": "Tício não poderá ser responsabilizado pela prática de ato de improbidade administrativa, uma vez que o ato de enriquecimento ilícito, previsto no artigo 9º da Lei nº 8.429/92, exige, para a sua configuração, a comprovação de dano ao erário, o que não se verifica na hipótese narrada.",
        "correta": false,
        "porQue": "O art. 9º não exige comprovação de dano ao erário — basta o enriquecimento ilícito."
      },
      {
        "texto": "Tício praticou ato de improbidade administrativa que importa enriquecimento ilícito, uma vez que a conduta se enquadra no artigo 9º da Lei nº 8.429/92, que prevê a prática de ato de improbidade administrativa que importa enriquecimento ilícito, com a conduta de receber vantagem econômica de qualquer natureza, direta ou indiretamente, para si ou para outrem.",
        "correta": false,
        "porQue": "Tício não recebeu a vantagem — quem se enriqueceu foi Mévio; a conduta de Tício foi permitir, facilitar ou concorrer para que terceiro se enriquecesse."
      },
      {
        "texto": "Mévio praticou ato de improbidade administrativa que importa enriquecimento ilícito, uma vez que a conduta se enquadra no artigo 9º da Lei nº 8.429/92, que prevê a prática de ato de improbidade administrativa que importa enriquecimento ilícito, com a conduta de permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente.",
        "correta": true,
        "porQue": "Art. 9º, caput: Mévio se beneficia do enriquecimento ilícito (art. 3º, § 2º) — a conduta é permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente."
      },
      {
        "texto": "Mévio não poderá ser responsabilizado pela prática de ato de improbidade administrativa, uma vez que apenas os agentes públicos são responsabilizados na forma da Lei nº 8.429/92.",
        "correta": false,
        "porQue": "O particular que se beneficia do ato responde (art. 3º, § 2º) — não só os agentes públicos."
      }
    ],
    "insight": "Quem é o sujeito e quem se enriquece: Tício promoveu, Mévio se enriqueceu. O ato é do art. 9º (enriquecimento ilícito) e Mévio responde como beneficiário (art. 3º, § 2º) — não confunda com o art. 10.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q2176746; gabarito oficial VUNESP 2023",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q826546",
    "prova": "VUNESP — 2017 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2017,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 9º",
    "enunciado": "O Secretário da Fazenda do Estado é amigo íntimo de Maria, funcionária pública concursada de um órgão da administração direta do Estado. Maria decide abrir seu próprio escritório de consultoria tributária e deseja oferecer seus serviços a terceiros e, como necessita de clientes, o Secretário da Fazenda resolve auxiliá-la, orientando-a sobre a melhor maneira de conquistar novos clientes e indicando-a para várias pessoas, que passam a contratar seus serviços de consultoria tributária. Assinale a alternativa correta, a respeito da conduta do Secretário da Fazenda, conforme dispõe a Lei nº 8.429/92, de acordo com a redação original da lei.",
    "alternativas": [
      {
        "texto": "O Secretário da Fazenda não praticou ato de improbidade administrativa, pois sua conduta não causou prejuízo ao erário, já que não houve desvio de recursos públicos.",
        "correta": false,
        "porQue": "O art. 9º não exige prejuízo ao erário — basta o enriquecimento ilícito (ou o favorecimento dele)."
      },
      {
        "texto": "O Secretário da Fazenda praticou ato de improbidade administrativa que importa enriquecimento ilícito, pois o seu comportamento configura a conduta prevista no art. 9º, VIII, da Lei nº 8.429/92, na redação original da lei.",
        "correta": true,
        "porQue": "Art. 9º, VIII, na redação original: aceitar emprego, comissão ou exercer atividade de consultoria ou assessoramento para pessoa física ou jurídica que tenha interesse suscetível de ser atingido ou amparado por ação ou omissão decorrente das atribuições do agente, durante a atividade."
      },
      {
        "texto": "O Secretário da Fazenda praticou ato de improbidade administrativa que causa lesão ao erário, pois o seu comportamento configura a conduta prevista no art. 10, IV, da Lei nº 8.429/92, na redação original da lei.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não lesão ao erário (art. 10)."
      },
      {
        "texto": "O Secretário da Fazenda praticou ato de improbidade administrativa que atenta contra os princípios da administração pública, pois o seu comportamento configura a conduta prevista no art. 11, III, da Lei nº 8.429/92, na redação original da lei.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não ato contra os princípios (art. 11)."
      },
      {
        "texto": "O Secretário da Fazenda praticou ato de improbidade administrativa que atenta contra os princípios da administração pública, pois o seu comportamento configura a conduta prevista no art. 11, I, da Lei nº 8.429/92, na redação original da lei.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não ato contra os princípios (art. 11)."
      }
    ],
    "insight": "A questão cobra a redação ORIGINAL da lei (2017): o Secretário usa o cargo para indicar clientes à consultoria da amiga — art. 9º, VIII. Não precisa haver prejuízo ao erário para o art. 9º.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q826546; gabarito oficial VUNESP 2017",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q503188",
    "prova": "VUNESP — 2015 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2015,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 9º",
    "enunciado": "Determinado servidor do Tribunal de Justiça do Estado de São Paulo é responsável pela fiscalização da execução de um contrato de obra pública e, em troca de dinheiro, deixa de fiscalizar a sua execução, de forma a beneficiar a empresa contratada, que, por sua vez, se enriquece ilicitamente. Diante da hipótese, é correto afirmar que o servidor público",
    "alternativas": [
      {
        "texto": "praticou ato de improbidade administrativa que importa enriquecimento ilícito, uma vez que a conduta se enquadra no artigo 9º, IV, da Lei nº 8.429/92, na redação original da lei.",
        "correta": true,
        "porQue": "Gabarito oficial (VUNESP 2015): a conduta — receber vantagem para omitir a fiscalização — se enquadra no art. 9º, IV, na redação original da lei."
      },
      {
        "texto": "praticou ato de improbidade administrativa que causa lesão ao erário, uma vez que a conduta se enquadra no artigo 10, IV, da Lei nº 8.429/92, na redação original da lei.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não lesão ao erário (art. 10)."
      },
      {
        "texto": "praticou ato de improbidade administrativa que atenta contra os princípios da administração pública, uma vez que a conduta se enquadra no artigo 11, I, da Lei nº 8.429/92, na redação original da lei.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não ato contra os princípios (art. 11)."
      },
      {
        "texto": "praticou ato de improbidade administrativa que importa enriquecimento ilícito, uma vez que a conduta se enquadra no artigo 9º, VII, da Lei nº 8.429/92, na redação original da lei.",
        "correta": false,
        "porQue": "A conduta descrita (receber vantagem para omitir a fiscalização) não é a do inciso VII — o gabarito é o inciso IV."
      },
      {
        "texto": "praticou ato de improbidade administrativa que causa lesão ao erário, uma vez que a conduta se enquadra no artigo 10, VII, da Lei nº 8.429/92, na redação original da lei.",
        "correta": false,
        "porQue": "A conduta é enriquecimento ilícito (art. 9º), não lesão ao erário (art. 10)."
      }
    ],
    "insight": "Receber dinheiro para deixar de fiscalizar é enriquecimento ilícito, art. 9º, IV (redação original): vantagem econômica para omitir ato de ofício. Classifique o ato antes de olhar o inciso.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q503188; gabarito oficial VUNESP 2015",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q313000",
    "prova": "VUNESP — 2013 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2013,
    "numero": null,
    "materia": "Direito Administrativo",
    "assunto": "Atos de Improbidade Administrativa e suas Sanções",
    "artigo": "Art. 10",
    "enunciado": "É ato de Improbidade Administrativa (Lei n.º 8.429/92), que causa prejuízo ao erário:",
    "alternativas": [
      {
        "texto": "Permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado.",
        "correta": true,
        "porQue": "Art. 10, IV: permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado é ato que causa lesão ao erário."
      },
      {
        "texto": "Nomear cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, inclusive, da autoridade nomeante ou de servidor da mesma pessoa jurídica investido em cargo de direção, chefia ou assessoramento, para o exercício de cargo em comissão ou de confiança ou, ainda, de função gratificada na administração pública direta e indireta em qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios, compreendido o ajuste mediante designações recíprocas.",
        "correta": false,
        "porQue": "Nomear parente para cargo em comissão é ato contra os princípios (art. 11), não lesão ao erário (art. 10)."
      },
      {
        "texto": "Aceitar emprego, comissão ou exercer atividade de consultoria ou assessoramento para pessoa física ou jurídica que tenha interesse suscetível de ser atingido ou amparado por ação ou omissão decorrente das atribuições do agente, durante a atividade.",
        "correta": false,
        "porQue": "Aceitar emprego ou consultoria é enriquecimento ilícito (art. 9º), não lesão ao erário (art. 10)."
      },
      {
        "texto": "Praticar ato visando fim proibido em lei ou regulamento ou diverso daquele previsto na regra de competência.",
        "correta": false,
        "porQue": "Praticar ato visando fim proibido é ato contra os princípios (art. 11), não lesão ao erário (art. 10)."
      },
      {
        "texto": "Frustrar a licitude de processo licitatório ou de processo seletivo para celebração de parcerias com entidades sem fins lucrativos, ou dispensá-los indevidamente.",
        "correta": false,
        "porQue": "A redação da alternativa é a do art. 11, VIII (Lei nº 14.230/21) — ato contra os princípios, não lesão ao erário (art. 10)."
      }
    ],
    "insight": "A questão lista uma conduta de cada artigo: só a do art. 10 é lesão ao erário. Decore: comprar por preço acima do mercado (art. 10, IV); nomear parente e frustrar licitação são art. 11; consultoria é art. 9º.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15823844 (TJ-SP · Improbidade Administrativa), questão Q313000; gabarito oficial VUNESP 2013",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 1
  },
  /* ------------- Direito Constitucional — Administração Pública (27) ------------- */
  {
    "id": "Q3769014",
    "prova": "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2025,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "Alípio é servidor público estatutário, titular de cargo efetivo na autarquia estadual X. Na repartição pública em que trabalha, foi instaurada uma sindicância em decorrência de denúncia de que ele estaria recebendo subsídios superiores ao subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal. Considerando o disposto na Constituição Federal, assinale a alternativa correta.",
    "alternativas": [
      {
        "texto": "Alípio, por ser servidor de autarquia estadual, está submetido a teto remuneratório distinto do teto constitucional previsto no artigo 37, XI, da Constituição Federal, qual seja, o teto remuneratório do estado respectivo.",
        "correta": false,
        "porQue": "Não há teto distinto para a autarquia — o teto do art. 37, XI vale para a administração direta, autárquica e fundacional."
      },
      {
        "texto": "Em consonância com o artigo 37, XI, da Constituição Federal, a remuneração e o subsídio dos ocupantes de cargos, funções e empregos públicos da administração direta, autárquica e fundacional, dos membros de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios, dos detentores de mandato eletivo e dos demais agentes políticos e os proventos, pensões ou outra espécie remuneratória, percebidos cumulativamente ou não, incluídas as vantagens pessoais ou de qualquer outra natureza, não poderão exceder o subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, aplicando-se como limite, nos Municípios, o subsídio do Prefeito, e nos Estados e no Distrito Federal, o subsídio mensal do Governador no âmbito do Poder Executivo, o subsídio dos Deputados Estaduais e Distritais no âmbito do Poder Legislativo e o subsídio dos Desembargadores do Tribunal de Justiça, limitado a noventa inteiros e vinte e cinco centésimos por cento do subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, no âmbito do Poder Judiciário, aplicável este limite aos membros do Ministério Público, aos Procuradores e aos Defensores Públicos.",
        "correta": true,
        "porQue": "Art. 37, XI: a remuneração não pode exceder o subsídio dos Ministros do STF, aplicando-se nos Estados o subsídio do Governador (Executivo), dos Deputados Estaduais (Legislativo) e dos Desembargadores, limitado a 90,25% do subsídio do STF (Judiciário)."
      },
      {
        "texto": "Alípio, por ser servidor de autarquia estadual, está submetido ao teto remuneratório constitucional previsto no artigo 37, XI, da Constituição Federal, qual seja, o teto remuneratório do Estado respectivo.",
        "correta": false,
        "porQue": "O art. 37, XI não prevê 'o teto do Estado respectivo' — fixa os subtetos por Poder (Governador, Deputados Estaduais, Desembargadores)."
      },
      {
        "texto": "Alípio, por ser servidor de autarquia estadual, está submetido ao teto remuneratório constitucional previsto no artigo 37, XI, da Constituição Federal, qual seja, o teto remuneratório do Município respectivo.",
        "correta": false,
        "porQue": "O teto municipal não se aplica — Alípio é servidor estadual, e o art. 37, XI fixa os subtetos por Poder."
      },
      {
        "texto": "Em consonância com o artigo 37, XI, da Constituição Federal, a remuneração e o subsídio dos ocupantes de cargos, funções e empregos públicos da administração direta, autárquica e fundacional, dos membros de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios, dos detentores de mandato eletivo e dos demais agentes políticos e os proventos, pensões ou outra espécie remuneratória, percebidos cumulativamente ou não, incluídas as vantagens pessoais ou de qualquer outra natureza, não poderão exceder o subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, aplicando-se como limite, nos Municípios, o subsídio do Prefeito, e nos Estados e no Distrito Federal, o subsídio mensal do Governador no âmbito do Poder Executivo, o subsídio dos Deputados Estaduais e Distritais no âmbito do Poder Legislativo e o subsídio dos Desembargadores do Tribunal de Justiça, limitado a noventa por cento do subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, no âmbito do Poder Judiciário.",
        "correta": false,
        "porQue": "Troca o limite do Judiciário: 90,25% do subsídio dos Ministros do STF, não 90%."
      }
    ],
    "insight": "Teto remuneratório (art. 37, XI): ninguém recebe acima do subsídio dos Ministros do STF; nos Estados, o limite é o subsídio do Governador (Executivo), dos Deputados Estaduais (Legislativo) e dos Desembargadores, limitado a 90,25% do subsídio do STF (Judiciário). A certa é a que traz a regra completa — a E troca 90,25% por 90%.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q3769014; gabarito oficial VUNESP 2025",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q3457994",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — Simulado 2 [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "A Constituição Federal determina, em relação à Administração Pública, que",
    "alternativas": [
      {
        "texto": "a lei disporá sobre os requisitos e as restrições ao ocupante de cargo ou emprego da administração direta e indireta que possibilite o acesso a informações privilegiadas.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração, sendo vedada a nomeação de cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, inclusive, da autoridade nomeante ou de servidor da mesma pessoa jurídica investido em cargo de direção, chefia ou assessoramento, para o exercício de cargo em comissão ou de confiança ou, ainda, de função gratificada na administração pública direta e indireta em qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios, compreendido o ajuste mediante designações recíprocas.",
        "correta": false,
        "porQue": "A vedação ao nepotismo não está no texto do art. 37, II — é da Súmula Vinculante 13, não da Constituição."
      },
      {
        "texto": "os acréscimos pecuniários percebidos por servidor público serão computados e acumulados para fins de concessão de acréscimos ulteriores.",
        "correta": false,
        "porQue": "O art. 37, XIV diz o oposto: os acréscimos pecuniários NÃO serão computados nem acumulados para fins de concessão de acréscimos ulteriores."
      },
      {
        "texto": "as pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo e culpa, exclusivamente, não sendo admitida a responsabilidade objetiva.",
        "correta": false,
        "porQue": "O art. 37, § 6º admite a responsabilidade objetiva do ente — o regresso é em dolo OU culpa, não 'exclusivamente' nos dois."
      },
      {
        "texto": "as pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.",
        "correta": true,
        "porQue": "Art. 37, § 6º: as pessoas jurídicas de direito público e as prestadoras de serviços públicos respondem pelos danos de seus agentes, assegurado o regresso nos casos de dolo ou culpa."
      }
    ],
    "insight": "O gabarito publicado é E (art. 37, § 6º): responsabilidade objetiva do ente, com regresso em dolo ou culpa. Anote: a alternativa A também reproduz um dispositivo constitucional — questão de simulado com gabarito discutível.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q3457994; questão inédita de simulado do Qconcursos (Simulado 2 TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 5
  },
  {
    "id": "Q3457999",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — Simulado 2 [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "No tocante aos servidores públicos, assinale a alternativa INCORRETA.",
    "alternativas": [
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 1º, I e II: perda do cargo por sentença transitada em julgado ou PAD com ampla defesa."
      },
      {
        "texto": "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 3º: extinto o cargo, o estável fica em disponibilidade com remuneração proporcional."
      },
      {
        "texto": "O servidor público estável, com remuneração proporcional ao tempo de serviço, ficará em disponibilidade, até seu adequado aproveitamento em outro cargo, caso seja extinto o cargo ou declarada a sua desnecessidade.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 3º: disponibilidade com remuneração proporcional, até o aproveitamento."
      },
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa, sendo que, em caso de extinção do cargo ou declaração de sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
        "correta": true,
        "porQue": "Conforme o comentário do gabarito, a incorreção está na formulação desta alternativa, que junta a perda do cargo à disponibilidade numa só afirmação."
      },
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 1º, I e II: perda do cargo por sentença transitada em julgado ou PAD com ampla defesa."
      }
    ],
    "insight": "Pede a INCORRETA. As alternativas A, B, C e E repetem o art. 41 quase literalmente; a D junta duas regras certas numa só frase (perda do cargo + disponibilidade) — essa mistura é a incorreta, conforme o comentário do gabarito.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q3457999; questão inédita de simulado do Qconcursos (Simulado 2 TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 5
  },
  {
    "id": "Q3252517",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário (reaplicação)",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "Com base na Constituição Federal, a respeito da administração pública, é correto afirmar que",
    "alternativas": [
      {
        "texto": "a lei estabelecerá os casos de contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público, sendo vedada a contratação de servidores temporários para o exercício de funções de confiança.",
        "correta": false,
        "porQue": "A contratação temporária (art. 37, IX) não é vedada para funções de confiança — a alternativa inventa essa vedação."
      },
      {
        "texto": "os cargos, empregos e funções públicas são acessíveis aos brasileiros que preencham os requisitos estabelecidos em lei, assim como aos estrangeiros, na forma da lei.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "a remuneração dos servidores públicos somente poderá ser fixada ou alterada por lei específica, vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração, sendo que o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período.",
        "correta": false,
        "porQue": "Mistura a investidura (art. 37, II) com a validade do concurso (art. 37, III): o 'de acordo com a natureza e complexidade' é da investidura, não da validade."
      },
      {
        "texto": "é vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público.",
        "correta": true,
        "porQue": "Art. 37, XIII: é vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público."
      }
    ],
    "insight": "O gabarito oficial é E (art. 37, XIII): vedação de vinculação ou equiparação de espécies remuneratórias. Anote: as alternativas B e C também reproduzem dispositivos constitucionais — marque E como publicado.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q3252517; gabarito oficial VUNESP 2024 (reaplicação)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q3252518",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário (reaplicação)",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "José Inocêncio, servidor público municipal, no exercício de suas funções, causou dano a terceiro, em razão de conduta culposa. O terceiro ajuizou ação indenizatória em face do Município, que foi condenado ao pagamento de indenização. Com base na situação hipotética e no disposto na Constituição Federal, assinale a alternativa correta.",
    "alternativas": [
      {
        "texto": "O Município não poderá ajuizar ação regressiva em face de José Inocêncio, uma vez que a responsabilidade do Município é subjetiva, e a responsabilidade do servidor público é objetiva.",
        "correta": false,
        "porQue": "Inverte as responsabilidades: a do Município é objetiva e a do servidor é subjetiva — e o Município pode ajuizar a regressiva."
      },
      {
        "texto": "O Município poderá ajuizar ação regressiva em face de José Inocêncio, uma vez que a responsabilidade do Município é objetiva, e a responsabilidade do servidor público é subjetiva.",
        "correta": true,
        "porQue": "Art. 37, § 6º: a responsabilidade do Município é objetiva e a do servidor, subjetiva — o Município pode ajuizar a ação regressiva."
      },
      {
        "texto": "O Município poderá ajuizar ação regressiva em face de José Inocêncio, uma vez que a responsabilidade do Município é objetiva, e a responsabilidade do servidor público é objetiva.",
        "correta": false,
        "porQue": "A responsabilidade do servidor é subjetiva, não objetiva."
      },
      {
        "texto": "O Município não poderá ajuizar ação regressiva em face de José Inocêncio, uma vez que a responsabilidade do Município é subjetiva, e a responsabilidade do servidor público é subjetiva.",
        "correta": false,
        "porQue": "A responsabilidade do Município é objetiva, não subjetiva — e o Município pode ajuizar a regressiva."
      },
      {
        "texto": "O Município poderá ajuizar ação regressiva em face de José Inocêncio, uma vez que a responsabilidade do Município é subjetiva, e a responsabilidade do servidor público é objetiva.",
        "correta": false,
        "porQue": "Inverte as responsabilidades: a do Município é objetiva e a do servidor é subjetiva."
      }
    ],
    "insight": "Responsabilidade objetiva do Município + subjetiva do servidor: o ente indeniza sem culpa e depois cobra do servidor com dolo ou culpa (regresso). A certa é a que traz objetiva para o Município e subjetiva para o servidor.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q3252518; gabarito oficial VUNESP 2024 (reaplicação)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q3174062",
    "prova": "VUNESP — 2024 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 40",
    "enunciado": "Com base no disposto na Constituição Federal, assinale a alternativa correta a respeito dos servidores públicos.",
    "alternativas": [
      {
        "texto": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, bem como de outro cargo temporário ou de emprego público, aplica-se o regime geral de previdência social.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, bem como de outro cargo temporário ou de emprego público, aplica-se o regime próprio de previdência social.",
        "correta": false,
        "porQue": "Ao comissionado puro aplica-se o regime geral (art. 40, § 13), não o próprio."
      },
      {
        "texto": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, bem como de outro cargo temporário ou de emprego público, aplica-se o regime geral de previdência social, salvo se o ente federativo instituir regime próprio de previdência social.",
        "correta": false,
        "porQue": "Não há ressalva de regime próprio — o art. 40, § 13 manda aplicar o regime geral."
      },
      {
        "texto": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, bem como de outro cargo temporário ou de emprego público, aplica-se o regime próprio de previdência social, salvo se o ente federativo instituir regime geral de previdência social.",
        "correta": false,
        "porQue": "Inverte a regra: ao comissionado puro aplica-se o regime geral (art. 40, § 13), não o próprio."
      },
      {
        "texto": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, bem como de outro cargo temporário ou de emprego público, aplica-se o regime geral de previdência social.",
        "correta": true,
        "porQue": "Art. 40, § 13: ao servidor ocupante exclusivamente de cargo em comissão, cargo temporário ou emprego público, aplica-se o regime geral de previdência social."
      }
    ],
    "insight": "Comissionado puro (só cargo em comissão, temporário ou emprego público) cai no regime GERAL de previdência (art. 40, § 13). As erradas trocam para o regime próprio ou condicionam a algo que a lei não prevê. Anote: as alternativas A e E têm o mesmo texto; o gabarito publicado é E.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q3174062; gabarito oficial VUNESP 2024",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q3109778",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "No tocante aos servidores públicos, assinale a alternativa INCORRETA.",
    "alternativas": [
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 1º, I e II: perda do cargo por sentença transitada em julgado ou PAD com ampla defesa."
      },
      {
        "texto": "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 3º: extinto o cargo, o estável fica em disponibilidade com remuneração proporcional."
      },
      {
        "texto": "O servidor público estável, com remuneração proporcional ao tempo de serviço, ficará em disponibilidade, até seu adequado aproveitamento em outro cargo, caso seja extinto o cargo ou declarada a sua desnecessidade.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 3º: disponibilidade com remuneração proporcional, até o aproveitamento."
      },
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa, sendo que, em caso de extinção do cargo ou declaração de sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
        "correta": true,
        "porQue": "Conforme o comentário do gabarito, a incorreção está na formulação desta alternativa, que junta a perda do cargo à disponibilidade numa só afirmação."
      },
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": false,
        "porQue": "Reproduz o art. 41, § 1º, I e II: perda do cargo por sentença transitada em julgado ou PAD com ampla defesa."
      }
    ],
    "insight": "Duplicata da Q3457999 (C3) — mesmo enunciado e alternativas. Mantida só a Q3457999; esta fica pendente para não treinar a mesma questão duas vezes.",
    "status": "pendente",
    "motivoPendente": "Duplicata exata da questão Q3457999 (C3) — mesmo enunciado e alternativas; mantida só a Q3457999.",
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q3109778; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 5
  },
  {
    "id": "Q2537602",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 38",
    "enunciado": "Em relação ao servidor público da administração direta, autárquica e fundacional, que exerce mandato eletivo, assinale a opção incorreta.",
    "alternativas": [
      {
        "texto": "Tratando-se de mandato federal, estadual ou distrital, ficará afastado de seu cargo, emprego ou função.",
        "correta": false,
        "porQue": "Reproduz o art. 38, I: mandato federal, estadual ou distrital afasta do cargo, emprego ou função."
      },
      {
        "texto": "Investido no mandato de Prefeito, será afastado do cargo, emprego ou função, sendo-lhe facultado optar pela sua remuneração.",
        "correta": false,
        "porQue": "Reproduz o art. 38, II: investido no mandato de Prefeito, é afastado, facultada a opção pela remuneração."
      },
      {
        "texto": "Investido no mandato de Vereador, havendo compatibilidade de horários, perceberá as vantagens de seu cargo, emprego ou função, sem prejuízo da remuneração do cargo eletivo, e, não havendo compatibilidade, será aplicada a norma do inciso anterior.",
        "correta": false,
        "porQue": "Reproduz o art. 38, III: Vereador com compatibilidade de horários acumula as vantagens e a remuneração do cargo eletivo."
      },
      {
        "texto": "Em qualquer caso que exija o afastamento para o exercício de mandato eletivo, seu tempo de serviço será contado para todos os efeitos legais, inclusive para promoção por merecimento.",
        "correta": true,
        "porQue": "Art. 38, IV: o tempo de serviço é contado para todos os efeitos legais, EXCETO para promoção por merecimento."
      },
      {
        "texto": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, aplica-se o regime próprio de previdência dos servidores públicos do respectivo ente federativo.",
        "correta": false,
        "porQue": "Ao comissionado puro aplica-se o regime GERAL (art. 40, § 13), não o próprio."
      }
    ],
    "insight": "Mandato eletivo (art. 38): vereador com compatibilidade de horários acumula as remunerações; a pegadinha está no tempo de serviço — conta para todos os efeitos, EXCETO promoção por merecimento.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q2537602; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 5
  },
  {
    "id": "Q2537605",
    "prova": "Qconcursos — 2024 — TJ-SP — Escrevente Técnico Judiciário — 1º Simulado [Questão Inédita]",
    "ano": 2024,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 40",
    "enunciado": "De acordo com a Constituição Federal, assinale a alternativa correta, no que se refere às hipóteses de aposentadoria do servidor público titular de cargo efetivo, que será aposentado",
    "alternativas": [
      {
        "texto": "por incapacidade permanente para o trabalho, no cargo em que estiver investido, quando insuscetível de readaptação, hipótese em que será obrigatória a realização de avaliações periódicas, na forma da lei.",
        "correta": true,
        "porQue": "Art. 40, § 1º, I: aposentadoria por incapacidade permanente para o trabalho, no cargo em que estiver investido, quando insuscetível de readaptação, com avaliações periódicas obrigatórias."
      },
      {
        "texto": "compulsoriamente, com proventos proporcionais ao tempo de contribuição, aos 62 (sessenta e dois) anos de idade, se mulher, e aos 70 (setenta) anos de idade, se homem.",
        "correta": false,
        "porQue": "A compulsória é aos 75 anos para ambos os sexos (art. 40, § 1º, II) — não 62/70."
      },
      {
        "texto": "compulsoriamente, com proventos proporcionais ao tempo de contribuição, aos 65 (sessenta e cinco) anos de idade, se mulher, e aos 75 (setenta e cinco) anos de idade, se homem.",
        "correta": false,
        "porQue": "A compulsória é aos 75 anos para ambos os sexos (art. 40, § 1º, II) — não 65/75."
      },
      {
        "texto": "pela União, aos 65 (sessenta e cinco) anos de idade, se mulher, e aos 70 (setenta) anos de idade, se homem, e, pelos Estados, pelo Distrito Federal e pelos Municípios, aos 60 (sessenta) anos de idade, se mulher, e aos 65 (sessenta e cinco) anos de idade, se homem.",
        "correta": false,
        "porQue": "A compulsória é aos 75 anos para todos os entes (art. 40, § 1º, II) — não há idades diferentes por ente."
      },
      {
        "texto": "pela União, aos 60 (sessenta) anos de idade, se mulher, e aos 65 (sessenta e cinco) anos de idade, se homem, e, pelos Estados, pelo Distrito Federal e pelos Municípios, aos 62 (sessenta e dois) anos de idade, se mulher, e aos 70 (setenta) anos de idade, se homem.",
        "correta": false,
        "porQue": "A compulsória é aos 75 anos para todos os entes (art. 40, § 1º, II) — não 60/65 nem 62/70."
      }
    ],
    "insight": "Aposentadoria por incapacidade permanente (art. 40, § 1º, I): no cargo em que estiver investido, quando insuscetível de readaptação, com avaliações periódicas obrigatórias. As erradas trocam as idades da compulsória (75 para ambos os sexos).",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q2537605; questão inédita de simulado do Qconcursos (1º Simulado TJ-SP Escrevente)",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "Qconcursos",
    "nivelTop7": 5
  },
  {
    "id": "Q2235416",
    "prova": "FCC — 2023 — TJ-BA — Técnico Judiciário — Escrevente",
    "ano": 2023,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "Marcos, servidor público estável, após sofrer limitação em sua capacidade física, em razão de doença, deverá ser investido em cargo de atribuições e responsabilidades compatíveis com a limitação que tenha sofrido, respeitada a habilitação exigida e o nível de escolaridade do cargo de origem, sendo mantida a remuneração do cargo de origem. O caso descrito corresponde à hipótese de",
    "alternativas": [
      {
        "texto": "reversão.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "reintegração.",
        "correta": true,
        "porQue": "Gabarito do professor (letra B), embora a hipótese descrita seja a readaptação (art. 37, § 13) — a alternativa traz o termo 'reintegração'."
      },
      {
        "texto": "aproveitamento.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "recondução.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "disponibilidade.",
        "correta": false,
        "porQue": null
      }
    ],
    "insight": "A hipótese descrita é a readaptação (art. 37, § 13): servidor com limitação investido em cargo compatível, mantida a remuneração do cargo de origem. O gabarito do professor é a letra B ('reintegração') — marque B e anote a ressalva: o termo certo seria readaptação.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q2235416; gabarito do professor (letra B), gabarito oficial FCC 2023",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "FCC",
    "nivelTop7": 5
  },
  {
    "id": "Q2263864",
    "prova": "VUNESP — 2023 — TJM-SP — Escrevente Técnico Judiciário",
    "ano": 2023,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "Sobre os cargos e funções públicas, previstos na Constituição Federal, é correto afirmar que",
    "alternativas": [
      {
        "texto": "o prazo de validade do concurso público será de até três anos, prorrogável uma vez, por igual período.",
        "correta": false,
        "porQue": "O prazo de validade é de até dois anos, não três (art. 37, III)."
      },
      {
        "texto": "o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.",
        "correta": true,
        "porQue": "Art. 37, II: a investidura depende de aprovação prévia em concurso de provas ou de provas e títulos, ressalvadas as nomeações para cargo em comissão."
      },
      {
        "texto": "o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período, de acordo com a natureza e complexidade do cargo ou emprego.",
        "correta": false,
        "porQue": "Mistura a validade (art. 37, III) com a investidura (art. 37, II): o 'de acordo com a natureza e complexidade' é da investidura, não da validade."
      },
      {
        "texto": "a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação.",
        "correta": false,
        "porQue": "Corta a ressalva do cargo em comissão: a investidura (art. 37, II) ressalva as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração."
      }
    ],
    "insight": "Investidura depende de concurso (art. 37, II), ressalvado o cargo em comissão; o prazo de validade é de até 2 anos, prorrogável uma vez (art. 37, III). A certa traz a investidura completa — as erradas trocam o prazo (3 anos) ou cortam a ressalva. Anote: a alternativa B também reproduz um dispositivo correto (art. 37, III) — marque C como publicado.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q2263864; gabarito oficial VUNESP 2023",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q2176742",
    "prova": "VUNESP — 2023 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2023,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "Sobre a estabilidade dos servidores públicos, assinale a alternativa correta, com base na Constituição Federal.",
    "alternativas": [
      {
        "texto": "O servidor estável só perderá o cargo em virtude de sentença judicial transitada em julgado.",
        "correta": false,
        "porQue": "A perda do cargo também se dá por PAD e por avaliação periódica de desempenho (art. 41, § 1º, II e III)."
      },
      {
        "texto": "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "O servidor público estável, com remuneração proporcional ao tempo de serviço, ficará em disponibilidade, até seu adequado aproveitamento em outro cargo, caso seja extinto o cargo ou declarada a sua desnecessidade.",
        "correta": true,
        "porQue": "Art. 41, § 3º: extinto o cargo ou declarada a sua desnecessidade, o estável fica em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento."
      },
      {
        "texto": "O servidor estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": false,
        "porQue": "A perda do cargo também se dá por avaliação periódica de desempenho (art. 41, § 1º, III)."
      },
      {
        "texto": "O servidor público estável, sem remuneração proporcional ao tempo de serviço, ficará em disponibilidade, até seu adequado aproveitamento em outro cargo, caso seja extinto o cargo ou declarada a sua desnecessidade.",
        "correta": false,
        "porQue": "A disponibilidade é COM remuneração proporcional ao tempo de serviço (art. 41, § 3º) — não sem."
      }
    ],
    "insight": "Disponibilidade (art. 41, § 3º): extinto o cargo ou declarada a desnecessidade, o estável fica em disponibilidade COM remuneração proporcional, até o aproveitamento. Anote: as alternativas B e C dizem o mesmo; o gabarito publicado é C.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q2176742; gabarito oficial VUNESP 2023",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q2176743",
    "prova": "VUNESP — 2023 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2023,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 40",
    "enunciado": "Com relação ao servidor público titular de cargo efetivo, assinale a alternativa que contém uma afirmativa correta a respeito da sua aposentadoria, conforme a Constituição Federal.",
    "alternativas": [
      {
        "texto": "É facultativa a filiação do servidor público titular de cargo efetivo a regime próprio de previdência social.",
        "correta": false,
        "porQue": "A filiação ao regime próprio é obrigatória para o titular de cargo efetivo — não facultativa."
      },
      {
        "texto": "A União, os Estados, o Distrito Federal e os Municípios instituirão conselho de política de administração e remuneração de pessoal, integrado por servidores designados pelos respectivos Poderes.",
        "correta": false,
        "porQue": "O conselho de política de administração (art. 39, caput) não é regra de aposentadoria — a questão pede uma afirmativa sobre a aposentadoria."
      },
      {
        "texto": "O servidor público titular de cargo efetivo será aposentado, voluntariamente, ao atingir o limite de idade de 75 anos, quando for homem, e 70 anos, quando for mulher.",
        "correta": false,
        "porQue": "A aposentadoria compulsória é aos 75 anos para ambos os sexos (art. 40, § 1º, II) — e não é voluntária."
      },
      {
        "texto": "O servidor público titular de cargo efetivo será aposentado por incapacidade permanente para o trabalho, no cargo em que estiver investido, quando insuscetível de readaptação, hipótese em que será obrigatória a realização de avaliações periódicas, na forma da lei.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "A lei não poderá estabelecer qualquer forma de contagem de tempo de contribuição fictício, bem como fica vedada a contagem de tempo de serviço correspondente para efeito de disponibilidade.",
        "correta": true,
        "porQue": "Art. 40, § 10: a lei não pode estabelecer contagem fictícia de tempo de contribuição, nem a contagem do tempo de serviço correspondente para efeito de disponibilidade."
      }
    ],
    "insight": "O gabarito oficial é E (art. 40, § 10): vedação de contagem fictícia de tempo de contribuição. Anote: a alternativa D também reproduz um dispositivo correto (art. 40, § 1º, I) — marque E como publicado.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q2176743; gabarito oficial VUNESP 2023",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q1841099",
    "prova": "VUNESP — 2021 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2021,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "O servidor estável somente perderá o cargo em virtude de sentença judicial transitada em julgado, de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa, ou por excesso de despesa com pessoal, nos termos da Constituição Federal. Assinale a alternativa que contém a afirmativa correta, de acordo com a Constituição Federal.",
    "alternativas": [
      {
        "texto": "O servidor estável poderá perder o cargo em virtude de sentença judicial transitada em julgado, de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "O servidor estável só perderá o cargo em virtude de sentença judicial transitada em julgado.",
        "correta": false,
        "porQue": "A perda do cargo também se dá por PAD e por avaliação periódica de desempenho (art. 41, § 1º, II e III)."
      },
      {
        "texto": "O servidor estável somente perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": false,
        "porQue": "Falta a avaliação periódica de desempenho (art. 41, § 1º, III)."
      },
      {
        "texto": "O servidor estável somente perderá o cargo em virtude de sentença judicial transitada em julgado, de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
        "correta": true,
        "porQue": "Art. 41, § 1º: o estável só perde o cargo por sentença transitada em julgado, PAD com ampla defesa ou avaliação periódica de desempenho (lei complementar, ampla defesa)."
      },
      {
        "texto": "O servidor estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
        "correta": false,
        "porQue": "Falta o PAD com ampla defesa (art. 41, § 1º, II)."
      }
    ],
    "insight": "Perda do cargo estável (art. 41, § 1º): sentença transitada em julgado, PAD com ampla defesa OU avaliação periódica de desempenho (lei complementar, ampla defesa). A certa é a que traz as três — as outras cortam uma delas. Anote: A e D listam as mesmas três hipóteses; a diferença é o 'somente' (D), que reproduz o 'só perderá' do § 1º.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q1841099; gabarito oficial VUNESP 2021",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q1841100",
    "prova": "VUNESP — 2021 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2021,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": null,
    "enunciado": "No tocante às disposições constitucionais, que tratam do tema dos servidores públicos, é correto afirmar que",
    "alternativas": [
      {
        "texto": "o tempo de contribuição federal, estadual ou municipal será contado para efeito de aposentadoria e o tempo de serviço correspondente para efeito de disponibilidade.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "aplica-se ao agente público ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, bem como de outro cargo temporário, inclusive mandato eletivo, ou de emprego público, o regime geral de previdência social.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "é vedada a divulgação dos valores recebidos a título de remuneração pelos agentes públicos, em razão do direito à intimidade e à vida privada.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "o membro de Poder, o detentor de mandato eletivo, os Ministros de Estado e os Secretários Estaduais e Municipais serão afastados de seus cargos, empregos ou funções, sendo-lhes facultado optar pela sua remuneração.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "é vedada a incorporação de vantagens de caráter temporário ou vinculadas ao exercício de função de confiança ou de cargo em comissão à remuneração do cargo efetivo.",
        "correta": false,
        "porQue": null
      }
    ],
    "insight": "Gabarito não confirmado: o gabarito comentado está só em vídeo (5:03, professora Breezy Miyazato), sem a letra exibida na página. Não treinar até confirmar a letra.",
    "status": "pendente",
    "motivoPendente": "Gabarito não confirmado em texto — o gabarito comentado está apenas em vídeo (5:03, professora Breezy Miyazato), sem a letra exibida na página; letra não atribuída por dedução.",
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q1841100; gabarito comentado apenas em vídeo, letra não confirmada",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 0
  },
  {
    "id": "Q826539",
    "prova": "VUNESP — 2017 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2017,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "De acordo com a Constituição Federal, assinale a alternativa correta a respeito da estabilidade do servidor público.",
    "alternativas": [
      {
        "texto": "São estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": false,
        "porQue": "A perda do cargo também se dá por avaliação periódica de desempenho (art. 41, § 1º, III)."
      },
      {
        "texto": "Invalidada por sentença judicial a demissão do servidor estável, será ele reintegrado, e o eventual ocupante da vaga, se estável, reconduzido ao cargo de origem, sem direito a indenização, aproveitado em outro cargo ou posto em disponibilidade com remuneração proporcional ao tempo de serviço.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
        "correta": true,
        "porQue": "Art. 41, § 3º: extinto o cargo ou declarada a sua desnecessidade, o estável fica em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento."
      },
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial transitada em julgado, de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
        "correta": false,
        "porQue": null
      }
    ],
    "insight": "O gabarito oficial é D (art. 41, § 3º): disponibilidade com remuneração proporcional, até o aproveitamento. Anote: as alternativas A, C e E também reproduzem dispositivos do art. 41 — marque D como publicado.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q826539; gabarito oficial VUNESP 2017",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q766389",
    "prova": "VUNESP — 2017 — TJM-SP — Escrevente Técnico Judiciário",
    "ano": 2017,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "De acordo com a Constituição Federal, o servidor público estável só perderá o cargo",
    "alternativas": [
      {
        "texto": "em virtude de sentença judicial transitada em julgado.",
        "correta": false,
        "porQue": "A sentença sozinha não basta — a redação anterior também previa o PAD com ampla defesa (art. 41, § 1º, II)."
      },
      {
        "texto": "em virtude de sentença judicial transitada em julgado ou de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa.",
        "correta": true,
        "porQue": "Na redação vigente à época da elaboração (anterior à EC nº 19/98), o estável só perdia o cargo por sentença transitada em julgado ou PAD com ampla defesa (art. 41, § 1º)."
      },
      {
        "texto": "em virtude de sentença judicial transitada em julgado, de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
        "correta": false,
        "porQue": "A avaliação periódica de desempenho só entrou com a EC nº 19/98 — não constava da redação anterior."
      },
      {
        "texto": "em virtude de sentença judicial transitada em julgado, de processo administrativo disciplinar no qual lhe seja assegurada ampla defesa, mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa, ou por excesso de despesa com pessoal, nos termos da Constituição Federal.",
        "correta": false,
        "porQue": "A avaliação periódica e o excesso de despesa só entraram depois da EC nº 19/98."
      },
      {
        "texto": "em virtude de sentença judicial transitada em julgado ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
        "correta": false,
        "porQue": "A avaliação periódica só entrou com a EC nº 19/98 — e falta o PAD com ampla defesa."
      }
    ],
    "insight": "Questão elaborada com a redação anterior à EC nº 19/98: na época, o estável só perdia o cargo por sentença transitada em julgado ou PAD com ampla defesa. A avaliação periódica (C) e o excesso de despesa (D) vieram depois — marque B como publicado.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q766389; gabarito oficial VUNESP 2017",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q503182",
    "prova": "VUNESP — 2015 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2015,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "Acerca da administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios, assinale a alternativa correta, de acordo com o comando constitucional.",
    "alternativas": [
      {
        "texto": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade, eficiência e probidade.",
        "correta": false,
        "porQue": "A probidade não está entre os princípios expressos do art. 37, caput (LIMPE)."
      },
      {
        "texto": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência, e também ao seguinte: a lei estabelecerá os casos de contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público.",
        "correta": true,
        "porQue": "Art. 37, caput e IX: os princípios são legalidade, impessoalidade, moralidade, publicidade e eficiência, e a lei estabelecerá os casos de contratação por tempo determinado para atender necessidade temporária de excepcional interesse público."
      },
      {
        "texto": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência, e também ao seguinte: os cargos, empregos e funções públicas são acessíveis aos brasileiros que preencham os requisitos estabelecidos em lei, assim como aos estrangeiros, na forma da lei.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência, e também ao seguinte: a lei reservará percentual dos cargos e empregos públicos para as pessoas portadoras de deficiência e definirá os critérios de sua admissão.",
        "correta": false,
        "porQue": null
      }
    ],
    "insight": "Princípios expressos (art. 37, caput): LIMPE — legalidade, impessoalidade, moralidade, publicidade e eficiência. A certa é a que traz os cinco + a contratação temporária (art. 37, IX). 'Probidade' não é princípio expresso do caput. Anote: as alternativas A, D e E também reproduzem dispositivos corretos — marque C como publicado.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q503182; gabarito oficial VUNESP 2015",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q454368",
    "prova": "VUNESP — 2014 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2014,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "Paulo, professor em universidade pública, pretende acumular um cargo de professor com outro cargo técnico em uma empresa pública. É correto afirmar que, nos termos da Constituição Federal,",
    "alternativas": [
      {
        "texto": "a acumulação é vedada, uma vez que a Constituição Federal veda a acumulação remunerada de cargos públicos, exceto quando houver compatibilidade de horários, nas hipóteses de dois cargos de professor, de um cargo de professor com outro técnico ou científico e de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas.",
        "correta": false,
        "porQue": "A acumulação é permitida na hipótese — a alternativa A a veda."
      },
      {
        "texto": "a acumulação é permitida, uma vez que a Constituição Federal permite a acumulação remunerada de cargos públicos, quando houver compatibilidade de horários, nas hipóteses de dois cargos de professor, de um cargo de professor com outro técnico ou científico e de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "a acumulação é permitida, uma vez que a Constituição Federal permite a acumulação remunerada de cargos públicos, quando houver compatibilidade de horários, nas hipóteses de dois cargos de professor, de um cargo de professor com outro técnico ou científico e de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas, observada a exceção prevista no artigo 37, XVI, da Constituição Federal.",
        "correta": true,
        "porQue": "Art. 37, XVI, 'b': é permitida a acumulação de um cargo de professor com outro técnico ou científico, havendo compatibilidade de horários, observada a exceção do inciso XVI."
      },
      {
        "texto": "a acumulação é vedada, uma vez que a Constituição Federal veda a acumulação remunerada de cargos públicos, exceto quando houver compatibilidade de horários, nas hipóteses de dois cargos de professor, de um cargo de professor com outro técnico ou científico e de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas, observada a exceção prevista no artigo 37, XVI, da Constituição Federal.",
        "correta": false,
        "porQue": "A acumulação é permitida na hipótese — a alternativa D a veda."
      },
      {
        "texto": "a acumulação é permitida, uma vez que a Constituição Federal permite a acumulação remunerada de cargos públicos, quando houver compatibilidade de horários, nas hipóteses de dois cargos de professor, de um cargo de professor com outro técnico ou científico e de dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas, observada a exceção prevista no artigo 37, XVII, da Constituição Federal.",
        "correta": false,
        "porQue": "A exceção é do inciso XVI, não do XVII (o art. 37, XVII trata da proibição de acumulação extensiva)."
      }
    ],
    "insight": "Acumulação (art. 37, XVI): só com compatibilidade de horários, nas três hipóteses — dois cargos de professor, professor + técnico/científico, dois cargos de saúde. A certa é a que traz a hipótese (professor + técnico) + a exceção do inciso XVI. Anote: B e C dizem quase o mesmo; C acrescenta a exceção do inciso XVI — é o gabarito publicado.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q454368; gabarito oficial VUNESP 2014",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q312996",
    "prova": "VUNESP — 2013 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2013,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Administração Pública – Disposições Gerais e Servidores Públicos",
    "artigo": "Art. 37",
    "enunciado": "A respeito dos cargos e das funções públicas, assinale a alternativa correta, com base na Constituição Federal.",
    "alternativas": [
      {
        "texto": "As funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, e os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento.",
        "correta": true,
        "porQue": "Art. 37, V: as funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, e os cargos em comissão, a serem preenchidos por servidores de carreira nos percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento."
      },
      {
        "texto": "Os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento.",
        "correta": false,
        "porQue": "Faltam as funções de confiança — o inciso V traz as duas figuras."
      },
      {
        "texto": "As funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, destinam-se apenas às atribuições de direção, chefia e assessoramento.",
        "correta": false,
        "porQue": "Faltam os cargos em comissão — o inciso V traz as duas figuras."
      },
      {
        "texto": "As funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, e os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento, sendo vedada a nomeação de cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, inclusive, da autoridade nomeante.",
        "correta": false,
        "porQue": "Acrescenta a vedação ao nepotismo, que não está no art. 37, V (é da Súmula Vinculante 13)."
      },
      {
        "texto": "Os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento, sendo vedada a nomeação de cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, inclusive, da autoridade nomeante.",
        "correta": false,
        "porQue": "Acrescenta a vedação ao nepotismo, que não está no art. 37, V (é da Súmula Vinculante 13)."
      }
    ],
    "insight": "Funções de confiança (só efetivos) e cargos em comissão (servidores de carreira nos percentuais mínimos) destinam-se APENAS a direção, chefia e assessoramento (art. 37, V). A pegadinha é a vedação ao nepotismo, que não está no inciso V.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q312996; gabarito oficial VUNESP 2013",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q312997",
    "prova": "VUNESP — 2013 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2013,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Princípios da Administração Pública",
    "artigo": "Art. 37",
    "enunciado": "São princípios constitucionais expressos voltados à administração pública direta e indireta:",
    "alternativas": [
      {
        "texto": "celeridade e transparência.",
        "correta": false,
        "porQue": "Celeridade e transparência não estão no caput do art. 37."
      },
      {
        "texto": "isonomia e pessoalidade.",
        "correta": false,
        "porQue": "Pessoalidade não é princípio expresso — o correto é impessoalidade."
      },
      {
        "texto": "legalidade e imparcialidade.",
        "correta": false,
        "porQue": "Imparcialidade não está no caput — o correto é impessoalidade."
      },
      {
        "texto": "moralidade e proporcionalidade.",
        "correta": false,
        "porQue": "Proporcionalidade não está no caput do art. 37."
      },
      {
        "texto": "legalidade e eficiência.",
        "correta": true,
        "porQue": "Art. 37, caput: legalidade e eficiência são princípios expressos da administração pública."
      }
    ],
    "insight": "Princípios expressos (art. 37, caput): LIMPE — legalidade, impessoalidade, moralidade, publicidade e eficiência. Elimine os que trazem 'probidade', 'pessoalidade', 'isonomia' ou 'proporcionalidade'.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q312997; gabarito oficial VUNESP 2013",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q249926",
    "prova": "VUNESP — 2011 — TJM-SP — Escrevente Técnico Judiciário",
    "ano": 2011,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Princípios da Administração Pública",
    "artigo": "Art. 37",
    "enunciado": "Assinale a alternativa que contém os princípios que norteiam a Administração Pública e que estão expressos na Constituição Federal.",
    "alternativas": [
      {
        "texto": "Legalidade, moralidade, publicidade, probidade e eficiência.",
        "correta": false,
        "porQue": "Probidade não está no caput — o correto é impessoalidade."
      },
      {
        "texto": "Legalidade, impessoalidade, moralidade, probidade e eficiência.",
        "correta": false,
        "porQue": "Probidade não está no caput — o correto é publicidade."
      },
      {
        "texto": "Legalidade, impessoalidade, moralidade, publicidade e eficiência.",
        "correta": true,
        "porQue": "Art. 37, caput: legalidade, impessoalidade, moralidade, publicidade e eficiência."
      },
      {
        "texto": "Impessoalidade, moralidade, urbanidade, publicidade e eficiência.",
        "correta": false,
        "porQue": "Urbanidade não é princípio expresso — o correto é legalidade."
      },
      {
        "texto": "Legalidade, impessoalidade, moralidade, probidade e publicidade.",
        "correta": false,
        "porQue": "Probidade não está no caput — o correto é eficiência."
      }
    ],
    "insight": "LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência (art. 37, caput). 'Probidade' aparece nas erradas para confundir — não é princípio expresso do caput.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q249926; gabarito oficial VUNESP 2011",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q280644",
    "prova": "VUNESP — 2012 — TJ-SP — Escrevente Técnico Judiciário — Prova versão 1",
    "ano": 2012,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "Os servidores nomeados para cargo de provimento efetivo, em virtude de concurso público, adquirem estabilidade após",
    "alternativas": [
      {
        "texto": "03 (três) anos de efetivo exercício.",
        "correta": true,
        "porQue": "Art. 41, caput: os servidores nomeados para cargo de provimento efetivo adquirem estabilidade após 3 anos de efetivo exercício."
      },
      {
        "texto": "03 (três) anos da data da sua nomeação no Diário Oficial.",
        "correta": false,
        "porQue": "O marco é o efetivo exercício, não a nomeação no Diário Oficial."
      },
      {
        "texto": "02 (dois) anos da data da nomeação no Diário Oficial.",
        "correta": false,
        "porQue": "O prazo é de 3 anos, não 2 — e o marco é o efetivo exercício."
      },
      {
        "texto": "02 (dois) anos da data da posse.",
        "correta": false,
        "porQue": "O prazo é de 3 anos, não 2 — e o marco é o efetivo exercício, não a posse."
      },
      {
        "texto": "02 (dois) anos de efetivo exercício.",
        "correta": false,
        "porQue": "O prazo é de 3 anos de efetivo exercício, não 2."
      }
    ],
    "insight": "Estabilidade: 3 anos de EFETIVO EXERCÍCIO (art. 41, caput). As erradas trocam o marco (nomeação, posse) ou o prazo (2 anos).",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q280644; gabarito oficial VUNESP 2012",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q85463",
    "prova": "VUNESP — 2011 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2011,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Servidores Públicos",
    "artigo": "Art. 39",
    "enunciado": "Assinale a alternativa que contempla corretamente um direito do servidor ocupante de cargo público garantido pela Constituição Federal.",
    "alternativas": [
      {
        "texto": "Relação de emprego protegida contra despedida arbitrária ou sem justa causa, nos termos de lei complementar, e indenização compensatória, no caso de despedida arbitrária ou sem justa causa.",
        "correta": false,
        "porQue": "A relação de emprego protegida contra despedida arbitrária (art. 7º, I) não se estende ao servidor ocupante de cargo público."
      },
      {
        "texto": "Seguro-desemprego, em caso de desemprego involuntário.",
        "correta": false,
        "porQue": "O seguro-desemprego (art. 7º, II) não se estende ao servidor ocupante de cargo público."
      },
      {
        "texto": "Fundo de garantia do tempo de serviço.",
        "correta": false,
        "porQue": "O FGTS (art. 7º, III) não se estende ao servidor ocupante de cargo público."
      },
      {
        "texto": "Garantia de salário, nunca inferior ao mínimo, para os que percebem remuneração variável.",
        "correta": true,
        "porQue": "Art. 39, § 3º, c/c art. 7º, VII: garantia de salário, nunca inferior ao mínimo, para os que percebem remuneração variável."
      },
      {
        "texto": "Participação nos lucros, ou resultados, desvinculada da remuneração.",
        "correta": false,
        "porQue": "A participação nos lucros (art. 7º, XI) não se estende ao servidor ocupante de cargo público."
      }
    ],
    "insight": "Servidor tem os direitos do art. 7º que o art. 39, § 3º estende: garantia de salário nunca inferior ao mínimo para remuneração variável (art. 7º, VII). Relação de emprego protegida, seguro-desemprego, FGTS e participação nos lucros não são direitos do servidor.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q85463; gabarito oficial VUNESP 2011",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q85464",
    "prova": "VUNESP — 2011 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2011,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Disposições Gerais na Administração Pública",
    "artigo": "Art. 37",
    "enunciado": "Considerando o disposto na Carta Magna Brasileira, assinale a alternativa correta.",
    "alternativas": [
      {
        "texto": "A investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "As funções de confiança, exercidas exclusivamente por servidores ocupantes de cargo efetivo, e os cargos em comissão, a serem preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei, destinam-se apenas às atribuições de direção, chefia e assessoramento.",
        "correta": true,
        "porQue": "Art. 37, V: as funções de confiança e os cargos em comissão destinam-se apenas às atribuições de direção, chefia e assessoramento."
      },
      {
        "texto": "A lei reservará percentual dos cargos públicos efetivos, dos cargos de livre nomeação e exoneração e dos cargos em comissão, para pessoas com deficiência […]",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "Os vencimentos dos cargos do Poder Legislativo e do Poder Executivo, incluídas na remuneração as vantagens pessoais, não poderão ser superiores aos pagos pelo Poder Judiciário.",
        "correta": false,
        "porQue": null
      },
      {
        "texto": "A administração do Poder Judiciário e seus servidores terão, dentro de suas áreas de competência e jurisdição, preferência no atendimento […]",
        "correta": false,
        "porQue": null
      }
    ],
    "insight": "O gabarito oficial é B (art. 37, V). Anote: a alternativa A também reproduz um dispositivo correto (art. 37, II), e as alternativas C, D e E estavam truncadas na página — reproduzido só o trecho visível, sem completar o texto.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q85464; gabarito oficial VUNESP 2011",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q85465",
    "prova": "VUNESP — 2011 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2011,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Disposições Gerais na Administração Pública",
    "artigo": "Art. 38",
    "enunciado": "O servidor público, da administração direta, autárquica e fundacional, no exercício de mandato eletivo federal, estadual ou distrital,",
    "alternativas": [
      {
        "texto": "deverá pedir demissão do seu cargo, emprego ou função, trinta dias antes de assumir o mandato eletivo.",
        "correta": false,
        "porQue": "Não há pedido de demissão 30 dias antes — o servidor é afastado (art. 38, II)."
      },
      {
        "texto": "poderá acumular os cargos, desde que haja compatibilidade de horários, sem prejuízo da remuneração do cargo eletivo.",
        "correta": false,
        "porQue": "Não há acumulação no mandato federal, estadual ou distrital — há afastamento (art. 38, I e II)."
      },
      {
        "texto": "será afastado do cargo, emprego ou função, sendo-lhe facultado optar pela sua remuneração.",
        "correta": true,
        "porQue": "Art. 38, II: investido em mandato federal, estadual ou distrital, o servidor é afastado do cargo, emprego ou função, facultada a opção pela remuneração."
      },
      {
        "texto": "será demitido do cargo, emprego ou função, sem direito a qualquer vantagem.",
        "correta": false,
        "porQue": "Não há demissão — há afastamento, facultada a opção pela remuneração (art. 38, II)."
      },
      {
        "texto": "não poderá manter o seu cargo, emprego ou função, devendo ser remunerado, necessariamente, pelo cargo eletivo.",
        "correta": false,
        "porQue": "A opção pela remuneração é facultada, não obrigatória (art. 38, II)."
      }
    ],
    "insight": "Mandato federal, estadual ou distrital afasta do cargo, facultada a opção pela remuneração (art. 38, II). Não há demissão nem acumulação sem compatibilidade.",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q85465; gabarito oficial VUNESP 2011",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
  {
    "id": "Q85466",
    "prova": "VUNESP — 2011 — TJ-SP — Escrevente Técnico Judiciário",
    "ano": 2011,
    "numero": null,
    "materia": "Direito Constitucional",
    "assunto": "Servidores Públicos",
    "artigo": "Art. 41",
    "enunciado": "Assinale a alternativa que está de acordo com o que dispõe a Constituição Federal a respeito do agente público.",
    "alternativas": [
      {
        "texto": "São estáveis após três anos de efetivo exercício os servidores nomeados para cargo de confiança de provimento em comissão, mediante concurso público.",
        "correta": false,
        "porQue": "A estabilidade é para cargo de provimento EFETIVO (art. 41, caput) — não para cargo em comissão."
      },
      {
        "texto": "Invalidada por sentença judicial a demissão do servidor estável, será ele readmitido, e o eventual ocupante da vaga, se estável, será reconduzido ao cargo de origem, sem direito a indenização.",
        "correta": false,
        "porQue": "Invalidada a demissão, o estável é REINTEGRADO (art. 41, § 2º) — não readmitido."
      },
      {
        "texto": "O servidor público estável só perderá o cargo em virtude de sentença judicial de segunda instância de execução transitada em julgado ou de processo administrativo disciplinar.",
        "correta": false,
        "porQue": "A perda do cargo se dá por sentença transitada em julgado (art. 41, § 1º, I) — não de segunda instância."
      },
      {
        "texto": "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo.",
        "correta": true,
        "porQue": "Art. 41, § 3º: extinto o cargo ou declarada a sua desnecessidade, o estável fica em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento."
      },
      {
        "texto": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, aplica-se o regime próprio de previdência dos servidores públicos do respectivo ente federativo.",
        "correta": false,
        "porQue": "Ao comissionado puro aplica-se o regime GERAL (art. 40, § 13), não o próprio."
      }
    ],
    "insight": "Disponibilidade (art. 41, § 3º): extinto o cargo ou declarada a desnecessidade, o estável fica em disponibilidade com remuneração proporcional, até o aproveitamento. Cuidado com 'readmitido' (o certo é reintegrado) e com o comissionado puro (regime geral).",
    "status": "treinavel",
    "motivoPendente": null,
    "gabaritoFonte": "Gabarito Qconcursos — caderno nº 15824657 (TJ-SP · Administração Pública – Disposições… 1), questão Q85466; gabarito oficial VUNESP 2011",
    "cargo": "Escrevente Técnico Judiciário",
    "banca": "VUNESP",
    "nivelTop7": 5
  },
];

/** Só as questões com enunciado + 5 alternativas + gabarito verificados. */
export function questoesTreinaveis2(): QuestaoCadernoMuse2[] {
  return QUESTOES_CADERNO_MUSE_2.filter((q) => q.status === "treinavel");
}

/** Questões do catálogo que ainda não podem treinar, com o motivo. */
export function questoesPendentes2(): QuestaoCadernoMuse2[] {
  return QUESTOES_CADERNO_MUSE_2.filter((q) => q.status === "pendente");
}

/** Treináveis de uma matéria (nome exato, como em `materia`). */
export function questoesPorMateria2(materia: string): QuestaoCadernoMuse2[] {
  return questoesTreinaveis2().filter((q) => q.materia === materia);
}

/** Matérias com ao menos uma questão treinável, na ordem em que aparecem. */
export function materiasComTreino2(): string[] {
  const vistas = new Set<string>();
  for (const q of questoesTreinaveis2()) {
    if (!vistas.has(q.materia)) vistas.add(q.materia);
  }
  return [...vistas];
}
