/**
 * Aulas de instrução do Plano VUNESP — uma aula por assunto, com áudio
 * de explicação (voz do IJireh) + o texto da aula. A aula explica o
 * assunto do dia do plano, ANTES das questões.
 *
 * AMOSTRA (07/12/2026): só o Par 1 — Interpretação de Textos, tese do
 * autor. O dono vai ouvir e aprovar COMO agregar as aulas no app antes
 * de qualquer push — nenhuma outra aula é construída até ele aprovar o
 * modelo. Os áudios da amostra estão em `public/aulas/`, nas DUAS vozes
 * (v2, com os comandos das questões no áudio): palhaço 3min48s e Aria
 * 3min40s. A duração é truncada ao segundo, conferida por ffprobe.
 *
 * AULA DE GRAMÁTICA (09/12/2026): os 5 temas que mais caem, aprovada
 * por ele com o texto acima. Só texto, sem áudio — o áudio fica para
 * depois da aprovação dele. Aparece na tela Hoje nos dias de gramática
 * (Semana 2 — Crase, Regência e Sintaxe), no lugar da amostra.
 *
 * LEITURA REAL + COMO CHEGUEI (09/12/2026, pedido dele: "na aula de
 * instrução de interpretação de texto seria necessário a leitura real
 * do texto e a explicação para o usuário entender como chegou a
 * resposta" — e "apenas adicione, mas não retire o conceito essencial
 * e os outros modelos que estão"): a aula-amostra ganhou duas seções
 * novas, ANTES da explicação — "Leitura real do texto" (o editorial
 * completo, reutilizado da Q1) e "Como cheguei à resposta" (os 3
 * passos da Q1, gabarito B). Nada do modelo foi retirado.
 * ÁUDIOS DAS DUAS SEÇÕES (09/12/2026, aprovado por ele: "Aria lê o
 * texto e o palhaço explicação"): a leitura é lida pela Aria
 * (`aula-par1-leitura-texto-voz-aria.mp3`, 3min12s) e a explicação é
 * do palhaço (`aula-par1-explicacao-como-cheguei-voz-palhaco.mp3`,
 * 50s). Cada seção tem o seu botão de áudio; a leitura não usa a
 * troca de voz da aula inteira, porque o roteiro é diferente do da
 * explicação. Os arquivos ficam em `public/aulas/`, no mesmo padrão
 * dos áudios da amostra.
 *
 * DUAS VOZES (07/12/2026, pedido dele: "Teria como manter as duas
 * vozes?"): cada aula tem um áudio por voz, mesmo roteiro. O cartão da
 * aula tem um botão para trocar a voz e guarda a escolha no navegador.
 * Antes de escalar para as 71 aulas, decidir a hospedagem dos áudios
 * (2 arquivos por aula).
 *
 * Formato da aula (igual ao prompt-mentor aprovado em 30/11/2026):
 * 1. Conceito Essencial — curto, direto.
 * 2. Na Rota do Dia a Dia — exemplo da rotina dele (motorista de app).
 * 3. Tabela de Decisão/Resumo Visual — o que olhar para acertar.
 * 4. Alerta de Pegadinha/Erro Comum — a troca da banca.
 * Termina com EXATAMENTE 1 pergunta rápida de verificação.
 *
 * Base: só questões reais da VUNESP, verificadas (pares da Fase 1,
 * relatório piloto da formiguinha, Caderno Muse). Nada inventado.
 */
import type { DiaPlano, DeckPlano } from "./plano-vunesp";
import { FONTE_CELSO_CUNHA } from "./fonte-celso-cunha";

export type LinhaTabelaDecisao = {
  comando: string;
  procure: string;
  certa: string;
  elimine: string;
};

export type BaseBancaAula = {
  /** "Q1 — tese do autor (editorial)". */
  questao: string;
  /** "VUNESP 2025, TJ-SP Contador Judiciário Q01 (Q3777318)". */
  prova: string;
  gabarito: string;
  /** O que a banca trocou na questão. */
  troca: string;
};

export type VozAula = {
  /** "palhaco" = voz 1, a do palhaço (escolhida por ele em 05/12/2026). */
  id: "palhaco" | "aria";
  /** Rótulo do botão de troca de voz no cartão da aula. */
  rotulo: string;
  /** Caminho do áudio desta voz no app (`public/aulas/...`). */
  audio: string;
  /** Duração do áudio desta voz, conferida (ex.: "3min48s"). */
  duracaoAudio: string;
};

export type TemaAula = {
  /** "1. A função do QUE". */
  titulo: string;
  /** Conceito Essencial do tema. */
  conceito: string;
  /** Na Rota do Dia a Dia do tema. */
  diaADia: string;
  /** Tabela de Decisão do tema. */
  tabela: LinhaTabelaDecisao[];
  /** Alerta de Pegadinha do tema. */
  pegadinha: string;
};

export type LeituraTextoAula = {
  /** "Choque de realidade na Polônia". */
  titulo: string;
  /** O texto COMPLETO, como publicado — nunca resumo. */
  texto: string;
  /** "(Editorial. https://www.estadao.com.br/opiniao, 12.09.2025. Adaptado)". */
  fonte: string;
  /** Áudio da leitura do texto, voz da Aria (`public/aulas/...`). */
  audio?: string;
  /** Duração do áudio da leitura, conferida (ex.: "3min12s"). */
  duracaoAudio?: string;
  /** Voz que lê o texto: "Aria". */
  voz?: string;
};

export type PassoComoCheguei = {
  /** "Passo 1 — Leia a conclusão primeiro". */
  titulo: string;
  /** O passo, com as frases do texto que decidem a questão. */
  texto: string;
};

export type ComoChegueiAula = {
  /** "Q1, gabarito B". */
  questao: string;
  /** Os passos, em ordem, do texto até a resposta. */
  passos: PassoComoCheguei[];
  /** Frase de fechamento do caminho. */
  fechamento: string;
  /** Áudio da explicação dos passos, voz do palhaço (`public/aulas/...`). */
  audio?: string;
  /** Duração do áudio da explicação, conferida (ex.: "50s"). */
  duracaoAudio?: string;
  /** Voz que explica: "Palhaço". */
  voz?: string;
};

export type AulaVunesp = {
  id: string;
  deck: DeckPlano;
  parId: number;
  materia: string;
  assunto: string;
  /** Áudio padrão (voz do palhaço) — mantido para compatibilidade. */
  audio: string;
  /** Duração do áudio padrão, conferida (ex.: "3min48s"). */
  duracaoAudio: string;
  /** Um áudio por voz, mesmo roteiro; a 1ª é a padrão (palhaço). */
  vozes: VozAula[];
  conceito: string;
  diaADia: string;
  tabela: LinhaTabelaDecisao[];
  pegadinha: string;
  /** EXATAMENTE 1 pergunta de verificação, no fim da aula. */
  verificacao: string;
  respostaVerificacao: string;
  /** Questões reais que sustentam a aula. */
  base: BaseBancaAula[];
  fraseGravar: string;
  /**
   * Leitura real do texto (09/12/2026, pedido dele: a aula de
   * Interpretação precisa do texto real, lido na íntegra, para o
   * usuário entender como se chega à resposta). Só ADICIONA — o
   * Conceito Essencial e os demais modelos continuam intactos.
   * O texto é o mesmo da questão, reutilizado de `vunesp-fase1.ts`
   * (Par 1, Q1 original), nunca redigido nem resumido. O áudio da
   * leitura é da Aria (3min12s) e o da explicação, do palhaço (50s),
   * aprovados por ele em 09/12/2026.
   */
  leituraTexto?: LeituraTextoAula;
  /**
   * Como cheguei à resposta (09/12/2026): o caminho passo a passo
   * da questão indicada, do texto até o gabarito. Só ADICIONA.
   */
  comoCheguei?: ComoChegueiAula;
  /**
   * Aula com vários temas (a de gramática): cada tema tem as suas
   * 4 partes. Quando presente, o cartão mostra os temas; as 4 partes
   * de cima são o resumo da aula inteira.
   */
  temas?: TemaAula[];
  /** Fonte citada na aula (ex.: a gramática do Celso Cunha). */
  fonte?: string;
};

export const AULA_PAR1_INTERPRETACAO: AulaVunesp = {
  id: "aula-fase1-par1-interpretacao-tese-do-autor",
  deck: "fase1",
  parId: 1,
  materia: "Língua Portuguesa",
  assunto: "Interpretação de Textos: a tese do autor",
  audio: "/aulas/aula-par1-interpretacao-tese-do-autor.mp3",
  duracaoAudio: "3min48s",
  vozes: [
    {
      id: "palhaco",
      rotulo: "Palhaço",
      audio: "/aulas/aula-par1-interpretacao-tese-do-autor.mp3",
      duracaoAudio: "3min48s",
    },
    {
      id: "aria",
      rotulo: "Aria",
      audio: "/aulas/aula-par1-interpretacao-tese-do-autor-voz-aria.mp3",
      duracaoAudio: "3min40s",
    },
  ],
  conceito:
    "A tese do autor é a posição que o texto defende. Em um editorial, a tese está na conclusão — na última frase ou no último parágrafo. Quando a questão pergunta \"como o autor se posiciona\" ou \"o que o autor argumenta\", a resposta é a tese dele. Não é a ideia que ele citou para refutar. Regra de ouro: leia a conclusão antes de olhar as alternativas.",
  diaADia:
    "Imagine um passageiro que diz: \"Não vou de Uber hoje, vou de ônibus, porque o ônibus é mais barato.\" E depois completa: \"Mas o Uber é mais rápido e mais confortável, então vou de Uber.\" A posição dele é ir de Uber. A ideia do ônibus foi a que ele descartou. Na prova é igual: o autor apresenta a ideia predominante — que as desigualdades vêm da educação ruim — só para derrubá-la. A tese dele é outra: as desigualdades vêm das condições de nascimento. A tese é o que ele defende no fim, não o que ele citou para refutar.",
  tabela: [
    {
      comando: "\"como o autor se posiciona\" / \"o editorial posiciona-se\"",
      procure: "A CONCLUSÃO do texto",
      certa: "Repete a posição do autor",
      elimine: "A que INVERTE a posição (defende o que ele ataca, ataca o que ele defende)",
    },
    {
      comando: "\"o que o autor argumenta\" / \"a tese\"",
      procure: "A frase em que ele afirma contra a ideia predominante",
      certa: "É a tese nova",
      elimine: "A que repete a IDEIA PREDOMINANTE refutada",
    },
    {
      comando: "qualquer uma das duas",
      procure: "Quem faz a ação",
      certa: "Mantém o agente do texto",
      elimine: "A que TROCA O AGENTE (quem escala, quem sofre, quem se beneficia)",
    },
  ],
  pegadinha:
    "Dois casos reais do Par 1. Troca do agente — Q1, gabarito B: a alternativa (d) é desfavorável como a certa, mas diz que são os países-membros da Otan que escalam a violência. O texto diz que é a Rússia: \"A guerra da Rússia está escalando, não acabando.\" Se você só lê \"desfavorável\", você cai. Ideia refutada como tese — Q2, gabarito D: a alternativa (c) repete a ideia predominante — que as desigualdades resultam da educação de baixa qualidade. Mas o texto REFUTA essa ideia. A tese é que as desigualdades decorrem das condições de nascimento.",
  verificacao:
    "Sem olhar: quando o texto diz \"ao contrário da ideia predominante\", a ideia predominante é a tese do autor ou a ideia que ele derruba?",
  respostaVerificacao: "É a ideia que ele derruba. A tese é a nova.",
  base: [
    {
      questao: "Q1 — tese do autor (editorial)",
      prova: "VUNESP 2025, TJ-SP Contador Judiciário Q01 (Q3777318)",
      gabarito: "B",
      troca:
        "A alternativa (d) troca o agente: diz que os países-membros da Otan escalam a violência; o texto diz que é a Rússia.",
    },
    {
      questao: "Q2 — tese do autor (artigo)",
      prova: "VUNESP 2025, Paulínia Analista de Procuradoria Q02 (Q3775127)",
      gabarito: "D",
      troca:
        "A alternativa (c) repete a ideia predominante refutada (educação de baixa qualidade); a tese é as condições de nascimento.",
    },
  ],
  fraseGravar: "Procure a conclusão para a posição do autor; a ideia predominante refutada não é a tese dele.",
  leituraTexto: {
    titulo: "Choque de realidade na Polônia",
    texto: `Choque de realidade na Polônia
A madrugada de 10 de setembro passado foi um divisor de águas: 19 drones russos penetraram o espaço aéreo da Polônia, membro da Otan, obrigando caças poloneses e holandeses a abatê-los. Foi a primeira vez desde 1949 que aeronaves da aliança confrontaram armamentos russos em território aliado. O premiê polonês, Donald Tusk, alertou: "Foi o momento mais próximo de um conflito aberto desde a 2a Guerra Mundial". O gesto deixou claro o que está em jogo: a credibilidade da defesa coletiva no coração da ordem euro-atlântica.
Moscou acusou Varsóvia de disseminar "mitos". Mas a escala, a origem e o momento – às vésperas do exercício Zapad, na Bielorrússia, que tradicionalmente ensaia cenários de guerra contra a Otan – não deixam dúvidas: foi uma operação de sondagem. Vladimir Putin buscou testar tempo de resposta, interoperabilidade e nervos políticos da aliança, a fim de expor velhas fissuras e, sobretudo, abrir novas. A estratégia é antiga, mas eficaz: avançar por meio de provocações ambíguas, negar responsabilidade e colher inteligência e dividendos psicológicos.
A resposta não pode ser tímida nem só verbal. É preciso combinar três dimensões. Primeiro, defesa ativa: interceptar sistematicamente qualquer incursão, reforçar o policiamento aéreo e deslocar barreiras antiaéreas para o leste. Segundo, apoio ampliado à Ucrânia: negar à Rússia os "santuários" de onde partem ataques implica fornecer a Kiev arsenais de longo alcance, inteligência e meios industriais para atingir fábricas de drones e mísseis no território russo. Terceiro, clareza estratégica: a Otan precisa provar que não tolerará a criação de uma nova "zona cinzenta" em seu firmamento, riscando linhas vermelhas – ao invés de diluí-las.
A investida na Polônia foi o ensaio de um desafio maior à segurança europeia e ao sistema internacional. O episódio serve de alerta a líderes europeus que continuam a tratar suas obrigações de defesa com tibieza, ao contrário da Polônia, que leva a ameaça russa a sério. A diretora de Relações Exteriores da União Europeia enunciou a verdade da qual muitos se esquivam: "A guerra da Rússia está escalando, não acabando".
A lição é tão antiga quanto a guerra: fraqueza é um convite à agressão. Reagir com firmeza já não é escalar, é dissuadir. Armar a Ucrânia e fortalecer a integridade da Otan são a única forma de evitar que a Rússia transforme provocações em rotina, e rotinas, em guerra aberta. O teste foi feito. A hora da verdade chegou.`,
    fonte: "(Editorial. https://www.estadao.com.br/opiniao, 12.09.2025. Adaptado)",
    audio: "/aulas/aula-par1-leitura-texto-voz-aria.mp3",
    duracaoAudio: "3min12s",
    voz: "Aria",
  },
  comoCheguei: {
    questao: "Q1, gabarito B",
    passos: [
      {
        titulo: "Passo 1 — Leia a conclusão primeiro",
        texto:
          "O último parágrafo diz: \"fraqueza é um convite à agressão. Reagir com firmeza já não é escalar, é dissuadir.\" A tese é reagir com firmeza.",
      },
      {
        titulo: "Passo 2 — Localize a frase que decide",
        texto:
          "\"A guerra da Rússia está escalando, não acabando.\" Quem escala a violência é a Rússia.",
      },
      {
        titulo: "Passo 3 — Elimine a troca da banca",
        texto:
          "A alternativa errada diz que são os países-membros da Otan que escalam a violência — ela troca o agente. A certa mantém a Rússia como agente.",
      },
    ],
    fechamento:
      "Leia o texto, ache a frase da tese, e confira quem faz a ação antes de olhar as alternativas.",
    audio: "/aulas/aula-par1-explicacao-como-cheguei-voz-palhaco.mp3",
    duracaoAudio: "50s",
    voz: "Palhaço",
  },
};

/**
 * Aula de gramática — os 5 temas que mais caem (aprovada pelo senhor
 * Adeilton, 09/12/2026). Texto aprovado por ele, sem áudio ainda: o
 * áudio fica para depois da aprovação dele (mesma regra das demais
 * aulas — nada é gravado antes de ele aprovar o texto). Por isso
 * `audio` vazio e `vozes` vazio: o cartão mostra só o texto e avisa
 * que o áudio vem depois. Não é ligada a um Par (`parId: 0`): aparece
 * nos dias de gramática do plano (Semana 2 — Crase, Regência e
 * Sintaxe, 21 a 26/12/2026), ligada a Língua Portuguesa/Sintaxe.
 * `base` vazia: nenhuma questão real da VUNESP foi aprovada como
 * base desta aula — nada inventado aqui.
 */
export const AULA_GRAMATICA_5_TEMAS: AulaVunesp = {
  id: "aula-gramatica-5-temas-mais-caem",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Gramática — os 5 temas que mais caem",
  audio: "",
  duracaoAudio: "",
  vozes: [],
  conceito:
    "Os 5 temas de gramática que mais caem na VUNESP: a função do QUE, o uso da vírgula, o uso do pronome, as funções do SE e o pronome relativo QUE. Cada tema abaixo traz o conceito, o exemplo do dia a dia, a tabela de decisão e a pegadinha da banca.",
  diaADia:
    "Na rota do dia a dia, cada tema usa um exemplo da rotina: o livro que você leu, a pausa da frase, o pronome que aponta sem dizer o nome, o “vende-se” da placa e o “que” que diz qual livro é.",
  tabela: [
    {
      comando: "QUE",
      procure: "O que o “que” retoma ou liga",
      certa: "Troque por “o qual”: se der, é relativo",
      elimine: "A que confunde relativo com conjunção",
    },
    {
      comando: "VÍRGULA",
      procure: "O que a vírgula separa",
      certa: "Separa oposição, aposto e coordenadas",
      elimine: "A que separa sujeito e verbo",
    },
    {
      comando: "PRONOME",
      procure: "Se o pronome é sujeito ou objeto",
      certa: "Reto é sujeito; “o/a” é direto, “lhe” é indireto",
      elimine: "A que usa “lhe” como direto",
    },
    {
      comando: "SE",
      procure: "O verbo que vem com o “se”",
      certa: "Transitivo direto: concorda; indireto: singular",
      elimine: "A que troca apassivador por indeterminação",
    },
    {
      comando: "QUE relativo",
      procure: "Se a oração diz qual é ou só explica",
      certa: "Restritiva sem vírgula; explicativa com vírgula",
      elimine: "A que troca a vírgula",
    },
  ],
  pegadinha:
    "O “se” é o tema que mais confunde: com apassivador, o verbo concorda (“Buscam-se meios”); com indeterminação, fica no singular (“Precisa-se de ajuda”). A banca troca os dois — e troca também a vírgula do relativo e o “lhe” do pronome.",
  verificacao:
    "“Precisa-se de funcionários” — o “se” é: A) Apassivador B) Índice de indeterminação do sujeito C) Reflexivo D) Recíproco",
  respostaVerificacao:
    "B — Índice de indeterminação do sujeito. O verbo “precisar” é transitivo indireto (“precisa-se DE funcionários”), então o “se” indetermina o sujeito e o verbo fica no singular.",
  base: [],
  fraseGravar:
    "QUE — VÍRGULA — PRONOME — SE — RELATIVO: a banca cobra o que liga, o que separa e o que concorda.",
  fonte: FONTE_CELSO_CUNHA,
  temas: [
    {
      titulo: "1. A função do QUE",
      conceito:
        "O “que” muda de função conforme o que ele faz na frase: pode ser pronome relativo, conjunção integrante ou pronome interrogativo. Para descobrir qual é, olhe o que vem antes dele e o que ele liga.",
      diaADia:
        "No dia a dia você usa os três sem perceber: “o livro que eu li” — o “que” retoma o livro; “disse que vem” — o “que” liga o verbo “disse” à outra oração; “que dia é hoje?” — o “que” pergunta.",
      tabela: [
        {
          comando: "O “que” retoma um nome antes dele",
          procure: "Troque por “o qual / a qual”",
          certa: "Se der certo, é pronome relativo",
          elimine: "Se não der, não é relativo",
        },
        {
          comando: "O “que” liga um verbo a outra oração",
          procure: "Veja se ele retoma algum nome",
          certa: "Se não retoma nome, é conjunção integrante",
          elimine: "A que diz que ele retoma um nome",
        },
        {
          comando: "O “que” pergunta (direto ou indireto)",
          procure: "Há uma pergunta na frase?",
          certa: "É pronome interrogativo",
          elimine: "A que o trata como relativo",
        },
      ],
      pegadinha:
        "A banca troca o relativo pelo integrante. Teste: se der para trocar por “o qual / a qual”, é relativo. Se não der, é conjunção. “O livro que eu li” — “o livro o qual eu li” dá certo: relativo. “Disse que vem” — “disse o qual vem” não dá: conjunção.",
    },
    {
      titulo: "2. O uso da VÍRGULA",
      conceito:
        "A vírgula marca pausa e separação, mas nunca separa o que não pode separar: sujeito do verbo, verbo do objeto. Antes de colocar a vírgula, pergunte o que ela está separando.",
      diaADia:
        "É como respirar na frase: a vírgula marca onde a gente respira, mas não corta o que está junto. Você respira entre as ideias, não no meio do sujeito e do verbo.",
      tabela: [
        {
          comando: "Antes de “mas”, “porém”, “contudo”",
          procure: "A oposição entre as duas partes",
          certa: "Usa a vírgula",
          elimine: "A que tira a vírgula antes da oposição",
        },
        {
          comando: "Para isolar aposto e vocativo",
          procure: "O trecho que explica ou chama alguém",
          certa: "Usa a vírgula dos dois lados",
          elimine: "A que deixa o aposto sem vírgula",
        },
        {
          comando: "Para separar orações coordenadas",
          procure: "Duas orações ligadas sem conjunção",
          certa: "Usa a vírgula",
          elimine: "A que junta tudo sem pausa",
        },
        {
          comando: "Entre sujeito e verbo, ou entre verbo e objeto",
          procure: "Quem faz a ação e o verbo",
          certa: "NÃO usa vírgula",
          elimine: "A que separa sujeito e verbo — o erro mais cobrado",
        },
      ],
      pegadinha:
        "Vírgula entre sujeito e verbo é o erro que a VUNESP mais cobra. Se o sujeito é longo, a banca coloca a vírgula para confundir — não caia. E antes de “que” relativo restritivo não vai vírgula: “o livro que eu li”, sem vírgula.",
    },
    {
      titulo: "3. O uso do PRONOME",
      conceito:
        "O pronome retoma ou aponta sem dizer o nome. O pessoal do caso reto é sujeito (eu, tu, ele, nós, vós, eles); o oblíquo é objeto: direto (me, te, o, a, nos, vos, os, as) e indireto (me, te, lhe, nos, vos, lhes).",
      diaADia:
        "É como apontar para alguém sem dizer o nome: “ele chegou”, “vi-o ontem”. Antes de escolher o pronome, pergunte: ele é sujeito ou é objeto? E, se é objeto, o verbo pede objeto direto ou indireto?",
      tabela: [
        {
          comando: "O pronome é sujeito",
          procure: "Quem faz a ação",
          certa: "Caso reto: eu, tu, ele, nós, vós, eles",
          elimine: "A que usa oblíquo como sujeito (“para mim fazer” — o certo é “para eu fazer”)",
        },
        {
          comando: "O pronome é objeto direto",
          procure: "O verbo sem preposição",
          certa: "me, te, o, a, nos, vos, os, as",
          elimine: "A que usa “lhe” como direto",
        },
        {
          comando: "O pronome é objeto indireto",
          procure: "O verbo com preposição (a, para)",
          certa: "me, te, lhe, nos, vos, lhes",
          elimine: "A que usa “o” como indireto",
        },
      ],
      pegadinha:
        "“Lhe” é indireto, nunca direto. “Vi-lhe” está errado; o certo é “vi-o”. A banca troca os dois: quando o verbo pede objeto direto, o pronome é “o/a”; quando pede indireto, é “lhe”.",
    },
    {
      titulo: "4. As funções do SE",
      conceito:
        "O “se” tem 4 funções principais: apassivador, índice de indeterminação do sujeito, reflexivo e recíproco. Para descobrir qual é, olhe o verbo que vem com ele e quem faz a ação.",
      diaADia:
        "É como o “se” da placa “vende-se casa” — ninguém sabe quem vende — e de “eles se abraçaram” — um abraçou o outro. O mesmo “se”, quatro trabalhos diferentes.",
      tabela: [
        {
          comando: "Verbo transitivo direto + sujeito",
          procure: "O sujeito da frase",
          certa: "Apassivador — o verbo concorda com o sujeito: “Buscam-se meios”",
          elimine: "A que deixa o verbo no singular (“Busca-se meios”)",
        },
        {
          comando: "Verbo intransitivo ou transitivo indireto",
          procure: "Se há preposição depois do verbo",
          certa: "Índice de indeterminação — o verbo fica no singular: “Precisa-se de ajuda”",
          elimine: "A que concorda o verbo (“Precisam-se de ajuda”)",
        },
        {
          comando: "A ação volta para quem faz",
          procure: "Quem faz e quem recebe são a mesma pessoa",
          certa: "Reflexivo: “ele se machucou”",
          elimine: "A que diz que é apassivador",
        },
        {
          comando: "A ação é de um para o outro",
          procure: "Duas pessoas fazendo uma na outra",
          certa: "Recíproco: “eles se abraçaram”",
          elimine: "A que diz que é reflexivo",
        },
      ],
      pegadinha:
        "Com apassivador, o verbo concorda (“Buscam-se meios”); com indeterminação, fica no singular (“Precisa-se de ajuda”). A banca troca os dois: ela põe o verbo no singular onde devia concordar, ou concorda onde devia ficar no singular.",
    },
    {
      titulo: "5. O pronome relativo QUE",
      conceito:
        "O “que” relativo retoma um nome anterior e liga uma oração que explica ou restringe esse nome. Ele é o nome: em “o livro que eu li”, o “que” é o livro.",
      diaADia:
        "“O livro que eu li” — o “que” é o livro, e a oração diz qual livro é. Se a oração só dá uma informação a mais sobre um livro que você já sabe qual é, ela vem entre vírgulas.",
      tabela: [
        {
          comando: "A oração diz qual é o nome",
          procure: "Tire a oração e veja se o sentido muda",
          certa: "Restritiva, sem vírgula: “o livro que eu li”",
          elimine: "A que põe vírgula na restritiva",
        },
        {
          comando: "A oração só dá uma informação a mais",
          procure: "Tire a oração e veja se o sentido fica igual",
          certa: "Explicativa, com vírgula: “o livro, que eu li ontem, é bom”",
          elimine: "A que tira a vírgula da explicativa",
        },
      ],
      pegadinha:
        "Se tirar a oração e o sentido mudar, é restritiva, sem vírgula. Se o sentido ficar igual, é explicativa, com vírgula. A banca troca só a vírgula — e a classificação muda junto.",
    },
  ],
};

/** Só a amostra, por enquanto — as demais aulas só depois da aprovação. */
export const AULAS_VUNESP: AulaVunesp[] = [AULA_PAR1_INTERPRETACAO, AULA_GRAMATICA_5_TEMAS];

export function aulaDoPar(deck: DeckPlano, parId: number): AulaVunesp | undefined {
  return AULAS_VUNESP.find((a) => a.deck === deck && a.parId === parId);
}

/** A aula do dia do plano, quando o dia tem um par com aula. */
export function aulaDoDia(dia: DiaPlano): AulaVunesp | undefined {
  for (const ref of dia.pares ?? []) {
    const aula = aulaDoPar(ref.deck, ref.parId);
    if (aula) return aula;
  }
  return undefined;
}

/**
 * A aula de gramática do dia, quando o dia é de Língua Portuguesa da
 * Semana 2 — Crase, Regência e Sintaxe (21 a 26/12/2026, Pares 9 a 16
 * e revisão de Crase e regência). Dia de descanso não tem aula.
 */
export function aulaGramaticaDoDia(dia: DiaPlano): AulaVunesp | undefined {
  if (dia.tipo === "descanso") return undefined;
  if (dia.semana !== 2) return undefined;
  if (dia.materia !== "Língua Portuguesa") return undefined;
  return AULA_GRAMATICA_5_TEMAS;
}

/**
 * A aula que aparece primeiro na tela Hoje, antes dos blocos: a do dia,
 * quando o dia tem uma; a de gramática, nos dias de gramática; senão,
 * a primeira aula (a amostra). Decisão do dono, 07/12/2026 ("Coloca a
 * aula primeiro"). Enquanto só houver a amostra, ela abre todos os dias
 * de estudo — a aula explica o assunto e as questões vêm depois.
 */
export function aulaPrimeiro(dia: DiaPlano): AulaVunesp | undefined {
  return aulaGramaticaDoDia(dia) ?? aulaDoDia(dia) ?? AULAS_VUNESP[0];
}
