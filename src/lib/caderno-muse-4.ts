/**
 * Treino Caderno Muse 4 — as 17 questões novas de Raciocínio Lógico da
 * extração de 13/12/2026 (Qconcursos, Chrome do dono; provas oficiais
 * VUNESP 2024–2025), 4 por assunto do Top 7 menos as repetidas.
 * Espelho de `caderno-muse-3.ts`: mesmo tipo base
 * (`QuestaoCadernoMuse`), sem cargo, assunto com o nome exato do Top 7.
 *
 * Extraídas: 20 (4 por assunto). Repetidas — já estavam no Caderno
 * Muse 1 e NÃO entram de novo (regra do dono): Q3777330 (Sequências),
 * Q3777331 (Negação e equivalência) e Q3777332 (Diagramas), todas do
 * TJ-SP Contador Judiciário 2025. Entram 17: Dedução 4, Sequências 3,
 * Negação 3, Diagramas 3, Orientação Espacial e Temporal 4.
 *
 * Gabaritos oficiais confirmados no Qconcursos, sem divergência com a
 * resolução lógica da extração. Enunciado e alternativas copiados do
 * texto exibido pelo Qconcursos, sem reescrever. `porQue` é null em
 * todas (sem motivo verificado por alternativa); `insight` reafirma a
 * regra da alternativa correta; `artigo` é null (matéria sem artigo).
 * Lista da extração: `workspace/goals/pc-ba-and-tj-sp-exam-study/files/extracao-raciocinio-logico-2026-12-13.md`.
 *
 * Fonte de semente: o Treinar lê da nuvem depois da importação
 * (`questoes_extraidas`, origem "Caderno Muse 4"); este arquivo recria
 * as linhas se a nuvem se perder.
 */

import type { QuestaoCadernoMuse } from "./caderno-muse";

/** Total de questões do Caderno Muse 4 (todas treináveis). */
export const TOTAL_CADERNO_MUSE_4 = 17;

export const QUESTOES_CADERNO_MUSE_4: QuestaoCadernoMuse[] = [
  /* ---------------------------------- Dedução e estruturas lógicas ---------------------------------- */
  {
    id: "Q3769048",
    prova: "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Dedução e estruturas lógicas",
    artigo: null,
    enunciado: "O professor de Educação Física viu que 5 de seus alunos disputaram uma corrida de 100 metros rasos, mas não sabia quem havia vencido. Para descobrir, perguntou a cada um dos 5 alunos quem havia vencido. As respostas foram as seguintes:\nLarson: Eu não venci a corrida.\nLeandro: Liam foi o terceiro colocado.\nLiam: Lorenzo chegou na frente de Larson.\nLorenzo: Luciano foi o penúltimo colocado.\nLuciano: Lorenzo não venceu a corrida.\nSabendo que os dois últimos colocados mentiram em suas respostas e que os três primeiros falaram a verdade, o terceiro colocado foi",
    alternativas: [
      { texto: "Leandro.", correta: false, porQue: null },
      { texto: "Lorenzo.", correta: false, porQue: null },
      { texto: "Liam.", correta: false, porQue: null },
      { texto: "Luciano.", correta: false, porQue: null },
      { texto: "Larson.", correta: true, porQue: null },
    ],
    insight: "Os dois últimos colocados mentiram e os três primeiros falaram a verdade: o terceiro colocado foi Larson.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3769048; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3774642",
    prova: "VUNESP — 2025 — MPE-SP — Analista Técnico Científico — Especialidade: Contador",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Dedução e estruturas lógicas",
    artigo: null,
    enunciado: "Observe as afirmações compostas e o respectivo valor lógico:\nI. Se Bruno é bibliotecário, então Aline é arquiteta. Verdade.\nII. Se Eliane é economista, então Carla é cozinheira. Falsidade.\nIII. Débora é dentista e Bruno é bibliotecário. Falsidade.\nIV. Carla é cozinheira ou Débora é dentista. Verdade.\nA partir dessas informações, é necessariamente verdadeira a afirmação",
    alternativas: [
      { texto: "Bruno não é bibliotecário ou Aline não é arquiteta.", correta: true, porQue: null },
      { texto: "Eliane é economista e Aline é arquiteta.", correta: false, porQue: null },
      { texto: "Se Carla não é cozinheira, então Débora não é dentista.", correta: false, porQue: null },
      { texto: "Ou Carla é cozinheira ou Bruno é bibliotecário.", correta: false, porQue: null },
      { texto: "Eliane é economista e Débora não é dentista.", correta: false, porQue: null },
    ],
    insight: "Da falsidade de II, Eliane é economista e Carla não é cozinheira; de IV, Débora é dentista; de III, Bruno não é bibliotecário — logo, Bruno não é bibliotecário ou Aline não é arquiteta.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3774642; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3769050",
    prova: "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Dedução e estruturas lógicas",
    artigo: null,
    enunciado: "Considere as proposições p e q a seguir:\np: É dia de verão.\nq: As pessoas estão felizes e os carrinhos de picolé estão vazios.\nSe o valor lógico de p → ∼q é falso, então tem valor lógico verdadeiro o que se afirma em:",
    alternativas: [
      { texto: "ou não é dia de verão, ou as pessoas estão felizes e os carrinhos de picolé não estão vazios.", correta: false, porQue: null },
      { texto: "ou é dia de verão, ou as pessoas estão felizes e os carrinhos de picolé estão vazios.", correta: false, porQue: null },
      { texto: "não é dia de verão e as pessoas não estão felizes e os carrinhos de picolé não estão vazios.", correta: false, porQue: null },
      { texto: "é dia de verão e as pessoas não estão felizes e os carrinhos de picolé não estão vazios.", correta: false, porQue: null },
      { texto: "é dia de verão e as pessoas estão felizes e os carrinhos de picolé estão vazios.", correta: true, porQue: null },
    ],
    insight: "p → ∼q falso exige p verdadeira e ∼q falsa, ou seja, q verdadeira: é dia de verão e as pessoas estão felizes e os carrinhos de picolé estão vazios.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3769050; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3782822",
    prova: "VUNESP — 2025 — CREF — 4ª Região (SP) — Agente de Fiscalização",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Dedução e estruturas lógicas",
    artigo: null,
    enunciado: "Sejam verdadeiras as seguintes afirmações:\n• J é filho de T.\n• S é irmã de T.\n• V é pai de U.\n• H é filho de S e V.\nA conclusão necessariamente verdadeira obtida a partir dessas afirmações é a de que",
    alternativas: [
      { texto: "J é irmão de H.", correta: false, porQue: null },
      { texto: "S é sobrinha de V.", correta: false, porQue: null },
      { texto: "U não é avô de J.", correta: false, porQue: null },
      { texto: "V é pai de S.", correta: false, porQue: null },
      { texto: "H é primo de J.", correta: true, porQue: null },
    ],
    insight: "S é irmã de T e H é filho de S; J é filho de T: H e J são primos.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3782822; gabarito oficial VUNESP 2025 confirmado",
  },
  /* ---------------------------------- Sequências numéricas e figurais ---------------------------------- */
  {
    id: "Q3769045",
    prova: "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Sequências numéricas e figurais",
    artigo: null,
    enunciado: "Considere a sequência A = (1, 4, 7, 10, 13, 16, 19, …), formada a partir de um padrão lógico. A partir da sequência A, formou-se a sequência B, que consiste em escrever os termos de A na ordem em que aparecem, porém, considerando cada algarismo dos termos de A como um termo de B. Assim, B = (1, 4, 7, 1, 0, 1, 3, 1, 6, 1, 9, 2, 2, 2, 5, …). O 245º termo da sequência B é",
    alternativas: [
      { texto: "8.", correta: true, porQue: null },
      { texto: "4.", correta: false, porQue: null },
      { texto: "0.", correta: false, porQue: null },
      { texto: "5.", correta: false, porQue: null },
      { texto: "7.", correta: false, porQue: null },
    ],
    insight: "Contando os algarismos dos termos de A (progressão de razão 3), o 245º termo de B é 8.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3769045; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3769049",
    prova: "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Sequências numéricas e figurais",
    artigo: null,
    enunciado: "Considere a sequência 200, 207, 209, 198, 205, 207, 196, 203, 205, 194, … Essa sequência tem alguns números negativos. Se todos os números dessa sequência forem somados, termo a termo, a partir do primeiro termo, com o número 200, então, na nova sequência, a posição ocupada pelo número zero é a",
    alternativas: [
      { texto: "312.", correta: false, porQue: null },
      { texto: "292.", correta: false, porQue: null },
      { texto: "295.", correta: false, porQue: null },
      { texto: "301.", correta: true, porQue: null },
      { texto: "323.", correta: false, porQue: null },
    ],
    insight: "Ache o bloco e o primeiro de cada bloco: na nova sequência, o zero ocupa a posição 301.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3769049; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3774647",
    prova: "VUNESP — 2025 — MPE-SP — Analista Técnico Científico — Especialidade: Contador",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Sequências numéricas e figurais",
    artigo: null,
    enunciado: "A sequência de números a seguir foi criada com um padrão lógico.\n7, 8, 9, 10, 11, 22, 23, 24, 25, 26, 52, 53, 54, 55, 56, 112, 113, 114, 115, 116, ...\nSeja A o 28º elemento e B o 37º elemento. O resultado de B – A é igual a",
    alternativas: [
      { texto: "1440.", correta: false, porQue: null },
      { texto: "1441.", correta: false, porQue: null },
      { texto: "1439.", correta: true, porQue: null },
      { texto: "1442.", correta: false, porQue: null },
      { texto: "1443.", correta: false, porQue: null },
    ],
    insight: "Blocos de 5: cada bloco dobra e soma — B − A = 1439.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3774647; gabarito oficial VUNESP 2025 confirmado",
  },
  /* ---------------------------------- Negação e equivalência ---------------------------------- */
  {
    id: "Q3769044",
    prova: "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Negação e equivalência",
    artigo: null,
    enunciado: "Considere a proposição “Se estou correndo ou jogando futebol, então amanhã estarei de férias”. Uma negação lógica para essa proposição está contida na alternativa:",
    alternativas: [
      { texto: "Se amanhã não estarei de férias, então não estou correndo e não estou jogando futebol.", correta: false, porQue: null },
      { texto: "Ou estou correndo ou jogando futebol ou amanhã estarei de férias.", correta: false, porQue: null },
      { texto: "Estou correndo ou jogando futebol, e amanhã não estarei de férias.", correta: true, porQue: null },
      { texto: "Ou não estou correndo ou não estou jogando futebol ou amanhã não estarei de férias.", correta: false, porQue: null },
      { texto: "Se não estou correndo ou não estou jogando futebol, então amanhã não estarei de férias.", correta: false, porQue: null },
    ],
    insight: "Negação de 'se P, então Q' é 'P e não Q': estou correndo ou jogando futebol, e amanhã não estarei de férias.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3769044; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3775256",
    prova: "VUNESP — 2025 — MPE-SP — Analista Técnico Científico — Especialidade: Economista",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Negação e equivalência",
    artigo: null,
    enunciado: "Considere a seguinte proposição composta condicional: Se eu recuso uma proposta de trabalho, então eu perco uma grande oportunidade. Ela tem como proposição equivalente:",
    alternativas: [
      { texto: "Eu não recuso uma proposta de trabalho ou eu perco uma grande oportunidade.", correta: true, porQue: null },
      { texto: "Eu não recuso uma proposta de trabalho e não perco uma grande oportunidade.", correta: false, porQue: null },
      { texto: "Eu recuso uma proposta de trabalho e não perco uma grande oportunidade.", correta: false, porQue: null },
      { texto: "Eu recuso uma proposta de trabalho e perco uma grande oportunidade.", correta: false, porQue: null },
      { texto: "Se eu perco uma grande oportunidade, então eu recuso uma proposta de trabalho.", correta: false, porQue: null },
    ],
    insight: "'Se P, então Q' equivale a 'não P ou Q': eu não recuso uma proposta de trabalho ou eu perco uma grande oportunidade.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3775256; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3779097",
    prova: "VUNESP — 2025 — MPE-SP — Analista Técnico Científico — Especialidade: Médico Veterinário",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Negação e equivalência",
    artigo: null,
    enunciado: "Tem-se a seguinte afirmação. Leandro é inteligente e Mariana é capaz, ou pelo menos um deles não está interessado. Uma proposição que corresponde à negação lógica da afirmação dada é:",
    alternativas: [
      { texto: "Leandro não é inteligente ou Mariana não é capaz, ou os dois estão interessados.", correta: false, porQue: null },
      { texto: "Leandro não é inteligente e Mariana não é capaz, e os dois estão interessados.", correta: false, porQue: null },
      { texto: "Leandro não é inteligente ou Mariana não é capaz, e os dois estão interessados.", correta: true, porQue: null },
      { texto: "Leandro não é inteligente e Mariana não é capaz, e pelo menos um deles está interessado.", correta: false, porQue: null },
      { texto: "Leandro não é inteligente ou Mariana não é capaz, e pelo menos um deles está interessado.", correta: false, porQue: null },
    ],
    insight: "Negando 'A ou B' vira 'não A e não B': Leandro não é inteligente ou Mariana não é capaz, e os dois estão interessados.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3779097; gabarito oficial VUNESP 2025 confirmado",
  },
  /* ---------------------------------- Diagramas lógicos e conjuntos ---------------------------------- */
  {
    id: "Q3769031",
    prova: "VUNESP — 2025 — TJ-SP — Escrevente Técnico Judiciário",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Diagramas lógicos e conjuntos",
    artigo: null,
    enunciado: "Um encontro reúne 84 musicistas que são especialistas em piano ou violão, sendo que alguns são apenas violonistas, alguns são apenas pianistas e os demais que são pianistas e violonistas. Considerando apenas os musicistas com especialidade em um único instrumento, a razão entre o número dos que são pianistas e o número dos que são violonistas é igual a 4/7. Considerando as especialidades desses musicistas, a razão entre o número dos que são pianistas e o número dos que são violonistas é igual 7/10. O algarismo das unidades do número de musicistas nesse encontro que são violonistas, mas não são pianistas é",
    alternativas: [
      { texto: "3.", correta: false, porQue: null },
      { texto: "2.", correta: true, porQue: null },
      { texto: "6.", correta: false, porQue: null },
      { texto: "4.", correta: false, porQue: null },
      { texto: "5.", correta: false, porQue: null },
    ],
    insight: "Em 'razão a/b', o denominador é a soma a+b: o algarismo das unidades dos apenas violonistas é 2.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3769031; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3774644",
    prova: "VUNESP — 2025 — MPE-SP — Analista Técnico Científico — Especialidade: Contador",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Diagramas lógicos e conjuntos",
    artigo: null,
    enunciado: "Em um grupo com 39 pessoas, encontram-se atletas, estudantes e pessoas com formação superior. Desse total, 23 são atletas, sendo que 7 deles são apenas atletas, e 14 atletas são estudantes e possuem formação superior ou são estudantes sem formação superior. Também desse total, 26 são estudantes, sendo que o número de estudantes com formação superior, e que não são atletas, é o dobro do número de estudantes sem formação superior e que não são atletas. Nesse grupo, o número total de pessoas que são apenas atletas, apenas estudantes ou que apenas tenham formação superior é",
    alternativas: [
      { texto: "9.", correta: false, porQue: null },
      { texto: "17.", correta: false, porQue: null },
      { texto: "15.", correta: true, porQue: null },
      { texto: "12.", correta: false, porQue: null },
      { texto: "10.", correta: false, porQue: null },
    ],
    insight: "Preenchendo o diagrama dos três conjuntos, apenas atletas + apenas estudantes + apenas formação superior = 15.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3774644; gabarito oficial VUNESP 2025 confirmado",
  },
  {
    id: "Q3774641",
    prova: "VUNESP — 2025 — MPE-SP — Analista Técnico Científico — Especialidade: Contador",
    ano: 2025,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Diagramas lógicos e conjuntos",
    artigo: null,
    enunciado: "A equipe de trabalho de uma obra é formada por azulejistas, pedreiros, encanadores e eletricistas. Sabe-se que:\n• todo azulejista é pedreiro,\n• alguns encanadores são também eletricistas,\n• nenhum pedreiro é encanador,\n• há eletricista que é também azulejista.\nA partir dessas informações, é necessariamente correto afirmar que",
    alternativas: [
      { texto: "os eletricistas que são encanadores também são pedreiros.", correta: false, porQue: null },
      { texto: "pelo menos um encanador, que é eletricista, também é azulejista.", correta: false, porQue: null },
      { texto: "qualquer azulejista é encanador.", correta: false, porQue: null },
      { texto: "pelo menos um eletricista é pedreiro.", correta: true, porQue: null },
      { texto: "não há pedreiro que seja azulejista.", correta: false, porQue: null },
    ],
    insight: "Há eletricista que é azulejista e todo azulejista é pedreiro: pelo menos um eletricista é pedreiro.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3774641; gabarito oficial VUNESP 2025 confirmado",
  },
  /* ---------------------------------- Orientação Espacial e Temporal ---------------------------------- */
  {
    id: "Q3515188",
    prova: "VUNESP — 2024 — Prefeitura de Mogi das Cruzes — SP — Analista de Sistemas",
    ano: 2024,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Orientação Espacial e Temporal",
    artigo: null,
    enunciado: "Solange assinou um contrato de prestação de serviço de limpeza com data de início em 12 de março de um determinado ano, uma quarta-feira, e data de término em 22 de maio desse mesmo ano. O valor do contrato é calculado em R$ 300,00 por dia útil de trabalho (excluem-se da contagem dos dias úteis os sábados, os domingos e os feriados). Sabendo que, nesse período, apenas os dias 21 de abril e 1º de maio foram feriados, o valor do contrato assinado por Solange foi de",
    alternativas: [
      { texto: "R$ 14.100,00.", correta: false, porQue: null },
      { texto: "R$ 14.400,00.", correta: false, porQue: null },
      { texto: "R$ 14.700,00", correta: false, porQue: null },
      { texto: "R$ 15.000,00.", correta: true, porQue: null },
      { texto: "R$ 15.300,00.", correta: false, porQue: null },
    ],
    insight: "Contando os dias úteis de 12 de março a 22 de maio, sem fins de semana e sem os feriados de 21 de abril e 1º de maio: 50 dias × R$ 300,00 = R$ 15.000,00.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3515188; gabarito oficial VUNESP 2024 confirmado",
  },
  {
    id: "Q3548357",
    prova: "VUNESP — 2024 — Prefeitura de Mogi das Cruzes — SP — Encanador",
    ano: 2024,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Orientação Espacial e Temporal",
    artigo: null,
    enunciado: "Para chegar à praia, Anderson embarcou no metrô às 6 horas e 40 minutos. Depois de 30 minutos de viagem, aguardou por 10 minutos, pegou um ônibus até a rodoviária local e depois de 1 hora e 10 minutos de viagem desceu do ônibus, esperou um taxi por 15 minutos e em um trajeto de 20 minutos finalmente chegou à praia às",
    alternativas: [
      { texto: "8 horas e 05 minutos.", correta: false, porQue: null },
      { texto: "8 horas e 25 minutos.", correta: false, porQue: null },
      { texto: "8 horas e 45 minutos.", correta: false, porQue: null },
      { texto: "9 horas e 05 minutos.", correta: true, porQue: null },
      { texto: "9 horas e 25 minutos.", correta: false, porQue: null },
    ],
    insight: "6h40 + 30min + 10min + 1h10 + 15min + 20min = 9 horas e 05 minutos.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3548357; gabarito oficial VUNESP 2024 confirmado",
  },
  {
    id: "Q3543277",
    prova: "VUNESP — 2024 — TJ-SP — Assistente Social Judiciário",
    ano: 2024,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Orientação Espacial e Temporal",
    artigo: null,
    enunciado: "Em determinado ano em que Rita fez aniversário em um sábado, no dia 14 de março, ela prestou um concurso e foi aprovada, assumindo o cargo no dia 18 de novembro desse mesmo ano. O dia em que ela assumiu o cargo foi uma",
    alternativas: [
      { texto: "terça-feira.", correta: false, porQue: null },
      { texto: "sexta-feira.", correta: false, porQue: null },
      { texto: "quinta-feira.", correta: false, porQue: null },
      { texto: "quarta-feira.", correta: true, porQue: null },
      { texto: "segunda-feira.", correta: false, porQue: null },
    ],
    insight: "De 14 de março (sábado) a 18 de novembro são 249 dias; 249 mod 7 = 4, sábado + 4 = quarta-feira.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3543277; gabarito oficial VUNESP 2024 confirmado",
  },
  {
    id: "Q3543346",
    prova: "VUNESP — 2024 — TJ-SP — Psicólogo Judiciário",
    ano: 2024,
    numero: null,
    materia: "Raciocínio Lógico",
    assunto: "Orientação Espacial e Temporal",
    artigo: null,
    enunciado: "Partindo de um ponto A, uma pessoa caminhou 10 m em linha reta, parou, e girou todo o seu corpo 60º à esquerda. Após isso, por mais 3 vezes, ela repetiu o mesmo movimento, ou seja, caminhou 10 m em linha reta, parou, e girou todo o seu corpo 60º à esquerda.\nAssinale a alternativa que apresenta uma informação verdadeira:",
    alternativas: [
      { texto: "Se essa pessoa repetir o mesmo movimento por mais 2 vezes, ela retorna ao ponto A.", correta: true, porQue: null },
      { texto: "Não há como essa pessoa retornar ao ponto A repetindo-se ainda, quantas vezes forem necessárias, o mesmo movimento.", correta: false, porQue: null },
      { texto: "Com os movimentos apresentados no enunciado da questão, essa pessoa já esteve no ponto A por mais de uma vez.", correta: false, porQue: null },
      { texto: "Se essa pessoa repetir o mesmo movimento por mais 3 vezes, ela retorna ao ponto A.", correta: false, porQue: null },
      { texto: "Com os movimentos apresentados no enunciado da questão, essa pessoa já retornou ao ponto A.", correta: false, porQue: null },
    ],
    insight: "Giros de 60º fecham um hexágono de 6 lados: com mais 2 movimentos (6 no total), ela retorna ao ponto A.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte: "Qconcursos — questão Q3543346; gabarito oficial VUNESP 2024 confirmado",
  },
];

/** Só as questões com enunciado + 5 alternativas + gabarito verificados. */
export function questoesTreinaveis4(): QuestaoCadernoMuse[] {
  return QUESTOES_CADERNO_MUSE_4.filter((q) => q.status === "treinavel");
}

/** Questões do catálogo que ainda não podem treinar, com o motivo. */
export function questoesPendentes4(): QuestaoCadernoMuse[] {
  return QUESTOES_CADERNO_MUSE_4.filter((q) => q.status === "pendente");
}

/** Treináveis de uma matéria (nome exato, como em `materia`). */
export function questoesPorMateria4(materia: string): QuestaoCadernoMuse[] {
  return questoesTreinaveis4().filter((q) => q.materia === materia);
}

/** Matérias com ao menos uma questão treinável, na ordem em que aparecem. */
export function materiasComTreino4(): string[] {
  const vistas = new Set<string>();
  for (const q of questoesTreinaveis4()) {
    if (!vistas.has(q.materia)) vistas.add(q.materia);
  }
  return [...vistas];
}
