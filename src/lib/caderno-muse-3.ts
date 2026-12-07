/**
 * Treino Caderno Muse 3 — as 47 questões dos lotes 01–03 da extração dos
 * filtros VUNESP 2025 (provas jurídicas, nível superior), com o "inside"
 * para descobrir a certa. Espelho de `caderno-muse.ts`: mesmo tipo base
 * (`QuestaoCadernoMuse`), sem cargo — todas são VUNESP e valem para
 * Escrevente e Oficial, como o Muse 1 — e sem `nivelTop7` (a
 * classificação Top 7 e a relevância ficam para o passo seguinte, que o
 * dono mandou fazer depois de guardar as questões).
 *
 * Fonte: `workspace/goals/pc-ba-and-tj-sp-exam-study/files/extracao-caderno-muse-lote01-mpe-sp-analista-juridico-2025-09-14.md`,
 * `...-lote02-tj-sp-juiz-substituto-2025-11-29.md` e
 * `...-lote03-paulinia-procurador-2025-12-13.md` (extração de
 * 07/12/2026 no Chrome do dono; enunciado e alternativas copiados do
 * texto exibido pelo Qconcursos, gabaritos do "Gabarito Comentado" de
 * cada questão, sem responder nenhuma questão online). Nada aqui foi
 * inventado: o gabarito é casado pelo TEXTO da alternativa; `porQue` é
 * null em todas (os lotes não trazem motivo verificado por alternativa);
 * `insight` reafirma a regra da alternativa correta (e do fundamento
 * citado, quando houver); `artigo` só existe quando o enunciado ou o
 * fundamento citado no lote diz o artigo — nos demais casos, null.
 *
 * Composição: 21 de Direito Processual Penal + 25 de Direito Processual
 * Civil + 1 de Legislação Interna (Q3759879, Provimento CSM 2.762/2024,
 * art. 4º). Lote 01: MPE-SP Analista Jurídico (14/09/25), 11 CPP + 8
 * CPC. Lote 02: TJ-SP Juiz Substituto (29/11/25), 10 CPP + 10 CPC + 1
 * LegInt. Lote 03: Paulínia Procurador do Município (13/12/25), 7 CPC.
 *
 * Status: "treinavel" = enunciado + alternativas + gabarito verificados
 * (45). "pendente" = não entra no treino (2): Q3759798 e Q3759805
 * (Processo Civil, lote 02 — gabarito não visível no Qconcursos; nenhuma
 * alternativa marcada como correta, no modelo da Q1841100 do Muse 2).
 *
 * 4 alternativas: as 21 questões do lote 02 (Juiz Substituto) têm só
 * A–D — a prova não tem alternativa E. Mantidas como estão, sem inventar
 * 5ª alternativa; a tela de treino aceita 4 ou 5 (como as de Atualidades
 * do Muse 2) e o embaralhamento usa as letras presentes.
 *
 * FORA deste caderno (decisão pendente do dono): as 3 questões de
 * "Legislação dos TRFs, STJ, STF e CNJ" do lote 04 (TJ-SP Analista de
 * Sistemas, 11/05/25) — Q3350294, Q3350295 e Q3350296, sobre o CNJ —
 * são legislação de tribunais federais, não legislação interna do TJ-SP.
 *
 * Fonte de semente: o Treinar lê da nuvem depois da importação
 * (`questoes_extraidas`, origem "Caderno Muse 3"); este arquivo recria
 * as linhas se a nuvem se perder. Só as treináveis sobem; as pendentes
 * ficam aqui até serem resolvidas.
 */

import type { QuestaoCadernoMuse } from "./caderno-muse";

/** Total de questões do Caderno Muse 3 (treináveis + pendentes). */
export const TOTAL_CADERNO_MUSE_3 = 47;

export const QUESTOES_CADERNO_MUSE_3: QuestaoCadernoMuse[] = [
  /* ---------------------------------- Direito Processual Penal (21) ---------------------------------- */
  {
    id: "Q3616272",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Aplicação da Lei Penal Processual Penal",
    artigo: null,
    enunciado:
      "Considerando a situação hipotética de que no curso de ação penal de rito comum ordinário, após recebida a denúncia, mas antes do início da instrução, sobrevenha alteração de legislação processual penal. Nesse caso, é correto afirmar que a alteração",
    alternativas: [
      {
        texto: "aplicar-se-á ao processo em curso, anulando-se os atos anteriormente praticados.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "não se aplicará ao processo em curso, tendo em vista que a legislação processual penal a ser aplicada é a vigente na data do oferecimento da denúncia ou queixa.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "não se aplicará ao processo em curso, tendo em vista que a legislação processual penal a ser aplicada é a vigente na data do fato criminoso.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "não se aplicará ao processo em curso, tendo em vista que a legislação processual penal a ser aplicada é a vigente na data do recebimento da denúncia ou queixa.",
        correta: false,
        porQue: null,
      },
      {
        texto: "aplicar-se-á ao processo em curso.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Sobrevenha alteração da legislação processual penal depois de recebida a denúncia e antes da instrução: a alteração aplica-se ao processo em curso.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616272; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616273",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Ação Penal",
    artigo: null,
    enunciado:
      "Assinale a alternativa que apresenta o requisito indispensável para início do inquérito policial no caso de crime cuja ação penal é pública condicionada.",
    alternativas: [
      {
        texto: "Individualização do indiciado.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Requisição do Ministério Público.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Exame de corpo de delito.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Representação da vítima.",
        correta: true,
        porQue: null,
      },
      {
        texto: "Indicação de rol de testemunhas.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Na ação penal pública condicionada, o requisito indispensável para o início do inquérito policial é a representação da vítima.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616273; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616274",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Inquérito Policial; Ação Penal",
    artigo: null,
    enunciado:
      "De acordo com o CPP, ao término do inquérito policial por crime de ação penal pública, caso a vítima não concorde com seu arquivamento, poderá,",
    alternativas: [
      {
        texto:
          "diante da inércia, mas dentro do prazo prescricional, propor ação penal privada subsidiária da pública.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "no prazo de 30 (trinta) dias do recebimento da comunicação, submeter a matéria à revisão da instância competente do órgão ministerial.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "no prazo de 120 (cento e vinte) dias, propor ação autônoma de impugnação, a fim de pleitear o direito líquido e certo de ver o ofensor criminalmente processado.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "diante da inércia, mas dentro do prazo prescricional e decadencial, propor queixa-crime.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "apenas, valer-se da esfera cível, tendo em vista que tal desfecho não admite qualquer irresignação.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Ao término do inquérito por crime de ação penal pública, se a vítima não concordar com o arquivamento, ela pode, em 30 dias do recebimento da comunicação, submeter a matéria à revisão da instância competente do órgão ministerial.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616274; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616275",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Competência no Processo Penal",
    artigo: null,
    enunciado:
      "No que concerne à competência para processo e julgamento dos crimes de ação penal privada, assinale a alternativa correta de acordo com o CPP.",
    alternativas: [
      {
        texto:
          "Será competente o juiz que primeiro tomar conhecimento do fato, sob livre eleição do ofendido.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Determina-se, exclusivamente, pelo domicílio do ofendido.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Determina-se, exclusivamente, pelo local da infração.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Determina-se, exclusivamente, pelo domicílio do réu.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O querelante poderá preferir o foro de domicílio ou da residência do réu, ainda quando conhecido o lugar da infração.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Na ação penal privada, o querelante pode preferir o foro do domicílio ou da residência do réu, ainda quando conhecido o lugar da infração.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616275; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616276",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto:
      "Do juiz, do ministério público, do acusado e defensor, dos assistentes e auxiliares da justiça",
    artigo: null,
    enunciado:
      "Assinale a alternativa correta no que concerne à suspeição e impedimento das autoridades policiais que presidem inquéritos, nos termos determinados pelo CPP.",
    alternativas: [
      {
        texto:
          "Não se poderá opor suspeição às autoridades policiais nos atos do inquérito, mas deverão elas declarar-se suspeitas quando ocorrer motivo legal.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "O impedimento não poderá ser reconhecido de ofício pela própria autoridade, sendo necessária prévia alegação escrita de parte interessada.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A alegação de suspeição da autoridade policial, no sistema acusatório e nas ações penais de iniciativa pública, é matéria decidida pelo órgão de acusação, ou seja, pelo Ministério Público.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Não aceitando a suspeição, a autoridade mandará autuar em apartado a petição, dará sua resposta dentro em 3 (três) dias e, em seguida, determinará sejam os autos da exceção remetidos ao juiz a quem competir o julgamento.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A oposição de impedimento suspende o trâmite do inquérito policial, salvo para diligências cautelares ou urgentes, a critério da autoridade.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Não se pode opor suspeição às autoridades policiais nos atos do inquérito, mas elas devem declarar-se suspeitas quando ocorrer motivo legal.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616276; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616277",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Das Provas",
    artigo: null,
    enunciado:
      "“O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar sua decisão exclusivamente nos elementos informativos colhidos na investigação…” Referida afirmação, segundo o CPP,",
    alternativas: [
      {
        texto:
          "está parcialmente correta, tendo em vista a adoção do sistema tarifário de sopesamento das provas.",
        correta: false,
        porQue: null,
      },
      {
        texto: "está correta e completa, não se admitindo qualquer ressalva.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "está parcialmente correta, tendo em vista que se ressalvam as provas cautelares, não repetíveis e antecipadas.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "está parcialmente correta, tendo em vista que o juiz pode fundamentar a condenação exclusivamente na palavra da vítima.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "está incorreta, posto que os elementos colhidos na investigação devem ser desconsiderados quando da prolação da sentença.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "A afirmação sobre a livre apreciação da prova está parcialmente correta, porque se ressalvam as provas cautelares, não repetíveis e antecipadas.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616277; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616278",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Da Prisão e da Liberdade Provisória",
    artigo: null,
    enunciado: "São medidas cautelares diversas da prisão legal e expressamente previstas no CPP:",
    alternativas: [
      {
        texto: "perdimento; recolhimento domiciliar no período noturno.",
        correta: false,
        porQue: null,
      },
      {
        texto: "prestação de serviços à comunidade; comparecimento periódico em juízo.",
        correta: false,
        porQue: null,
      },
      {
        texto: "internação provisória para inimputáveis; fiança.",
        correta: true,
        porQue: null,
      },
      {
        texto: "suspensão de direitos políticos; monitoração eletrônica.",
        correta: false,
        porQue: null,
      },
      {
        texto: "castração química; proibição de ausentar-se do país.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "São medidas cautelares diversas da prisão, expressamente previstas no CPP: a internação provisória para inimputáveis e a fiança.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616278; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616279",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Recursos Criminais",
    artigo: "CPP, art. 382",
    enunciado:
      "Nos exatos termos do art. 382 do CPP, ensejam a oposição de embargos de declaração em face de sentença apenas:",
    alternativas: [
      {
        texto: "obscuridade, contradição, omissão ou erro material.",
        correta: false,
        porQue: null,
      },
      {
        texto: "obscuridade, contradição ou omissão.",
        correta: false,
        porQue: null,
      },
      {
        texto: "contradição ou obscuridade.",
        correta: false,
        porQue: null,
      },
      {
        texto: "obscuridade, ambiguidade, contradição ou omissão.",
        correta: true,
        porQue: null,
      },
      {
        texto: "omissão ou contradição.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Pelo art. 382 do CPP, os embargos de declaração contra sentença cabem apenas por obscuridade, ambiguidade, contradição ou omissão.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616279; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616280",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Sentença e Coisa Julgada",
    artigo: null,
    enunciado:
      "Faz coisa em julgada no juízo cível ou impede a propositura da ação civil, a sentença penal que",
    alternativas: [
      {
        texto: "absolver o acusado, decidindo que o fato imputado não constitui crime.",
        correta: false,
        porQue: null,
      },
      {
        texto: "reconhecer ter sido o ato praticado em estado de necessidade.",
        correta: true,
        porQue: null,
      },
      {
        texto: "julgar extinta a punibilidade.",
        correta: false,
        porQue: null,
      },
      {
        texto: "absolver o acusado, em qualquer hipótese.",
        correta: false,
        porQue: null,
      },
      {
        texto: "determinar o arquivamento do inquérito policial.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Faz coisa julgada no juízo cível e impede a ação civil a sentença penal que reconhece ter sido o ato praticado em estado de necessidade.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616280; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616281",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Recursos Criminais",
    artigo: null,
    enunciado:
      "Assinale a alternativa que traz duas características do recurso de apelação contra sentença condenatória do Tribunal do Júri que, cumuladas, podem levar à atribuição de efeito suspensivo ao referido recurso.",
    alternativas: [
      {
        texto: "Crime cometido sem violência ou grave ameaça e primariedade do apelante.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Votação não unânime quanto a quesito essencial e excesso de prazo para formação da culpa.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Pleitear reforma de sentença superior a 20 anos e levantar questão substancial, que pode resultar em anulação da sentença.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Interposição por acusado primário e levantar questão substancial, que pode resultar em redução da pena para patamar inferior a 15 (quinze) anos de reclusão.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Não ter propósito meramente protelatório e levantar questão substancial, que pode resultar em absolvição.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Na apelação contra sentença condenatória do Júri, o efeito suspensivo exige, juntas, não ter propósito meramente protelatório e levantar questão substancial que pode resultar em absolvição.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616281; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616282",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Procedimento comum sumaríssimo – Lei 9.099/1995 – JECRIM; Procedimento Penal",
    artigo: null,
    enunciado:
      "O instituto que, por não possuir expressa vedação de aplicação em favor do agressor nos crimes praticados no âmbito de violência doméstica ou familiar ou praticados contra a mulher por razões da condição de sexo feminino, pode, em tese, ser aplicado é:",
    alternativas: [
      {
        texto: "acordo de não persecução penal.",
        correta: false,
        porQue: null,
      },
      {
        texto: "composição civil dos danos com respectiva extinção da punibilidade.",
        correta: false,
        porQue: null,
      },
      {
        texto: "suspensão condicional do processo.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "aplicação imediata de pena não privativa de liberdade, conhecida como “transação penal”.",
        correta: false,
        porQue: null,
      },
      {
        texto: "suspensão condicional da pena.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Na violência doméstica ou familiar contra a mulher, o instituto sem vedação expressa em favor do agressor, que pode em tese ser aplicado, é a suspensão condicional da pena.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616282; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759826",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto:
      "Do juiz, do ministério público, do acusado e defensor, dos assistentes e auxiliares da justiça; Ofendido e assistente de acusação",
    artigo: null,
    enunciado:
      "A intervenção do assistente do Ministério Público em desfavor do paciente é admitida em sede de habeas corpus?",
    alternativas: [
      {
        texto:
          "Sim, pois o assistente do Ministério Público possui legitimidade concorrente com o Ministério Público, podendo atuar como fiscal da lei.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Enquanto no processo penal, o assistente de acusação atua como auxiliar do Ministério Público, no habeas corpus ele pode substituí-lo quando este permanecer inerte.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Não, o assistente do Ministério Público tem função específica, delimitada pelo art. 271 do Código de Processo Penal, não podendo figurar como parte legítima nem interveniente no habeas corpus.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "Sim, o assistente do Ministério Público pode sustentar oralmente contra a concessão da ordem.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "O assistente do Ministério Público não pode intervir em habeas corpus: sua função é delimitada pelo art. 271 do CPP e ele não figura como parte legítima nem interveniente no HC.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759826; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759827",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Das Provas; Princípios fundamentais do direito processual penal",
    artigo: null,
    enunciado:
      "Com base nas regras e princípios que regem a prova no processo penal, e na jurisprudência predominante das cortes superiores, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "a comprovação da reincidência independe da existência de certidão de sentença condenatória com trânsito em julgado, expedida pelo juízo da execução penal.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "se for necessária a realização de perícia por carta precatória, quem nomeia o perito é o juízo deprecado.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "se não for possível a realização do exame de corpo de delito, por haverem desaparecido os vestígios, a prova testemunhal não poderá suprir-lhe a falta.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "é admissível a prova emprestada entre processos com partes distintas, desde que garantido o contraditório.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "É admissível a prova emprestada entre processos com partes distintas, desde que garantido o contraditório.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759827; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759828",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Ação Penal",
    artigo: null,
    enunciado: "Assinale a alternativa correta sobre a ação penal pública condicionada.",
    alternativas: [
      {
        texto:
          "Se o ofendido morrer ou for declarado ausente, o direito de representação se extingue automaticamente, não se transmitindo a terceiros.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A nomeação de curador especial não cria a obrigação de fazer a representação, e sim a de analisar a conveniência de oferecê-la.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "Feita a representação apenas em relação a um, não poderá ser oferecida denúncia em relação aos demais.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Mesmo antes de oferecida a denúncia, a representação será irretratável.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "A nomeação de curador especial não cria a obrigação de fazer a representação, e sim a de analisar a conveniência de oferecê-la.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759828; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759829",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Das Provas",
    artigo: null,
    enunciado: "Acerca do interrogatório, é correto afirmar:",
    alternativas: [
      {
        texto: "à confissão, deve-se atribuir absoluto valor probatório.",
        correta: false,
        porQue: null,
      },
      {
        texto: "a confissão ficta ou presumida tem amparo na lei processual penal.",
        correta: false,
        porQue: null,
      },
      {
        texto: "a confissão será divisível e retratável.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "na confissão simples, o réu reconhece a prática do delito, mas invoca causa excludente de ilicitude.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Acerca do interrogatório, é correto afirmar que a confissão será divisível e retratável — é essa a característica da confissão no processo penal.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759829; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759830",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Competência no Processo Penal",
    artigo: null,
    enunciado:
      "À luz do entendimento recente do Supremo Tribunal Federal sobre foro por prerrogativa de função, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "A prerrogativa do foro subsiste para crimes cometidos no exercício do cargo e em razão dele, mesmo que tenha ocorrido o término do mandato.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "Se uma autoridade com prerrogativa de foro cometeu crime funcional no exercício do cargo, mas o inquérito foi instaurado após o término do mandato, a competência para o julgamento é da justiça comum.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A autoridade perde automaticamente a prerrogativa de foro quando deixa o cargo, não havendo ligação com o crime cometido no exercício da função.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A Constituição autoriza o foro por prerrogativa de função também em ações de improbidade administrativa e em ações de natureza civil.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "A prerrogativa de foro subsiste para crimes cometidos no exercício do cargo e em razão dele, mesmo que tenha ocorrido o término do mandato.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759830; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759831",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto:
      "Procedimento Penal; Procedimento especial dos crimes de competência do Tribunal do Júri",
    artigo: null,
    enunciado:
      "Segundo as normas que regem o julgamento pelo tribunal do júri, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "É válido o julgamento ulterior pelo Júri com a participação de jurado que funcionou em julgamento anterior do mesmo processo.",
        correta: false,
        porQue: null,
      },
      {
        texto: "É absoluta a nulidade do julgamento, pelo Júri, por falta de quesito obrigatório.",
        correta: true,
        porQue: null,
      },
      {
        texto: "O desaforamento pode ser determinado durante a fase investigatória.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Se os jurados entenderem que o réu praticou fato definido como crime e ocorrer a desclassificação para infração de competência do juiz singular, a competência para proferir a sentença será do juiz presidente do Júri.",
        correta: false,
        porQue: null,
      },
    ],
    insight: "É absoluta a nulidade do julgamento pelo Júri por falta de quesito obrigatório.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759831; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759832",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Da Prisão e da Liberdade Provisória",
    artigo: null,
    enunciado:
      "Só é lícito o uso de algemas em casos de resistência e de fundado receio de fuga ou de perigo à integridade física própria ou alheia, por parte do preso ou de terceiros, justificada a excepcionalidade por escrito, sob pena de responsabilidade disciplinar, civil e penal do agente ou da autoridade e de nulidade da prisão ou do ato processual a que se refere, sem prejuízo da responsabilidade civil do Estado. Com base nesse dispositivo legal e na jurisprudência predominante, é correto afirmar:",
    alternativas: [
      {
        texto:
          "a Súmula nº 11 do STF não estabelece como regra o uso de algemas durante a audiência de custódia, pois a condição de pessoa presa não implica, por si só, a necessidade do uso de algemas, devendo a excepcionalidade ser justificada.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "o uso de algemas causa nulidade independentemente da comprovação de prejuízo para o réu.",
        correta: false,
        porQue: null,
      },
      {
        texto: "é permitido o uso de algemas em mulheres durante o período de puerpério imediato.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "não é permitido o uso de algemas como medida de proteção da integridade física dos policiais.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "A Súmula 11 do STF não estabelece como regra o uso de algemas durante a audiência de custódia, pois a condição de pessoa presa não implica, por si só, a necessidade do uso de algemas, devendo a excepcionalidade ser justificada.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759832; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759833",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Nulidades no Processo Penal; Espécies de nulidades",
    artigo: null,
    enunciado: "Quanto ao sistema de nulidades na legislação processual penal, é correto afirmar:",
    alternativas: [
      {
        texto:
          "o juiz não pode declarar a nulidade absoluta de ofício, sem que haja provocação das partes.",
        correta: false,
        porQue: null,
      },
      {
        texto: "as nulidades relativas podem ser opostas por quem lhe deu causa.",
        correta: false,
        porQue: null,
      },
      {
        texto: "as partes podem dispor das nulidades absolutas.",
        correta: false,
        porQue: null,
      },
      {
        texto: "as nulidades relativas não são oponíveis em qualquer fase do processo.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "No sistema de nulidades, as nulidades relativas não são oponíveis em qualquer fase do processo: há momento certo para opô-las.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759833; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759834",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Da Prisão e da Liberdade Provisória",
    artigo: null,
    enunciado:
      "Segundo a Lei nº 7.960/89, admite-se como hipótese de cabimento da prisão temporária",
    alternativas: [
      {
        texto: "o indiciado não comprovar trabalho lícito.",
        correta: false,
        porQue: null,
      },
      {
        texto: "quando esta for imprescindível para a instrução processual.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "a inexistência de elementos necessários ao esclarecimento da identidade do investigado.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "quando houver fundadas razões de autoria ou participação no crime de homicídio culposo.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Pela Lei 7.960/89, admite-se a prisão temporária quando há inexistência de elementos necessários ao esclarecimento da identidade do investigado.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759834; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759835",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Penal",
    assunto: "Das Provas",
    artigo: null,
    enunciado: "Em relação à prova testemunhal, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "Testemunhas informantes são aquelas que necessariamente prestam compromisso de dizer a verdade.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "É inadmissível o depoimento do menor inimputável, comparsa do réu, na condição de testemunha.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O juiz não permitirá que a testemunha expresse opiniões pessoais, exceto quando inseparáveis da narrativa do fato.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "Testemunhas referidas são aquelas que obrigatoriamente não prestam compromisso de dizer a verdade.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Na prova testemunhal, o juiz não permite que a testemunha expresse opiniões pessoais, exceto quando inseparáveis da narrativa do fato.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759835; gabarito oficial VUNESP 2025",
  },
  /* ---------------------------------- Direito Processual Civil (25) ---------------------------------- */
  {
    id: "Q3616292",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Intervenção de Terceiro",
    artigo: null,
    enunciado:
      "A empresa B enviou cobrança para a empresa A pela prestação dos serviços de pintura da sua sede. A empresa A ajuizou ação declaratória de inexistência de débito contra a empresa B, alegando que jamais contratou os serviços cobrados. Durante a fase instrutória, a empresa C, responsável por fornecer à empresa B os dados que embasaram a cobrança questionada, ingressou no feito como assistente simples da ré, temendo futura ação regressiva, e passou a atuar ativamente na defesa da validade da cobrança. Próximo ao encerramento da instrução, a empresa B tornou-se revel, não apresentou alegações finais e tampouco compareceu à audiência de instrução e julgamento. A sentença foi desfavorável à empresa B, declarando a inexistência da dívida. A empresa B não recorreu, e a decisão transitou em julgado. Meses depois, a empresa B propôs ação de regresso contra a empresa C, pleiteando indenização pelos prejuízos causados pela cobrança indevida. Diante da situação hipotética, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "Em razão da revelia da empresa B, a empresa C será considerada sua substituta processual e, em caso de condenação do assistido, poderá discutir a justiça da decisão em ação posterior, se desconhecia a existência de provas das quais o assistido, por dolo ou culpa, não se valeu.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "A empresa C, por ter atuado como assistente, sujeita-se à coisa julgada formada entre as empresas A e B, não podendo, inclusive, discutir a justiça da decisão em processo anterior.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A omissão da empresa B impede a substituição processual pela empresa C, exigindo autorização judicial expressa para tanto.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Por se tratar de assistência simples e por haver revelia da empresa B, a empresa C não poderia ter apresentado recurso na ação principal em nome próprio.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A empresa C poderá rediscutir a justiça da decisão anterior apenas se não tiver sido intimada pessoalmente da sentença.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Com a revelia da empresa B, a empresa C é considerada sua substituta processual e, em caso de condenação do assistido, pode discutir a justiça da decisão em ação posterior, se desconhecia provas das quais o assistido, por dolo ou culpa, não se valeu.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616292; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616293",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Coisa Julgada no Processo Civil",
    artigo: null,
    enunciado:
      "Lucas estava em um cruzamento quando um ônibus da empresa ABC colidiu com o seu veículo. Em razão do grave acidente, Lucas ficou uma semana internado em hospital e teve perda total em seu veículo. Já recuperado, ele ajuizou ação de indenização por danos morais e por danos materiais relativos à perda total do seu veículo. Citada, a empresa ABC apresentou contestação, e o juiz julgou a sentença totalmente procedente, condenando a empresa a pagar o valor dos danos morais, bem como os danos materiais relativos ao veículo. O trânsito em julgado da sentença ocorreu sem interposição de recursos. Dois anos depois, Lucas ingressou com nova ação contra a mesma empresa ABC, dessa vez pleiteando valores relativos à sua internação no hospital que não foram requeridos inicialmente por opção estratégica de sua defesa. Citada, a empresa ABC contestou, alegando coisa julgada e preclusão, sustentando que Lucas deveria ter pleiteado todos os danos no primeiro processo. Com base na situação hipotética e no atual entendimento do Superior Tribunal de Justiça, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "A nova ação de Lucas está acobertada pela coisa julgada, pois os danos materiais decorreram dos mesmos fatos tratados na primeira ação.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A ausência de pedido expresso na primeira ação impede a rediscussão posterior, por configurar preclusão consumativa.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A segunda ação só seria admissível se a primeira não tivesse transitado em julgado.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "É o caso de preclusão lógica, uma vez que, ainda que os pedidos sejam distintos, há identidade das partes e dos fatos.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Não é o caso de preclusão, uma vez que o pedido foi omitido por opção ou estratégia processual.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Não é caso de preclusão quando o pedido foi omitido por opção ou estratégia processual: a nova ação com o pedido antes omitido é admissível, segundo o STJ.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616293; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616295",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto:
      "Da Comunicação dos Atos Processuais; Procedimentos Especiais de Jurisdição Contenciosa; Ações de Família",
    artigo: null,
    enunciado:
      "Marina ajuizou ação de guarda e regulamentação de visitas contra seu ex-companheiro, Rodrigo, em favor do filho deles, de 5 anos. A petição inicial foi protocolada com pedido de tutela provisória para suspensão imediata das visitas paternas, com fundamento em alienação parental. O juiz, após apreciar o pedido liminar, designou audiência de mediação e conciliação, citando Rodrigo com quinze dias de antecedência, sem cópia da petição inicial, mas com a informação de local, data e hora da audiência. Antes da audiência, o juiz indagou às partes e ao Ministério Público sobre risco de violência doméstica ou familiar e concedeu prazo para apresentação de provas. Diante da situação hipotética, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "A participação do Ministério Público somente será obrigatória se houver indícios de violência doméstica ou familiar, tendo em vista que guarda e visitas podem ser objeto de autocomposição.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A citação foi nula, pois Rodrigo não foi intimado com cópia da petição inicial, o que ofende o contraditório.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Na audiência de mediação e conciliação, não é necessário que as partes estejam acompanhadas de seus advogados ou defensores públicos.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Sendo ação de guarda e visitas, o juiz deveria aplicar o procedimento comum, pois não se trata de relação patrimonial passível de autocomposição.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O juiz agiu corretamente ao indagar sobre risco de violência doméstica antes da audiência e ao conceder prazo para apresentação de provas.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "O juiz agiu corretamente ao indagar sobre risco de violência doméstica antes da audiência e ao conceder prazo para apresentação de provas.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616295; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616296",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Procedimentos Especiais de Jurisdição Voluntária; Da Herança Jacente",
    artigo: null,
    enunciado:
      "Romeu faleceu aos 72 anos, deixando bens imóveis e dinheiro em conta bancária. Não deixou testamento conhecido, e nenhum parente ou herdeiro foi localizado até o momento. Diante da situação hipotética, considerando a existência de credores contra Romeu, é correto afirmar que o juiz poderá autorizar a alienação de",
    alternativas: [
      {
        texto:
          "objetos de uso pessoal, livros e obras de arte, antes da declaração de vacância, se forem valiosos e suficientes à satisfação dos débitos do falecido.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "todos os bens imóveis que ameaçarem ruína, mesmo sendo conveniente a sua reparação.",
        correta: false,
        porQue: null,
      },
      {
        texto: "todos os bens móveis.",
        correta: false,
        porQue: null,
      },
      {
        texto: "títulos e papéis de crédito, havendo fundado receio de depreciação.",
        correta: true,
        porQue: null,
      },
      {
        texto: "bens semoventes, quando empregados na exploração de alguma indústria.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Na herança jacente, com credores, o juiz pode autorizar a alienação de títulos e papéis de crédito, havendo fundado receio de depreciação.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616296; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616297",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Sujeitos da Relação Processual; Procedimentos Especiais de Jurisdição Voluntária",
    artigo: null,
    enunciado:
      "Carlos sofre de quadro demencial progressivo, com diagnóstico médico recente de doença de Alzheimer em estágio moderado. Mora sozinho, encontra-se sem rede de apoio e, nos últimos meses, passou a tomar decisões financeiras comprometedoras, como transferir recursos vultosos a pessoas desconhecidas. O Ministério Público, diante da situação, propõe ação de interdição, instruída com laudo médico particular e documentos bancários que demonstram risco à integridade patrimonial de Carlos. O juiz designa entrevista judicial com Carlos, mas ele não comparece por incapacidade de deslocamento, então o magistrado ouve-o em sua residência. Durante a tramitação do processo, Carlos não constitui advogado nem apresenta impugnação no prazo legal, tendo sido nomeado um curador especial. Em seguida, o juiz determina produção de prova pericial por equipe multidisciplinar, cujo laudo conclui pela necessidade de curatela parcial para atos patrimoniais e negociais. Por fim, o juiz, em sentença, decreta a interdição parcial, nomeia curador e fixa os limites da curatela. Diante da situação hipotética, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "O juiz não poderia decretar interdição parcial sem a concordância expressa de Carlos, pois essa modalidade exige manifestação de vontade válida.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A falta de manifestação de Carlos impede o prosseguimento e exige a extinção do processo sem resolução de mérito, salvo se houver parente que possa intervir como assistente litisconsorcial.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O Ministério Público é parte ilegítima para propor interdição se houver familiares vivos, ainda que inertes.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A ausência de Carlos à entrevista autoriza sua oitiva no local onde estiver, sendo legítima a decretação da interdição parcial com base em prova pericial e demais elementos dos autos.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "A sentença de interdição parcial tem validade a partir da averbação no registro civil, independentemente de publicação.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "A ausência do interditando à entrevista autoriza sua oitiva no local onde estiver, e a interdição parcial é legítima com base na prova pericial e nos demais elementos dos autos.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616297; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616298",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Recursos",
    artigo: null,
    enunciado:
      "Após a prolação de sentença desfavorável, a empresa XYZ opôs embargos de declaração, alegando omissão quanto a um dos pedidos formulados na petição inicial. Três dias depois do protocolo, mas ainda antes do julgamento dos embargos, a empresa protocolou pedido de desistência dos embargos, que foi homologado judicialmente. Passados dez dias da homologação da desistência, a empresa XYZ interpôs apelação da sentença. O Ministério Público, intimado nos autos como fiscal da ordem jurídica, manifestou-se pela ocorrência de preclusão temporal, alegando que o prazo para apelar não foi interrompido pelos embargos, pois o pedido de desistência foi homologado. Diante da situação hipotética, considerando o entendimento do Superior Tribunal de Justiça, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "Os embargos de declaração interrompem o prazo recursal para todas as partes do processo, e posterior desistência não interfere nesse efeito.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A homologação da desistência dos embargos de declaração reinicia o prazo recursal para todas as partes, inclusive o Ministério Público, independentemente de quem recorreu.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A desistência dos embargos de declaração impede o reconhecimento da interrupção do prazo recursal para quem desistiu, de modo que a apelação interposta após o prazo original é intempestiva.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "Havendo desistência dos embargos de declaração, o prazo para apelação continua a ser contado de onde parou, caracterizando suspensão do prazo recursal.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A interposição dos embargos de declaração, ainda que seguida de desistência, interrompe o prazo recursal, reabrindo novo prazo de 15 (quinze) dias para apelação a partir da homologação.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "A desistência dos embargos de declaração impede o reconhecimento da interrupção do prazo recursal para quem desistiu, de modo que a apelação depois do prazo original é intempestiva.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616298; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616299",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Sentença",
    artigo: null,
    enunciado:
      "Acerca das técnicas de distinção (distinguishing) e superação (overruling), utilizadas em sede de precedentes judiciais, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "As normas sobre fundamentação adequada quanto à distinção e superação e sobre a observância somente dos argumentos submetidos ao contraditório são aplicáveis a todo o microssistema de formação de precedentes.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "O precedente vinculante não será seguido quando o juiz ou o tribunal distinguir o caso sob julgamento, dispensando-se a fundamentação quando o distinguishing ocorrer por meio de órgão colegiado.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Cabe ao juiz identificar os fundamentos determinantes ou demonstrar a existência de distinção no caso em julgamento ou a superação do entendimento, sempre que uma das partes invocar jurisprudência, precedente ou enunciado de súmula.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A realização da distinção compete ao órgão jurisdicional de origem do precedente invocado.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A decisão que aplica a tese jurídica firmada em julgamento de casos repetitivos precisa enfrentar os fundamentos já analisados na decisão paradigma.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "As normas sobre fundamentação adequada da distinção e da superação e sobre a observância só dos argumentos submetidos ao contraditório valem para todo o microssistema de formação de precedentes.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616299; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3616314",
    prova: "VUNESP — 2025 — MPE-SP — Analista Jurídico do Ministério Público",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Demais Legislações Extravagantes; Ação Civil Pública",
    artigo: null,
    enunciado:
      "Suponha que o Ministério Público do Estado Y ajuizou uma ação civil pública ambiental em face da Empresa X, versando sobre a desocupação de área anteriormente ocupada por moradias e a consequente recuperação ambiental da região, em que se localiza um parque estadual. A ação foi julgada procedente, e a Empresa X foi condenada a ressarcir o Estado Y das despesas que forem por ele efetuadas com a remoção dos ocupantes irregulares do local dos fatos. Todavia, passado prazo razoável, o representante do Ministério Público notou que o Estado Y ainda não cumpriu a obrigação de fazer. Com base na situação hipotética e no disposto na jurisprudência do Superior Tribunal de Justiça, é correto afirmar:",
    alternativas: [
      {
        texto:
          "como precipuamente se trata de obrigação de fazer, o Ministério Público não tem legitimidade para promover a execução, ainda que se trate de direitos difusos.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "quando cumprida a obrigação de fazer pelo Estado Y, o Ministério Público tem legitimidade para, concorrentemente ao Estado, promover a execução de obrigação de pagar relativa à tutela dos direitos difusos.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "independentemente da natureza dos direitos e interesses versados na ação civil pública, atualmente, entende-se que a legitimidade do Ministério Público é adstrita ao processo de conhecimento, não havendo legitimidade para a execução da sentença coletiva.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "já que se trata de liquidação de sentença coletiva para satisfazer interesses individuais homogêneos, o Ministério Público não tem legitimidade para requerer a execução.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "a ação civil pública versa sobre direitos genuinamente coletivos, e, por isso, o Ministério Público não tem legitimidade para promover o cumprimento de sentença.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Cumprida a obrigação de fazer pelo Estado, o Ministério Público tem legitimidade para, concorrentemente ao Estado, promover a execução da obrigação de pagar na tutela dos direitos difusos.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3616314; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759796",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Provas em Espécie",
    artigo: null,
    enunciado: "Assinale a alternativa correta sobre prova pericial.",
    alternativas: [
      {
        texto: "A segunda perícia substitui a primeira, quando tiver por objeto os mesmos fatos.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Os assistentes técnicos estão sujeitos a impedimento e suspeição, tal como ocorre com o perito.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O juiz indeferirá a perícia quando a prova do fato não depender do conhecimento especial de técnico.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O réu revel poderá requerer a produção de prova pericial, se o julgador não a determinar de ofício.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Na prova pericial, o réu revel pode requerer a produção de prova pericial, se o julgador não a determinar de ofício.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759796; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759797",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Inventário e Partilha",
    artigo: null,
    enunciado: "Sobre inventário e partilha, é correto afirmar:",
    alternativas: [
      {
        texto:
          "A autorização judicial para o inventariante representar o espólio em juízo, ativa e passivamente, dispensa a prévia manifestação do juiz.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O primeiro lugar na ordem de nomeação de inventariante é do herdeiro que estiver na posse dos bens da herança.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "As questões de alta complexidade poderão ser decididas pelo juízo do inventário, sem remessa aos meios ordinários.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "É incompetente a autoridade brasileira para processar o inventário quando o autor da herança for estrangeiro e seu último domicílio for fora do Brasil.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "No inventário e partilha, as questões de alta complexidade podem ser decididas pelo juízo do inventário, sem remessa aos meios ordinários.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759797; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759798",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Processo de Execução",
    artigo: null,
    enunciado: "No que se refere à expropriação executiva, é correto afirmar:",
    alternativas: [
      {
        texto: "Os credores concorrentes com garantia real não podem adjudicar o bem executado.",
        correta: false,
        porQue: null,
      },
      {
        texto: "A forma prioritária de alienação é o leilão.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A alienação por iniciativa particular é realizada por corretor público e por preço mínimo.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Se frustradas as tentativas de alienação, o processo de expropriação poderá ser reaberto a qualquer tempo, com adjudicação por valor não inferior a 50% do valor do bem.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Gabarito não confirmado: o site não exibe gabarito comentado para esta questão, só 'Pedir comentário de professor'. Não treinar até confirmar a letra.",
    status: "pendente",
    motivoPendente:
      "Gabarito não visível no Qconcursos — o site não exibe gabarito comentado para esta questão (só 'Pedir comentário de professor'); letra não atribuída por dedução.",
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado não exibido na página da questão Q3759798; gabarito não visível",
  },
  {
    id: "Q3759799",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Execução por Quantia Certa contra Devedor Solvente",
    artigo: null,
    enunciado:
      "Quanto ao cumprimento de sentença que reconheça a exigibilidade de obrigação de prestar alimentos, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "O cumprimento da pena de prisão em regime fechado exime o executado da obrigação de pagar a prestação vencida.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Paga a prestação, o juiz deverá suspender o cumprimento da ordem de prisão, salvo se pendentes outras parcelas vencidas.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "Não é possível decretar a prisão de advogado devedor de alimentos com a consequente suspensão de sua atividade profissional.",
        correta: false,
        porQue: null,
      },
      {
        texto: "Não é cabível o protesto da sentença condenatória ao pagamento de verba alimentar.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "No cumprimento de sentença de alimentos, paga a prestação, o juiz suspende o cumprimento da ordem de prisão, salvo se pendentes outras parcelas vencidas.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759799; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759800",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Produção Antecipada da Prova",
    artigo: null,
    enunciado:
      "Após retirar-se da sociedade Y, a ex-sócia X, com base na cláusula arbitral prevista no contrato social, instaurou arbitragem com vistas à definição do valor de sua participação societária. Por conta de sua situação de saúde, ela ajuizou, contudo, ação cautelar de produção antecipada de provas no juízo estatal, para a colheita de seu depoimento pessoal, instruindo-a com provas do direito alegado. O pedido foi distribuído à Vara de Falências e Recuperações Judiciais, por prevenção ao juízo que conduzia o procedimento de recuperação judicial da sociedade Y. Com fundamento na jurisprudência do Superior Tribunal de Justiça, o magistrado deverá:",
    alternativas: [
      {
        texto:
          "extinguir o processo, sem resolução do mérito, pela ausência de jurisdição estatal, em face da previsão contratual de arbitragem.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "determinar a citação dos requeridos, para que respondam ao pedido de produção antecipada de provas, sem prévio juízo de admissibilidade.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "remeter os autos para a Câmara de Arbitragem responsável pela arbitragem já instaurada, em observância ao princípio da autonomia da vontade das partes.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "converter o rito para o procedimento comum, a fim de que a causa seja julgada pelo juízo estatal.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Na produção antecipada de provas, o magistrado determina a citação dos requeridos, para que respondam ao pedido, sem prévio juízo de admissibilidade.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759800; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759801",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Recursos",
    artigo: null,
    enunciado:
      "Diante de sentença de improcedência de demanda condenatória, proposta em face de Tício, seus dois irmãos, Mévio e Sérvio, interpuseram apelação, pleiteando a reforma da sentença, sob o argumento de que o processo deveria ter sido suspenso em razão da morte do réu, ocorrida 1 ano antes da sentença. Na hipótese, o tribunal deve:",
    alternativas: [
      {
        texto: "negar provimento ao recurso, porque a sentença foi favorável ao réu.",
        correta: true,
        porQue: null,
      },
      {
        texto: "não conhecer do recurso, por ausência de interesse recursal.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "dar provimento ao recurso, porque a suspensão do processo em razão da morte da parte opera automaticamente, sendo nulos os atos praticados após o falecimento.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "negar provimento ao recurso, porque a decisão de suspensão tem eficácia ex nunc, sendo válida a sentença proferida antes da determinação da suspensão do processo.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Diante de sentença de improcedência de demanda condenatória, o tribunal nega provimento à apelação, porque a sentença foi favorável ao réu.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759801; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759802",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Processo de Execução",
    artigo: null,
    enunciado:
      "Uma empresa de eventos X, com sede em Jaguariúna, interior de São Paulo, após o término de seu contrato com a empresa Y, de eventos, com sede em Recife, ajuizou execução de título extrajudicial na Comarca de Recife, pretendendo obter o pagamento dos serviços que alegava não terem sido remunerados pela executada. Consta do contrato de locação de serviços celebrado entre as partes a eleição de foro de Jaguariúna. O juiz, logo no início do processo, de ofício, reconhecendo sua incompetência, determinou a remessa dos autos para a Comarca de Jaguariúna, para que a execução fosse distribuída e processada no foro de eleição. O juiz agiu corretamente, pois deveria:",
    alternativas: [
      {
        texto: "declarar a incompetência e remeter os autos para Jaguariúna.",
        correta: false,
        porQue: null,
      },
      {
        texto: "declarar a incompetência e remeter os autos para Recife.",
        correta: false,
        porQue: null,
      },
      {
        texto: "intimar a produtora X para se manifestar sobre eventual incompetência.",
        correta: false,
        porQue: null,
      },
      {
        texto: "determinar a citação da executada para pagamento.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Na execução de título extrajudicial, diante da eleição de foro no contrato, o juiz deve determinar a citação da executada para pagamento, e não remeter os autos de ofício.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759802; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759803",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Incidente de Resolução de Demandas Repetitivas",
    artigo: null,
    enunciado:
      "No Tribunal de Justiça do Estado de São Paulo, pende de julgamento apelação em que são partes Mafalda, que possui domicílio na capital, e Rubens, que possui domicílio em Santos. Na causa, Mafalda postula a condenação de Rubens a pagar indenização por danos morais pela publicação de ofensas em rede social, mas a Câmara não a condenou em honorários sucumbenciais, em que pese a derrota da autora. O Município de Santos, por sua vez, instaurou incidente de resolução de demandas repetitivas (IRDR) sobre o pagamento dos honorários advocatícios sucumbenciais em causa de diminuto valor. Mafalda interpôs apelação, postulando, dentre outros pedidos, a condenação de Rubens ao pagamento dos honorários advocatícios sucumbenciais. Instaurado o IRDR, a apelação foi sobrestada, aguardando o julgamento do incidente, que fixou tese contrária aos interesses de Mafalda. Diante desse cenário, é correto afirmar que",
    alternativas: [
      {
        texto:
          "o Ministério Público não deverá intervir no IRDR porque a matéria envolve direitos disponíveis.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "se Mafalda desistir do recurso interposto, o Tribunal de Justiça não poderá examinar o mérito do IRDR.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "indeferido o pedido de distinção (distinguishing) feito por Rubens, ele poderá interpor agravo de instrumento contra essa decisão.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "os processos que tramitam nos Juizados Especiais não devem ficar sobrestados em razão da instauração do IRDR, uma vez que não podem ser afetados por sua tese.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Indeferido o pedido de distinção (distinguishing) no IRDR, o interessado pode interpor agravo de instrumento contra essa decisão.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759803; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759804",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Tutela Coletiva; Ação Civil Pública",
    artigo: null,
    enunciado:
      "A Associação 123, constituída em 1987, defende os direitos dos consumidores de alimentos com doença celíaca. Ela ajuizou ação civil pública perante o juízo da Comarca de Santos, Estado de São Paulo, em face da Empresa Alfa, postulando, entre outros pedidos, (I) a obrigação de fazer, consistente na apresentação, nas embalagens dos produtos alimentícios, de advertência sobre a presença de glúten e, para cada produto que estiver em desacordo, multa de R$ 5.000,00 (cinco mil reais), a ser revertida para o Fundo Estadual de Reparação de Interesses Difusos Lesados; (II) a indenização por danos materiais e morais coletivos, em valor a ser arbitrado pelo juiz, a ser revertido para o mesmo Fundo; e (III) a condenação da empresa a pagar indenização por danos morais aos celíacos que não poderão ter acesso às informações sobre a presença de glúten nas embalagens, a qual deverá ser revertida para cada consumidor lesado. Cientes do ajuizamento da ação civil pública, A, B e C, consumidores com doença celíaca, promoveram ações individuais, postulando indenização por danos morais e materiais em virtude da não informação sobre a presença de glúten nas embalagens. Posteriormente, foi proferida sentença acolhendo todos os pedidos formulados na ação civil pública, com condenação ao pagamento de indenização por danos materiais e morais coletivos, e pela inserção de advertência sobre a presença de glúten. Nessa hipótese, é correto afirmar que",
    alternativas: [
      {
        texto:
          "a sentença proferida quanto aos pedidos (I) e (II), após seu trânsito em julgado, faz coisa julgada erga omnes, limitando-se à competência territorial do juízo, não se estendendo à competência territorial dos demais Estados da federação.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "A, B e C poderão promover ações individuais para indenização de danos materiais e morais que tiverem suportado, independentemente da coisa julgada, visto que não foram partes no processo.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A Comarca de Santos tem competência territorial, absoluta e concorrente, para processar e julgar a referida ação civil pública.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O Ministério Público não deverá participar do processo, pois os pedidos referem-se a direitos individuais homogêneos, de índole privada.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "A sentença dos pedidos de obrigação de fazer e indenização coletiva na ação civil pública faz coisa julgada erga omnes, limitada à competência territorial do juízo.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759804; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3759805",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Recursos; Teoria geral dos recursos; Prazos; Contagem dos prazos",
    artigo: null,
    enunciado:
      "Em 18 de dezembro, uma quinta-feira, foi prolatada sentença de parcial procedência de pedido formulado pela autora. O advogado da autora, no dia seguinte, juntou procuração aos autos, e os prazos recursais tiveram início em 5 de janeiro (segunda-feira). No dia 22 de janeiro (quinta-feira), a autora interpôs recurso de apelação. O recurso interposto pelo réu ocorreu em 25 de janeiro (domingo). Tendo em vista o calendário fictício a seguir, é correto afirmar que",
    alternativas: [
      {
        texto:
          "o recurso da autora é intempestivo, pois interposto após o termo final do prazo, enquanto o do réu é tempestivo.",
        correta: false,
        porQue: null,
      },
      {
        texto: "os dois recursos são tempestivos.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "o recurso da autora é tempestivo, enquanto o do réu é intempestivo, porque o termo final do prazo de 15 (quinze) dias úteis para recorrer encerrou-se em 23 de janeiro (sexta-feira), e não no dia seguinte (24 de janeiro, sábado), porque nesse dia o expediente forense foi normal.",
        correta: false,
        porQue: null,
      },
      {
        texto: "os dois recursos são intempestivos.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Gabarito não confirmado: o site não exibe gabarito comentado para esta questão, só 'Pedir comentário de professor'. Não treinar até confirmar a letra.",
    status: "pendente",
    motivoPendente:
      "Gabarito não visível no Qconcursos — o site não exibe gabarito comentado para esta questão (só 'Pedir comentário de professor'); letra não atribuída por dedução.",
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado não exibido na página da questão Q3759805; gabarito não visível",
  },
  {
    id: "Q3776963",
    prova: "VUNESP — 2025 — Prefeitura de Paulínia — SP — Procurador do Município",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Recursos",
    artigo: "CPC, art. 932, parágrafo único",
    enunciado:
      "De acordo com o disposto no Código de Processo Civil e com a jurisprudência dos tribunais superiores, a expressão 'jurisprudência defensiva'",
    alternativas: [
      {
        texto:
          "é a orientação pela qual os tribunais privilegiam o julgamento de mérito, mesmo diante de falhas formais no recurso.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "consiste na prática adotada pelos tribunais que muitas vezes exigem formalismos exagerados e rigor excessivo na admissibilidade dos recursos, obstando a análise do mérito.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "é o conjunto de precedentes vinculantes que impede que os juízos de primeira instância afastem o entendimento dos tribunais superiores.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "é a técnica processual que permite ao relator aplicar, de ofício, a teoria da causa madura, julgando o mérito da causa quando o processo estiver em condições de imediato julgamento.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "sustenta a ideia de instrumentalidade das formas e convalidação dos atos processuais.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Jurisprudência defensiva é a prática dos tribunais que exigem formalismos exagerados e rigor excessivo na admissibilidade dos recursos, obstando a análise do mérito (CPC, art. 932, parágrafo único).",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3776963; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3776964",
    prova: "VUNESP — 2025 — Prefeitura de Paulínia — SP — Procurador do Município",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Competência no Processo Civil",
    artigo: "CPC, art. 63, §§ 3º e 4º",
    enunciado:
      "Acerca da possibilidade de modificação da competência em razão do valor ou território, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "O foro contratual obriga as partes, podendo ser alterado pelos herdeiros e seus sucessores.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O ajuizamento de ação em juízo aleatório é prática autorizada pelo ordenamento jurídico, podendo ser exercida por qualquer das partes.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Citado, incumbe ao réu alegar a abusividade da cláusula de eleição de foro a qualquer momento, desde que antes da sentença.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Antes da citação, a cláusula de eleição de foro, se abusiva, pode ser reputada ineficaz de ofício pelo juiz.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "A eleição de foro produz efeito quando constar de instrumento oral ou escrito, devendo guardar pertinência com o domicílio ou a residência de uma das partes ou com o local da obrigação.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Antes da citação, a cláusula de eleição de foro, se abusiva, pode ser reputada ineficaz de ofício pelo juiz (CPC, art. 63, §§ 3º e 4º).",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3776964; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3776966",
    prova: "VUNESP — 2025 — Prefeitura de Paulínia — SP — Procurador do Município",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Resposta do Réu e Revelia",
    artigo: null,
    enunciado:
      "Acerca da reconvenção, assinale a alternativa que está de acordo com o atual entendimento do Superior Tribunal de Justiça.",
    alternativas: [
      {
        texto:
          "É admissível a reconvenção sucessiva, também denominada de reconvenção à reconvenção, desde que a questão levantada na primeira reconvenção seja prejudicial à segunda reconvenção.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "A aplicação da sanção civil do pagamento em dobro por cobrança judicial de dívida já adimplida pode ser pleiteada por reconvenção ou por simples petição, não sendo exigido que o réu proponha ação autônoma para tanto.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Na denunciação da lide não é possível reconvenção do denunciado contra autor ou contra denunciante.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          'A equivocada denominação do pedido de reconvenção, como "pedido contraposto", impede o regular processamento do pedido reconvencional.',
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A reconvenção promovida em litisconsórcio com terceiro acarreta a inclusão deste no polo passivo da ação principal.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "É admissível a reconvenção sucessiva, também chamada de reconvenção à reconvenção, desde que a questão levantada na primeira reconvenção seja prejudicial à segunda reconvenção.",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3776966; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3776967",
    prova: "VUNESP — 2025 — Prefeitura de Paulínia — SP — Procurador do Município",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Recursos",
    artigo: "CPC, art. 1.007, caput e § 4º",
    enunciado:
      "Acerca do preparo e do porte de remessa e de retorno dos recursos, assinale a alternativa correta de acordo com o Código de Processo Civil.",
    alternativas: [
      {
        texto:
          "São dispensados de preparo, inclusive porte de remessa e de retorno, os recursos interpostos pelo Ministério Público, pela União, pelos Estados, pelo Distrito Federal, pelos Municípios e por suas respectivas autarquias e fundações de direito público.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A insuficiência no valor do preparo, inclusive porte de remessa e de retorno, implicará deserção se o recorrente, intimado na pessoa de seu advogado, não vier a supri-lo no prazo de 15 (quinze) dias.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "É obrigatório o recolhimento do porte de remessa e de retorno inclusive no processo em autos eletrônicos.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O equívoco no preenchimento da guia de custas implicará a aplicação da pena de deserção.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "O recorrente que não comprovar, no ato de interposição do recurso, o recolhimento do preparo, inclusive porte de remessa e de retorno, será intimado, na pessoa de seu advogado, para realizar o recolhimento em dobro, sob pena de deserção.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Quem não comprova o preparo no ato de interpor o recurso é intimado, na pessoa do advogado, para recolhê-lo em dobro, sob pena de deserção (CPC, art. 1.007, caput e § 4º).",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3776967; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3776968",
    prova: "VUNESP — 2025 — Prefeitura de Paulínia — SP — Procurador do Município",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Cumprimento de Sentença; Processo de Execução",
    artigo: "CPC, art. 85, § 7º",
    enunciado:
      "Mariana, professora da rede municipal, ajuizou ação contra o Município de Paulínia requerendo a incorporação de adicional de tempo de serviço aos seus vencimentos. Após a instrução processual, o pedido foi julgado procedente e, em sede de cumprimento de sentença contra a Fazenda Pública, houve o reconhecimento do valor total da condenação de R$ 50.000,00 (cinquenta mil reais), a ser pago mediante expedição de RPV. No caso, é correto afirmar que",
    alternativas: [
      {
        texto:
          "Se o município não impugnar a execução, não deverá pagar honorários advocatícios, seja precatório ou RPV.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "O município deveria pagar honorários advocatícios na execução, mesmo que não tenha apresentado embargos à execução.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Não seriam devidos honorários se fosse execução submetida à precatório, mas incidiram os honorários porque é execução de pequeno valor (RPV).",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Por se tratar de verba salarial, o pagamento deverá ser feito de forma imediata, não se submetendo ao regime do precatório ou do RPV.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Serão devidos honorários advocatícios apenas no caso de o município não pagar os valores de forma voluntária, no prazo de 2 (dois) meses.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "No cumprimento de sentença contra a Fazenda Pública, se o município não impugnar a execução, não há honorários advocatícios, seja precatório ou RPV (CPC, art. 85, § 7º).",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3776968; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3776969",
    prova: "VUNESP — 2025 — Prefeitura de Paulínia — SP — Procurador do Município",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Suspensão e Extinção do Processo; Recursos",
    artigo: "CPC, art. 982, § 5º, c/c art. 987, § 1º",
    enunciado:
      "O Município de Paulínia foi demandado em centenas de ações individuais discutindo a ilegalidade da cobrança de taxa de coleta de lixo. O Tribunal de Justiça instaurou Incidente de Resolução de Demandas Repetitivas (IRDR) para uniformizar o entendimento. Após o julgamento do incidente, a parte autora interpôs Recurso Especial contra o acórdão que decidiu o mérito do IRDR. Diante da situação hipotética, considerando o disposto no Código de Processo Civil e o entendimento do Superior Tribunal de Justiça, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "A suspensão dos processos individuais e coletivos cessa automaticamente após o julgamento do IRDR pelo Tribunal de Justiça.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A suspensão dos processos somente cessará com o trânsito em julgado da decisão proferida no IRDR.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Interposto Recurso Especial ou Recurso Extraordinário contra o acórdão que julgou o IRDR, a suspensão dos processos persiste até o julgamento desses recursos.",
        correta: true,
        porQue: null,
      },
      {
        texto:
          "A suspensão depende de decisão expressa do relator em cada processo individual, não sendo automática.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A suspensão só persiste se houver decisão expressa do Supremo Tribunal Federal determinando a manutenção dos efeitos do incidente.",
        correta: false,
        porQue: null,
      },
    ],
    insight:
      "Interposto Recurso Especial ou Extraordinário contra o acórdão que julgou o IRDR, a suspensão dos processos persiste até o julgamento desses recursos (CPC, art. 982, § 5º, c/c art. 987, § 1º).",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3776969; gabarito oficial VUNESP 2025",
  },
  {
    id: "Q3776970",
    prova: "VUNESP — 2025 — Prefeitura de Paulínia — SP — Procurador do Município",
    ano: 2025,
    numero: null,
    materia: "Direito Processual Civil",
    assunto: "Procedimentos Especiais de Jurisdição Contenciosa",
    artigo: "CPC, art. 700, § 5º",
    enunciado:
      "A empresa ABC forneceu medicamentos aos hospitais públicos do Município de Paulínia sem contrato formal e, diante da ausência de pagamento, ajuizou ação monitória com base em notas fiscais regularmente emitidas. Recebido o processo, o juiz ficou na dúvida quanto à idoneidade da prova documental apresentada pela empresa ABC. Diante da situação hipotética, considerando o disposto no Código de Processo Civil, é correto afirmar que o juiz deverá",
    alternativas: [
      {
        texto:
          "indeferir de plano a ação, por não ser cabível ação monitória em face da Fazenda Pública.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "indeferir de plano a ação uma vez que o requisito para propositura de ação monitória é a prova escrita sem eficácia de título executivo.",
        correta: false,
        porQue: null,
      },
      {
        texto: "alterar liminarmente o procedimento para o comum.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "mandar citar o município e verificar a concordância em alterar o procedimento para o comum.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "intimar a empresa ABC para, querendo, emendar a petição inicial, adaptando-a para o procedimento comum.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Na ação monitória, duvidando da idoneidade da prova escrita, o juiz intima a empresa para, querendo, emendar a petição inicial e adaptar a ação ao procedimento comum (CPC, art. 700, § 5º).",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3776970; gabarito oficial VUNESP 2025",
  },
  /* ---------------------------------- Legislação Interna (1) ---------------------------------- */
  {
    id: "Q3759879",
    prova: "VUNESP — 2025 — TJ-SP — Juiz Substituto",
    ano: 2025,
    numero: null,
    materia: "Legislação Interna",
    assunto: "Legislação dos Tribunais de Justiça (TJs)",
    artigo: "Provimento CSM nº 2.762/2024, art. 4º",
    enunciado:
      "O corregedor geral da justiça do estado de São Paulo instaurou sindicância em virtude de supostas infrações envolvendo magistrado empossado há um ano, relativas aos seguintes fatos: (a) atuação em perfil de rede social por meio do qual empresa de que o magistrado é quotista comercializa conteúdo voltado à preparação para ingresso em concurso da magistratura, (b) violência doméstica praticada contra sua ex-companheira e (c) uso de linguagem imprópria em atos jurisdicionais. Com base no problema e nas normas aplicáveis à matéria, assinale a alternativa correta.",
    alternativas: [
      {
        texto:
          "A instauração de processo administrativo disciplinar pelo Tribunal não suspende o curso do prazo de vitaliciamento.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "É vedada ao magistrado a participação como quotista ou acionista em sociedade de ensino.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "A apuração administrativo-disciplinar quanto ao excesso ou uso de linguagem imprópria por magistrados é inadmissível, porque viola o direito à liberdade de expressão e é aplicável somente no caso de utilização de linguagem injuriosa ou difamatória.",
        correta: false,
        porQue: null,
      },
      {
        texto:
          "Constitui ato atentatório à dignidade do cargo a prática de violência contra a mulher em ambiente doméstico, ainda que não afete a administração da justiça, por revelar descompasso ético e moral com a função de magistrado.",
        correta: true,
        porQue: null,
      },
    ],
    insight:
      "Constitui ato atentatório à dignidade do cargo a prática de violência contra a mulher em ambiente doméstico, ainda que não afete a administração da justiça (Provimento CSM 2.762/2024, art. 4º).",
    status: "treinavel",
    motivoPendente: null,
    gabaritoFonte:
      "Qconcursos — Gabarito Comentado, questão Q3759879; gabarito oficial VUNESP 2025",
  },
];

/** Só as questões com enunciado + 4 ou 5 alternativas + gabarito verificados. */
export function questoesTreinaveis3(): QuestaoCadernoMuse[] {
  return QUESTOES_CADERNO_MUSE_3.filter((q) => q.status === "treinavel");
}

/** Questões do catálogo que ainda não podem treinar, com o motivo. */
export function questoesPendentes3(): QuestaoCadernoMuse[] {
  return QUESTOES_CADERNO_MUSE_3.filter((q) => q.status === "pendente");
}

/** Treináveis de uma matéria (nome exato, como em `materia`). */
export function questoesPorMateria3(materia: string): QuestaoCadernoMuse[] {
  return questoesTreinaveis3().filter((q) => q.materia === materia);
}

/** Matérias com ao menos uma questão treinável, na ordem em que aparecem. */
export function materiasComTreino3(): string[] {
  const vistas = new Set<string>();
  for (const q of questoesTreinaveis3()) {
    if (!vistas.has(q.materia)) vistas.add(q.materia);
  }
  return [...vistas];
}
