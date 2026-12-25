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
 * LOTE DE 11/12/2026 (ordem do dono: "Empurra tudo isso para o
 * aplicativo"): 8 aulas novas com texto + áudio da Ária, ligadas ao
 * dia do assunto por regra de data (`aulaEspecificaDoDia`) —
 * Improbidade arts. 9º e 11 (11/12), Crase (12/12), Significação
 * Contextual (15–17/12), Noções Gerais (18/12), Concordância nominal
 * APROFUNDADA (23/12, padrão dele: 2 questões de provas diferentes —
 * eram 3, ele reduziu na mesma noite porque o áudio ficou longo
 * demais para o volante; mapa alternativa por alternativa — um tema
 * por questão), Morfologia (24/12), Sintaxe (25/12) e Concordância (26/12). Nos
 * dias reivindicados, a aula específica aparece no lugar da de
 * gramática; a de gramática mantém 21 e 22/12. Os MP3s ficam em
 * `public/aulas/` (upload web do GitHub, como os da amostra).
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

/**
 * Aula de Improbidade Administrativa — arts. 9º e 11 da Lei 8.429/92,
 * do dia 11/12/2026 do plano (Aquecimento — Improbidade), com o art. 11
 * descrito primeiro pela conduta e só depois pela classificação.
 * Áudio da Ária, 5min46s. Base: questões reais da VUNESP, TJ-SP
 * Escrevente, 2023–2025, do piloto do trabalho de formiguinha
 * (10 questões conferidas; 6 identificadas abaixo).
 */
export const AULA_IMPROBIDADE_ARTS_9_E_11: AulaVunesp = {
  id: "aula-improbidade-arts-9-e-11",
  deck: "fase1",
  parId: 0,
  materia: "Direito Administrativo",
  assunto: "Improbidade Administrativa — arts. 9º e 11",
  audio: "/aulas/aula-improbidade-arts-9-e-11-voz-aria.mp3",
  duracaoAudio: "5min46s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/aula-improbidade-arts-9-e-11-voz-aria.mp3", duracaoAudio: "5min46s" }],
  conceito: "Improbidade é o ato desonesto do agente público, ou de quem se beneficia dele, contra a administração pública. A Lei 8.429/92 separa em três tipos, e cada tipo tem o seu artigo: • Art. 9º — enriquecimento ilícito: o agente fica mais rico com uma vantagem indevida por causa do cargo. • Art. 10 — lesão ao erário: prejuízo ao dinheiro público, ao cofre público. • Art. 11 — primeiro a conduta, depois o nome: a ação ou omissão dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade — por exemplo, deixar de prestar contas quando obrigado a fazê-lo, tendo condições para isso, com vistas a ocultar irregularidades (inciso VI). Essa conduta é o ato que atenta contra os princípios da administração pública. Os dois requisitos do art. 11 que a banca cobra: dolo com fim de obter proveito ou benefício indevido (§ 1º) e lesividade relevante ao bem jurídico tutelado (§ 4º). E o art. 11 não exige dano ao erário nem enriquecimento ilícito — quem exige dano ou enriquecimento no art. 11 está errado.",
  diaADia: "• Enriquecimento ilícito, art. 9º — Tício e Mévio: Tício, prefeito municipal, em colaboração com Mévio, sócio de uma empresa privada, promoveu o enriquecimento ilícito de Mévio, em detrimento do patrimônio do município. A conduta é permitir, facilitar ou concorrer para que um terceiro se enriqueça ilicitamente. Tício enriqueceu Mévio — e Mévio responde, mesmo sendo particular. (Q2176746, VUNESP 2023, gabarito D.) • Lesão ao erário, art. 10 — Construções Rápidas Ltda.: a empresa Construções Rápidas Ltda. superfaturava as obras, com dano ao erário confirmado. O dinheiro público sumia no superfaturamento. O erário, que é o cofre público, foi lesado. (Q3769019, VUNESP 2025.) • Ato contra os princípios, art. 11 — primeiro a conduta: o agente deixou de prestar contas quando era obrigado a prestar, tendo condições para isso, para ocultar irregularidades. Primeiro vem a conduta, depois o nome: ele deixou de prestar contas — isso é o ato contra os princípios. Esse exemplo caiu na reaplicação de 2024, no art. 11, inciso VI (Q3252525, gabarito E).",
  tabela: [
    { comando: "Qual é o ato?", procure: "O que aconteceu com o dinheiro", certa: "Tício enriqueceu Mévio com vantagem indevida: art. 9º", elimine: "A que cita art. 10 ou 11 para o mesmo fato" },
    { comando: "Houve prejuízo ao cofre?", procure: "O dinheiro público sumiu", certa: "A Construções Rápidas superfaturava: art. 10", elimine: "A que chama de enriquecimento (9º)" },
    { comando: "O agente deixou de prestar contas quando obrigado?", procure: "A conduta: deixar de prestar contas, com dolo, para ocultar irregularidades", certa: "É o ato contra os princípios, art. 11, inciso VI", elimine: "A que exige prejuízo ou enriquecimento para haver improbidade no art. 11" },
    { comando: "A alternativa diz \"não poderá\"?", procure: "Quem é o sujeito: Maria, Mévio, a pessoa jurídica", certa: "Maria é agente público; Mévio responde; a empresa pode ser responsabilizada", elimine: "A que diz \"não poderá\" para quem pode, ou \"apenas quem ocupa cargo\"" },
  ],
  pegadinha: "O comando não inverte neste assunto. Nas 10 questões contadas, o comando pede a alternativa correta em 10 de 10. O senhor não precisa caçar pegadinha no comando — a pegadinha está toda nas alternativas. Troca nº 1 — inversão de uma palavra (8 de 10 questões, 15 de 40 erradas). A banca pega a alternativa certa e troca uma palavrinha, e a frase vira o contrário. A palavra mais trocada é o \"não poderá\": 6 vezes, em 3 questões. A banca pega a pessoa que PODE ser responsabilizada e escreve que ela NÃO PODE. Exemplo real, 2023 (Q2176746): a certa diz que o Mévio praticou ato do art. 9º. A errada diz que o Mévio não poderá ser responsabilizado, porque só os agentes públicos respondem. Errado: o particular que se beneficia, ou que induz o ato, também responde (art. 3º). Outras inversões contadas: \"não praticou\" (Q3252525), \"desconsiderar\" (Q3769019), \"incompatível\" (Q3174070). Troca nº 2 — classificação, o artigo (3 questões, 5 erradas). O fato é o mesmo, só muda o artigo: enriquecimento (9º) vira lesão (10) ou princípios (11). Troca nº 3 — número ou prazo (4 questões, 6 erradas). Sempre um número próximo do certo: a suspensão é de 12 anos e a errada troca 12 por 14 (Q3769021, 2025); a prescrição é de 8 anos e a errada troca 8 por 5 ou por 10; a multa civil pode ser aumentada até o dobro e a errada diz que deve ser 10 vezes a remuneração. Confira o número exato. No art. 11, a banca cobra os requisitos — e as sanções são só duas. Dolo, fim de proveito indevido (§ 1º) e lesividade relevante (§ 4º); não precisa de dano nem de enriquecimento. E as sanções do art. 11 são só multa civil de até 24 vezes a remuneração e proibição de contratar por até 4 anos — sem perda da função pública e sem suspensão dos direitos políticos (diferente dos arts. 9º e 10). Quem é o sujeito — os personagens da banca. Maria, dirigente de OSC que recebe recurso público, é agente público (art. 1º, § 7º — Q3769020, 2025). Mévio, particular que se beneficia, responde (art. 3º — Q2176746, 2023). A pessoa jurídica pode ser responsabilizada (Construções Rápidas Ltda. — Q3769019, 2025). \"Só agente público de cargo\" é troca repetida. E na prescrição (Q3174069, 2024), a banca apaga a distinção entre Narciso (agente) e Cícero (particular) e aplica uma regra só aos dois — não caia: cada um tem o seu ponto inicial de contagem.",
  verificacao: "Tício, prefeito, promoveu o enriquecimento ilícito de Mévio, sócio de uma empresa privada. O ato é do artigo 9º, do artigo 10 ou do artigo 11?",
  respostaVerificacao: "artigo 9º, enriquecimento ilícito. Se fosse um prejuízo ao cofre público, seria o 10. Se fosse a recusa em prestar contas, seria o 11.",
  base: [
    { questao: "Q3769021 — art. 9º e sanções do art. 12, I", prova: "VUNESP 2025, TJ-SP Escrevente", gabarito: "A", troca: "Decide o art. 9º, com as sanções do art. 12, I. Troca da banca: classificação (art. 9º → 10 e 11) e número (suspensão/proibição de 12 → 14 anos; base da multa \"valor do acréscimo\" → \"valor do dano\")." },
    { questao: "Q3252525 — art. 11, VI, com o art. 11, § 1º", prova: "VUNESP 2024 (reaplicação), TJ-SP Escrevente", gabarito: "E", troca: "Decide o art. 11, VI, com o art. 11, § 1º. Troca da banca: classificação (art. 11 → 10), \"praticou\" → \"não praticou\" e \"dolosa\" por \"culposa\"." },
    { questao: "Q2176746 — art. 9º, caput, com o art. 3º, § 2º", prova: "VUNESP 2023, TJ-SP Escrevente", gabarito: "D", troca: "Decide o art. 9º, caput, com o art. 3º, § 2º. Troca da banca: \"poderá\" → \"não poderá ser responsabilizado\" + \"apenas agentes públicos\"; troca o sujeito e a conduta (Tício / \"receber vantagem\" no lugar de Mévio / \"permitir que terceiro se enriqueça\")." },
    { questao: "Q3769020 — art. 1º, § 7º: Maria, dirigente de OSC, é agente público", prova: "VUNESP 2025, TJ-SP Escrevente", gabarito: "B", troca: "Decide o art. 1º, § 7º: Maria, dirigente de OSC, é agente público. Troca da banca: \"pode\" → \"não poderá ser considerado agente público\" + \"apenas Maria\" / \"restrita a quem ocupa cargo\"." },
    { questao: "Q3769019 — art. 12, § 3º: sanções à Construções Rápidas Ltda.", prova: "VUNESP 2025, TJ-SP Escrevente", gabarito: "D", troca: "Decide o art. 12, § 3º: na fixação das sanções à Construções Rápidas Ltda., o juiz deve considerar os efeitos econômicos e sociais. Troca da banca: \"considerar\" → \"desconsiderar\" e \"poderá\" → \"não poderá ser responsabilizada\"." },
    { questao: "Q3174069 — arts. 7º e 8º (prescrição): Narciso e Cícero", prova: "VUNESP 2024, TJ-SP Escrevente", gabarito: "E", troca: "Decide os arts. 7º e 8º (prescrição): Narciso, agente, e Cícero, particular, têm pontos iniciais diferentes. Troca da banca: número (8 → 5 anos e 8 → 10 anos), ponto inicial trocado e a distinção entre Narciso e Cícero apagada." },
  ],
  fraseGravar: "\"O nono enriquece, o décimo lesa, o décimo primeiro fere os princípios.\" E o alerta da banca: onde estiver \"não poderá\", \"não praticou\", \"desconsiderar\" ou \"incompatível\", desconfie, porque a banca trocou a palavra, o número e o artigo.",
};

/**
 * Aula de Crase — Língua Portuguesa, Top 7, 5º lugar (17 questões em
 * 15 provas: direta 7, regência mascarada 3, outro assunto 1,
 * lacunas 6), do dia 12/12/2026 do plano (Aquecimento — Crase).
 * Áudio da Ária, 3min50s. Base: contagem verificada no app
 * (`leis-resumidas.ts`); regra com fonte na gramática do Celso Cunha.
 */
export const AULA_CRASE: AulaVunesp = {
  id: "aula-crase",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Crase",
  audio: "/aulas/aula-crase-voz-aria.mp3",
  duracaoAudio: "3min50s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/aula-crase-voz-aria.mp3", duracaoAudio: "3min50s" }],
  conceito: "Crase é a fusão da preposição \"a\" com o artigo \"a\" (ou \"as\"): a + a = à. Só há crase quando duas coisas acontecem juntas: o verbo (ou o nome) pede \"a\" e a palavra seguinte aceita o artigo \"a\". O teste é trocar a palavra por \"este\": se ficar \"a este\", é \"àquele\" — com crase. Se ficar só \"este\", sem o \"a\", não há crase. \"À ele\" e \"à ela\" estão sempre errados. Pronome pessoal (ele, ela) não aceita artigo, então não há crase antes dele.",
  diaADia: "• \"à procura de emprego... ônus à Nação\" — 2023, Q10, gabarito B. O verbo pede \"a\" (\"à procura\") e \"Nação\" aceita artigo (\"à Nação\"). Crase certa. • \"rendeu-se à atuação impecável\" — Analista 2025, Q10, gabarito E. \"Render-se a\" pede \"a\", e \"atuação\" aceita artigo. Crase certa. • \"pessoa que o esconde\" — 2021, Q04, gabarito A. Questão de substituição: a troca mantém a crase porque a regência não muda. • \"luso-japonesa… à … sino-brasileiro\" — 08/09/2024, Q24, gabarito C. A crase está no meio da comparação: \"similar à\". • \"cioso da atuação\" — reaplicação 2024, Q24, gabarito B. Crase mascarada em regência: o enunciado não fala \"crase\", mas a alternativa traz \"à\" — e o senhor tem que julgar pela regência do verbo. • \"À ele\" — errado sempre. O certo é \"a ele\", sem crase.",
  tabela: [
    { comando: "Há crase ou não?", procure: "O verbo pede \"a\"?", certa: "Pede \"a\" e a palavra aceita artigo: \"à\"", elimine: "A que põe crase onde o verbo não pede \"a\"" },
    { comando: "É \"aquele / aquela / aquilo\"?", procure: "Troque por \"este\": ficou \"a este\"?", certa: "\"àquele / àquela / àquilo\"", elimine: "\"a aquele\" sem crase, quando o verbo pede \"a\"" },
    { comando: "O \"à\" aparece sem \"crase\" no enunciado?", procure: "É regência mascarada", certa: "Julgue pela regência do verbo", elimine: "A que ignora a regência e chuta pelo som" },
    { comando: "É lacuna (a / à)?", procure: "Complete com o que a regência pede", certa: "\"a\" ou \"à\", conforme o verbo", elimine: "A que troca \"a\" por \"à\" sem o verbo pedir" },
  ],
  pegadinha: "Crase = 17 em 15 provas. A divisão contada: direta 7, regência mascarada 3, outro assunto 1, lacunas 6. A banca mascara a crase em regência. Em 3 questões, o enunciado não fala \"crase\" — o \"à\" aparece só nas alternativas, e o senhor tem que julgar pela regência do verbo (\"cioso da atuação\", reaplicação 2024, Q24). Se o senhor procurar a palavra \"crase\" no enunciado, não vai achar — e perde a questão. As lacunas contam. Em 6 das 17, a questão é preencher a lacuna com \"a\" ou \"à\" (2018 Q19; 2021 Q06 e Q23; 08/09/2024 Q18; reaplicação 2024 Q20; 2025 Q02). Lacuna não é outro assunto: é crase do mesmo jeito. \"À ele\" e \"à ela\" sempre errados. Se a alternativa traz crase antes de pronome pessoal, elimine na hora.",
  verificacao: "Na frase \"Vou à ele amanhã\", a crase está certa ou errada?",
  respostaVerificacao: "errada. Nunca há crase antes de pronome pessoal (ele, ela). O certo é \"Vou a ele amanhã\".",
  base: [
    { questao: "Q04 — crase direta", prova: "VUNESP 2021 Q04", gabarito: "A", troca: "Direta — substituição, \"pessoa que o esconde\"." },
    { questao: "Q10 — crase direta", prova: "VUNESP 2023 Q10", gabarito: "B", troca: "Direta — \"à procura de emprego... ônus à Nação\"." },
    { questao: "Q10 — crase direta", prova: "VUNESP 2025, Analista Q10", gabarito: "E", troca: "Direta — \"rendeu-se à atuação impecável...\"." },
    { questao: "Q24 — crase direta", prova: "VUNESP 08/09/2024 Q24", gabarito: "C", troca: "Direta — \"luso-japonesa… à … sino-brasileiro\", \"similar à\"." },
    { questao: "Crase direta — + 3 diretas não identificadas", prova: "Contagem do app (leis-resumidas.ts)", gabarito: "—", troca: "Direta: 3 questões da contagem do app, não identificadas individualmente." },
    { questao: "Q24 — crase mascarada em regência", prova: "VUNESP 2024 (reaplicação) Q24", gabarito: "B", troca: "Regência mascarada — \"cioso da atuação\"." },
    { questao: "Q12 — crase mascarada em regência", prova: "VUNESP 2024, Assistente Q12", gabarito: "E", troca: "Regência mascarada." },
    { questao: "Q12 — crase mascarada em regência", prova: "VUNESP 2024, Psicólogo Q12", gabarito: "E", troca: "Regência mascarada." },
    { questao: "Q23 — crase em outro assunto", prova: "VUNESP 2023 Q23", gabarito: "B", troca: "Outro assunto — \"às princesas\"." },
    { questao: "Q19 — lacuna a/à", prova: "VUNESP 2018 Q19", gabarito: "A", troca: "Lacunas a/à." },
    { questao: "Q06 — lacuna a/à", prova: "VUNESP 2021 Q06", gabarito: "C", troca: "Lacunas a/à." },
    { questao: "Q23 — lacuna a/à", prova: "VUNESP 2021 Q23", gabarito: "D", troca: "Lacunas a/à." },
    { questao: "Q18 — lacuna a/à", prova: "VUNESP 08/09/2024 Q18", gabarito: "D", troca: "Lacunas a/à." },
    { questao: "Q20 — lacuna a/à", prova: "VUNESP 2024 (reaplicação) Q20", gabarito: "A", troca: "Lacunas a/à." },
    { questao: "Q02 — lacuna a/à", prova: "VUNESP 2025 Q02", gabarito: "B", troca: "Lacunas a/à — \"à qual … a milhões de pessoas … às\"." },
  ],
  fraseGravar: "Se o verbo pede 'a', o 'aquele' vira 'àquele'.",
  fonte: FONTE_CELSO_CUNHA,
};

/**
 * Aula de Significação Contextual de Palavras e Expressões —
 * Língua Portuguesa, Top 7, 3º lugar: 29 questões em 9 provas
 * (27 identificadas). Semana 1 do plano (14–20/12/2026), foco
 * "Interpretação e Significação". Áudio da Ária, 7min25s.
 */
export const AULA_SIGNIFICACAO_CONTEXTUAL: AulaVunesp = {
  id: "aula-significacao-contextual",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Significação Contextual de Palavras e Expressões",
  audio: "/aulas/aula-significacao-contextual-voz-aria.mp3",
  duracaoAudio: "7min25s",
  vozes: [
    {
      id: "aria",
      rotulo: "Aria",
      audio: "/aulas/aula-significacao-contextual-voz-aria.mp3",
      duracaoAudio: "7min25s",
    },
  ],
  conceito: "Significação contextual é o sentido da palavra no contexto, isto é, dentro da frase e do texto em que ela aparece. A mesma palavra pode ter mais de um sentido — e a banca pergunta qual é o sentido naquele texto. São quatro pedidos, e só quatro: • Sinônimo: a palavra com o mesmo sentido no contexto. Não é o sinônimo do dicionário — é o que mantém o sentido naquela frase. • Antônimo: a palavra com o sentido contrário no contexto. • Sentido figurado: a palavra usada fora do sentido próprio, em sentido figurado. \"Laços históricos\" não são laços de corda — são vínculos. \"Um cometa\" não é o astro — é a imagem de alguém que aparece e some depressa. • Substituição: trocar a palavra (ou a sequência de palavras) por outra sem mudar o sentido da frase. Se a troca muda o sentido, a alternativa está errada. O teste é sempre o mesmo: leia a palavra dentro da frase, diga o sentido dela naquela frase com as suas palavras e só depois olhe as alternativas. Quem olha as alternativas primeiro cai no parecido.",
  diaADia: "• \"prolixo\" — antônimo — 08/09/2024, Q01, gabarito B. \"Prolixo\" é quem fala ou escreve demais, com palavras sobrando. O antônimo certo é o sentido contrário: conciso, breve, direto. • \"hodierno\" — antônimo — reaplicação 2024, Q22, gabarito E. \"Hodierno\" quer dizer \"de hoje\", \"atual\". O antônimo certo é o sentido contrário: antigo, do passado. • \"compassiva\" — antônimo — 2025, Q08, gabarito C. \"Compassiva\" é quem tem compaixão, quem se comove com o sofrimento do outro. O antônimo certo é o sentido contrário: insensível, sem compaixão. • \"robustos\" × \"mofinos\" — antonímia — Analista 2025, Q05, gabarito A. \"Robusto\" é forte, corpulento; \"mofino\" é franzino, mirrado. São sentidos contrários — um antônimo do outro. • \"laços históricos\" — sentido figurado — 08/09/2024, Q07, gabarito E. \"Laços\" aqui não são nós de fita: são vínculos, ligações entre povos, entre países. • \"um cometa\" — sentido figurado — 2025, Q12, gabarito A. \"Cometa\" aqui não é o astro: é a imagem de algo — ou de alguém — que passa depressa e some. • \"somente; bem além; limitada\" — substituição em sequência — 2018, Q16, gabarito B. Três palavras substituídas de uma vez, na ordem: cada substituto tem de preservar o sentido no contexto, e um só elemento trocado derruba a sequência inteira. • \"liberto e expandidos\" — antônimos — 2018, Q21, gabarito B. Dois antônimos pedidos de uma vez: o certo é o par de sentidos contrários. • \"devido à\" — substituição — Oficial 2024, Q06, gabarito B. A troca certa é a que mantém o sentido da frase — a que muda o sentido, mesmo que pareça parecida, está errada.",
  tabela: [
    {
      comando: "O sinônimo no contexto",
      procure: "O sentido da palavra naquela frase",
      certa: "A que mantém o sentido no contexto",
      elimine: "A que é sinônima no dicionário, mas muda o sentido na frase",
    },
    {
      comando: "O antônimo",
      procure: "O sentido contrário no contexto",
      certa: "O sentido oposto ao da palavra na frase",
      elimine: "A que é só diferente, sem ser o contrário",
    },
    {
      comando: "O sentido figurado",
      procure: "A palavra fora do sentido próprio",
      certa: "A que explica a imagem (vínculo, passagem rápida)",
      elimine: "A que lê a palavra ao pé da letra",
    },
    {
      comando: "A substituição",
      procure: "Trocar sem mudar o sentido",
      certa: "A que preserva o sentido da frase inteira",
      elimine: "A que troca um elemento e muda o sentido",
    },
    {
      comando: "A substituição em sequência (\"respectivamente\")",
      procure: "Testar cada termo na ordem",
      certa: "Todos os substitutos certos, na ordem certa",
      elimine: "A que acerta dois e erra um — a sequência inteira cai",
    },
  ],
  pegadinha: "Significação = 29 em 9 provas, 3º lugar do Top 7 de Português. A divisão contada das 27 identificadas: sentido figurado 7, sinônimos 5, antônimos 5, significados e sentidos 5, substituição 2, reescrita 1, denotação e conotação 1, figuras de linguagem 1. O sentido figurado é o pedido mais frequente — 7 das 27. A pegadinha é o parecido. O resumo verificado do assunto diz: \"o sinônimo, o antônimo ou o sentido figurado certo — a pegadinha troca por outro parecido\". A alternativa errada não é absurda: é uma palavra parecida, quase certa, que muda o sentido. É por isso que o teste é dizer o sentido com as suas palavras antes de olhar as alternativas. O padrão da banca vale aqui também. Enunciado curto, comando direto, 5 alternativas; os 4 distratores trocam UM elemento (número, ator, conectivo, palavra, prazo). Na substituição em sequência, a troca de UM elemento derruba a sequência inteira — não adianta acertar dois de três. Cuidado com o sentido fora do contexto. O sinônimo do dicionário nem sempre é o sinônimo do contexto. A banca pergunta o sentido naquela frase — e é a frase que decide, não o dicionário. Faltam 2 questões na base. A contagem do app lista 27 questões identificadas e o total é 29. As duas candidatas (reaplicação 2024 Q19 e 08/09/2024 Q14) não estão verificadas e não entram nesta aula.",
  verificacao: "A palavra \"hodierno\" (reaplicação 2024, Q22, gabarito E) quer dizer \"de hoje\", \"atual\". O antônimo certo dela tem o sentido de \"antigo, do passado\" ou de \"de hoje, atual\"?",
  respostaVerificacao: "\"antigo, do passado\". Antônimo é o sentido contrário: \"hodierno\" é \"de hoje\", então o antônimo é o que é antigo, do passado.",
  base: [
    {
      questao: "Q16 — substituição",
      prova: "VUNESP 2018 Q16",
      gabarito: "B",
      troca: "Substituição, \"somente; bem além; limitada\".",
    },
    {
      questao: "Q18 — sentido figurado",
      prova: "VUNESP 2018 Q18",
      gabarito: "D",
      troca: "Sentido figurado.",
    },
    {
      questao: "Q21 — antônimos",
      prova: "VUNESP 2018 Q21",
      gabarito: "B",
      troca: "Antônimos, \"liberto e expandidos\".",
    },
    {
      questao: "Q10 — sinônimos",
      prova: "VUNESP 2021 Q10",
      gabarito: "B",
      troca: "Sinônimos.",
    },
    {
      questao: "Q14 — sentido figurado",
      prova: "VUNESP 2021 Q14",
      gabarito: "B",
      troca: "Sentido figurado.",
    },
    {
      questao: "Q06 — sinônimos",
      prova: "VUNESP 2023 Q06",
      gabarito: "D",
      troca: "Sinônimos.",
    },
    {
      questao: "Q21 — sentido figurado",
      prova: "VUNESP 2023 Q21",
      gabarito: "E",
      troca: "Sentido figurado.",
    },
    {
      questao: "Q01 — antônimo",
      prova: "VUNESP 08/09/2024 Q01",
      gabarito: "B",
      troca: "Antônimo, \"prolixo\".",
    },
    {
      questao: "Q07 — sentido figurado",
      prova: "VUNESP 08/09/2024 Q07",
      gabarito: "E",
      troca: "Sentido figurado, \"laços históricos\".",
    },
    {
      questao: "Q09 — significados",
      prova: "VUNESP 08/09/2024 Q09",
      gabarito: "B",
      troca: "Significados.",
    },
    {
      questao: "Q20 — significados",
      prova: "VUNESP 08/09/2024 Q20",
      gabarito: "E",
      troca: "Significados.",
    },
    {
      questao: "Q04 — significados",
      prova: "VUNESP Reaplicação 2024 Q04",
      gabarito: "A",
      troca: "Significados.",
    },
    {
      questao: "Q05 — sentido figurado",
      prova: "VUNESP Reaplicação 2024 Q05",
      gabarito: "D",
      troca: "Sentido figurado.",
    },
    {
      questao: "Q15 — significados",
      prova: "VUNESP Reaplicação 2024 Q15",
      gabarito: "E",
      troca: "Significados.",
    },
    {
      questao: "Q22 — antônimo",
      prova: "VUNESP Reaplicação 2024 Q22",
      gabarito: "E",
      troca: "Antônimo, \"hodierno\".",
    },
    {
      questao: "Q03 — sinônimos",
      prova: "VUNESP 2025 Q03",
      gabarito: "A",
      troca: "Sinônimos.",
    },
    {
      questao: "Q08 — antônimo",
      prova: "VUNESP 2025 Q08",
      gabarito: "C",
      troca: "Antônimo, \"compassiva\".",
    },
    {
      questao: "Q12 — sentido figurado",
      prova: "VUNESP 2025 Q12",
      gabarito: "A",
      troca: "Sentido figurado, \"um cometa\".",
    },
    {
      questao: "Q13 — sinônimos",
      prova: "VUNESP 2025 Q13",
      gabarito: "D",
      troca: "Sinônimos.",
    },
    {
      questao: "Q05 — antonímia",
      prova: "VUNESP Analista 2025 Q05",
      gabarito: "A",
      troca: "Antonímia, \"robustos\" × \"mofinos\".",
    },
    {
      questao: "Q03 — sinônimos",
      prova: "VUNESP Oficial 2024 Q03",
      gabarito: "C",
      troca: "Sinônimos.",
    },
    {
      questao: "Q06 — substituição por \"devido à\"",
      prova: "VUNESP Oficial 2024 Q06",
      gabarito: "B",
      troca: "Substituição por \"devido à\".",
    },
    {
      questao: "Q09 — sentidos",
      prova: "VUNESP Oficial 2024 Q09",
      gabarito: "D",
      troca: "Sentidos.",
    },
    {
      questao: "Q10 — reescrita",
      prova: "VUNESP Oficial 2024 Q10",
      gabarito: "D",
      troca: "Reescrita.",
    },
    {
      questao: "Q14 — figuras de linguagem",
      prova: "VUNESP Oficial 2024 Q14",
      gabarito: "E",
      troca: "Figuras de linguagem.",
    },
    {
      questao: "Q18 — denotação/conotação",
      prova: "VUNESP Oficial 2024 Q18",
      gabarito: "C",
      troca: "Denotação/conotação.",
    },
    {
      questao: "Q10 — sentido figurado",
      prova: "VUNESP Psicólogo 2024 Q10",
      gabarito: "C",
      troca: "Sentido figurado.",
    },
    {
      questao: "+ 2 questões não identificadas",
      prova: "VUNESP — contagem do app",
      gabarito: "—",
      troca: "Questões da contagem do app (29 em 9 provas) ainda não identificadas — faltam 2 para as 29; as candidatas (reaplicação 2024 Q19 e 08/09/2024 Q14) não estão verificadas e não entram como questões da base.",
    },
  ],
  fraseGravar: "O sentido é o da frase, não o do dicionário — e o parecido é a pegadinha.",
  fonte: FONTE_CELSO_CUNHA,
};

/**
 * NOÇÕES GERAIS DE COMPREENSÃO E INTERPRETAÇÃO DE TEXTO — Língua
 * Portuguesa, Top 7, 6º lugar: 12 questões em 6 provas (contagem do
 * app). Plano VUNESP, Semana 1 — Língua Portuguesa I (14 a 19/12/2026,
 * foco "Interpretação e Significação"). Áudio da Ária, 6min58s.
 * Base: 12 questões contadas; 7 identificadas por critério, sem troca
 * da banca atribuída (limitação registrada na aula).
 */
export const AULA_NOCOES_GERAIS_INTERPRETACAO: AulaVunesp = {
  id: "aula-nocoes-gerais-interpretacao",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Noções Gerais de Compreensão e Interpretação de Texto",
  audio: "/aulas/aula-nocoes-gerais-interpretacao-voz-aria.mp3",
  duracaoAudio: "6min58s",
  vozes: [
    {
      id: "aria",
      rotulo: "Aria",
      audio: "/aulas/aula-nocoes-gerais-interpretacao-voz-aria.mp3",
      duracaoAudio: "6min58s",
    },
  ],
  conceito: "A ideia geral é o que o texto afirma como um todo, sem se prender a um detalhe. É o texto inteiro resumido numa frase só. O teste é este: \"Se eu tivesse que contar esse texto em uma frase, o que eu diria?\" A frase que responde isso é a ideia geral. Se a alternativa só repete um exemplo, um dado ou um parágrafo do texto, ela não é a ideia geral — é um detalhe. Ideia geral não é tese. A tese é a posição do autor (o que ele defende — assunto da aula-amostra, Par 1). A ideia geral é mais larga: é o que o texto afirma no conjunto, mesmo quando o texto não está defendendo uma posição — por exemplo, quando ele explica um conceito, como o conceito de cidadania, ou quando conta uma história, como os contos de fadas. Os pedidos aparecem como: \"o editorial enfatiza\", \"o editorial defende\", \"a ideia ratificada\", \"a opinião do autor\" e \"qual o título mais adequado\" — o título é a ideia geral em poucas palavras.",
  diaADia: "• Conceito de cidadania — 2023, Q03, gabarito E. O texto explica um conceito e a questão pede o que o texto afirma sobre ele como um todo — não um detalhe da explicação, e sim a ideia geral. • Editorial enfatiza — 2023, Q07, gabarito E. O editorial é o texto inteiro: o que ele enfatiza é o que ele afirma como um todo. Leia o editorial inteiro antes de olhar as alternativas. • Contos de fadas — 2023, Q18, gabarito D. O texto fala de contos de fadas: a ideia geral é o que o texto afirma sobre os contos de fadas no conjunto — não um conto só, nem um exemplo só. • Título — 08/09/2024, Q02, gabarito B. O título certo é o que resume o texto inteiro. Se o título só cobre um pedaço do texto, não é o título certo. • Editorial defende — 08/09/2024, Q03, gabarito D. O que o editorial defende é o que ele afirma como um todo. Não confunda com um argumento solto no meio do texto. • Ideia ratificada — 08/09/2024, Q06, gabarito D. A ideia ratificada é a ideia que o texto confirma no conjunto — aquela que aparece no texto inteiro, não numa frase só. • Opinião do autor — reaplicação 2024, Q13, gabarito C. A opinião do autor, pedida como ideia geral, é o que ele afirma no conjunto do texto.",
  tabela: [
    {
      comando: "A ideia geral do texto",
      procure: "O texto inteiro numa frase",
      certa: "Cobre o texto todo, sem se prender a um detalhe",
      elimine: "A que repete só um exemplo, um dado ou um parágrafo",
    },
    {
      comando: "Qual o título mais adequado?",
      procure: "O título que resume o texto inteiro",
      certa: "Resume o texto todo em poucas palavras",
      elimine: "O título que só cobre um pedaço do texto",
    },
    {
      comando: "O que o editorial enfatiza / defende?",
      procure: "O que o editorial afirma como um todo",
      certa: "É o que o editorial diz no conjunto",
      elimine: "A que traz um argumento solto do meio do texto",
    },
    {
      comando: "Qual a ideia ratificada / a opinião do autor?",
      procure: "A ideia que o texto confirma no conjunto",
      certa: "Aparece no texto inteiro, não numa frase só",
      elimine: "A que só aparece num trecho isolado",
    },
  ],
  pegadinha: "Noções Gerais = 12 em 6 provas. A divisão contada: 2023: 3; 08/09/2024: 3; reaplicação 2024: 1; Oficial 2024: 5. A pegadinha é o detalhe vestido de ideia geral. O padrão verificado da VUNESP é: enunciado curto + comando direto + 5 alternativas, e os 4 distratores trocam UM elemento (número, ator, conectivo, palavra, prazo). Na ideia geral, a troca mais perigosa não é um número: é o detalhe que parece a resposta. A alternativa traz uma frase que está no texto — verdadeira, mas de um pedaço só. Se o senhor não leu o texto inteiro, o detalhe parece certo. Leia o texto todo antes de olhar as alternativas. O título é a ideia geral em poucas palavras. Na questão de título (08/09/2024, Q02, gabarito B), o título certo é o que resume o texto inteiro. Teste cada título assim: \"esse título cobre o texto todo ou só um pedaço?\" O que só cobre um pedaço não é o título. Não confunda ideia geral com tese. A tese é a posição do autor (aula-amostra, Par 1). A ideia geral é mais larga: o texto pode explicar um conceito, como o conceito de cidadania (2023, Q03), sem defender uma posição. Se a questão pede a ideia geral, não procure só a conclusão — procure o que o texto afirma no conjunto.",
  verificacao: "Um texto fala de contos de fadas e usa um exemplo de um conto para ilustrar a ideia. A alternativa que repete só o exemplo desse conto é a ideia geral do texto?",
  respostaVerificacao: "não. A ideia geral é o que o texto afirma como um todo — o exemplo de um conto só é um detalhe. A certa é a que cobre o texto inteiro numa frase.",
  base: [
    {
      questao: "Q03 — conceito de cidadania",
      prova: "VUNESP 2023 Q03",
      gabarito: "E",
      troca: "conceito de cidadania; identificada por critério — ideia geral do texto como um todo, não por enunciado explícito verificado uma a uma; nenhuma \"troca da banca\" específica atribuída, porque não há fonte verificada",
    },
    {
      questao: "Q07 — editorial enfatiza",
      prova: "VUNESP 2023 Q07",
      gabarito: "E",
      troca: "editorial enfatiza; identificada por critério — ideia geral do texto como um todo, não por enunciado explícito verificado uma a uma; nenhuma \"troca da banca\" específica atribuída, porque não há fonte verificada",
    },
    {
      questao: "Q18 — contos de fadas",
      prova: "VUNESP 2023 Q18",
      gabarito: "D",
      troca: "contos de fadas; identificada por critério — ideia geral do texto como um todo, não por enunciado explícito verificado uma a uma; nenhuma \"troca da banca\" específica atribuída, porque não há fonte verificada",
    },
    {
      questao: "Q02 — título",
      prova: "VUNESP 08/09/2024 Q02",
      gabarito: "B",
      troca: "título; identificada por critério — ideia geral do texto como um todo, não por enunciado explícito verificado uma a uma; nenhuma \"troca da banca\" específica atribuída, porque não há fonte verificada",
    },
    {
      questao: "Q03 — editorial defende",
      prova: "VUNESP 08/09/2024 Q03",
      gabarito: "D",
      troca: "editorial defende; identificada por critério — ideia geral do texto como um todo, não por enunciado explícito verificado uma a uma; nenhuma \"troca da banca\" específica atribuída, porque não há fonte verificada",
    },
    {
      questao: "Q06 — ideia ratificada",
      prova: "VUNESP 08/09/2024 Q06",
      gabarito: "D",
      troca: "ideia ratificada; identificada por critério — ideia geral do texto como um todo, não por enunciado explícito verificado uma a uma; nenhuma \"troca da banca\" específica atribuída, porque não há fonte verificada",
    },
    {
      questao: "Q13 — opinião do autor",
      prova: "VUNESP reaplicação 2024 Q13",
      gabarito: "C",
      troca: "opinião do autor; identificada por critério — ideia geral do texto como um todo, não por enunciado explícito verificado uma a uma; nenhuma \"troca da banca\" específica atribuída, porque não há fonte verificada",
    },
    {
      questao: "Q01",
      prova: "VUNESP Oficial 2024 Q01",
      gabarito: "D",
      troca: "tema e troca não identificados na contagem do app",
    },
    {
      questao: "Q07",
      prova: "VUNESP Oficial 2024 Q07",
      gabarito: "E",
      troca: "tema e troca não identificados na contagem do app",
    },
    {
      questao: "Q08",
      prova: "VUNESP Oficial 2024 Q08",
      gabarito: "C",
      troca: "tema e troca não identificados na contagem do app",
    },
    {
      questao: "Q13",
      prova: "VUNESP Oficial 2024 Q13",
      gabarito: "B",
      troca: "tema e troca não identificados na contagem do app",
    },
    {
      questao: "Q17",
      prova: "VUNESP Oficial 2024 Q17",
      gabarito: "A",
      troca: "tema e troca não identificados na contagem do app",
    },
  ],
  fraseGravar: "Se cabe numa frase e cobre o texto todo, é a ideia geral; se é só um pedaço, é detalhe.",
};

/**
 * Aula aprofundada de Concordância nominal no padrão do dono:
 * 2 questões de provas diferentes (Escrevente 2024 Q23 e ARSESP
 * 2025 Q05), mapa alternativa por alternativa. Dia do plano
 * 23/12/2026 (Pares 13 e 14); áudio da Ária, 13min52s; temas
 * traz o mapa das 2 questões, um tema por questão.
 */
export const AULA_CONCORDANCIA_NOMINAL_APROFUNDADA: AulaVunesp = {
  id: "aula-concordancia-nominal-aprofundada",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Concordância nominal aprofundada: onde está o sujeito, onde está o termo que concorda",
  audio: "/aulas/aula-concordancia-nominal-aprofundada-voz-aria.mp3",
  duracaoAudio: "13min52s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/aula-concordancia-nominal-aprofundada-voz-aria.mp3", duracaoAudio: "13min52s" }],
  conceito: "Concordância nominal é o adjetivo, ou o particípio, combinando com o substantivo em gênero (masculino ou feminino) e número (singular ou plural). Exemplos certos, um de cada questão desta aula: \"Elas estavam decididas\" (feminino plural com feminino plural); \"Não está descartada a possibilidade\" (feminino com feminino). O ponto profundo é outro: o sujeito nem sempre vem primeiro, e o termo que concorda nem sempre vem depois dele. Na ordem direta: \"A possibilidade não está descartada\". Na ordem indireta: \"Não está descartada a possibilidade\" — o senhor lê o termo que concorda antes de ver o sujeito, o ouvido aceita, e quando o sujeito aparece já passou. É aí que a banca esconde o erro, nas 2 provas.",
  diaADia: "Em cada alternativa, faça sempre duas perguntas, nesta ordem: • 1. Qual é o sujeito e onde ele está? Pergunte ao verbo: \"o que?\" ou \"quem?\". A resposta é o sujeito. Repare onde ele mora na frase: no começo, no meio ou no fim; antes ou depois do verbo. • 2. Qual é o termo que concorda com ele e onde ele está? É o verbo (concordância verbal) ou o adjetivo/particípio (concordância nominal). Repare onde ele mora. Depois compare: gênero e número combinam?",
  tabela: [
    { comando: "1 Escrevente — Alt. A", procure: "Sujeito: a moça / ela, feminino singular (começo / meio)", certa: "Termo que concorda: ansiosa / mesma / ia; meio invariável", elimine: "Combina? Sim — gabarito" },
    { comando: "1 Escrevente — Alt. B", procure: "Sujeito: famílias, plural (depois do verbo)", certa: "Termo que concorda: existe / sente, singular", elimine: "Combina? Não — Existem / sentem" },
    { comando: "1 Escrevente — Alt. C", procure: "Sujeito: o convidado / os pratos / os anfitriões", certa: "Termo que concorda: foi servido, singular / chamasse, singular", elimine: "Combina? Não — foram servidos / chamassem" },
    { comando: "1 Escrevente — Alt. D", procure: "Sujeito: os filhos / eles, plural (começo / meio)", certa: "Termo que concorda: decidiu / prepararia, singular", elimine: "Combina? Não — decidiram / preparariam" },
    { comando: "1 Escrevente — Alt. E", procure: "Sujeito: elas / seus pais, plural (começo / meio)", certa: "Termo que concorda: decidida / tinha / dono, singular", elimine: "Combina? Não — decididas / tinham / donos" },
    { comando: "2 ARSESP — Alt. A", procure: "Sujeito: meios, plural (meio, depois do verbo)", certa: "Termo que concorda: busca-se, singular (começo)", elimine: "Combina? Não — Buscam-se" },
    { comando: "2 ARSESP — Alt. B", procure: "Sujeito: a vastidão, singular (começo)", certa: "Termo que concorda: é / garante, singular (meio)", elimine: "Combina? Sim — gabarito" },
    { comando: "2 ARSESP — Alt. C", procure: "Sujeito: a possibilidade, feminino (meio, depois do particípio)", certa: "Termo que concorda: descartado, masculino (antes do sujeito)", elimine: "Combina? Não — descartada" },
    { comando: "2 ARSESP — Alt. D", procure: "Sujeito: uma legislação, singular (começo)", certa: "Termo que concorda: forçariam, plural (quase no fim)", elimine: "Combina? Não — a forçaria" },
    { comando: "2 ARSESP — Alt. E", procure: "Sujeito: um autor, singular (começo)", certa: "Termo que concorda: deverão, plural (meio, longe)", elimine: "Combina? Não — deverá" },
  ],
  pegadinha: "Nas 2 provas, a banca troca um gênero ou um número — e esconde a troca sempre na posição dos termos: • 1. O termo que concorda vem antes do sujeito (\"descartado a possibilidade\", Questão 2C): o senhor lê o termo sem saber ainda quem é o sujeito. • 2. O sujeito vem depois do verbo (\"existe famílias\", Questão 1B; \"busca-se meios\", Questão 2A): o verbo singular é lido primeiro e o plural aparece depois. • 3. O verbo vem longe do sujeito (\"uma legislação... forçariam\", \"um autor... deverão\", Questão 2D e 2E): no caminho, o senhor esquece o número do sujeito. • 4. O adjetivo singular vem colado no substantivo plural (\"elas decidida\", \"pratos foi servido\", Questão 1C e 1E): o erro nominal fica encostado na palavra certa, e o ouvido passa por cima. • 5. Dois erros na mesma alternativa (Questão 1C, 1D e 1E): um esconde o outro — achou um erro, continue conferindo até o fim da frase. • 6. As iscas nas certas: o \"meio\" advérbio, que não muda (\"meio ansiosa\", Questão 1A), e o plural dentro do sujeito singular (\"a vastidão dos conjuntos\", Questão 2B). E a diferença de regra que a Questão 1 cobra: \"existir\" concorda com o sujeito (\"existem famílias\"); o \"haver\" no sentido de existir é impessoal e fica sempre no singular. A segunda parte é regra da gramática — não caiu nestas 2 questões, mas a banca cobra o contraste. A defesa é sempre a mesma, e é o método desta aula: ache o sujeito primeiro, diga onde ele está, ache o termo que concorda, diga onde ele está, e só então compare.",
  verificacao: "Na frase \"Elas estavam decidida a fazer o curso de gastronomia\", qual é o sujeito, onde ele está, e qual é o termo que devia concordar com ele?",
  respostaVerificacao: "o sujeito é \"elas\", feminino, plural, e está no começo da frase. O termo que devia concordar é o adjetivo \"decidida\", que está depois de \"estavam\", no singular — e devia ser \"decididas\", no plural.",
  base: [
    { questao: "Questão 1 — TJ-SP Escrevente Q23", prova: "VUNESP 2024, TJ-SP Escrevente (08/09/2024), Q23 (Qconcursos Q3785230; gabarito oficial Versão 1: 23-A)", gabarito: "A", troca: "existe/existem e sente/sentem; foi servido/foram servidos e chamasse/chamassem; decidiu/decidiram e prepararia/preparariam; decidida/decididas, tinha/tinham e dono/donos; isca do \"meio\" invariável na A, a certa." },
    { questao: "Questão 2 — ARSESP Q05", prova: "VUNESP 2025, ARSESP, Q05 (Qconcursos Q3787233; gabarito oficial Versão 1)", gabarito: "B", troca: "um gênero (descartado/descartada) ou um número (busca-se/buscam-se, forçariam/forçaria, deverão/deverá) por alternativa; sujeito depois do verbo na A e na C; verbo longe do sujeito na D e na E; sujeito comprido com plural no meio na B, a certa. No aplicativo, Par 14." },
  ],
  fraseGravar: "Primeiro ache o sujeito, depois confira o termo que concorda com ele — mesmo que ele venha antes.",
  fonte: FONTE_CELSO_CUNHA,
  temas: [
    {
      titulo: "Questão 1 — VUNESP 2024, TJ-SP Escrevente, Q23 — gabarito A",
      conceito: "Comando: \"Assinale a alternativa em que a concordância entre as palavras está de acordo com a norma-padrão da língua portuguesa.\" • a) A moça estava meio ansiosa porque ela mesma ia preparar os pratos para receber os convidados de seus pais. • b) Existe famílias que sente muito prazer em cozinhar para os parentes nos finais de semana. • c) O convidado apreciou muito os pratos que foi servido naquela noite e prometeu voltar assim que os anfitriões o chamasse novamente. • d) Os filhos decidiu que, naquele aniversário da mãe, eles é que prepararia o almoço, fazendo o prato preferido dela. • e) Elas estavam decidida a fazer o curso de gastronomia, porque seus pais tinha sido dono de dois restaurantes e havia tido sucesso.",
      diaADia: "Alternativa A — a certa: o \"meio\" que não muda. \"A moça estava meio ansiosa porque ela mesma ia preparar os pratos...\" • Sujeito: \"a moça\", feminino, singular, no começo da frase. • Termo nominal: \"ansiosa\", feminino, singular, depois de \"estava\" — combina com \"a moça\". E \"mesma\", feminino, singular, logo depois de \"ela\", no meio da frase — combina com \"ela/a moça\". O verbo \"ia\", singular, combina com \"ela\". • E o \"meio\"? Está antes de \"ansiosa\" e não concorda com nada: aqui \"meio\" é advérbio (quer dizer \"um pouco\"), e advérbio é invariável — não vira \"meia\". • Combina? Sim. É o gabarito: A. • A isca da banca: o \"meio\" parecendo adjetivo feminino, para o senhor achar que devia ser \"meia ansiosa\" e eliminar a certa. • Alternativa B — \"existir\" concorda com o sujeito. \"Existe famílias que sente muito prazer em cozinhar...\" • Sujeito: \"famílias\", plural, logo depois do verbo, no começo da frase. A pergunta: \"existe o quê?\" — famílias. • Termos que concordam: o verbo \"existe\", singular, antes do sujeito; e o verbo \"sente\", singular, depois do \"que\", que retoma \"famílias\". • Combina? Não: o certo é \"Existem famílias que sentem muito prazer\". • O que a banca usou para confundir: o verbo singular antes do sujeito plural, e repetiu o singular no verbo seguinte. Termos usados: \"existe\" e \"sente\". Guarde a diferença da regra: \"existir\" concorda com o sujeito (\"existem famílias\"); o \"haver\" no sentido de existir é impessoal e fica sempre no singular — essa segunda parte é regra da gramática e não caiu nestas 2 questões. • Alternativa C — particípio singular com substantivo plural. \"O convidado apreciou muito os pratos que foi servido naquela noite e prometeu voltar assim que os anfitriões o chamasse novamente.\" • Sujeito principal: \"o convidado\", singular, no começo; \"apreciou\", singular — combina. • Termo nominal: \"os pratos\", masculino, plural, no meio da frase; o particípio \"servido\", masculino, singular, depois de \"foi\". Não combina: o certo é \"os pratos que foram servidos\". • Segundo sujeito: \"os anfitriões\", plural, perto do fim, antes do verbo \"chamasse\", singular. Não combina: o certo é \"o chamassem novamente\". • O que a banca usou para confundir: dois erros, um nominal e um verbal. Termos usados: \"foi servido\", singular depois do substantivo plural, e \"chamasse\", singular colado no sujeito plural. • Alternativa D — singular colado no plural, duas vezes. \"Os filhos decidiu que, naquele aniversário da mãe, eles é que prepararia o almoço...\" • Sujeito: \"os filhos\", plural, no começo da frase; o verbo \"decidiu\", singular, logo depois dele. Não combina: o certo é \"os filhos decidiram\". • Segundo sujeito: \"eles\", plural, no meio da frase; o verbo \"prepararia\", singular, depois do trecho \"é que\". Não combina: o certo é \"eles é que preparariam\". • O que a banca usou para confundir: o verbo singular colado no sujeito plural, repetido na segunda parte da frase. Termos usados: \"decidiu\" e \"prepararia\". • Alternativa E — três termos no singular, sujeitos no plural. \"Elas estavam decidida a fazer o curso de gastronomia, porque seus pais tinha sido dono de dois restaurantes...\" • Sujeito: \"elas\", feminino, plural, no começo da frase. • Termo nominal: \"decidida\", feminino, singular, depois de \"estavam\". Não combina: o certo é \"elas estavam decididas\". • Segundo sujeito: \"seus pais\", plural, no meio da frase; o verbo \"tinha\", singular, logo depois dele — o certo é \"tinham sido\"; e o termo nominal \"dono\", singular, depois de \"tinha sido\" — o certo é \"donos\", plural, concordando com \"pais\". • O que a banca usou para confundir: três termos no singular para sujeitos no plural, com erro nominal nas duas pontas da frase. Termos usados: \"decidida\", \"tinha\" e \"dono\".",
      tabela: [
        { comando: "Alternativa A — a certa: o \"meio\" que não muda", procure: "Sujeito: \"a moça\", feminino, singular, no começo da frase.", certa: "Termos que concordam: \"ansiosa\", feminino, singular, depois de \"estava\" — combina com \"a moça\"; \"mesma\", feminino, singular, logo depois de \"ela\", no meio da frase — combina com \"ela/a moça\"; o verbo \"ia\", singular, combina com \"ela\"; e o \"meio\", antes de \"ansiosa\", não concorda com nada: é advérbio (quer dizer \"um pouco\"), e advérbio é invariável — não vira \"meia\". Combina? Sim. É o gabarito: A.", elimine: "A isca da banca: o \"meio\" parecendo adjetivo feminino, para o senhor achar que devia ser \"meia ansiosa\" e eliminar a certa." },
        { comando: "Alternativa B — \"existir\" concorda com o sujeito", procure: "Sujeito: \"famílias\", plural, logo depois do verbo, no começo da frase. A pergunta: \"existe o quê?\" — famílias.", certa: "Termos que concordam: o verbo \"existe\", singular, antes do sujeito; e o verbo \"sente\", singular, depois do \"que\", que retoma \"famílias\". Combina? Não: o certo é \"Existem famílias que sentem muito prazer\".", elimine: "O que a banca usou para confundir: o verbo singular antes do sujeito plural, e repetiu o singular no verbo seguinte. Termos usados: \"existe\" e \"sente\". Guarde a diferença da regra: \"existir\" concorda com o sujeito (\"existem famílias\"); o \"haver\" no sentido de existir é impessoal e fica sempre no singular — essa segunda parte é regra da gramática e não caiu nestas 2 questões." },
        { comando: "Alternativa C — particípio singular com substantivo plural", procure: "Sujeito principal: \"o convidado\", singular, no começo. Termo nominal: \"os pratos\", masculino, plural, no meio da frase. Segundo sujeito: \"os anfitriões\", plural, perto do fim, antes do verbo \"chamasse\", singular.", certa: "Termos que concordam: \"apreciou\", singular — combina com \"o convidado\"; o particípio \"servido\", masculino, singular, depois de \"foi\" — não combina: o certo é \"os pratos que foram servidos\"; e o verbo \"chamasse\", singular, depois de \"os anfitriões\" — não combina: o certo é \"o chamassem novamente\".", elimine: "O que a banca usou para confundir: dois erros, um nominal e um verbal. Termos usados: \"foi servido\", singular depois do substantivo plural, e \"chamasse\", singular colado no sujeito plural." },
        { comando: "Alternativa D — singular colado no plural, duas vezes", procure: "Sujeito: \"os filhos\", plural, no começo da frase. Segundo sujeito: \"eles\", plural, no meio da frase.", certa: "Termos que concordam: o verbo \"decidiu\", singular, logo depois de \"os filhos\" — não combina: o certo é \"os filhos decidiram\"; e o verbo \"prepararia\", singular, depois do trecho \"é que\" — não combina: o certo é \"eles é que preparariam\".", elimine: "O que a banca usou para confundir: o verbo singular colado no sujeito plural, repetido na segunda parte da frase. Termos usados: \"decidiu\" e \"prepararia\"." },
        { comando: "Alternativa E — três termos no singular, sujeitos no plural", procure: "Sujeito: \"elas\", feminino, plural, no começo da frase. Segundo sujeito: \"seus pais\", plural, no meio da frase.", certa: "Termos que concordam: \"decidida\", feminino, singular, depois de \"estavam\" — não combina: o certo é \"elas estavam decididas\"; o verbo \"tinha\", singular, logo depois de \"seus pais\" — o certo é \"tinham sido\"; e o termo nominal \"dono\", singular, depois de \"tinha sido\" — o certo é \"donos\", plural, concordando com \"pais\".", elimine: "O que a banca usou para confundir: três termos no singular para sujeitos no plural, com erro nominal nas duas pontas da frase. Termos usados: \"decidida\", \"tinha\" e \"dono\"." },
      ],
      pegadinha: "Truque da Questão 1: quase toda alternativa errada traz dois erros, sempre o singular onde o sujeito é plural; e a certa se esconde atrás do \"meio\", que parece adjetivo, mas é advérbio e não muda.",
    },
    {
      titulo: "Questão 2 — VUNESP 2025, ARSESP, Q05 — gabarito B",
      conceito: "Comando: \"Está em conformidade com o que se afirma no texto e com a norma-padrão de concordância verbal e nominal a frase:\" • a) Busca-se no Brasil meios para se chegar a uma legislação que contemple, além do \"uso justo\", o \"treinamento justo\" dos sistemas de IA. • b) A vastidão dos conjuntos de informações que alimentam a IA é o que garante o funcionamento desses sistemas conforme o que se espera deles. • c) Não está descartado a possibilidade de que uma IA guarde excertos particulares de uma obra, mas isso ocorre numa proporção ínfima. • d) Uma legislação mais rigorosa aplicada sobre empresas desenvolvedoras de IA as forçariam a mudar para um país onde as condições fossem mais favoráveis. • e) Um autor cujas obras foram utilizadas para treinar sistemas de IA não deverão receber compensações, a menos que consigam provar o uso.",
      diaADia: "Alternativa A — o sujeito escondido depois do \"se\". \"Busca-se no Brasil meios para se chegar a uma legislação...\" • Sujeito: \"meios\", plural, no meio da frase, depois do verbo. A pergunta que acha o sujeito: \"busca-se o quê?\" — meios. • Termo que concorda: o verbo \"busca-se\", singular, no começo, antes do sujeito. • Combina? Não: o certo é \"Buscam-se no Brasil meios\". • O que a banca usou para confundir: o \"se\" apassivador com o sujeito depois do verbo. Termo usado: \"busca-se\", singular, lido antes de o senhor ver o plural \"meios\". • Alternativa B — a certa: sujeito comprido, mas singular. \"A vastidão dos conjuntos de informações que alimentam a IA é o que garante o funcionamento desses sistemas...\" • Sujeito: \"a vastidão\", singular, no começo, antes do verbo. Depois vêm palavras no plural (\"dos conjuntos de informações\"), mas quem manda é a primeira palavra do sujeito: vastidão, singular. • Termos que concordam: os verbos \"é\" e \"garante\", singular, no meio da frase, depois do sujeito inteiro. • Combina? Sim. É o gabarito: B. • A isca da banca: o plural \"conjuntos\" dentro do sujeito, para o senhor achar que o verbo devia ir para o plural. • Alternativa C — concordância nominal com o sujeito depois. \"Não está descartado a possibilidade de que uma IA guarde excertos particulares de uma obra...\" • Sujeito: \"a possibilidade\", feminino, singular, no meio da frase, depois do verbo \"está\" e depois do particípio. A pergunta: \"o que não está descartado?\" — a possibilidade. • Termo que concorda: o particípio \"descartado\", masculino, logo depois de \"está\", antes do sujeito. • Combina? Não: o certo é \"Não está descartada a possibilidade\". • O que a banca usou para confundir: a ordem indireta — o termo que concorda vem antes do sujeito. Termo usado: \"descartado\", masculino, lido antes de o senhor saber que o sujeito é feminino. É o erro nominal mais escondido da questão. • Alternativa D — sujeito no começo, verbo longe, no plural. \"Uma legislação mais rigorosa aplicada sobre empresas desenvolvedoras de IA as forçariam a mudar...\" • Sujeito: \"uma legislação\", singular, no começo da frase. • Termo que concorda: o verbo \"forçariam\", plural, longe, quase no fim, depois de um trecho comprido. • Combina? Não: o certo é \"a forçaria\". • O que a banca usou para confundir: a distância entre sujeito e verbo. Termo usado: \"forçariam\", plural, no fim do trecho comprido — no caminho, o senhor esquece que o sujeito era singular. • Alternativa E — o mesmo desenho da D. \"Um autor cujas obras foram utilizadas para treinar sistemas de IA não deverão receber compensações...\" • Sujeito: \"um autor\", singular, no começo da frase. • Termo que concorda: o verbo \"deverão\", plural, no meio da frase, depois do trecho \"cujas obras foram utilizadas para treinar sistemas de IA\". • Combina? Não: o certo é \"não deverá receber\". • O que a banca usou para confundir: de novo a distância. Termo usado: \"deverão\", plural, longe do sujeito singular.",
      tabela: [
        { comando: "Alternativa A — o sujeito escondido depois do \"se\"", procure: "Sujeito: \"meios\", plural, no meio da frase, depois do verbo. A pergunta que acha o sujeito: \"busca-se o quê?\" — meios.", certa: "Termo que concorda: o verbo \"busca-se\", singular, no começo, antes do sujeito. Combina? Não: o certo é \"Buscam-se no Brasil meios\".", elimine: "O que a banca usou para confundir: o \"se\" apassivador com o sujeito depois do verbo. Termo usado: \"busca-se\", singular, lido antes de o senhor ver o plural \"meios\"." },
        { comando: "Alternativa B — a certa: sujeito comprido, mas singular", procure: "Sujeito: \"a vastidão\", singular, no começo, antes do verbo. Depois vêm palavras no plural (\"dos conjuntos de informações\"), mas quem manda é a primeira palavra do sujeito: vastidão, singular.", certa: "Termos que concordam: os verbos \"é\" e \"garante\", singular, no meio da frase, depois do sujeito inteiro. Combina? Sim. É o gabarito: B.", elimine: "A isca da banca: o plural \"conjuntos\" dentro do sujeito, para o senhor achar que o verbo devia ir para o plural." },
        { comando: "Alternativa C — concordância nominal com o sujeito depois", procure: "Sujeito: \"a possibilidade\", feminino, singular, no meio da frase, depois do verbo \"está\" e depois do particípio. A pergunta: \"o que não está descartado?\" — a possibilidade.", certa: "Termo que concorda: o particípio \"descartado\", masculino, logo depois de \"está\", antes do sujeito. Combina? Não: o certo é \"Não está descartada a possibilidade\".", elimine: "O que a banca usou para confundir: a ordem indireta — o termo que concorda vem antes do sujeito. Termo usado: \"descartado\", masculino, lido antes de o senhor saber que o sujeito é feminino. É o erro nominal mais escondido da questão." },
        { comando: "Alternativa D — sujeito no começo, verbo longe, no plural", procure: "Sujeito: \"uma legislação\", singular, no começo da frase.", certa: "Termo que concorda: o verbo \"forçariam\", plural, longe, quase no fim, depois de um trecho comprido. Combina? Não: o certo é \"a forçaria\".", elimine: "O que a banca usou para confundir: a distância entre sujeito e verbo. Termo usado: \"forçariam\", plural, no fim do trecho comprido — no caminho, o senhor esquece que o sujeito era singular." },
        { comando: "Alternativa E — o mesmo desenho da D", procure: "Sujeito: \"um autor\", singular, no começo da frase.", certa: "Termo que concorda: o verbo \"deverão\", plural, no meio da frase, depois do trecho \"cujas obras foram utilizadas para treinar sistemas de IA\". Combina? Não: o certo é \"não deverá receber\".", elimine: "O que a banca usou para confundir: de novo a distância. Termo usado: \"deverão\", plural, longe do sujeito singular." },
      ],
      pegadinha: "Truque da Questão 2: a banca troca um gênero ou um número e esconde a troca na posição — termo antes do sujeito (C), verbo longe do sujeito (D e E), sujeito depois do verbo (A) — e põe um plural de isca dentro do sujeito certo (B).",
    },
  ],
};

/**
 * MORFOLOGIA (classes de palavras) — Língua Portuguesa, Top 7, 4º lugar:
 * 26 questões em 9 provas (contagem do app). Dia do plano: 24/12/2026
 * (Semana 2 — Par 16, Morfologia: flexão verbal e preposições).
 * Áudio da Ária, 10min17s. Base: as 29 questões listadas no app
 * (divergência de 3 acima das 26 contadas, registrada na aula).
 */
export const AULA_MORFOLOGIA: AulaVunesp = {
  id: "aula-morfologia",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Morfologia (classes de palavras)",
  audio: "/aulas/aula-morfologia-voz-aria.mp3",
  duracaoAudio: "10min17s",
  vozes: [
    {
      id: "aria",
      rotulo: "Aria",
      audio: "/aulas/aula-morfologia-voz-aria.mp3",
      duracaoAudio: "10min17s",
    },
  ],
  conceito: "Morfologia é o estudo das classes de palavras. São dez classes: substantivo, artigo, adjetivo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição. A pergunta que decide tudo é: o que a palavra faz na frase? A classe é o trabalho da palavra — o sentido que ela imprime na frase. É isso que a banca cobra: não o nome decorado da classe, e sim o trabalho que a palavra faz no contexto. • Quem nomeia: o substantivo dá nome às coisas, às pessoas, aos lugares. • Quem qualifica: o adjetivo diz como o substantivo é. • Quem determina: o artigo (o, a, os, as) aponta o substantivo e diz se ele é definido ou indefinido. • Quem conta ou ordena: o numeral indica quantidade ou ordem — \"quingentésima\" é a de número quinhentos. • Quem aponta ou retoma: o pronome substitui o nome ou aponta para ele sem dizer o nome — ver a aula de gramática, que cobre o pronome em profundidade. • Quem faz: o verbo diz a ação, o estado ou o fenômeno — e o tempo do verbo muda o sentido: o futuro do pretérito marca a conjectura, o pretérito imperfeito marca a ação habitual no passado. • Quem marca: o advérbio marca o lugar, o tempo, o modo, a intensidade — \"aqui\" marca o lugar. • Quem liga: a preposição liga palavras dentro da frase; a conjunção liga orações ou termos da mesma função. • Quem sente: a interjeição é a palavra de assombro, de emoção — \"palavras de assombro\", como caiu em 2025. Seis classes variam, flexionam — substantivo, artigo, adjetivo, numeral, pronome e verbo. Quatro não variam — advérbio, preposição, conjunção e interjeição. Se a palavra flexiona, não pode ser advérbio nem preposição nem conjunção.",
  diaADia: "• \"quingentésima\" — numeral ordinal — 2018, Q22, gabarito D. A palavra indica a ordem: a de número quinhentos. Numeral ordinal, não adjetivo comum. • \"aqui\" — advérbio de lugar — 2023, Q02, gabarito D. \"Aqui\" marca o lugar onde acontece a ação. Advérbio não flexiona: não tem plural nem feminino. • \"onde\" — pronome relativo de lugar — 2023, Q16, gabarito A. O \"onde\" retoma um lugar dito antes e liga a oração. É pronome relativo — e a aula de gramática explica o pronome relativo em profundidade. • Artigo definido — 2023, Q11, gabarito A. O artigo definido (o, a, os, as) acompanha o substantivo e o determina: é aquele substantivo, não um qualquer. • Futuro do pretérito, conjectura — 2023, Q24, gabarito D. O verbo no futuro do pretérito não fala do futuro: fala de uma suposição, de uma conjectura — \"seria\", \"poderia\". O sentido é que decide, não o nome do tempo. • Pretérito imperfeito — reaplicação 2024, Q10, gabarito D. O pretérito imperfeito marca a ação habitual, que se repetia no passado. Não é ação concluída. • Preposições — reaplicação 2024, Q07, gabarito C; Q19, gabarito A (com sinônimo); Oficial 2024, Q15, gabarito B. A preposição liga palavras e marca a relação entre elas. Trocar a preposição troca a relação — e a banca cobra isso com sinônimo junto, na Q19 da reaplicação. • Advérbios — 2018, Q16, gabarito B; 2023, Q09, gabarito B; Oficial 2024, Q12, gabarito C. O advérbio é a classe que a banca mais repete neste assunto, depois do pronome: 5 questões. Ele marca lugar, tempo, modo ou intensidade — e acompanha verbo, adjetivo ou outro advérbio, nunca o substantivo. • Pronomes oblíquos — Oficial 2024, Q20, gabarito B. O oblíquo é objeto, não sujeito — a aula de gramática explica o uso do pronome em profundidade. • Possessivo + advérbio — 08/09/2024, Q17, gabarito A. O possessivo (meu, teu, seu) indica posse e acompanha o substantivo; na mesma questão, o advérbio marca a circunstância. Duas classes, uma questão. • Preposição + conjunção — 08/09/2024, Q14, gabarito B; 2025, Q09, gabarito E. A banca cobra as duas juntas: a preposição liga palavras, a conjunção liga orações. • Palavras de assombro — 2025, Q07, gabarito B. A palavra de assombro é a interjeição: expressa a emoção, o susto, a admiração. • Substantivos — 2021, Q22, gabarito C. O substantivo nomeia: é o nome da coisa, da pessoa, do lugar. • Adjetivos — 2018, Q21, gabarito B. O adjetivo qualifica o substantivo: diz como ele é. Ele acompanha o substantivo — e é isso que o separa do advérbio. • Verbos — 08/09/2024, Q21, gabarito B; Oficial 2024, Q19, gabarito E. O verbo é a ação — e a banca cobra o tempo e o sentido que o tempo imprime. • Flexão verbal, em lacunas — Psicólogo 2024, Q07, gabarito B. A questão é preencher a lacuna com a forma certa do verbo: a flexão tem que concordar com o sujeito e com o tempo do texto. • Pronome + referente — 2021, Q12, gabarito C; pronomes — 2018, Q04, gabarito C; Assistente 2024, Q06, gabarito C; Psicólogo 2024, Q05, gabarito C. O pronome retoma um nome dito antes: para acertar, ache o referente — ver a aula de gramática.",
  tabela: [
    {
      comando: "Qual é a classe da palavra?",
      procure: "O que a palavra faz na frase",
      certa: "A que diz o trabalho certo: nomeia, qualifica, liga, marca tempo ou lugar",
      elimine: "A que troca a classe por outra parecida",
    },
    {
      comando: "É advérbio ou adjetivo?",
      procure: "O que a palavra acompanha",
      certa: "Acompanha verbo, adjetivo ou advérbio: advérbio; acompanha substantivo: adjetivo",
      elimine: "A que chama de adjetivo o que acompanha verbo",
    },
    {
      comando: "É numeral?",
      procure: "Se indica quantidade ou ordem",
      certa: "\"quingentésima\": numeral ordinal, a de número quinhentos",
      elimine: "A que confunde ordinal com adjetivo comum",
    },
    {
      comando: "É artigo definido?",
      procure: "Se acompanha e determina o substantivo",
      certa: "\"o, a, os, as\" antes do substantivo: artigo definido",
      elimine: "A que confunde artigo com pronome",
    },
    {
      comando: "É preposição ou conjunção?",
      procure: "O que ela liga",
      certa: "Liga palavras: preposição; liga orações: conjunção",
      elimine: "A que chama de conjunção a preposição",
    },
    {
      comando: "Qual é o tempo do verbo?",
      procure: "O sentido no contexto",
      certa: "Futuro do pretérito: conjectura; pretérito imperfeito: ação habitual no passado",
      elimine: "A que decora o nome do tempo sem olhar o sentido",
    },
    {
      comando: "É pronome? (resumo)",
      procure: "Quem o pronome retoma",
      certa: "O referente certo — ver a aula de gramática",
      elimine: "A que aponta o referente errado",
    },
  ],
  pegadinha: "Morfologia = 26 questões em 9 provas, 4º lugar do Top 7 de Língua Portuguesa. Nenhuma classe sozinha domina: pronome 6, advérbio 5, verbo 5, preposição 5, conjunção 2, adjetivo 1, numeral 1, substantivo 1, artigo 1, interjeição 1, possessivo 1 e 1 questão de classes em geral — somando as questões listadas no app, que são 29 (ver \"Base da banca\"). O senhor não pode estudar só uma classe: a banca espalha. O padrão geral da VUNESP vale aqui. Enunciado curto, comando direto e 5 alternativas; os 4 distratores trocam UM elemento (número, ator, conectivo, palavra, prazo). Em Morfologia, o elemento trocado é a classe: a banca põe a palavra certa com o nome da classe errada. Não decore o nome — pergunte o que a palavra faz na frase. Preposição e conjunção caem juntas. Em 2 questões a banca cobra as duas na mesma questão (08/09/2024, Q14; 2025, Q09). Se o senhor chutar pelo som, erra: a preposição liga palavras, a conjunção liga orações. Pergunte o que está sendo ligado. No verbo, o valor do tempo decide. O futuro do pretérito não é futuro: é conjectura, suposição (2023, Q24). O pretérito imperfeito não é ação concluída: é ação habitual no passado (reaplicação 2024, Q10). Quem decora só o nome do tempo erra. Advérbio não flexiona. Se a palavra tem plural ou feminino, não é advérbio. E o advérbio nunca acompanha o substantivo: se acompanha o substantivo, é adjetivo (2018, Q21). Pronome: ver a aula de gramática. O pronome é a classe mais cobrada deste assunto (6 questões), e a aula de gramática já explica o pronome em profundidade — função do que, uso do pronome, funções do SE e pronome relativo que. Nesta aula, o pronome entra só como base contada.",
  verificacao: "\"Quingentésima\" — 2018, Q22, gabarito D — é numeral, adjetivo ou advérbio?",
  respostaVerificacao: "numeral ordinal. \"Quingentésima\" indica a ordem: a de número quinhentos. Não é adjetivo comum nem advérbio — é numeral.",
  base: [
    {
      questao: "Q04 — pronomes",
      prova: "VUNESP 2018 Q04",
      gabarito: "C",
      troca: "pronomes",
    },
    {
      questao: "Q16 — advérbios",
      prova: "VUNESP 2018 Q16",
      gabarito: "B",
      troca: "advérbios",
    },
    {
      questao: "Q21 — adjetivos",
      prova: "VUNESP 2018 Q21",
      gabarito: "B",
      troca: "adjetivos",
    },
    {
      questao: "Q22 — numeral: \"quingentésima\"",
      prova: "VUNESP 2018 Q22",
      gabarito: "D",
      troca: "numeral — \"quingentésima\"",
    },
    {
      questao: "Q10 — classe não identificada na contagem",
      prova: "VUNESP 2021 Q10",
      gabarito: "B",
      troca: "classe não identificada na contagem",
    },
    {
      questao: "Q12 — pronome + referente",
      prova: "VUNESP 2021 Q12",
      gabarito: "C",
      troca: "pronome + referente",
    },
    {
      questao: "Q22 — substantivos",
      prova: "VUNESP 2021 Q22",
      gabarito: "C",
      troca: "substantivos",
    },
    {
      questao: "Q02 — advérbio: \"aqui\"",
      prova: "VUNESP 2023 Q02",
      gabarito: "D",
      troca: "advérbio — \"aqui\"",
    },
    {
      questao: "Q08 — classes de palavras",
      prova: "VUNESP 2023 Q08",
      gabarito: "C",
      troca: "classes de palavras",
    },
    {
      questao: "Q09 — advérbios",
      prova: "VUNESP 2023 Q09",
      gabarito: "B",
      troca: "advérbios",
    },
    {
      questao: "Q11 — artigo definido",
      prova: "VUNESP 2023 Q11",
      gabarito: "A",
      troca: "artigo definido",
    },
    {
      questao: "Q16 — pronome relativo: \"onde\"",
      prova: "VUNESP 2023 Q16",
      gabarito: "A",
      troca: "pronome relativo — \"onde\"",
    },
    {
      questao: "Q24 — verbo: futuro do pretérito, conjectura",
      prova: "VUNESP 2023 Q24",
      gabarito: "D",
      troca: "verbo — futuro do pretérito, conjectura",
    },
    {
      questao: "Q14 — preposição + conjunção",
      prova: "VUNESP 08/09/2024 Q14",
      gabarito: "B",
      troca: "preposição + conjunção",
    },
    {
      questao: "Q17 — possessivo + advérbio",
      prova: "VUNESP 08/09/2024 Q17",
      gabarito: "A",
      troca: "possessivo + advérbio",
    },
    {
      questao: "Q21 — verbos",
      prova: "VUNESP 08/09/2024 Q21",
      gabarito: "B",
      troca: "verbos",
    },
    {
      questao: "Q07 — preposições",
      prova: "VUNESP reaplicação 2024 Q07",
      gabarito: "C",
      troca: "preposições",
    },
    {
      questao: "Q10 — verbos: pretérito imperfeito",
      prova: "VUNESP reaplicação 2024 Q10",
      gabarito: "D",
      troca: "verbos — pretérito imperfeito",
    },
    {
      questao: "Q19 — preposições + sinônimo",
      prova: "VUNESP reaplicação 2024 Q19",
      gabarito: "A",
      troca: "preposições + sinônimo",
    },
    {
      questao: "Q07 — palavras de assombro",
      prova: "VUNESP 2025 Q07",
      gabarito: "B",
      troca: "palavras de assombro",
    },
    {
      questao: "Q09 — preposições/conjunções",
      prova: "VUNESP 2025 Q09",
      gabarito: "E",
      troca: "preposições/conjunções",
    },
    {
      questao: "Q12 — advérbios",
      prova: "VUNESP Oficial 2024 Q12",
      gabarito: "C",
      troca: "advérbios",
    },
    {
      questao: "Q15 — preposições",
      prova: "VUNESP Oficial 2024 Q15",
      gabarito: "B",
      troca: "preposições",
    },
    {
      questao: "Q19 — verbos",
      prova: "VUNESP Oficial 2024 Q19",
      gabarito: "E",
      troca: "verbos",
    },
    {
      questao: "Q20 — pronomes oblíquos",
      prova: "VUNESP Oficial 2024 Q20",
      gabarito: "B",
      troca: "pronomes oblíquos",
    },
    {
      questao: "Q06 — pronomes",
      prova: "VUNESP Assistente 2024 Q06",
      gabarito: "C",
      troca: "pronomes",
    },
    {
      questao: "Q11 — classe não identificada na contagem",
      prova: "VUNESP Assistente 2024 Q11",
      gabarito: "C",
      troca: "classe não identificada na contagem",
    },
    {
      questao: "Q05 — pronomes",
      prova: "VUNESP Psicólogo 2024 Q05",
      gabarito: "C",
      troca: "pronomes",
    },
    {
      questao: "Q07 — lacunas: flexão verbal",
      prova: "VUNESP Psicólogo 2024 Q07",
      gabarito: "B",
      troca: "lacunas — flexão verbal",
    },
  ],
  fraseGravar: "A classe é o trabalho da palavra na frase: quem nomeia, quem qualifica, quem liga e quem marca o tempo.",
  fonte: FONTE_CELSO_CUNHA,
};

/**
 * Aula de Sintaxe (concordância, regência e colocação) — Língua
 * Portuguesa, Top 7, 2º lugar: 50 questões em 10 provas (49
 * identificadas). Semana 2 do plano (21–26/12/2026), "Crase,
 * Regência e Sintaxe". Áudio da Ária, 10min16s.
 */
export const AULA_SINTAXE: AulaVunesp = {
  id: "aula-sintaxe",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Sintaxe (concordância, regência e colocação)",
  audio: "/aulas/aula-sintaxe-voz-aria.mp3",
  duracaoAudio: "10min16s",
  vozes: [
    {
      id: "aria",
      rotulo: "Aria",
      audio: "/aulas/aula-sintaxe-voz-aria.mp3",
      duracaoAudio: "10min16s",
    },
  ],
  conceito: "Sintaxe é a parte da gramática que estuda como as palavras se combinam na frase. Neste assunto, a banca cobra três coisas juntas: • Concordância: o verbo concorda com o sujeito, em número e pessoa; o nome concorda com as palavras que o acompanham, em gênero e número. • Regência: o verbo ou o nome pede uma preposição — ou não pede nenhuma. Verbo sem preposição pede objeto direto; com preposição, objeto indireto. O nome também pede preposição: isso é a regência nominal. • Colocação: o lugar do pronome oblíquo na frase — antes do verbo (próclise), depois do verbo (ênclise) ou no meio do verbo (mesóclise). O resumo contado da banca: \"Concordância, regência e colocação cobradas juntas, quase sempre dentro de reescrita: julgar a frase certa pela norma-padrão.\" Ou seja: a questão mostra as frases e o senhor julga qual está certa pela norma-padrão.",
  diaADia: "• Reescrita (7) — o formato que mais cai: 2018 Q05 (C), Q15 (A) e Q17 (E); 2021 Q09 (E); 2023 Q17 (A — finalidade); 08/09/2024 Q08 (C — reescrita e coesão); reaplicação 2024 Q23 (D). A banca reescreve o trecho e o senhor julga se a reescrita manteve o sentido e a norma-padrão. • Concordância (10): 2018 Q07 (A) e Q24 (E — concordância verbal); 2021 Q03 (D); 2023 Q14 (C); 08/09/2024 Q10 (C) e Q23 (A — concordância nominal); reaplicação 2024 Q18 (D); 2025 Q14 (E); Analista 2025 Q09 (B); Oficial 2024 Q05 (A). • Colocação (11): 2018 Q08 (D); 2021 Q15 (E) e Q24 (E); 2023 Q22 (A); 08/09/2024 Q16 (A); reaplicação 2024 Q06 (C) e Q08 (B — colocação desabonada); Oficial 2024 Q11 (A) e Q20 (B); Assistente 2024 Q06 (C); Psicólogo 2024 Q05 (C). • Regência (6): 2023 Q23 (B); 08/09/2024 Q15 (C); reaplicação 2024 Q09 (B) e Q24 (B — regência nominal); Oficial 2024 Q16 (D — regência nominal); Assistente 2024 Q12 (E — crase e regência). • As três juntas, numa só questão: 2025 Q04 (C — concordância + regência + colocação) e Analista 2025 Q04 (E — regência + colocação). A questão só está certa se os três estiverem certos. • Conectivos (5): 2018 Q14 (C — conformidade e comparação); 2021 Q21 (A — explicação, finalidade e causa); 2023 Q05 (A — conclusão e causa) e Q13 (D — adição); reaplicação 2024 Q02 (B — oposição). O conectivo diz a relação entre as ideias: trocar o conectivo é trocar a relação. • Coesão (2): 08/09/2024 Q22 (D); reaplicação 2024 Q17 (C). A coesão é a ligação entre as partes do texto — e a Q08 de 08/09/2024 (C) cobra reescrita e coesão juntas. • Voz passiva (2): Assistente 2024 Q07 (A); Psicólogo 2024 Q06 (E). A frase na voz passiva tem que manter o sentido da ativa. • Substituição (2): Oficial 2024 Q06 (B); Assistente 2024 Q05 (E). Trocar uma palavra ou expressão por outra sem mudar o sentido. • Lacunas (1): 2025 Q16 (B). Completar a lacuna com a forma certa pela norma-padrão. • Sintaxe (1): Psicólogo 2024 Q08 (A).",
  tabela: [
    {
      comando: "Reescrever o trecho",
      procure: "Se o sentido ficou igual e a norma está certa",
      certa: "Mantém o sentido, com concordância, regência e colocação certas",
      elimine: "A que muda o sentido ou fere a norma-padrão",
    },
    {
      comando: "Concordância verbal",
      procure: "Quem é o sujeito",
      certa: "O verbo concorda com o sujeito em número e pessoa",
      elimine: "A que deixa o verbo no singular com sujeito no plural (ou o contrário)",
    },
    {
      comando: "Concordância nominal",
      procure: "O nome que as palavras acompanham",
      certa: "Artigo e adjetivo concordam com o nome em gênero e número",
      elimine: "A que deixa o adjetivo sem concordar com o nome",
    },
    {
      comando: "Regência verbal",
      procure: "Se o verbo pede preposição",
      certa: "Sem preposição: objeto direto; com preposição: objeto indireto",
      elimine: "A que põe ou tira a preposição que o verbo pede",
    },
    {
      comando: "Regência nominal",
      procure: "Se o nome pede preposição",
      certa: "O nome com a preposição que ele pede",
      elimine: "A que trata a regência do nome como se fosse do verbo",
    },
    {
      comando: "Colocação pronominal",
      procure: "O lugar do pronome",
      certa: "Próclise com palavra atrativa; ênclise no início da frase; mesóclise no futuro",
      elimine: "A que começa a frase com pronome, ou a que põe o pronome onde a norma não aceita (colocação desabonada)",
    },
    {
      comando: "Conectivo",
      procure: "A relação entre as ideias",
      certa: "Conformidade, comparação, explicação, finalidade, causa, conclusão, adição ou oposição — conforme o sentido",
      elimine: "A que troca a relação (por exemplo, causa por oposição)",
    },
    {
      comando: "Voz passiva",
      procure: "Se o sentido da ativa foi mantido",
      certa: "A passiva diz o mesmo que a ativa",
      elimine: "A que muda quem faz a ação",
    },
  ],
  pegadinha: "Sintaxe = 50 em 10 provas, 2º lugar do Top 7 de Língua Portuguesa. Só perde para Interpretação. São 49 questões identificadas — falta 1 para os 50, e as 3 candidatas (2023 Q24, 08/09 Q21, reaplicação Q19) não estão verificadas. As três caem juntas. Em 2025 Q04 (gabarito C), a questão cobra concordância, regência e colocação ao mesmo tempo; em Analista 2025 Q04 (gabarito E), regência e colocação juntas. Uma só alternativa errada em um dos três derruba a questão: confira os três antes de marcar. Reescrita é o formato que mais cai (7). A banca reescreve o trecho e muda um elemento — a concordância, a regência ou a colocação. O padrão geral da VUNESP vale aqui: enunciado curto, comando direto, 5 alternativas, e os 4 distratores trocam UM elemento (número, ator, conectivo, palavra, prazo). Leia a reescrita inteira: o erro pode estar no fim da frase. Conectivo é relação, não palavra. As relações contadas: conformidade e comparação (2018 Q14), explicação, finalidade e causa (2021 Q21), conclusão e causa (2023 Q05), adição (2023 Q13), oposição (reaplicação Q02). Não decore a palavra: pergunte o que a segunda ideia faz com a primeira. Colocação desabonada. Reaplicação 2024 Q08 (gabarito B) cobra a colocação que a norma NÃO aceita. E lembre: pronome oblíquo não começa frase na norma-padrão — se a alternativa começa com \"me\", \"te\", \"se\" ou \"lhe\", desconfie na hora. Regência nominal existe. Reaplicação 2024 Q24 (gabarito B) e Oficial 2024 Q16 (gabarito D) cobram a regência do NOME, não do verbo. Não é só o verbo que pede preposição: o nome também pede.",
  verificacao: "Na frase \"Me empresta o livro?\", a colocação do pronome \"me\" está certa ou errada pela norma-padrão?",
  respostaVerificacao: "errada. Pronome oblíquo não começa frase na norma-padrão. O certo é \"Empresta-me o livro?\".",
  base: [
    {
      questao: "Q05 — reescrita",
      prova: "VUNESP 2018 Q05",
      gabarito: "C",
      troca: "Reescrita.",
    },
    {
      questao: "Q07 — concordância",
      prova: "VUNESP 2018 Q07",
      gabarito: "A",
      troca: "Concordância.",
    },
    {
      questao: "Q08 — colocação",
      prova: "VUNESP 2018 Q08",
      gabarito: "D",
      troca: "Colocação.",
    },
    {
      questao: "Q14 — conectivos",
      prova: "VUNESP 2018 Q14",
      gabarito: "C",
      troca: "Conectivos, conformidade e comparação.",
    },
    {
      questao: "Q15 — reescrita",
      prova: "VUNESP 2018 Q15",
      gabarito: "A",
      troca: "Reescrita.",
    },
    {
      questao: "Q17 — reescrita",
      prova: "VUNESP 2018 Q17",
      gabarito: "E",
      troca: "Reescrita.",
    },
    {
      questao: "Q24 — concordância verbal",
      prova: "VUNESP 2018 Q24",
      gabarito: "E",
      troca: "Concordância verbal.",
    },
    {
      questao: "Q03 — concordância",
      prova: "VUNESP 2021 Q03",
      gabarito: "D",
      troca: "Concordância.",
    },
    {
      questao: "Q09 — reescrita",
      prova: "VUNESP 2021 Q09",
      gabarito: "E",
      troca: "Reescrita.",
    },
    {
      questao: "Q15 — colocação",
      prova: "VUNESP 2021 Q15",
      gabarito: "E",
      troca: "Colocação.",
    },
    {
      questao: "Q21 — conectivos",
      prova: "VUNESP 2021 Q21",
      gabarito: "A",
      troca: "Conectivos, explicação, finalidade e causa.",
    },
    {
      questao: "Q24 — colocação",
      prova: "VUNESP 2021 Q24",
      gabarito: "E",
      troca: "Colocação.",
    },
    {
      questao: "Q05 — conectivos",
      prova: "VUNESP 2023 Q05",
      gabarito: "A",
      troca: "Conectivos, conclusão e causa.",
    },
    {
      questao: "Q13 — adição",
      prova: "VUNESP 2023 Q13",
      gabarito: "D",
      troca: "Adição.",
    },
    {
      questao: "Q14 — concordância",
      prova: "VUNESP 2023 Q14",
      gabarito: "C",
      troca: "Concordância.",
    },
    {
      questao: "Q17 — reescrita",
      prova: "VUNESP 2023 Q17",
      gabarito: "A",
      troca: "Reescrita, finalidade.",
    },
    {
      questao: "Q22 — colocação",
      prova: "VUNESP 2023 Q22",
      gabarito: "A",
      troca: "Colocação.",
    },
    {
      questao: "Q23 — regência",
      prova: "VUNESP 2023 Q23",
      gabarito: "B",
      troca: "Regência.",
    },
    {
      questao: "Q08 — reescrita e coesão",
      prova: "VUNESP 08/09/2024 Q08",
      gabarito: "C",
      troca: "Reescrita e coesão.",
    },
    {
      questao: "Q10 — concordância",
      prova: "VUNESP 08/09/2024 Q10",
      gabarito: "C",
      troca: "Concordância.",
    },
    {
      questao: "Q15 — regência",
      prova: "VUNESP 08/09/2024 Q15",
      gabarito: "C",
      troca: "Regência.",
    },
    {
      questao: "Q16 — colocação",
      prova: "VUNESP 08/09/2024 Q16",
      gabarito: "A",
      troca: "Colocação.",
    },
    {
      questao: "Q22 — coesão",
      prova: "VUNESP 08/09/2024 Q22",
      gabarito: "D",
      troca: "Coesão.",
    },
    {
      questao: "Q23 — concordância nominal",
      prova: "VUNESP 08/09/2024 Q23",
      gabarito: "A",
      troca: "Concordância nominal.",
    },
    {
      questao: "Q02 — oposição",
      prova: "VUNESP Reaplicação 2024 Q02",
      gabarito: "B",
      troca: "Oposição.",
    },
    {
      questao: "Q06 — colocação",
      prova: "VUNESP Reaplicação 2024 Q06",
      gabarito: "C",
      troca: "Colocação.",
    },
    {
      questao: "Q08 — colocação desabonada",
      prova: "VUNESP Reaplicação 2024 Q08",
      gabarito: "B",
      troca: "Colocação desabonada.",
    },
    {
      questao: "Q09 — regência",
      prova: "VUNESP Reaplicação 2024 Q09",
      gabarito: "B",
      troca: "Regência.",
    },
    {
      questao: "Q17 — coesão",
      prova: "VUNESP Reaplicação 2024 Q17",
      gabarito: "C",
      troca: "Coesão.",
    },
    {
      questao: "Q18 — concordância",
      prova: "VUNESP Reaplicação 2024 Q18",
      gabarito: "D",
      troca: "Concordância.",
    },
    {
      questao: "Q23 — reescrita",
      prova: "VUNESP Reaplicação 2024 Q23",
      gabarito: "D",
      troca: "Reescrita.",
    },
    {
      questao: "Q24 — regência nominal",
      prova: "VUNESP Reaplicação 2024 Q24",
      gabarito: "B",
      troca: "Regência nominal.",
    },
    {
      questao: "Q04 — concordância + regência + colocação",
      prova: "VUNESP 2025 Q04",
      gabarito: "C",
      troca: "Concordância + regência + colocação.",
    },
    {
      questao: "Q14 — concordância",
      prova: "VUNESP 2025 Q14",
      gabarito: "E",
      troca: "Concordância.",
    },
    {
      questao: "Q16 — lacunas",
      prova: "VUNESP 2025 Q16",
      gabarito: "B",
      troca: "Lacunas.",
    },
    {
      questao: "Q04 — regência + colocação",
      prova: "VUNESP Analista 2025 Q04",
      gabarito: "E",
      troca: "Regência + colocação.",
    },
    {
      questao: "Q09 — concordância",
      prova: "VUNESP Analista 2025 Q09",
      gabarito: "B",
      troca: "Concordância.",
    },
    {
      questao: "Q05 — concordância",
      prova: "VUNESP Oficial 2024 Q05",
      gabarito: "A",
      troca: "Concordância.",
    },
    {
      questao: "Q06 — substituição",
      prova: "VUNESP Oficial 2024 Q06",
      gabarito: "B",
      troca: "Substituição.",
    },
    {
      questao: "Q11 — colocação",
      prova: "VUNESP Oficial 2024 Q11",
      gabarito: "A",
      troca: "Colocação.",
    },
    {
      questao: "Q16 — regência nominal",
      prova: "VUNESP Oficial 2024 Q16",
      gabarito: "D",
      troca: "Regência nominal.",
    },
    {
      questao: "Q20 — colocação",
      prova: "VUNESP Oficial 2024 Q20",
      gabarito: "B",
      troca: "Colocação.",
    },
    {
      questao: "Q05 — substituição",
      prova: "VUNESP Assistente 2024 Q05",
      gabarito: "E",
      troca: "Substituição.",
    },
    {
      questao: "Q06 — colocação",
      prova: "VUNESP Assistente 2024 Q06",
      gabarito: "C",
      troca: "Colocação.",
    },
    {
      questao: "Q07 — voz passiva",
      prova: "VUNESP Assistente 2024 Q07",
      gabarito: "A",
      troca: "Voz passiva.",
    },
    {
      questao: "Q12 — crase e regência",
      prova: "VUNESP Assistente 2024 Q12",
      gabarito: "E",
      troca: "Crase e regência.",
    },
    {
      questao: "Q05 — colocação",
      prova: "VUNESP Psicólogo 2024 Q05",
      gabarito: "C",
      troca: "Colocação.",
    },
    {
      questao: "Q06 — voz passiva",
      prova: "VUNESP Psicólogo 2024 Q06",
      gabarito: "E",
      troca: "Voz passiva.",
    },
    {
      questao: "Q08 — sintaxe",
      prova: "VUNESP Psicólogo 2024 Q08",
      gabarito: "A",
      troca: "Sintaxe.",
    },
    {
      questao: "+ 1 questão não identificada",
      prova: "VUNESP — contagem do app",
      gabarito: "—",
      troca: "Questão da contagem do app (50 em 10 provas) ainda não identificada — falta 1 para os 50; as 3 candidatas (2023 Q24, 08/09/2024 Q21, reaplicação 2024 Q19) não estão verificadas e não entram como questões da base.",
    },
  ],
  fraseGravar: "Concordância segue o sujeito, regência pede a preposição, colocação tem lugar certo.",
  fonte: FONTE_CELSO_CUNHA,
};

/**
 * Aula de Concordância verbal e nominal — Língua Portuguesa, 7º lugar
 * do Top 7 (12 questões em 6 provas de Escrevente, mais 4 de outros
 * cargos da mesma banca). Sem dia exato no plano: a Semana 2, de 21 a
 * 26/12/2026, é "Crase, Regência e Sintaxe". Áudio da Ária, 4min43s.
 * Base: as 12 questões contadas no app, só com ano, número e gabarito;
 * os exemplos são da regra, sem frase atribuída a questão sem fonte.
 */
export const AULA_CONCORDANCIA: AulaVunesp = {
  id: "aula-concordancia",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Concordância verbal e nominal",
  audio: "/aulas/aula-concordancia-voz-aria.mp3",
  duracaoAudio: "4min43s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/aula-concordancia-voz-aria.mp3", duracaoAudio: "4min43s" }],
  conceito: "Concordância verbal: o verbo concorda com o sujeito em número e pessoa. Sujeito no singular, verbo no singular. Sujeito no plural, verbo no plural. Concordância nominal: o nome — adjetivo, artigo, pronome, numeral — concorda em gênero e número com o termo a que se refere. \"A candidata aprovada\": \"aprovada\" é feminino e singular porque \"candidata\" é feminino e singular. O resumo verificado do assunto é este: o verbo concorda com o sujeito e o nome concorda com o termo a que se refere — a pegadinha muda o sujeito de lugar. A banca tira o sujeito do lugar de sempre, põe o verbo antes dele, e o senhor tem que achar quem manda no verbo antes de julgar o número.",
  diaADia: "Os exemplos abaixo são exemplos da regra, para treinar o olho. Não são frases das questões contadas — as frases das questões não constam nos dados contados. • \"Chegaram os candidatos.\" — o sujeito é \"os candidatos\", no plural, mas vem depois do verbo. O verbo obedece ao sujeito, não à posição: \"chegaram\", no plural. • \"Chegou o candidato.\" — o mesmo verbo, agora no singular, porque o sujeito é \"o candidato\", no singular. O que decide é o sujeito, não o verbo. • \"Os documentos foram assinados.\" — voz passiva: quem sofre a ação é o sujeito. O verbo concorda com \"os documentos\", no plural. A voz passiva aparece em 2 das 12 questões contadas (Assistente 2024, Q07; Psicólogo 2024, Q06). • \"A candidata aprovada assinou o termo.\" — concordância nominal: \"aprovada\" concorda com \"candidata\" — feminino, singular. • \"Os candidatos aprovados aguardavam o resultado.\" — \"aprovados\" concorda com \"candidatos\" — masculino, plural. O nome segue o termo a que se refere.",
  tabela: [
    { comando: "O verbo está certo?", procure: "Quem é o sujeito", certa: "O verbo no mesmo número e pessoa do sujeito", elimine: "A que põe o verbo no singular com sujeito no plural (ou o contrário)" },
    { comando: "O sujeito vem depois do verbo?", procure: "Ache o sujeito primeiro, onde ele estiver", certa: "\"Chegaram os candidatos\" — verbo no plural, sujeito no plural", elimine: "A que concorda o verbo com a palavra mais próxima, e não com o sujeito" },
    { comando: "É voz passiva?", procure: "Quem sofre a ação é o sujeito", certa: "O verbo concorda com o sujeito paciente: \"os documentos foram assinados\"", elimine: "A que concorda o verbo com quem pratica a ação" },
    { comando: "O nome (adjetivo, artigo) está certo?", procure: "O termo a que ele se refere", certa: "O nome no mesmo gênero e número do termo: \"a candidata aprovada\"", elimine: "A que deixa o nome no masculino com termo feminino, ou no singular com termo no plural" },
  ],
  pegadinha: "Concordância = 12 em 6 provas de Escrevente (2018, 2021, 2023, 08/09/2024, reaplicação 2024 e 2025), mais 4 questões de outros cargos da mesma banca — 12 no total. É o 7º lugar do Top 7 de Língua Portuguesa. A pegadinha muda o sujeito de lugar. É o resumo verificado do assunto: o sujeito não está onde o senhor espera — vem depois do verbo, ou longe dele — e a alternativa errada concorda o verbo com a palavra mais próxima, e não com o sujeito. Primeiro ache o sujeito; depois julgue o verbo. O padrão da VUNESP vale aqui também. Enunciado curto, comando direto, 5 alternativas; os 4 distratores trocam UM elemento (número, ator, conectivo, palavra, prazo). Em concordância, o elemento trocado costuma ser o número do verbo — singular no lugar do plural, ou o contrário. Não foi atribuída nenhuma troca específica a nenhuma questão, porque os dados contados não trazem as alternativas. A voz passiva aparece. Em 2 das 12 questões contadas, a concordância é cobrada na voz passiva (Assistente 2024, Q07, gabarito A; Psicólogo 2024, Q06, gabarito E). Na voz passiva, quem sofre a ação é o sujeito — e o verbo concorda com ele.",
  verificacao: "Na frase \"Chegou os candidatos\", o verbo está certo ou errado?",
  respostaVerificacao: "errado. O sujeito é \"os candidatos\", no plural — o certo é \"Chegaram os candidatos\". O verbo obedece ao sujeito, mesmo quando o sujeito vem depois dele.",
  base: [
    { questao: "Q07 — concordância verbal e nominal", prova: "VUNESP 2018, Escrevente Q07", gabarito: "A", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q24 — concordância verbal e nominal", prova: "VUNESP 2018, Escrevente Q24", gabarito: "E", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q03 — concordância verbal e nominal", prova: "VUNESP 2021, Escrevente Q03", gabarito: "D", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q14 — concordância verbal e nominal", prova: "VUNESP 2023, Escrevente Q14", gabarito: "C", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q10 — concordância verbal e nominal", prova: "VUNESP 08/09/2024, Escrevente Q10", gabarito: "C", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q23 — concordância nominal", prova: "VUNESP 08/09/2024, Escrevente Q23", gabarito: "A", troca: "Concordância nominal, conforme a contagem; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q18 — concordância verbal e nominal", prova: "VUNESP reaplicação 2024, Escrevente Q18", gabarito: "D", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q14 — concordância verbal e nominal", prova: "VUNESP 2025, Escrevente Q14", gabarito: "E", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q09 — concordância verbal e nominal", prova: "VUNESP 2025, Analista Q09", gabarito: "B", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q05 — concordância verbal e nominal", prova: "VUNESP 2024, Oficial Q05", gabarito: "A", troca: "Questão de concordância contada no app; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q07 — concordância na voz passiva", prova: "VUNESP 2024, Assistente Q07", gabarito: "A", troca: "A concordância é cobrada na voz passiva; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
    { questao: "Q06 — concordância na voz passiva", prova: "VUNESP 2024, Psicólogo Q06", gabarito: "E", troca: "A concordância é cobrada na voz passiva; os dados contados trazem apenas ano, número da questão e gabarito, sem as frases nem as alternativas — nenhuma troca específica atribuída." },
  ],
  fraseGravar: "Ache o sujeito primeiro; o verbo obedece a ele.",
  fonte: FONTE_CELSO_CUNHA,
};

/**
 * Todas as aulas: a amostra do Par 1, a de gramática e o lote aprovado
 * pelo dono em 11/12/2026 ("Empurra tudo isso para o aplicativo"):
 * Improbidade (11/12), Crase (12/12), Significação (15–17/12), Noções
 * Gerais (18/12), Concordância nominal aprofundada (23/12, dia dos
 * Pares 13 e 14), Morfologia (24/12), Sintaxe (25/12) e Concordância
 * (26/12) — texto + áudio da Ária em cada uma. A amostra continua
 * sendo a primeira (quebra-galho dos dias sem aula própria).
 */
/**
 * SEQUÊNCIA LÓGICA APROFUNDADA — Raciocínio Lógico, padrão aprofundado
 * do dono (11/12/2026): 2 questões reais da VUNESP, de 2 provas
 * diferentes (Escrevente 2024 Q99 e Escrevente 2025 Q69), mapa
 * completo de cada uma — elemento central (o bloco, o primeiro da
 * corrente) e onde ele está, termo pedido e onde ele está, conta
 * passo a passo e o que a banca usou nas erradas. Base contada do
 * app: Sequências numéricas e figurais, 18 questões em 10 provas.
 * Dia do plano: 25/01/2027 (Semana 7 — Raciocínio Lógico, Fase 2).
 * Áudio da Ária, 14min38s. Aprovada pelo dono em 11/12/2026.
 */
export const AULA_SEQUENCIA_LOGICA_APROFUNDADA: AulaVunesp = {
  id: "aula-sequencia-logica-aprofundada",
  deck: "fase2",
  parId: 0,
  materia: "Raciocínio Lógico",
  assunto: "Sequência lógica aprofundada: ache o bloco, ache o primeiro",
  audio: "/aulas/aula-sequencia-logica-aprofundada-voz-aria.mp3",
  duracaoAudio: "14min38s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/aula-sequencia-logica-aprofundada-voz-aria.mp3", duracaoAudio: "14min38s" }],
  conceito: "Sequência lógica é uma fila de números com um padrão que se repete. A banca não pede para o senhor escrever a fila inteira: pede um termo longe, ou a posição de um valor longe. Quem tenta contar termo a termo, um por um, se perde no meio do caminho. Na contagem do aplicativo, Sequências numéricas e figurais somam 18 questões em 10 provas, e o resumo é este: procure o padrão em blocos — a VUNESP repete blocos de 3 (e, como a Questão 1 mostra, também blocos de 2, os pares). O elemento central é o primeiro de cada bloco. Ele é quem não depende de ninguém dentro do bloco: os outros termos do bloco nascem dele, somando ou multiplicando. E os primeiros de todos os blocos formam a sua própria sequência, simples, em linha reta. É a regra do senhor: tudo é quantidade — conte blocos, não termos. O método, em 3 passos: • 1. Ache o bloco: de quantos em quantos o padrão se repete? (pares de 2, blocos de 3...) • 2. Ache o primeiro: como o primeiro de cada bloco anda? (desce de 1 em 1, de 2 em 2...) • 3. Conte blocos, não termos: o termo pedido está em qual bloco? A posição sai da conta de blocos, sem escrever a sequência inteira.",
  diaADia: "Questão 1, os pares: imagine terrenos um do lado do outro. O primeiro terreno é um quadrado de 20 por 20: área 400. O vizinho é um retângulo de 20 por 21: área 420. O próximo par é menor: quadrado de 19 por 19, área 361, e retângulo de 19 por 20, área 380. Cada par encolhe um passo, até o quadrado de 1 por 1 e, no fim, zero e zero. Quem manda em cada par é o lado do quadrado: 20, 19, 18, 17... descendo de 1 em 1. Questão 2, os blocos de 3: imagine o saldo de uma conta em blocos de 3 dias. No primeiro dia do bloco, o saldo é 200. No segundo dia, sobem 7: 207. No terceiro, sobem 2: 209. Aí vem a conta grande: descem 11, e o bloco seguinte começa com 198. Cada bloco de 3 dias termina 2 abaixo de onde começou. O saldo anda para frente e para trás dentro do bloco, mas o primeiro dia de cada bloco desce em linha reta: 200, 198, 196, 194... É essa linha reta que resolve a questão.",
  tabela: [
    { comando: "1 Escrevente 2024 — Alt. A (37)", procure: "Termos pedidos: 19º = 121, 24º = 90", certa: "121 − 90 = 31", elimine: "Vizinho de fora: contagem de posição/par errada" },
    { comando: "1 Escrevente 2024 — Alt. B (25)", procure: "Termos pedidos: 19º = 121, 24º = 90", certa: "121 − 90 = 31", elimine: "Vizinho de fora: contagem de posição/par errada" },
    { comando: "1 Escrevente 2024 — Alt. C (34)", procure: "Número que manda um a mais nos dois termos", certa: "144 − 110 = 34", elimine: "Par errado: um a mais" },
    { comando: "1 Escrevente 2024 — Alt. D (28)", procure: "Número que manda um a menos nos dois termos", certa: "100 − 72 = 28", elimine: "Par errado: um a menos" },
    { comando: "1 Escrevente 2024 — Alt. E (31)", procure: "19º = primeiro do 10º par (11²); 24º = segundo do 12º par (9×10)", certa: "121 − 90 = 31 — gabarito (letra B na Versão 1 oficial)", elimine: "Combina? Sim" },
    { comando: "2 Escrevente 2025 — Alt. A (301)", procure: "Zero é par: só pode ser primeiro de bloco; 100 descidas de 200 a 0", certa: "1 + 3×100 = 301 — gabarito (letra D na Versão 1 oficial)", elimine: "Combina? Sim" },
    { comando: "2 Escrevente 2025 — Alt. B (323)", procure: "Posição 323: a sequência já passou do zero", certa: "Valor na posição 323: −7", elimine: "Blocos a mais" },
    { comando: "2 Escrevente 2025 — Alt. C (312)", procure: "Posição 312: a sequência já passou do zero", certa: "Valor na posição 312: 3", elimine: "Blocos a mais" },
    { comando: "2 Escrevente 2025 — Alt. D (292)", procure: "Posição 292: 3 blocos antes do zero", certa: "Valor na posição 292: ainda é 6", elimine: "Parou 3 blocos antes" },
    { comando: "2 Escrevente 2025 — Alt. E (295)", procure: "Posição 295: 2 blocos antes do zero", certa: "Valor na posição 295: ainda é 4", elimine: "Parou 2 blocos antes" },
  ],
  pegadinha: "Nas 2 provas, a banca esconde o meio e cerca a certa com vizinhos: • 1. Reticências escondem o meio. A banca mostra o começo e o fim e pede o meio. Não tente completar a sequência inteira: ache o bloco e pule para o termo pedido. • 2. Alternativas vizinhas. Valores de 3 em 3 (25, 28, 31, 34, 37) e posições vizinhas (292, 295, 301, 312, 323) cercam a certa. Elas nascem de um erro só: um par a mais, um par a menos, um bloco a mais, um bloco a menos. • 3. Contar termo a termo. É o caminho para se perder. Conte blocos: posição ímpar/par no bloco de 2; posição de 3 em 3 no bloco de 3. • 4. Esquecer o 1 do começo. A primeira posição é 1, não 0. Na Questão 2, é o \"+1\" que separa 300 de 301. • 5. A letra muda de versão. Confira o valor da resposta, nunca a letra: o 31 já foi letra B e o 301 já foi letra D, em outras versões das mesmas provas.",
  verificacao: "Na sequência da Questão 2, depois do bloco que começa com 194, qual é o primeiro número do bloco seguinte, e em que posição ele está?",
  respostaVerificacao: "192, na posição 13. O primeiro de cada bloco desce de 2 em 2 (194 menos 2 é 192) e mora de 3 em 3 posições (10 mais 3 é 13).",
  base: [
    { questao: "Questão 1 — TJ-SP Escrevente Q99", prova: "VUNESP 2024, TJ-SP Escrevente (08/09/2024), Q99 (Qconcursos Q3174111; gabarito oficial Versão 1: 99-B)", gabarito: "31 (E nesta ordem; B na Versão 1)", troca: "valores vizinhos de 3 em 3 (25, 28, 34, 37) para quem pega o par errado; reticências escondem o meio e os termos pedidos ficam longe um do outro." },
    { questao: "Questão 2 — TJ-SP Escrevente Q69", prova: "VUNESP 2025, TJ-SP Escrevente, Q69 (Qconcursos Q3769049; gabarito oficial Versão 1: 69-D)", gabarito: "301 (A nesta ordem; D na Versão 1)", troca: "posições vizinhas (292, 295, 312, 323) para quem erra o número de blocos; a sequência anda para frente e para trás dentro do bloco para parecer bagunçada." },
  ],
  fraseGravar: "Ache o bloco, ache o primeiro: quem manda na sequência é o primeiro de cada bloco.",
  temas: [
    {
      titulo: "Questão 1 — VUNESP 2024, TJ-SP Escrevente, Q99 — resposta 31",
      conceito: "Comando: \"Considere a sequência de números a seguir: 400, 420, 361, 380, 324, 342, 289, …, 9, 12, 4, 6, 1, 2, 0, 0. Seguindo o mesmo padrão lógico de formação, o décimo nono termo menos o vigésimo quarto termo é igual a\" • a) 37. • b) 25. • c) 34. • d) 28. • e) 31. (Resposta: 31, letra E nesta ordem; na Versão 1 oficial, letra B.)",
      diaADia: "O elemento central e onde ele está: o bloco aqui é o par — 2 termos por vez. O primeiro do par é um quadrado perfeito: 400 é 20 vezes 20; 361 é 19 vezes 19; 324 é 18 vezes 18; 289 é 17 vezes 17. O segundo do par é o primeiro número vezes o seguinte: 20 vezes 21 é 420; 19 vezes 20 é 380. O número que manda, o lado do quadrado, desce de 1 em 1: 20, 19, 18, 17... até 0. No alto da folha, escreva os pares um embaixo do outro, com o número que manda do lado: 20 → 400, 420; 19 → 361, 380; 18 → 324, 342; 17 → 289... Não escreva todos os pares. Escreva o começo para enxergar o padrão e pule direto para os pares pedidos. Os termos pedidos e onde eles estão: a banca pede dois termos longe um do outro, escondidos atrás das reticências. • Décimo nono termo: posição ímpar é sempre o primeiro do par. O termo 19 é o primeiro do décimo par (pares ocupam as posições 1–2, 3–4, 5–6... o décimo par ocupa 19–20). O número que manda no décimo par: o primeiro par é o 20, então o décimo é 20 menos 9, ou seja, 11. Primeiro do par é o quadrado: 11 vezes 11 é 121. No meio da folha, escreva: \"19º = 121\". • Vigésimo quarto termo: posição par é sempre o segundo do par. O termo 24 é o segundo do décimo segundo par (posições 23–24). O número que manda: 20 menos 11, ou seja, 9. Segundo do par é o número vezes o seguinte: 9 vezes 10 é 90. Embaixo, escreva: \"24º = 90\". • A conta: 121 menos 90 é 31. Confira pelo chute do número redondo: 120 menos 90 é 30, e a alternativa mais perto de 30 é 31. Bate. Nas erradas, o que a banca usou para confundir: as alternativas são 25, 28, 31, 34 e 37 — valores vizinhos, de 3 em 3, cercando a resposta certa. O termo usado para confundir é o valor próximo de quem conta o par errado: • 28 é a conta de quem pega o número que manda um a menos nos dois termos: 10 vezes 10 é 100, 8 vezes 9 é 72, 100 menos 72 é 28. É o erro de quem começa a contar os pares do 19 em vez do 20, ou pula um par no caminho. • 34 é a conta de quem pega o número que manda um a mais nos dois termos: 12 vezes 12 é 144, 10 vezes 11 é 110, 144 menos 110 é 34. • 37 e 25 são os vizinhos de fora da cerca: valores próximos para quem erra a contagem da posição ou do par e depois chuta perto do que achou.",
      tabela: [
        { comando: "Alternativa A — 37", procure: "Termos pedidos: 19º = 121 (11²), 24º = 90 (9×10)", certa: "121 − 90 = 31", elimine: "O que a banca usou: vizinho de fora da cerca, para quem erra a contagem da posição ou do par." },
        { comando: "Alternativa B — 25", procure: "Termos pedidos: 19º = 121 (11²), 24º = 90 (9×10)", certa: "121 − 90 = 31", elimine: "O que a banca usou: vizinho de fora da cerca, para quem erra a contagem da posição ou do par." },
        { comando: "Alternativa C — 34", procure: "Número que manda um a mais nos dois termos: 12 e 10", certa: "144 − 110 = 34", elimine: "O que a banca usou: o par errado, um a mais — termo usado: 34." },
        { comando: "Alternativa D — 28", procure: "Número que manda um a menos nos dois termos: 10 e 8", certa: "100 − 72 = 28", elimine: "O que a banca usou: o par errado, um a menos (começar do 19 em vez do 20, ou pular um par) — termo usado: 28." },
        { comando: "Alternativa E — 31, a certa", procure: "19º = primeiro do 10º par (11² = 121); 24º = segundo do 12º par (9×10 = 90)", certa: "121 − 90 = 31. É o gabarito: E nesta ordem (letra B na Versão 1 oficial).", elimine: "Confira pelo chute do número redondo: 120 − 90 = 30; a alternativa mais perto de 30 é 31." },
      ],
      pegadinha: "Truque da Questão 1: a banca esconde o meio da sequência com reticências e pede dois termos longe um do outro, cercados por valores vizinhos; quem conta par a par, achando o número que manda, chega sem escrever a sequência inteira.",
    },
    {
      titulo: "Questão 2 — VUNESP 2025, TJ-SP Escrevente, Q69 — resposta 301",
      conceito: "Comando: \"Considere a sequência 200, 207, 209, 198, 205, 207, 196, 203, 205, 194, … Essa sequência tem alguns elementos que se repetem, como, por exemplo, o 205, que está nas posições 5 e 9, e alguns elementos que ocorrem apenas uma vez, como o 0 (zero), que se encontra na posição\" • a) 301. • b) 323. • c) 312. • d) 292. • e) 295. (Resposta: 301, letra A nesta ordem; na Versão 1 oficial, letra D.)",
      diaADia: "O elemento central e onde ele está: o bloco aqui é de 3 termos. Dentro do bloco: sobe 7, sobe 2; para abrir o bloco seguinte, desce 11. Confira: 200, mais 7 é 207, mais 2 é 209, menos 11 é 198 — e começa de novo: 198, 205, 207, menos 11 é 196. O primeiro de cada bloco desce de 2 em 2: 200, 198, 196, 194... e mora nas posições 1, 4, 7, 10 — de 3 em 3. No alto da folha, escreva os blocos um embaixo do outro, alinhando os primeiros numa coluna só, e circule essa coluna: 200 | 207 209; 198 | 205 207; 196 | 203 205; 194 | ... A coluna circulada é a sequência que importa: 200, 198, 196, 194, descendo de 2 em 2. O termo pedido e onde ele está: a banca pede a posição do zero. Primeiro, onde o zero pode morar: os primeiros de bloco são pares (200, 198, 196...); os segundos são ímpares (par mais 7) e os terceiros também (par mais 9). O zero é par, então ele só pode ser primeiro de bloco — e aparece uma vez só, como o comando avisa. Agora a conta, no meio da folha: de 200 até 0, tirando 2 de cada vez, são 100 descidas. Cada descida é um bloco inteiro, 3 posições. A posição do zero é a posição do primeiro bloco, que é 1, mais 3 vezes 100: 1 mais 300 é 301. Escreva embaixo: \"posição do 0 = 1 + 3×100 = 301\". Confira pelo chute do número redondo: 100 blocos vezes 3 é 300, mais o 1 do começo, 301 — é a alternativa que mora colada no 300. Nas erradas, o que a banca usou para confundir: o termo usado é a posição próxima, de quem erra o número de blocos: • 295 é parar 2 blocos antes: a posição 295 é primeiro de bloco, mas o valor lá ainda é 4, não é o zero. • 292 é parar 3 blocos antes: na posição 292 o valor ainda é 6. • 312 e 323 são contar blocos a mais: nessas posições a sequência já passou do zero faz tempo — na posição 312 o valor é 3, e na 323 já é negativo, menos 7.",
      tabela: [
        { comando: "Alternativa A — 301, a certa", procure: "Zero é par: só pode ser primeiro de bloco; de 200 a 0 são 100 descidas de 2", certa: "Posição = 1 + 3×100 = 301. É o gabarito: A nesta ordem (letra D na Versão 1 oficial).", elimine: "Confira pelo chute do número redondo: 100 blocos × 3 = 300, mais o 1 do começo, 301." },
        { comando: "Alternativa B — 323", procure: "Posição 323: blocos a mais", certa: "Valor na posição 323: −7 — já passou do zero", elimine: "O que a banca usou: contar blocos a mais — termo usado: 323." },
        { comando: "Alternativa C — 312", procure: "Posição 312: blocos a mais", certa: "Valor na posição 312: 3 — já passou do zero", elimine: "O que a banca usou: contar blocos a mais — termo usado: 312." },
        { comando: "Alternativa D — 292", procure: "Posição 292: 3 blocos antes do zero", certa: "Valor na posição 292: ainda é 6", elimine: "O que a banca usou: parar 3 blocos antes — termo usado: 292." },
        { comando: "Alternativa E — 295", procure: "Posição 295: 2 blocos antes do zero", certa: "Valor na posição 295: ainda é 4", elimine: "O que a banca usou: parar 2 blocos antes — termo usado: 295." },
      ],
      pegadinha: "Truque da Questão 2: a sequência anda para frente e para trás dentro do bloco para parecer bagunçada, mas o primeiro de cada bloco desce de 2 em 2 em linha reta — e é só essa linha que o senhor precisa contar.",
    },
  ],
};

/**
 * Aula de Matemática — regra de três simples pelo método da tecelã
 * (pedido do dono, 14/12/2026): a Dona Maria ensina a filha Lúcia
 * discorrendo cada linha da questão e dizendo o que pegar de cada
 * uma (receita, ritmo, comando), fração como novelo cortado e a
 * comparação de quem gastou mais/menos no fim. Questão real da base:
 * VUNESP 2023, Peruíbe, Auxiliar de Transporte Escolar (Q4197575,
 * gabarito oficial D confirmado), a mesma do Caderno Muse 5.
 * Dia do plano: 03/02/2027 (Semana 8 — Matemática, Pares 23 e 24;
 * o Par 23 é Regra de três composta). Áudio da Aria, 5min42s.
 */
export const AULA_MATEMATICA_TECELA_REGRA_DE_TRES: AulaVunesp = {
  id: "aula-matematica-tecela-regra-de-tres",
  deck: "fase2",
  parId: 23,
  materia: "Matemática",
  assunto: "Regra de três simples e composta: a tecelã ensina",
  audio: "/aulas/matematica-tecela-regra-de-tres-voz-aria.mp3",
  duracaoAudio: "5min42s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/matematica-tecela-regra-de-tres-voz-aria.mp3", duracaoAudio: "5min42s" }],
  conceito: "Regra de três simples é a receita da tecelã: um par conhecido, um par com pergunta, proporção mantida. A Dona Maria, tecelã há quarenta anos, ensina a filha Lúcia: para tecer 1 blusa, gasto 2 novelos de lã; a encomenda é de 5 blusas iguais — quantos novelos separar? Lúcia conta: 1 blusa, 2 novelos; 2 blusas, 4; 3, 6; 4, 8; 5 blusas, 10 novelos. O que aumenta de um lado, aumenta igual do outro: dobrou a blusa, dobrou o novelo. O método é discorrer cada linha da questão dizendo o que pegar de cada uma: a receita conhecida (o par de valores dado), o ritmo que não muda (a proporção mantida) e o comando (a encomenda e o que a questão pede no final). Pegou os três, multiplica cruzado, divide pelo que sobrou e a resposta aparece.",
  diaADia: "Questão real, linha por linha: 'Uma máquina produz 8 peças em 9 minutos. Mantendo-se o mesmo ritmo de produção, o tempo necessário para essa máquina produzir 200 peças é de' — A) 2 horas e 15 minutos. B) 2 horas e 45 minutos. C) 3 horas e 15 minutos. D) 3 horas e 45 minutos. E) 4 horas e 15 minutos. Linha 1, a receita: 8 peças levam 9 minutos — guarda esse par. Linha 2, o ritmo: a receita não muda, igual à blusa que gasta sempre o mesmo novelo. Linha 3, o comando: a encomenda é 200 peças e a pergunta pede o tempo — quem não lê o comando responde outra coisa. Junta: 8 peças → 9 minutos; 200 peças → ? minutos. Pega isso com isso: 200 × 9 = 1.800. Faz isso: 1.800 ÷ 8 = 225 minutos. As alternativas estão em horas e minutos, então converte: 225 ÷ 60 = 3 horas, sobram 45 minutos. Resposta: 3 horas e 45 minutos, letra D. Fração é novelo cortado: para 1 blusa, 3/4 de meada; para 2 blusas, 2 × 3/4 = 6/4 = 1 meada e meia — o número de cima é quantos pedaços se pega, o de baixo é em quantos pedaços cortaram o novelo. E se o comando pedir quem gastou mais ou menos, calcule o total de cada uma primeiro: Marta fez 4 blusas a 2 novelos = 8; Rosa fez 3 blusas a 3 novelos = 9; Rosa gastou mais, 1 novelo a mais — quem gastou mais só aparece no fim.",
  tabela: [
    { comando: "Linha da receita", procure: "O par conhecido: 8 peças em 9 minutos", certa: "Guarda o par: 8 → 9", elimine: "Não comece a conta sem a receita" },
    { comando: "Linha do ritmo", procure: "'Mantendo-se o mesmo ritmo': a proporção não muda", certa: "Cada peça gasta o mesmo tempo", elimine: "Ritmo trocado no meio é outra questão" },
    { comando: "Linha do comando", procure: "A encomenda (200 peças) e o que pede (o tempo)", certa: "200 → ? minutos", elimine: "Responder peça ou ritmo em vez de tempo" },
    { comando: "A conta", procure: "Multiplica cruzado e divide pelo que sobrou", certa: "200 × 9 = 1.800; 1.800 ÷ 8 = 225 minutos", elimine: "Dividir pelo número errado do par" },
    { comando: "A unidade", procure: "Alternativas em horas e minutos", certa: "225 ÷ 60 = 3h45 — letra D", elimine: "Marcar 225 sem converter" },
  ],
  pegadinha: "Onde a banca troca um elemento para confundir: • 1. Unidade trocada: a conta sai em minutos e as alternativas estão em horas e minutos — converta antes de marcar. • 2. Gasto × sobra: 'gastou 3/4' é diferente de 'sobrou 3/4' — leia se o comando pede o gasto ou a sobra. • 3. Número grande para apressar: na comparação, quem fez mais blusas nem sempre gastou mais — calcule o total de cada uma e só depois compare. • 4. Comando trocado: 'quem gastou mais', 'quantos a mais' e 'quantos a menos' são três respostas diferentes com a mesma conta.",
  verificacao: "Uma máquina produz 8 peças em 9 minutos. Mantendo o mesmo ritmo, quanto tempo ela leva para produzir 40 peças?",
  respostaVerificacao: "45 minutos. Receita 8 → 9, encomenda 40 → ?: 40 × 9 = 360; 360 ÷ 8 = 45 minutos.",
  base: [
    { questao: "Questão da aula — máquina e peças", prova: "VUNESP 2023, Prefeitura de Peruíbe-SP, Auxiliar de Transporte Escolar (Qconcursos Q4197575; gabarito oficial confirmado em 13/12/2026)", gabarito: "D (3 horas e 45 minutos)", troca: "a conta sai em minutos (225) e as alternativas estão em horas e minutos; vizinhas de 30 em 30 minutos cercam a certa para quem converte errado ou tem pressa." },
  ],
  fraseGravar: "Cada linha entrega uma coisa: receita, ritmo e pergunta. Pegou os três, a resposta aparece.",
};


/**
 * Aula de Conectivos e ideia central — Pares 7 e 8, Semana 1 de
 * Língua Portuguesa (17/12/2026), refeita e aprovada pelo dono em
 * 18/12/2026 ("Ótima") já nas regras novas dele: áudio começa com
 * "Olá, vamos conversar sobre...", sem citar o nome dele, com
 * objetividade, demonstrando como a banca troca e induz ao erro
 * (o certo ao lado da troca, onde olhar primeiro) e finalizando
 * com uma situação hipotética. Áudio da Ária, 6min01s, em
 * `public/aulas/` (upload web do GitHub, como os demais).
 * Substitui a de Significação em 17/12 (dia dos Pares 7 e 8);
 * Significação mantém 15 e 16/12.
 */
export const AULA_CONECTIVOS_E_IDEIA_CENTRAL: AulaVunesp = {
  id: "aula-conectivos-e-ideia-central-pares-7-e-8",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Conectivos e ideia central — Pares 7 e 8",
  audio: "/aulas/aula-conectivos-e-ideia-central-pares-7-e-8-voz-aria.mp3",
  duracaoAudio: "6min01s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/aula-conectivos-e-ideia-central-pares-7-e-8-voz-aria.mp3", duracaoAudio: "6min01s" }],
  conceito: "Par 7, conectivos: conectivo troca por conectivo de mesmo valor, na mesma ordem. Valor mudou, a alternativa cai. Embora é concessão (apesar de, ainda que); entretanto é adversidade — outro valor. Enquanto pode ser qualidade (na qualidade de) ou tempo (no momento de): pergunte se a frase fala de quando, ou do que a coisa é. Na ordem de causa e consequência, leia o comando, marque a ordem pedida e confira a primeira metade da alternativa: ordem trocada cai na hora. Par 8, ideia central: é a tese do texto inteiro. Detalhe sustenta a tese, mas não é a tese. A alternativa resume o texto inteiro, ou só um pedaço? Só um pedaço é detalhe — e detalhe não é objetivo. Sete liga, oito resume.",
  diaADia: "Situação hipotética: embora o trânsito esteja pesado, o motorista chega ao destino, em razão de conhecer os atalhos da cidade. Embora troca por ainda que (concessão); a troca da banca é entretanto (adversidade) — valor mudou, cai. A ordem: primeiro a consequência (chega ao destino), depois a causa (em razão de conhecer os atalhos); a troca da banca é inverter — ordem trocada, cai. E a ideia central da situação é chegar ao destino apesar do trânsito, graças aos atalhos: o trânsito pesado é detalhe, o atalho é detalhe, a tese é chegar.",
  tabela: [
    { comando: "\"enquanto\" e \"embora\" — substituir os dois, na ordem", procure: "O valor de cada um: qualidade e concessão", certa: "\"na qualidade de\" e \"ainda que\", juntos, nessa ordem", elimine: "Acerto parcial: acertar um e errar o outro — a alternativa inteira cai" },
    { comando: "\"enquanto obra passível de proteção\"", procure: "É qualidade ou tempo? É do que a coisa é", certa: "\"na qualidade de\"", elimine: "\"no momento de\" — a banca troca qualidade por tempo" },
    { comando: "\"embora esses vetores não reproduzam\"", procure: "Embora concede e continua: concessão", certa: "\"ainda que\"", elimine: "\"entretanto\" — adversidade, outro valor" },
    { comando: "Consequência e causa, nessa ordem", procure: "A primeira metade da alternativa é a consequência", certa: "Não havia vida na profundeza, em razão da ausência de luz solar", elimine: "Causa primeiro, consequência depois — ordem invertida" },
    { comando: "Objetivo do texto / o que o autor ressalta", procure: "O que resume o texto inteiro", certa: "A tese que o texto inteiro sustenta", elimine: "Detalhe como tese; inverter; trocar dado; inventar; trocar o agente" },
  ],
  pegadinha: "Como a banca troca e induz ao erro, questão por questão. Conectivos (VUNESP 2025): acerto parcial — uma alternativa acerta o primeiro substituto e erra o segundo, outra faz o contrário; teste os dois juntos, na ordem. \"No momento de\" troca qualidade por tempo; \"entretanto\" troca concessão por adversidade. Causa e consequência (Oficial de Justiça 2024): a banca inverte a ordem pedida no comando — parece certo, mas o comando pediu o contrário. Ideia central (Oficial de Justiça 2024, mistérios do oceano): inverter (ratificando o consenso antigo, quando o texto mostra descoberta nova), trocar dados (séculos por anos, espécies estimadas por abrigadas) e inventar contraponto entre vida marinha e terrestre. Cuidado com o livro: inventar leitor contumaz combatendo o abandono, inverter a causa (deixar de ler para que os livros não sejam vendidos) e trocar o dono do medo — o medo é dos livros, não de perder espaços. Descoberta rápida: quem faz, quem sente, qual é a causa? Agente trocado ou causa invertida, cai.",
  verificacao: "Embora chova, sai para trabalhar: embora troca por ainda que ou por entretanto? E uma alternativa que resume só a montanha do fundo do oceano traz o objetivo do texto?",
  respostaVerificacao: "Ainda que, porque embora é concessão; entretanto é adversidade. E a montanha é detalhe, não é o objetivo do texto inteiro.",
  base: [
    { questao: "Conectivos — enquanto e embora", prova: "VUNESP 2025", gabarito: "\"na qualidade de\" e \"ainda que\"", troca: "acerto parcial; \"no momento de\" (tempo no lugar de qualidade) e \"entretanto\" (adversidade no lugar de concessão)." },
    { questao: "Consequência e causa, nessa ordem", prova: "VUNESP 2024, TJ-SP Oficial de Justiça", gabarito: "não havia vida na profundeza oceânica, em razão da ausência de luz solar", troca: "ordem invertida: causa primeiro, consequência depois." },
    { questao: "Objetivo do texto — mistérios do oceano", prova: "VUNESP 2024, TJ-SP Oficial de Justiça", gabarito: "evidenciar descobertas nas profundezas do oceano, viáveis graças a recursos tecnológicos", troca: "inverter (consenso antigo), trocar dados (séculos/anos, estimadas/abrigadas) e inventar contraponto." },
    { questao: "O que o autor ressalta — Cuidado com o livro", prova: "VUNESP, crônica Cuidado com o livro (Par 8)", gabarito: "novo padrão social: leitores raramente vistos lendo em locais públicos", troca: "inventar leitor contumaz, inverter a causa e trocar o dono do medo." },
  ],
  fraseGravar: "Mesmo valor, na ordem. Detalhe não é tese. Sete liga, oito resume.",
};

/**
 * Aula de Revisão de crase e regência — Semana 2 de Língua
 * Portuguesa, estudo de 25/12/2026 (revisão de crase e regência,
 * sem juntar com o sábado). Aprovada pelo dono em 24/12/2026, já
 * nas regras dele: áudio começa com "Olá, vamos conversar
 * sobre...", sem citar o nome dele, demonstrando como a banca
 * troca e induz ao erro e finalizando com uma situação
 * hipotética. Áudio único nas duas vozes (IJirêh e Aria),
 * 6min24s, em `public/aulas/` (upload web do GitHub, como os
 * demais). Substitui a de Sintaxe em 25/12 (dia da revisão);
 * Sintaxe continua na biblioteca e na lista do fone.
 */
export const AULA_REVISAO_CRASE_E_REGENCIA: AulaVunesp = {
  id: "aula-revisao-crase-e-regencia",
  deck: "fase1",
  parId: 0,
  materia: "Língua Portuguesa",
  assunto: "Revisão de crase e regência",
  audio: "/aulas/aula-revisao-crase-e-regencia-vozes-ijireh-e-aria.mp3",
  duracaoAudio: "6min24s",
  vozes: [{ id: "palhaco", rotulo: "IJirêh e Aria", audio: "/aulas/aula-revisao-crase-e-regencia-vozes-ijireh-e-aria.mp3", duracaoAudio: "6min24s" }],
  conceito: "Revisão pelo erro, sem assunto novo: rever os erros, refazer as questões erradas, praticar questões de Língua Portuguesa e gravar as frases. Na contagem das provas reais, a crase apareceu 17 vezes em 15 provas, muitas vezes mascarada pela regência. Por isso, quem decide primeiro a regência enxerga a crase depois. As duas perguntas da crase, na ordem: primeiro, quem manda na frase pede a preposição a? Segundo, a palavra seguinte é feminina e vem com artigo definido? Só com os dois sim é que o a vira à, com crase. Faltou um sim, fica só a, sem acento.",
  diaADia: "Pense numa corrida: antes de aceitar, confere-se o endereço e o destino. Na crase é igual — primeiro quem manda, depois a palavra seguinte. Erro um, crase proibida: antes de palavra masculina, de artigo indefinido, de pronome pessoal, de verbo no infinitivo e de numeral, não há crase (devido a um sistema; inspiração a milhões de pessoas; recorrer a provocações, sem artigo definido). Erro dois, crase obrigatória que passou despercebida: recorrer à ajuda, agradou à personagem, em relação às redes sociais, às pessoas, à histórica concentração, à criação, às agressões. Erro três, a regência mascarando a crase: a crase certinha e a alternativa caindo pela preposição errada. Erro quatro, a sequência de lacunas: à qual e às quais estão certos, mas uma só lacuna proibida, como à um, derruba a sequência toda.",
  tabela: [
    { comando: "Há crase ou não?", procure: "Quem manda pede a? A palavra seguinte é feminina com artigo definido?", certa: "Dois sim: à, com crase", elimine: "Faltou um sim e a alternativa põe crase mesmo assim" },
    { comando: "Crase proibida", procure: "Masculino, artigo indefinido, pronome pessoal, infinitivo ou numeral depois", certa: "Só a, sem acento: devido a um sistema, a milhões, a ela", elimine: "À um, à ela, à ele — sempre errados" },
    { comando: "É aquele / aquela / aquilo?", procure: "Troque por este: ficou a este?", certa: "Àquele / àquela / àquilo, com crase", elimine: "Aquele sem crase quando o verbo pede a; ou crase quando não pede (vi aquele filme)" },
    { comando: "Regência mascarando a crase", procure: "A preposição que a palavra pede: necessidade de, apta a, aspiração a, cioso de, proficiência em, alertar alguém de que, recorrer a, agradar a, anseiar por, prescindir de, reiterar direto", certa: "A preposição certa, com a crase julgada depois", elimine: "Preposição trocada com a crase bonita — cai do mesmo jeito" },
    { comando: "Regência verbal", procure: "A lista: anseiar por, esquecer-se de, onde é lugar e aonde é destino, apresentado a alguém, fazê-lo tornar-se realidade", certa: "Anseia por, esquece de, aonde é destino, apresentado a, fazê-lo", elimine: "Anseia a; fazer ele; fazê-lo torná-lo" },
    { comando: "Sequência de lacunas", procure: "Lacuna por lacuna, sem pular nenhuma", certa: "Todas certas, na ordem", elimine: "Uma lacuna errada derruba a alternativa inteira" },
  ],
  pegadinha: "Troca da banca nesta revisão: ela troca um elemento só. Troca um a por à numa lacuna só. Troca a preposição certa por outra, deixando a crase certa. Ou esconde o erro no pronome, como em fazer ele, ou em fazê-lo torná-lo. A frase parece bonita, mas um erro só derruba a alternativa inteira. Descoberta rápida: julgue a regência primeiro, lacuna por lacuna, e diga a peladinha em voz alta — onde deveria ter olhado? Na regência, na palavra seguinte, ou na lacuna que foi pulada? Quem nomeia o erro não repete o erro.",
  verificacao: "Diga as duas perguntas da crase, o teste do aquele e a lista da regência verbal.",
  respostaVerificacao: "Quem manda pede a? A palavra seguinte é feminina com artigo definido? Dois sim, tem crase. A este vira àquele; só este fica aquele. E a lista: anseia por, esquece de, aonde é destino, apresentado a, fazê-lo.",
  base: [
    { questao: "Q02 — lacunas a/à", prova: "VUNESP 2025 Q02", gabarito: "B", troca: "Lacunas a/à — \"à qual … a milhões de pessoas … às\": uma lacuna errada derruba a sequência." },
    { questao: "Q24 — crase mascarada em regência", prova: "VUNESP 2024 (reaplicação) Q24", gabarito: "B", troca: "Regência mascarada — \"cioso da atuação\": julgar pela regência, não pelo som." },
    { questao: "Q12 — crase e regência", prova: "VUNESP 2024, Assistente Q12", gabarito: "E", troca: "Crase mascarada em regência: a preposição decide antes da crase." },
  ],
  fraseGravar: "Julgue a regência primeiro, lacuna por lacuna. A crase certa não salva a regência errada.",
  fonte: FONTE_CELSO_CUNHA,
};


/**
 * Aula de Matemática — conceito puro: o inteiro em fração
 * (modelo do dono, 25/12/2026, com o ajuste dele de falar para
 * simplificar). A Dona Maria ensina a filha Lúcia a enxergar o
 * tecido inteiro antes de contar fio por fio: a banca arma
 * cálculo longo para gastar 3–4 minutos; pelo conceito simples
 * em fração — achar o inteiro primeiro e o que falta para
 * chegar nele — fecha em ~1 minuto. Áudio da Aria, 5min55s,
 * sem citar o nome dele. Aula de biblioteca (sem dia próprio
 * no plano; nenhum dia trocou de assunto por ela).
 */
export const AULA_MATEMATICA_TECELA_CONCEITO_PURO: AulaVunesp = {
  id: "aula-matematica-tecela-conceito-puro",
  deck: "fase2",
  parId: 0,
  materia: "Matemática",
  assunto: "Tecelã — conceito puro de fração",
  audio: "/aulas/matematica-tecela-conceito-puro-fracao-voz-aria.mp3",
  duracaoAudio: "5min55s",
  vozes: [{ id: "aria", rotulo: "Aria", audio: "/aulas/matematica-tecela-conceito-puro-fracao-voz-aria.mp3", duracaoAudio: "5min55s" }],
  conceito: "Conceito puro: ache o inteiro em fração primeiro e pergunte o que falta para chegar nele. Passo 1: transforme a razão em fração e simplifique, dividindo cima e baixo pelo mesmo número — 1,4 = 14/10, simplifica ÷2, vira 7/5. Vírgula não é barra: 1/4 = 0,25, diferente de 1,4. Razão compara parte com parte (7/5); fração do total compara parte com inteiro (7/12). Passo 2: ache o inteiro somando as partes da razão (7 + 5 = 12) e escreva cada parte como fração do total (7/12 e 5/12), conferindo se somam o inteiro. Passo 3: o que falta é o inteiro menos a parte que tenho; a diferença entre as partes é 7/12 − 5/12 = 2/12 do total. Passo 4: mexa só no que a questão mandou. Passo 5: responda só o que a pergunta pede.",
  diaADia: "Dona Maria, tecelã, mostra a Lúcia o tecido inteiro antes de contar fio por fio: quem enxerga o inteiro não se perde nas partes. Exemplo real 1 — VUNESP AL-SP 2022: empresa com 420 funcionários, razão homens/mulheres 1,4; dispensa 20 homens e contrata mulheres até a razão ser 1. Inteiro 12/12, diferença 2/12 de 420 = 70 homens a mais; dispensa 20, a diferença cai para 50; contrata 50 mulheres; aumento = 50 − 20 = 30. Exemplo real 2 — FGV SEFAZ-BA 2022: para cada homem, duas mulheres (homens 1/3, mulheres 2/3) e medicina igual a enfermagem (metade e metade); 20 mulheres na medicina e 8 homens na enfermagem: mulheres da enfermagem = 28. Exemplo real 3 — FCC SEDU-ES 2022: grupo A com 12 rapazes e 6 moças, grupo B com 18 moças; rapazes são 12 de 36 = 1/3 do total, então em cada grupo rapazes são 1/3 e moças 2/3; em B, 18 moças são 2/3 de 27, rapazes 9: transfere 9.",
  tabela: [
    { comando: "Passo 1 — razão vira fração e simplifica", procure: "Decimal ou razão dada; simplificar dividindo cima e baixo pelo mesmo número", certa: "1,4 = 14/10 → simplifica ÷2 → 7/5", elimine: "Ler 1,4 como 1/4 — vírgula não é barra (1/4 = 0,25)" },
    { comando: "Passo 2 — o inteiro", procure: "Soma das partes da razão", certa: "7 + 5 = 12; homens 7/12, mulheres 5/12 do total", elimine: "Usar o denominador da razão como se fosse o total" },
    { comando: "Passo 3 — o que falta", procure: "Inteiro − parte que tenho; diferença entre as partes", certa: "7/12 − 5/12 = 2/12 do total (70 nos 420)", elimine: "Montar sistema sem olhar a diferença" },
    { comando: "Passo 4 — mexer só no que mandou", procure: "Dispensa, contratação ou transferência pedida", certa: "Dispensa 20: diferença 70 → 50; contrata 50", elimine: "Mudar quantidade que a questão não mandou mudar" },
    { comando: "Passo 5 — a pergunta manda", procure: "O que o comando pede no final: contratar, aumentar ou transferir", certa: "Aumento = 50 − 20 = 30", elimine: "Responder contratadas (50) quando perguntou o aumento" },
  ],
  pegadinha: "Onde a banca troca um elemento: vírgula por barra (1,4 lido como 1/4), contratar por aumentar (50 contratadas, aumento 30), parte pelo total (denominador da razão no lugar do inteiro) e razão parte×parte (7/5) confundida com fração parte×inteiro (7/12). Descoberta rápida: simplifique em voz alta, some as partes até fechar o inteiro, olhe a diferença e só então responda o que a pergunta pede. Situação hipotética do fecho: tecido cortado em 12 partes iguais, 7 de uma cor e 5 de outra; tira-se um pedaço da cor maior e costura-se da menor até igualar — quem viu o inteiro, a diferença e a pergunta fecha em um minuto.",
  verificacao: "Razão de 1,4: o inteiro tem quantas partes? E por que o aumento não é o número de contratadas?",
  respostaVerificacao: "1,4 = 14/10, simplifica ÷2 e vira 7/5; o inteiro tem 7 + 5 = 12 partes (homens 7/12, mulheres 5/12). O aumento desconta quem saiu: contrata 50, dispensa 20, aumenta 30.",
  base: [
    { questao: "Empresa de 420 funcionários, razão 1,4", prova: "VUNESP 2022, AL-SP, Analista Legislativo", gabarito: "aumento de 30 funcionários", troca: "1,4 lido como 1/4; contratar 50 confundido com aumentar 30." },
    { questao: "Profissionais de saúde, medicina e enfermagem", prova: "FGV 2022, SEFAZ-BA, Agente de Tributos Estaduais", gabarito: "28 mulheres na enfermagem (letra C)", troca: "aplicar 1 homem para 2 mulheres dentro de cada área, em vez de no grupo inteiro." },
    { questao: "Grupos A e B de Dona Paula", prova: "FCC 2022, SEDU-ES, Agente de Suporte Educacional", gabarito: "transferir 9 rapazes", troca: "proporção de rapazes no grupo (1/3 do total) confundida com razão rapazes/moças." },
  ],
  fraseGravar: "Razão vira fração, partes somam o inteiro, diferença mostra o que falta, e a pergunta manda na última conta.",
};

export const AULAS_VUNESP: AulaVunesp[] = [
  AULA_PAR1_INTERPRETACAO,
  AULA_GRAMATICA_5_TEMAS,
  AULA_IMPROBIDADE_ARTS_9_E_11,
  AULA_CRASE,
  AULA_SIGNIFICACAO_CONTEXTUAL,
  AULA_CONECTIVOS_E_IDEIA_CENTRAL,
  AULA_REVISAO_CRASE_E_REGENCIA,
  AULA_NOCOES_GERAIS_INTERPRETACAO,
  AULA_CONCORDANCIA_NOMINAL_APROFUNDADA,
  AULA_MORFOLOGIA,
  AULA_SINTAXE,
  AULA_CONCORDANCIA,
  AULA_SEQUENCIA_LOGICA_APROFUNDADA,
  AULA_MATEMATICA_TECELA_REGRA_DE_TRES,
  AULA_MATEMATICA_TECELA_CONCEITO_PURO,
];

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
 * Aulas ligadas a um dia certo do plano (lote aprovado em 11/12/2026),
 * no mesmo padrão da aula de gramática: regra por data, conferindo a
 * matéria do dia quando o dia tem matéria (o dia da Crase, 12/12, não
 * tem matéria no plano). Cada aula aparece no dia do seu assunto:
 * Improbidade 11/12, Crase 12/12, Significação 15–16/12, Conectivos e ideia central 17/12 (Pares 7 e 8),
 * Noções Gerais 18/12 (revisão da Semana 1), Concordância nominal
 * aprofundada 23/12 (Pares 13 e 14 — o Par 14 é Concordância),
 * Morfologia 24/12 (Par 16), Revisão de crase e regência 25/12
 * (aprovada em 24/12/2026; Sintaxe continua na biblioteca), Concordância 26/12 (revisão da Semana 2) e Sequência
 * lógica aprofundada 25/01/2027 (Semana 7 — Raciocínio Lógico,
 * aprovada em 11/12/2026).
 */
const AULA_POR_DATA: Record<string, AulaVunesp> = {
  "2026-12-11": AULA_IMPROBIDADE_ARTS_9_E_11,
  "2026-12-12": AULA_CRASE,
  "2026-12-15": AULA_SIGNIFICACAO_CONTEXTUAL,
  "2026-12-16": AULA_SIGNIFICACAO_CONTEXTUAL,
  "2026-12-17": AULA_CONECTIVOS_E_IDEIA_CENTRAL,
  "2026-12-18": AULA_NOCOES_GERAIS_INTERPRETACAO,
  "2026-12-23": AULA_CONCORDANCIA_NOMINAL_APROFUNDADA,
  "2026-12-24": AULA_MORFOLOGIA,
  "2026-12-25": AULA_REVISAO_CRASE_E_REGENCIA,
  "2026-12-26": AULA_CONCORDANCIA,
  "2027-01-25": AULA_SEQUENCIA_LOGICA_APROFUNDADA,
  "2027-02-03": AULA_MATEMATICA_TECELA_REGRA_DE_TRES,
};

/** A aula específica do dia, quando o dia tem uma ligada por data. */
export function aulaEspecificaDoDia(dia: DiaPlano): AulaVunesp | undefined {
  if (dia.tipo === "descanso") return undefined;
  const aula = AULA_POR_DATA[dia.data];
  if (!aula) return undefined;
  if (dia.materia && dia.materia !== aula.materia) return undefined;
  return aula;
}

/**
 * A aula que aparece primeiro na tela Hoje, antes dos blocos: a
 * específica do dia, quando o dia tem uma ligada por data (lote de
 * 11/12/2026); a de gramática, nos dias de gramática da Semana 2 que
 * nenhuma aula específica reivindica (21 e 22/12); a do Par do dia,
 * quando o dia tem um par com aula; senão, a primeira aula (a
 * amostra). Decisão do dono, 07/12/2026 ("Coloca a aula primeiro").
 */
export function aulaPrimeiro(dia: DiaPlano): AulaVunesp | undefined {
  return (
    aulaEspecificaDoDia(dia) ??
    aulaGramaticaDoDia(dia) ??
    aulaDoDia(dia) ??
    AULAS_VUNESP[0]
  );
}
