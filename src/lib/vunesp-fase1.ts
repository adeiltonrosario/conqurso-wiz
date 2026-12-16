/**
 * Prova Estratégica VUNESP — Fase 1 — TJ SP (Escrevente e Oficial) — dados gerados.
 *
 * Fonte: `workspace/goals/pc-ba-and-tj-sp-exam-study/files/prova-estrategica-tjsp-vunesp-fase1-2026-11-29.md`
 * Gerado por `hidden_files/vunesp/converter_vunesp_para_ts.py` — NÃO EDITAR À MÃO.
 * Contagens validadas na geração: 45 pares, 87 questões reais,
 * 201 versões reais, 5 de treino, 206 blocos.
 * Gabarito = alternativa em negrito no arquivo; Por quê: = texto do arquivo.
 * Negrito `**x**` virou `{{negrito|x}}` (o `Marcado` do app renderiza).
 */
import type { ParEstrategico } from "./pares-estrategicos";

export const PARES_FASE1: ParEstrategico[] = [
  {
    "id": 1,
    "titulo": "Interpretação de Textos: tese do autor — Editorial jornalístico",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "A tese do autor é a posição que o texto defende; leia a conclusão do texto antes de olhar as alternativas",
        "texto": "O texto (editorial) termina defendendo uma posição. A alternativa certa é a que repete essa posição; o distrator inverte a posição do autor ou troca o agente da ação.\n\"Reagir com firmeza já não é escalar, é dissuadir. Armar a Ucrânia e fortalecer a integridade da Otan são a única forma de evitar que a Rússia transforme provocações em rotina, e rotinas, em guerra aberta. O teste foi feito. A hora da verdade chegou.\"",
        "chaves": "o editorial defende reagir com firmeza e dissuadir — é CONTRÁRIO às manobras russas; quem o texto aponta como escalando a violência é a RÚSSIA (\"A guerra da Rússia está escalando, não acabando\"), não os países-membros da Otan; o editorial não contemporiza nem é indiferente — defende defesa ativa, apoio à Ucrânia e clareza estratégica."
      },
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "A ideia predominante que o autor refuta NÃO é a tese dele",
        "texto": "Quando o texto diz \"ao contrário da ideia predominante\", a ideia predominante é a tese que ele derruba. A alternativa certa é a tese nova; o distrator repete a ideia refutada como se fosse a tese.\n\"Coautor, com Fillipi Nascimento, do livro A Loteria do Nascimento, o economista e pesquisador do Insper Michael França concluiu que, ao contrário da ideia predominante de que as desigualdades resultam basicamente de um sistema educacional de baixa qualidade, as condições de nascimento afetam mais a vida das pessoas.\"",
        "chaves": "a tese do autor é que as desigualdades sociais persistem e decorrem, significativamente, das condições de nascimento (estrutura familiar, herança, rede de contatos, formação em instituições renomadas); a ideia de que resultam basicamente da educação de baixa qualidade é a ideia predominante REFUTADA, não a tese; os filhos de famílias mais pobres enfrentam DESVANTAGENS (falta de condições para recusar emprego ruim, escassez de contatos, impossibilidade de investir em educação)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Procure a conclusão para a posição do autor; a ideia predominante refutada não é a tese dele."
      }
    ],
    "insight": "Se cobrou \"como o autor se posiciona\" → procure a CONCLUSÃO do texto: o que ele defende. Se cobrou \"o que o autor argumenta\" → procure a TESE (o que ele afirma contra a ideia predominante). Como descobrir: leia o comando primeiro; localize a frase em que o autor diz o que defende (editorial) ou o que conclui (artigo); elimine as alternativas que INVERTEM a posição (defende o que ele ataca, ataca o que ele defende) ou TROCAM O AGENTE (quem escala, quem sofre, quem se beneficia). {{negrito|A pegadinha da Q1:}} a (d) é desfavorável como a certa, mas troca o agente da escalada (diz que são os países-membros da Otan, quando o texto diz que é a Rússia). {{negrito|A pegadinha da Q2:}} a (c) repete a ideia predominante que o texto refuta.",
    "questoes": [
      {
        "id": "Q1",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Contador Judiciário, Q01 — Qconcursos Q3777318; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q1",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto para responder à questão.\nChoque de realidade na Polônia\nA madrugada de 10 de setembro passado foi um divisor de águas: 19 drones russos penetraram o espaço aéreo da Polônia, membro da Otan, obrigando caças poloneses e holandeses a abatê-los. Foi a primeira vez desde 1949 que aeronaves da aliança confrontaram armamentos russos em território aliado. O premiê polonês, Donald Tusk, alertou: \"Foi o momento mais próximo de um conflito aberto desde a 2a Guerra Mundial\". O gesto deixou claro o que está em jogo: a credibilidade da defesa coletiva no coração da ordem euro-atlântica.\nMoscou acusou Varsóvia de disseminar \"mitos\". Mas a escala, a origem e o momento – às vésperas do exercício Zapad, na Bielorrússia, que tradicionalmente ensaia cenários de guerra contra a Otan – não deixam dúvidas: foi uma operação de sondagem. Vladimir Putin buscou testar tempo de resposta, interoperabilidade e nervos políticos da aliança, a fim de expor velhas fissuras e, sobretudo, abrir novas. A estratégia é antiga, mas eficaz: avançar por meio de provocações ambíguas, negar responsabilidade e colher inteligência e dividendos psicológicos.\nA resposta não pode ser tímida nem só verbal. É preciso combinar três dimensões. Primeiro, defesa ativa: interceptar sistematicamente qualquer incursão, reforçar o policiamento aéreo e deslocar barreiras antiaéreas para o leste. Segundo, apoio ampliado à Ucrânia: negar à Rússia os \"santuários\" de onde partem ataques implica fornecer a Kiev arsenais de longo alcance, inteligência e meios industriais para atingir fábricas de drones e mísseis no território russo. Terceiro, clareza estratégica: a Otan precisa provar que não tolerará a criação de uma nova \"zona cinzenta\" em seu firmamento, riscando linhas vermelhas – ao invés de diluí-las.\nA investida na Polônia foi o ensaio de um desafio maior à segurança europeia e ao sistema internacional. O episódio serve de alerta a líderes europeus que continuam a tratar suas obrigações de defesa com tibieza, ao contrário da Polônia, que leva a ameaça russa a sério. A diretora de Relações Exteriores da União Europeia enunciou a verdade da qual muitos se esquivam: \"A guerra da Rússia está escalando, não acabando\".\nA lição é tão antiga quanto a guerra: fraqueza é um convite à agressão. Reagir com firmeza já não é escalar, é dissuadir. Armar a Ucrânia e fortalecer a integridade da Otan são a única forma de evitar que a Rússia transforme provocações em rotina, e rotinas, em guerra aberta. O teste foi feito. A hora da verdade chegou.\n(Editorial. https://www.estadao.com.br/opiniao, 12.09.2025. Adaptado)\nEm relação às manobras da Rússia no espaço aéreo polonês, o editorial posiciona-se de forma",
            "alternativas": [
              {
                "letra": "a",
                "texto": "defensora delas, pois entende os espaços aéreos como domínios sem restrição de circulação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "contrária a elas, já que podem comprometer a segurança dos países-membros da Otan.",
                "correta": true,
                "glosa": "contrário às manobras, porque comprometem a segurança dos países-membros."
              },
              {
                "letra": "c",
                "texto": "ambígua quanto a elas, ora sugerindo que se contemporize o fato, ora defendendo a reação.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "desfavorável a elas, uma vez que os países-membros da Otan estão escalando a violência.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "indiferente a elas, ainda que entenda que a rotina de acusações entre os países é constante.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a POSIÇÃO do editorial diante das manobras russas — a resposta tem de ser a posição que o texto defende.",
            "porquePorAlternativa": {
              "a": "Errada — inverte a posição: o editorial defende reagir com firmeza e dissuadir, não as manobras russas",
              "b": "Certa — o texto diz que a resposta não pode ser tímida e que a investida é um desafio à segurança europeia; a posição é contrária às manobras, que podem comprometer a segurança dos países-membros",
              "c": "Errada — o editorial não contemporiza: defende defesa ativa, apoio à Ucrânia e clareza estratégica, sem ambiguidade",
              "d": "Errada — é desfavorável como a certa, mas TROCA O AGENTE: quem o texto aponta como escalando a violência é a Rússia (\"A guerra da Rússia está escalando\"), não os países-membros da Otan",
              "e": "Errada — o editorial toma posição clara e defende reação firme; não é indiferente."
            }
          },
          {
            "id": "Q1-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Um editorial defende as manobras russas no espaço aéreo polonês, {{negrito|entendendo os espaços aéreos como domínios sem restrição de circulação}}. Em relação às manobras da Rússia no espaço aéreo polonês, o editorial posiciona-se de forma",
            "alternativas": [
              {
                "letra": "a",
                "texto": "defensora delas, pois entende os espaços aéreos como domínios sem restrição de circulação.",
                "correta": true,
                "glosa": "defensor das manobras, porque vê os espaços aéreos como domínios sem restrição."
              },
              {
                "letra": "b",
                "texto": "contrária a elas, já que podem comprometer a segurança dos países-membros da Otan.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ambígua quanto a elas, ora sugerindo que se contemporize o fato, ora defendendo a reação.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "desfavorável a elas, uma vez que os países-membros da Otan estão escalando a violência.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "indiferente a elas, ainda que entenda que a rotina de acusações entre os países é constante.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a POSIÇÃO do editorial — e nesta variante o editorial defende as manobras.",
            "porquePorAlternativa": {
              "a": "Certa — o editorial defende as manobras, entendendo os espaços aéreos como domínios sem restrição de circulação",
              "b": "Errada — \"contrária\" inverte a posição desta variante: o editorial defende, não condena, as manobras",
              "c": "Errada — o editorial desta variante não é ambíguo: defende as manobras com um fundamento claro",
              "d": "Errada — \"desfavorável\" inverte a posição desta variante, e nada nela diz que os países-membros escalam a violência",
              "e": "Errada — o editorial desta variante toma posição (defende), não é indiferente."
            }
          },
          {
            "id": "Q1-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Um editorial se diz {{negrito|desfavorável às manobras russas}} no espaço aéreo polonês, mas atribui a escalada da violência à resposta dos países-membros da Otan — e não às manobras em si, nem a qualquer risco à segurança dos países-membros. Em relação às manobras da Rússia no espaço aéreo polonês, o editorial posiciona-se de forma",
            "alternativas": [
              {
                "letra": "a",
                "texto": "defensora delas, pois entende os espaços aéreos como domínios sem restrição de circulação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "contrária a elas, já que podem comprometer a segurança dos países-membros da Otan.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ambígua quanto a elas, ora sugerindo que se contemporize o fato, ora defendendo a reação.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "desfavorável a elas, uma vez que os países-membros da Otan estão escalando a violência.",
                "correta": true,
                "glosa": "desfavorável às manobras, porque os países-membros estão escalando a violência."
              },
              {
                "letra": "e",
                "texto": "indiferente a elas, ainda que entenda que a rotina de acusações entre os países é constante.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a POSIÇÃO do editorial — e nesta variante ele é desfavorável, e a razão é a escalada pelos países-membros.",
            "porquePorAlternativa": {
              "a": "Errada — \"defensora\" inverte a posição desta variante: o editorial é desfavorável, não defensor",
              "b": "Errada — é contrária como a certa, mas TROCA A RAZÃO: nesta variante o editorial não teme pela segurança dos países-membros — ele atribui a escalada à resposta deles",
              "c": "Errada — o editorial desta variante não é ambíguo: é desfavorável, com uma razão declarada",
              "d": "Certa — o editorial é desfavorável às manobras, e a razão que ele dá é que os países-membros da Otan estão escalando a violência",
              "e": "Errada — o editorial desta variante toma posição (desfavorável), não é indiferente."
            }
          }
        ]
      },
      {
        "id": "Q2",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Paulínia, Analista de Procuradoria, Q02 — Qconcursos Q3775127; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q2",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o texto para responder à questão.\nA reprodução da desigualdade\nDe tão persistentes, nossos dilemas sociais, econômicos e políticos não mais enternecem parte dos brasileiros, conformada com situações que, embora anormais, passou a considerar naturais. Mas certas questões deveriam nos comover.\nCoautor, com Fillipi Nascimento, do livro A Loteria do Nascimento, o economista e pesquisador do Insper Michael França concluiu que, ao contrário da ideia predominante de que as desigualdades resultam basicamente de um sistema educacional de baixa qualidade, as condições de nascimento afetam mais a vida das pessoas.\nEducação de qualidade é essencial para melhorar a vida das pessoas e para o avanço de uma sociedade. E sua carência estimula a perpetuação de graves problemas. Mas a desigualdade social (e sua reprodução ao longo do tempo) decorre também de fatores como o apontado no estudo do pesquisador do Insper. Estrutura familiar, herança, rede de contatos e formação em instituições renomadas favorecem a carreira profissional de uma parte das pessoas. Já os filhos de famílias mais pobres enfrentam desvantagens na carreira, como falta de condições financeiras para recusar emprego ruim, escassez de contatos e referências no mercado de trabalho ou impossibilidade de investir em educação e treinamento adicionais.\nTão acostumados nos tornamos com a histórica concentração de renda que nem percebemos como esse processo se estendeu e se consolidou. Quanto mais rico, mais cresce a riqueza. Num país que detém alguns dos piores índices mundiais de distribuição de renda, talvez soe como irônica perversidade o fato de que também na exclusiva faixa do 1% mais rico a riqueza se concentra.\nHá uma característica da renda dos mais ricos que a torna menos sujeita à tributação que incide sobre o rendimento dos demais brasileiros, o que remete à injustiça tributária.\nA renda da maioria dos contribuintes é fruto do trabalho e tributada no momento do pagamento. Nas faixas de rendimento mais altas, há muitos profissionais liberais que recorrem à criação de empresas sobre as quais a tributação é menor.\nE boa parte dos rendimentos é decorrente de lucros e dividendos, igualmente sujeitos à tributação menos onerosa.\nEstatísticas recentes do Fundo Monetário Internacional (FMI) deixam uma advertência para os brasileiros: com a lenta evolução de sua renda per capita, o País está se aproximando da metade mais pobre do mundo. Estamos empobrecendo em relação ao resto do mundo e tendo a renda mais concentrada. É uma combinação inquietante.\n(Jorge J. Okubaro. Em: https://www.estadao.com.br/opiniao, 26.08.2025. Adaptado)\nTomando como referência a obra de Fillipi Nascimento e Michael França, o autor argumenta que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "as condições de vida dos filhos normalmente são favoráveis à ascensão social deles quando lhes são impostos desafios.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a aproximação do Brasil com a metade mais pobre do mundo é decorrência da falta de concentração de renda.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "as desigualdades, como sempre se teve conhecimento, resultam basicamente de um sistema educacional de baixa qualidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "as desigualdades sociais persistem no Brasil e decorrem, significativamente, das condições de nascimento das pessoas.",
                "correta": true,
                "glosa": "as desigualdades persistem e decorrem das condições de nascimento."
              },
              {
                "letra": "e",
                "texto": "o descaso dos jovens pelo ensino impacta mais as desigualdades sociais do que o nascimento em uma família pobre.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a TESE do autor com referência à obra citada — a resposta tem de ser o que o texto afirma com base no estudo.",
            "porquePorAlternativa": {
              "a": "Errada — inverte o texto: os filhos de famílias mais pobres enfrentam DESVANTAGENS na carreira, não condições favoráveis",
              "b": "Errada — inverte a causa: a aproximação do Brasil com a metade mais pobre decorre da CONCENTRAÇÃO de renda (e da lenta evolução da renda per capita), não da falta dela",
              "c": "Errada — repete a ideia predominante que o texto REFUTA: o estudo conclui o contrário, que as condições de nascimento afetam mais a vida das pessoas do que o sistema educacional",
              "d": "Certa — o texto afirma que as desigualdades sociais persistem e decorrem, significativamente, das condições de nascimento (estrutura familiar, herança, rede de contatos)",
              "e": "Errada — inverte a tese: o texto diz que o nascimento em família pobre pesa mais do que o ensino; nada diz sobre \"descaso dos jovens pelo ensino\"."
            }
          },
          {
            "id": "Q2-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Um artigo argumenta que {{negrito|as condições de vida dos filhos normalmente são favoráveis à ascensão social deles quando lhes são impostos desafios}} — é na dificuldade que eles crescem. Tomando como referência a obra de Fillipi Nascimento e Michael França, o autor argumenta que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "as condições de vida dos filhos normalmente são favoráveis à ascensão social deles quando lhes são impostos desafios.",
                "correta": true,
                "glosa": "condições favoráveis à ascensão quando há desafios."
              },
              {
                "letra": "b",
                "texto": "a aproximação do Brasil com a metade mais pobre do mundo é decorrência da falta de concentração de renda.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "as desigualdades, como sempre se teve conhecimento, resultam basicamente de um sistema educacional de baixa qualidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "as desigualdades sociais persistem no Brasil e decorrem, significativamente, das condições de nascimento das pessoas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o descaso dos jovens pelo ensino impacta mais as desigualdades sociais do que o nascimento em uma família pobre.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a TESE do autor — e nesta variante a tese é que os desafios favorecem a ascensão.",
            "porquePorAlternativa": {
              "a": "Certa — o artigo desta variante argumenta que as condições de vida dos filhos são favoráveis à ascensão quando lhes são impostos desafios",
              "b": "Errada — nesta variante nada se diz sobre a aproximação do Brasil com a metade mais pobre do mundo",
              "c": "Errada — nesta variante a tese não é a educação de baixa qualidade como causa das desigualdades",
              "d": "Errada — nesta variante o autor não argumenta que as desigualdades decorrem das condições de nascimento — ele argumenta o contrário (os desafios favorecem a ascensão)",
              "e": "Errada — nesta variante nada se diz sobre descaso dos jovens pelo ensino."
            }
          },
          {
            "id": "Q2-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Um artigo argumenta que, ao contrário do que dizem alguns estudos, {{negrito|as desigualdades resultam basicamente de um sistema educacional de baixa qualidade}} — e não das condições de nascimento. Tomando como referência a obra de Fillipi Nascimento e Michael França, o autor argumenta que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "as condições de vida dos filhos normalmente são favoráveis à ascensão social deles quando lhes são impostos desafios.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a aproximação do Brasil com a metade mais pobre do mundo é decorrência da falta de concentração de renda.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "as desigualdades, como sempre se teve conhecimento, resultam basicamente de um sistema educacional de baixa qualidade.",
                "correta": true,
                "glosa": "as desigualdades resultam da educação de baixa qualidade."
              },
              {
                "letra": "d",
                "texto": "as desigualdades sociais persistem no Brasil e decorrem, significativamente, das condições de nascimento das pessoas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o descaso dos jovens pelo ensino impacta mais as desigualdades sociais do que o nascimento em uma família pobre.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a TESE do autor — e nesta variante a tese é a educação de baixa qualidade como causa.",
            "porquePorAlternativa": {
              "a": "Errada — nesta variante nada se diz sobre condições favoráveis à ascensão diante de desafios",
              "b": "Errada — nesta variante nada se diz sobre a aproximação do Brasil com a metade mais pobre do mundo",
              "c": "Certa — o artigo desta variante argumenta que as desigualdades resultam basicamente de um sistema educacional de baixa qualidade",
              "d": "Errada — nesta variante o autor NÃO argumenta que as desigualdades decorrem das condições de nascimento — ele argumenta o contrário",
              "e": "Errada — nesta variante o autor não fala em descaso dos jovens pelo ensino, e sim na baixa qualidade do sistema educacional."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "titulo": "Interpretação de Textos: o que o texto afirma — Posições e fatos do texto",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "A alternativa certa repete o que o texto afirma; o distrator afirma o contrário do texto",
        "texto": "Antes de julgar as alternativas, localize no texto o trecho sobre o assunto do comando. A alternativa certa diz o mesmo que o trecho; a errada diz o contrário, exagera ou inventa um dado que não está lá.\n\"Novamente lhe disse que estimaria muito estar perto dela, mas que, em minha opinião, os mortos ficam bem onde caem; redarguiu-me que estão muito melhor com os seus.\"",
        "chaves": "o narrador defende que os mortos ficam bem onde caem; Rita defende que estão muito melhor com os seus (próximos dos familiares); a viúva Noronha é o EXEMPLO de Rita (transportou o marido de Lisboa para o Rio), não do narrador; o cunhado só comenta o costume de Rita insistir até alcançar o que quer — não orienta o narrador sobre o assunto."
      },
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "Não atribua a um personagem a opinião do outro",
        "texto": "Quando o comando pergunta o que dois personagens afirmam, compare as duas posições no texto, uma de cada vez. O distrator clássico pega a opinião de um e a estende aos dois, ou a inverte entre eles.\n\"Nas faixas de rendimento mais altas, há muitos profissionais liberais que recorrem à criação de empresas sobre as quais a tributação é menor. E boa parte dos rendimentos é decorrente de lucros e dividendos, igualmente sujeitos à tributação menos onerosa.\"",
        "chaves": "quem tem rendimentos mais altos recorre a expedientes (criação de empresas, lucros e dividendos) que permitem pagar MENOS impostos; a renda da maioria é fruto do trabalho e tributada no momento do pagamento; a legislação NÃO impede a injustiça tributária — o texto diz que há injustiça tributária; as classes menos favorecidas NÃO têm vantagens: sobre seus rendimentos incide imposto no pagamento."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Localize o trecho, teste cada alternativa contra ele e não atribua a um personagem a opinião do outro."
      }
    ],
    "insight": "Se cobrou \"é correto afirmar que\" sobre um ponto do texto → localize o TRECHO antes de julgar. Como descobrir: leia o comando, ache o trecho, e teste cada alternativa contra ele — a certa repete o trecho, a errada o contradiz. {{negrito|A pegadinha da Q3:}} a (a) pega a opinião de Rita e a estende ao narrador — os dois NÃO concordam. {{negrito|A pegadinha da Q4:}} a (b) inverte o fato (os ricos sofrem com altos impostos, quando o texto diz que pagam menos) e a (c) inverte a tese (a legislação impede a injustiça, quando o texto diz que há injustiça).",
    "questoes": [
      {
        "id": "Q3",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Contador Judiciário, Q09 — Qconcursos Q3777326; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q3",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto para responder à questão.\nNa conversa de anteontem com Rita esqueceu-me dizer a parte relativa a minha mulher, que lá está enterrada em Viena. Pela segunda vez falou-me em transportá-la para o nosso jazigo. Novamente lhe disse que estimaria muito estar perto dela, mas que, em minha opinião, os mortos ficam bem onde caem; redarguiu-me que estão muito melhor com os seus.\n– Quando eu morrer, irei para onde ela estiver, no outro mundo, e ela virá ao meu encontro – disse eu.\nSorriu, e citou o exemplo da viúva Noronha, que fez transportar o marido de Lisboa, onde faleceu, para o Rio de Janeiro, onde ela conta acabar. Não disse mais sobre este assunto, mas provavelmente tornará a ele, até alcançar o que lhe parece. Já meu cunhado dizia que era seu costume dela, quando queria alguma cousa.\nOutra cousa que não escrevi foi a alusão que ela fez à gente Aguiar, um casal que conheci a última vez que vim, com licença, ao Rio de Janeiro, e agora encontrei. São amigos dela e da viúva, e celebram daqui a dez ou quinze dias as suas bodas de prata. Já os visitei duas vezes e o marido, a mim.\nRita falou-me deles com simpatia e aconselhou-me a ir cumprimentá-los por ocasião das festas aniversárias.\n(Machado de Assis. Memorial de Aires. https://machadodeassis.net/texto/memorial-de-aires)\nEm relação ao local onde as pessoas devem ficar depois de mortas, é correto afirmar que o narrador e Rita",
            "alternativas": [
              {
                "letra": "a",
                "texto": "defendem a ideia de que fiquem próximas dos familiares, seguindo o pensamento da viúva Noronha.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "expõem uma ruptura sobre a questão, uma vez que ele prefere seguir as orientações de seu cunhado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "expressam diferentes opiniões, e ela acredita que os mortos devem estar próximos dos familiares.",
                "correta": true,
                "glosa": "opiniões diferentes; ela defende a proximidade dos familiares."
              },
              {
                "letra": "d",
                "texto": "dispensam um posicionamento definitivo sobre a questão, embora ela sugira deixá-las onde faleceram.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "demonstram discordância do procedimento da viúva Noronha, que optou por trazer o marido de Lisboa.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pergunta o que narrador e Rita afirmam sobre o local dos mortos — a resposta tem de repetir as duas posições do texto.",
            "porquePorAlternativa": {
              "a": "Errada — só Rita defende a proximidade dos familiares; o narrador defende que os mortos ficam bem onde caem",
              "b": "Errada — o narrador não segue orientação do cunhado sobre o assunto; o cunhado só comenta o costume de Rita insistir até alcançar o que quer",
              "c": "Certa — o narrador diz que os mortos ficam bem onde caem; Rita defende transportá-los para junto dos seus, como fez a viúva Noronha",
              "d": "Errada — os dois se posicionam: ele, por deixar onde caíram; ela, por trazê-los para perto dos familiares — e ela NÃO sugere deixá-las onde faleceram, e sim o contrário",
              "e": "Errada — Rita CONCORDA com o procedimento da viúva Noronha e o cita como exemplo; quem discorda é o narrador."
            }
          },
          {
            "id": "Q3-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Num trecho, o narrador conta que Rita quer transportar a mulher dele para o jazigo da família, e {{negrito|ele concorda: diz que os mortos ficam melhor com os seus, como fez a viúva Noronha com o marido}}. Em relação ao local onde as pessoas devem ficar depois de mortas, é correto afirmar que o narrador e Rita",
            "alternativas": [
              {
                "letra": "a",
                "texto": "defendem a ideia de que fiquem próximas dos familiares, seguindo o pensamento da viúva Noronha.",
                "correta": true,
                "glosa": "os dois defendem a proximidade dos familiares, como a viúva Noronha."
              },
              {
                "letra": "b",
                "texto": "expõem uma ruptura sobre a questão, uma vez que ele prefere seguir as orientações de seu cunhado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "expressam diferentes opiniões, e ela acredita que os mortos devem estar próximos dos familiares.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "dispensam um posicionamento definitivo sobre a questão, embora ela sugira deixá-las onde faleceram.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "demonstram discordância do procedimento da viúva Noronha, que optou por trazer o marido de Lisboa.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pergunta o que narrador e Rita afirmam — e nesta variante os dois concordam.",
            "porquePorAlternativa": {
              "a": "Certa — nesta variante narrador e Rita defendem que os mortos fiquem próximos dos familiares, seguindo o pensamento da viúva Noronha",
              "b": "Errada — nesta variante não há ruptura nem orientação do cunhado: os dois concordam",
              "c": "Errada — nesta variante os dois NÃO expressam opiniões diferentes: concordam",
              "d": "Errada — nesta variante os dois se posicionam com definição (defendem a proximidade), e ela não sugere deixá-las onde faleceram",
              "e": "Errada — nesta variante os dois CONCORDAM com o procedimento da viúva Noronha, não discordam dele."
            }
          },
          {
            "id": "Q3-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Num trecho, o narrador conta que Rita citou a viúva Noronha, que trouxe o marido de Lisboa para o Rio — e {{negrito|os dois, de forma decidida, discordam desse procedimento, achando que os mortos devem ficar onde caíram}}. Em relação ao local onde as pessoas devem ficar depois de mortas, é correto afirmar que o narrador e Rita",
            "alternativas": [
              {
                "letra": "a",
                "texto": "defendem a ideia de que fiquem próximas dos familiares, seguindo o pensamento da viúva Noronha.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "expõem uma ruptura sobre a questão, uma vez que ele prefere seguir as orientações de seu cunhado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "expressam diferentes opiniões, e ela acredita que os mortos devem estar próximos dos familiares.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "dispensam um posicionamento definitivo sobre a questão, embora ela sugira deixá-las onde faleceram.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "demonstram discordância do procedimento da viúva Noronha, que optou por trazer o marido de Lisboa.",
                "correta": true,
                "glosa": "os dois discordam de trazer o marido de Lisboa."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pergunta o que narrador e Rita afirmam — e nesta variante os dois discordam da viúva Noronha.",
            "porquePorAlternativa": {
              "a": "Errada — nesta variante os dois NÃO defendem a proximidade dos familiares: discordam do procedimento da viúva",
              "b": "Errada — nesta variante não há ruptura nem orientação do cunhado: os dois concordam em discordar",
              "c": "Errada — nesta variante os dois NÃO expressam opiniões diferentes: concordam",
              "d": "Errada — nesta variante os dois TÊM um posicionamento definitivo (discordam do procedimento), e ela não sugere deixá-las onde faleceram como opinião só dela",
              "e": "Certa — nesta variante narrador e Rita demonstram discordância do procedimento da viúva Noronha, que optou por trazer o marido de Lisboa."
            }
          }
        ]
      },
      {
        "id": "Q4",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Paulínia, Analista de Procuradoria, Q03 — Qconcursos Q3775128; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q4",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o texto \"A reprodução da desigualdade\" (texto base das questões 02 a 10, transcrito na questão 02 — ver Par 1, Forma B). Ao discutir a tributação de renda no Brasil, o texto deixa claro que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "aqueles que têm rendimentos mais altos recorrem a determinados expedientes que lhes permitem pagar menos impostos.",
                "correta": true,
                "glosa": "os mais ricos usam expedientes para pagar menos impostos."
              },
              {
                "letra": "b",
                "texto": "as pessoas que optam pelas profissões liberais, se pertencem às classes mais altas, sofrem com o pagamento de altos impostos.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a legislação impede a injustiça tributária, uma vez que todos os profissionais têm sobre seus rendimentos o mesmo tipo de imposto.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "as classes menos favorecidas acabam tendo vantagens, pois sobre seus rendimentos raramente incidem impostos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a justiça tributária vem sendo perseguida, já que os profissionais, de todas as classes sociais, estão pagando menos impostos.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pergunta o que o texto deixa claro sobre a tributação de renda — a resposta tem de repetir o trecho sobre tributação.",
            "porquePorAlternativa": {
              "a": "Certa — o texto diz que nas faixas mais altas há profissionais liberais que recorrem à criação de empresas sobre as quais a tributação é menor, e que lucros e dividendos estão sujeitos a tributação menos onerosa",
              "b": "Errada — inverte o texto: os profissionais liberais das classes mais altas NÃO sofrem com altos impostos — recorrem a expedientes para pagar menos",
              "c": "Errada — inverte o texto: a legislação NÃO impede a injustiça tributária — o texto diz que a menor tributação dos mais ricos \"remete à injustiça tributária\", e os profissionais NÃO pagam todos o mesmo tipo de imposto",
              "d": "Errada — inventa: o texto diz que a renda da maioria é fruto do trabalho e tributada no momento do pagamento — nada diz que as classes menos favorecidas têm vantagens ou que raramente incidem impostos sobre elas",
              "e": "Errada — inventa: o texto não diz que a justiça tributária vem sendo perseguida nem que todos pagam menos impostos — quem paga menos são os de rendimentos mais altos."
            }
          },
          {
            "id": "Q4-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um artigo discute a tributação de renda no Brasil e mostra que {{negrito|as pessoas que optam pelas profissões liberais, se pertencem às classes mais altas, sofrem com o pagamento de altos impostos}} — a tributação sobre elas é a mais pesada do país. Ao discutir a tributação de renda no Brasil, o texto deixa claro que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "aqueles que têm rendimentos mais altos recorrem a determinados expedientes que lhes permitem pagar menos impostos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "as pessoas que optam pelas profissões liberais, se pertencem às classes mais altas, sofrem com o pagamento de altos impostos.",
                "correta": true,
                "glosa": "liberais das classes altas sofrem com altos impostos."
              },
              {
                "letra": "c",
                "texto": "a legislação impede a injustiça tributária, uma vez que todos os profissionais têm sobre seus rendimentos o mesmo tipo de imposto.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "as classes menos favorecidas acabam tendo vantagens, pois sobre seus rendimentos raramente incidem impostos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a justiça tributária vem sendo perseguida, já que os profissionais, de todas as classes sociais, estão pagando menos impostos.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pergunta o que o texto deixa claro sobre a tributação — e nesta variante os liberais ricos sofrem com altos impostos.",
            "porquePorAlternativa": {
              "a": "Errada — nesta variante os de rendimentos mais altos NÃO recorrem a expedientes para pagar menos: sofrem com altos impostos",
              "b": "Certa — nesta variante o texto deixa claro que os profissionais liberais das classes mais altas sofrem com o pagamento de altos impostos",
              "c": "Errada — nesta variante nada se diz sobre a legislação impedir a injustiça tributária",
              "d": "Errada — nesta variante nada se diz sobre vantagens das classes menos favorecidas",
              "e": "Errada — nesta variante nada se diz sobre justiça tributária perseguida nem sobre todos pagarem menos impostos."
            }
          },
          {
            "id": "Q4-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Um artigo discute a tributação de renda no Brasil e afirma que {{negrito|a legislação impede a injustiça tributária, uma vez que todos os profissionais têm sobre seus rendimentos o mesmo tipo de imposto}} — ricos e pobres pagam igual. Ao discutir a tributação de renda no Brasil, o texto deixa claro que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "aqueles que têm rendimentos mais altos recorrem a determinados expedientes que lhes permitem pagar menos impostos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "as pessoas que optam pelas profissões liberais, se pertencem às classes mais altas, sofrem com o pagamento de altos impostos.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a legislação impede a injustiça tributária, uma vez que todos os profissionais têm sobre seus rendimentos o mesmo tipo de imposto.",
                "correta": true,
                "glosa": "a legislação impede a injustiça; todos pagam o mesmo imposto."
              },
              {
                "letra": "d",
                "texto": "as classes menos favorecidas acabam tendo vantagens, pois sobre seus rendimentos raramente incidem impostos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a justiça tributária vem sendo perseguida, já que os profissionais, de todas as classes sociais, estão pagando menos impostos.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pergunta o que o texto deixa claro sobre a tributação — e nesta variante a legislação impede a injustiça.",
            "porquePorAlternativa": {
              "a": "Errada — nesta variante os de rendimentos mais altos NÃO recorrem a expedientes para pagar menos: todos pagam o mesmo imposto",
              "b": "Errada — nesta variante os liberais das classes mais altas NÃO sofrem com altos impostos: pagam o mesmo que os demais",
              "c": "Certa — nesta variante o texto deixa claro que a legislação impede a injustiça tributária, pois todos os profissionais têm o mesmo tipo de imposto sobre seus rendimentos",
              "d": "Errada — nesta variante as classes menos favorecidas NÃO têm vantagens: pagam o mesmo imposto que os demais",
              "e": "Errada — nesta variante a justiça tributária NÃO \"vem sendo perseguida\": ela já é garantida pela legislação, e nem todos pagam menos — pagam igual."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "titulo": "Significação Contextual: substituição em sequência — \"respectivamente\"",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "Teste cada termo na ordem: o substituto tem de preservar o sentido NO CONTEXTO; um elemento trocado derruba a sequência inteira",
        "texto": "Em \"significam, correta e respectivamente\", a alternativa certa acerta TODOS os termos, na ordem. Teste um de cada vez; elimine a alternativa no primeiro termo que não couber — não precisa ler o resto.\n\"O episódio serve de {{negrito|alerta}} a líderes europeus que continuam a tratar suas obrigações de defesa com {{negrito|tibieza}}, ao contrário da Polônia, que leva a ameaça russa a sério. A diretora de Relações Exteriores da União Europeia enunciou a verdade da qual muitos {{negrito|se esquivam}}…\"",
        "chaves": "{{negrito|alerta}} = aviso; {{negrito|tibieza}} = frouxidão, falta de firmeza; {{negrito|se esquivam}} = eximem-se, fogem. Distratores: coação ≠ alerta (alerta avisa, não coage); arrogância ≠ tibieza (arrogância é excesso de firmeza — o OPOSTO de tibieza); depreciam ≠ se esquivam (depreciar é desvalorizar; esquivar-se é fugir); ameaça ≠ alerta; rigor ≠ tibieza (rigor é o oposto); orgulham ≠ se esquivam; desinteresse ≠ tibieza; honram ≠ se esquivam; zelo ≠ tibieza (zelo é o oposto); afastam ≠ se esquivam (afastar-se é só distanciar-se; esquivar-se é fugir de uma obrigação)."
      },
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "Conectivo se substitui por conectivo de MESMO valor: concessão por concessão, adversidade por adversidade",
        "texto": "\"Embora\" é concessivo (apesar de); \"Mas\" é adversativo (porém). O distrator troca o valor: põe causa (\"porquanto\", \"porque\") no lugar de concessão, ou concessão (\"conquanto\") no lugar de adversidade.\n\"De tão {{negrito|persistentes}}, nossos dilemas sociais, econômicos e políticos não mais {{negrito|enternecem}} parte dos brasileiros, conformada com situações que, {{negrito|embora}} anormais, passou a considerar naturais. {{negrito|Mas}} certas questões deveriam nos comover.\"",
        "chaves": "{{negrito|persistentes}} = perseverantes; {{negrito|enternecem}} = sensibilizam, comovem; {{negrito|embora}} = mesmo (concessivo: apesar de anormais); {{negrito|Mas}} = Entretanto (adversativo). Distratores: degradantes ≠ persistentes; tocam ≈ enternecem (este elemento está certo na (a), mas a sequência cai nos outros); enquanto ≠ embora (enquanto é temporal; embora é concessivo); Conforme ≠ Mas (Conforme é conformativo; Mas é adversativo); relevantes ≠ persistentes; sobretudo ≠ embora; Porque ≠ Mas (Porque é causal); insistentes ≈ persistentes (este elemento está certo na (c), mas a sequência cai nos outros); amparam ≠ enternecem; porquanto ≠ embora (porquanto é causal); Todavia ≈ Mas (este elemento está certo na (c), mas a sequência cai nos outros); frequentes ≠ persistentes; estimulam ≠ enternecem; portanto ≠ embora; Conquanto ≠ Mas (Conquanto é concessivo; Mas é adversativo)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Teste termo por termo, na ordem, e elimine no primeiro erro; conectivo se substitui por conectivo de mesmo valor."
      }
    ],
    "insight": "Se cobrou \"significam, correta e respectivamente\" → teste termo por termo, NA ORDEM, e elimine no primeiro erro. Como descobrir: traduza cada termo destacado pelo sentido no trecho antes de olhar as alternativas; depois confira as sequências — a certa acerta todos. {{negrito|A pegadinha da Q5:}} a (d) e a (e) acertam UM elemento cada (sinal ≈ alerta; atenção ≈ alerta; afastam ≈ esquivam) e erram os outros — um acerto parcial não vale. {{negrito|A pegadinha da Q6:}} a (c) acerta DOIS elementos (insistentes ≈ persistentes; Todavia ≈ Mas) e erra os outros dois — a sequência só vale inteira.",
    "questoes": [
      {
        "id": "Q5",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Contador Judiciário, Q04 — Qconcursos Q3777321; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q5",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto \"Choque de realidade na Polônia\" (transcrito no Par 1, Forma A). Considere a passagem do 4º parágrafo do texto:\n\"O episódio serve de {{negrito|alerta}} a líderes europeus que continuam a tratar suas obrigações de defesa com {{negrito|tibieza}}, ao contrário da Polônia, que leva a ameaça russa a sério. A diretora de Relações Exteriores da União Europeia enunciou a verdade da qual muitos {{negrito|se esquivam}}…\"\nOs termos destacados significam, correta e respectivamente:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "coação; arrogância; depreciam.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "aviso; frouxidão; eximem.",
                "correta": true,
                "glosa": "aviso; frouxidão; eximem-se."
              },
              {
                "letra": "c",
                "texto": "ameaça; rigor; orgulham.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "sinal; desinteresse; honram.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "atenção; zelo; afastam.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede os significados dos três termos destacados, na ordem — a resposta tem de acertar os três.",
            "porquePorAlternativa": {
              "a": "Errada — \"alerta\" não é coação (alerta avisa, não coage), \"tibieza\" não é arrogância (arrogância é excesso de firmeza — o oposto de tibieza) e \"se esquivam\" não é depreciar (depreciar é desvalorizar; esquivar-se é fugir)",
              "b": "Certa — \"alerta\" = aviso; \"tibieza\" = frouxidão, falta de firmeza; \"se esquivam\" = eximem-se, fogem",
              "c": "Errada — \"alerta\" não é ameaça, \"tibieza\" é o oposto de rigor e \"se esquivam\" não é orgulhar-se",
              "d": "Errada — \"sinal\" ≈ alerta (este elemento passa), mas \"tibieza\" não é desinteresse e \"se esquivam\" não é honrar — a sequência cai nos outros dois",
              "e": "Errada — \"atenção\" ≈ alerta (este elemento passa), mas \"tibieza\" é o oposto de zelo e \"se esquivam\" não é apenas afastar-se (afastar-se é distanciar-se; esquivar-se é fugir de uma obrigação)."
            }
          },
          {
            "id": "Q5-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Considere a passagem adaptada:\n\"O episódio serve de {{negrito|indício}} a líderes europeus que continuam a tratar suas obrigações de defesa com {{negrito|descaso}}, ao contrário da Polônia, que leva a ameaça russa a sério. A diretora de Relações Exteriores da União Europeia enunciou a verdade da qual muitos {{negrito|se orgulham}}…\"\nOs termos destacados significam, correta e respectivamente:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "coação; arrogância; depreciam.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "aviso; frouxidão; eximem.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ameaça; rigor; orgulham.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "sinal; desinteresse; honram.",
                "correta": true,
                "glosa": "sinal; desinteresse; honram."
              },
              {
                "letra": "e",
                "texto": "atenção; zelo; afastam.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede os significados dos três termos destacados, na ordem — e nesta variante os termos são outros.",
            "porquePorAlternativa": {
              "a": "Errada — \"indício\" não é coação, \"descaso\" não é arrogância e \"se orgulham\" não é depreciar",
              "b": "Errada — \"indício\" não é aviso no sentido de advertência (é sinal), \"descaso\" não é frouxidão e \"se orgulham\" não é eximir-se",
              "c": "Errada — \"indício\" não é ameaça, \"descaso\" não é rigor e \"se orgulham\" está certo neste elemento, mas a sequência cai nos dois primeiros",
              "d": "Certa — \"indício\" = sinal; \"descaso\" = desinteresse; \"se orgulham\" = honram (orgulhar-se da verdade é honrá-la)",
              "e": "Errada — \"indício\" não é atenção, \"descaso\" não é zelo (é o oposto) e \"se orgulham\" não é afastar-se."
            }
          },
          {
            "id": "Q5-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Considere a passagem adaptada:\n\"O episódio serve de {{negrito|chamado}} a líderes europeus que continuam a tratar suas obrigações de defesa com {{negrito|empenho}}, ao contrário da Polônia, que leva a ameaça russa a sério. A diretora de Relações Exteriores da União Europeia enunciou a verdade da qual muitos {{negrito|se distanciam}}…\"\nOs termos destacados significam, correta e respectivamente:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "coação; arrogância; depreciam.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "aviso; frouxidão; eximem.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ameaça; rigor; orgulham.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "sinal; desinteresse; honram.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "atenção; zelo; afastam.",
                "correta": true,
                "glosa": "atenção; zelo; afastam-se."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede os significados dos três termos destacados, na ordem — e nesta variante os termos são outros.",
            "porquePorAlternativa": {
              "a": "Errada — \"chamado\" não é coação, \"empenho\" não é arrogância e \"se distanciam\" não é depreciar",
              "b": "Errada — \"chamado\" não é aviso, \"empenho\" não é frouxidão (é o oposto) e \"se distanciam\" não é eximir-se",
              "c": "Errada — \"chamado\" não é ameaça, \"empenho\" não é rigor e \"se distanciam\" não é orgulhar-se",
              "d": "Errada — \"chamado\" não é sinal, \"empenho\" não é desinteresse e \"se distanciam\" não é honrar",
              "e": "Certa — \"chamado\" = atenção (um chamado à atenção); \"empenho\" = zelo, dedicação; \"se distanciam\" = afastam-se."
            }
          }
        ]
      },
      {
        "id": "Q6",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Paulínia, Analista de Procuradoria, Q04 — Qconcursos Q3775129; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q6",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o texto \"A reprodução da desigualdade\" (transcrito no Par 1, Forma B). Sem prejuízo de sentido ao texto, os termos destacados em \"De tão {{negrito|persistentes}}, nossos dilemas sociais, econômicos e políticos não mais {{negrito|enternecem}} parte dos brasileiros, conformada com situações que, {{negrito|embora}} anormais, passou a considerar naturais. {{negrito|Mas}} certas questões deveriam nos comover.\" (1º parágrafo) podem ser substituídos, respectivamente, por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "degradantes; tocam; enquanto; Conforme.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "relevantes; emocionam; sobretudo; Porque.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "insistentes; amparam; porquanto; Todavia.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "perseverantes; sensibilizam; mesmo; Entretanto.",
                "correta": true,
                "glosa": "perseverantes; sensibilizam; mesmo; Entretanto."
              },
              {
                "letra": "e",
                "texto": "frequentes; estimulam; portanto; Conquanto.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede os substitutos dos quatro termos destacados, na ordem, sem prejuízo de sentido — a resposta tem de acertar os quatro.",
            "porquePorAlternativa": {
              "a": "Errada — \"persistentes\" não são \"degradantes\"; \"tocam\" ≈ enternecem (este elemento passa), mas \"enquanto\" é temporal, não concessivo como \"embora\", e \"Conforme\" é conformativo, não adversativo como \"Mas\"",
              "b": "Errada — \"persistentes\" não são \"relevantes\"; \"emocionam\" ≈ enternecem (este elemento passa), mas \"sobretudo\" não é concessivo como \"embora\" e \"Porque\" é causal, não adversativo como \"Mas\"",
              "c": "Errada — \"insistentes\" ≈ persistentes e \"Todavia\" ≈ Mas (estes dois elementos passam), mas \"amparam\" não é \"enternecem\" (amparar é sustentar; enternecer é comover) e \"porquanto\" é causal, não concessivo como \"embora\" — a sequência cai nos dois elementos do meio",
              "d": "Certa — \"persistentes\" = perseverantes; \"enternecem\" = sensibilizam; \"embora\" (concessivo) = mesmo; \"Mas\" (adversativo) = Entretanto",
              "e": "Errada — \"persistentes\" não são \"frequentes\"; \"estimulam\" não é \"enternecem\"; \"portanto\" é conclusivo, não concessivo como \"embora\"; \"Conquanto\" é concessivo, não adversativo como \"Mas\"."
            }
          },
          {
            "id": "Q6-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Sem prejuízo de sentido ao texto, os termos destacados em \"De tão {{negrito|importantes}}, nossos dilemas sociais, econômicos e políticos não mais {{negrito|comovem}} parte dos brasileiros, conformada com situações, {{negrito|principalmente}} anormais, passou a considerar naturais. {{negrito|Pois}} certas questões deveriam nos comover.\" (1º parágrafo, adaptado) podem ser substituídos, respectivamente, por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "degradantes; tocam; enquanto; Conforme.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "relevantes; emocionam; sobretudo; Porque.",
                "correta": true,
                "glosa": "relevantes; emocionam; sobretudo; Porque."
              },
              {
                "letra": "c",
                "texto": "insistentes; amparam; porquanto; Todavia.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "perseverantes; sensibilizam; mesmo; Entretanto.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "frequentes; estimulam; portanto; Conquanto.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede os substitutos dos quatro termos destacados, na ordem — e nesta variante os termos são outros.",
            "porquePorAlternativa": {
              "a": "Errada — \"importantes\" não são \"degradantes\"; \"comovem\" ≈ tocam (este elemento passa), mas \"principalmente\" não é \"enquanto\" e \"Pois\" não é \"Conforme\"",
              "b": "Certa — \"importantes\" = relevantes; \"comovem\" = emocionam; \"principalmente\" = sobretudo; \"Pois\" = Porque (causal)",
              "c": "Errada — \"importantes\" não são \"insistentes\"; \"comovem\" não é \"amparam\"; \"principalmente\" não é \"porquanto\" e \"Pois\" não é \"Todavia\"",
              "d": "Errada — \"importantes\" não são \"perseverantes\"; \"comovem\" ≈ sensibilizam (este elemento passa), mas \"principalmente\" não é \"mesmo\" (concessivo) e \"Pois\" é causal, não adversativo como \"Entretanto\" — a sequência cai nos elementos 1, 3 e 4",
              "e": "Errada — \"importantes\" não são \"frequentes\"; \"comovem\" não é \"estimulam\"; \"principalmente\" não é \"portanto\" e \"Pois\" não é \"Conquanto\"."
            }
          },
          {
            "id": "Q6-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Sem prejuízo de sentido ao texto, os termos destacados em \"De tão {{negrito|renitentes}}, nossos dilemas sociais, econômicos e políticos não mais {{negrito|acolhem}} parte dos brasileiros, conformada com situações que, {{negrito|visto que}} anormais, passou a considerar naturais. {{negrito|No entanto}}, certas questões deveriam nos comover.\" (1º parágrafo, adaptado) podem ser substituídos, respectivamente, por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "degradantes; tocam; enquanto; Conforme.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "relevantes; emocionam; sobretudo; Porque.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "insistentes; amparam; porquanto; Todavia.",
                "correta": true,
                "glosa": "insistentes; amparam; porquanto; Todavia."
              },
              {
                "letra": "d",
                "texto": "perseverantes; sensibilizam; mesmo; Entretanto.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "frequentes; estimulam; portanto; Conquanto.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede os substitutos dos quatro termos destacados, na ordem — e nesta variante os termos são outros.",
            "porquePorAlternativa": {
              "a": "Errada — \"renitentes\" não são \"degradantes\"; \"acolhem\" não é \"tocam\"; \"visto que\" não é \"enquanto\" e \"No entanto\" não é \"Conforme\"",
              "b": "Errada — \"renitentes\" não são \"relevantes\"; \"acolhem\" não é \"emocionam\"; \"visto que\" não é \"sobretudo\" e \"No entanto\" não é \"Porque\"",
              "c": "Certa — \"renitentes\" = insistentes; \"acolhem\" = amparam; \"visto que\" = porquanto (causal); \"No entanto\" = Todavia (adversativo)",
              "d": "Errada — \"renitentes\" ≈ perseverantes e \"No entanto\" = Entretanto (estes dois elementos passam), mas \"acolhem\" não é \"sensibilizam\" (acolher é receber e abrigar; sensibilizar é comover) e \"visto que\" é causal, não concessivo como \"mesmo\" — a sequência cai nos elementos 2 e 3",
              "e": "Errada — \"renitentes\" não são \"frequentes\"; \"acolhem\" não é \"estimulam\"; \"visto que\" não é \"portanto\" e \"No entanto\" não é \"Conquanto\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "titulo": "Significação Contextual: substituição de um só termo",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "O substituto tem de preservar o sentido do termo NO CONTEXTO; verbo de outro campo semântico troca o sentido",
        "texto": "Identifique o termo destacado e o sentido dele no trecho antes de olhar as alternativas. \"Decorrer\" é provir, originar-se; \"apartar-se\", \"esquivar-se\" e \"abdicar\" são afastar-se e renunciar — outro campo semântico.\n\"Mas a desigualdade social (e sua reprodução ao longo do tempo) {{negrito|decorre}} também de fatores como o apontado no estudo do pesquisador do Insper.\"",
        "chaves": "{{negrito|decorre}} = advém, provém, origina-se; aparta-se = afasta-se; sugere = indica, dá a entender; esquiva-se = foge, evita; abdica = renuncia. Distratores: \"sugere\" troca origem por indicação; \"esquiva-se\" e \"aparta-se\" trocam origem por afastamento; \"abdica\" troca origem por renúncia."
      },
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "O substituto tem de estar empregado em sentido FIGURADO: o sentido próprio não vale, mesmo que o sentido seja preservado",
        "texto": "Quando o comando pede o substituto \"empregado em sentido figurado\", há DUAS condições: preservar o sentido E ser figurado. O sinônimo literal (sentido próprio) falha na segunda condição — é o distrator mais traiçoeiro da questão.\n\"… e {{negrito|repressão}} da pesquisa aberta e concentração de inovação em ambientes fechados.\"",
        "chaves": "{{negrito|repressão}} = sufocação (figurado: sufocar, abafar — do sentido físico de impedir a respiração para o sentido abstrato de impedir a pesquisa); {{negrito|obra}} = trabalho (sentido PRÓPRIO — preserva o sentido, mas não é figurado: vale só na variante que pede o sentido próprio); incluir ≠ abarcar (incluir é conter como parte; abarcar é abranger por inteiro); rígidas ≠ intrépidas (rígidas são severas e inflexíveis; intrépidas são corajosas e destemidas); aplicação ≠ dedicação (aplicação é emprego e utilização; dedicação é empenho e devoção)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Traduza o termo pelo sentido no trecho e elimine os verbos de outro campo; no figurado, o sentido físico passa para o abstrato."
      }
    ],
    "insight": "Se cobrou \"o termo destacado pode ser substituído por\" → traduza o termo pelo sentido no trecho e elimine os verbos de outro campo. Se cobrou \"pelo que está entre colchetes, empregado em sentido figurado\" → teste DUAS coisas: o sentido é preservado E o substituto é figurado. Como descobrir: o substituto figurado transpõe um sentido físico para o abstrato (\"sufocação\" = impedir a respiração → impedir a pesquisa). {{negrito|A pegadinha da Q8:}} a (b) (\"obra [trabalho]\") preserva o sentido, mas \"trabalho\" está em sentido próprio — e o comando pede figurado. {{negrito|A pegadinha da Q7:}} a (b) (\"sugere\") e a (c) (\"esquiva-se\") são verbos comuns, mas de outro campo: sugerir e esquivar-se não são provir.",
    "questoes": [
      {
        "id": "Q7",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Paulínia, Analista de Procuradoria, Q05 — Qconcursos Q3775130; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q7",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto \"A reprodução da desigualdade\" (transcrito no Par 1, Forma B). Sem que haja prejuízo ao sentido original, na passagem \"Mas a desigualdade social (e sua reprodução ao longo do tempo) {{negrito|decorre}} também de fatores como o apontado no estudo do pesquisador do Insper.\" (3º parágrafo), o termo destacado pode ser substituído por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "aparta-se.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "sugere.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "esquiva-se.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "abdica.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "advém.",
                "correta": true,
                "glosa": "advém (provém, origina-se)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o substituto de \"decorre\" sem prejuízo ao sentido original — a resposta tem de preservar o sentido de provir, originar-se.",
            "porquePorAlternativa": {
              "a": "Errada — \"aparta-se\" (afasta-se, separa-se) troca o sentido: decorrer é provir, não afastar-se",
              "b": "Errada — \"sugere\" (indica, dá a entender) troca o sentido: decorrer é provir, não sugerir",
              "c": "Errada — \"esquiva-se\" (foge, evita) troca o sentido: decorrer é provir, não esquivar-se",
              "d": "Errada — \"abdica\" (renuncia) troca o sentido: decorrer é provir, não renunciar",
              "e": "Certa — \"decorre\" significa provém, origina-se — \"advém\" preserva esse sentido."
            }
          },
          {
            "id": "Q7-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Sem que haja prejuízo ao sentido original, na passagem \"Mas a desigualdade social (e sua reprodução ao longo do tempo) {{negrito|indica}} também fatores como o apontado no estudo do pesquisador do Insper.\" (3º parágrafo, adaptado), o termo destacado pode ser substituído por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "aparta-se.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "sugere.",
                "correta": true,
                "glosa": "sugere (indica, dá a entender)."
              },
              {
                "letra": "c",
                "texto": "esquiva-se.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "abdica.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "advém.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o substituto de \"indica\" sem prejuízo ao sentido — e nesta variante o termo destacado é \"indica\".",
            "porquePorAlternativa": {
              "a": "Errada — \"aparta-se\" (afasta-se) troca o sentido: indicar é apontar, não afastar-se",
              "b": "Certa — \"indica\" significa aponta, dá a entender — \"sugere\" preserva esse sentido",
              "c": "Errada — \"esquiva-se\" (foge, evita) troca o sentido: indicar é apontar, não esquivar-se",
              "d": "Errada — \"abdica\" (renuncia) troca o sentido: indicar é apontar, não renunciar",
              "e": "Errada — \"advém\" (provém, origina-se) troca o sentido: indicar é apontar, não provir."
            }
          },
          {
            "id": "Q7-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Sem que haja prejuízo ao sentido original, na passagem \"Mas a desigualdade social (e sua reprodução ao longo do tempo) {{negrito|renuncia}} também a fatores como o apontado no estudo do pesquisador do Insper.\" (3º parágrafo, adaptado), o termo destacado pode ser substituído por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "aparta-se.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "sugere.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "esquiva-se.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "abdica.",
                "correta": true,
                "glosa": "abdica (renuncia)."
              },
              {
                "letra": "e",
                "texto": "advém.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o substituto de \"renuncia\" sem prejuízo ao sentido — e nesta variante o termo destacado é \"renuncia\".",
            "porquePorAlternativa": {
              "a": "Errada — \"aparta-se\" (afasta-se) troca o sentido: renunciar é abrir mão, não afastar-se",
              "b": "Errada — \"sugere\" (indica) troca o sentido: renunciar é abrir mão, não sugerir",
              "c": "Errada — \"esquiva-se\" (foge, evita) troca o sentido: renunciar é abrir mão, não esquivar-se",
              "d": "Certa — \"renuncia\" significa abre mão — \"abdica\" preserva esse sentido",
              "e": "Errada — \"advém\" (provém, origina-se) troca o sentido: renunciar é abrir mão, não provir."
            }
          }
        ]
      },
      {
        "id": "Q8",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP, Analista de Suporte à Regulação, Q04 — Qconcursos Q3787232; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q8",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o texto para responder à questão.\nO desenvolvimento da Inteligência Artificial Generativa (IAG) depende do treinamento de vastos conjuntos de informações para que o modelo aprenda sobre linguagem, padrões e conhecimento geral. Esses dados podem incluir textos, imagens ou vídeos, os quais frequentemente são protegidos por direitos autorais.\nSe, por um lado, a criatividade e o conteúdo humano precisam ser preservados e recompensados, por outro, regras rígidas de direitos autorais para o treinamento da IAG podem trazer efeitos colaterais preocupantes, tais como: custos proibitivos para empresas de pequeno porte, aumentando a vantagem competitiva das grandes empresas; fuga de centros de IA para países mais permissivos; menor precisão diante da menor quantidade de dados; e repressão da pesquisa aberta e concentração de inovação em ambientes fechados.\nO conteúdo, enquanto obra passível de proteção, é utilizado somente como insumo técnico para ensinar o modelo sobre as relações estatísticas entre os seus elementos. Embora esses vetores não reproduzam diretamente a obra original e os modelos não armazenem os dados como um banco de referência consultável, eles podem carregar sua estrutura em forma matemática, o que poderia levar à conclusão de que, a partir disso, seria possível reconstruir o conteúdo protegido.\nDiferentemente de um livro digital ou de uma música arquivada, esses sistemas não guardam cada obra de forma individual, mas extraem padrões estatísticos gerais a partir do conjunto de uma grande massa toda. A memorização de trechos específicos pode ocorrer, mas em pequena escala.\nEm geral, o modelo generaliza e o impacto de cada obra isolada se dilui dentro da massa de dados, não havendo como rastrear a contribuição unitária. Isso torna inadequado tratar o treinamento desses modelos como se fosse equivalente ao uso individualizado de uma obra musical, jornalística ou literária.\nNo Brasil, há fundamentos jurídicos que permitem a aplicação do \"uso justo\", conforme entendimentos do Superior Tribunal de Justiça (STJ) sobre a Lei de Direitos Autorais, quando: se tratar de situação especial; não prejudicar a exploração normal da obra; e não causar dano injustificado aos interesses do autor.\nEm geral, no caso do \"treinamento justo\", os argumentos são: os dados são utilizados apenas como insumos técnicos, para ensinar padrões estatísticos, e não para copiar as obras originais; o aprendizado de máquina é comparável ao processo humano de indução e generalização; e a responsabilização deve ser aplicada em relação aos resultados produzidos que violem direitos autorais.\nOu seja, o tema é desafiador e de alta complexidade, sob a perspectiva técnica e jurídica. A tensão entre garantir a remuneração e o reconhecimento dos criadores, por um lado, e não inviabilizar a inovação tecnológica, por outro, exige abordagem regulatória cuidadosa, proporcional e tecnologicamente embasada.\n(Rony Vainzof. Treinamento da IA, direitos autorais e regulação. www.estadao.com.br, 21.10.2025. Adaptado)\nAssinale a alternativa em que o vocábulo destacado pode ser substituído, mantendo-se o sentido do trecho, pelo que está entre colchetes, empregado em sentido figurado.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Esses dados podem {{negrito|incluir}} [abarcar] textos, imagens ou vídeos, os quais frequentemente são protegidos por direitos autorais. (1º parágrafo)",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "… esses sistemas não guardam cada {{negrito|obra}} [trabalho] de forma individual, mas extraem padrões estatísticos gerais… (4º parágrafo)",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "… regras {{negrito|rígidas}} [intrépidas] de direitos autorais para o treinamento da IAG podem trazer efeitos colaterais preocupantes… (2º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No Brasil, há fundamentos jurídicos que permitem a {{negrito|aplicação}} [dedicação] do \"uso justo\", conforme entendimentos do Superior Tribunal de Justiça (STJ)… (5º parágrafo)",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "… e repressão [sufocação] da pesquisa aberta e concentração de inovação em ambientes fechados. (2º parágrafo)",
                "correta": true,
                "glosa": "repressão por sufocação (figurado)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede DUAS coisas: o substituto entre colchetes tem de manter o sentido do trecho E estar empregado em sentido figurado — a resposta tem de cumprir as duas.",
            "porquePorAlternativa": {
              "a": "Errada — \"abarcar\" (abranger, estender-se sobre) não mantém o sentido de \"incluir\" (conter como parte): os dados contêm textos entre outros conteúdos, não os abrangem por inteiro",
              "b": "Errada — \"trabalho\" preserva o sentido de \"obra\", mas está em sentido PRÓPRIO (sinônimo literal), não figurado — e o comando pede o substituto empregado em sentido figurado",
              "c": "Errada — \"intrépidas\" (corajosas, destemidas) não mantém o sentido de \"rígidas\" (severas, inflexíveis)",
              "d": "Errada — \"dedicação\" (empenho, devoção) não mantém o sentido de \"aplicação\" (emprego, utilização) neste contexto",
              "e": "Certa — em sentido figurado, \"sufocação\" mantém o sentido de \"repressão\" (impedimento, abafamento) da pesquisa aberta: o sentido físico de sufocar (impedir a respiração) é transposto para o abstrato (impedir a pesquisa)."
            }
          },
          {
            "id": "Q8-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que o vocábulo destacado pode ser substituído, mantendo-se o sentido do trecho, pelo que está entre colchetes, empregado em sentido {{negrito|PRÓPRIO}} (não figurado).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Esses dados podem {{negrito|incluir}} [abarcar] textos, imagens ou vídeos, os quais frequentemente são protegidos por direitos autorais. (1º parágrafo)",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "… esses sistemas não guardam cada obra [trabalho] de forma individual, mas extraem padrões estatísticos gerais… (4º parágrafo)",
                "correta": true,
                "glosa": "obra por trabalho (sentido próprio)."
              },
              {
                "letra": "c",
                "texto": "… regras {{negrito|rígidas}} [intrépidas] de direitos autorais para o treinamento da IAG podem trazer efeitos colaterais preocupantes… (2º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No Brasil, há fundamentos jurídicos que permitem a {{negrito|aplicação}} [dedicação] do \"uso justo\", conforme entendimentos do Superior Tribunal de Justiça (STJ)… (5º parágrafo)",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "… e {{negrito|repressão}} [sufocação] da pesquisa aberta e concentração de inovação em ambientes fechados. (2º parágrafo)",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede DUAS coisas: o substituto tem de manter o sentido E estar em sentido PRÓPRIO (não figurado) — a resposta tem de cumprir as duas.",
            "porquePorAlternativa": {
              "a": "Errada — \"abarcar\" não mantém o sentido de \"incluir\" (conter como parte ≠ abranger por inteiro); além disso, \"abarcar\" é figurado (do abraço físico para a abrangência), não próprio",
              "b": "Certa — \"trabalho\" mantém o sentido de \"obra\" (a obra protegida é um trabalho criativo) e está em sentido próprio, não figurado",
              "c": "Errada — \"intrépidas\" não mantém o sentido de \"rígidas\"",
              "d": "Errada — \"dedicação\" não mantém o sentido de \"aplicação\"",
              "e": "Errada — \"sufocação\" mantém o sentido de \"repressão\", mas está em sentido FIGURADO — e esta variante pede o sentido próprio."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "titulo": "Significação Contextual: sentido figurado — O termo empregado em sentido figurado",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "Sentido figurado é o uso do termo fora do sentido próprio, no contexto: o termo representa outra coisa",
        "texto": "Teste cada termo destacado: o sentido figurado é o que não pode ser lido ao pé da letra no trecho. Elimine os usos literais; entre os figurados, fique com o TERMO — não com a expressão fixa.\n\"… a fim de expor velhas {{negrito|fissuras}} e, sobretudo, abrir novas.\"",
        "chaves": "{{negrito|fissuras}} = divisões políticas na aliança (sentido figurado VIVO: a palavra \"fissura\" significa rachadura física; no trecho, representa divisões políticas); {{negrito|divisor de águas}} = virada, momento decisivo — é uma EXPRESSÃO IDIOMÁTICA lexicalizada (locução fixa), não um termo empregado em sentido figurado no trecho; {{negrito|barreiras}} antiaéreas = barreiras físicas (sentido próprio); {{negrito|levar a sério}} = expressão fixa (levar a sério = considerar com seriedade); {{negrito|Armar}} a Ucrânia = fornecer armas (sentido próprio)."
      },
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "\"Conspirar\" em sentido figurado: valores que atuam juntos a favor de um resultado",
        "texto": "\"Conspirar\" em sentido próprio é tramar em segredo contra alguém. Em sentido figurado, é atuar em conjunto, somar forças para um fim — sem trama nem segredo.\n\"… valores imateriais que {{negrito|conspiram}} hoje, e conspirarão ainda mais no futuro, para o sucesso.\"",
        "chaves": "{{negrito|conspiram}} = atuam juntos a favor do sucesso (sentido figurado); {{negrito|gozando de maior respeito}} = desfrutando de respeito (expressão fixa — \"gozar de\" = desfrutar; na variante A deste par, é o termo figurado: \"gozar\" transpõe o deleite físico para o abstrato); {{negrito|interesses difusos}} = interesses transindividuais (termo técnico, sentido próprio); {{negrito|fator fundamental e indissociável}} = sentido próprio; {{negrito|permanecer em atividade}} = continuar funcionando (sentido próprio)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Pergunte o que o termo representa no trecho: se representa outra coisa, é figurado; expressão fixa não vale como termo figurado."
      }
    ],
    "insight": "Se cobrou \"o termo destacado está empregado em sentido figurado\" → compare os usos: o literal se lê ao pé da letra; o figurado, não. Como descobrir: pergunte o que o termo REPRESENTA no trecho — se representa outra coisa (divisões, atuação conjunta), é figurado. {{negrito|A pegadinha da Q9:}} há DOIS usos figurados no texto (\"divisor de águas\" e \"fissuras\") — mas \"divisor de águas\" é uma expressão fixa, lexicalizada; a banca quer o TERMO (\"fissuras\") usado como metáfora viva. {{negrito|A pegadinha da Q10:}} a (a) (\"gozando\") e a (e) (\"conspiram\") são as duas candidatas — \"gozar de respeito\" é expressão fixa (desfrutar), enquanto \"conspirar\" transpõe a trama secreta para a atuação conjunta a favor do sucesso.",
    "questoes": [
      {
        "id": "Q9",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Contador Judiciário, Q03 — Qconcursos Q3777320; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q9",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto \"Choque de realidade na Polônia\" (transcrito no Par 1, Forma A). O termo destacado está empregado em sentido figurado em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A madrugada de 10 de setembro passado foi um {{negrito|divisor de águas}}… (1º parágrafo)",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "… reforçar o policiamento aéreo e deslocar {{negrito|barreiras}}… (3º parágrafo)",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "… ao contrário da Polônia, que leva a ameaça russa {{negrito|a sério}}. (4º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "… a fim de expor velhas fissuras e, sobretudo, abrir novas. (2º parágrafo)",
                "correta": true,
                "glosa": "fissuras (divisões políticas, figurado)."
              },
              {
                "letra": "e",
                "texto": "{{negrito|Armar}} a Ucrânia e fortalecer a integridade da Otan… (5º parágrafo)",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o TERMO destacado empregado em sentido figurado — a resposta tem de ser um termo usado fora do sentido próprio, no trecho.",
            "porquePorAlternativa": {
              "a": "Errada — \"divisor de águas\" é uma EXPRESSÃO IDIOMÁTICA lexicalizada (locução fixa que significa virada, momento decisivo), não um termo empregado em sentido figurado no trecho",
              "b": "Errada — \"barreiras\" está em sentido próprio: barreiras antiaéreas são barreiras físicas, deslocadas para o leste",
              "c": "Errada — \"levar a sério\" é uma expressão fixa (considerar com seriedade), não um termo usado em sentido figurado no trecho",
              "d": "Certa — \"fissuras\" aqui não são rachaduras físicas, e sim divisões políticas na aliança — sentido figurado",
              "e": "Errada — \"Armar\" está em sentido próprio: armar a Ucrânia é fornecer-lhe armas."
            }
          },
          {
            "id": "Q9-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Nesta variante, o 2º parágrafo do texto diz: \"Vladimir Putin buscou testar tempo de resposta, interoperabilidade e nervos políticos da aliança, a fim de expor velhas {{negrito|rachaduras nas muralhas}} e, sobretudo, abrir novas.\" (o termo \"fissuras\" foi trocado por \"rachaduras nas muralhas\", em sentido próprio). Leia a alternativa (d) como a passagem do 2º parágrafo, agora em sentido próprio. O termo destacado está empregado em sentido figurado em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A madrugada de 10 de setembro passado foi um divisor de águas… (1º parágrafo)",
                "correta": true,
                "glosa": "divisor de águas (virada, figurado)."
              },
              {
                "letra": "b",
                "texto": "… reforçar o policiamento aéreo e deslocar {{negrito|barreiras}}… (3º parágrafo)",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "… ao contrário da Polônia, que leva a ameaça russa {{negrito|a sério}}. (4º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "… a fim de expor velhas fissuras e, sobretudo, abrir novas. (2º parágrafo)",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "{{negrito|Armar}} a Ucrânia e fortalecer a integridade da Otan… (5º parágrafo)",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o termo destacado empregado em sentido figurado — e nesta variante o 2º parágrafo está em sentido próprio.",
            "porquePorAlternativa": {
              "a": "Certa — nesta variante, \"divisor de águas\" é o termo empregado em sentido figurado: a madrugada não divide águas de verdade — marca uma virada, um momento decisivo",
              "b": "Errada — \"barreiras\" continua em sentido próprio (barreiras antiaéreas físicas)",
              "c": "Errada — \"levar a sério\" continua sendo uma expressão fixa, não um termo em sentido figurado",
              "d": "Errada — nesta variante o 2º parágrafo foi adaptado: \"rachaduras nas muralhas\" está em sentido próprio (rachaduras físicas)",
              "e": "Errada — \"Armar\" continua em sentido próprio (fornecer armas)."
            }
          }
        ]
      },
      {
        "id": "Q10",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, Q14 — Qconcursos Q3253542; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q10",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o texto para responder à questão.\nO verdadeiro sentido da vida\nNa estúpida corrida para bater recordes de acumulação de riquezas, o verdadeiro sentido da vida tende a ficar para trás. Continua gozando de maior respeito um homem rico do que um sábio. O primeiro é mais visível, possui acessórios caros; impõe-se pela capacidade de comprar soluções; o segundo, por evitar comprá-las, pois não gera problemas. Um mede seu êxito pelo tamanho da inveja que suscita; o outro, pela arte de insuflar satisfação, pois ele compreendeu que não é feliz quem mais tem, mas quem mais se satisfaz com o que tem.\nO novo milênio deverá promover o resgate da sabedoria entre os seres humanos e, portanto, a capacidade de viver de forma harmoniosa em relação tanto aos semelhantes quanto à natureza. Sinais dessa mudança se notam pela preocupação ainda tímida, mas já evidente, da \"responsabilidade social\", algo humano e ambientalmente correto que começa a ser compreendido como fator fundamental e indissociável das atividades econômicas.\nEmbora o lucro continue a ser condição básica, pois sem ele nenhuma empresa consegue permanecer em atividade, surge com vigor nas grandes corporações, e até nas pequenas empresas, a necessidade da ação correta, aquela que distribui não apenas dividendos, mas ajudas ao desenvolvimento humano.\nO desempenho de uma empresa passou a ser avaliado, com intensidade crescente nos meios mais atentos, por um conjunto de valores não apenas econômicos e não necessariamente materiais. Hoje, e ainda mais no futuro, a importância e as perspectivas de longevidade da empresa se atrelam ao respeito de interesses difusos e à superação de sofrimentos humanos.\nMais vale uma empresa com um lucro modesto, mas com papel definido de utilidade social, do que uma empresa com um monumental lucro sem méritos sociais. A primeira terá vida mais fácil que a outra, gozando de simpatia, de apoio, de gratidão – valores imateriais que conspiram hoje, e conspirarão ainda mais no futuro, para o sucesso.\nQuem compreender isso é um afortunado que distribuirá meios para uma vida melhor.\n(Vittorio Medioli. Em: https://www.otempo.com.br/opiniao, 28.09.2024. Adaptado)\nHá termo(s) empregado(s) em sentido figurado em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Continua {{negrito|gozando}} de maior respeito um homem rico do que um sábio. (1º parágrafo)",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "… ao respeito de interesses {{negrito|difusos}} e à superação de sofrimentos humanos. (4º parágrafo)",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "… como fator fundamental e {{negrito|indissociável}} das atividades econômicas. (2º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "… pois sem ele nenhuma empresa consegue {{negrito|permanecer em atividade}}… (3º parágrafo)",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "… que conspiram hoje, e conspirarão ainda mais no futuro, para o sucesso. (5º parágrafo)",
                "correta": true,
                "glosa": "conspiram (atuam juntos a favor, figurado)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a passagem em que há termo empregado em sentido figurado — a resposta tem de trazer um termo usado fora do sentido próprio.",
            "porquePorAlternativa": {
              "a": "Errada — \"gozando de maior respeito\" é expressão fixa (\"gozar de\" = desfrutar, usufruir); \"gozar\" está no sentido lexicalizado de desfrutar, não como metáfora viva no trecho",
              "b": "Errada — \"interesses difusos\" é termo técnico (interesses transindividuais) em sentido próprio",
              "c": "Errada — \"fator fundamental e indissociável\" está em sentido próprio: fundamental é básico, indissociável é inseparável",
              "d": "Errada — \"permanecer em atividade\" está em sentido próprio: continuar funcionando",
              "e": "Certa — \"conspiram\" está em sentido figurado: em sentido próprio, conspirar é tramar em segredo contra alguém; no trecho, os valores imateriais \"conspiram\" no sentido de atuarem juntos a favor do sucesso."
            }
          },
          {
            "id": "Q10-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Nesta variante, o 5º parágrafo do texto diz: \"Mais vale uma empresa com um lucro modesto, mas com papel definido de utilidade social, do que uma empresa com um monumental lucro sem méritos sociais. A primeira terá vida mais fácil que a outra, gozando de simpatia, de apoio, de gratidão – valores imateriais que {{negrito|colaboram}} hoje, e colaborarão ainda mais no futuro, para o sucesso.\" (o termo \"conspiram\" foi trocado por \"colaboram\", em sentido próprio). Leia a alternativa (e) como a passagem do 5º parágrafo, agora em sentido próprio. Há termo(s) empregado(s) em sentido figurado em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Continua gozando de maior respeito um homem rico do que um sábio. (1º parágrafo)",
                "correta": true,
                "glosa": "gozando (desfrutando, figurado)."
              },
              {
                "letra": "b",
                "texto": "… ao respeito de interesses {{negrito|difusos}} e à superação de sofrimentos humanos. (4º parágrafo)",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "… como fator fundamental e {{negrito|indissociável}} das atividades econômicas. (2º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "… pois sem ele nenhuma empresa consegue {{negrito|permanecer em atividade}}… (3º parágrafo)",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "… que {{negrito|conspiram}} hoje, e conspirarão ainda mais no futuro, para o sucesso. (5º parágrafo)",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a passagem com termo em sentido figurado — e nesta variante o 5º parágrafo está em sentido próprio.",
            "porquePorAlternativa": {
              "a": "Certa — nesta variante, \"gozando de maior respeito\" é o termo em sentido figurado: \"gozar\" (deleitar-se, desfrutar fisicamente) é transposto para o abstrato (desfrutar de respeito)",
              "b": "Errada — \"interesses difusos\" continua sendo termo técnico em sentido próprio",
              "c": "Errada — \"fator fundamental e indissociável\" continua em sentido próprio",
              "d": "Errada — \"permanecer em atividade\" continua em sentido próprio",
              "e": "Errada — nesta variante o 5º parágrafo foi adaptado: \"colaboram\" está em sentido próprio (atuar junto, sem transposição de sentido)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "titulo": "Significação Contextual: sinônimos no contexto — Sentidos em sequência (\"respectivamente\")",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "Teste cada termo na ordem: o sinônimo tem de preservar o sentido NO CONTEXTO; um elemento trocado derruba a sequência inteira",
        "texto": "Em \"são sinônimos de, respectivamente\", a alternativa certa acerta TODOS os termos, na ordem. Teste um de cada vez; elimine a alternativa no primeiro termo que não couber.\n\"… ela é quase oito vezes mais alta que o {{negrito|icônico}} Pão de Açúcar… Explorar as profundezas marítimas é tarefa difícil, por ser um lugar {{negrito|inóspito}} para humanos… foi descoberto um novo ecossistema animal {{negrito|prosperando}} em cavidades abaixo dessas fontes.\"\n\"… é a tentativa da {{negrito|avezinha que ensaia o voo fora do ninho}}… sempre com os {{negrito|olhos fitos na ave-mãe}}… {{negrito|sem darem rebate à vizinhança, e nem sequer suspeitas}} às duas famílias… ela esperava que seu velho pai falecesse para, {{negrito|senhora sua}}, lhe dar, com o coração, o seu grande patrimônio.\"",
        "chaves": "{{negrito|ensaia o voo fora do ninho}} = autonomia (a avezinha ensaia voar sozinha); {{negrito|olhos fitos na ave-mãe}} = segurança (os olhos fixos na mãe que chama e protege); {{negrito|sem darem rebate à vizinhança, e nem sequer suspeitas}} = insuspeição (nada levanta suspeita); {{negrito|senhora sua}} = independência (dona de si e do patrimônio). Distratores: devaneio ≠ ensaio do voo (devaneio é sonho; ensaio é tentativa); logro ≠ sem dar rebate (logro é engano); submissão ≠ senhora sua (submissão é o oposto de independência)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Traduza cada termo pelo sentido no trecho e confira a sequência inteira: um acerto parcial não vale."
      }
    ],
    "insight": "Se cobrou \"são sinônimos de, respectivamente\" ou \"associam-se, correta e respectivamente, aos sentidos de\" → traduza cada termo destacado pelo sentido no trecho antes de olhar as alternativas; depois confira as sequências — a certa acerta todos. Como descobrir: um acerto parcial não vale — a (a) da Q11 acerta \"icônico\" (emblemático) e erra os outros dois; a (e) acerta \"icônico\" (simbólico) e erra os outros dois. {{negrito|A pegadinha da Q12:}} a (e) acerta o ÚLTIMO elemento (autonomia = senhora sua) e erra os três primeiros — a sequência só vale inteira.",
    "questoes": [
      {
        "id": "Q11",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, Q03 — Qconcursos Q3253531; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q11",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto para responder às questões de números 01 a 06.\nDescobrindo nosso planeta: os mistérios do oceano\nHá alguns dias, o mundo soube de uma nova montanha na Terra. Com 3109 metros de altura, ela é quase oito vezes mais alta que o icônico Pão de Açúcar, no Rio de Janeiro. Mas não é tão fácil de ser vista, por estar escondida no nosso oceano. Seu cume fica quase mil metros abaixo da superfície do mar, de modo que toda a montanha fique em escuridão absoluta, e, mesmo assim, ela abriga vida marinha abundante, que está intacta durante séculos. A descoberta ocorreu durante uma expedição para explorar as águas internacionais da Cordilheira de Nazca, uma cadeia montanhosa no Sudeste do Pacífico, usando tecnologias sofisticadas de mapeamento do fundo do mar a partir de um navio de pesquisa.\nExplorar as profundezas marítimas é tarefa difícil, por ser um lugar inóspito para humanos – com altas pressões, um ambiente corrosivo de água salgada e sem luz. Não à toa, mais pessoas estiveram por mais tempo na superfície lunar iluminada pelo sol do que no ponto mais profundo do oceano do nosso planeta.\nHá 170 anos acreditava-se que não havia vida na profundeza oceânica em razão da ausência de luz solar. Hoje, sabemos que não só existe vida, como essa vida marinha existe nos ambientes mais extremos. As fontes hidrotermais habitadas por organismos a mais de três quilômetros de profundidade, descobertas em 1977 por cientistas, hospedam vida que obtém energia a partir de reações químicas, em vez da luz solar. No ano passado, foi descoberto um novo ecossistema animal prosperando em cavidades abaixo dessas fontes.\nCom tanto para explorar, não nos espanta que tantas novas espécies marinhas sejam encontradas com frequência. Neste ano, apenas nas Cordilheiras de Salas y Gomez e Nazca foram descobertas cerca de 170 novas espécies. Cientistas seguem a procurar outras para serem somadas às cerca de 240 mil espécies marinhas já identificadas, entre 2,2 milhões estimadas pelo Censo Oceânico.\n(Janaína Bumbeer e Jyotika Virmani. Em: https://www.estadao.com.br, 16.09.2024. Adaptado)\nConsidere as passagens:\n• … ela é quase oito vezes mais alta que o {{negrito|icônico}} Pão de Açúcar… (1º parágrafo)\n• … por ser um lugar {{negrito|inóspito}} para humanos… (2º parágrafo)\n• … foi descoberto um novo ecossistema animal {{negrito|prosperando}}… (3º parágrafo)\nOs termos destacados são sinônimos de, respectivamente:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "emblemático; estranho; ampliando-se.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "expressivo; agressivo; harmonizando-se.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "representativo; rude; desenvolvendo-se.",
                "correta": true,
                "glosa": "representativo; rude; desenvolvendo-se."
              },
              {
                "letra": "d",
                "texto": "fulgurante; opulento; disseminando-se.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "simbólico; ostensivo; erigindo-se.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede os sinônimos dos três termos destacados, na ordem — a resposta tem de acertar os três.",
            "porquePorAlternativa": {
              "a": "Errada — \"icônico\" ≈ emblemático (este elemento passa), mas \"inóspito\" não é \"estranho\" (estranho é desconhecido; inóspito é hostil, rude) e \"prosperando\" não é \"ampliando-se\" (ampliar é aumentar; prosperar é desenvolver-se bem) — a sequência cai nos elementos 2 e 3",
              "b": "Errada — \"icônico\" não é \"expressivo\", \"inóspito\" não é \"agressivo\" (agressivo ataca; inóspito não acolhe) e \"prosperando\" não é \"harmonizando-se\"",
              "c": "Certa — \"icônico\" = representativo; \"inóspito\" = rude, hostil; \"prosperando\" = desenvolvendo-se",
              "d": "Errada — \"icônico\" não é \"fulgurante\", \"inóspito\" não é \"opulento\" e \"prosperando\" não é \"disseminando-se\" (disseminar é espalhar)",
              "e": "Errada — \"icônico\" ≈ simbólico (este elemento passa), mas \"inóspito\" não é \"ostensivo\" (ostensivo é o que se mostra, evidente) e \"prosperando\" não é \"erigindo-se\" (erigir é levantar, construir) — a sequência cai nos elementos 2 e 3."
            }
          },
          {
            "id": "Q11-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Considere as passagens adaptadas:\n• … ela é quase oito vezes mais alta que o {{negrito|representativo}} Pão de Açúcar… (1º parágrafo)\n• … por ser um lugar {{negrito|desconhecido}} para humanos… (2º parágrafo)\n• … foi descoberto um novo ecossistema animal {{negrito|expandindo-se}}… (3º parágrafo)\nOs termos destacados são sinônimos de, respectivamente:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "emblemático; estranho; ampliando-se.",
                "correta": true,
                "glosa": "emblemático; estranho; ampliando-se."
              },
              {
                "letra": "b",
                "texto": "expressivo; agressivo; harmonizando-se.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "representativo; rude; desenvolvendo-se.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "fulgurante; opulento; disseminando-se.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "simbólico; ostensivo; erigindo-se.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede os sinônimos dos três termos destacados, na ordem — e nesta variante os termos são outros.",
            "porquePorAlternativa": {
              "a": "Certa — \"representativo\" = emblemático; \"desconhecido\" = estranho; \"expandindo-se\" = ampliando-se",
              "b": "Errada — \"representativo\" não é \"expressivo\", \"desconhecido\" não é \"agressivo\" e \"expandindo-se\" não é \"harmonizando-se\"",
              "c": "Errada — \"representativo\" = representativo (este elemento passa — a palavra é a mesma), mas \"desconhecido\" não é \"rude\" e \"expandindo-se\" não é \"desenvolvendo-se\" — a sequência cai nos elementos 2 e 3",
              "d": "Errada — \"representativo\" não é \"fulgurante\", \"desconhecido\" não é \"opulento\" e \"expandindo-se\" não é \"disseminando-se\"",
              "e": "Errada — \"representativo\" ≈ simbólico (este elemento passa), mas \"desconhecido\" não é \"ostensivo\" e \"expandindo-se\" não é \"erigindo-se\" — a sequência cai nos elementos 2 e 3."
            }
          },
          {
            "id": "Q11-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Considere as passagens adaptadas:\n• … ela é quase oito vezes mais alta que o {{negrito|icônico}} Pão de Açúcar… (1º parágrafo)\n• … por ser um lugar {{negrito|evidente}} para humanos… (2º parágrafo)\n• … foi descoberto um novo ecossistema animal {{negrito|levantando-se}}… (3º parágrafo)\nOs termos destacados são sinônimos de, respectivamente:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "emblemático; estranho; ampliando-se.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "expressivo; agressivo; harmonizando-se.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "representativo; rude; desenvolvendo-se.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "fulgurante; opulento; disseminando-se.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "simbólico; ostensivo; erigindo-se.",
                "correta": true,
                "glosa": "simbólico; ostensivo; erigindo-se."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede os sinônimos dos três termos destacados, na ordem — e nesta variante os termos são outros.",
            "porquePorAlternativa": {
              "a": "Errada — \"icônico\" ≈ emblemático (este elemento passa), mas \"evidente\" não é \"estranho\" e \"levantando-se\" não é \"ampliando-se\" — a sequência cai nos elementos 2 e 3",
              "b": "Errada — \"icônico\" não é \"expressivo\", \"evidente\" não é \"agressivo\" e \"levantando-se\" não é \"harmonizando-se\"",
              "c": "Errada — \"icônico\" ≈ representativo (este elemento passa), mas \"evidente\" não é \"rude\" e \"levantando-se\" não é \"desenvolvendo-se\" — a sequência cai nos elementos 2 e 3",
              "d": "Errada — \"icônico\" não é \"fulgurante\", \"evidente\" não é \"opulento\" e \"levantando-se\" não é \"disseminando-se\"",
              "e": "Certa — \"icônico\" = simbólico; \"evidente\" = ostensivo (o que se mostra, evidente); \"levantando-se\" = erigindo-se."
            }
          }
        ]
      },
      {
        "id": "Q12",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, Q09 — Qconcursos Q3253537; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q12",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o excerto a seguir para responder às questões de números 07 a 12.\nOs poetas cansam-nos a paciência a falarem do amor da mulher aos quinze anos, como paixão perigosa, única e inflexível. Alguns prosadores de romance dizem o mesmo. Enganam-se ambos. O amor dos quinze anos é uma brincadeira; é a última manifestação do amor às bonecas; é a tentativa da avezinha que ensaia o voo fora do ninho, sempre com os olhos fitos na ave-mãe, que a está da fronde próxima chamando: tanto sabe a primeira o que é amor intenso, como a segunda o que é voar para longe.\nTeresa de Albuquerque devia ser, porventura, uma exceção no seu amor.\nO magistrado e sua família eram odiosos ao pai de Teresa, por motivos de litígios, em que Domingos Botelho lhe deu sentença contra. Afora isso, ainda no ano anterior dois criados de Tadeu de Albuquerque tinham sido feridos na celebrada pancadaria da fonte. É, pois, evidente que o amor de Teresa, declinando de si o dever de obtemperar e sacrificar-se ao justo azedume do pai, era verdadeiro e forte.\nE esse amor era singularmente discreto e cauteloso.\nViram-se e falaram-se três meses, sem darem rebate à vizinhança, e nem sequer suspeitas às duas famílias. O destino que ambos se prometiam era o mais honesto: ele ia formar-se para poder sustentá-la, se não tivessem outros recursos; ela esperava que seu velho pai falecesse para, senhora sua, lhe dar, com o coração, o seu grande patrimônio. Espanta discrição tamanha na índole de Simão Botelho, e na presumível ignorância de Teresa em coisas materiais da vida, como são um patrimônio!\n(Camilo Castelo Branco. Amor de Perdição, 1994. Adaptado)\nConsidere as passagens:\n• … é a tentativa da {{negrito|avezinha que ensaia o voo fora do ninho}}… (1º parágrafo)\n• … sempre com os {{negrito|olhos fitos na ave-mãe}}… (1º parágrafo)\n• … {{negrito|sem darem rebate à vizinhança, e nem sequer suspeitas}} às duas famílias. (4º parágrafo)\n• … ela esperava que seu velho pai falecesse para, {{negrito|senhora sua}}, lhe dar, com o coração… (4º parágrafo)\nAs expressões destacadas associam-se, correta e respectivamente, aos sentidos de:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "devaneio; autodeterminação; confiança; rebeldia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "empreendimento; desagrado; logro; libertação.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "transformação; medo; desconfiança; submissão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "autonomia; segurança; insuspeição; independência.",
                "correta": true,
                "glosa": "autonomia; segurança; insuspeição; independência."
              },
              {
                "letra": "e",
                "texto": "desafio; companheirismo; agastamento; autonomia.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede os sentidos das quatro expressões destacadas, na ordem — a resposta tem de acertar as quatro.",
            "porquePorAlternativa": {
              "a": "Errada — \"ensaia o voo fora do ninho\" não é devaneio (devaneio é sonho; ensaio é tentativa); \"olhos fitos na ave-mãe\" não é autodeterminação; \"sem darem rebate\" não é confiança; \"senhora sua\" não é rebeldia",
              "b": "Errada — \"ensaia o voo fora do ninho\" não é empreendimento; \"olhos fitos na ave-mãe\" não é desagrado; \"sem darem rebate\" não é logro (logro é engano); \"senhora sua\" não é libertação",
              "c": "Errada — \"ensaia o voo fora do ninho\" não é transformação; \"olhos fitos na ave-mãe\" não é medo; \"sem darem rebate\" não é desconfiança; \"senhora sua\" não é submissão (submissão é o oposto de independência)",
              "d": "Certa — \"ensaia o voo fora do ninho\" = autonomia (a avezinha ensaia voar sozinha); \"olhos fitos na ave-mãe\" = segurança (os olhos fixos na mãe que chama e protege); \"sem darem rebate à vizinhança, e nem sequer suspeitas\" = insuspeição (nada levanta suspeita); \"senhora sua\" = independência (dona de si e do patrimônio)",
              "e": "Errada — \"ensaia o voo fora do ninho\" não é desafio; \"olhos fitos na ave-mãe\" não é companheirismo; \"sem darem rebate\" não é agastamento (agastamento é aborrecimento); \"senhora sua\" = autonomia (este elemento passa — é o mesmo sentido do 4º elemento da correta), mas a sequência cai nos três primeiros."
            }
          },
          {
            "id": "Q12-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Considere as passagens adaptadas:\n• … é a {{negrito|empreitada}} da avezinha que ensaia o voo fora do ninho… (1º parágrafo)\n• … sempre com os olhos {{negrito|carregados de desgosto}} na ave-mãe… (1º parágrafo)\n• … sem darem {{negrito|motivo de engano}} à vizinhança, e nem sequer suspeitas às duas famílias. (4º parágrafo)\n• … ela esperava que seu velho pai falecesse para, {{negrito|livre}}, lhe dar, com o coração… (4º parágrafo)\nAs expressões destacadas associam-se, correta e respectivamente, aos sentidos de:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "devaneio; autodeterminação; confiança; rebeldia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "empreendimento; desagrado; logro; libertação.",
                "correta": true,
                "glosa": "empreendimento; desagrado; logro; libertação."
              },
              {
                "letra": "c",
                "texto": "transformação; medo; desconfiança; submissão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "autonomia; segurança; insuspeição; independência.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "desafio; companheirismo; agastamento; autonomia.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede os sentidos das quatro expressões destacadas, na ordem — e nesta variante as expressões são outras.",
            "porquePorAlternativa": {
              "a": "Errada — \"empreitada\" não é devaneio; \"carregados de desgosto\" não é autodeterminação; \"motivo de engano\" não é confiança; \"livre\" não é rebeldia",
              "b": "Certa — \"empreitada\" = empreendimento; \"carregados de desgosto\" = desagrado; \"motivo de engano\" = logro (logro é engano); \"livre\" = libertação",
              "c": "Errada — \"empreitada\" não é transformação; \"carregados de desgosto\" não é medo; \"motivo de engano\" não é desconfiança; \"livre\" não é submissão",
              "d": "Errada — \"empreitada\" não é autonomia; \"carregados de desgosto\" não é segurança; \"motivo de engano\" não é insuspeição; \"livre\" ≈ independência (este elemento passa), mas a sequência cai nos três primeiros",
              "e": "Errada — \"empreitada\" não é desafio; \"carregados de desgosto\" não é companheirismo; \"motivo de engano\" não é agastamento; \"livre\" ≈ autonomia (este elemento passa), mas a sequência cai nos três primeiros."
            }
          },
          {
            "id": "Q12-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Considere as passagens adaptadas:\n• … é a {{negrito|provação}} da avezinha que ensaia o voo fora do ninho… (1º parágrafo)\n• … sempre com os olhos fitos na ave-mãe, em {{negrito|companhia}}… (1º parágrafo)\n• … sem darem {{negrito|motivo de irritação}} à vizinhança, e nem sequer suspeitas às duas famílias. (4º parágrafo)\n• … ela esperava que seu velho pai falecesse para, {{negrito|senhora sua}}, lhe dar, com o coração… (4º parágrafo)\nAs expressões destacadas associam-se, correta e respectivamente, aos sentidos de:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "devaneio; autodeterminação; confiança; rebeldia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "empreendimento; desagrado; logro; libertação.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "transformação; medo; desconfiança; submissão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "autonomia; segurança; insuspeição; independência.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "desafio; companheirismo; agastamento; autonomia.",
                "correta": true,
                "glosa": "desafio; companheirismo; agastamento; autonomia."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede os sentidos das quatro expressões destacadas, na ordem — e nesta variante as expressões são outras.",
            "porquePorAlternativa": {
              "a": "Errada — \"provação\" não é devaneio; \"em companhia\" não é autodeterminação; \"motivo de irritação\" não é confiança; \"senhora sua\" não é rebeldia",
              "b": "Errada — \"provação\" não é empreendimento; \"em companhia\" não é desagrado; \"motivo de irritação\" não é logro; \"senhora sua\" ≈ libertação (este elemento passa — senhora de si é livre), mas a sequência cai nos três primeiros",
              "c": "Errada — \"provação\" não é transformação; \"em companhia\" não é medo; \"motivo de irritação\" não é desconfiança; \"senhora sua\" não é submissão",
              "d": "Errada — \"provação\" não é autonomia; \"em companhia\" não é segurança; \"motivo de irritação\" não é insuspeição; \"senhora sua\" = autonomia (este elemento passa — é o mesmo sentido do 4º elemento da correta), mas a sequência cai nos três primeiros",
              "e": "Certa — \"provação\" = desafio; \"em companhia\" = companheirismo; \"motivo de irritação\" = agastamento; \"senhora sua\" = autonomia."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "titulo": "Significação Contextual: relações de sentido — Valor dos conectivos e relação lógica entre informações",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "Conectivo se substitui por conectivo de MESMO valor: concessão por concessão, adversidade por adversidade, tempo por tempo",
        "texto": "\"Enquanto\" aqui tem valor de \"na qualidade de\" (o conteúdo, enquanto obra = na qualidade de obra); \"Embora\" é concessivo (apesar de). O distrator troca o valor: põe tempo (\"no momento de\", \"à medida que\") no lugar de qualidade, ou adversidade (\"Entretanto\") no lugar de concessão.\n\"O conteúdo, {{negrito|enquanto}} obra passível de proteção, é utilizado somente como insumo técnico para ensinar o modelo sobre as relações estatísticas entre os seus elementos. {{negrito|Embora}} esses vetores não reproduzam diretamente a obra original e os modelos não armazenem os dados como um banco de referência consultável, eles podem carregar sua estrutura em forma matemática…\"",
        "chaves": "{{negrito|enquanto}} = na qualidade de; {{negrito|Embora}} = Ainda que (concessivo). Distratores: \"no momento de uma\" dá valor TEMPORAL a \"enquanto\" (o conteúdo não é obra \"no momento de\"; é obra por natureza); \"conforme\" é conformativo, não equivale a \"enquanto\" aqui; \"entendido como\" ≈ \"na qualidade de\" (este elemento passa, mas a sequência cai no segundo); \"à medida que\" é temporal/proporcional; \"Enquanto\" (segundo elemento) é temporal, não concessivo como \"Embora\"; \"Entretanto\" é adversativo, não concessivo; \"Posto que\" é concessivo (este elemento passa, mas a sequência cai no primeiro)."
      },
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "A relação de consequência e causa, nessa ordem, pede primeiro a consequência, depois a causa",
        "texto": "Leia cada passagem e pergunte: o que aconteceu primeiro na frase — o fato ou o motivo? Se o motivo (\"em razão de\", \"porque\") vier depois do fato, é consequência e causa, nessa ordem. Se o motivo vier antes, a ordem é inversa — e a alternativa cai.\n\"Há 170 anos acreditava-se que não havia vida na profundeza oceânica {{negrito|em razão da ausência de luz solar}}.\"",
        "chaves": "{{negrito|não havia vida}} (consequência) + {{negrito|em razão da ausência de luz solar}} (causa), nessa ordem. Distratores: \"Seu cume fica quase mil metros abaixo da superfície do mar, {{negrito|de modo que}} toda a montanha fique em escuridão absoluta\" — há causa e consequência, mas na ordem INVERSA (causa: cume abaixo da superfície; consequência: escuridão); \"Com tanto para explorar, {{negrito|não nos espanta}} que tantas novas espécies marinhas sejam encontradas\" — também na ordem inversa (causa: tanto para explorar; consequência: não espanta); \"Com 3.109 metros de altura, ela é quase oito vezes mais alta que o Pão de Açúcar\" e \"mais pessoas estiveram por mais tempo na superfície lunar…\" — comparações, sem relação de causa-consequência."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Teste os dois substitutos juntos, na ordem, com o mesmo valor; na relação de consequência e causa, a consequência vem primeiro."
      }
    ],
    "insight": "Se cobrou \"podem ser substituídos, respectivamente\" → teste os dois substitutos juntos, na ordem — se um falhar, a alternativa inteira cai. Se cobrou \"a relação de consequência e causa, nessa ordem\" → localize o fato e o motivo na passagem e confira a ORDEM: consequência primeiro, causa depois. Como descobrir: o marcador de causa (\"em razão de\", \"porque\", \"pois\") vem DEPOIS do fato na alternativa certa. {{negrito|A pegadinha da Q13:}} a (d) acerta o primeiro elemento (\"entendido como\" ≈ \"na qualidade de\") e erra o segundo (\"Entretanto\" é adversativo, não concessivo). {{negrito|A pegadinha da Q14:}} a (d) e a (e) TÊM causa e consequência — mas na ordem inversa (causa e consequência, não consequência e causa).",
    "questoes": [
      {
        "id": "Q13",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP, Analista de Suporte à Regulação, Q06 — Qconcursos Q3787234; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q13",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto sobre o treinamento da IAG (transcrito na questão 08). Considere o 3º parágrafo do texto:\nO conteúdo, {{negrito|enquanto}} obra passível de proteção, é utilizado somente como insumo técnico para ensinar o modelo sobre as relações estatísticas entre os seus elementos. {{negrito|Embora}} esses vetores não reproduzam diretamente a obra original e os modelos não armazenem os dados como um banco de referência consultável, eles podem carregar sua estrutura em forma matemática, o que poderia levar à conclusão de que, a partir disso, seria possível reconstruir o conteúdo protegido.\nOs vocábulos destacados podem ser substituídos, respectivamente, mantendo-se o sentido e a norma-padrão do trecho, por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "na qualidade de … Ainda que",
                "correta": true,
                "glosa": "na qualidade de (enquanto); Ainda que (Embora, concessivo)."
              },
              {
                "letra": "b",
                "texto": "no momento de uma … Mesmo que",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "conforme … Enquanto",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "entendido como … Entretanto",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "à medida que … Posto que",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede os substitutos dos dois vocábulos destacados, na ordem, mantendo-se o sentido e a norma-padrão — a resposta tem de acertar os dois.",
            "porquePorAlternativa": {
              "a": "Certa — \"enquanto\" aqui tem valor de \"na qualidade de\" (o conteúdo, enquanto obra passível de proteção = na qualidade de obra passível de proteção) e \"Embora\" é conjunção concessiva, equivalente a \"Ainda que\"",
              "b": "Errada — \"no momento de uma\" dá valor TEMPORAL a \"enquanto\" (o conteúdo não é obra \"no momento de\"; é obra por natureza); \"Mesmo que\" é concessiva (este elemento passa), mas a sequência cai no primeiro",
              "c": "Errada — \"conforme\" é conformativo, não equivale a \"enquanto\" aqui; \"Enquanto\" é temporal, não concessivo como \"Embora\"",
              "d": "Errada — \"entendido como\" ≈ \"na qualidade de\" (este elemento passa), mas \"Entretanto\" é adversativo, não concessivo como \"Embora\" — a sequência cai no segundo",
              "e": "Errada — \"à medida que\" é temporal/proporcional, não equivale a \"enquanto\" aqui; \"Posto que\" é concessivo (este elemento passa), mas a sequência cai no primeiro."
            }
          },
          {
            "id": "Q13-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Considere o 3º parágrafo do texto, adaptado:\nO conteúdo, {{negrito|durante o treinamento}} como obra passível de proteção, é utilizado somente como insumo técnico para ensinar o modelo sobre as relações estatísticas entre os seus elementos. {{negrito|Ainda que}} esses vetores não reproduzam diretamente a obra original e os modelos não armazenem os dados como um banco de referência consultável, eles podem carregar sua estrutura em forma matemática, o que poderia levar à conclusão de que, a partir disso, seria possível reconstruir o conteúdo protegido.\nOs vocábulos destacados podem ser substituídos, respectivamente, mantendo-se o sentido e a norma-padrão do trecho, por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "na qualidade de … Ainda que",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "no momento de uma … Mesmo que",
                "correta": true,
                "glosa": "no momento de uma (durante o treinamento, temporal); Mesmo que (Ainda que, concessivo)."
              },
              {
                "letra": "c",
                "texto": "conforme … Enquanto",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "entendido como … Entretanto",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "à medida que … Posto que",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede os substitutos dos dois vocábulos destacados, na ordem — e nesta variante os vocábulos são outros.",
            "porquePorAlternativa": {
              "a": "Errada — \"durante o treinamento\" não é \"na qualidade de\" (é temporal, não qualitativo); \"Ainda que\" = \"Ainda que\" (este elemento passa — a palavra é a mesma), mas a sequência cai no primeiro",
              "b": "Certa — \"durante o treinamento\" = \"no momento de uma\" (temporal) e \"Ainda que\" = \"Mesmo que\" (concessivo)",
              "c": "Errada — \"durante o treinamento\" não é \"conforme\"; \"Ainda que\" não é \"Enquanto\" (temporal, não concessivo)",
              "d": "Errada — \"durante o treinamento\" não é \"entendido como\"; \"Ainda que\" não é \"Entretanto\" (adversativo, não concessivo)",
              "e": "Errada — \"durante o treinamento\" não é \"à medida que\"; \"Ainda que\" ≈ \"Posto que\" (este elemento passa — os dois são concessivos), mas a sequência cai no primeiro."
            }
          },
          {
            "id": "Q13-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Considere o 3º parágrafo do texto, adaptado:\nO conteúdo, {{negrito|visto como}} obra passível de proteção, é utilizado somente como insumo técnico para ensinar o modelo sobre as relações estatísticas entre os seus elementos. {{negrito|No entanto}}, esses vetores não reproduzem diretamente a obra original e os modelos não armazenam os dados como um banco de referência consultável, mas eles podem carregar sua estrutura em forma matemática, o que poderia levar à conclusão de que, a partir disso, seria possível reconstruir o conteúdo protegido.\nOs vocábulos destacados podem ser substituídos, respectivamente, mantendo-se o sentido e a norma-padrão do trecho, por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "na qualidade de … Ainda que",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "no momento de uma … Mesmo que",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "conforme … Enquanto",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "entendido como … Entretanto",
                "correta": true,
                "glosa": "entendido como (visto como); Entretanto (No entanto, adversativo)."
              },
              {
                "letra": "e",
                "texto": "à medida que … Posto que",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede os substitutos dos dois vocábulos destacados, na ordem — e nesta variante os vocábulos são outros.",
            "porquePorAlternativa": {
              "a": "Errada — \"visto como\" ≈ \"na qualidade de\" (este elemento passa), mas \"No entanto\" não é \"Ainda que\" (adversativo, não concessivo) — a sequência cai no segundo",
              "b": "Errada — \"visto como\" não é \"no momento de uma\"; \"No entanto\" não é \"Mesmo que\" (adversativo, não concessivo)",
              "c": "Errada — \"visto como\" não é \"conforme\"; \"No entanto\" não é \"Enquanto\" (temporal, não adversativo)",
              "d": "Certa — \"visto como\" = \"entendido como\" e \"No entanto\" = \"Entretanto\" (adversativo)",
              "e": "Errada — \"visto como\" não é \"à medida que\"; \"No entanto\" não é \"Posto que\" (adversativo, não concessivo)."
            }
          }
        ]
      },
      {
        "id": "Q14",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, Q02 — Qconcursos Q3253530; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q14",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o texto \"Descobrindo nosso planeta: os mistérios do oceano\" (transcrito na questão 11). A relação de consequência e causa, nessa ordem, está presente entre as informações da seguinte passagem do texto:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Com 3.109 metros de altura, ela é quase oito vezes mais alta que o icônico Pão de Açúcar, no Rio de Janeiro… (1º parágrafo)",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Há 170 anos acreditava-se que não havia vida na profundeza oceânica em razão da ausência de luz solar. (3º parágrafo)",
                "correta": true,
                "glosa": "não havia vida (consequência) em razão da ausência de luz solar (causa)."
              },
              {
                "letra": "c",
                "texto": "… mais pessoas estiveram por mais tempo na superfície lunar iluminada pelo sol do que no ponto mais profundo do oceano… (2º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Seu cume fica quase mil metros abaixo da superfície do mar, de modo que toda a montanha fique em escuridão absoluta… (1º parágrafo)",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Com tanto para explorar, não nos espanta que tantas novas espécies marinhas sejam encontradas com frequência. (3º parágrafo)",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a passagem em que há relação de consequência e causa, NESSA ORDEM — primeiro a consequência, depois a causa.",
            "porquePorAlternativa": {
              "a": "Errada — comparação de altura (a montanha é quase oito vezes mais alta que o Pão de Açúcar), sem relação de causa-consequência",
              "b": "Certa — \"não havia vida\" (consequência) + \"em razão da ausência de luz solar\" (causa), nessa ordem",
              "c": "Errada — comparação entre a superfície lunar e o ponto mais profundo do oceano, sem relação de causa-consequência",
              "d": "Errada — há causa e consequência, mas na ordem INVERSA: a causa (o cume fica quase mil metros abaixo da superfície do mar) vem antes da consequência (toda a montanha fique em escuridão absoluta) — o comando pede consequência e causa, nessa ordem",
              "e": "Errada — há causa e consequência, mas na ordem inversa: a causa (tanto para explorar) vem antes da consequência (não nos espanta que tantas novas espécies sejam encontradas) — o comando pede consequência e causa, nessa ordem."
            }
          },
          {
            "id": "Q14-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Leia o texto \"Descobrindo nosso planeta: os mistérios do oceano\" (transcrito na questão 11). A relação de causa e consequência, nessa ordem, está presente entre as informações da seguinte passagem do texto, sendo a consequência introduzida por \"de modo que\":",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Com 3.109 metros de altura, ela é quase oito vezes mais alta que o icônico Pão de Açúcar, no Rio de Janeiro… (1º parágrafo)",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Há 170 anos acreditava-se que não havia vida na profundeza oceânica em razão da ausência de luz solar. (3º parágrafo)",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "… mais pessoas estiveram por mais tempo na superfície lunar iluminada pelo sol do que no ponto mais profundo do oceano… (2º parágrafo)",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Seu cume fica quase mil metros abaixo da superfície do mar, de modo que toda a montanha fique em escuridão absoluta… (1º parágrafo)",
                "correta": true,
                "glosa": "cume abaixo da superfície (causa), de modo que toda a montanha fique em escuridão absoluta (consequência)."
              },
              {
                "letra": "e",
                "texto": "Com tanto para explorar, não nos espanta que tantas novas espécies marinhas sejam encontradas com frequência. (3º parágrafo)",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a passagem em que há relação de CAUSA e CONSEQUÊNCIA, nessa ordem, com a consequência introduzida por \"de modo que\" — a resposta tem de cumprir as três condições.",
            "porquePorAlternativa": {
              "a": "Errada — comparação de altura, sem relação de causa-consequência",
              "b": "Errada — há consequência e causa, mas na ordem INVERSA (consequência: não havia vida; causa: ausência de luz solar) e a consequência não é introduzida por \"de modo que\"",
              "c": "Errada — comparação, sem relação de causa-consequência",
              "d": "Certa — causa (o cume fica quase mil metros abaixo da superfície do mar) e consequência (toda a montanha fique em escuridão absoluta), nessa ordem, com a consequência introduzida por \"de modo que\"",
              "e": "Errada — há causa e consequência nessa ordem (tanto para explorar → não nos espanta), mas a consequência NÃO é introduzida por \"de modo que\" — é introduzida por \"não nos espanta\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "titulo": "Interpretação de Textos: ideia central do texto — Objetivo do texto e o que o autor ressalta",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra",
        "artigo": "",
        "titulo": "A ideia central é a tese que o texto inteiro sustenta; o distrator pega um detalhe, inverte um fato ou inventa uma informação",
        "texto": "Leia o texto inteiro antes de julgar: a alternativa certa resume o objetivo ou a tese (o que o autor mostra ou defende do início ao fim); a errada pega um detalhe e o apresenta como tese, inverte um dado (séculos por anos, 2,2 milhões estimadas por abrigadas) ou inventa uma informação que não está no texto.\n\"Descobrindo nosso planeta: os mistérios do oceano\" — objetivo: evidenciar descobertas nas profundezas do oceano (a montanha, as novas espécies), viáveis graças a recursos tecnológicos (mapeamento do fundo do mar).\n\"Cuidado com o livro\" — o autor ressalta: um novo padrão de comportamento social, em que leitores raramente são vistos desfrutando da leitura, tanto em livrarias e bibliotecas quanto em outros locais públicos.",
        "chaves": "ler em público passou à história; livrarias e bibliotecas estão abandonadas; não há leitor contumaz combatendo o abandono — o abandono é generalizado; o medo é DOS livros (nutrimos medo pelos livros), não de perder espaços; não há críticas ofensivas ao hábito de ler em público."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "A ideia central é a tese do texto inteiro; os detalhes sustentam a tese, mas não são a tese."
      }
    ],
    "insight": "Se cobrou \"o texto tem como objetivo\" ou \"o autor ressalta\" → leia o texto inteiro e pergunte: o que o autor mostra ou defende do início ao fim? Como descobrir: a tese aparece no 1º parágrafo (o problema ou a descoberta) e se confirma no resto; os detalhes (a montanha, o Pão de Açúcar, as livrarias) sustentam a tese, mas não SÃO a tese. {{negrito|A pegadinha da Q15:}} a (c) troca DOIS dados ao mesmo tempo (séculos por anos; 2,2 milhões estimadas por abrigadas). {{negrito|A pegadinha da Q16:}} a (c) inverte a causalidade (os leitores não deixaram de ler em público PARA que os livros deixem de ser comercializados).",
    "questoes": [
      {
        "id": "Q15",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, Q01 — Qconcursos Q3253529; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q15",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Leia o texto \"Descobrindo nosso planeta: os mistérios do oceano\" (transcrito na questão 11). O texto tem como objetivo",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ratificar o consenso de 170 anos atrás de que não se desenvolve vida na profundeza oceânica em razão da ausência de luz solar, apesar de todos os recursos tecnológicos disponíveis hoje.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "relativizar o impacto das recentes descobertas marinhas, porque elas são tratadas com base em comparações cujas medidas são as dimensões dos achados e não sua relevância social.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enfatizar a descoberta de uma montanha sob as águas do oceano, intacta durante anos, abrigando cerca de 2,2 milhões espécies marinhas, conforme estimativa do Censo Oceânico.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "evidenciar descobertas nas profundezas do oceano, viáveis graças à utilização de recursos tecnológicos que têm permitido encontrar um expressivo número de novas espécies marinhas.",
                "correta": true,
                "glosa": "evidenciar descobertas nas profundezas, viáveis graças a recursos tecnológicos."
              },
              {
                "letra": "e",
                "texto": "estabelecer um contrapondo entre a vida marinha e a vida terrestre, sugerindo como plausível a ideia de que o esgotamento desta se contrapõe à riqueza de espécies daquela.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o objetivo do texto — a resposta tem de resumir o que o texto inteiro mostra.",
            "porquePorAlternativa": {
              "a": "Errada — inverte: o consenso de 170 anos atrás dizia que NÃO havia vida na profundeza oceânica; o texto mostra que há vida, não ratifica o consenso",
              "b": "Errada — inventa: o texto não relativiza o impacto das descobertas nem fala em relevância social",
              "c": "Errada — troca dois dados: a montanha está intacta durante SÉCULOS (não anos) e as 2,2 milhões são as espécies ESTIMADAS no total (não as abrigadas pela montanha)",
              "d": "Certa — o texto evidencia descobertas nas profundezas do oceano (a montanha, as novas espécies), viáveis graças a recursos tecnológicos (mapeamento do fundo do mar a partir de um navio de pesquisa)",
              "e": "Errada — inventa: o texto não contrapõe vida marinha e vida terrestre nem fala em esgotamento da vida terrestre."
            }
          },
          {
            "id": "Q15-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Um artigo sobre o oceano afirma que, {{negrito|mesmo com todos os recursos tecnológicos disponíveis hoje, o consenso de 170 anos atrás se mantém: não se desenvolve vida na profundeza oceânica em razão da ausência de luz solar}} — e essa é a tese que o texto inteiro sustenta. O texto tem como objetivo",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ratificar o consenso de 170 anos atrás de que não se desenvolve vida na profundeza oceânica em razão da ausência de luz solar, apesar de todos os recursos tecnológicos disponíveis hoje.",
                "correta": true,
                "glosa": "ratificar o consenso de 170 anos atrás."
              },
              {
                "letra": "b",
                "texto": "relativizar o impacto das recentes descobertas marinhas, porque elas são tratadas com base em comparações cujas medidas são as dimensões dos achados e não sua relevância social.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enfatizar a descoberta de uma montanha sob as águas do oceano, intacta durante anos, abrigando cerca de 2,2 milhões espécies marinhas, conforme estimativa do Censo Oceânico.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "evidenciar descobertas nas profundezas do oceano, viáveis graças à utilização de recursos tecnológicos que têm permitido encontrar um expressivo número de novas espécies marinhas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "estabelecer um contrapondo entre a vida marinha e a vida terrestre, sugerindo como plausível a ideia de que o esgotamento desta se contrapõe à riqueza de espécies daquela.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o objetivo do texto — e nesta variante a tese é ratificar o consenso de 170 anos atrás.",
            "porquePorAlternativa": {
              "a": "Certa — nesta variante o texto ratifica o consenso de 170 anos atrás: não se desenvolve vida na profundeza oceânica em razão da ausência de luz solar, apesar de todos os recursos tecnológicos disponíveis hoje",
              "b": "Errada — nesta variante o texto não relativiza o impacto das descobertas",
              "c": "Errada — nesta variante o texto não enfatiza a descoberta de uma montanha",
              "d": "Errada — nesta variante o texto não evidencia descobertas viáveis graças a recursos tecnológicos",
              "e": "Errada — nesta variante o texto não contrapõe vida marinha e vida terrestre."
            }
          },
          {
            "id": "Q15-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Um artigo sobre o oceano afirma que {{negrito|uma montanha sob as águas do oceano, intacta durante anos, abriga cerca de 2,2 milhões de espécies marinhas, conforme estimativa do Censo Oceânico}} — e essa é a tese que o texto inteiro sustenta. O texto tem como objetivo",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ratificar o consenso de 170 anos atrás de que não se desenvolve vida na profundeza oceânica em razão da ausência de luz solar, apesar de todos os recursos tecnológicos disponíveis hoje.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "relativizar o impacto das recentes descobertas marinhas, porque elas são tratadas com base em comparações cujas medidas são as dimensões dos achados e não sua relevância social.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enfatizar a descoberta de uma montanha sob as águas do oceano, intacta durante anos, abrigando cerca de 2,2 milhões espécies marinhas, conforme estimativa do Censo Oceânico.",
                "correta": true,
                "glosa": "enfatizar a descoberta da montanha, intacta durante anos, abrigando 2,2 milhões de espécies."
              },
              {
                "letra": "d",
                "texto": "evidenciar descobertas nas profundezas do oceano, viáveis graças à utilização de recursos tecnológicos que têm permitido encontrar um expressivo número de novas espécies marinhas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "estabelecer um contrapondo entre a vida marinha e a vida terrestre, sugerindo como plausível a ideia de que o esgotamento desta se contrapõe à riqueza de espécies daquela.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o objetivo do texto — e nesta variante a tese é enfatizar a descoberta da montanha.",
            "porquePorAlternativa": {
              "a": "Errada — nesta variante o texto não ratifica o consenso de 170 anos atrás",
              "b": "Errada — nesta variante o texto não relativiza o impacto das descobertas",
              "c": "Certa — nesta variante o texto enfatiza a descoberta de uma montanha sob as águas do oceano, intacta durante anos, abrigando cerca de 2,2 milhões de espécies marinhas, conforme estimativa do Censo Oceânico",
              "d": "Errada — nesta variante o texto não evidencia descobertas viáveis graças a recursos tecnológicos",
              "e": "Errada — nesta variante o texto não contrapõe vida marinha e vida terrestre."
            }
          }
        ]
      },
      {
        "id": "Q16",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, Q17 — Qconcursos Q3253545; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q16",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leia o texto para responder às questões de números 17 a 20.\nCuidado com o livro\nSabem do que tenho mais saudades? Do livro aberto. Sim, isso mesmo, tenho saudade de ver um livro escancarado na mão de um leitor. Já não me lembro da última vez que vi um livro a ser devorado em público. Ler em público, ou até carregar um livro debaixo do braço, passou à história, é hoje praticamente figura de museu, alimento da nostalgia de poetas, romancistas e cronistas, para se empanturrarem até arrotarem os seus desvarios e estórias, que por vaidade ou capricho masoquista se dão ao trabalho de publicar em livros, que ficarão para sempre calados.\nNutrimos pelos livros o mesmo que sentimos por certos cães: medo. As casas comerciais, cada vez mais escassas, que carregam na fachada a palavra \"Livraria\", são encaradas com o mesmo respeitinho que nutrimos por aquelas habitações onde nos portões se lê \"Cuidado com o cão\". As nossas bibliotecas estão para nós como os canis municipais: nunca pomos lá os pés. Ninguém quer ver, ninguém está para se comover com aquela quantidade de livros abandonados, engaiolados nas prateleiras numa agonia sem fim.\nQuando kandengues*, nossos pais, para incutir sentido de responsabilidade, nos davam de presente livros, e com eles as mesmas recomendações que forneciam quando nos ofereciam o nosso primeiro cachorrinho: \"Cuida bem dele, leva-o a passear, é o teu melhor amigo\". Nós, na emoção inicial, brincávamos com eles envoltos naquela alegria infantil.\n\\*crianças\n(Kalaf Epalanga. Minha pátria é a língua pretuguesa [Crônicas], 2023. Adaptado)\nNa crônica, o autor ressalta",
            "alternativas": [
              {
                "letra": "a",
                "texto": "um novo padrão de comportamento social, em que leitores raramente são vistos desfrutando da leitura, tanto em livrarias e bibliotecas quanto em outros locais públicos.",
                "correta": true,
                "glosa": "leitores raramente vistos desfrutando da leitura."
              },
              {
                "letra": "b",
                "texto": "um perfil contemporâneo de sujeito leitor contumaz e emergente, que vem combatendo o abandono, cada vez mais precoce e generalizado, aos livros.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a transformação paulatina no perfil do sujeito leitor, que deixou de ler livros em público, para que deixem de ser comercializados para figurarem como peças de museu.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a mudança de paradigma na produção de livros, de modo a acompanhar a vaidade e o capricho de poetas, romancistas e cronistas de não produzirem em larga escala.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o medo que domina o sujeito leitor de perder espaços específicos de leitura, como livrarias e bibliotecas, já que lhes rende críticas ofensivas o hábito de ler em qualquer lugar público.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que o autor ressalta na crônica — a resposta tem de resumir o que a crônica inteira mostra.",
            "porquePorAlternativa": {
              "a": "Certa — a crônica ressalta que ler em público passou à história, que livrarias e bibliotecas estão abandonadas e que leitores raramente são vistos com um livro aberto",
              "b": "Errada — inverte: não há leitor contumaz combatendo o abandono — o abandono é generalizado e precoce, e ninguém quer ver os livros abandonados",
              "c": "Errada — inverte a causalidade: os leitores não deixaram de ler em público PARA que os livros deixem de ser comercializados; os livros viraram \"figura de museu\" porque ninguém mais lê em público",
              "d": "Errada — inventa: não há mudança de paradigma na produção de livros; a vaidade e o capricho dos poetas, romancistas e cronistas explicam por que publicam, não uma mudança na produção",
              "e": "Errada — inventa: o medo é DOS livros (nutrimos pelos livros o mesmo que sentimos por certos cães: medo), não de perder espaços de leitura, e nada diz que ler em público rende críticas ofensivas."
            }
          },
          {
            "id": "Q16-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Uma crônica afirma que {{negrito|hoje surge um novo leitor: contumaz e emergente, que combate o abandono cada vez mais precoce e generalizado aos livros — lendo em público, frequentando livrarias e bibliotecas}}. Na crônica, o autor ressalta",
            "alternativas": [
              {
                "letra": "a",
                "texto": "um novo padrão de comportamento social, em que leitores raramente são vistos desfrutando da leitura, tanto em livrarias e bibliotecas quanto em outros locais públicos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "um perfil contemporâneo de sujeito leitor contumaz e emergente, que vem combatendo o abandono, cada vez mais precoce e generalizado, aos livros.",
                "correta": true,
                "glosa": "leitor contumaz e emergente combatendo o abandono aos livros."
              },
              {
                "letra": "c",
                "texto": "a transformação paulatina no perfil do sujeito leitor, que deixou de ler livros em público, para que deixem de ser comercializados para figurarem como peças de museu.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a mudança de paradigma na produção de livros, de modo a acompanhar a vaidade e o capricho de poetas, romancistas e cronistas de não produzirem em larga escala.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o medo que domina o sujeito leitor de perder espaços específicos de leitura, como livrarias e bibliotecas, já que lhes rende críticas ofensivas o hábito de ler em qualquer lugar público.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que o autor ressalta na crônica — e nesta variante a tese é o leitor contumaz combatendo o abandono.",
            "porquePorAlternativa": {
              "a": "Errada — nesta variante os leitores NÃO são raramente vistos desfrutando da leitura: o novo leitor lê em público e frequenta livrarias e bibliotecas",
              "b": "Certa — nesta variante a crônica ressalta um perfil contemporâneo de sujeito leitor contumaz e emergente, que vem combatendo o abandono, cada vez mais precoce e generalizado, aos livros",
              "c": "Errada — nesta variante o leitor não deixou de ler em público",
              "d": "Errada — nesta variante não há mudança de paradigma na produção de livros",
              "e": "Errada — nesta variante o leitor não vive dominado pelo medo de perder espaços de leitura."
            }
          },
          {
            "id": "Q16-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Uma crônica afirma que {{negrito|o leitor de hoje vive dominado pelo medo de perder livrarias e bibliotecas, pois ler em qualquer lugar público lhe rende críticas ofensivas}}. Na crônica, o autor ressalta",
            "alternativas": [
              {
                "letra": "a",
                "texto": "um novo padrão de comportamento social, em que leitores raramente são vistos desfrutando da leitura, tanto em livrarias e bibliotecas quanto em outros locais públicos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "um perfil contemporâneo de sujeito leitor contumaz e emergente, que vem combatendo o abandono, cada vez mais precoce e generalizado, aos livros.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a transformação paulatina no perfil do sujeito leitor, que deixou de ler livros em público, para que deixem de ser comercializados para figurarem como peças de museu.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a mudança de paradigma na produção de livros, de modo a acompanhar a vaidade e o capricho de poetas, romancistas e cronistas de não produzirem em larga escala.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o medo que domina o sujeito leitor de perder espaços específicos de leitura, como livrarias e bibliotecas, já que lhes rende críticas ofensivas o hábito de ler em qualquer lugar público.",
                "correta": true,
                "glosa": "o medo de perder livrarias e bibliotecas; críticas ofensivas ao hábito de ler em público."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que o autor ressalta na crônica — e nesta variante a tese é o medo de perder os espaços de leitura.",
            "porquePorAlternativa": {
              "a": "Errada — nesta variante os leitores não são \"raramente vistos desfrutando da leitura\": o foco é o medo de perder os espaços",
              "b": "Errada — nesta variante não há leitor contumaz combatendo o abandono",
              "c": "Errada — nesta variante o leitor não deixou de ler em público para que os livros deixem de ser comercializados",
              "d": "Errada — nesta variante não há mudança de paradigma na produção de livros",
              "e": "Certa — nesta variante a crônica ressalta o medo que domina o sujeito leitor de perder espaços específicos de leitura, como livrarias e bibliotecas, já que lhes rende críticas ofensivas o hábito de ler em qualquer lugar público."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "titulo": "Crase direta — Escrevente 2023 + Escrevente 2021",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regra da crase — a fusão",
        "artigo": "",
        "titulo": "",
        "texto": "A crase (à) é a fusão da preposição {{negrito|a}} com o artigo definido feminino {{negrito|a(s)}} — ou com o {{negrito|a}} inicial de {{negrito|aquele(s), aquela(s), aquilo}} e de {{negrito|a qual / as quais}}. Só há crase quando as duas coisas existem ao mesmo tempo: a regência exige a preposição {{negrito|a}} E a palavra seguinte admite o artigo feminino.",
        "chaves": "sem preposição {{negrito|a}} exigida pela regência, não há crase; sem artigo feminino, não há crase."
      },
      {
        "lei": "Crase proibida",
        "artigo": "",
        "titulo": "",
        "texto": "Não há crase: antes de palavra {{negrito|masculina}}; antes de {{negrito|artigo indefinido}} ({{negrito|um, uma}}); antes de {{negrito|pronome pessoal}} ({{negrito|ela}}) e de {{negrito|pronome indefinido}} ({{negrito|quem, todos, qualquer, muitas}}); antes de {{negrito|verbo}} no infinitivo; antes de {{negrito|numeral}} ({{negrito|7,9%}}); entre {{negrito|palavras repetidas}} ({{negrito|ano a ano}}, {{negrito|dia a dia}}).",
        "chaves": "{{negrito|à uma}} é proibido (artigo indefinido); {{negrito|à ela}} é proibido (pronome pessoal); {{negrito|à todos}} é proibido (masculino); {{negrito|à 7,9%}} é proibido (numeral); {{negrito|de ano à ano}} é proibido (palavras repetidas)."
      },
      {
        "lei": "Crase obrigatória em locuções femininas",
        "artigo": "",
        "titulo": "",
        "texto": "A locução adverbial feminina leva crase: {{negrito|à procura}}, {{negrito|à vista}}.",
        "chaves": "{{negrito|à procura}} é obrigatório (locução feminina); {{negrito|à Nação}} é obrigatório ({{negrito|a}} + {{negrito|a Nação}})."
      },
      {
        "lei": "Substituição — a crase mantém-se?",
        "artigo": "",
        "titulo": "",
        "texto": "Ao trocar a palavra destacada, a crase só se mantém se a palavra nova for {{negrito|feminina}} e vier {{negrito|com artigo definido}}; sem artigo, ou com palavra masculina ou pronome indefinido, a crase cai.",
        "chaves": "{{negrito|prejudicial à pessoa que o esconde}} mantém a crase ({{negrito|a pessoa}} — feminina com artigo); {{negrito|prejudicial a pessoas}} perde a crase (plural sem artigo); {{negrito|prejudicial a quem/todos/qualquer pessoa}} perde a crase (pronome indefinido)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Risque as crases proibidas primeiro e sobra uma: antes de masculino, de artigo indefinido ou de pronome, não há crase."
      }
    ],
    "insight": "Se o comando pede crase direta, não procure o {{negrito|à}} — classifique cada um: a banca trocou o termo seguinte (artigo indefinido, pronome, masculino, numeral) para criar a crase proibida. {{negrito|Risque as proibidas primeiro; sobra 1.}} Na substituição, troque a palavra e pergunte se a crase sobrevive: sem artigo definido, ou com palavra masculina ou pronome indefinido, ela cai.",
    "questoes": [
      {
        "id": "Q17",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2023, TJ-SP Escrevente, 28/05/2023, Q10 — Qconcursos Q2176704; gabarito original por texto: \"Jovens saem de casa à procura de emprego...\" — letra B na listagem do Qconcursos; as versões embaralham as letras",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q17",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: \"Trabalho a preservar\", Editorial, Folha de S. Paulo, 28.02.2023 — questões 07 a 11 da prova.]\nAssinale a alternativa em que o sinal indicativo da crase está empregado em conformidade com a norma-padrão.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Devido à economia em crescimento no ano de 2022, chegou-se à uma melhora mais longa e aguda.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Jovens saem de casa à procura de emprego, muitos não o encontram, o que é um ônus à Nação.",
                "correta": true,
                "glosa": "crase obrigatória em \"à procura\" (locução feminina) e em \"à Nação\" (a + a Nação); única alternativa sem crase proibida."
              },
              {
                "letra": "c",
                "texto": "Quando se referem à pandemia, é preciso lembrar que coube à ela a deterioração dos empregos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O desemprego, embora atinja à todos os segmentos sociais, agride mais às classes mais pobres.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "De ano à ano, calcula-se a taxa de desocupação e, em 2022, ela foi à 7,9% no quarto trimestre.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — crase proibida: {{negrito|à uma}} — não há crase antes de artigo indefinido (\"uma\"); \"Devido à economia\" está certo, mas a alternativa inteira tem de estar certa",
              "b": "Certa — crase obrigatória: {{negrito|à procura}} é locução feminina (a + a procura) e {{negrito|à Nação}} é a + a Nação; é a única alternativa sem crase proibida",
              "c": "Errada — crase proibida: {{negrito|à ela}} — não há crase antes de pronome pessoal (\"ela\"); \"à pandemia\" está certa, mas a alternativa inteira tem de estar certa",
              "d": "Errada — crase proibida: {{negrito|à todos}} — \"todos\" é masculino, não há artigo feminino para fundir com a preposição",
              "e": "Errada — crase proibida duas vezes: {{negrito|de ano à ano}} (palavras repetidas, sem artigo) e {{negrito|à 7,9%}} (antes de numeral)."
            }
          },
          {
            "id": "Q17-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a crase está empregada em {{negrito|desacordo}} com a norma-padrão por ocorrer antes de {{negrito|artigo indefinido}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Devido à economia em crescimento no ano de 2022, chegou-se à uma melhora mais longa e aguda.",
                "correta": true,
                "glosa": "crase proibida antes de artigo indefinido (\"à uma\")."
              },
              {
                "letra": "b",
                "texto": "Jovens saem de casa à procura de emprego, muitos não o encontram, o que é um ônus à Nação.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Quando se referem à pandemia, é preciso lembrar que coube à ela a deterioração dos empregos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O desemprego, embora atinja à todos os segmentos sociais, agride mais às classes mais pobres.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "De ano à ano, calcula-se a taxa de desocupação e, em 2022, ela foi à 7,9% no quarto trimestre.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com crase proibida {{negrito|antes de artigo indefinido}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|à uma}}: crase proibida antes de artigo indefinido (\"uma\")",
              "b": "Errada — não há crase antes de artigo indefinido: \"à procura\" (locução feminina) e \"à Nação\" (a + a Nação) estão certas",
              "c": "Errada — a crase proibida aqui é antes de pronome pessoal (\"à ela\"), não antes de artigo indefinido",
              "d": "Errada — a crase proibida aqui é antes de palavra masculina (\"à todos\"), não antes de artigo indefinido",
              "e": "Errada — as crases proibidas aqui são entre palavras repetidas (\"de ano à ano\") e antes de numeral (\"à 7,9%\"), não antes de artigo indefinido."
            }
          },
          {
            "id": "Q17-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a crase está empregada em {{negrito|desacordo}} com a norma-padrão por ocorrer antes de {{negrito|pronome pessoal}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Devido à economia em crescimento no ano de 2022, chegou-se à uma melhora mais longa e aguda.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Jovens saem de casa à procura de emprego, muitos não o encontram, o que é um ônus à Nação.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Quando se referem à pandemia, é preciso lembrar que coube à ela a deterioração dos empregos.",
                "correta": true,
                "glosa": "crase proibida antes de pronome pessoal (\"à ela\")."
              },
              {
                "letra": "d",
                "texto": "O desemprego, embora atinja à todos os segmentos sociais, agride mais às classes mais pobres.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "De ano à ano, calcula-se a taxa de desocupação e, em 2022, ela foi à 7,9% no quarto trimestre.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa com crase proibida {{negrito|antes de pronome pessoal}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Errada — a crase proibida aqui é antes de artigo indefinido (\"à uma\"), não antes de pronome pessoal",
              "b": "Errada — não há crase proibida: \"à procura\" e \"à Nação\" estão certas",
              "c": "Certa — {{negrito|à ela}}: crase proibida antes de pronome pessoal (\"ela\")",
              "d": "Errada — a crase proibida aqui é antes de palavra masculina (\"à todos\"), não antes de pronome pessoal",
              "e": "Errada — as crases proibidas aqui são entre palavras repetidas (\"de ano à ano\") e antes de numeral (\"à 7,9%\"), não antes de pronome pessoal."
            }
          }
        ]
      },
      {
        "id": "Q18",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2021, TJ-SP Escrevente, 30/10/2021, Q04 — prova PDF oficial TJSP2101; gabarito original por texto: \"pessoa que o esconde\" — letra B na versão do PDF; letra A na Versão 2 do gabarito oficial; as versões embaralham as letras",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q18",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: \"Amor é para gastar\", Xico Sá — questões 01 a 05 da prova.]\nNo trecho \"Guardar \"eu te amo\" é prejudicial {{negrito|à saúde}}\", a crase mantém-se se a expressão destacada for substituída por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todos que o escondem.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "pessoa que o esconde.",
                "correta": true,
                "glosa": "crase mantém-se: \"prejudicial à pessoa que o esconde\" (pessoa é feminina e vem com artigo definido)."
              },
              {
                "letra": "c",
                "texto": "quem o esconde.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "pessoas que o escondem.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "qualquer pessoa que o esconda.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — crase cai: não há crase diante de pronome indefinido (\"todos\")",
              "b": "Certa — crase mantém-se: {{negrito|prejudicial à pessoa que o esconde}} — \"pessoa\" é feminina e vem com artigo definido (\"a pessoa que…\"), então \"a\" (preposição) + \"a\" (artigo) = crase",
              "c": "Errada — crase cai: não há crase antes de pronome indefinido (\"quem\")",
              "d": "Errada — crase cai: \"a\" no singular seguida de palavra no plural, sem artigo definido — \"prejudicial a pessoas\", sem crase",
              "e": "Errada — crase cai: \"qualquer\" impede o artigo definido — não há \"a\" + \"a\" para fundir."
            }
          },
          {
            "id": "Q18-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "No trecho \"Guardar \"eu te amo\" é prejudicial {{negrito|à saúde}}\", assinale a alternativa em que a crase {{negrito|NÃO}} se mantém porque a palavra substituta está no {{negrito|plural, sem artigo definido}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todos que o escondem.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "pessoa que o esconde.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "quem o esconde.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "pessoas que o escondem.",
                "correta": true,
                "glosa": "crase cai: \"prejudicial a pessoas\", sem artigo definido no plural."
              },
              {
                "letra": "e",
                "texto": "qualquer pessoa que o esconda.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa em que a crase cai {{negrito|por plural sem artigo definido}} — só uma alternativa tem esse motivo.",
            "porquePorAlternativa": {
              "a": "Errada — a crase cai aqui por pronome indefinido (\"todos\"), não por plural sem artigo",
              "b": "Errada — a crase {{negrito|mantém-se}} (\"à pessoa que o esconde\")",
              "c": "Errada — a crase cai aqui por pronome indefinido (\"quem\"), não por plural sem artigo",
              "d": "Certa — crase cai: \"prejudicial {{negrito|a pessoas}}\", sem artigo definido no plural",
              "e": "Errada — a crase cai aqui porque \"qualquer\" impede o artigo definido, não por plural sem artigo."
            }
          },
          {
            "id": "Q18-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "No trecho \"Guardar \"eu te amo\" é prejudicial {{negrito|à saúde}}\", assinale a alternativa em que a crase {{negrito|NÃO}} se mantém porque a palavra substituta é o pronome indefinido {{negrito|\"quem\"}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todos que o escondem.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "pessoa que o esconde.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "quem o esconde.",
                "correta": true,
                "glosa": "crase cai: não há crase antes de pronome indefinido (\"quem\")."
              },
              {
                "letra": "d",
                "texto": "pessoas que o escondem.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "qualquer pessoa que o esconda.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa em que a crase cai {{negrito|por pronome indefinido \"quem\"}} — só uma alternativa tem esse pronome.",
            "porquePorAlternativa": {
              "a": "Errada — \"todos\" é pronome indefinido, mas o comando pede o pronome {{negrito|\"quem\"}}",
              "b": "Errada — a crase {{negrito|mantém-se}} (\"à pessoa que o esconde\")",
              "c": "Certa — crase cai: não há crase antes de pronome indefinido ({{negrito|quem}})",
              "d": "Errada — a crase cai aqui por plural sem artigo definido (\"a pessoas\"), não por pronome indefinido",
              "e": "Errada — a crase cai aqui porque \"qualquer\" impede o artigo definido; o pronome indefinido da alternativa é \"qualquer\", não \"quem\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "titulo": "Crase mascarada pela regência nominal — Escrevente 2024 (reaplicação) + ARSESP 2025",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Regência nominal — o nome exige a sua preposição",
        "artigo": "",
        "titulo": "",
        "texto": "O nome (substantivo ou adjetivo) exige a sua preposição: {{negrito|necessidade de}}, {{negrito|apta a}}, {{negrito|aspiração a}}, {{negrito|cioso de}}, {{negrito|proficiência em}}, {{negrito|alerta a}}, {{negrito|aviso a}}, {{negrito|acostumado a}}.",
        "chaves": "{{negrito|apta de}} está errado (é {{negrito|apta a}}); {{negrito|necessidade em}} está errado (é {{negrito|necessidade de}}); {{negrito|aspiração com}} está errado (é {{negrito|aspiração a}}); {{negrito|cioso de}} está certo."
      },
      {
        "lei": "Regência verbal — o verbo exige a sua preposição",
        "artigo": "",
        "titulo": "",
        "texto": "{{negrito|Alertar alguém de que}} (\"alertado de que\"); {{negrito|recorrer a}} (\"recorrer à ajuda\"); {{negrito|agradar a alguém}} — no sentido de causar agrado, é transitivo indireto (\"agradou à personagem\"); {{negrito|anseiar por}} (\"anseiam por algo\"); {{negrito|prescindir de}} (\"prescindir de algo\", nunca \"a\"); {{negrito|reiterar}} é transitivo direto, sem \"de\" (\"reitera sua capacidade\").",
        "chaves": "{{negrito|alertado que}} está errado (é {{negrito|alertado de que}}); {{negrito|anseiam em}} está errado (é {{negrito|anseiam por}}); {{negrito|prescindir a}} não existe (é {{negrito|prescindir de}}); {{negrito|reitera de}} está errado ({{negrito|reitera}} não rege \"de\")."
      },
      {
        "lei": "Crase pela regência — a crase certa não salva a regência errada",
        "artigo": "",
        "titulo": "",
        "texto": "Quando o verbo ou o nome exige {{negrito|a}} e a palavra seguinte é feminina com artigo definido, a crase é obrigatória: {{negrito|recorrer à ajuda}}, {{negrito|agradou à personagem}}, {{negrito|em relação às redes sociais}}. Mas se a regência estiver errada, a alternativa inteira cai, mesmo com a crase certa.",
        "chaves": "em \"A necessidade em uma atuação... pedir ajuda à dona Tetê\", a crase em {{negrito|à dona Tetê}} está certa, mas a alternativa cai pela regência ({{negrito|necessidade de}}); em \"Ao ser alertado que... recorrer à ajuda de dona Tetê\", a crase em {{negrito|à ajuda}} está certa, mas a alternativa cai pela regência ({{negrito|alertado de que}})."
      },
      {
        "lei": "Crase proibida (revisão do Par 1)",
        "artigo": "",
        "titulo": "",
        "texto": "Não há crase antes de {{negrito|verbo}} no infinitivo ({{negrito|à amar}}) nem antes de {{negrito|pronome indefinido}} ({{negrito|à algo}})."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Julgue a regência primeiro: a crase certa não salva a regência errada, e a crase proibida escondida derruba a alternativa."
      }
    ],
    "insight": "Se o comando fala em regência e não fala em crase, {{negrito|a crase decide nas alternativas}}: a banca trocou a {{negrito|preposição}} (\"de\" por \"em\", \"a\" por \"de\", \"a\" por \"com\"). Julgue a regência primeiro; a crase certa não salva a regência errada. E quando a regência está certa, confira se a crase está lá — ou se há uma crase proibida escondida (\"à amar\", \"à algo\").",
    "questoes": [
      {
        "id": "Q19",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP Escrevente — reaplicação, 24/11/2024, Q24 — Qconcursos Q3252492; gabarito oficial definitivo, {{negrito|Versão 3: B}}. Atenção: na Versão 4 da mesma prova, a alternativa correta é outra — ver nota ao fim do par.",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q19",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: texto sobre redes sociais e dona Tetê — questões 22 a 24 da prova.]\nA regência nominal atende à norma-padrão em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ao ser alertado que deveria atuar nas redes sociais, o chefe decidiu recorrer à ajuda de dona Tetê.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O rapaz mostrava-se cioso da atuação do chefe nas redes sociais, razão pela qual lhe deu o conselho.",
                "correta": true,
                "glosa": "regência certa: \"cioso de\" e \"dar o conselho a alguém\" (lhe); única alternativa sem erro de regência."
              },
              {
                "letra": "c",
                "texto": "O chefe decerto não tinha aspiração com uma grande atuação nas redes sociais, mas acatou o conselho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Com seu pedido, o chefe considerou que dona Tetê estaria apta de ajudá-lo com as redes sociais.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A necessidade em uma atuação nas redes sociais fez o chefe prontamente pedir ajuda à dona Tetê.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — regência errada: {{negrito|alertado que}} — o certo é {{negrito|alertado de que}}; a crase em \"recorrer à ajuda\" está certa, mas a alternativa inteira cai pela regência",
              "b": "Certa — regência certa e crase ausente onde não cabe: {{negrito|cioso de}} (o adjetivo \"cioso\" rege \"de\") e {{negrito|lhe deu o conselho}} (\"dar o conselho a alguém\" — \"lhe\" é o objeto indireto)",
              "c": "Errada — regência errada: {{negrito|aspiração com}} — o certo é {{negrito|aspiração a}}",
              "d": "Errada — regência errada: {{negrito|apta de}} — o certo é {{negrito|apta a}}",
              "e": "Errada — regência errada: {{negrito|necessidade em}} — o certo é {{negrito|necessidade de}}; a crase em \"ajuda à dona Tetê\" está certa, mas a alternativa inteira cai pela regência."
            }
          },
          {
            "id": "Q19-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a regência está em {{negrito|desacordo}} com a norma-padrão porque falta a preposição {{negrito|\"de\"}} depois de {{negrito|\"alertado\"}} (\"alertado que\").",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ao ser alertado que deveria atuar nas redes sociais, o chefe decidiu recorrer à ajuda de dona Tetê.",
                "correta": true,
                "glosa": "regência errada: \"alertado que\", sem o \"de\"."
              },
              {
                "letra": "b",
                "texto": "O rapaz mostrava-se cioso da atuação do chefe nas redes sociais, razão pela qual lhe deu o conselho.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O chefe decerto não tinha aspiração com uma grande atuação nas redes sociais, mas acatou o conselho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Com seu pedido, o chefe considerou que dona Tetê estaria apta de ajudá-lo com as redes sociais.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A necessidade em uma atuação nas redes sociais fez o chefe prontamente pedir ajuda à dona Tetê.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com o erro {{negrito|\"alertado que\" (sem \"de\")}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|alertado que}}: falta a preposição \"de\" (\"alertado de que\")",
              "b": "Errada — não há \"alertado que\": \"cioso de\" e \"lhe deu o conselho\" estão certos",
              "c": "Errada — o erro aqui é outro: \"aspiração com\" (o certo é \"aspiração a\")",
              "d": "Errada — o erro aqui é outro: \"apta de\" (o certo é \"apta a\")",
              "e": "Errada — o erro aqui é outro: \"necessidade em\" (o certo é \"necessidade de\")."
            }
          },
          {
            "id": "Q19-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a regência nominal está em {{negrito|desacordo}} com a norma-padrão porque {{negrito|\"apta\"}} exige a preposição {{negrito|\"a\"}}, e não {{negrito|\"de\"}} (\"apta de\").",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ao ser alertado que deveria atuar nas redes sociais, o chefe decidiu recorrer à ajuda de dona Tetê.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O rapaz mostrava-se cioso da atuação do chefe nas redes sociais, razão pela qual lhe deu o conselho.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O chefe decerto não tinha aspiração com uma grande atuação nas redes sociais, mas acatou o conselho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Com seu pedido, o chefe considerou que dona Tetê estaria apta de ajudá-lo com as redes sociais.",
                "correta": true,
                "glosa": "regência errada: \"apta de\" (o certo é \"apta a\")."
              },
              {
                "letra": "e",
                "texto": "A necessidade em uma atuação nas redes sociais fez o chefe prontamente pedir ajuda à dona Tetê.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa com o erro {{negrito|\"apta de\"}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Errada — o erro aqui é outro: \"alertado que\" (o certo é \"alertado de que\")",
              "b": "Errada — não há \"apta de\": \"cioso de\" e \"lhe deu o conselho\" estão certos",
              "c": "Errada — o erro aqui é outro: \"aspiração com\" (o certo é \"aspiração a\")",
              "d": "Certa — {{negrito|apta de}}: o adjetivo \"apta\" rege a preposição \"a\" (\"apta a ajudar\"), não \"de\"",
              "e": "Errada — o erro aqui é outro: \"necessidade em\" (o certo é \"necessidade de\")."
            }
          }
        ]
      },
      {
        "id": "Q20",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP — Analista de Suporte à Regulação, Q02 — Qconcursos Q3787230; gabarito oficial VUNESP, Versão 1 (DOE 23/12/2025; mantido após recursos): C. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q20",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: tira de André Dahmer, Malvados #846 — a mesma da Q30.]\nEstá em conformidade com a norma-padrão de emprego do acento indicativo de crase e de regência verbal e nominal a frase:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os que teimam sonhar conferem para a dor uma selvageria indômita e não veem justificativa à amar.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Com um projétil na pistola, a personagem reitera de sua capacidade em descer às profundezas terrestres.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Estar no inferno foi algo que não agradou à personagem que necessitava de um calor impossível.",
                "correta": true,
                "glosa": "regência certa (\"agradar a alguém\") e crase certa (\"à personagem\": a + a personagem)."
              },
              {
                "letra": "d",
                "texto": "Segundo o diabo, viver feliz é algo em que todos anseiam, mesmo quando se aspirou à algo oposto.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A personagem acha que o risco envolvido no ato de amar é algo à que se pode prescindir.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — crase proibida: {{negrito|à amar}} — não há crase antes de verbo no infinitivo",
              "b": "Errada — regência errada: {{negrito|reitera de}} — \"reiterar\" é transitivo direto e não rege \"de\" (o certo é \"reitera sua capacidade\"); \"descer às profundezas\" está certo (a + as), mas a alternativa inteira cai pela regência",
              "c": "Certa — regência certa e crase certa: o verbo {{negrito|agradar}} (no sentido de causar agrado) é transitivo indireto e exige a preposição \"a\"; \"personagem\" é palavra feminina determinada, formando {{negrito|à}} (a + a)",
              "d": "Errada — dois erros: regência errada ({{negrito|anseiam em}} — o certo é \"anseiam por\") e crase proibida ({{negrito|à algo}} — não há crase antes de pronome indefinido)",
              "e": "Errada — regência errada: {{negrito|prescindir}} rege a preposição {{negrito|de}}, não \"a\", de modo que não há crase (\"algo de que se pode prescindir\")."
            }
          },
          {
            "id": "Q20-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que há crase {{negrito|proibida antes de verbo}} no infinitivo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os que teimam sonhar conferem para a dor uma selvageria indômita e não veem justificativa à amar.",
                "correta": true,
                "glosa": "crase proibida: \"à amar\" (antes de verbo no infinitivo)."
              },
              {
                "letra": "b",
                "texto": "Com um projétil na pistola, a personagem reitera de sua capacidade em descer às profundezas terrestres.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Estar no inferno foi algo que não agradou à personagem que necessitava de um calor impossível.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Segundo o diabo, viver feliz é algo em que todos anseiam, mesmo quando se aspirou à algo oposto.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A personagem acha que o risco envolvido no ato de amar é algo à que se pode prescindir.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com crase proibida {{negrito|antes de verbo no infinitivo}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|à amar}}: não há crase antes de verbo no infinitivo",
              "b": "Errada — não há crase antes de verbo: o erro é de regência (\"reitera de\")",
              "c": "Errada — não há crase proibida: \"agradou à personagem\" está certo (a + a personagem)",
              "d": "Errada — a crase proibida aqui é antes de pronome indefinido (\"à algo\"), não antes de verbo",
              "e": "Errada — não há crase antes de verbo: o erro é de regência (\"prescindir\" rege \"de\", não \"a\")."
            }
          },
          {
            "id": "Q20-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que há crase {{negrito|proibida antes de pronome indefinido}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os que teimam sonhar conferem para a dor uma selvageria indômita e não veem justificativa à amar.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Com um projétil na pistola, a personagem reitera de sua capacidade em descer às profundezas terrestres.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Estar no inferno foi algo que não agradou à personagem que necessitava de um calor impossível.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Segundo o diabo, viver feliz é algo em que todos anseiam, mesmo quando se aspirou à algo oposto.",
                "correta": true,
                "glosa": "crase proibida: \"à algo\" (antes de pronome indefinido)."
              },
              {
                "letra": "e",
                "texto": "A personagem acha que o risco envolvido no ato de amar é algo à que se pode prescindir.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa com crase proibida {{negrito|antes de pronome indefinido}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Errada — a crase proibida aqui é antes de verbo no infinitivo (\"à amar\"), não antes de pronome indefinido",
              "b": "Errada — não há crase proibida: o erro é de regência (\"reitera de\")",
              "c": "Errada — não há crase proibida: \"agradou à personagem\" está certo (a + a personagem)",
              "d": "Certa — {{negrito|à algo}}: não há crase antes de pronome indefinido (\"algo\")",
              "e": "Errada — não há crase antes de pronome indefinido: o erro é de regência (\"prescindir\" rege \"de\", não \"a\")."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "titulo": "Crase: lacunas a/à — Escrevente 2025 + Contador 2025",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Método das lacunas — julgue lacuna por lacuna",
        "artigo": "",
        "titulo": "",
        "texto": "Julgue lacuna por lacuna, sem pular nenhuma: (1) qual é a regência — o verbo ou o nome exige a preposição {{negrito|a}}? (2) a palavra seguinte é {{negrito|feminina}} e vem {{negrito|com artigo definido}}? Só com as duas respostas \"sim\" há crase.",
        "chaves": "antes de artigo indefinido ({{negrito|um, uma}}) nunca há crase; {{negrito|à qual / às quais}} exigem o relativo com artigo; {{negrito|a milhões}} não tem crase porque \"milhões\" é masculino e não há artigo para fundir."
      },
      {
        "lei": "Casos deste par",
        "artigo": "",
        "titulo": "",
        "texto": "{{negrito|Dedicar a + a qual = à qual.}} O verbo \"dedicar\" rege a preposição \"a\" (dedicar algo a alguém) e o antecedente (\"Universidade de Cambridge\") é feminino com artigo: {{negrito|à qual}}.\n{{negrito|Inspiração a milhões (sem crase).}} \"Inspiração\" rege \"a\", mas \"milhões\" é masculino e não há artigo antes dele: só a preposição, {{negrito|a milhões de pessoas}}.\n{{negrito|Deixar a + as quais = às.}} \"Deixar\" (no sentido de legar) rege \"a\" e o antecedente (\"milhões de pessoas\") é feminino plural com artigo: {{negrito|às quais}}.\n{{negrito|Devido a um (sem crase).}} \"Devido a\" + artigo indefinido (\"um sistema\"): {{negrito|a um}}, sem crase.\n{{negrito|A + as pessoas = às.}} \"Proporcionar melhores condições de vida às pessoas\": preposição \"a\" + artigo \"as\" = {{negrito|às}}.\n{{negrito|Acostumado a + a concentração = à.}} \"Acostumado a\" + \"a histórica concentração\": {{negrito|à histórica concentração}}.\n{{negrito|Aviso a + a população = à.}} \"Um aviso à população\": preposição \"a\" + artigo \"a\" = {{negrito|à}}.\n{{negrito|Recorrer a provocações (sem crase).}} \"Recorrer a\" + \"provocações\" sem artigo definido: só a preposição, {{negrito|a}}.\n{{negrito|Curvar-se a + a criação = à.}} \"Curvar-se a\" + \"a criação\": {{negrito|à criação}}.\n{{negrito|Alerta a + aqueles = àqueles.}} \"Alerta a\" + \"aqueles líderes\": {{negrito|àqueles}}.\n{{negrito|Opor-se a + as agressões = às.}} \"Opor-se a\" + \"as agressões\": {{negrito|às agressões}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Julgue lacuna por lacuna: a alternativa que errar qualquer lacuna cai inteira, e a lacuna proibida elimina a sequência."
      }
    ],
    "insight": "Na lacuna, a banca trocou UM {{negrito|\"a\"}} por {{negrito|\"à\"}} (ou o contrário) em UMA só lacuna: a alternativa que errar qualquer uma das lacunas cai inteira. {{negrito|Elimine primeiro as sequências com uma lacuna proibida}} — crase antes de artigo indefinido (\"a um\"), antes de pronome indefinido (\"à muitas\") ou sem artigo definido (\"à pessoas\").",
    "questoes": [
      {
        "id": "Q21",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP Escrevente, 07/12/2025, Q02 — Qconcursos Q3768982; gabarito oficial, Versão 1: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q21",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: \"A Universidade de Cambridge...\", https://www.estadao.com.br/ciencia, 14.03.2018 — questões 01 a 05 da prova.]\nA Universidade de Cambridge, ______ Stephen Hawking dedicou boa parte de suas contribuições, considera o renomado professor como uma inspiração ______ , ______ quais deixa um legado indelével. De acordo com a norma-padrão, as lacunas da frase devem ser preenchidas, respectivamente, com:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a qual … à pessoas em geral … as",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "à qual … a milhões de pessoas … às",
                "correta": true,
                "glosa": "1ª lacuna certa (\"à qual\": dedicar a + a qual); 2ª lacuna certa (\"a milhões de pessoas\": só a preposição, \"milhões\" é masculino); 3ª lacuna certa (\"às\": a + as quais)."
              },
              {
                "letra": "c",
                "texto": "à que … às pessoas do mundo … as",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "à qual … à muitas pessoas … às",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a qual … as muitas pessoas … às",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — 1ª lacuna errada: falta a crase — o certo é {{negrito|à qual}}. 2ª lacuna errada: crase proibida em {{negrito|à pessoas}} (sem artigo definido). 3ª lacuna errada: falta a crase — o certo é {{negrito|às quais}}",
              "b": "Certa — 1ª lacuna certa: {{negrito|à qual}} — preposição \"a\" (dedicar a) + artigo \"a\" (a qual). 2ª lacuna certa: {{negrito|a milhões de pessoas}} — só a preposição, \"milhões\" é masculino e não há artigo para fundir. 3ª lacuna certa: {{negrito|às}} — \"a\" + \"as quais\"",
              "c": "Errada — 1ª lacuna errada: o relativo é {{negrito|à qual}}, não \"à que\". 3ª lacuna errada: falta a crase — o certo é {{negrito|às quais}}",
              "d": "Errada — 2ª lacuna errada: crase proibida em {{negrito|à muitas pessoas}} — não há crase antes de pronome indefinido (\"muitas\"). A 1ª e a 3ª estão certas, mas a alternativa inteira tem que estar certa",
              "e": "Errada — 1ª lacuna errada: falta a crase — o certo é {{negrito|à qual}}. 2ª lacuna errada: falta a preposição \"a\" — o certo é \"a milhões de pessoas\"."
            }
          },
          {
            "id": "Q21-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a {{negrito|2ª lacuna}} traz crase proibida ({{negrito|\"à pessoas em geral\"}}, sem artigo definido).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a qual … à pessoas em geral … as",
                "correta": true,
                "glosa": "2ª lacuna errada: crase proibida (\"à pessoas\", sem artigo definido)."
              },
              {
                "letra": "b",
                "texto": "à qual … a milhões de pessoas … às",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "à que … às pessoas do mundo … as",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "à qual … à muitas pessoas … às",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a qual … as muitas pessoas … às",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com crase proibida na {{negrito|2ª lacuna, sem artigo definido}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|à pessoas em geral}}: crase proibida, pois \"pessoas\" vem sem artigo definido",
              "b": "Errada — a 2ª lacuna está certa (\"a milhões de pessoas\", sem crase)",
              "c": "Errada — a 2ª lacuna está certa (\"às pessoas do mundo\", com artigo); o erro desta alternativa está na 1ª lacuna (\"à que\")",
              "d": "Errada — a 2ª lacuna traz crase proibida, mas antes de pronome indefinido (\"à muitas pessoas\"), não sem artigo definido",
              "e": "Errada — a 2ª lacuna não traz crase (\"as muitas pessoas\"); o erro desta alternativa está na 1ª lacuna (\"a qual\", sem crase)."
            }
          },
          {
            "id": "Q21-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a {{negrito|2ª lacuna}} traz crase proibida antes de {{negrito|pronome indefinido}} ({{negrito|\"à muitas pessoas\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a qual … à pessoas em geral … as",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "à qual … a milhões de pessoas … às",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "à que … às pessoas do mundo … as",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "à qual … à muitas pessoas … às",
                "correta": true,
                "glosa": "2ª lacuna errada: crase proibida antes de pronome indefinido (\"muitas\")."
              },
              {
                "letra": "e",
                "texto": "a qual … as muitas pessoas … às",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa com crase proibida na {{negrito|2ª lacuna, antes de pronome indefinido}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Errada — a 2ª lacuna traz crase proibida, mas sem artigo definido (\"à pessoas\"), não antes de pronome indefinido",
              "b": "Errada — a 2ª lacuna está certa (\"a milhões de pessoas\", sem crase)",
              "c": "Errada — a 2ª lacuna está certa (\"às pessoas do mundo\", com artigo); o erro desta alternativa está na 1ª lacuna (\"à que\")",
              "d": "Certa — {{negrito|à muitas pessoas}}: não há crase antes de pronome indefinido (\"muitas\")",
              "e": "Errada — a 2ª lacuna não traz crase (\"as muitas pessoas\"); o erro desta alternativa está na 1ª lacuna (\"a qual\", sem crase)."
            }
          }
        ]
      },
      {
        "id": "Q22",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP Contador Judiciário, Q08 — Qconcursos Q3777325; gabarito oficial VUNESP, Versão 1 (Edital DEJESP 17/12/2025): D. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q22",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: \"Choque de realidade na Polônia\", Editorial, https://www.estadao.com.br/opiniao, 12.09.2025 — questões 01 a 08 da prova.]\nChoque de realidade na Polônia\nA madrugada de 10 de setembro passado foi um divisor de águas: 19 drones russos penetraram o espaço aéreo da Polônia, membro da Otan, obrigando caças poloneses e holandeses a abatê-los. Foi a primeira vez desde 1949 que aeronaves da aliança confrontaram armamentos russos em território aliado. O premiê polonês, Donald Tusk, alertou: \"Foi o momento mais próximo de um conflito aberto desde a 2a Guerra Mundial\". O gesto deixou claro o que está em jogo: a credibilidade da defesa coletiva no coração da ordem euro-atlântica.\nMoscou acusou Varsóvia de disseminar \"mitos\". Mas a escala, a origem e o momento – às vésperas do exercício Zapad, na Bielorrússia, que tradicionalmente ensaia cenários de guerra contra a Otan – não deixam dúvidas: foi uma operação de sondagem. Vladimir Putin buscou testar tempo de resposta, interoperabilidade e nervos políticos da aliança, a fim de expor velhas fissuras e, sobretudo, abrir novas. A estratégia é antiga, mas eficaz: avançar por meio de provocações ambíguas, negar responsabilidade e colher inteligência e dividendos psicológicos.\nA resposta não pode ser tímida nem só verbal. É preciso combinar três dimensões. Primeiro, defesa ativa: interceptar sistematicamente qualquer incursão, reforçar o policiamento aéreo e deslocar barreiras antiaéreas para o leste. Segundo, apoio ampliado à Ucrânia: negar à Rússia os \"santuários\" de onde partem ataques implica fornecer a Kiev arsenais de longo alcance, inteligência e meios industriais para atingir fábricas de drones e mísseis no território russo. Terceiro, clareza estratégica: a Otan precisa provar que não tolerará a criação de uma nova \"zona cinzenta\" em seu firmamento, riscando linhas vermelhas – ao invés de diluí-las.\nA investida na Polônia foi o ensaio de um desafio maior à segurança europeia e ao sistema internacional. O episódio serve de alerta a líderes europeus que continuam a tratar suas obrigações de defesa com tibieza, ao contrário da Polônia, que leva a ameaça russa a sério. A diretora de Relações Exteriores da União Europeia enunciou a verdade da qual muitos se esquivam: \"A guerra da Rússia está escalando, não acabando\".\nA lição é tão antiga quanto a guerra: fraqueza é um convite à agressão. Reagir com firmeza já não é escalar, é dissuadir. Armar a Ucrânia e fortalecer a integridade da Otan são a única forma de evitar que a Rússia transforme provocações em rotina, e rotinas, em guerra aberta. O teste foi feito. A hora da verdade chegou.\n(Editorial. https://www.estadao.com.br/opiniao, 12.09.2025. Adaptado)\nConsidere as frases:\n- A estratégia é antiga, mas eficaz: avançar recorrendo [lacuna] provocações ambíguas.\n- A Otan precisa provar que não se curvará [lacuna] criação de uma nova \"zona cinzenta\" em seu firmamento.\n- O episódio serve de alerta [lacuna] líderes europeus que continuam a tratar suas obrigações de defesa com tibieza.\n- Reagir com firmeza já não é escalar, é opor-se [lacuna] agressões.\nDe acordo com a norma-padrão, as lacunas devem ser preenchidas, correta e respectivamente, com:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "as … à … aqueles … as",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "às … à … aqueles … à",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "à … a … aqueles … a",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a … à … àqueles … às",
                "correta": true,
                "glosa": "\"recorrer a provocações\" (a, sem crase); \"curvar-se à criação\" (a + a); \"alerta àqueles líderes\" (a + aqueles); \"opor-se às agressões\" (a + as)."
              },
              {
                "letra": "e",
                "texto": "à … a … àqueles … à",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — 1ª lacuna errada: \"recorrendo {{negrito|as}} provocações\" — falta a preposição exigida por \"recorrer\" (\"recorrer {{negrito|a}} provocações\", sem artigo, sem crase)",
              "b": "Errada — 1ª lacuna errada: \"recorrendo {{negrito|às}} provocações\" — \"provocações\" vem sem artigo definido, não há crase; 3ª lacuna errada: falta a crase (\"àqueles\")",
              "c": "Errada — 1ª lacuna errada: \"recorrendo {{negrito|à}} provocações\" — sem artigo definido, não há crase; 2ª lacuna errada: falta a crase (\"curvar-se {{negrito|à}} criação\"); 4ª lacuna errada: falta a crase (\"opor-se {{negrito|às}} agressões\")",
              "d": "Certa — {{negrito|a}} … {{negrito|à}} … {{negrito|àqueles}} … {{negrito|às}}: \"recorrer a provocações\" (a, sem crase); \"curvar-se à criação\" (a + a feminina = à); \"alerta àqueles líderes\" (a + aqueles = àqueles); \"opor-se às agressões\" (a + as = às)",
              "e": "Errada — 1ª lacuna errada: \"recorrendo {{negrito|à}} provocações\" — sem artigo definido, não há crase; 2ª lacuna errada: falta a crase (\"curvar-se {{negrito|à}} criação\"); 4ª lacuna errada: \"opor-se {{negrito|à}} agressões\" — o certo é \"às\" (a + as)."
            }
          },
          {
            "id": "Q22-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a {{negrito|1ª lacuna}} está preenchida {{negrito|sem a preposição}} exigida por {{negrito|\"recorrer\"}} (\"recorrendo as provocações\").",
            "alternativas": [
              {
                "letra": "a",
                "texto": "as … à … aqueles … as",
                "correta": true,
                "glosa": "1ª lacuna errada: \"recorrendo as provocações\", sem a preposição \"a\"."
              },
              {
                "letra": "b",
                "texto": "às … à … aqueles … à",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "à … a … aqueles … a",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a … à … àqueles … às",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "à … a … àqueles … à",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com a 1ª lacuna {{negrito|sem a preposição \"a\"}} — só uma alternativa traz o artigo \"as\" no lugar da preposição.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|as}}: \"recorrendo as provocações\" — falta a preposição exigida por \"recorrer\" (\"recorrer {{negrito|a}}\")",
              "b": "Errada — a 1ª lacuna traz crase indevida (\"às\"), não a falta da preposição",
              "c": "Errada — a 1ª lacuna traz crase indevida (\"à\"), não a falta da preposição",
              "d": "Errada — a 1ª lacuna está certa (\"a\", sem crase)",
              "e": "Errada — a 1ª lacuna traz crase indevida (\"à\"), não a falta da preposição."
            }
          },
          {
            "id": "Q22-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a {{negrito|2ª lacuna}} está {{negrito|sem crase}}, embora \"curvar-se a\" + \"a criação\" exija {{negrito|\"à\"}}, e a {{negrito|3ª lacuna}} também está {{negrito|sem crase}} (\"aqueles líderes\").",
            "alternativas": [
              {
                "letra": "a",
                "texto": "as … à … aqueles … as",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "às … à … aqueles … à",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "à … a … aqueles … a",
                "correta": true,
                "glosa": "2ª lacuna errada: \"curvar-se a criação\", sem a crase exigida; 3ª lacuna errada: \"alerta aqueles líderes\", sem a crase exigida (\"àqueles\")."
              },
              {
                "letra": "d",
                "texto": "a … à … àqueles … às",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "à … a … àqueles … à",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa com a 2ª lacuna {{negrito|sem a crase exigida}} e a 3ª lacuna {{negrito|sem a crase exigida}} — só uma alternativa erra nas duas.",
            "porquePorAlternativa": {
              "a": "Errada — a 2ª lacuna está certa (\"à criação\"); o erro desta alternativa está na 1ª lacuna (\"as\")",
              "b": "Errada — a 2ª lacuna está certa (\"à criação\"); o erro desta alternativa está na 1ª lacuna (\"às\")",
              "c": "Certa — {{negrito|a}} … {{negrito|aqueles}}: \"curvar-se {{negrito|a}} criação\" — falta a crase ({{negrito|à criação}}); \"alerta {{negrito|aqueles}} líderes\" — falta a crase ({{negrito|àqueles}})",
              "d": "Errada — a 2ª e a 3ª lacunas estão certas (\"à criação\", \"àqueles\")",
              "e": "Errada — a 2ª lacuna está sem crase (\"a\"), mas a 3ª lacuna está certa (\"àqueles\"); o comando pede as duas lacunas sem crase."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "titulo": "Regência verbal — Contador 2025 (Q10 + Q11)",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Anseiar — anseia-se POR algo",
        "artigo": "",
        "titulo": "",
        "texto": "O verbo \"anseiar\" rege a preposição {{negrito|por}}: \"anseia {{negrito|por}} algo\". Não \"anseia a algo\", \"anseia com algo\", \"anseia em algo\" nem \"anseia algo\" (sem preposição).",
        "chaves": "{{negrito|anseia a algo}} está errado; {{negrito|anseia com algo}} está errado; {{negrito|anseia em algo}} está errado; {{negrito|anseia algo}} está errado."
      },
      {
        "lei": "Esquecer — esquecer-se DE",
        "artigo": "",
        "titulo": "",
        "texto": "\"Esquecer-se\" rege a preposição {{negrito|de}}: \"esqueci-me {{negrito|de}} dizer\". Sem o \"de\", a forma pronominal fica incompleta.",
        "chaves": "{{negrito|esqueci-me de}} está certo; {{negrito|esqueci-me}} (sem \"de\") está errado."
      },
      {
        "lei": "Onde / aonde — lugar × destino",
        "artigo": "",
        "titulo": "",
        "texto": "{{negrito|Onde}} = lugar em que se está; {{negrito|aonde}} = lugar para onde se vai (destino). \"Os mortos ficam bem onde caem\" — \"caem\" indica o destino final: {{negrito|aonde vão}}.",
        "chaves": "{{negrito|onde estão}} não traduz \"onde caem\" (destino); {{negrito|onde se dirigiram}} e {{negrito|onde chegam}} também não; {{negrito|aonde morrem}} troca o verbo (\"vão\", não \"morrem\")."
      },
      {
        "lei": "Apresentar — apresentado A alguém",
        "artigo": "",
        "titulo": "",
        "texto": "\"Apresentar\" rege a preposição {{negrito|a}}: \"a que fui apresentado\" (não \"que\", \"o qual\", \"no qual\" nem \"para o qual\").",
        "chaves": "{{negrito|que fui apresentado}} está errado (falta o \"a\"); {{negrito|o qual fui apresentado}} está errado; {{negrito|no qual fui apresentado}} está errado; {{negrito|para o qual fui apresentado}} está errado."
      },
      {
        "lei": "Fazer + pronome — fazê-lo tornar-se",
        "artigo": "",
        "titulo": "",
        "texto": "\"Fazer ele tornar-se\" está errado: o objeto direto de \"fazer\" é o pronome {{negrito|o}} (\"fazê-{{negrito|lo}} tornar-se\"); \"fazer torná-lo\" inverte o pronome para o verbo errado; \"fazê-lo torná-lo\" duplica o pronome.",
        "chaves": "{{negrito|fazer ele}} está errado; {{negrito|fazer torná-lo}} está errado; {{negrito|fazê-lo torná-lo}} está errado (duplicação)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Anseia-se por, esquece-se de, aonde é destino, apresentado a alguém e fazê-lo tornar-se."
      }
    ],
    "insight": "Na regência, a banca trocou UMA preposição (\"por\" por \"a\", \"de\" por \"em\", \"a\" por \"para\"): teste a regência de cada verbo antes de ler o resto da frase. E quando a regência está certa, confira o pronome — \"fazer ele\" e \"fazê-lo torná-lo\" derrubam a alternativa sozinhos.",
    "questoes": [
      {
        "id": "Q23",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP Contador Judiciário, Q10 — Qconcursos Q3777327; gabarito oficial VUNESP, Versão 1 (Edital DEJESP 17/12/2025): B. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q23",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: \"Memorial de Aires\", Machado de Assis — questões 09 a 12 da prova.]\nNa conversa de anteontem com Rita esqueceu-me dizer a parte relativa a minha mulher, que lá está enterrada em Viena. Pela segunda vez falou-me em transportá-la para o nosso jazigo. Novamente lhe disse que estimaria muito estar perto dela, mas que, em minha opinião, os mortos ficam bem onde caem; redarguiu-me que estão muito melhor com os seus.\n– Quando eu morrer, irei para onde ela estiver, no outro mundo, e ela virá ao meu encontro – disse eu.\nSorriu, e citou o exemplo da viúva Noronha, que fez transportar o marido de Lisboa, onde faleceu, para o Rio de Janeiro, onde ela conta acabar. Não disse mais sobre este assunto, mas provavelmente tornará a ele, até alcançar o que lhe parece. Já meu cunhado dizia que era seu costume dela, quando queria alguma cousa.\nOutra cousa que não escrevi foi a alusão que ela fez à gente Aguiar, um casal que conheci a última vez que vim, com licença, ao Rio de Janeiro, e agora encontrei. São amigos dela e da viúva, e celebram daqui a dez ou quinze dias as suas bodas de prata. Já os visitei duas vezes e o marido, a mim.\nRita falou-me deles com simpatia e aconselhou-me a ir cumprimentá-los por ocasião das festas aniversárias.\n(Machado de Assis. Memorial de Aires. https://machadodeassis.net/texto/memorial-de-aires)\nConsidere a passagem do 3o parágrafo:\n\"Não disse mais sobre este assunto, mas provavelmente tornará a ele, até alcançar o que lhe parece. Já meu cunhado dizia que era seu costume dela, quando queria alguma cousa.\"\nTendo por base a coesão, a coerência e a regência nominal, uma frase que traduz corretamente o ponto de vista expresso no texto é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rita é uma mulher admirável. Quanto anseia a algo, persegue seu objetivo até fazer ele tornar-se realidade.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Rita é uma mulher perseverante. Quanto anseia por algo, persegue seu objetivo até fazê-lo tornar-se realidade.",
                "correta": true,
                "glosa": "\"anseia por algo\" respeita a regência; \"fazê-lo tornar-se\" usa o pronome corretamente; \"perseverante\" traduz o \"tornará a ele até alcançar\"."
              },
              {
                "letra": "c",
                "texto": "Rita é uma mulher resiliente. Quanto anseia algo, persegue seu objetivo até fazer ele tornar-se realidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Rita é uma mulher insistente. Quanto anseia com algo, persegue seu objetivo até fazer torná-lo realidade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Rita é uma mulher inspiradora. Quanto anseia em algo, persegue seu objetivo até fazê-lo torná-lo realidade.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — regência errada: {{negrito|anseia a algo}} — \"anseiar\" rege \"por\"; e o pronome está errado: {{negrito|fazer ele}} — o certo é \"fazê-lo\"",
              "b": "Certa — regência certa: {{negrito|anseia por algo}}; pronome certo: {{negrito|fazê-lo tornar-se}}; \"perseverante\" traduz o \"tornará a ele até alcançar\"",
              "c": "Errada — regência errada: {{negrito|anseia algo}} (sem preposição) — \"anseiar\" rege \"por\"; e o pronome está errado: {{negrito|fazer ele}}",
              "d": "Errada — regência errada: {{negrito|anseia com algo}} — \"anseiar\" rege \"por\"; e o pronome está no verbo errado: {{negrito|fazer torná-lo}}",
              "e": "Errada — regência errada: {{negrito|anseia em algo}} — \"anseiar\" rege \"por\"; e o pronome está duplicado: {{negrito|fazê-lo torná-lo}}."
            }
          },
          {
            "id": "Q23-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a regência de {{negrito|\"anseiar\"}} está em {{negrito|desacordo}} com a norma-padrão ({{negrito|\"anseia a algo\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rita é uma mulher admirável. Quanto anseia a algo, persegue seu objetivo até fazer ele tornar-se realidade.",
                "correta": true,
                "glosa": "regência errada: \"anseia a algo\" (o certo é \"anseia por algo\")."
              },
              {
                "letra": "b",
                "texto": "Rita é uma mulher perseverante. Quanto anseia por algo, persegue seu objetivo até fazê-lo tornar-se realidade.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Rita é uma mulher resiliente. Quanto anseia algo, persegue seu objetivo até fazer ele tornar-se realidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Rita é uma mulher insistente. Quanto anseia com algo, persegue seu objetivo até fazer torná-lo realidade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Rita é uma mulher inspiradora. Quanto anseia em algo, persegue seu objetivo até fazê-lo torná-lo realidade.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com o erro {{negrito|\"anseia a algo\"}} — só uma alternativa tem essa preposição.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|anseia a algo}}: \"anseiar\" rege \"por\", não \"a\"",
              "b": "Errada — a regência está certa (\"anseia por algo\")",
              "c": "Errada — o erro aqui é outro: \"anseia algo\" (sem preposição)",
              "d": "Errada — o erro aqui é outro: \"anseia com algo\"",
              "e": "Errada — o erro aqui é outro: \"anseia em algo\"."
            }
          },
          {
            "id": "Q23-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que o pronome está {{negrito|duplicado}} indevidamente ({{negrito|\"fazê-lo torná-lo\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rita é uma mulher admirável. Quanto anseia a algo, persegue seu objetivo até fazer ele tornar-se realidade.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Rita é uma mulher perseverante. Quanto anseia por algo, persegue seu objetivo até fazê-lo tornar-se realidade.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Rita é uma mulher resiliente. Quanto anseia algo, persegue seu objetivo até fazer ele tornar-se realidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Rita é uma mulher insistente. Quanto anseia com algo, persegue seu objetivo até fazer torná-lo realidade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Rita é uma mulher inspiradora. Quanto anseia em algo, persegue seu objetivo até fazê-lo torná-lo realidade.",
                "correta": true,
                "glosa": "pronome duplicado: \"fazê-lo torná-lo\" (o certo é \"fazê-lo tornar-se\")."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a alternativa com o pronome {{negrito|duplicado}} — só uma alternativa tem \"fazê-lo torná-lo\".",
            "porquePorAlternativa": {
              "a": "Errada — o erro aqui é outro: \"fazer ele\" (pronome reto no lugar do oblíquo)",
              "b": "Errada — o pronome está certo (\"fazê-lo tornar-se\")",
              "c": "Errada — o erro aqui é outro: \"fazer ele\"",
              "d": "Errada — o erro aqui é outro: \"fazer torná-lo\" (pronome no verbo errado)",
              "e": "Certa — {{negrito|fazê-lo torná-lo}}: o pronome aparece duas vezes, uma em cada verbo — duplicação indevida."
            }
          }
        ]
      },
      {
        "id": "Q24",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP Contador Judiciário, Q11 — Qconcursos Q3777328; gabarito oficial VUNESP, Versão 1 (Edital DEJESP 17/12/2025): D. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q24",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: o mesmo \"Memorial de Aires\" da Q23 — ver acima.]\nConsidere as passagens:\n- Na conversa de anteontem com Rita esqueceu-me dizer a parte relativa a minha mulher… (1o parágrafo)\n- … os mortos ficam bem onde caem… (1o parágrafo)\n- Outra cousa que não escrevi foi a alusão que ela fez à gente Aguiar, um casal que conheci a última vez que vim… (4o parágrafo)\nDe acordo com a norma-padrão de regência, as passagens destacadas podem ser substituídas, respectivamente, por:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "esqueci de; onde se dirigiram; que fui apresentado.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "esqueci; onde chegam; o qual fui apresentado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "esqueci-me; onde estão; no qual fui apresentado.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "esqueci-me de; aonde vão; a que fui apresentado.",
                "correta": true,
                "glosa": "\"esqueci-me de dizer\" (esquecer-se de); \"aonde vão\" (destino final); \"a que fui apresentado\" (apresentado a alguém)."
              },
              {
                "letra": "e",
                "texto": "esqueci de; aonde morrem; para o qual fui apresentado.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — 1ª substituição aceitável (\"esqueci de\"), mas a 2ª está errada: {{negrito|onde se dirigiram}} — \"onde caem\" indica destino, o certo é \"aonde vão\"; e a 3ª está errada: {{negrito|que fui apresentado}} — falta a preposição \"a\" (\"a que fui apresentado\")",
              "b": "Errada — 1ª substituição errada: {{negrito|esqueci}} (sem \"de\" e sem o pronome — o certo é \"esqueci-me de\"); 2ª errada: {{negrito|onde chegam}} — \"onde\" é lugar, não destino; 3ª errada: {{negrito|o qual fui apresentado}} — \"apresentado\" rege \"a\"",
              "c": "Errada — 1ª substituição errada: {{negrito|esqueci-me}} (sem \"de\" — o certo é \"esqueci-me de\"); 2ª errada: {{negrito|onde estão}} — \"onde\" é lugar, não destino; 3ª errada: {{negrito|no qual fui apresentado}} — \"apresentado\" rege \"a\", não \"em\"",
              "d": "Certa — {{negrito|esqueci-me de}} (\"esquecer-se de\"); {{negrito|aonde vão}} (\"onde caem\" = lugar de destino final); {{negrito|a que fui apresentado}} (\"apresentado a alguém\")",
              "e": "Errada — 1ª substituição aceitável (\"esqueci de\"), mas a 2ª está errada: {{negrito|aonde morrem}} — o verbo é \"vão\", não \"morrem\"; e a 3ª está errada: {{negrito|para o qual fui apresentado}} — \"apresentado\" rege \"a\", não \"para\"."
            }
          },
          {
            "id": "Q24-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a {{negrito|1ª substituição}} está em {{negrito|desacordo}} com a norma-padrão ({{negrito|\"esqueci-me\"}}, sem a preposição \"de\").",
            "alternativas": [
              {
                "letra": "a",
                "texto": "esqueci de; onde se dirigiram; que fui apresentado.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "esqueci; onde chegam; o qual fui apresentado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "esqueci-me; onde estão; no qual fui apresentado.",
                "correta": true,
                "glosa": "1ª substituição errada: \"esqueci-me\" (sem \"de\")."
              },
              {
                "letra": "d",
                "texto": "esqueci-me de; aonde vão; a que fui apresentado.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "esqueci de; aonde morrem; para o qual fui apresentado.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa com a 1ª substituição {{negrito|sem a preposição \"de\"}} — só uma alternativa traz \"esqueci-me\" (com pronome, sem \"de\").",
            "porquePorAlternativa": {
              "a": "Errada — a 1ª substituição traz \"de\" (\"esqueci de\")",
              "b": "Errada — a 1ª substituição não traz o pronome (\"esqueci\")",
              "c": "Certa — {{negrito|esqueci-me}}: \"esquecer-se\" rege \"de\" (\"esqueci-me de dizer\")",
              "d": "Errada — a 1ª substituição está certa (\"esqueci-me de\")",
              "e": "Errada — a 1ª substituição traz \"de\" (\"esqueci de\")."
            }
          },
          {
            "id": "Q24-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a {{negrito|3ª substituição}} está em {{negrito|desacordo}} com a norma-padrão ({{negrito|\"para o qual\"}}, pois \"apresentado\" rege a preposição {{negrito|\"a\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "esqueci de; onde se dirigiram; que fui apresentado.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "esqueci; onde chegam; o qual fui apresentado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "esqueci-me; onde estão; no qual fui apresentado.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "esqueci-me de; aonde vão; a que fui apresentado.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "esqueci de; aonde morrem; para o qual fui apresentado.",
                "correta": true,
                "glosa": "3ª substituição errada: \"para o qual\" (o certo é \"a que fui apresentado\")."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a alternativa com a 3ª substituição {{negrito|\"para o qual\"}} — só uma alternativa traz essa preposição.",
            "porquePorAlternativa": {
              "a": "Errada — a 3ª substituição é \"que fui apresentado\" (falta o \"a\", mas não é \"para o qual\")",
              "b": "Errada — a 3ª substituição é \"o qual fui apresentado\"",
              "c": "Errada — a 3ª substituição é \"no qual fui apresentado\"",
              "d": "Errada — a 3ª substituição está certa (\"a que fui apresentado\")",
              "e": "Certa — {{negrito|para o qual}}: \"apresentado\" rege a preposição \"a\" (\"a que fui apresentado\"), não \"para\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "titulo": "Colocação pronominal — Contador 2025 + ARSESP 2025",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Próclise obrigatória — a palavra atrativa",
        "artigo": "",
        "titulo": "",
        "texto": "Após palavra atrativa, o pronome vai {{negrito|antes}} do verbo (próclise): após {{negrito|negação}} (\"não\"), após {{negrito|conjunção subordinativa}} (\"que\"), após {{negrito|pronome relativo}} (\"quem\"), após {{negrito|advérbio}}.",
        "chaves": "{{negrito|que a transportasse}} (não \"transportasse-a\"); {{negrito|não o deixou}} (não \"deixou-o\"); {{negrito|quem os cria}} (não \"quem cria-os\"); {{negrito|não as têm citado}} (não \"não têm citado-as\")."
      },
      {
        "lei": "Mesóclise — o futuro do presente",
        "artigo": "",
        "titulo": "",
        "texto": "No futuro do presente (e no futuro do pretérito), sem palavra atrativa, o pronome vai {{negrito|no meio}} do verbo (mesóclise): {{negrito|celebrar-se-ão}}, {{negrito|retomá-lo-á}}. A ênclise depois do futuro (\"celebrarão-se\", \"retomará-o\") está errada. A próclise antes do futuro (\"o retomará\", \"se celebrarão\") também é correta.",
        "chaves": "{{negrito|celebrarão-se}} está errado (o certo é {{negrito|celebrar-se-ão}} ou {{negrito|se celebrarão}}); {{negrito|o retomará}} está certo (próclise antes do futuro)."
      },
      {
        "lei": "Ênclise — a regra geral",
        "artigo": "",
        "titulo": "",
        "texto": "Sem fator de próclise, o pronome vai {{negrito|depois}} do verbo (ênclise): {{negrito|torna-a}}, {{negrito|alimentá-lo}}.",
        "chaves": "{{negrito|torna-a}} está certo (sem fator de próclise); {{negrito|alimentá-lo}} está certo (infinitivo + ênclise)."
      },
      {
        "lei": "Nunca iniciar frase com pronome átono",
        "artigo": "",
        "titulo": "",
        "texto": "Não se inicia frase com pronome oblíquo átono: {{negrito|Me esqueceu}} está errado."
      },
      {
        "lei": "A forma do pronome — lo",
        "artigo": "",
        "titulo": "",
        "texto": "Após verbo terminado em {{negrito|-r, -s, -z}}: o pronome é {{negrito|-lo / -la}} (\"fazê-{{negrito|lo}}\", \"torná-{{negrito|lo}}\", \"alimentá-{{negrito|lo}}\"). Após verbo terminado em {{negrito|-m, -ão, -õe}}: o pronome é {{negrito|-no / -na}} (\"armazenam-{{negrito|nos}}\", não \"armazenam-os\"). {{negrito|Lhe}} = objeto indireto (\"dar-{{negrito|lhe}}\", \"garantir-{{negrito|lhe}}\"); {{negrito|o / a}} = objeto direto (\"fê-{{negrito|la}}\", \"imitá-{{negrito|los}}\" — \"imitar\" é transitivo direto e pede \"os\", não \"lhes\").",
        "chaves": "{{negrito|armazenam-os}} está errado (o certo é {{negrito|armazenam-nos}}); {{negrito|lhes imitam}} está errado (\"imitar\" pede {{negrito|os}})."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Com palavra atrativa, próclise obrigatória; no futuro, mesóclise ou próclise; sem fator de próclise, ênclise; nunca comece a frase com pronome átono."
      }
    ],
    "insight": "Na colocação, a banca trocou a {{negrito|posição}} do pronome (ou o pronome): procure primeiro a {{negrito|palavra atrativa}} — negação, \"que\", relativo —; se houver, a próclise é obrigatória e a ênclise cai. No futuro, o pronome não vai depois do verbo: é mesóclise (\"celebrar-se-ão\") ou próclise (\"se celebrarão\").",
    "questoes": [
      {
        "id": "Q25",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP Contador Judiciário, Q12 — Qconcursos Q3777329; gabarito oficial VUNESP, Versão 1 (Edital DEJESP 17/12/2025): A. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q25",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: o mesmo \"Memorial de Aires\" da Q23 — ver Par 12.]\nA colocação pronominal está de acordo com a norma-padrão em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rita não disse mais sobre aquele assunto, mas provavelmente o retomará em outras conversas.",
                "correta": true,
                "glosa": "próclise correta antes do futuro do presente (\"o retomará\")."
              },
              {
                "letra": "b",
                "texto": "Celebrarão-se daqui a dez ou quinze dias as bodas de prata do casal Aguiar, conhecido de Rita.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Minha mulher está enterrada em Viena, e Rita sugeriu que transportasse-a para o nosso jazigo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Me esqueceu dizer a parte relativa a minha mulher, na conversa de anteontem que tive com Rita.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O marido da viúva Noronha estava em Lisboa, onde falecera, e ela não deixou-o enterrado lá.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Certa — próclise correta: {{negrito|o retomará}} — sem palavra atrativa, a próclise antes do futuro do presente é aceita (a mesóclise \"retomá-lo-á\" também seria correta; a ênclise \"retomará-o\" seria erro)",
              "b": "Errada — colocação errada: {{negrito|celebrarão-se}} — no futuro do presente o pronome não vai depois do verbo; o certo é a mesóclise {{negrito|celebrar-se-ão}} ou a próclise {{negrito|se celebrarão}}",
              "c": "Errada — colocação errada: com {{negrito|que}} (conjunção subordinativa), o pronome deve vir antes do verbo: {{negrito|que a transportasse}}, não \"transportasse-a\"",
              "d": "Errada — colocação errada: não se inicia frase com pronome oblíquo átono: {{negrito|Me esqueceu}} está errado",
              "e": "Errada — colocação errada: com a negação ({{negrito|não}}), o pronome deve vir antes do verbo: {{negrito|não o deixou}}, não \"deixou-o\"."
            }
          },
          {
            "id": "Q25-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a colocação pronominal está em {{negrito|desacordo}} com a norma-padrão por usar {{negrito|ênclise no futuro do presente}} ({{negrito|\"celebrarão-se\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rita não disse mais sobre aquele assunto, mas provavelmente o retomará em outras conversas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Celebrarão-se daqui a dez ou quinze dias as bodas de prata do casal Aguiar, conhecido de Rita.",
                "correta": true,
                "glosa": "ênclise errada no futuro do presente (o certo é \"celebrar-se-ão\" ou \"se celebrarão\")."
              },
              {
                "letra": "c",
                "texto": "Minha mulher está enterrada em Viena, e Rita sugeriu que transportasse-a para o nosso jazigo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Me esqueceu dizer a parte relativa a minha mulher, na conversa de anteontem que tive com Rita.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O marido da viúva Noronha estava em Lisboa, onde falecera, e ela não deixou-o enterrado lá.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa com {{negrito|ênclise no futuro do presente}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Errada — não há ênclise no futuro: \"o retomará\" é próclise, correta",
              "b": "Certa — {{negrito|celebrarão-se}}: no futuro do presente o pronome não vai depois do verbo",
              "c": "Errada — o erro aqui é outro: ênclise após \"que\" (\"transportasse-a\")",
              "d": "Errada — o erro aqui é outro: frase iniciada com pronome átono (\"Me esqueceu\")",
              "e": "Errada — o erro aqui é outro: ênclise após negação (\"não deixou-o\")."
            }
          },
          {
            "id": "Q25-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a colocação pronominal está em {{negrito|desacordo}} com a norma-padrão por {{negrito|iniciar a frase com pronome oblíquo átono}} ({{negrito|\"Me esqueceu\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rita não disse mais sobre aquele assunto, mas provavelmente o retomará em outras conversas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Celebrarão-se daqui a dez ou quinze dias as bodas de prata do casal Aguiar, conhecido de Rita.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Minha mulher está enterrada em Viena, e Rita sugeriu que transportasse-a para o nosso jazigo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Me esqueceu dizer a parte relativa a minha mulher, na conversa de anteontem que tive com Rita.",
                "correta": true,
                "glosa": "frase iniciada com pronome átono (\"Me esqueceu\")."
              },
              {
                "letra": "e",
                "texto": "O marido da viúva Noronha estava em Lisboa, onde falecera, e ela não deixou-o enterrado lá.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa que {{negrito|inicia a frase com pronome oblíquo átono}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Errada — a frase não começa com pronome (\"Rita não disse...\")",
              "b": "Errada — a frase não começa com pronome (\"Celebrarão-se...\" começa com o verbo)",
              "c": "Errada — a frase não começa com pronome (\"Minha mulher está...\")",
              "d": "Certa — {{negrito|Me esqueceu}}: não se inicia frase com pronome oblíquo átono",
              "e": "Errada — a frase não começa com pronome (\"O marido da viúva...\")."
            }
          }
        ]
      },
      {
        "id": "Q26",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP — Analista de Suporte à Regulação, Q07 — Qconcursos Q3787235; gabarito oficial VUNESP, Versão 1 (DOE 23/12/2025; mantido após recursos): C. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q26",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: \"Treinamento da IA, direitos autorais e regulação\", Rony Vainzof, www.estadao.com.br, 21.10.2025 — questões 03 a 07 da prova.]\nO desenvolvimento da Inteligência Artificial Generativa (IAG) depende do treinamento de vastos conjuntos de informações para que o modelo aprenda sobre linguagem, padrões e conhecimento geral. Esses dados podem incluir textos, imagens ou vídeos, os quais frequentemente são protegidos por direitos autorais.\nSe, por um lado, a criatividade e o conteúdo humano precisam ser preservados e recompensados, por outro, regras rígidas de direitos autorais para o treinamento da IAG podem trazer efeitos colaterais preocupantes, tais como: custos proibitivos para empresas de pequeno porte, aumentando a vantagem competitiva das grandes empresas; fuga de centros de IA para países mais permissivos; menor precisão diante da menor quantidade de dados; e repressão da pesquisa aberta e concentração de inovação em ambientes fechados.\nO conteúdo, enquanto obra passível de proteção, é utilizado somente como insumo técnico para ensinar o modelo sobre as relações estatísticas entre os seus elementos. Embora esses vetores não reproduzam diretamente a obra original e os modelos não armazenem os dados como um banco de referência consultável, eles podem carregar sua estrutura em forma matemática, o que poderia levar à conclusão de que, a partir disso, seria possível reconstruir o conteúdo protegido.\nDiferentemente de um livro digital ou de uma música arquivada, esses sistemas não guardam cada obra de forma individual, mas extraem padrões estatísticos gerais a partir do conjunto de uma grande massa toda. A memorização de trechos específicos pode ocorrer, mas em pequena escala.\nEm geral, o modelo generaliza e o impacto de cada obra isolada se dilui dentro da massa de dados, não havendo como rastrear a contribuição unitária. Isso torna inadequado tratar o treinamento desses modelos como se fosse equivalente ao uso individualizado de uma obra musical, jornalística ou literária.\nNo Brasil, há fundamentos jurídicos que permitem a aplicação do \"uso justo\", conforme entendimentos do Superior Tribunal de Justiça (STJ) sobre a Lei de Direitos Autorais, quando: se tratar de situação especial; não prejudicar a exploração normal da obra; e não causar dano injustificado aos interesses do autor.\nEm geral, no caso do \"treinamento justo\", os argumentos são: os dados são utilizados apenas como insumos técnicos, para ensinar padrões estatísticos, e não para copiar as obras originais; o aprendizado de máquina é comparável ao processo humano de indução e generalização; e a responsabilização deve ser aplicada em relação aos resultados produzidos que violem direitos autorais.\nOu seja, o tema é desafiador e de alta complexidade, sob a perspectiva técnica e jurídica. A tensão entre garantir a remuneração e o reconhecimento dos criadores, por um lado, e não inviabilizar a inovação tecnológica, por outro, exige abordagem regulatória cuidadosa, proporcional e tecnologicamente embasada.\n(Rony Vainzof. Treinamento da IA, direitos autorais e regulação. www.estadao.com.br, 21.10.2025. Adaptado)\nEstá em conformidade com a norma-padrão de emprego e colocação pronominal a frase:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A capacidade dos modelos de IA de gerar conteúdos novos é objeto de questionamento de quem cria-os de maneira autoral.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Obras originais têm sido usadas para alimentar modelos de IA, mas estes não têm citado-as devidamente.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O conteúdo está sujeito à proteção de direitos autorais e é utilizado pelo desenvolvedor do modelo para alimentá-lo.",
                "correta": true,
                "glosa": "ênclise correta em \"alimentá-lo\": não há palavra atrativa e o infinitivo admite o pronome enclítico, com a forma \"lo\" após o \"r\" final."
              },
              {
                "letra": "d",
                "texto": "Os modelos, por fim, não reproduzem integralmente conteúdos protegidos por direito autoral, mas lhes imitam.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os dados das obras são acessíveis pelos modelos e estes armazenam-os com uma estrutura matemática.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — colocação errada: com o pronome relativo {{negrito|quem}} há atração para a próclise ({{negrito|quem os cria}}), não a ênclise",
              "b": "Errada — colocação errada: com a locução verbal precedida de {{negrito|não}}, há atração para a próclise ({{negrito|não as têm citado}}), não a ênclise no verbo auxiliar",
              "c": "Certa — a ênclise em {{negrito|alimentá-lo}} está correta: não há palavra atrativa e o infinitivo admite o pronome enclítico, com a forma \"lo\" após o \"r\" final",
              "d": "Errada — pronome errado: o verbo {{negrito|imitar}} é transitivo direto e exige {{negrito|os}}, não \"lhes\" (pronome de objeto indireto)",
              "e": "Errada — forma do pronome errada: verbos terminados em {{negrito|-m}} ligam-se ao pronome com {{negrito|-no(s)}}: o certo é {{negrito|armazenam-nos}}, não \"armazenam-os\"."
            }
          },
          {
            "id": "Q26-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a colocação pronominal está em {{negrito|desacordo}} com a norma-padrão por usar {{negrito|ênclise após pronome relativo}} ({{negrito|\"quem cria-os\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A capacidade dos modelos de IA de gerar conteúdos novos é objeto de questionamento de quem cria-os de maneira autoral.",
                "correta": true,
                "glosa": "ênclise errada após o relativo \"quem\" (o certo é \"quem os cria\")."
              },
              {
                "letra": "b",
                "texto": "Obras originais têm sido usadas para alimentar modelos de IA, mas estes não têm citado-as devidamente.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O conteúdo está sujeito à proteção de direitos autorais e é utilizado pelo desenvolvedor do modelo para alimentá-lo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os modelos, por fim, não reproduzem integralmente conteúdos protegidos por direito autoral, mas lhes imitam.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os dados das obras são acessíveis pelos modelos e estes armazenam-os com uma estrutura matemática.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com {{negrito|ênclise após pronome relativo}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|quem cria-os}}: o pronome relativo \"quem\" atrai a próclise (\"quem os cria\")",
              "b": "Errada — o erro aqui é outro: ênclise após negação (\"não têm citado-as\")",
              "c": "Errada — não há erro: \"alimentá-lo\" está certo (ênclise sem palavra atrativa)",
              "d": "Errada — o erro aqui é outro: pronome errado (\"lhes imitam\" — \"imitar\" pede \"os\")",
              "e": "Errada — o erro aqui é outro: forma do pronome errada (\"armazenam-os\" — o certo é \"armazenam-nos\")."
            }
          },
          {
            "id": "Q26-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a colocação pronominal está em {{negrito|desacordo}} com a norma-padrão por usar {{negrito|ênclise após negação}} ({{negrito|\"não têm citado-as\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A capacidade dos modelos de IA de gerar conteúdos novos é objeto de questionamento de quem cria-os de maneira autoral.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Obras originais têm sido usadas para alimentar modelos de IA, mas estes não têm citado-as devidamente.",
                "correta": true,
                "glosa": "ênclise errada após a negação \"não\" (o certo é \"não as têm citado\")."
              },
              {
                "letra": "c",
                "texto": "O conteúdo está sujeito à proteção de direitos autorais e é utilizado pelo desenvolvedor do modelo para alimentá-lo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os modelos, por fim, não reproduzem integralmente conteúdos protegidos por direito autoral, mas lhes imitam.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os dados das obras são acessíveis pelos modelos e estes armazenam-os com uma estrutura matemática.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa com {{negrito|ênclise após negação}} — só uma alternativa tem esse erro.",
            "porquePorAlternativa": {
              "a": "Errada — o erro aqui é outro: ênclise após pronome relativo (\"quem cria-os\")",
              "b": "Certa — {{negrito|não têm citado-as}}: a negação \"não\" atrai a próclise (\"não as têm citado\")",
              "c": "Errada — não há erro: \"alimentá-lo\" está certo (ênclise sem palavra atrativa)",
              "d": "Errada — o erro aqui é outro: pronome errado (\"lhes imitam\" — \"imitar\" pede \"os\")",
              "e": "Errada — o erro aqui é outro: forma do pronome errada (\"armazenam-os\" — o certo é \"armazenam-nos\")."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "titulo": "Concordância verbal e nominal — ARSESP 2025 + Paulínia 2025",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Concordância verbal — o verbo concorda com o sujeito",
        "artigo": "",
        "titulo": "",
        "texto": "O verbo concorda com o sujeito em número e pessoa: {{negrito|a vastidão ... é ... garante}} (singular); {{negrito|uma legislação ... a forçaria}} (singular); {{negrito|um autor ... não deverá}} (singular); {{negrito|os mais pobres têm ... lhes faltam}} (plural); {{negrito|os brasileiros consideram}} (plural).",
        "chaves": "{{negrito|uma legislação ... as forçariam}} está errado (o certo é {{negrito|a forçaria}}); {{negrito|um autor ... não deverão receber}} está errado (o certo é {{negrito|não deverá receber}}); {{negrito|os brasileiros considera}} está errado (o certo é {{negrito|consideram}})."
      },
      {
        "lei": "Concordância nominal — o adjetivo concorda com o substantivo",
        "artigo": "",
        "titulo": "",
        "texto": "O adjetivo e o particípio concordam com o substantivo em gênero e número: {{negrito|Não está descartada a possibilidade}} (feminino); {{negrito|treinamento adicional}} (singular).",
        "chaves": "{{negrito|Não está descartado a possibilidade}} está errado (o certo é {{negrito|descartada}}); {{negrito|Uma das ideias corrente}} está errado (o certo é {{negrito|correntes}})."
      },
      {
        "lei": "\"Haver\" impessoal — não vai para o plural",
        "artigo": "",
        "titulo": "",
        "texto": "No sentido de \"existir\", o verbo {{negrito|haver}} é impessoal e não vai para o plural: {{negrito|haja}} menos desigualdades (não \"hajam\").",
        "chaves": "{{negrito|hajam menos desigualdades}} está errado (o certo é {{negrito|haja}})."
      },
      {
        "lei": "Voz passiva sintética — o \"se\" apassivador concorda",
        "artigo": "",
        "titulo": "",
        "texto": "Com o \"se\" apassivador, o verbo concorda com o sujeito: {{negrito|Buscam-se meios}} (não \"Busca-se meios\"); {{negrito|Perpetuam-se graves problemas}} (não \"Perpetua-se graves problemas\").",
        "chaves": "{{negrito|Busca-se meios}} está errado (o certo é {{negrito|Buscam-se meios}}); {{negrito|Perpetua-se graves problemas}} está errado (o certo é {{negrito|Perpetuam-se}})."
      },
      {
        "lei": "\"Ocorrer\" — concorda com o sujeito",
        "artigo": "",
        "titulo": "",
        "texto": "{{negrito|Ocorrem as desigualdades}} (plural), não \"ocorre as desigualdades\"."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Confira o verbo com o sujeito, um de cada vez: buscam-se meios, perpetuam-se problemas e haja, nunca hajam."
      }
    ],
    "insight": "Na concordância, a banca trocou UM número (singular por plural) ou UM gênero (masculino por feminino): localize o sujeito e confira o verbo com ele, um de cada vez. O erro mais escondido é o do {{negrito|\"se\" apassivador}} (\"Busca-se meios\", \"Perpetua-se graves problemas\") e o do {{negrito|\"haver\"}} (\"hajam\").",
    "questoes": [
      {
        "id": "Q27",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP — Analista de Suporte à Regulação, Q05 — Qconcursos Q3787233; gabarito oficial VUNESP, Versão 1 (DOE 23/12/2025; mantido após recursos): B. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q27",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: o mesmo texto sobre Inteligência Artificial Generativa (IAG) da Q26 — ver Par 13.]\n\nEstá em conformidade com o que se afirma no texto e com a norma-padrão de concordância verbal e nominal a frase:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Busca-se no Brasil meios para se chegar a uma legislação que contemple, além do \"uso justo\", o \"treinamento justo\" dos sistemas de IA.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A vastidão dos conjuntos de informações que alimentam a IA é o que garante o funcionamento desses sistemas conforme o que se espera deles.",
                "correta": true,
                "glosa": "a frase está de acordo com o texto (os vastos conjuntos de informações alimentam o treinamento da IAG) e a concordância está correta: o sujeito \"a vastidão\" (singular) concorda com \"é\" e \"garante\"."
              },
              {
                "letra": "c",
                "texto": "Não está descartado a possibilidade de que uma IA guarde excertos particulares de uma obra, mas isso ocorre numa proporção ínfima.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Uma legislação mais rigorosa aplicada sobre empresas desenvolvedoras de IA as forçariam a mudar para um país onde as condições fossem mais favoráveis.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Um autor cujas obras foram utilizadas para treinar sistemas de IA não deverão receber compensações, a menos que consigam provar o uso.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede conformidade com o texto {{negrito|E}} com a concordância — a frase tem de passar nos dois testes.",
            "porquePorAlternativa": {
              "a": "Errada — concordância errada: com o \"se\" apassivador, o verbo concorda com o sujeito \"meios\" (plural): o certo é {{negrito|Buscam-se meios}}, não \"Busca-se meios\"",
              "b": "Certa — conforme o texto (os vastos conjuntos de informações alimentam o treinamento da IAG) e com a concordância correta: o sujeito {{negrito|a vastidão}} (singular) concorda com {{negrito|é}} e {{negrito|garante}}",
              "c": "Errada — concordância nominal errada: o particípio concorda com \"possibilidade\" (feminino): o certo é {{negrito|Não está descartada a possibilidade}}",
              "d": "Errada — concordância verbal errada: o sujeito é {{negrito|uma legislação}} (singular), de modo que o certo seria {{negrito|a forçaria}}, não \"as forçariam\"",
              "e": "Errada — concordância verbal errada: o sujeito é {{negrito|um autor}} (singular), de modo que o certo seria {{negrito|não deverá receber}}, não \"não deverão receber\"."
            }
          },
          {
            "id": "Q27-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que há erro de {{negrito|concordância NOMINAL}} ({{negrito|\"Não está descartado a possibilidade\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Busca-se no Brasil meios para se chegar a uma legislação que contemple, além do \"uso justo\", o \"treinamento justo\" dos sistemas de IA.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A vastidão dos conjuntos de informações que alimentam a IA é o que garante o funcionamento desses sistemas conforme o que se espera deles.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não está descartado a possibilidade de que uma IA guarde excertos particulares de uma obra, mas isso ocorre numa proporção ínfima.",
                "correta": true,
                "glosa": "concordância nominal errada: \"descartado\" (masculino) com \"possibilidade\" (feminino)."
              },
              {
                "letra": "d",
                "texto": "Uma legislação mais rigorosa aplicada sobre empresas desenvolvedoras de IA as forçariam a mudar para um país onde as condições fossem mais favoráveis.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Um autor cujas obras foram utilizadas para treinar sistemas de IA não deverão receber compensações, a menos que consigam provar o uso.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa com erro de concordância {{negrito|nominal}} — só uma alternativa erra no gênero do particípio.",
            "porquePorAlternativa": {
              "a": "Errada — o erro aqui é de concordância {{negrito|verbal}} (\"Busca-se meios\" — o certo é \"Buscam-se\")",
              "b": "Errada — não há erro de concordância: \"a vastidão ... é ... garante\" está certo",
              "c": "Certa — {{negrito|Não está descartado a possibilidade}}: o particípio \"descartado\" (masculino) não concorda com \"possibilidade\" (feminino) — o certo é {{negrito|descartada}}",
              "d": "Errada — o erro aqui é de concordância {{negrito|verbal}} (\"as forçariam\" — o certo é \"a forçaria\")",
              "e": "Errada — o erro aqui é de concordância {{negrito|verbal}} (\"não deverão receber\" — o certo é \"não deverá receber\")."
            }
          },
          {
            "id": "Q27-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que há erro de {{negrito|concordância VERBAL}} com sujeito singular ({{negrito|\"Uma legislação mais rigorosa ... as forçariam\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Busca-se no Brasil meios para se chegar a uma legislação que contemple, além do \"uso justo\", o \"treinamento justo\" dos sistemas de IA.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A vastidão dos conjuntos de informações que alimentam a IA é o que garante o funcionamento desses sistemas conforme o que se espera deles.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não está descartado a possibilidade de que uma IA guarde excertos particulares de uma obra, mas isso ocorre numa proporção ínfima.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Uma legislação mais rigorosa aplicada sobre empresas desenvolvedoras de IA as forçariam a mudar para um país onde as condições fossem mais favoráveis.",
                "correta": true,
                "glosa": "concordância verbal errada: sujeito singular (\"uma legislação\") com verbo no plural (\"forçariam\")."
              },
              {
                "letra": "e",
                "texto": "Um autor cujas obras foram utilizadas para treinar sistemas de IA não deverão receber compensações, a menos que consigam provar o uso.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa com erro de concordância verbal no sujeito {{negrito|\"uma legislação\"}} — só uma alternativa tem esse sujeito.",
            "porquePorAlternativa": {
              "a": "Errada — o erro aqui é outro: \"Busca-se meios\" (o certo é \"Buscam-se\")",
              "b": "Errada — não há erro de concordância: \"a vastidão ... é ... garante\" está certo",
              "c": "Errada — o erro aqui é de concordância {{negrito|nominal}} (\"descartado a possibilidade\")",
              "d": "Certa — {{negrito|as forçariam}}: o sujeito é {{negrito|uma legislação}} (singular) — o certo é {{negrito|a forçaria}}",
              "e": "Errada — o erro é de concordância verbal, mas com outro sujeito (\"um autor ... não deverão\" — o certo é \"não deverá\")."
            }
          }
        ]
      },
      {
        "id": "Q28",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Paulínia — Analista de Procuradoria, Q09 — Qconcursos Q3775134; gabarito oficial VUNESP (portal da Prefeitura de Paulínia, item 17, 16/12/2025): A. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q28",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: \"A reprodução da desigualdade\" — texto base das questões 02 a 10 da prova; transcrito na questão 02.]\nA concordância verbal está em conformidade com a norma-padrão em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os mais pobres têm desvantagens na carreira, pois lhes faltam condições financeiras para recusar emprego ruim.",
                "correta": true,
                "glosa": "\"Os mais pobres têm desvantagens\" e \"lhes faltam condições\" concordam corretamente com os sujeitos no plural."
              },
              {
                "letra": "b",
                "texto": "Como são persistentes, os brasileiros considera os dilemas sociais, econômicos e políticos como naturais, embora anormais.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É necessária a educação de qualidade para as pessoas, para que hajam menos desigualdades e para que a sociedade avance.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Perpetua-se graves problemas na sociedade com a carência de uma educação de qualidade para melhorar a vida das pessoas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Uma das ideias corrente é que ocorre as desigualdades na sociedade por causa de um sistema educacional de baixa qualidade.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Certa — concordância correta: {{negrito|Os mais pobres têm}} (sujeito plural, verbo plural) e {{negrito|lhes faltam condições}} (sujeito \"condições\", plural)",
              "b": "Errada — concordância verbal errada: o sujeito é {{negrito|os brasileiros}} (plural), de modo que o certo seria {{negrito|consideram}}, não \"considera\"",
              "c": "Errada — concordância errada: o verbo {{negrito|haver}}, no sentido de \"existir\", é impessoal e não vai para o plural — o certo é {{negrito|haja}} menos desigualdades, não \"hajam\"",
              "d": "Errada — concordância errada: com o \"se\" apassivador, o verbo concorda com o sujeito \"graves problemas\" (plural) — o certo é {{negrito|Perpetuam-se}} graves problemas, não \"Perpetua-se\"",
              "e": "Errada — dois erros de concordância: {{negrito|Uma das ideias corrente}} (o certo é \"correntes\", no plural) e {{negrito|ocorre as desigualdades}} (o certo é {{negrito|ocorrem}} as desigualdades)."
            }
          },
          {
            "id": "Q28-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que há erro de concordância com o verbo {{negrito|\"haver\"}} ({{negrito|\"hajam menos desigualdades\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os mais pobres têm desvantagens na carreira, pois lhes faltam condições financeiras para recusar emprego ruim.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Como são persistentes, os brasileiros considera os dilemas sociais, econômicos e políticos como naturais, embora anormais.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É necessária a educação de qualidade para as pessoas, para que hajam menos desigualdades e para que a sociedade avance.",
                "correta": true,
                "glosa": "\"haver\" impessoal no plural (\"hajam\") — o certo é \"haja\"."
              },
              {
                "letra": "d",
                "texto": "Perpetua-se graves problemas na sociedade com a carência de uma educação de qualidade para melhorar a vida das pessoas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Uma das ideias corrente é que ocorre as desigualdades na sociedade por causa de um sistema educacional de baixa qualidade.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa com o erro {{negrito|\"hajam\"}} — só uma alternativa traz o verbo \"haver\" no plural.",
            "porquePorAlternativa": {
              "a": "Errada — não há \"haver\": \"têm\" e \"faltam\" estão certos",
              "b": "Errada — o erro aqui é outro: \"os brasileiros considera\" (o certo é \"consideram\")",
              "c": "Certa — {{negrito|hajam}}: o verbo \"haver\", no sentido de \"existir\", é impessoal — o certo é {{negrito|haja}} menos desigualdades",
              "d": "Errada — o erro aqui é outro: \"Perpetua-se graves problemas\" (o certo é \"Perpetuam-se\")",
              "e": "Errada — o erro aqui é outro: \"Uma das ideias corrente\" e \"ocorre as desigualdades\"."
            }
          },
          {
            "id": "Q28-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que há erro de concordância na {{negrito|voz passiva sintética}} ({{negrito|\"Perpetua-se graves problemas\"}}).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os mais pobres têm desvantagens na carreira, pois lhes faltam condições financeiras para recusar emprego ruim.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Como são persistentes, os brasileiros considera os dilemas sociais, econômicos e políticos como naturais, embora anormais.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É necessária a educação de qualidade para as pessoas, para que hajam menos desigualdades e para que a sociedade avance.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Perpetua-se graves problemas na sociedade com a carência de uma educação de qualidade para melhorar a vida das pessoas.",
                "correta": true,
                "glosa": "voz passiva sintética sem concordância: \"Perpetua-se\" (singular) com \"graves problemas\" (plural)."
              },
              {
                "letra": "e",
                "texto": "Uma das ideias corrente é que ocorre as desigualdades na sociedade por causa de um sistema educacional de baixa qualidade.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa com o erro na {{negrito|voz passiva sintética}} — só uma alternativa traz o \"se\" apassivador sem concordância.",
            "porquePorAlternativa": {
              "a": "Errada — não há voz passiva sintética: \"têm\" e \"faltam\" estão certos",
              "b": "Errada — o erro aqui é outro: \"os brasileiros considera\" (o certo é \"consideram\")",
              "c": "Errada — o erro aqui é outro: \"hajam\" (o certo é \"haja\")",
              "d": "Certa — {{negrito|Perpetua-se graves problemas}}: com o \"se\" apassivador, o verbo concorda com o sujeito \"graves problemas\" (plural) — o certo é {{negrito|Perpetuam-se}}",
              "e": "Errada — não há voz passiva sintética: os erros são \"Uma das ideias corrente\" e \"ocorre as desigualdades\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "titulo": "Pontuação: dois-pontos e vírgula — Contador 2025 + ARSESP 2025",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Dois-pontos — o que vem depois é a chave",
        "artigo": "",
        "titulo": "",
        "texto": "Os dois-pontos introduzem o que foi anunciado antes: {{negrito|explicação}}, {{negrito|detalhamento}}, {{negrito|enumeração}} ou {{negrito|citação}}.",
        "chaves": "\"É preciso combinar três dimensões. Primeiro, defesa ativa: interceptar... Segundo, apoio ampliado à Ucrânia: ... Terceiro, clareza estratégica: ...\" — os dois-pontos introduzem o {{negrito|detalhamento}} das três dimensões; \"O premiê polonês, Donald Tusk, alertou: 'Foi o momento mais próximo de um conflito aberto...'\" — os dois-pontos introduzem uma {{negrito|citação}}; \"Mas a escala, a origem e o momento ... não deixam dúvidas: foi uma operação de sondagem.\" — os dois-pontos introduzem a {{negrito|síntese}} (a conclusão) das informações anteriores."
      },
      {
        "lei": "Vírgula — elipse do verbo",
        "artigo": "",
        "titulo": "",
        "texto": "A vírgula marca a {{negrito|omissão (elipse)}} do verbo: \"Há quem prefira buscar para si mesmo as coisas celestiais; {{negrito|outros, [buscam] as infernais}}\" — o verbo \"buscar\" está elíptico depois de \"outros\". É o mesmo motivo da vírgula no 1º quadro da tira (Malvados #846).",
        "chaves": "a vírgula de \"outros, as infernais\" marca a elipse do verbo \"buscar\"."
      },
      {
        "lei": "Vírgula — oração deslocada no início da frase",
        "artigo": "",
        "titulo": "",
        "texto": "A vírgula separa a {{negrito|oração subordinada adverbial deslocada}} no início da frase: \"{{negrito|Sem estar preparado para o pior,}} não se pode desejar o calor impossível.\"",
        "chaves": "oração adverbial no início da frase pede vírgula depois dela."
      },
      {
        "lei": "Vírgula — adjunto adverbial deslocado",
        "artigo": "",
        "titulo": "",
        "texto": "A vírgula separa o {{negrito|adjunto adverbial}} deslocado no início da frase: \"{{negrito|Em situações de desespero,}} as pessoas podem tomar medidas extremas.\""
      },
      {
        "lei": "Vírgula — oração coordenada explicativa (\"pois\")",
        "artigo": "",
        "titulo": "",
        "texto": "A vírgula separa a oração coordenada explicativa introduzida por {{negrito|pois}}: \"A ausência de uma figura materna gera uma busca{{negrito|, pois}} fica um espaço vazio.\""
      },
      {
        "lei": "Vírgula — enumeração",
        "artigo": "",
        "titulo": "",
        "texto": "A vírgula separa os termos de uma {{negrito|enumeração}}: \"O diabo é conhecido como aquele que garante a dor{{negrito|,}} o sofrimento e a tentação.\""
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Pergunte o que vem depois dos dois-pontos e o que a vírgula separa: síntese resume, citação reproduz e detalhamento explica."
      }
    ],
    "insight": "Na pontuação, a banca trocou a {{negrito|função}} do sinal: pergunte o que vem depois dos dois-pontos (detalhamento, citação ou síntese) e o que a vírgula está separando (elipse do verbo, oração deslocada, \"pois\", enumeração). {{negrito|Síntese, retificação e citação não são a mesma coisa}} — a síntese resume o que veio antes; a citação reproduz a fala de alguém; o detalhamento explica o que foi anunciado.",
    "questoes": [
      {
        "id": "Q29",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP Contador Judiciário, Q05 — Qconcursos Q3777322; gabarito oficial VUNESP, Versão 1 (Edital DEJESP 17/12/2025): D. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q29",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: o mesmo editorial \"Choque de realidade na Polônia\" da Q22 — ver Par 11.]\n\nNo 3º parágrafo do texto, o sinal de dois-pontos é empregado três vezes para introduzir",
            "alternativas": [
              {
                "letra": "a",
                "texto": "síntese baseada nas informações anteriores.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "retificação das informações anteriores.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "citação, com alusão a informações anteriores.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "detalhamento das informações anteriores.",
                "correta": true,
                "glosa": "depois dos dois-pontos vêm as três dimensões (defesa ativa, apoio à Ucrânia, clareza estratégica) e o conteúdo de cada uma: detalhamento do que foi anunciado."
              },
              {
                "letra": "e",
                "texto": "ênfase a informações opostas às anteriores.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — não é síntese: depois dos dois-pontos não há um resumo do que veio antes, e sim o {{negrito|detalhamento}} das três dimensões anunciadas",
              "b": "Errada — não é retificação: nada é corrigido depois dos dois-pontos",
              "c": "Errada — não é citação: depois dos dois-pontos não há fala reproduzida de alguém",
              "d": "Certa — {{negrito|detalhamento}}: depois dos dois-pontos vêm as três dimensões (defesa ativa, apoio à Ucrânia, clareza estratégica) e o conteúdo de cada uma — o detalhamento do que foi anunciado (\"É preciso combinar três dimensões\")",
              "e": "Errada — não é ênfase a informações opostas: depois dos dois-pontos não há informação contrária às anteriores."
            }
          },
          {
            "id": "Q29-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "No {{negrito|1º parágrafo}} do texto, o sinal de dois-pontos em \"O premiê polonês, Donald Tusk, alertou: 'Foi o momento mais próximo de um conflito aberto desde a 2a Guerra Mundial'.\" é empregado para introduzir",
            "alternativas": [
              {
                "letra": "a",
                "texto": "síntese baseada nas informações anteriores.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "retificação das informações anteriores.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "citação, com alusão a informações anteriores.",
                "correta": true,
                "glosa": "depois dos dois-pontos vem a fala do premiê polonês, reproduzida entre aspas."
              },
              {
                "letra": "d",
                "texto": "detalhamento das informações anteriores.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ênfase a informações opostas às anteriores.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a função dos dois-pontos no {{negrito|1º parágrafo, após \"alertou\"}} — ali os dois-pontos introduzem uma fala.",
            "porquePorAlternativa": {
              "a": "Errada — não é síntese: depois dos dois-pontos não há resumo, e sim a fala reproduzida",
              "b": "Errada — não é retificação: nada é corrigido",
              "c": "Certa — {{negrito|citação}}: depois dos dois-pontos vem a fala do premiê polonês, reproduzida entre aspas (\"Foi o momento mais próximo de um conflito aberto desde a 2a Guerra Mundial\")",
              "d": "Errada — não é detalhamento: os dois-pontos não detalham dimensões anunciadas, introduzem uma citação",
              "e": "Errada — não é ênfase a informações opostas: a fala não contraria as informações anteriores."
            }
          },
          {
            "id": "Q29-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "No {{negrito|2º parágrafo}} do texto, o sinal de dois-pontos em \"Mas a escala, a origem e o momento – às vésperas do exercício Zapad, na Bielorrússia, que tradicionalmente ensaia cenários de guerra contra a Otan – não deixam dúvidas: foi uma operação de sondagem.\" é empregado para introduzir",
            "alternativas": [
              {
                "letra": "a",
                "texto": "síntese baseada nas informações anteriores.",
                "correta": true,
                "glosa": "depois dos dois-pontos vem a conclusão (\"foi uma operação de sondagem\") que resume a escala, a origem e o momento."
              },
              {
                "letra": "b",
                "texto": "retificação das informações anteriores.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "citação, com alusão a informações anteriores.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "detalhamento das informações anteriores.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ênfase a informações opostas às anteriores.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a função dos dois-pontos no {{negrito|2º parágrafo, após \"não deixam dúvidas\"}} — ali os dois-pontos introduzem a conclusão do que foi dito.",
            "porquePorAlternativa": {
              "a": "Certa — {{negrito|síntese}}: \"foi uma operação de sondagem\" resume e conclui as informações anteriores (a escala, a origem e o momento)",
              "b": "Errada — não é retificação: nada é corrigido",
              "c": "Errada — não é citação: não há fala reproduzida",
              "d": "Errada — não é detalhamento: \"foi uma operação de sondagem\" não detalha as informações, conclui-as",
              "e": "Errada — não é ênfase a informações opostas: a conclusão confirma as informações anteriores, não as contraria."
            }
          }
        ]
      },
      {
        "id": "Q30",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP — Analista de Suporte à Regulação, Q01 — Qconcursos Q3787229; gabarito oficial VUNESP, Versão 1 (DOE 23/12/2025; mantido após recursos): por texto, \"Há quem prefira buscar para si mesmo as coisas celestiais; outros, as infernais.\" — letra C na versão do caderno; as versões embaralham as letras. \"Mesma banca, outros cargos.\"",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q30",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: tira de André Dahmer, Malvados #846 — {{negrito|imagem}} na prova; o 1º quadro traz uma vírgula com o mesmo motivo da alternativa correta.]\nLeia a tira a seguir:\n(André Dahmer. Malvados #846. Disponível em: www.malvados.com.br)\nA vírgula no 1o quadro foi empregada pelo mesmo motivo que em:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Sem estar preparado para o pior, não se pode desejar o calor impossível.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A ausência de uma figura materna gera uma busca, pois fica um espaço vazio.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Há quem prefira buscar para si mesmo as coisas celestiais; outros, as infernais.",
                "correta": true,
                "glosa": "a vírgula marca a elipse do verbo \"buscar\" (\"outros, [buscam] as infernais\"), o mesmo motivo da vírgula no 1º quadro da tira."
              },
              {
                "letra": "d",
                "texto": "Em situações de desespero, as pessoas podem tomar medidas extremas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O diabo é conhecido como aquele que garante a dor, o sofrimento e a tentação.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a vírgula aqui separa {{negrito|oração subordinada adverbial deslocada}} no início da frase (\"Sem estar preparado para o pior,\"), não marca elipse do verbo",
              "b": "Errada — a vírgula aqui separa {{negrito|oração coordenada explicativa}} introduzida por \"pois\", não marca elipse do verbo",
              "c": "Certa — a vírgula marca a {{negrito|elipse do verbo}}: \"outros, [buscam] as infernais\" — o verbo \"buscar\" está omitido depois de \"outros\", e é esse o motivo da vírgula no 1º quadro da tira",
              "d": "Errada — a vírgula aqui separa {{negrito|adjunto adverbial deslocado}} no início da frase (\"Em situações de desespero,\"), não marca elipse do verbo",
              "e": "Errada — as vírgulas aqui separam os termos de uma {{negrito|enumeração}} (\"a dor, o sofrimento e a tentação\"), não marcam elipse do verbo."
            }
          },
          {
            "id": "Q30-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a vírgula foi empregada para separar {{negrito|oração coordenada explicativa}} introduzida por {{negrito|\"pois\"}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Sem estar preparado para o pior, não se pode desejar o calor impossível.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A ausência de uma figura materna gera uma busca, pois fica um espaço vazio.",
                "correta": true,
                "glosa": "a vírgula separa a oração explicativa introduzida por \"pois\"."
              },
              {
                "letra": "c",
                "texto": "Há quem prefira buscar para si mesmo as coisas celestiais; outros, as infernais.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Em situações de desespero, as pessoas podem tomar medidas extremas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O diabo é conhecido como aquele que garante a dor, o sofrimento e a tentação.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa com vírgula antes de {{negrito|\"pois\"}} (oração explicativa) — só uma alternativa tem \"pois\".",
            "porquePorAlternativa": {
              "a": "Errada — a vírgula separa oração subordinada adverbial deslocada (\"Sem estar preparado para o pior,\"), não oração com \"pois\"",
              "b": "Certa — a vírgula separa a {{negrito|oração coordenada explicativa}} introduzida por {{negrito|pois}} (\"pois fica um espaço vazio\")",
              "c": "Errada — a vírgula marca elipse do verbo (\"outros, [buscam] as infernais\"), não separa oração com \"pois\"",
              "d": "Errada — a vírgula separa adjunto adverbial deslocado (\"Em situações de desespero,\"), não oração com \"pois\"",
              "e": "Errada — as vírgulas separam enumeração (\"a dor, o sofrimento e a tentação\"), não oração com \"pois\"."
            }
          },
          {
            "id": "Q30-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a vírgula foi empregada para separar {{negrito|oração subordinada adverbial deslocada}} no início da frase.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Sem estar preparado para o pior, não se pode desejar o calor impossível.",
                "correta": true,
                "glosa": "a vírgula separa a oração adverbial deslocada no início da frase."
              },
              {
                "letra": "b",
                "texto": "A ausência de uma figura materna gera uma busca, pois fica um espaço vazio.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Há quem prefira buscar para si mesmo as coisas celestiais; outros, as infernais.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Em situações de desespero, as pessoas podem tomar medidas extremas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O diabo é conhecido como aquele que garante a dor, o sofrimento e a tentação.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa com vírgula após {{negrito|oração subordinada adverbial deslocada no início da frase}} — só uma alternativa traz oração adverbial (a outra com adjunto inicial é a (d), que traz adjunto adverbial, não oração).",
            "porquePorAlternativa": {
              "a": "Certa — a vírgula separa a {{negrito|oração subordinada adverbial}} deslocada (\"Sem estar preparado para o pior,\")",
              "b": "Errada — a vírgula separa oração coordenada explicativa (\"pois\"), não oração adverbial",
              "c": "Errada — a vírgula marca elipse do verbo (\"outros, [buscam] as infernais\")",
              "d": "Errada — a vírgula separa {{negrito|adjunto adverbial}} (\"Em situações de desespero,\"), não oração subordinada adverbial",
              "e": "Errada — as vírgulas separam enumeração (\"a dor, o sofrimento e a tentação\")."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "titulo": "Morfologia: flexão verbal e preposições — Escrevente 2024 (reaplicação)",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Língua Portuguesa",
    "leitura": [
      {
        "lei": "Tempos e modos verbais — o predominante no texto",
        "artigo": "",
        "titulo": "",
        "texto": ""
      },
      {
        "lei": "Pretérito Imperfeito do Indicativo",
        "artigo": "",
        "titulo": "ação durativa, descrição, rotina no passado: \"estava confiado\", \"era\", \"olhava\", \"admirava\", \"transformava-se\". {{negrito|Pretérito Perfeito do Indicativo}} — ação concluída no passado. {{negrito|Presente do Indicativo}} — ação atual. {{negrito|Futuro do Subjuntivo}} — hipótese futura. {{negrito|Pretérito Imperfeito do Subjuntivo}} — hipótese ou desejo.",
        "texto": "",
        "chaves": "o texto \"A andorinha da torre\" é narrado no passado, com descrição da rotina do sineiro e de sua neta — predominam as formas do {{negrito|Pretérito Imperfeito do Indicativo}}; não há predominância de Presente, de Pretérito Perfeito, de Futuro do Subjuntivo nem de Pretérito Imperfeito do Subjuntivo."
      },
      {
        "lei": "Preposições — cada uma com o seu sentido",
        "artigo": "",
        "titulo": "",
        "texto": "{{negrito|Sob}} = posição inferior (\"Brasília {{negrito|sob}} fumaça densa\"); {{negrito|por}} = causa (\"óbitos {{negrito|por}} problemas respiratórios\"); {{negrito|de}} = causa (\"matar {{negrito|de}} sede\"); {{negrito|com / ante / sobre / entre}} mudam o sentido da frase.",
        "chaves": "\"Brasília submersa em fumaça densa\" reescreve-se como {{negrito|Brasília sob fumaça densa}}; \"por problemas respiratórios\" indica {{negrito|causa}}; \"matar de sede\" indica {{negrito|causa}}."
      },
      {
        "lei": "Advérbios — \"antes\"",
        "artigo": "",
        "titulo": "",
        "texto": "No texto, \"castiga {{negrito|antes}} os de baixo\" — \"antes\" significa {{negrito|preferencialmente}} (primeiro, antes dos outros).",
        "chaves": "\"antes\" = {{negrito|preferencialmente}} (não \"provavelmente\", \"primeiramente\" nem \"preteritamente\")."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "No texto de rotina no passado, predomina o pretérito imperfeito; sob é posição inferior, por é causa e antes é preferencialmente."
      }
    ],
    "insight": "Na morfologia, a banca trocou UM tempo verbal (imperfeito por perfeito, presente por passado) ou UMA preposição (\"sob\" por \"sobre\", \"por\" por \"de\"): identifique a função do termo no texto antes de olhar as alternativas. No texto descritivo de rotina no passado, o tempo predominante é o {{negrito|pretérito imperfeito do indicativo}} — não o perfeito (ação concluída) nem o presente.",
    "questoes": [
      {
        "id": "Q31",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP Escrevente — reaplicação, 24/11/2024, Q10 — Qconcursos Q3252478; gabarito oficial definitivo, Versão 3: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q31",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "[Texto-base: \"A andorinha da torre\", Raul Pompeia — questões 03 a 11 da prova.]\nPredominam, no texto, as formas verbais do",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Presente do Modo Indicativo, em função das reflexões desenvolvidas pelo narrador sobre a relação do sineiro, da neta e dos sinos da igreja.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Pretérito Imperfeito do Modo Indicativo, em função dos aspectos descritivos que contextualizam a rotina do sineiro e de sua neta.",
                "correta": true,
                "glosa": "o texto é narrado no passado, com descrição da rotina (\"estava confiado\", \"era\", \"olhava\", \"admirava\")."
              },
              {
                "letra": "c",
                "texto": "Futuro do Modo Subjuntivo, em função da perspectiva de curiosidade que o narrador propõe em razão da relação da neta do sineiro com os sinos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Pretérito Perfeito do Modo Indicativo, em função do relato de ações frequentemente realizadas pelo sineiro, sua neta e seus vizinhos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pretérito Imperfeito do Modo Subjuntivo, em função das hipóteses levantadas ao longo do texto sobre os interesses do sineiro e de sua neta.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — não predomina o {{negrito|Presente}}: o texto é narrado no passado (\"estava confiado\", \"era\", \"olhava\")",
              "b": "Certa — predomina o {{negrito|Pretérito Imperfeito do Indicativo}}: o texto descreve a rotina do sineiro e de sua neta no passado (\"estava confiado\", \"era aquele velho\", \"olhava vagamente\", \"admirava-os\", \"transformava-se em amorosa simpatia\")",
              "c": "Errada — não predomina o {{negrito|Futuro do Subjuntivo}}: não há hipótese futura predominante no texto",
              "d": "Errada — não predomina o {{negrito|Pretérito Perfeito}}: o perfeito marca ação concluída, e o texto descreve rotina e aspectos durativos no passado, não ações concluídas",
              "e": "Errada — não predomina o {{negrito|Pretérito Imperfeito do Subjuntivo}}: não há hipóteses predominantes no texto."
            }
          },
          {
            "id": "Q31-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que indica o tempo do {{negrito|PRESENTE}} como predominante no texto.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Presente do Modo Indicativo, em função das reflexões desenvolvidas pelo narrador sobre a relação do sineiro, da neta e dos sinos da igreja.",
                "correta": true,
                "glosa": "única alternativa que indica o Presente como predominante."
              },
              {
                "letra": "b",
                "texto": "Pretérito Imperfeito do Modo Indicativo, em função dos aspectos descritivos que contextualizam a rotina do sineiro e de sua neta.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Futuro do Modo Subjuntivo, em função da perspectiva de curiosidade que o narrador propõe em razão da relação da neta do sineiro com os sinos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Pretérito Perfeito do Modo Indicativo, em função do relato de ações frequentemente realizadas pelo sineiro, sua neta e seus vizinhos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pretérito Imperfeito do Modo Subjuntivo, em função das hipóteses levantadas ao longo do texto sobre os interesses do sineiro e de sua neta.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa que indica o {{negrito|Presente}} como predominante — só uma alternativa menciona o Presente.",
            "porquePorAlternativa": {
              "a": "Certa — é a única alternativa que indica o {{negrito|Presente do Indicativo}} como predominante",
              "b": "Errada — indica o Pretérito Imperfeito, não o Presente",
              "c": "Errada — indica o Futuro do Subjuntivo, não o Presente",
              "d": "Errada — indica o Pretérito Perfeito, não o Presente",
              "e": "Errada — indica o Pretérito Imperfeito do Subjuntivo, não o Presente."
            }
          },
          {
            "id": "Q31-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que indica o {{negrito|Pretérito PERFEITO}} como tempo predominante no texto.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Presente do Modo Indicativo, em função das reflexões desenvolvidas pelo narrador sobre a relação do sineiro, da neta e dos sinos da igreja.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Pretérito Imperfeito do Modo Indicativo, em função dos aspectos descritivos que contextualizam a rotina do sineiro e de sua neta.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Futuro do Modo Subjuntivo, em função da perspectiva de curiosidade que o narrador propõe em razão da relação da neta do sineiro com os sinos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Pretérito Perfeito do Modo Indicativo, em função do relato de ações frequentemente realizadas pelo sineiro, sua neta e seus vizinhos.",
                "correta": true,
                "glosa": "única alternativa que indica o Pretérito Perfeito como predominante."
              },
              {
                "letra": "e",
                "texto": "Pretérito Imperfeito do Modo Subjuntivo, em função das hipóteses levantadas ao longo do texto sobre os interesses do sineiro e de sua neta.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa que indica o {{negrito|Pretérito Perfeito}} como predominante — só uma alternativa menciona o Perfeito.",
            "porquePorAlternativa": {
              "a": "Errada — indica o Presente, não o Pretérito Perfeito",
              "b": "Errada — indica o Pretérito Imperfeito, não o Perfeito",
              "c": "Errada — indica o Futuro do Subjuntivo, não o Pretérito Perfeito",
              "d": "Certa — é a única alternativa que indica o {{negrito|Pretérito Perfeito do Indicativo}} como predominante",
              "e": "Errada — indica o Pretérito Imperfeito do Subjuntivo, não o Perfeito."
            }
          }
        ]
      },
      {
        "id": "Q32",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP Escrevente — reaplicação, 24/11/2024, Q19 — Qconcursos Q3252487; gabarito oficial definitivo, Versão 3: E. Nota: o mapeamento 2024 rotula esta questão como \"Pontuação/Vírgula; Sintaxe\" — o comando, lido no caderno oficial da prova, é de {{negrito|Morfologia (preposições, advérbio e sinônimo)}}; vale o comando.",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q32",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "[Texto-base: \"Sensações apocalípticas\", Eugênio Bucci, https://www.estadao.com.br/opiniao, 19.09.2024 — questões 13 a 20 da prova.]\nConsidere as passagens:\n• … uma foto mostra Brasília submersa em fumaça densa... (1o parágrafo)\n• …que castiga antes os de baixo... (1o parágrafo)\n• Sobem os óbitos por problemas respiratórios. (2o parágrafo)\n• …a seca ameaça matar de sede os moradores. (4o parágrafo)\nDe acordo com a norma-padrão e o sentido original, a reescrita de Brasília submersa em fumaça densa, o sinônimo de antes e as relações estabelecidas pelas preposições por e de são, respectivamente:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Brasília com fumaça densa; provavelmente; modo; companhia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Brasília ante fumaça densa; primeiramente; consequência; modo.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Brasília sobre fumaça densa; principalmente; causa; companhia.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Brasília entre fumaça densa; preteritamente; consequência; modo.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Brasília sob fumaça densa; preferencialmente; causa; causa.",
                "correta": true,
                "glosa": "\"sob\" (posição inferior); \"antes\" = \"preferencialmente\"; \"por problemas respiratórios\" = causa; \"matar de sede\" = causa."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — {{negrito|com}} não reescreve \"submersa em\" (o certo é {{negrito|sob}}); {{negrito|provavelmente}} não é sinônimo de \"antes\" (o certo é \"preferencialmente\"); {{negrito|modo}} não é a relação de \"por\" (é {{negrito|causa}}); {{negrito|companhia}} não é a relação de \"de\" (é {{negrito|causa}})",
              "b": "Errada — {{negrito|ante}} não reescreve \"submersa em\" (o certo é {{negrito|sob}}); {{negrito|primeiramente}} não é o sinônimo de \"antes\" no texto (o certo é \"preferencialmente\"); {{negrito|consequência}} não é a relação de \"por\" (é {{negrito|causa}}); {{negrito|modo}} não é a relação de \"de\" (é {{negrito|causa}})",
              "c": "Errada — {{negrito|sobre}} não reescreve \"submersa em\" (o certo é {{negrito|sob}}); {{negrito|principalmente}} não é o sinônimo de \"antes\" no texto (o certo é \"preferencialmente\"); a relação de \"por\" está certa ({{negrito|causa}}), mas a de \"de\" está errada ({{negrito|companhia}} — o certo é {{negrito|causa}})",
              "d": "Errada — {{negrito|entre}} não reescreve \"submersa em\" (o certo é {{negrito|sob}}); {{negrito|preteritamente}} não é sinônimo de \"antes\" (o certo é \"preferencialmente\"); {{negrito|consequência}} não é a relação de \"por\" (é {{negrito|causa}}); {{negrito|modo}} não é a relação de \"de\" (é {{negrito|causa}})",
              "e": "Certa — {{negrito|sob}} (posição inferior: \"Brasília sob fumaça densa\"); {{negrito|preferencialmente}} (sinônimo de \"antes\": \"castiga antes os de baixo\" = castiga primeiro, preferencialmente, os de baixo); {{negrito|causa}} (\"óbitos por problemas respiratórios\" — os problemas respiratórios são a causa); {{negrito|causa}} (\"matar de sede\" — a sede é a causa da morte)."
            }
          },
          {
            "id": "Q32-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que o sinônimo de {{negrito|\"antes\"}} é {{negrito|\"primeiramente\"}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Brasília com fumaça densa; provavelmente; modo; companhia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Brasília ante fumaça densa; primeiramente; consequência; modo.",
                "correta": true,
                "glosa": "única alternativa com o sinônimo \"primeiramente\"."
              },
              {
                "letra": "c",
                "texto": "Brasília sobre fumaça densa; principalmente; causa; companhia.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Brasília entre fumaça densa; preteritamente; consequência; modo.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Brasília sob fumaça densa; preferencialmente; causa; causa.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa com o sinônimo {{negrito|\"primeiramente\"}} — só uma alternativa traz esse advérbio.",
            "porquePorAlternativa": {
              "a": "Errada — o sinônimo aqui é \"provavelmente\", não \"primeiramente\"",
              "b": "Certa — é a única alternativa com o sinônimo {{negrito|primeiramente}}",
              "c": "Errada — o sinônimo aqui é \"principalmente\", não \"primeiramente\"",
              "d": "Errada — o sinônimo aqui é \"preteritamente\", não \"primeiramente\"",
              "e": "Errada — o sinônimo aqui é \"preferencialmente\", não \"primeiramente\"."
            }
          },
          {
            "id": "Q32-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa em que a relação da preposição {{negrito|\"por\"}} é {{negrito|\"causa\"}} e a da preposição {{negrito|\"de\"}} é {{negrito|\"companhia\"}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Brasília com fumaça densa; provavelmente; modo; companhia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Brasília ante fumaça densa; primeiramente; consequência; modo.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Brasília sobre fumaça densa; principalmente; causa; companhia.",
                "correta": true,
                "glosa": "única alternativa com \"por\" = causa e \"de\" = companhia."
              },
              {
                "letra": "d",
                "texto": "Brasília entre fumaça densa; preteritamente; consequência; modo.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Brasília sob fumaça densa; preferencialmente; causa; causa.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa com {{negrito|\"por\" = causa}} e {{negrito|\"de\" = companhia}} — só uma alternativa traz essa combinação.",
            "porquePorAlternativa": {
              "a": "Errada — traz \"por\" = modo e \"de\" = companhia",
              "b": "Errada — traz \"por\" = consequência e \"de\" = modo",
              "c": "Certa — é a única alternativa com {{negrito|\"por\" = causa}} e {{negrito|\"de\" = companhia}}",
              "d": "Errada — traz \"por\" = consequência e \"de\" = modo",
              "e": "Errada — traz \"por\" = causa, mas \"de\" = causa (não \"companhia\")."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "titulo": "CF, art. 5º — Remédios constitucionais (ação popular + gratuidade)",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 5º, LXVIII",
        "titulo": "Habeas corpus",
        "texto": "LXVIII - conceder-se-á habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder;",
        "chaves": "habeas corpus é para a liberdade de locomoção; na Q34, é distrator — a isenção de custas por má-fé não é dele."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, LXIX",
        "titulo": "Mandado de segurança",
        "texto": "LXIX - conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público;",
        "chaves": "mandado de segurança protege direito líquido e certo, quando não cabe habeas corpus nem habeas data; na Q34, é distrator — a isenção de custas por má-fé não é dele."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, LXX",
        "titulo": "Mandado de segurança coletivo",
        "texto": "LXX - o mandado de segurança coletivo pode ser impetrado por: a) partido político com representação no Congresso Nacional; b) organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos um ano, em defesa dos interesses de seus membros ou associados;",
        "chaves": "partido político só com representação no Congresso Nacional — \"assembleia legislativa\" não serve; a entidade sindical pode, sem esse requisito."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, LXXII",
        "titulo": "Habeas data",
        "texto": "LXXII - conceder-se-á habeas data: a) para assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais ou de caráter público; b) para a retificação de dados, quando não se prefira fazê-lo por processo sigiloso, judicial ou administrativo;",
        "chaves": "habeas data é para conhecer ou retificar informações em bancos de dados; na Q34, é distrator — a isenção de custas por má-fé não é dele; na Q33, o impetrante de habeas data não paga custas (LXXIII)."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, LXXIII",
        "titulo": "Ação popular",
        "texto": "LXXIII - qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência;",
        "chaves": "a isenção é só do AUTOR, salvo comprovada má-fé — o réu não está isento; é o artigo da Q34 e da alternativa correta da Q33."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, LXXVII",
        "titulo": "Gratuidade",
        "texto": "LXXVII - são gratuitas as ações de habeas corpus e habeas data, e, na forma da lei, os atos necessários ao exercício da cidadania.",
        "chaves": "gratuitas são as ações de habeas corpus e habeas data — o mandado de segurança NÃO é gratuito; é a pegadinha da alternativa (C) da Q33. Ação civil pública não é remédio constitucional do art. 5º — é da Lei nº 7.347/1985; distrator na Q34."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Habeas corpus e habeas data são gratuitos; na ação popular, só o autor não paga custas, salvo má-fé."
      }
    ],
    "insight": "Se cobrou \"quem não paga custas na ação popular\" → {{negrito|só o autor, salvo má-fé}} (Q33, A). Se cobrou \"qual ação é gratuita\" → {{negrito|habeas corpus e habeas data, não o mandado de segurança}} (Q33, C é a armadilha). Se cobrou \"qual ação isenta o autor de custas por má-fé\" → {{negrito|ação popular}} (Q34, A). Como descobrir: leia o comando — se ele fala em {{negrito|custas e sucumbência}}, é o LXXIII (ação popular); se fala em {{negrito|gratuidade}}, é o LXXVII (habeas corpus e habeas data); {{negrito|a banca troca o remédio}} (mandado de segurança no lugar de habeas data; o réu no lugar do autor; a Assembleia Legislativa no lugar do Congresso Nacional).",
    "questoes": [
      {
        "id": "Q33",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q32 — Qconcursos Q3769012; gabarito original: A; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q33",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A respeito das ações constitucionais, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O autor da ação popular, inexistente situação de comprovada má-fé, bem como os impetrantes de habeas data não estão sujeitos ao pagamento de custas processuais.",
                "correta": true,
                "glosa": "o autor da ação popular é isento de custas, salvo má-fé (LXXIII), e o habeas data é gratuito (LXXVII)."
              },
              {
                "letra": "b",
                "texto": "Mandado de segurança coletivo pode ser proposto por entidade sindical ou partido político com representação na assembleia legislativa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "São gratuitas as ações de mandado de segurança e habeas corpus.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ocorrendo ilegalidade ou abuso de poder por autoridade pública que viole a liberdade de locomoção, a ação cabível será o mandado de segurança.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Na ação popular, salvo comprovada má-fé, tanto o autor popular como o réu estarão isentos do pagamento de custas processuais e ônus sucumbenciais.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Certa — o art. 5º, LXXIII, isenta o autor da ação popular de custas e sucumbência, salvo comprovada má-fé, e o LXXVII torna gratuitas as ações de habeas data",
              "b": "Errada — o mandado de segurança coletivo pode ser proposto por partido político com representação no Congresso Nacional, não na assembleia legislativa (LXX, \"a\"); a entidade sindical pode, mas o partido com representação estadual não",
              "c": "Errada — são gratuitas as ações de habeas corpus e habeas data (LXXVII); o mandado de segurança não é gratuito",
              "d": "Errada — violada a liberdade de locomoção, a ação cabível é o habeas corpus (LXVIII), não o mandado de segurança, que é para direito líquido e certo não amparado por habeas corpus ou habeas data (LXIX)",
              "e": "Errada — a isenção do LXXIII é só do autor, salvo má-fé; o réu não está isento de custas e ônus sucumbenciais."
            }
          },
          {
            "id": "Q33-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um partido político com representação na {{negrito|Assembleia Legislativa}} e uma entidade sindical pretendem impetrar mandado de segurança coletivo em defesa dos interesses de seus membros. A respeito do mandado de segurança coletivo, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O autor da ação popular, inexistente situação de comprovada má-fé, bem como os impetrantes de habeas data não estão sujeitos ao pagamento de custas processuais.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Mandado de segurança coletivo pode ser proposto por entidade sindical ou partido político com representação na assembleia legislativa.",
                "correta": true,
                "glosa": "partido político só com representação no Congresso Nacional (LXX, \"a\")."
              },
              {
                "letra": "c",
                "texto": "São gratuitas as ações de mandado de segurança e habeas corpus.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ocorrendo ilegalidade ou abuso de poder por autoridade pública que viole a liberdade de locomoção, a ação cabível será o mandado de segurança.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Na ação popular, salvo comprovada má-fé, tanto o autor popular como o réu estarão isentos do pagamento de custas processuais e ônus sucumbenciais.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o mandado de segurança coletivo}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação CORRETA sobre a ação popular e o habeas data (LXXIII e LXXVII), mas não é a incorreta pedida, e não trata do mandado de segurança coletivo",
              "b": "Certa — é a incorreta sobre o mandado de segurança coletivo: o partido político precisa ter representação no Congresso Nacional (LXX, \"a\"), não na assembleia legislativa",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a gratuidade (LXXVII: gratuitos são habeas corpus e habeas data, não o mandado de segurança), mas não trata do mandado de segurança coletivo",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a liberdade de locomoção (a ação cabível é o habeas corpus, LXVIII), mas não trata do mandado de segurança coletivo",
              "e": "Errada para o comando — é uma afirmação incorreta sobre as custas da ação popular (a isenção é só do autor, LXXIII), mas não trata do mandado de segurança coletivo."
            }
          },
          {
            "id": "Q33-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Um cidadão propôs ação popular e foi condenado em custas e honorários sucumbenciais, {{negrito|embora não tenha havido má-fé}}. A respeito da ação popular, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O autor da ação popular, inexistente situação de comprovada má-fé, bem como os impetrantes de habeas data não estão sujeitos ao pagamento de custas processuais.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Mandado de segurança coletivo pode ser proposto por entidade sindical ou partido político com representação na assembleia legislativa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "São gratuitas as ações de mandado de segurança e habeas corpus.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ocorrendo ilegalidade ou abuso de poder por autoridade pública que viole a liberdade de locomoção, a ação cabível será o mandado de segurança.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Na ação popular, salvo comprovada má-fé, tanto o autor popular como o réu estarão isentos do pagamento de custas processuais e ônus sucumbenciais.",
                "correta": true,
                "glosa": "a isenção é só do autor (LXXIII); o réu não está isento."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a ação popular}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação CORRETA sobre a ação popular e o habeas data (LXXIII e LXXVII), mas não é a incorreta pedida",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o mandado de segurança coletivo (LXX, \"a\": partido com representação no Congresso Nacional), mas não trata da ação popular",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a gratuidade (LXXVII), mas não trata da ação popular",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a liberdade de locomoção (a ação cabível é o habeas corpus, LXVIII), mas não trata da ação popular",
              "e": "Certa — é a incorreta sobre a ação popular: o LXXIII isenta só o autor, salvo comprovada má-fé; o réu não está isento de custas e ônus sucumbenciais."
            }
          }
        ]
      },
      {
        "id": "Q34",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, reaplicação, Q46 — Qconcursos Q3252514; gabarito original: A na ordem da Versão Imprensa, B na ordem do Qconcursos; ordem apresentada: Versão Imprensa, reproduzida por Siga Escrevente SE12249 e Ceisc",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q34",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A Constituição Federal estabelece que ficará o seu autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência, quando da propositura da seguinte ação judicial:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ação popular.",
                "correta": true,
                "glosa": "a isenção de custas e sucumbência, salvo má-fé, é do autor da ação popular (LXXIII)."
              },
              {
                "letra": "b",
                "texto": "mandado de segurança.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "habeas data.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "habeas corpus.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ação civil pública.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Certa — o art. 5º, LXXIII, isenta o autor da ação popular de custas judiciais e do ônus da sucumbência, salvo comprovada má-fé",
              "b": "Errada — o mandado de segurança (LXIX) protege direito líquido e certo, mas a Constituição não isenta o seu impetrante de custas e sucumbência",
              "c": "Errada — o habeas data (LXXII) é gratuito (LXXVII), mas a isenção de custas e sucumbência \"salvo comprovada má-fé\" é do autor da ação popular (LXXIII), não do impetrante de habeas data",
              "d": "Errada — o habeas corpus (LXVIII) é gratuito (LXXVII), mas a isenção de custas e sucumbência \"salvo comprovada má-fé\" é do autor da ação popular (LXXIII), não do impetrante de habeas corpus",
              "e": "Errada — a ação civil pública não é remédio constitucional do art. 5º (é da Lei nº 7.347/1985) e não tem essa isenção."
            }
          },
          {
            "id": "Q34-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "João teve um {{negrito|direito líquido e certo}} violado por ato ilegal de autoridade pública, {{negrito|não amparado por habeas corpus nem por habeas data}}. Nessa situação, a ação cabível é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ação popular.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "mandado de segurança.",
                "correta": true,
                "glosa": "direito líquido e certo não amparado por habeas corpus ou habeas data (LXIX)."
              },
              {
                "letra": "c",
                "texto": "habeas data.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "habeas corpus.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ação civil pública.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a ação popular (LXXIII) é para anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural; não protege direito líquido e certo individual",
              "b": "Certa — o mandado de segurança protege direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável for autoridade pública (LXIX)",
              "c": "Errada — o habeas data (LXXII) é para conhecer ou retificar informações em bancos de dados, não para proteger direito líquido e certo violado por autoridade",
              "d": "Errada — o habeas corpus (LXVIII) é para a liberdade de locomoção, não para direito líquido e certo em geral",
              "e": "Errada — a ação civil pública não é remédio constitucional do art. 5º (é da Lei nº 7.347/1985) e não é a ação cabível para proteger direito líquido e certo individual."
            }
          },
          {
            "id": "Q34-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "João sofreu constrangimento ilegal em sua {{negrito|liberdade de locomoção}}. Nessa situação, a ação cabível é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ação popular.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "mandado de segurança.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "habeas data.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "habeas corpus.",
                "correta": true,
                "glosa": "liberdade de locomoção, por ilegalidade ou abuso de poder (LXVIII)."
              },
              {
                "letra": "e",
                "texto": "ação civil pública.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a ação popular (LXXIII) é para anular ato lesivo ao patrimônio público e outros bens coletivos; não protege a liberdade de locomoção",
              "b": "Errada — o mandado de segurança (LXIX) protege direito líquido e certo não amparado por habeas corpus ou habeas data; violada a liberdade de locomoção, cabe habeas corpus",
              "c": "Errada — o habeas data (LXXII) é para conhecer ou retificar informações em bancos de dados, não para a liberdade de locomoção",
              "d": "Certa — concede-se habeas corpus sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder (LXVIII)",
              "e": "Errada — a ação civil pública não é remédio constitucional do art. 5º (é da Lei nº 7.347/1985) e não é a ação cabível para a liberdade de locomoção."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "titulo": "CF, art. 5º — Direitos e garantias individuais (domicílio; júri; penas)",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 5º, XI",
        "titulo": "Casa",
        "texto": "XI - a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial;",
        "chaves": "à noite, só entra em flagrante delito, desastre ou socorro; com determinação judicial, só durante o dia; mandado de prisão à noite não autoriza a entrada."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, XXXVIII",
        "titulo": "Júri",
        "texto": "XXXVIII - é reconhecida a instituição do júri, com a organização que lhe der a lei, assegurados: a) a plenitude de defesa; b) o sigilo das votações; c) a soberania dos veredictos; d) a competência para o julgamento dos crimes dolosos contra a vida;",
        "chaves": "o par de palavras é {{negrito|sigilo das votações, soberania dos veredictos}} — a banca troca uma pela outra; \"sigilo dos veredictos\" não existe."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, XLIII",
        "titulo": "Crimes inafiançáveis e insuscetíveis de graça ou anistia",
        "texto": "XLIII - a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos, por eles respondendo os mandantes, os executores e os que, podendo evitá-los, se omitirem;",
        "chaves": "o rol é tortura, tráfico, terrorismo e hediondos — homicídio culposo NÃO está no rol; homicídio doloso qualificado é hediondo, mas \"homicídios culposos contra a vida\" não é crime hediondo."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, XLIV",
        "titulo": "Grupos armados",
        "texto": "XLIV - constitui crime inafiançável e imprescritível a ação de grupos armados, civis ou militares, contra a ordem constitucional e o Estado Democrático;",
        "chaves": "a ação é contra a ordem constitucional e o Estado Democrático — \"contra o Estado brasileiro e a Administração Pública\" troca o alvo."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, XLV",
        "titulo": "Pena não passa da pessoa",
        "texto": "XLV - nenhuma pena passará da pessoa do condenado, podendo a obrigação de reparar o dano e a decretação do perdimento de bens ser, nos termos da lei, estendidas aos sucessores e contra eles executadas, até o limite do valor do patrimônio transferido;",
        "chaves": "a pena não passa da pessoa, MAS o perdimento de bens pode se estender aos sucessores, até o limite do patrimônio transferido — \"vedado o perdimento de bens\" está errado."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, XLVII",
        "titulo": "Penas vedadas",
        "texto": "XLVII - não haverá penas: a) de morte, salvo em caso de guerra declarada, nos termos do art. 84, XIX; b) de caráter perpétuo; c) de trabalhos forçados; d) de banimento; e) cruéis;",
        "chaves": "trabalhos forçados são vedados; o perdimento de bens NÃO está neste rol — ele é permitido e se estende aos sucessores (XLV)."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, LXIII",
        "titulo": "Direitos do preso",
        "texto": "LXIII - o preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado;",
        "chaves": "o preso tem o direito de permanecer calado e à assistência da família e do advogado; na Q36, é distrator — não é o inciso do direito à identificação."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, LXIV",
        "titulo": "Identificação dos responsáveis",
        "texto": "LXIV - o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial;",
        "chaves": "o preso tem direito à identificação dos responsáveis por sua prisão OU por seu interrogatório policial; é o inciso da alternativa correta da Q36."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Sigilo das votações, soberania dos veredictos; flagrante entra à noite, mandado judicial só de dia."
      }
    ],
    "insight": "Se cobrou \"quem pode entrar na casa à noite\" → {{negrito|só em flagrante delito, desastre ou socorro; mandado judicial, só de dia}} (Q35, E). Se cobrou \"o que o júri assegura\" → {{negrito|plenitude de defesa, sigilo das VOTAÇÕES, soberania dos VEREDICTOS}} (Q36, A é a armadilha: troca \"votações\" por \"veredictos\"). Como descobrir: decore o par de palavras — {{negrito|sigilo das votações, soberania dos veredictos}} — e o par de situações — {{negrito|flagrante entra à noite, mandado só de dia}}; {{negrito|a banca troca um só elemento}} (a palavra, o horário, o alvo, o número).",
    "questoes": [
      {
        "id": "Q35",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q31 — Qconcursos Q3769011; gabarito original: E; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q35",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "O policial Severo foi chamado a atender um flagrante delito que o sujeito apelidado de Pernalonga estava cometendo dentro da casa deste. Chegando ao local do crime no final da tarde e evidenciada a prática de infração penal, Severo constatou que era hipótese de flagrante delito. Coincidentemente, o policial avistou em uma casa vizinha Carcará, criminoso foragido e que tinha mandado de prisão expedido por autoridade judicial. Diante da situação, face ao adiantado da hora, e, obviamente, não havendo consentimento dos moradores, pairou dúvidas acerca da possibilidade de adentrar nos domicílios de Pernalonga e Carcará para efetuar as prisões. Face a situação hipotética, é correto afirmar, de acordo com o disposto na Constituição de 1988, que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Severo pode ingressar no período noturno apenas na casa de Carcará, pois há ordem judicial a ser cumprida – mandado de prisão.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Severo pode ingressar em ambas as casas para efetuar as prisões nos períodos diurno ou noturno.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ainda que persistisse a situação de flagrante durante o período noturno, Severo somente poderia adentrar na casa de Pernalonga durante o dia para efetuar a prisão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a casa é asilo inviolável, não podendo Severo adentrar nas duas casas no período noturno, podendo entrar nas duas casas apenas no período diurno.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Severo não pode ingressar na casa de Carcará no período noturno, mas pode ingressar na casa de Pernalonga uma vez caraterizada no momento do ingresso a situação de flagrante delito.",
                "correta": true,
                "glosa": "mandado judicial, só de dia; flagrante, a qualquer hora (XI)."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a determinação judicial só autoriza a entrada durante o dia (XI); o mandado de prisão não autoriza a entrada no período noturno",
              "b": "Errada — Severo pode ingressar na casa de Pernalonga (flagrante) de dia ou de noite, mas na casa de Carcará (só mandado, sem flagrante) só durante o dia",
              "c": "Errada — persistindo o flagrante, Severo pode adentrar a casa de Pernalonga também no período noturno (XI: flagrante delito é exceção à inviolabilidade, sem limite de horário)",
              "d": "Errada — a casa é asilo inviolável, mas o flagrante delito é exceção: Severo pode entrar na casa de Pernalonga no período noturno",
              "e": "Certa — na casa de Carcará há só mandado de prisão, sem flagrante: a entrada só pode ser durante o dia (XI); na casa de Pernalonga há flagrante delito caracterizado no momento do ingresso: a entrada pode ser a qualquer hora, inclusive à noite (XI)."
            }
          },
          {
            "id": "Q35-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Pernalonga e Carcará foram {{negrito|flagrados, à noite}}, cometendo crime {{negrito|dentro de suas casas}}. Face a situação hipotética, é correto afirmar, de acordo com o disposto na Constituição de 1988, que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Severo pode ingressar no período noturno apenas na casa de Carcará, pois há ordem judicial a ser cumprida – mandado de prisão.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Severo pode ingressar em ambas as casas para efetuar as prisões nos períodos diurno ou noturno.",
                "correta": true,
                "glosa": "flagrante delito, a qualquer hora (XI)."
              },
              {
                "letra": "c",
                "texto": "ainda que persistisse a situação de flagrante durante o período noturno, Severo somente poderia adentrar na casa de Pernalonga durante o dia para efetuar a prisão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a casa é asilo inviolável, não podendo Severo adentrar nas duas casas no período noturno, podendo entrar nas duas casas apenas no período diurno.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Severo não pode ingressar na casa de Carcará no período noturno, mas pode ingressar na casa de Pernalonga uma vez caraterizada no momento do ingresso a situação de flagrante delito.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — neste caso não há mandado a cumprir: há flagrante nos dois domicílios, e o flagrante autoriza a entrada à noite em ambas as casas (XI)",
              "b": "Certa — caracterizado o flagrante delito no momento do ingresso, Severo pode adentrar as duas casas no período diurno ou noturno (XI)",
              "c": "Errada — persistindo o flagrante, Severo pode adentrar a casa de Pernalonga também no período noturno (XI)",
              "d": "Errada — o flagrante delito é exceção à inviolabilidade da casa (XI): Severo pode entrar nas duas casas no período noturno",
              "e": "Errada — neste caso Carcará também está em flagrante, então Severo pode ingressar na casa dele no período noturno; a (E) só seria certa se Carcará tivesse apenas mandado, sem flagrante."
            }
          },
          {
            "id": "Q35-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Pernalonga e Carcará têm {{negrito|mandado de prisão expedido por autoridade judicial}}; {{negrito|não há flagrante delito, desastre ou socorro}}; {{negrito|é noite}}. Face a situação hipotética, é correto afirmar, de acordo com o disposto na Constituição de 1988, que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Severo pode ingressar no período noturno apenas na casa de Carcará, pois há ordem judicial a ser cumprida – mandado de prisão.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Severo pode ingressar em ambas as casas para efetuar as prisões nos períodos diurno ou noturno.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ainda que persistisse a situação de flagrante durante o período noturno, Severo somente poderia adentrar na casa de Pernalonga durante o dia para efetuar a prisão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a casa é asilo inviolável, não podendo Severo adentrar nas duas casas no período noturno, podendo entrar nas duas casas apenas no período diurno.",
                "correta": true,
                "glosa": "determinação judicial, só durante o dia (XI)."
              },
              {
                "letra": "e",
                "texto": "Severo não pode ingressar na casa de Carcará no período noturno, mas pode ingressar na casa de Pernalonga uma vez caraterizada no momento do ingresso a situação de flagrante delito.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a determinação judicial só autoriza a entrada durante o dia (XI); o mandado de prisão não autoriza a entrada no período noturno",
              "b": "Errada — sem flagrante, desastre ou socorro, Severo não pode ingressar em nenhuma das casas no período noturno",
              "c": "Errada — neste caso não há flagrante: a alternativa fala de uma situação que não existe no enredo, e mesmo com flagrante a entrada à noite seria permitida, não só durante o dia",
              "d": "Certa — a casa é asilo inviolável (XI); sem flagrante, desastre ou socorro, a entrada por determinação judicial só pode ser durante o dia, nas duas casas",
              "e": "Errada — neste caso Pernalonga também não está em flagrante, então Severo não pode ingressar na casa dele no período noturno."
            }
          }
        ]
      },
      {
        "id": "Q36",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, reaplicação, Q45 — Qconcursos Q3252513; gabarito original: B na ordem da Versão Imprensa, D na ordem do Qconcursos; ordem apresentada: Versão Imprensa, reproduzida por Siga Escrevente SE12248 e Ceisc",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q36",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No tocante aos direitos e deveres individuais e coletivos, a Constituição Federal estabelece que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é reconhecida a instituição do júri, com a organização que lhe der a lei, assegurados, entre outros, a plenitude de defesa e o sigilo dos veredictos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial.",
                "correta": true,
                "glosa": "direito do preso à identificação dos responsáveis (LXIV)."
              },
              {
                "letra": "c",
                "texto": "constitui crime inafiançável e imprescritível a ação de grupos armados, civis ou militares, contra o Estado brasileiro e a Administração Pública.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "nenhuma pena passará da pessoa do condenado, sendo vedada a pena de trabalhos forçados e de perdimento de bens.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia, entre outros, o tráfico ilícito de entorpecentes e os homicídios culposos contra a vida.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — o júri assegura a plenitude de defesa, o sigilo das VOTAÇÕES e a soberania dos veredictos (XXXVIII); \"sigilo dos veredictos\" troca a palavra: o sigilo é das votações",
              "b": "Certa — o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial (LXIV)",
              "c": "Errada — a ação de grupos armados é crime inafiançável e imprescritível quando é contra a ordem constitucional e o Estado Democrático (XLIV); \"contra o Estado brasileiro e a Administração Pública\" troca o alvo",
              "d": "Errada — nenhuma pena passará da pessoa do condenado (XLV), e os trabalhos forçados são vedados (XLVII, \"c\"), MAS o perdimento de bens não é vedado: ele pode se estender aos sucessores, até o limite do patrimônio transferido (XLV)",
              "e": "Errada — a lei considerará inafiançáveis e insuscetíveis de graça ou anistia a tortura, o tráfico, o terrorismo e os hediondos (XLIII); os homicídios culposos não estão no rol."
            }
          },
          {
            "id": "Q36-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Constituição reconhece a {{negrito|instituição do júri}}. A respeito do Tribunal do Júri, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é reconhecida a instituição do júri, com a organização que lhe der a lei, assegurados, entre outros, a plenitude de defesa e o sigilo dos veredictos.",
                "correta": true,
                "glosa": "o sigilo é das votações, não dos veredictos (XXXVIII)."
              },
              {
                "letra": "b",
                "texto": "o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "constitui crime inafiançável e imprescritível a ação de grupos armados, civis ou militares, contra o Estado brasileiro e a Administração Pública.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "nenhuma pena passará da pessoa do condenado, sendo vedada a pena de trabalhos forçados e de perdimento de bens.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia, entre outros, o tráfico ilícito de entorpecentes e os homicídios culposos contra a vida.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o Tribunal do Júri}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre o júri: o XXXVIII assegura o sigilo das VOTAÇÕES e a soberania dos veredictos; \"sigilo dos veredictos\" troca a palavra",
              "b": "Errada para o comando — é uma afirmação CORRETA sobre o direito do preso à identificação (LXIV), mas não é a incorreta pedida, e não trata do júri",
              "c": "Errada para o comando — é uma afirmação incorreta sobre os grupos armados (XLIV: contra a ordem constitucional e o Estado Democrático), mas não trata do júri",
              "d": "Errada para o comando — é uma afirmação incorreta sobre as penas (XLV: o perdimento de bens pode se estender aos sucessores), mas não trata do júri",
              "e": "Errada para o comando — é uma afirmação incorreta sobre os crimes inafiançáveis (XLIII: homicídios culposos não estão no rol), mas não trata do júri."
            }
          },
          {
            "id": "Q36-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "A Constituição trata das {{negrito|penas e de seus limites}}. A respeito das penas, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é reconhecida a instituição do júri, com a organização que lhe der a lei, assegurados, entre outros, a plenitude de defesa e o sigilo dos veredictos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "constitui crime inafiançável e imprescritível a ação de grupos armados, civis ou militares, contra o Estado brasileiro e a Administração Pública.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "nenhuma pena passará da pessoa do condenado, sendo vedada a pena de trabalhos forçados e de perdimento de bens.",
                "correta": true,
                "glosa": "o perdimento de bens pode se estender aos sucessores (XLV); só os trabalhos forçados são vedados (XLVII)."
              },
              {
                "letra": "e",
                "texto": "a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia, entre outros, o tráfico ilícito de entorpecentes e os homicídios culposos contra a vida.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre as penas}} — a resposta tem de tratar delas e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre o júri (XXXVIII: o sigilo é das votações), mas não trata das penas",
              "b": "Errada para o comando — é uma afirmação CORRETA sobre o direito do preso à identificação (LXIV), mas não é a incorreta pedida, e não trata das penas",
              "c": "Errada para o comando — é uma afirmação incorreta sobre os grupos armados (XLIV), mas não trata das penas",
              "d": "Certa — é a incorreta sobre as penas: nenhuma pena passa da pessoa do condenado (XLV) e os trabalhos forçados são vedados (XLVII, \"c\"), MAS o perdimento de bens não é vedado — ele pode se estender aos sucessores, até o limite do patrimônio transferido (XLV)",
              "e": "Errada para o comando — é uma afirmação incorreta sobre os crimes inafiançáveis (XLIII), mas não trata das penas."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "titulo": "CF, art. 12 — Nacionalidade",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 12, I, \"a\"",
        "titulo": "Brasileiro nato nascido no Brasil",
        "texto": "I - natos: a) os nascidos na República Federativa do Brasil, ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país;",
        "chaves": "nascido no Brasil é nato, salvo se os pais estiverem a serviço de seu país; na Q37, as filhas nasceram em Angola — não é este o caso."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, I, \"b\"",
        "titulo": "Brasileiro nato nascido no estrangeiro, pai ou mãe a serviço do Brasil",
        "texto": "b) os nascidos no estrangeiro, de pai brasileiro ou mãe brasileira, desde que qualquer deles esteja a serviço da República Federativa do Brasil;",
        "chaves": "nascido no estrangeiro é nato se o pai ou a mãe brasileiro estiver a serviço do Brasil; na Q37, Joaquim estava a serviço de Portugal, não do Brasil — não é este o caso."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, I, \"c\"",
        "titulo": "Brasileiro nato nascido no estrangeiro, filho de brasileiro",
        "texto": "c) os nascidos no estrangeiro de pai brasileiro ou de mãe brasileira, desde que sejam registrados em repartição brasileira competente ou venham a residir na República Federativa do Brasil e optem, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira;",
        "chaves": "filho de brasileiro nascido no estrangeiro é NATO por registro OU por residência + opção após a maioridade — nunca naturalizado; é o inciso da Sandra (Q37, D correta e C incorreta) e da variante B da Q37."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, II, \"a\"",
        "titulo": "Naturalização de originário de país de língua portuguesa",
        "texto": "II - naturalizados: a) os que, na forma da lei, adquiram a nacionalidade brasileira, exigidas aos originários de países de língua portuguesa apenas residência por um ano ininterrupto e idoneidade moral;",
        "chaves": "para originário de país de língua portuguesa, a naturalização exige APENAS 1 ano de residência ininterrupta e idoneidade moral — não exige trabalho, nem 6 meses de emprego; é o inciso da Josefina (Q37, A) e da Madalena (Q38, B)."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, II, \"b\"",
        "titulo": "Naturalização ordinária",
        "texto": "b) os estrangeiros de qualquer nacionalidade, residentes na República Federativa do Brasil há mais de quinze anos ininterruptos e sem condenação penal, desde que requeiram a nacionalidade brasileira.",
        "chaves": "para estrangeiro de qualquer nacionalidade, a naturalização exige MAIS DE 15 ANOS ininterruptos e sem condenação penal, desde que requeira — não 20 anos, não automática; é o inciso do Leopoldo (Q38, A e C)."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, §1º",
        "titulo": "Portugueses com residência permanente",
        "texto": "§ 1º Aos portugueses com residência permanente no País, se houver reciprocidade em favor de brasileiros, serão atribuídos os direitos inerentes ao brasileiro, salvo os casos previstos nesta Constituição.",
        "chaves": "a reciprocidade dá ao português com residência permanente os direitos inerentes ao brasileiro, SALVO os casos previstos na Constituição — os cargos privativos de nato (§3º) continuam fora; reciprocidade não dá carreira diplomática (Q37, E)."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, §2º",
        "titulo": "Sem distinção entre natos e naturalizados",
        "texto": "§ 2º A lei não poderá estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos nesta Constituição.",
        "chaves": "a distinção só existe nos casos previstos na Constituição — o principal é o §3º (cargos privativos de nato)."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, §3º, I e V",
        "titulo": "Cargos privativos de brasileiro nato",
        "texto": "§ 3º São privativos de brasileiro nato os cargos: I - de Presidente e Vice-Presidente da República; II - de Presidente da Câmara dos Deputados; III - de Presidente do Senado Federal; IV - de Ministro do Supremo Tribunal Federal; V - da carreira diplomática; VI - de oficial das Forças Armadas. VII - de Ministro de Estado da Defesa.",
        "chaves": "a carreira diplomática é privativa de brasileiro nato (§3º, V) — o naturalizado nunca pode segui-la, nem com reciprocidade; é o elemento que torna falsas as alternativas (A) e (E) da Q37."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, §4º, I e II",
        "titulo": "Perda da nacionalidade",
        "texto": "§ 4º - Será declarada a perda da nacionalidade do brasileiro que: I - tiver cancelada sua naturalização, por sentença judicial, em virtude de fraude relacionada ao processo de naturalização ou de atentado contra a ordem constitucional e o Estado Democrático; II - fizer pedido expresso de perda da nacionalidade brasileira perante autoridade brasileira competente, ressalvadas situações que acarretem apatridia.",
        "chaves": "o cancelamento da naturalização exige sentença judicial, por fraude no processo de naturalização OU atentado contra a ordem constitucional e o Estado Democrático — peculato não é nenhuma das duas (Q38, D)."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, §5º",
        "titulo": "Renúncia não impede readquirir a nacionalidade originária",
        "texto": "§ 5º A renúncia da nacionalidade, nos termos do inciso II do § 4º deste artigo, não impede o interessado de readquirir sua nacionalidade brasileira originária, nos termos da lei.",
        "chaves": "quem renuncia à nacionalidade pode readquiri-la, inclusive a originária — e, sendo nato, pode até chegar a Ministro do STF (§3º, IV); é o inciso da alternativa correta da Q38 (E)."
      },
      {
        "lei": "CF",
        "artigo": "art. 14, §1º, I e §2º",
        "titulo": "Alistamento eleitoral (distrator)",
        "texto": "§ 1º O alistamento eleitoral e o voto são: I - obrigatórios para os maiores de dezoito anos; II - facultativos para: a) os analfabetos; b) os maiores de setenta anos; c) os maiores de dezesseis e menores de dezoito anos. § 2º Não podem alistar-se como eleitores os estrangeiros e, durante o período do serviço militar obrigatório, os conscritos.",
        "chaves": "o estrangeiro NÃO pode se alistar (art. 14, §2º); o alistamento é de quem já é brasileiro — a naturalização não é automática ao completar 18 anos (Q38, A)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Filho de brasileiro nascido no exterior é nato por registro ou por residência com opção; naturalização de língua portuguesa pede um ano e a ordinária, mais de quinze."
      }
    ],
    "insight": "Se cobrou \"filho de brasileiro nascido no exterior\" → {{negrito|é nato pela alínea \"c\" (registro OU residência + opção após a maioridade) — nunca naturalizado}} (Q37, C é a armadilha; Q5, D é a certa). Se cobrou \"renúncia à nacionalidade\" → {{negrito|não impede readquirir a originária}} (Q38, E). Como descobrir: pergunte primeiro se a pessoa pode ser {{negrito|NATA}} (I, \"c\" — filho de brasileiro) — se sim, ela pode ocupar cargo privativo de nato; a naturalização (II, \"a\" — 1 ano — só para língua portuguesa; II, \"b\" — 15 anos) {{negrito|nunca}} dá cargo privativo de nato; {{negrito|a banca troca o prazo}} (20 anos no lugar de 15; 1 ano no lugar de 15) {{negrito|e troca nato por naturalizado}}.",
    "questoes": [
      {
        "id": "Q37",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q33 — Qconcursos Q3769013; gabarito original: D; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q37",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Joaquim, integrante da carreira diplomática portuguesa, prestando serviço em Angola, foi casado em primeiras núpcias com a atriz portuguesa Catarina, tendo nascido a filha Josefina. Posteriormente, Joaquim se separou e casou-se com Rúbia, tenista e brasileira naturalizada, tendo nascido da união a filha Sandra. Josefina e Sandra nasceram em Angola quando apenas o genitor estava a serviço de Portugal. Tendo interesse que as filhas sigam a carreira diplomática, mas pela República Federativa do Brasil, assinale a alternativa correta à luz das disposições da Constituição de 1988.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Josefina pode se tornar brasileira naturalizada se comprovar idoneidade moral e vier a residir por um ano na República Federativa do Brasil, sendo permitido seguir a carreira diplomática brasileira.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Josefina e Sandra não podem ser consideradas brasileiras natas, não sendo, assim, permitido seguir a carreira diplomática brasileira.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Caso Sandra tenha sido registrada na repartição competente brasileira em Angola, será considerada brasileira naturalizada, podendo seguir a carreira diplomática.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Sandra poderá seguir a carreira diplomática brasileira, se vier a residir no Brasil e optar, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira.",
                "correta": true,
                "glosa": "filha de brasileira nascida no estrangeiro: nata pela alínea \"c\" (residência + opção após a maioridade); carreira diplomática é privativa de nato (§3º, V)."
              },
              {
                "letra": "e",
                "texto": "Josefina e Sandra podem seguir a carreira diplomática brasileira se adquirirem a nacionalidade brasileira e houver reciprocidade em favor dos brasileiros, exigida residência permanente no Brasil.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — Josefina, portuguesa, pode se naturalizar com 1 ano de residência e idoneidade moral (II, \"a\"), MAS a carreira diplomática é privativa de brasileiro nato (§3º, V): a naturalizada não pode segui-la",
              "b": "Errada — Sandra pode ser brasileira NATA: filha de Rúbia, brasileira, nascida no estrangeiro, pode optar pela nacionalidade brasileira após residir no Brasil e atingir a maioridade (I, \"c\")",
              "c": "Errada — se Sandra for registrada em repartição brasileira competente, será considerada brasileira NATA, não naturalizada (I, \"c\")",
              "d": "Certa — Sandra, filha de brasileira nascida no estrangeiro, é nata se vier a residir no Brasil e optar, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira (I, \"c\"); sendo nata, pode seguir a carreira diplomática (§3º, V)",
              "e": "Errada — a reciprocidade do §1º dá ao português com residência permanente os direitos inerentes ao brasileiro, SALVO os casos previstos na Constituição — a carreira diplomática é privativa de nato (§3º, V); e Sandra nem é portuguesa."
            }
          },
          {
            "id": "Q37-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Joaquim, português, casado em primeiras núpcias com a atriz portuguesa Catarina, teve a filha Josefina, nascida em Angola. Posteriormente, Joaquim se separou e casou-se com Rúbia, {{negrito|angolana}}, tendo nascido da união a filha Sandra, também em Angola. Josefina e Sandra desejam seguir a carreira diplomática brasileira. Assinale a alternativa correta à luz das disposições da Constituição de 1988.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Josefina pode se tornar brasileira naturalizada se comprovar idoneidade moral e vier a residir por um ano na República Federativa do Brasil, sendo permitido seguir a carreira diplomática brasileira.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Josefina e Sandra não podem ser consideradas brasileiras natas, não sendo, assim, permitido seguir a carreira diplomática brasileira.",
                "correta": true,
                "glosa": "nenhuma das duas é filha de brasileiro; a carreira diplomática é privativa de nato (§3º, V)."
              },
              {
                "letra": "c",
                "texto": "Caso Sandra tenha sido registrada na repartição competente brasileira em Angola, será considerada brasileira naturalizada, podendo seguir a carreira diplomática.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Sandra poderá seguir a carreira diplomática brasileira, se vier a residir no Brasil e optar, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Josefina e Sandra podem seguir a carreira diplomática brasileira se adquirirem a nacionalidade brasileira e houver reciprocidade em favor dos brasileiros, exigida residência permanente no Brasil.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "neste enredo, nenhuma das duas é filha de brasileiro (Joaquim é português, Catarina é portuguesa, Rúbia é angolana) — nenhuma pode ser nata pela alínea \"c\".",
            "porquePorAlternativa": {
              "a": "Errada — Josefina pode se naturalizar com 1 ano e idoneidade moral (II, \"a\"), MAS a carreira diplomática é privativa de brasileiro nato (§3º, V): a naturalizada não pode segui-la",
              "b": "Certa — nenhuma das duas pode ser considerada brasileira nata (nenhuma é filha de brasileiro — I, \"c\" não se aplica; nasceram em Angola — I, \"a\" não se aplica; nenhum dos pais estava a serviço do Brasil — I, \"b\" não se aplica) e, não sendo natas, não podem seguir a carreira diplomática (§3º, V)",
              "c": "Errada — o registro em repartição brasileira competente só faz nata a filha de brasileiro (I, \"c\"); Sandra não é filha de brasileira, e mesmo naturalizada não poderia seguir a carreira diplomática (§3º, V)",
              "d": "Errada — a residência + opção após a maioridade só faz nata a filha de brasileiro (I, \"c\"); Sandra não é filha de brasileira",
              "e": "Errada — a reciprocidade do §1º dá ao português com residência permanente os direitos inerentes ao brasileiro, SALVO os casos previstos na Constituição — a carreira diplomática é privativa de nato (§3º, V); e Sandra nem é portuguesa."
            }
          },
          {
            "id": "Q37-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Joaquim, integrante da carreira diplomática portuguesa, prestando serviço em Angola, foi casado em primeiras núpcias com a atriz portuguesa Catarina, tendo nascido a filha Josefina. Posteriormente, Joaquim se separou e casou-se com Rúbia, tenista e brasileira naturalizada, tendo nascido da união a filha Sandra. Josefina e Sandra nasceram em Angola quando apenas o genitor estava a serviço de Portugal. Sobre o {{negrito|registro do nascimento em repartição brasileira competente}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Josefina pode se tornar brasileira naturalizada se comprovar idoneidade moral e vier a residir por um ano na República Federativa do Brasil, sendo permitido seguir a carreira diplomática brasileira.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Josefina e Sandra não podem ser consideradas brasileiras natas, não sendo, assim, permitido seguir a carreira diplomática brasileira.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Caso Sandra tenha sido registrada na repartição competente brasileira em Angola, será considerada brasileira naturalizada, podendo seguir a carreira diplomática.",
                "correta": true,
                "glosa": "registrada, Sandra é NATA, não naturalizada (I, \"c\")."
              },
              {
                "letra": "d",
                "texto": "Sandra poderá seguir a carreira diplomática brasileira, se vier a residir no Brasil e optar, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Josefina e Sandra podem seguir a carreira diplomática brasileira se adquirirem a nacionalidade brasileira e houver reciprocidade em favor dos brasileiros, exigida residência permanente no Brasil.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o registro do nascimento em repartição brasileira competente}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a naturalização de Josefina e a carreira diplomática (II, \"a\" + §3º, V), mas não trata do registro",
              "b": "Errada para o comando — é uma afirmação incorreta sobre a condição de nata das duas (Sandra pode ser nata, I, \"c\"), mas não trata do registro",
              "c": "Certa — é a incorreta sobre o registro: se Sandra for registrada em repartição brasileira competente, será considerada brasileira NATA, não naturalizada (I, \"c\")",
              "d": "Errada para o comando — é uma afirmação CORRETA sobre a residência + opção de Sandra (I, \"c\"), mas não é a incorreta pedida, e não trata do registro",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a reciprocidade (§1º + §3º, V), mas não trata do registro."
            }
          }
        ]
      },
      {
        "id": "Q38",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, Oficial de Justiça, Q47 — Qconcursos Q3253575; gabarito original: E; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q38",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Leopoldo tem 17 anos, é boliviano, vive no Brasil há dezesseis anos ininterruptos, não tem condenação penal e atualmente não estuda nem trabalha. Madalena é natural de Cabo Verde, tem 35 anos, está desempregada e reside há três anos ininterruptos no Brasil. Rodrigo tem 21 anos, é brasileiro nato e deseja requerer, perante a autoridade competente, a perda da nacionalidade brasileira. Com base na situação apresentada e no disposto na Constituição Federal, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ao completar 18 anos, Leopoldo deverá realizar o alistamento eleitoral, pois, ao atingir a maioridade civil, ele será automaticamente considerado brasileiro naturalizado, uma vez que preenche todos os requisitos exigidos pela legislação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Como Madalena é originária de país de língua portuguesa, para obter a nacionalidade brasileira, precisa comprovar apenas residência por um ano ininterrupto, idoneidade moral e estar trabalhando há pelo menos seis meses, ainda que informalmente.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Leopoldo somente poderá requerer a nacionalidade brasileira em quatro anos, pois a legislação estabelece a necessária residência ininterrupta no Brasil por pelo menos vinte anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se Madalena obtiver a naturalização brasileira, caso ela seja condenada pelo cometimento do crime de peculato, sua naturalização será cancelada, por se considerar a atividade como nociva ao interesse nacional.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Caso Rodrigo renuncie à nacionalidade, tal fato não impedirá que ele readquira sua nacionalidade brasileira originária, inclusive podendo se tornar, no futuro, Ministro do Supremo Tribunal Federal.",
                "correta": true,
                "glosa": "a renúncia não impede readquirir a nacionalidade originária (§5º); Ministro do STF é cargo privativo de nato (§3º, IV)."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a naturalização não é automática: o estrangeiro deve REQUERER a nacionalidade (II, \"b\"), e o estrangeiro não pode se alistar como eleitor (art. 14, §2º); Leopoldo, com 16 anos de residência ininterrupta e sem condenação penal, já preenche os requisitos do II, \"b\" — mas a naturalização depende do requerimento dele, não da maioridade",
              "b": "Errada — para originária de país de língua portuguesa, a naturalização exige APENAS residência por um ano ininterrupto e idoneidade moral (II, \"a\"); não há exigência de estar trabalhando há seis meses",
              "c": "Errada — a naturalização ordinária exige residência ininterrupta por MAIS DE 15 ANOS (II, \"b\"), não 20; Leopoldo, com 16 anos, já pode requerer (não precisa esperar quatro anos)",
              "d": "Errada — o cancelamento da naturalização exige sentença judicial, por fraude no processo de naturalização OU atentado contra a ordem constitucional e o Estado Democrático (§4º, I); peculato não é nenhuma das duas hipóteses",
              "e": "Certa — a renúncia da nacionalidade não impede o interessado de readquirir sua nacionalidade brasileira originária (§5º); sendo nato, Rodrigo pode ocupar cargo privativo de nato, inclusive Ministro do STF (§3º, IV)."
            }
          },
          {
            "id": "Q38-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Leopoldo tem 17 anos, é boliviano, vive no Brasil há dezesseis anos ininterruptos, não tem condenação penal e atualmente não estuda nem trabalha. Madalena é natural de Cabo Verde, tem 35 anos, está desempregada e reside há três anos ininterruptos no Brasil. Rodrigo tem 21 anos, é brasileiro nato e deseja requerer, perante a autoridade competente, a perda da nacionalidade brasileira. Sobre o {{negrito|prazo de residência exigido para a naturalização de Leopoldo}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ao completar 18 anos, Leopoldo deverá realizar o alistamento eleitoral, pois, ao atingir a maioridade civil, ele será automaticamente considerado brasileiro naturalizado, uma vez que preenche todos os requisitos exigidos pela legislação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Como Madalena é originária de país de língua portuguesa, para obter a nacionalidade brasileira, precisa comprovar apenas residência por um ano ininterrupto, idoneidade moral e estar trabalhando há pelo menos seis meses, ainda que informalmente.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Leopoldo somente poderá requerer a nacionalidade brasileira em quatro anos, pois a legislação estabelece a necessária residência ininterrupta no Brasil por pelo menos vinte anos.",
                "correta": true,
                "glosa": "o prazo é de mais de 15 anos (II, \"b\"), não 20."
              },
              {
                "letra": "d",
                "texto": "Se Madalena obtiver a naturalização brasileira, caso ela seja condenada pelo cometimento do crime de peculato, sua naturalização será cancelada, por se considerar a atividade como nociva ao interesse nacional.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Caso Rodrigo renuncie à nacionalidade, tal fato não impedirá que ele readquira sua nacionalidade brasileira originária, inclusive podendo se tornar, no futuro, Ministro do Supremo Tribunal Federal.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o prazo de residência para a naturalização de Leopoldo}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre o alistamento e a naturalização automática (II, \"b\" + art. 14, §2º), mas não trata do prazo de residência",
              "b": "Errada para o comando — é uma afirmação incorreta sobre os requisitos de Madalena (II, \"a\": só 1 ano + idoneidade moral), mas não trata do prazo de Leopoldo",
              "c": "Certa — é a incorreta sobre o prazo: a naturalização ordinária exige residência ininterrupta por MAIS DE 15 ANOS (II, \"b\"), não 20; Leopoldo, com 16 anos, já pode requerer",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o cancelamento da naturalização (§4º, I), mas não trata do prazo de residência",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a renúncia e a readquisição (§5º + §3º, IV), mas não é a incorreta pedida, e não trata do prazo de residência."
            }
          },
          {
            "id": "Q38-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Leopoldo tem 17 anos, é boliviano, vive no Brasil há dezesseis anos ininterruptos, não tem condenação penal e atualmente não estuda nem trabalha. Madalena é natural de Cabo Verde, tem 35 anos, está desempregada e reside há três anos ininterruptos no Brasil. Rodrigo tem 21 anos, é brasileiro nato e deseja requerer, perante a autoridade competente, a perda da nacionalidade brasileira. Sobre o {{negrito|cancelamento da naturalização}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ao completar 18 anos, Leopoldo deverá realizar o alistamento eleitoral, pois, ao atingir a maioridade civil, ele será automaticamente considerado brasileiro naturalizado, uma vez que preenche todos os requisitos exigidos pela legislação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Como Madalena é originária de país de língua portuguesa, para obter a nacionalidade brasileira, precisa comprovar apenas residência por um ano ininterrupto, idoneidade moral e estar trabalhando há pelo menos seis meses, ainda que informalmente.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Leopoldo somente poderá requerer a nacionalidade brasileira em quatro anos, pois a legislação estabelece a necessária residência ininterrupta no Brasil por pelo menos vinte anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se Madalena obtiver a naturalização brasileira, caso ela seja condenada pelo cometimento do crime de peculato, sua naturalização será cancelada, por se considerar a atividade como nociva ao interesse nacional.",
                "correta": true,
                "glosa": "o cancelamento exige sentença judicial por fraude ou atentado contra a ordem constitucional (§4º, I); peculato não é nenhuma das duas."
              },
              {
                "letra": "e",
                "texto": "Caso Rodrigo renuncie à nacionalidade, tal fato não impedirá que ele readquira sua nacionalidade brasileira originária, inclusive podendo se tornar, no futuro, Ministro do Supremo Tribunal Federal.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o cancelamento da naturalização}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre o alistamento e a naturalização automática (II, \"b\" + art. 14, §2º), mas não trata do cancelamento",
              "b": "Errada para o comando — é uma afirmação incorreta sobre os requisitos de Madalena (II, \"a\"), mas não trata do cancelamento",
              "c": "Errada para o comando — é uma afirmação incorreta sobre o prazo de residência (II, \"b\": mais de 15 anos), mas não trata do cancelamento",
              "d": "Certa — é a incorreta sobre o cancelamento: ele exige sentença judicial, por fraude relacionada ao processo de naturalização OU atentado contra a ordem constitucional e o Estado Democrático (§4º, I); peculato não é nenhuma das duas hipóteses",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a renúncia e a readquisição (§5º + §3º, IV), mas não é a incorreta pedida, e não trata do cancelamento."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "titulo": "CF, arts. 37–41 — Responsabilidade civil do Estado, art. 37, §6º",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 37, §6º",
        "titulo": "Responsabilidade civil do Estado",
        "texto": "§ 6º As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.",
        "chaves": "quem responde DIRETAMENTE pelo dano é a pessoa jurídica (pública OU privada prestadora de serviço público), de forma OBJETIVA — não precisa provar dolo ou culpa do agente para responsabilizar a pessoa jurídica; o agente só responde em REGRESSO, e só com DOLO OU CULPA; identificar o agente não transfere a responsabilidade direta para ele; o §6º não condiciona a responsabilidade a nenhum percentual de capital."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Responde a pessoa jurídica, objetivamente; o agente só em regresso, com dolo ou culpa."
      }
    ],
    "insight": "Se cobrou \"quem responde pelo dano\" → {{negrito|a pessoa jurídica prestadora, objetivamente; o agente só em regresso, com dolo ou culpa}} (Q39, B; Q8, C). Como descobrir: pergunte primeiro QUEM responde diretamente — é sempre a pessoa jurídica (pública ou privada prestadora); depois pergunte SE o agente responde — só em regresso, e só com dolo ou culpa. {{negrito|A banca troca o ator}} (o agente no lugar da pessoa jurídica) {{negrito|e o elemento subjetivo}} (só dolo, sem culpa; ou sem dolo nem culpa).",
    "questoes": [
      {
        "id": "Q39",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, reaplicação, Q50 — Qconcursos Q3252518; gabarito original: B; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q39",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "José Inocêncio trabalha para uma empresa de direito privado, que presta serviço público, e, durante o exercício das suas funções, veio a causar danos a Maria das Dores, que é uma usuária do serviço. Nessa situação hipotética, considerando o disposto na Constituição Federal, é correto afirmar que José Inocêncio",
            "alternativas": [
              {
                "letra": "a",
                "texto": "responderá diretamente pelos danos causados a Maria, ainda que não tenha agido com dolo ou culpa, devendo a empresa ressarcir os prejuízos no caso de José Inocêncio não possuir patrimônio suficiente para reparar os danos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "deverá responder em ação regressiva, no caso de ter agido com dolo ou culpa, se a empresa for responsabilizada pelos danos causados a Maria.",
                "correta": true,
                "glosa": "o agente responde em regresso, com dolo ou culpa (§6º)."
              },
              {
                "letra": "c",
                "texto": "deverá ser responsabilizado diretamente pelos danos causados a Maria das Dores, desde que tenha agido com dolo, mas a empresa não será responsabilizada, por ser uma empresa privada.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "deverá responder em ação regressiva, se a empresa for responsabilizada pelos danos causados a Maria, desde que tenha havido dolo, não podendo José Inocêncio responder no caso de mera culpa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não responderá pelos danos, nem mesmo de forma regressiva, uma vez que, nesse caso, a responsabilidade é integral da empresa prestadora do serviço, que deverá ressarcir os prejuízos causados a Maria.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — quem responde diretamente pelos danos é a empresa prestadora, de forma objetiva (§6º); o agente não responde diretamente, ainda que sem dolo ou culpa",
              "b": "Certa — a empresa prestadora responde pelos danos de seus agentes (§6º), assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa",
              "c": "Errada — a empresa privada prestadora de serviço público também responde pelos danos de seus agentes (§6º); e o agente não responde diretamente, só em regresso",
              "d": "Errada — o regresso cabe nos casos de dolo OU culpa (§6º); a mera culpa também autoriza o regresso",
              "e": "Errada — o agente responde sim, em ação regressiva, se tiver agido com dolo ou culpa (§6º); a responsabilidade da empresa não exclui o regresso."
            }
          },
          {
            "id": "Q39-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "José Inocêncio trabalha para uma empresa de direito privado, que presta serviço público, e, durante o exercício das suas funções, veio a causar danos a Maria das Dores, que é uma usuária do serviço. Sobre a {{negrito|responsabilidade da empresa privada prestadora de serviço público}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "responderá diretamente pelos danos causados a Maria, ainda que não tenha agido com dolo ou culpa, devendo a empresa ressarcir os prejuízos no caso de José Inocêncio não possuir patrimônio suficiente para reparar os danos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "deverá responder em ação regressiva, no caso de ter agido com dolo ou culpa, se a empresa for responsabilizada pelos danos causados a Maria.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "deverá ser responsabilizado diretamente pelos danos causados a Maria das Dores, desde que tenha agido com dolo, mas a empresa não será responsabilizada, por ser uma empresa privada.",
                "correta": true,
                "glosa": "a pessoa jurídica de direito privado prestadora de serviço público também responde (§6º)."
              },
              {
                "letra": "d",
                "texto": "deverá responder em ação regressiva, se a empresa for responsabilizada pelos danos causados a Maria, desde que tenha havido dolo, não podendo José Inocêncio responder no caso de mera culpa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não responderá pelos danos, nem mesmo de forma regressiva, uma vez que, nesse caso, a responsabilidade é integral da empresa prestadora do serviço, que deverá ressarcir os prejuízos causados a Maria.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a responsabilidade da empresa privada prestadora}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a responsabilidade direta do agente (§6º), mas não trata da responsabilidade da empresa privada",
              "b": "Errada para o comando — é uma afirmação CORRETA sobre o regresso (dolo ou culpa, §6º), mas não é a incorreta pedida, e não trata da responsabilidade da empresa privada",
              "c": "Certa — é a incorreta sobre a empresa privada: as pessoas jurídicas de direito privado prestadoras de serviços públicos também respondem pelos danos de seus agentes (§6º); e o agente não responde diretamente, só em regresso",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o elemento subjetivo do regresso (§6º: dolo OU culpa), mas não trata da responsabilidade da empresa privada",
              "e": "Errada para o comando — é uma afirmação incorreta sobre o regresso (§6º: o agente responde regressivamente com dolo ou culpa), mas não trata da responsabilidade da empresa privada."
            }
          },
          {
            "id": "Q39-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "José Inocêncio trabalha para uma empresa de direito privado, que presta serviço público, e, durante o exercício das suas funções, veio a causar danos a Maria das Dores, que é uma usuária do serviço. A apuração concluiu que José Inocêncio agiu {{negrito|sem dolo e sem culpa}}. Nessa situação hipotética, considerando o disposto na Constituição Federal, é correto afirmar que José Inocêncio",
            "alternativas": [
              {
                "letra": "a",
                "texto": "responderá diretamente pelos danos causados a Maria, ainda que não tenha agido com dolo ou culpa, devendo a empresa ressarcir os prejuízos no caso de José Inocêncio não possuir patrimônio suficiente para reparar os danos.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "deverá responder em ação regressiva, no caso de ter agido com dolo ou culpa, se a empresa for responsabilizada pelos danos causados a Maria.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "deverá ser responsabilizado diretamente pelos danos causados a Maria das Dores, desde que tenha agido com dolo, mas a empresa não será responsabilizada, por ser uma empresa privada.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "deverá responder em ação regressiva, se a empresa for responsabilizada pelos danos causados a Maria, desde que tenha havido dolo, não podendo José Inocêncio responder no caso de mera culpa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não responderá pelos danos, nem mesmo de forma regressiva, uma vez que, nesse caso, a responsabilidade é integral da empresa prestadora do serviço, que deverá ressarcir os prejuízos causados a Maria.",
                "correta": true,
                "glosa": "sem dolo e sem culpa, não há regresso (§6º); a empresa responde objetivamente."
              }
            ],
            "gabarito": "E",
            "porque": "neste enredo, José Inocêncio agiu sem dolo e sem culpa — não há regresso.",
            "porquePorAlternativa": {
              "a": "Errada — quem responde diretamente é a empresa (§6º); o agente não responde diretamente, ainda que sem dolo ou culpa",
              "b": "Errada — o regresso exige dolo ou culpa (§6º); neste caso não houve nem dolo nem culpa, então não há regresso",
              "c": "Errada — a empresa privada prestadora também responde (§6º); e o agente não responde diretamente, só em regresso",
              "d": "Errada — o regresso exige dolo ou culpa (§6º); neste caso não houve nem dolo nem culpa, então não há regresso — e a mera culpa, se houvesse, autorizaria o regresso",
              "e": "Certa — sem dolo e sem culpa, José Inocêncio não responde pelos danos, nem mesmo de forma regressiva (§6º: o regresso só cabe nos casos de dolo ou culpa); a empresa prestadora responde objetivamente e ressarce os prejuízos."
            }
          }
        ]
      },
      {
        "id": "Q40",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, CREF-4, Agente de Fiscalização, Q36 — Qconcursos Q3782840; \"Mesma banca, outros cargos\"; gabarito original: C; ordem do Caderno Muse; gabarito confirmado no DOU de 16/12/2025, Seção 3 — divulgação preliminar; o definitivo pós-recursos não foi localizado, ver cabeçalho",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q40",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Considere que a Sociedade de Economia Mista Mais Água, pessoa jurídica de direito privado, presta o serviço público de tratamento e fornecimento de água no Município ABC. Na última segunda-feira, imbuído do desejo de prejudicar seu chefe imediato, Gabriel, empregado público responsável pela adição de cloro na água, despejou uma quantidade além da indicada, o que ocasionou problemas de saúde em diversos munícipes. Com base na situação hipotética apresentada e no disposto na Constituição Federal, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "como é possível identificar o agente responsável pela conduta, Gabriel deverá ser imediatamente responsabilizado pelos danos causados.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a Sociedade de Economia Mista Mais Água só será a responsável direta pela reparação dos danos se o Município ABC for detentor de mais de cinquenta por cento de seu capital.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a Sociedade de Economia Mista Mais Água responderá pelos danos provocados por Gabriel, assegurado o direito de regresso contra ele se verificado o dolo ou a culpa.",
                "correta": true,
                "glosa": "a pessoa jurídica de direito privado prestadora responde objetivamente; regresso com dolo ou culpa (§6º)."
              },
              {
                "letra": "d",
                "texto": "Gabriel só será responsabilizado se comprovado que agiu com dolo.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a Sociedade de Economia Mista Mais Água só será a responsável direta pela reparação dos danos se o Município ABC for detentor de pelo menos vinte e cinco por cento de seu capital.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — identificar o agente não transfere a responsabilidade direta para ele: quem responde diretamente é a pessoa jurídica prestadora (§6º); o agente só responde em regresso",
              "b": "Errada — o §6º não condiciona a responsabilidade da prestadora a nenhum percentual de capital do Município",
              "c": "Certa — a Sociedade de Economia Mista, pessoa jurídica de direito privado prestadora de serviço público, responde pelos danos de seus agentes (§6º), assegurado o regresso contra o responsável nos casos de dolo ou culpa",
              "d": "Errada — o regresso cabe nos casos de dolo OU culpa (§6º); a culpa também autoriza o regresso",
              "e": "Errada — o §6º não condiciona a responsabilidade da prestadora a nenhum percentual de capital do Município."
            }
          },
          {
            "id": "Q40-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Considere que a Sociedade de Economia Mista Mais Água, pessoa jurídica de direito privado, presta o serviço público de tratamento e fornecimento de água no Município ABC. Na última segunda-feira, imbuído do desejo de prejudicar seu chefe imediato, Gabriel, empregado público responsável pela adição de cloro na água, despejou uma quantidade além da indicada, o que ocasionou problemas de saúde em diversos munícipes. Sobre a {{negrito|responsabilidade direta e imediata de Gabriel}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "como é possível identificar o agente responsável pela conduta, Gabriel deverá ser imediatamente responsabilizado pelos danos causados.",
                "correta": true,
                "glosa": "quem responde diretamente é a pessoa jurídica (§6º); o agente só responde em regresso."
              },
              {
                "letra": "b",
                "texto": "a Sociedade de Economia Mista Mais Água só será a responsável direta pela reparação dos danos se o Município ABC for detentor de mais de cinquenta por cento de seu capital.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a Sociedade de Economia Mista Mais Água responderá pelos danos provocados por Gabriel, assegurado o direito de regresso contra ele se verificado o dolo ou a culpa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Gabriel só será responsabilizado se comprovado que agiu com dolo.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a Sociedade de Economia Mista Mais Água só será a responsável direta pela reparação dos danos se o Município ABC for detentor de pelo menos vinte e cinco por cento de seu capital.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a responsabilidade direta e imediata de Gabriel}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre a responsabilidade direta do agente: quem responde diretamente é a pessoa jurídica prestadora (§6º); identificar o agente não o torna responsável direto — ele só responde em regresso, com dolo ou culpa",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o percentual de capital (§6º não condiciona a nada), mas não trata da responsabilidade direta de Gabriel",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre a responsabilidade da Sociedade de Economia Mista e o regresso (§6º), mas não é a incorreta pedida",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o elemento subjetivo do regresso (§6º: dolo OU culpa), mas não trata da responsabilidade direta de Gabriel",
              "e": "Errada para o comando — é uma afirmação incorreta sobre o percentual de capital (§6º não condiciona a nada), mas não trata da responsabilidade direta de Gabriel."
            }
          },
          {
            "id": "Q40-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Considere que a Sociedade de Economia Mista Mais Água, pessoa jurídica de direito privado, presta o serviço público de tratamento e fornecimento de água no Município ABC. Na última segunda-feira, imbuído do desejo de prejudicar seu chefe imediato, Gabriel, empregado público responsável pela adição de cloro na água, despejou uma quantidade além da indicada, o que ocasionou problemas de saúde em diversos munícipes. Sobre o {{negrito|elemento subjetivo exigido para o regresso contra Gabriel}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "como é possível identificar o agente responsável pela conduta, Gabriel deverá ser imediatamente responsabilizado pelos danos causados.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a Sociedade de Economia Mista Mais Água só será a responsável direta pela reparação dos danos se o Município ABC for detentor de mais de cinquenta por cento de seu capital.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a Sociedade de Economia Mista Mais Água responderá pelos danos provocados por Gabriel, assegurado o direito de regresso contra ele se verificado o dolo ou a culpa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Gabriel só será responsabilizado se comprovado que agiu com dolo.",
                "correta": true,
                "glosa": "o regresso cabe com dolo OU culpa (§6º)."
              },
              {
                "letra": "e",
                "texto": "a Sociedade de Economia Mista Mais Água só será a responsável direta pela reparação dos danos se o Município ABC for detentor de pelo menos vinte e cinco por cento de seu capital.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o elemento subjetivo do regresso}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a responsabilidade direta do agente (§6º), mas não trata do elemento subjetivo do regresso",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o percentual de capital (§6º não condiciona a nada), mas não trata do elemento subjetivo do regresso",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre a responsabilidade da Sociedade de Economia Mista e o regresso com dolo ou culpa (§6º), mas não é a incorreta pedida",
              "d": "Certa — é a incorreta sobre o elemento subjetivo: o regresso cabe nos casos de dolo OU culpa (§6º); a culpa também autoriza o regresso",
              "e": "Errada para o comando — é uma afirmação incorreta sobre o percentual de capital (§6º não condiciona a nada), mas não trata do elemento subjetivo do regresso."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 21,
    "titulo": "CF, arts. 37–41 — Servidores (teto, art. 37, XI + concurso, art. 37, II)",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 37, II",
        "titulo": "Concurso público",
        "texto": "II - a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei, ressalvadas as nomeações para cargo em comissão declarado em lei de livre nomeação e exoneração;",
        "chaves": "a investidura em cargo OU emprego público depende de concurso — vale para o celetista e para o estatutário; a ressalva é só para o cargo em comissão de livre nomeação e exoneração."
      },
      {
        "lei": "CF",
        "artigo": "art. 37, XI",
        "titulo": "Teto remuneratório",
        "texto": "XI - a remuneração e o subsídio dos ocupantes de cargos, funções e empregos públicos da administração direta, autárquica e fundacional, dos membros de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios, dos detentores de mandato eletivo e dos demais agentes políticos e os proventos, pensões ou outra espécie remuneratória, percebidos cumulativamente ou não, incluídas as vantagens pessoais ou de qualquer outra natureza, não poderão exceder o subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, aplicando-se como limite, nos Municípios, o subsídio do Prefeito, e nos Estados e no Distrito Federal, o subsídio mensal do Governador no âmbito do Poder Executivo, o subsídio dos Deputados Estaduais e Distritais no âmbito do Poder Legislativo e o subsídio dos Desembargadores do Tribunal de Justiça, limitado a noventa inteiros e vinte e cinco centésimos por cento do subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, no âmbito do Poder Judiciário, aplicável este limite aos membros do Ministério Público, aos Procuradores e aos Defensores Públicos;",
        "chaves": "o teto alcança a administração DIRETA, AUTÁRQUICA e FUNDACIONAL — o servidor de autarquia está sujeito ao teto; no Executivo estadual, o teto é o subsídio do GOVERNADOR; no Judiciário, o dos Desembargadores (limitado a 90,25% do STF); no Legislativo, o dos Deputados."
      },
      {
        "lei": "CF",
        "artigo": "art. 40, §14",
        "titulo": "Previdência complementar e limite do RGPS",
        "texto": "§ 14. A União, os Estados, o Distrito Federal e os Municípios instituirão, por lei de iniciativa do respectivo Poder Executivo, regime de previdência complementar para servidores públicos ocupantes de cargo efetivo, observado o limite máximo dos benefícios do Regime Geral de Previdência Social para o valor das aposentadorias e das pensões em regime próprio de previdência social, ressalvado o disposto no § 16.",
        "chaves": "instituído o regime de previdência complementar, o valor das aposentadorias e pensões do regime próprio observa o limite máximo dos benefícios do RGPS — os proventos não podem superar o teto do RGPS."
      },
      {
        "lei": "CF",
        "artigo": "art. 40, §15",
        "titulo": "Modalidade do regime de previdência complementar",
        "texto": "§ 15. O regime de previdência complementar de que trata o § 14 oferecerá plano de benefícios somente na modalidade contribuição definida, observará o disposto no art. 202 e será efetivado por intermédio de entidade fechada de previdência complementar ou de entidade aberta de previdência complementar.",
        "chaves": "o plano de benefícios é SOMENTE na modalidade CONTRIBUIÇÃO DEFINIDA — \"benefício definido\" não existe no regime de previdência complementar."
      },
      {
        "lei": "CF",
        "artigo": "art. 40, §16",
        "titulo": "Opção prévia e expressa",
        "texto": "§ 16 - Somente mediante sua prévia e expressa opção, o disposto nos §§ 14 e 15 poderá ser aplicado ao servidor que tiver ingressado no serviço público até a data da publicação do ato de instituição do correspondente regime de previdência complementar.",
        "chaves": "para quem já estava no serviço público quando o regime foi instituído, a aplicação depende de opção prévia e expressa."
      },
      {
        "lei": "CF",
        "artigo": "art. 41, caput e §2º",
        "titulo": "Estabilidade",
        "texto": "Art. 41. São estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público.\n§ 2º Invalidada por sentença judicial a demissão do servidor estável, será ele reintegrado, e o eventual ocupante da vaga, se estável, reconduzido ao cargo de origem, sem direito a indenização, aproveitado em outro cargo ou posto em disponibilidade com remuneração proporcional ao tempo de serviço.\nInformações-chave (regimes — sem artigo na leitura, só para distinguir os distratores): o empregado público celetista é regido pela Consolidação das Leis do Trabalho (CLT), pela legislação esparsa e pela lei do órgão contratante, e é segurado do Regime Geral de Previdência Social (RGPS); o servidor estatutário é regido pelo estatuto (no Estado de São Paulo, a Lei nº 10.261/1968), toma posse por nomeação e é segurado do regime próprio de previdência social (RPPS). O processo administrativo disciplinar (PAD) é do regime estatutário — a demissão do celetista não exige PAD.",
        "chaves": "a estabilidade é só do servidor nomeado para CARGO de provimento efetivo, após 3 anos de efetivo exercício — o empregado público celetista NÃO adquire estabilidade; o §2º trata do ocupante da vaga quando a demissão do estável é invalidada (não do decreto de reintegração — ver Lei 10.261/1968, art. 32, no cabeçalho)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O teto muda com o Poder e os regimes não se misturam: concurso para cargo e emprego, previdência complementar de contribuição definida e estabilidade só no cargo efetivo após três anos."
      }
    ],
    "insight": "Se cobrou \"teto remuneratório\" → pergunte o PODER: {{negrito|Executivo estadual = Governador; Judiciário = Desembargador (90,25% do STF); Legislativo = Deputado}} (Q41, B). Se cobrou \"celetista × estatutário\" → separe os regimes: {{negrito|CLT de um lado, estatuto do outro; o que vale para um não vale para o outro}} (Q42, A). Como descobrir: o teto muda com o Poder — {{negrito|a banca troca o Poder}}; e os regimes não se misturam — {{negrito|a banca troca o regime}} (PAD no celetista; estabilidade no celetista; RPPS no celetista; \"empregado público\" no estatutário).",
    "questoes": [
      {
        "id": "Q41",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q34 — Qconcursos Q3769014; gabarito original: B; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q41",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "O engenheiro Alípio foi admitido como servidor público concursado de autarquia estadual, tendo se efetivado. É correto afirmar, à luz do disposto na Constituição de 1988, que Alípio",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não estará sujeito a teto remuneratório mensal máximo por ser servidor público da administração indireta estadual.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "estará sujeito ao limite remuneratório mensal máximo pago a título de subsídio ao Governador do Estado.",
                "correta": true,
                "glosa": "servidor de autarquia do Executivo estadual: teto é o subsídio do Governador (XI)."
              },
              {
                "letra": "c",
                "texto": "caso instituído pelo estado-membro, poderá aderir a plano de previdência complementar na modalidade benefício definido, observado o limite máximo previsto para o regime geral da previdência social.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "estará sujeito ao teto remuneratório mensal máximo pago a título de subsídio aos Desembargadores do Tribunal de Justiça Estadual.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "poderá ter seus proventos de aposentadoria do regime próprio de previdência superiores ao limite máximo fixado pelo Regime Geral de Previdência Social, observadas as normas constitucionais relativas ao regime de previdência complementar.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — o teto do art. 37, XI, alcança a administração direta, AUTÁRQUICA e fundacional: o servidor de autarquia está sujeito ao teto",
              "b": "Certa — Alípio é servidor de autarquia estadual, ou seja, do Poder Executivo estadual: o teto é o subsídio mensal do Governador (XI)",
              "c": "Errada — o regime de previdência complementar oferece plano de benefícios SOMENTE na modalidade contribuição definida (art. 40, §15); \"benefício definido\" não existe",
              "d": "Errada — o subsídio dos Desembargadores é o teto do Poder JUDICIÁRIO (XI), limitado a 90,25% do STF; Alípio é do Executivo, cujo teto é o subsídio do Governador",
              "e": "Errada — instituído o regime de previdência complementar, o valor das aposentadorias e pensões do regime próprio observa o limite máximo dos benefícios do RGPS (art. 40, §14); os proventos não podem superá-lo."
            }
          },
          {
            "id": "Q41-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "O engenheiro Alípio foi admitido como servidor público concursado de autarquia estadual, tendo se efetivado. Sobre o {{negrito|teto remuneratório do servidor de autarquia}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não estará sujeito a teto remuneratório mensal máximo por ser servidor público da administração indireta estadual.",
                "correta": true,
                "glosa": "o teto alcança a administração autárquica (XI)."
              },
              {
                "letra": "b",
                "texto": "estará sujeito ao limite remuneratório mensal máximo pago a título de subsídio ao Governador do Estado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "caso instituído pelo estado-membro, poderá aderir a plano de previdência complementar na modalidade benefício definido, observado o limite máximo previsto para o regime geral da previdência social.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "estará sujeito ao teto remuneratório mensal máximo pago a título de subsídio aos Desembargadores do Tribunal de Justiça Estadual.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "poderá ter seus proventos de aposentadoria do regime próprio de previdência superiores ao limite máximo fixado pelo Regime Geral de Previdência Social, observadas as normas constitucionais relativas ao regime de previdência complementar.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o teto do servidor de autarquia}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre o teto na autarquia: o art. 37, XI, alcança a administração direta, AUTÁRQUICA e fundacional; o servidor de autarquia está sujeito ao teto",
              "b": "Errada para o comando — é uma afirmação CORRETA sobre o teto do Executivo estadual (subsídio do Governador, XI), mas não é a incorreta pedida",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a modalidade do regime de previdência complementar (art. 40, §15: só contribuição definida), mas não trata do teto da autarquia",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o teto (Desembargadores é o teto do Judiciário, XI), mas não trata da sujeição da autarquia ao teto",
              "e": "Errada para o comando — é uma afirmação incorreta sobre os proventos e o limite do RGPS (art. 40, §14), mas não trata do teto da autarquia."
            }
          },
          {
            "id": "Q41-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "O engenheiro Alípio foi admitido como servidor público concursado de autarquia estadual, tendo se efetivado. Sobre a {{negrito|modalidade do plano de previdência complementar}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não estará sujeito a teto remuneratório mensal máximo por ser servidor público da administração indireta estadual.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "estará sujeito ao limite remuneratório mensal máximo pago a título de subsídio ao Governador do Estado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "caso instituído pelo estado-membro, poderá aderir a plano de previdência complementar na modalidade benefício definido, observado o limite máximo previsto para o regime geral da previdência social.",
                "correta": true,
                "glosa": "o plano é somente na modalidade contribuição definida (art. 40, §15)."
              },
              {
                "letra": "d",
                "texto": "estará sujeito ao teto remuneratório mensal máximo pago a título de subsídio aos Desembargadores do Tribunal de Justiça Estadual.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "poderá ter seus proventos de aposentadoria do regime próprio de previdência superiores ao limite máximo fixado pelo Regime Geral de Previdência Social, observadas as normas constitucionais relativas ao regime de previdência complementar.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a modalidade do plano de previdência complementar}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre o teto na autarquia (XI), mas não trata da modalidade do plano",
              "b": "Errada para o comando — é uma afirmação CORRETA sobre o teto do Executivo estadual (subsídio do Governador, XI), mas não é a incorreta pedida",
              "c": "Certa — é a incorreta sobre a modalidade: o regime de previdência complementar oferece plano de benefícios SOMENTE na modalidade contribuição definida (art. 40, §15); \"benefício definido\" não existe",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o teto (Desembargadores é o teto do Judiciário, XI), mas não trata da modalidade do plano",
              "e": "Errada para o comando — é uma afirmação incorreta sobre os proventos e o limite do RGPS (art. 40, §14), mas não trata da modalidade do plano."
            }
          }
        ]
      },
      {
        "id": "Q42",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP, Analista de Suporte à Regulação, Q40 — Qconcursos Q3787268; \"Mesma banca, outros cargos\"; gabarito original: A; ordem do Caderno Muse; gabarito DEFINITIVO: DOE de 23/12/2025, Versão 1: 40-A; mantido após recursos, edital ARSESP de 16/01/2026",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q42",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "O ingresso na Administração Pública pode ocorrer pelo regime celetista ou estatutário. Nas duas situações, a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos. Suponha que Geraldo pretende ingressar na carreira pública; assim, ele deve ter o conhecimento de que:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "os direitos e deveres do empregado público celetista estão estabelecidos na Consolidação das Leis Trabalhistas, legislação esparsa e lei do órgão contratante.",
                "correta": true,
                "glosa": "o celetista é regido pela CLT."
              },
              {
                "letra": "b",
                "texto": "a demissão no regime celetista e no estatutário requer que seja instaurado um Processo Administrativo Disciplinar (PAD).",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "tanto o celetista como o estatutário adquirem estabilidade após um período de estágio probatório, que dura três anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o servidor estatutário é convocado mediante ato de nomeação, a tomar posse, assumindo consequentemente as suas actividades como empregado público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "no regime celetista há benefícios como a aposentadoria com regras específicas e a vinculação a um regime próprio de previdência social.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Certa — o empregado público celetista é regido pela CLT, pela legislação esparsa e pela lei do órgão contratante",
              "b": "Errada — o PAD é do regime estatutário: a demissão do celetista não exige PAD",
              "c": "Errada — a estabilidade é só do servidor nomeado para cargo de provimento efetivo, após três anos de efetivo exercício (art. 41, caput); o celetista não adquire estabilidade",
              "d": "Errada — o estatutário é convocado por nomeação a tomar posse, mas assume como SERVIDOR público, não como empregado público: empregado público é o celetista, regido pela CLT",
              "e": "Errada — o celetista é segurado do Regime Geral de Previdência Social (RGPS); o regime próprio de previdência social (RPPS) é do servidor estatutário, titular de cargo efetivo (art. 40)."
            }
          },
          {
            "id": "Q42-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O ingresso na Administração Pública pode ocorrer pelo regime celetista ou estatutário. Nas duas situações, a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos. Suponha que Geraldo pretende ingressar na carreira pública. Sobre a {{negrito|exigência de PAD para a demissão}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "os direitos e deveres do empregado público celetista estão estabelecidos na Consolidação das Leis Trabalhistas, legislação esparsa e lei do órgão contratante.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a demissão no regime celetista e no estatutário requer que seja instaurado um Processo Administrativo Disciplinar (PAD).",
                "correta": true,
                "glosa": "o PAD é do regime estatutário; a demissão do celetista não exige PAD."
              },
              {
                "letra": "c",
                "texto": "tanto o celetista como o estatutário adquirem estabilidade após um período de estágio probatório, que dura três anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o servidor estatutário é convocado mediante ato de nomeação, a tomar posse, assumindo consequentemente as suas actividades como empregado público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "no regime celetista há benefícios como a aposentadoria com regras específicas e a vinculação a um regime próprio de previdência social.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a exigência de PAD para a demissão}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação CORRETA sobre o regime do celetista (CLT), mas não é a incorreta pedida, e não trata do PAD",
              "b": "Certa — é a incorreta sobre o PAD: o processo administrativo disciplinar é do regime estatutário; a demissão do celetista não exige PAD",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a estabilidade (art. 41, caput: só o estatutário, após 3 anos), mas não trata do PAD",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a posse do estatutário (\"como empregado público\"), mas não trata do PAD",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a previdência do celetista (RGPS, não RPPS), mas não trata do PAD."
            }
          },
          {
            "id": "Q42-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "O ingresso na Administração Pública pode ocorrer pelo regime celetista ou estatutário. Nas duas situações, a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos. Suponha que Geraldo pretende ingressar na carreira pública. Sobre a {{negrito|estabilidade}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "os direitos e deveres do empregado público celetista estão estabelecidos na Consolidação das Leis Trabalhistas, legislação esparsa e lei do órgão contratante.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a demissão no regime celetista e no estatutário requer que seja instaurado um Processo Administrativo Disciplinar (PAD).",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "tanto o celetista como o estatutário adquirem estabilidade após um período de estágio probatório, que dura três anos.",
                "correta": true,
                "glosa": "a estabilidade é só do estatutário, após 3 anos de efetivo exercício (art. 41, caput)."
              },
              {
                "letra": "d",
                "texto": "o servidor estatutário é convocado mediante ato de nomeação, a tomar posse, assumindo consequentemente as suas actividades como empregado público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "no regime celetista há benefícios como a aposentadoria com regras específicas e a vinculação a um regime próprio de previdência social.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a estabilidade}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação CORRETA sobre o regime do celetista (CLT), mas não é a incorreta pedida, e não trata da estabilidade",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o PAD (só no estatutário), mas não trata da estabilidade",
              "c": "Certa — é a incorreta sobre a estabilidade: são estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público (art. 41, caput); o celetista não adquire estabilidade",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a posse do estatutário (\"como empregado público\"), mas não trata da estabilidade",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a previdência do celetista (RGPS, não RPPS), mas não trata da estabilidade."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 22,
    "titulo": "CF, art. 7º — Direitos sociais (greve/lock-out; jornada e prescrição)",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 7º, VI",
        "titulo": "Irredutibilidade do salário",
        "texto": "VI - irredutibilidade do salário, salvo o disposto em convenção ou acordo coletivo;",
        "chaves": "o salário é irredutível, SALVO convenção ou acordo coletivo — a redução salarial por negociação coletiva é permitida."
      },
      {
        "lei": "CF",
        "artigo": "art. 7º, IX",
        "titulo": "Trabalho noturno",
        "texto": "IX - remuneração do trabalho noturno superior à do diurno;",
        "chaves": "o trabalho noturno tem remuneração superior à do diurno; na Q44, é distrator — a questão cobra jornada, salário e prescrição, não adicional noturno."
      },
      {
        "lei": "CF",
        "artigo": "art. 7º, XIV",
        "titulo": "Jornada em turnos ininterruptos de revezamento",
        "texto": "XIV - jornada de seis horas para o trabalho realizado em turnos ininterruptos de revezamento, salvo negociação coletiva;",
        "chaves": "a jornada é de 6 horas, SALVO negociação coletiva — a negociação pode fixar jornada superior a 6 horas por turno."
      },
      {
        "lei": "CF",
        "artigo": "art. 7º, XXIII",
        "titulo": "Adicional de penosas, insalubres ou perigosas",
        "texto": "XXIII - adicional de remuneração para as atividades penosas, insalubres ou perigosas, na forma da lei;",
        "chaves": "há adicional para atividades penosas, insalubres ou perigosas; na Q44, é distrator — a questão cobra jornada, salário e prescrição."
      },
      {
        "lei": "CF",
        "artigo": "art. 7º, XXIX",
        "titulo": "Prescrição",
        "texto": "XXIX - ação, quanto aos créditos resultantes das relações de trabalho, com prazo prescricional de cinco anos para os trabalhadores urbanos e rurais, até o limite de dois anos após a extinção do contrato de trabalho;",
        "chaves": "o prazo é de CINCO ANOS, até o limite de DOIS ANOS após a extinção do contrato — nem 10 anos, nem 3 anos, nem 5 anos após a extinção."
      },
      {
        "lei": "CF",
        "artigo": "art. 7º, XXXIII",
        "titulo": "Trabalho do menor",
        "texto": "XXXIII - proibição de trabalho noturno, perigoso ou insalubre a menores de dezoito e de qualquer trabalho a menores de dezesseis anos, salvo na condição de aprendiz, a partir de quatorze anos;",
        "chaves": "proibido trabalho noturno, perigoso ou insalubre a menores de 18, e qualquer trabalho a menores de 16, salvo aprendiz a partir de 14; na Q44, é distrator."
      },
      {
        "lei": "CF",
        "artigo": "art. 9º",
        "titulo": "Direito de greve",
        "texto": "Art. 9º É assegurado o direito de greve, competindo aos trabalhadores decidir sobre a oportunidade de exercê-lo e sobre os interesses que devam por meio dele defender.\n§ 1º A lei definirá os serviços ou atividades essenciais e disporá sobre o atendimento das necessidades inadiáveis da comunidade.\n§ 2º Os abusos cometidos sujeitam os responsáveis às penas da lei.\nNota: este par NÃO usa o art. 7º, XIII (duração do trabalho — alterado pela EC 141/2026 para 40 horas semanais) nem o art. 7º, XV (repouso semanal remunerado — alterado pela EC 141/2026, com os novos §§ 1º–3º); ver o cabeçalho e ver-q3787254.md. O conteúdo deste par NÃO foi afetado pela EC 141/2026.",
        "chaves": "o direito de greve é DOS TRABALHADORES — não existe direito de greve dos empregadores (lock-out) na Constituição; o direito de greve está no art. 9º, entre os direitos sociais (Capítulo II do Título II) — não há direito de lock-out na ordem econômica e financeira (arts. 170 e seguintes); as empresas estatais não têm direito de lock-out, porque o direito não existe para nenhum empregador."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Não existe greve de empregador; jornada de seis horas salvo negociação, salário irredutível salvo convenção ou acordo e prescrição de cinco anos até dois após a extinção."
      }
    ],
    "insight": "Se cobrou \"lock-out\" → {{negrito|não existe direito de greve dos empregadores; a greve é dos empregados, privado e público}} (Q43, E). Se cobrou \"jornada e salário por negociação\" → {{negrito|XIV permite jornada maior que 6h por negociação coletiva; VI permite redução salarial por convenção ou acordo; XXIX dá 2 anos após a extinção}} (Q44, E). Como descobrir: no lock-out, elimine tudo que {{negrito|permite, estende ou simetriza}} o direito dos empregadores; na jornada, confira os três números juntos — {{negrito|6h, redução, 2 anos}} — {{negrito|a banca troca um deles}} (5 anos, 10 anos, 3 anos).",
    "questoes": [
      {
        "id": "Q43",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Contador Judiciário TJ-SP, Q65 — Qconcursos Q3777382; \"Mesma banca, outros cargos\"; gabarito original: E; ordem do Caderno Muse; gabarito confirmado: DJESP de 17/12/2025, Versão 1: 65-E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q43",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "É denominada de lock-out a greve dos empregadores, isto é, a situação em que as empresas empregadoras fecham as portas de seus estabelecimentos, impedindo a realização de qualquer trabalho, com o objetivo de obter concessões dos próprios trabalhadores ou do poder público. Sobre esse tema, com base na Constituição Federal, é correto afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o lock-out é permitido pela ordem constitucional brasileira apenas como meio de obter concessões dos trabalhadores, mas não do poder público.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o direito de lock-out se aplica igualmente às empresas estatais, uma vez que a Constituição impõe a elas o mesmo regime jurídico aplicável às empresas privadas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enquanto o direito de greve dos trabalhadores aparece no capítulo constitucional relativo aos direitos coletivos, o lock-out aparece no relativo à ordem econômica e financeira.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "trata-se de um corolário do direito de greve dos trabalhadores, o qual se estende igualmente aos empregadores, por simetria.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não existe no direito constitucional brasileiro um direito de greve dos empregadores (lock-out), mas apenas dos empregados, tanto no setor privado quanto no público.",
                "correta": true,
                "glosa": "o direito de greve é dos trabalhadores (art. 9º)."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — o lock-out não é permitido pela ordem constitucional brasileira em nenhuma hipótese: não existe direito de greve dos empregadores (art. 9º: o direito de greve é dos trabalhadores)",
              "b": "Errada — não existe direito de lock-out para nenhuma empresa, estatal ou privada (art. 9º); não há o que aplicar às estatais",
              "c": "Errada — o direito de greve dos trabalhadores está no art. 9º, entre os direitos sociais; o lock-out não aparece em nenhum capítulo da Constituição como direito — não está na ordem econômica e financeira",
              "d": "Errada — o lock-out não é corolário do direito de greve nem se estende aos empregadores por simetria: o art. 9º assegura o direito de greve aos trabalhadores, não aos empregadores",
              "e": "Certa — não existe no direito constitucional brasileiro um direito de greve dos empregadores (lock-out), mas apenas dos empregados, tanto no setor privado quanto no público (art. 9º)."
            }
          },
          {
            "id": "Q43-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "É denominada de lock-out a greve dos empregadores, isto é, a situação em que as empresas empregadoras fecham as portas de seus estabelecimentos, impedindo a realização de qualquer trabalho, com o objetivo de obter concessões dos próprios trabalhadores ou do poder público. Sobre a {{negrito|permissão do lock-out como meio de obter concessões}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o lock-out é permitido pela ordem constitucional brasileira apenas como meio de obter concessões dos trabalhadores, mas não do poder público.",
                "correta": true,
                "glosa": "o lock-out não é permitido em nenhuma hipótese (art. 9º)."
              },
              {
                "letra": "b",
                "texto": "o direito de lock-out se aplica igualmente às empresas estatais, uma vez que a Constituição impõe a elas o mesmo regime jurídico aplicável às empresas privadas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enquanto o direito de greve dos trabalhadores aparece no capítulo constitucional relativo aos direitos coletivos, o lock-out aparece no relativo à ordem econômica e financeira.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "trata-se de um corolário do direito de greve dos trabalhadores, o qual se estende igualmente aos empregadores, por simetria.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não existe no direito constitucional brasileiro um direito de greve dos empregadores (lock-out), mas apenas dos empregados, tanto no setor privado quanto no público.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a permissão do lock-out como meio de obter concessões}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre a permissão do lock-out: ele não é permitido pela ordem constitucional brasileira em nenhuma hipótese, nem como meio de obter concessões dos trabalhadores nem do poder público (art. 9º: o direito de greve é dos trabalhadores)",
              "b": "Errada para o comando — é uma afirmação incorreta sobre a aplicação do lock-out às estatais, mas não trata da permissão como meio de obter concessões",
              "c": "Errada para o comando — é uma afirmação incorreta sobre o capítulo em que o lock-out apareceria, mas não trata da permissão como meio de obter concessões",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a simetria/corolário, mas não trata da permissão como meio de obter concessões",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a inexistência do direito de lock-out (art. 9º), mas não é a incorreta pedida."
            }
          },
          {
            "id": "Q43-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "É denominada de lock-out a greve dos empregadores, isto é, a situação em que as empresas empregadoras fecham as portas de seus estabelecimentos, impedindo a realização de qualquer trabalho, com o objetivo de obter concessões dos próprios trabalhadores ou do poder público. Sobre o {{negrito|capítulo em que aparece o lock-out}}, assinale a alternativa que NÃO está de acordo com a Constituição Federal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o lock-out é permitido pela ordem constitucional brasileira apenas como meio de obter concessões dos trabalhadores, mas não do poder público.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o direito de lock-out se aplica igualmente às empresas estatais, uma vez que a Constituição impõe a elas o mesmo regime jurídico aplicável às empresas privadas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enquanto o direito de greve dos trabalhadores aparece no capítulo constitucional relativo aos direitos coletivos, o lock-out aparece no relativo à ordem econômica e financeira.",
                "correta": true,
                "glosa": "o lock-out não aparece como direito em nenhum capítulo (art. 9º)."
              },
              {
                "letra": "d",
                "texto": "trata-se de um corolário do direito de greve dos trabalhadores, o qual se estende igualmente aos empregadores, por simetria.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não existe no direito constitucional brasileiro um direito de greve dos empregadores (lock-out), mas apenas dos empregados, tanto no setor privado quanto no público.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o capítulo em que aparece o lock-out}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a permissão do lock-out, mas não trata do capítulo em que ele apareceria",
              "b": "Errada para o comando — é uma afirmação incorreta sobre a aplicação do lock-out às estatais, mas não trata do capítulo",
              "c": "Certa — é a incorreta sobre o capítulo: o direito de greve dos trabalhadores está no art. 9º, entre os direitos sociais; o lock-out não aparece como direito em nenhum capítulo da Constituição — não está na ordem econômica e financeira",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a simetria/corolário, mas não trata do capítulo",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a inexistência do direito de lock-out (art. 9º), mas não é a incorreta pedida."
            }
          }
        ]
      },
      {
        "id": "Q44",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q35 — Qconcursos Q3769015; gabarito original: E; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q44",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "João trabalhava como empregado da empresa Alfa em regime ininterrupto de revezamento, sendo filiado ao respectivo sindicato. Através de negociação coletiva firmada pelos sindicatos representativos das categorias, foi fixada jornada superior a seis horas por turno, bem como acordada redução salarial. Tendo ocorrido a extinção do vínculo laboral recentemente, e pretendendo João ingressar com reclamação trabalhista para cobrança de diversas verbas em face da empresa, pode-se afirmar que a Constituição de 1988",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não permite negociação coletiva estabelecendo redução salarial, mas permite mediante negociação coletiva a fixação de jornada superior a seis horas por turno, dispondo João do prazo máximo de 05 anos, após a extinção do contrato de trabalho, para ingressar com reclamação trabalhista.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permite negociação coletiva estabelecendo redução salarial e aumento da jornada de trabalho, e João terá direito de ação quanto aos créditos resultantes da relação de trabalho com prazo prescricional de 10 anos após a data de extinção do contrato de trabalho.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "permite negociação coletiva estabelecendo a redução salarial, mas não permite negociação para fixação de jornada superior a seis horas por turno, e João deverá ingressar com reclamação trabalhista no prazo máximo de 02 anos após a extinção do contrato de trabalho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "não autoriza negociação coletiva estabelecendo jornada superior a seis horas por turno, devendo a empresa indenizá-lo pelas horas extraordinárias, dispondo João do prazo máximo de 02 anos após a extinção do contrato de trabalho para ingressar com reclamação trabalhista.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "permite negociação coletiva fixando jornada superior a seis horas por turno e também redução salarial mediante convenção ou acordo coletivo, e João poderá ingressar com reclamação trabalhista no prazo máximo de 02 anos após a extinção do contrato de trabalho para a cobrança de verbas trabalhistas.",
                "correta": true,
                "glosa": "XIV (jornada >6h por negociação), VI (redução salarial por convenção/acordo), XXIX (2 anos após a extinção)."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a negociação coletiva PODE estabelecer redução salarial (VI: irredutibilidade, salvo convenção ou acordo coletivo) e pode fixar jornada superior a 6 horas (XIV), MAS o prazo para ingressar com reclamação trabalhista é de 2 anos após a extinção (XXIX), não 5 anos",
              "b": "Errada — a negociação coletiva pode estabelecer redução salarial (VI) e aumento da jornada (XIV), MAS o prazo prescricional é de 5 anos, até o limite de 2 anos após a extinção do contrato (XXIX) — não 10 anos após a extinção",
              "c": "Errada — a negociação coletiva pode estabelecer redução salarial (VI) e TAMBÉM pode fixar jornada superior a 6 horas por turno (XIV: \"salvo negociação coletiva\"); o prazo de 2 anos após a extinção está certo (XXIX), mas a negação da jornada está errada",
              "d": "Errada — a negociação coletiva PODE estabelecer jornada superior a 6 horas por turno (XIV: \"salvo negociação coletiva\"); o prazo de 2 anos após a extinção está certo (XXIX), mas a negação da jornada e a indenização por horas extraordinárias estão erradas",
              "e": "Certa — a negociação coletiva pode fixar jornada superior a 6 horas por turno (XIV) e redução salarial mediante convenção ou acordo coletivo (VI), e João pode ingressar com reclamação trabalhista no prazo máximo de 2 anos após a extinção do contrato (XXIX)."
            }
          },
          {
            "id": "Q44-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "João trabalhava como empregado da empresa Alfa em regime ininterrupto de revezamento, sendo filiado ao respectivo sindicato. Através de negociação coletiva firmada pelos sindicatos representativos das categorias, foi fixada jornada superior a seis horas por turno, bem como acordada redução salarial. Tendo ocorrido a extinção do vínculo laboral recentemente, e pretendendo João ingressar com reclamação trabalhista para cobrança de diversas verbas em face da empresa, sobre o {{negrito|prazo máximo de 05 anos após a extinção do contrato}}, assinale a alternativa que NÃO está de acordo com a Constituição de 1988.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não permite negociação coletiva estabelecendo redução salarial, mas permite mediante negociação coletiva a fixação de jornada superior a seis horas por turno, dispondo João do prazo máximo de 05 anos, após a extinção do contrato de trabalho, para ingressar com reclamação trabalhista.",
                "correta": true,
                "glosa": "o prazo é de 2 anos após a extinção (XXIX), não 5."
              },
              {
                "letra": "b",
                "texto": "permite negociação coletiva estabelecendo redução salarial e aumento da jornada de trabalho, e João terá direito de ação quanto aos créditos resultantes da relação de trabalho com prazo prescricional de 10 anos após a data de extinção do contrato de trabalho.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "permite negociação coletiva estabelecendo a redução salarial, mas não permite negociação para fixação de jornada superior a seis horas por turno, e João deverá ingressar com reclamação trabalhista no prazo máximo de 02 anos após a extinção do contrato de trabalho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "não autoriza negociação coletiva estabelecendo jornada superior a seis horas por turno, devendo a empresa indenizá-lo pelas horas extraordinárias, dispondo João do prazo máximo de 02 anos após a extinção do contrato de trabalho para ingressar com reclamação trabalhista.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "permite negociação coletiva fixando jornada superior a seis horas por turno e também redução salarial mediante convenção ou acordo coletivo, e João poderá ingressar com reclamação trabalhista no prazo máximo de 02 anos após a extinção do contrato de trabalho para a cobrança de verbas trabalhistas.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o prazo máximo de 05 anos após a extinção}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre o prazo de 5 anos: o prazo prescricional é de 5 anos, até o limite de 2 anos após a extinção do contrato (XXIX) — não 5 anos após a extinção",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o prazo de 10 anos (XXIX: 2 anos após a extinção), mas não trata do prazo de 5 anos",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a jornada (XIV: a negociação pode fixar jornada superior a 6h), mas traz o prazo certo de 2 anos (XXIX) e não trata do prazo de 5 anos",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a jornada (XIV), mas traz o prazo certo de 2 anos (XXIX) e não trata do prazo de 5 anos",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre jornada, redução e prazo (XIV, VI e XXIX), mas não é a incorreta pedida."
            }
          },
          {
            "id": "Q44-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "João trabalhava como empregado da empresa Alfa em regime ininterrupto de revezamento, sendo filiado ao respectivo sindicato. Através de negociação coletiva firmada pelos sindicatos representativos das categorias, foi fixada jornada superior a seis horas por turno, bem como acordada redução salarial. Tendo ocorrido a extinção do vínculo laboral recentemente, e pretendendo João ingressar com reclamação trabalhista para cobrança de diversas verbas em face da empresa, sobre o {{negrito|prazo prescricional de 10 anos após a extinção}}, assinale a alternativa que NÃO está de acordo com a Constituição de 1988.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não permite negociação coletiva estabelecendo redução salarial, mas permite mediante negociação coletiva a fixação de jornada superior a seis horas por turno, dispondo João do prazo máximo de 05 anos, após a extinção do contrato de trabalho, para ingressar com reclamação trabalhista.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permite negociação coletiva estabelecendo redução salarial e aumento da jornada de trabalho, e João terá direito de ação quanto aos créditos resultantes da relação de trabalho com prazo prescricional de 10 anos após a data de extinção do contrato de trabalho.",
                "correta": true,
                "glosa": "o prazo é de 5 anos, até o limite de 2 anos após a extinção (XXIX), não 10."
              },
              {
                "letra": "c",
                "texto": "permite negociação coletiva estabelecendo a redução salarial, mas não permite negociação para fixação de jornada superior a seis horas por turno, e João deverá ingressar com reclamação trabalhista no prazo máximo de 02 anos após a extinção do contrato de trabalho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "não autoriza negociação coletiva estabelecendo jornada superior a seis horas por turno, devendo a empresa indenizá-lo pelas horas extraordinárias, dispondo João do prazo máximo de 02 anos após a extinção do contrato de trabalho para ingressar com reclamação trabalhista.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "permite negociação coletiva fixando jornada superior a seis horas por turno e também redução salarial mediante convenção ou acordo coletivo, e João poderá ingressar com reclamação trabalhista no prazo máximo de 02 anos após a extinção do contrato de trabalho para a cobrança de verbas trabalhistas.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o prazo prescricional de 10 anos após a extinção}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre o prazo de 5 anos (XXIX: 2 anos após a extinção), mas não trata do prazo de 10 anos",
              "b": "Certa — é a incorreta sobre o prazo de 10 anos: o prazo prescricional é de 5 anos, até o limite de 2 anos após a extinção do contrato (XXIX) — não 10 anos após a extinção",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a jornada (XIV: a negociação pode fixar jornada superior a 6h), mas traz o prazo certo de 2 anos (XXIX) e não trata do prazo de 10 anos",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a jornada (XIV), mas traz o prazo certo de 2 anos (XXIX) e não trata do prazo de 10 anos",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre jornada, redução e prazo (XIV, VI e XXIX), mas não é a incorreta pedida."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 23,
    "titulo": "Improbidade, Lei 8.429/1992, art. 9º — Enriquecimento ilícito",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 1º, §2º",
        "titulo": "Dolo",
        "texto": "§ 2º Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 desta Lei, não bastando a voluntariedade do agente.",
        "chaves": "dolo é a vontade livre e consciente de alcançar o resultado ilícito — não basta a voluntariedade; sem dolo, não há improbidade."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 9º, caput e I",
        "titulo": "Enriquecimento ilícito",
        "texto": "Art. 9º Constitui ato de improbidade administrativa importando em enriquecimento ilícito auferir, mediante a prática de ato doloso, qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo, de mandato, de função, de emprego ou de atividade nas entidades referidas no art. 1º desta Lei, e notadamente:\nI - receber, para si ou para outrem, dinheiro, bem móvel ou imóvel, ou qualquer outra vantagem econômica, direta ou indireta, a título de comissão, percentagem, gratificação ou presente de quem tenha interesse, direto ou indireto, que possa ser atingido ou amparado por ação ou omissão decorrente das atribuições do agente público;",
        "chaves": "o art. 9º exige ATO DOLOSO e vantagem patrimonial indevida; o inciso I é \"receber, PARA SI OU PARA OUTREM, presente de quem tenha interesse\" — receber para terceiros também é improbidade; o rol do art. 9º é exemplificativo (\"notadamente\"), não taxativo."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 12, I",
        "titulo": "Sanções do art. 9º",
        "texto": "I - na hipótese do art. 9º desta Lei, perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos até 14 (catorze) anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente, ainda que por intermédio de pessoa jurídica da qual seja sócio majoritário, pelo prazo não superior a 14 (catorze) anos;",
        "chaves": "as sanções do art. 9º são perda dos bens acrescidos + perda da função + suspensão dos direitos políticos até 14 anos + multa civil equivalente ao acréscimo + proibição de contratar até 14 anos."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 2º",
        "titulo": "Agente público (distrator da Q45, C)",
        "texto": "Art. 2º Para os efeitos desta Lei, consideram-se agente público o agente político, o servidor público e todo aquele que exerce, ainda que transitoriamente ou sem remuneração, por eleição, nomeação, designação, contratação ou qualquer outra forma de investidura ou vínculo, mandato, cargo, emprego ou função nas entidades referidas no art. 1º desta Lei.",
        "chaves": "o agente político ESTÁ sujeito à Lei de Improbidade — não há imunidade do agente político; o secretário municipal é agente político e servidor público ao mesmo tempo, e responde pela LIA."
      },
      {
        "lei": "CP",
        "artigo": "art. 312",
        "titulo": "Peculato (distrator da Q46, A)",
        "texto": "Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio: Pena - reclusão, de dois a doze anos, e multa.",
        "chaves": "peculato é apropriar-se ou desviar bem de que tem a posse em razão do cargo — Afrânio recebeu presente de particular, não se apropriou de bem público; a pena é de 2 a 12 anos de reclusão, não de 4 a 8."
      },
      {
        "lei": "CP",
        "artigo": "art. 321",
        "titulo": "Advocacia administrativa (distrator da Q46, A)",
        "texto": "Art. 321 - Patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário: Pena - detenção, de um a três meses, ou multa.\nInformações-chave (independência das instâncias — distrator da Q45, E, e da Q46, E): a ação de improbidade não depende de processo administrativo disciplinar nem de ação do Ministério Público para a sanção disciplinar: a não-apresentação de ação civil pelo Ministério Público não bloqueia a aplicação, pela própria Administração, de sanções disciplinares ao agente; e a penalidade por improbidade não depende de prévia demissão em PAD.",
        "chaves": "advocacia administrativa é patrocinar interesse privado perante a Administração — Afrânio não patrocinou interesse de terceiro como advogado; a pena é detenção de 1 a 3 meses, não reclusão de 4 a 8 anos."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Receber presente para favorecer é enriquecimento ilícito do artigo nono, desde que com dolo, que é a vontade livre e consciente."
      }
    ],
    "insight": "Se cobrou \"recebeu presente para favorecer\" → {{negrito|art. 9º, I, enriquecimento ilícito, desde que com dolo (vontade livre e consciente)}} (Q45, A; Q14, C). Como descobrir: pergunte primeiro se há {{negrito|VANTAGEM}} (presente, dinheiro, bem) — se sim, é art. 9º; depois pergunte se há {{negrito|DOLO}} (vontade livre e consciente) — sem dolo, não há improbidade (art. 1º, §2º); {{negrito|a banca tira o dolo}} (\"basta receber\", \"compromisso não explícito afasta o dolo\") {{negrito|ou troca o artigo}} (peculato, advocacia administrativa) {{negrito|ou a sanção}} (suspensão de 12 anos no lugar de 14; multa sem perda da função).",
    "questoes": [
      {
        "id": "Q45",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q41 — Qconcursos Q3769021; gabarito original: A; ordem da listagem do Qconcursos = caderno oficial TJSP2503/001",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q45",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "João é servidor público municipal concursado e no momento ocupa a função de secretário Municipal de Obras e Serviços Públicos de uma pequena cidade. Aproveitando-se de sua posição, João solicitou e recebeu de um empresário local, que frequentemente participava das licitações do município, um 'presente' de grande valor, a título de 'ajuda de custo' para uma viagem particular que faria com sua família. Em troca, João agilizou e facilitou a aprovação de projetos do referido empresário na prefeitura, sem seguir os trâmites regulares, e inclusive 'fechou os olhos' para algumas irregularidades que deveriam ser fiscalizadas por sua secretaria, garantindo que a empresa do empresário fosse sempre beneficiada em futuros contratos. Com base nesta situação hipotética, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "João está sujeito, entre outras sanções, à perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos por até 14 anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial.",
                "correta": true,
                "glosa": "sanções do art. 9º (art. 12, I)."
              },
              {
                "letra": "b",
                "texto": "a simples demonstração de recebimento, por João, de vantagem oriunda de pessoa com interesse em decisão da Secretaria de Obras e Serviços Públicos é razão suficiente para a condenação por improbidade, sendo desnecessária a demonstração da conexão entre a vantagem recebida e a expectativa da prática de ato ilegal.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ainda que a conduta de João possa, em tese, figurar como ato de improbidade que importa violação de princípio da Administração Pública, como agente político, não está João sujeito à Lei de Improbidade Administrativa (Lei nº 8.429/1992), mas sim à lei de crimes de responsabilidade dos prefeitos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "João não está sujeito a sanções com base na Lei de Improbidade Administrativa (Lei nº 8.429/1992), pois as condutas descritas não se amoldam perfeitamente à tipologia fixada nesta lei, a qual exige correspondência direta entre a conduta descrita e a praticada para que se possa falar em improbidade, considerando-se o princípio da legalidade estrita.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "eventual não apresentação de ação civil por improbidade administrativa pelo Ministério Público, após análise em inquérito civil especialmente aberto para a apuração das condutas descritas no enunciado, tem como efeito o bloqueio da aplicação, pela própria Administração, de sanções disciplinares a João.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Certa — João recebeu presente de quem tinha interesse em decisão de sua secretaria, em troca de favorecer o empresário: é ato de improbidade que importa enriquecimento ilícito (art. 9º, I), sujeito, entre outras sanções, à perda dos bens acrescidos, perda da função pública, suspensão dos direitos políticos por até 14 anos e multa civil equivalente ao acréscimo (art. 12, I)",
              "b": "Errada — a condenação por improbidade exige dolo (art. 1º, §2º: vontade livre e consciente de alcançar o resultado ilícito); a simples demonstração do recebimento não basta: é preciso demonstrar o dolo e a conexão entre a vantagem e a expectativa do ato ilegal",
              "c": "Errada — o agente político está sujeito à Lei de Improbidade (art. 2º: agente público é o agente político, o servidor público e todo aquele que exerce mandato, cargo, emprego ou função); João, secretário municipal, responde pela LIA, não só pela lei de crimes de responsabilidade",
              "d": "Errada — o rol do art. 9º é exemplificativo (\"notadamente\"), não taxativo: a conduta de João se amolda ao art. 9º, I (receber presente de quem tenha interesse); não há exigência de correspondência direta e perfeita entre a conduta descrita e a praticada",
              "e": "Errada — há independência das instâncias: a não-apresentação de ação civil pelo Ministério Público não bloqueia a aplicação, pela própria Administração, de sanções disciplinares a João."
            }
          },
          {
            "id": "Q45-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "João é servidor público municipal concursado e no momento ocupa a função de secretário Municipal de Obras e Serviços Públicos de uma pequena cidade. Aproveitando-se de sua posição, João solicitou e recebeu de um empresário local, que frequentemente participava das licitações do município, um 'presente' de grande valor, a título de 'ajuda de custo' para uma viagem particular que faria com sua família. Em troca, João agilizou e facilitou a aprovação de projetos do referido empresário na prefeitura, sem seguir os trâmites regulares, e inclusive 'fechou os olhos' para algumas irregularidades que deveriam ser fiscalizadas por sua secretaria, garantindo que a empresa do empresário fosse sempre beneficiada em futuros contratos. Sobre a {{negrito|suficiência da simples demonstração do recebimento da vantagem}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/1992.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "João está sujeito, entre outras sanções, à perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos por até 14 anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a simples demonstração de recebimento, por João, de vantagem oriunda de pessoa com interesse em decisão da Secretaria de Obras e Serviços Públicos é razão suficiente para a condenação por improbidade, sendo desnecessária a demonstração da conexão entre a vantagem recebida e a expectativa da prática de ato ilegal.",
                "correta": true,
                "glosa": "a condenação exige dolo (art. 1º, §2º) e a conexão com o ato ilegal."
              },
              {
                "letra": "c",
                "texto": "ainda que a conduta de João possa, em tese, figurar como ato de improbidade que importa violação de princípio da Administração Pública, como agente político, não está João sujeito à Lei de Improbidade Administrativa (Lei nº 8.429/1992), mas sim à lei de crimes de responsabilidade dos prefeitos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "João não está sujeito a sanções com base na Lei de Improbidade Administrativa (Lei nº 8.429/1992), pois as condutas descritas não se amoldam perfeitamente à tipologia fixada nesta lei, a qual exige correspondência direta entre a conduta descrita e a praticada para que se possa falar em improbidade, considerando-se o princípio da legalidade estrita.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "eventual não apresentação de ação civil por improbidade administrativa pelo Ministério Público, após análise em inquérito civil especialmente aberto para a apuração das condutas descritas no enunciado, tem como efeito o bloqueio da aplicação, pela própria Administração, de sanções disciplinares a João.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a suficiência da simples demonstração do recebimento da vantagem}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação CORRETA sobre as sanções do art. 9º (art. 12, I), mas não é a incorreta pedida, e não trata da suficiência da demonstração",
              "b": "Certa — é a incorreta sobre a suficiência: a condenação por improbidade exige dolo (art. 1º, §2º: vontade livre e consciente) e a demonstração da conexão entre a vantagem e a expectativa do ato ilegal; a simples demonstração do recebimento não basta",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a sujeição do agente político (art. 2º), mas não trata da suficiência da demonstração",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o rol do art. 9º (exemplificativo, \"notadamente\"), mas não trata da suficiência da demonstração",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a independência das instâncias, mas não trata da suficiência da demonstração."
            }
          },
          {
            "id": "Q45-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "João é servidor público municipal concursado e no momento ocupa a função de secretário Municipal de Obras e Serviços Públicos de uma pequena cidade. Aproveitando-se de sua posição, João solicitou e recebeu de um empresário local, que frequentemente participava das licitações do município, um 'presente' de grande valor, a título de 'ajuda de custo' para uma viagem particular que faria com sua família. Em troca, João agilizou e facilitou a aprovação de projetos do referido empresário na prefeitura, sem seguir os trâmites regulares, e inclusive 'fechou os olhos' para algumas irregularidades que deveriam ser fiscalizadas por sua secretaria, garantindo que a empresa do empresário fosse sempre beneficiada em futuros contratos. Sobre a {{negrito|sujeição do agente político à Lei de Improbidade}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/1992.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "João está sujeito, entre outras sanções, à perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos por até 14 anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a simples demonstração de recebimento, por João, de vantagem oriunda de pessoa com interesse em decisão da Secretaria de Obras e Serviços Públicos é razão suficiente para a condenação por improbidade, sendo desnecessária a demonstração da conexão entre a vantagem recebida e a expectativa da prática de ato ilegal.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ainda que a conduta de João possa, em tese, figurar como ato de improbidade que importa violação de princípio da Administração Pública, como agente político, não está João sujeito à Lei de Improbidade Administrativa (Lei nº 8.429/1992), mas sim à lei de crimes de responsabilidade dos prefeitos.",
                "correta": true,
                "glosa": "o agente político está sujeito à LIA (art. 2º)."
              },
              {
                "letra": "d",
                "texto": "João não está sujeito a sanções com base na Lei de Improbidade Administrativa (Lei nº 8.429/1992), pois as condutas descritas não se amoldam perfeitamente à tipologia fixada nesta lei, a qual exige correspondência direta entre a conduta descrita e a praticada para que se possa falar em improbidade, considerando-se o princípio da legalidade estrita.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "eventual não apresentação de ação civil por improbidade administrativa pelo Ministério Público, após análise em inquérito civil especialmente aberto para a apuração das condutas descritas no enunciado, tem como efeito o bloqueio da aplicação, pela própria Administração, de sanções disciplinares a João.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a sujeição do agente político à Lei de Improbidade}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação CORRETA sobre as sanções do art. 9º (art. 12, I), mas não é a incorreta pedida, e não trata da sujeição do agente político",
              "b": "Errada para o comando — é uma afirmação incorreta sobre a suficiência da demonstração (art. 1º, §2º: exige dolo), mas não trata da sujeição do agente político",
              "c": "Certa — é a incorreta sobre a sujeição: o agente político está sujeito à Lei de Improbidade (art. 2º: agente público é o agente político, o servidor público e todo aquele que exerce mandato, cargo, emprego ou função); João, secretário municipal, responde pela LIA",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o rol do art. 9º (exemplificativo, \"notadamente\"), mas não trata da sujeição do agente político",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a independência das instâncias, mas não trata da sujeição do agente político."
            }
          }
        ]
      },
      {
        "id": "Q46",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, Oficial de Justiça, Q61 — Qconcursos Q3253589; gabarito original: C; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q46",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Afrânio Barbosa é servidor de carreira de um determinado Tribunal de Justiça Estadual e recebe para si e para seus colegas de departamento presentes como relógios, joias e ingressos para shows e jogos esportivos, com o compromisso, nunca explícito, mas sempre identificável, de favorecer os presenteadores na distribuição dos processos protocolados. É correto afirmar, com base nessa situação hipotética e na Lei nº 8.429/1992, que:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Afrânio cometeu o crime de peculato, bem como o crime de advocacia administrativa, estando sujeito à pena de 4 (quatro) a 8 (oito) anos de reclusão, sem prejuízo da punição dos demais colegas de departamento na medida da sua culpabilidade.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "caso Afrânio apenas tivesse recebido os presentes para terceiros, não haveria, de sua parte, ato de improbidade, uma vez que se exige que o ato de favorecimento seja praticado pelo agente que recebeu os presentes.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "trata-se de ato de improbidade administrativa que importa em enriquecimento ilícito desde que fique demonstrado que Afrânio agiu com vontade livre e consciente de receber os presentes em troca de favorecer aos presenteadores.",
                "correta": true,
                "glosa": "art. 9º, I, com dolo (art. 1º, §2º)."
              },
              {
                "letra": "d",
                "texto": "o fato de o compromisso de favorecer o presenteador não estar explícito na entrega dos presentes afasta a existência de dolo na conduta de Afrânio, bem como de seus colegas de departamento, inviabilizando a punição por ato de improbidade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Afrânio, por ser funcionário de carreira, apenas será penalizado por ato de improbidade, na situação descrita, se, no curso do processo administrativo disciplinar, houver a conclusão de que a ele deve ser aplicada a pena de demissão.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — Afrânio não cometeu peculato (CP, art. 312: apropriar-se de bem de que tem a posse em razão do cargo — ele recebeu presente de particular, não se apropriou de bem público) nem advocacia administrativa (CP, art. 321: patrocinar interesse privado perante a Administração — ele não patrocinou interesse de terceiro como advogado); e a pena indicada (4 a 8 anos de reclusão) não corresponde a nenhum dos dois crimes (peculato: 2 a 12 anos; advocacia administrativa: detenção de 1 a 3 meses)",
              "b": "Errada — o art. 9º, I, é \"receber, PARA SI OU PARA OUTREM, presente de quem tenha interesse\": receber para terceiros também é ato de improbidade",
              "c": "Certa — receber presente de quem tenha interesse, em troca de favorecer os presenteadores, é ato de improbidade que importa enriquecimento ilícito (art. 9º, I), desde que demonstrado o dolo: a vontade livre e consciente de alcançar o resultado ilícito (art. 1º, §2º)",
              "d": "Errada — o dolo é a vontade livre e consciente (art. 1º, §2º); o compromisso não precisa estar explícito: o enunciado diz que ele é \"sempre identificável\" — a identificação do compromisso basta para demonstrar o dolo",
              "e": "Errada — há independência das instâncias: a penalidade por improbidade não depende de prévia demissão em processo administrativo disciplinar."
            }
          },
          {
            "id": "Q46-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Afrânio Barbosa é servidor de carreira de um determinado Tribunal de Justiça Estadual e recebe para si e para seus colegas de departamento presentes como relógios, joias e ingressos para shows e jogos esportivos, com o compromisso, nunca explícito, mas sempre identificável, de favorecer os presenteadores na distribuição dos processos protocolados. Sobre os {{negrito|crimes de peculato e de advocacia administrativa}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/1992 e o Código Penal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Afrânio cometeu o crime de peculato, bem como o crime de advocacia administrativa, estando sujeito à pena de 4 (quatro) a 8 (oito) anos de reclusão, sem prejuízo da punição dos demais colegas de departamento na medida da sua culpabilidade.",
                "correta": true,
                "glosa": "não há peculato nem advocacia administrativa; a pena não corresponde a nenhum dos dois."
              },
              {
                "letra": "b",
                "texto": "caso Afrânio apenas tivesse recebido os presentes para terceiros, não haveria, de sua parte, ato de improbidade, uma vez que se exige que o ato de favorecimento seja praticado pelo agente que recebeu os presentes.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "trata-se de ato de improbidade administrativa que importa em enriquecimento ilícito desde que fique demonstrado que Afrânio agiu com vontade livre e consciente de receber os presentes em troca de favorecer aos presenteadores.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o fato de o compromisso de favorecer o presenteador não estar explícito na entrega dos presentes afasta a existência de dolo na conduta de Afrânio, bem como de seus colegas de departamento, inviabilizando a punição por ato de improbidade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Afrânio, por ser funcionário de carreira, apenas será penalizado por ato de improbidade, na situação descrita, se, no curso do processo administrativo disciplinar, houver a conclusão de que a ele deve ser aplicada a pena de demissão.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre os crimes de peculato e de advocacia administrativa}} — a resposta tem de tratar deles e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre os crimes: Afrânio não cometeu peculato (CP, art. 312: apropriar-se de bem de que tem a posse em razão do cargo) nem advocacia administrativa (CP, art. 321: patrocinar interesse privado perante a Administração); e a pena de 4 a 8 anos de reclusão não corresponde a nenhum dos dois (peculato: 2 a 12 anos; advocacia administrativa: detenção de 1 a 3 meses)",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o recebimento para terceiros (art. 9º, I: \"para si ou para outrem\"), mas não trata dos crimes",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre o enriquecimento ilícito com dolo (art. 9º, I + art. 1º, §2º), mas não é a incorreta pedida, e não trata dos crimes",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o dolo não explícito (art. 1º, §2º), mas não trata dos crimes",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a independência das instâncias, mas não trata dos crimes."
            }
          },
          {
            "id": "Q46-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Afrânio Barbosa é servidor de carreira de um determinado Tribunal de Justiça Estadual e recebe para si e para seus colegas de departamento presentes como relógios, joias e ingressos para shows e jogos esportivos, com o compromisso, nunca explícito, mas sempre identificável, de favorecer os presenteadores na distribuição dos processos protocolados. Sobre o {{negrito|compromisso de favorecer não estar explícito}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/1992.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Afrânio cometeu o crime de peculato, bem como o crime de advocacia administrativa, estando sujeito à pena de 4 (quatro) a 8 (oito) anos de reclusão, sem prejuízo da punição dos demais colegas de departamento na medida da sua culpabilidade.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "caso Afrânio apenas tivesse recebido os presentes para terceiros, não haveria, de sua parte, ato de improbidade, uma vez que se exige que o ato de favorecimento seja praticado pelo agente que recebeu os presentes.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "trata-se de ato de improbidade administrativa que importa em enriquecimento ilícito desde que fique demonstrado que Afrânio agiu com vontade livre e consciente de receber os presentes em troca de favorecer aos presenteadores.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o fato de o compromisso de favorecer o presenteador não estar explícito na entrega dos presentes afasta a existência de dolo na conduta de Afrânio, bem como de seus colegas de departamento, inviabilizando a punição por ato de improbidade.",
                "correta": true,
                "glosa": "o dolo é a vontade livre e consciente (art. 1º, §2º); o compromisso \"sempre identificável\" basta."
              },
              {
                "letra": "e",
                "texto": "Afrânio, por ser funcionário de carreira, apenas será penalizado por ato de improbidade, na situação descrita, se, no curso do processo administrativo disciplinar, houver a conclusão de que a ele deve ser aplicada a pena de demissão.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o compromisso de favorecer não estar explícito}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre peculato e advocacia administrativa (CP, arts. 312 e 321), mas não trata do compromisso não explícito",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o recebimento para terceiros (art. 9º, I: \"para si ou para outrem\"), mas não trata do compromisso não explícito",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre o enriquecimento ilícito com dolo (art. 9º, I + art. 1º, §2º), mas não é a incorreta pedida",
              "d": "Certa — é a incorreta sobre o compromisso não explícito: o dolo é a vontade livre e consciente de alcançar o resultado ilícito (art. 1º, §2º); o compromisso não precisa estar explícito — o enunciado diz que ele é \"sempre identificável\", e isso basta para demonstrar o dolo",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a independência das instâncias, mas não trata do compromisso não explícito."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 24,
    "titulo": "Improbidade, Lei 8.429/1992, art. 11 — Violação de princípios",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 11, caput e VI",
        "titulo": "Violação de princípios",
        "texto": "Art. 11. Constitui ato de improbidade administrativa que atenta contra os princípios da administração pública a ação ou omissão dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade, caracterizada por uma das seguintes condutas:\nVI - deixar de prestar contas quando esteja obrigado a fazê-lo, desde que disponha das condições para isso, com vistas a ocultar irregularidades;",
        "chaves": "o art. 11 exige AÇÃO OU OMISSÃO DOLOSA — a omissão dolosa de prestar contas É improbidade (VI); a conduta exige que o agente disponha das condições para prestar contas e que o faça com vistas a ocultar irregularidades."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 11, §1º",
        "titulo": "Fim de obter proveito ou benefício indevido",
        "texto": "§ 1º Nos termos da Convenção das Nações Unidas contra a Corrupção, promulgada pelo Decreto nº 5.687, de 31 de janeiro de 2006, somente haverá improbidade administrativa, na aplicação deste artigo, quando for comprovado na conduta funcional do agente público o fim de obter proveito ou benefício indevido para si ou para outra pessoa ou entidade.",
        "chaves": "no art. 11, é preciso comprovar o fim de obter proveito ou benefício indevido para si ou para outra pessoa ou entidade."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 11, §4º",
        "titulo": "Lesividade relevante; sem dano e sem enriquecimento",
        "texto": "§ 4º Os atos de improbidade de que trata este artigo exigem lesividade relevante ao bem jurídico tutelado para serem passíveis de sancionamento e independem do reconhecimento da produção de danos ao erário e de enriquecimento ilícito dos agentes públicos.",
        "chaves": "o art. 11 exige LESIVIDADE RELEVANTE ao bem jurídico tutelado — e NÃO exige dano ao erário nem enriquecimento ilícito; é o parágrafo que torna erradas as alternativas (A), (B) e (D) da Q47."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 12, III",
        "titulo": "Sanções do art. 11",
        "texto": "III - na hipótese do art. 11 desta Lei, pagamento de multa civil de até 24 (vinte e quatro) vezes o valor da remuneração percebida pelo agente e proibição de contratar com o poder público ou de receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente, ainda que por intermédio de pessoa jurídica da qual seja sócio majoritário, pelo prazo não superior a 4 (quatro) anos;",
        "chaves": "as sanções do art. 11 são SÓ multa (até 24 vezes a remuneração) e proibição de contratar (até 4 anos) — NÃO há perda da função pública nem suspensão dos direitos políticos no art. 11 (diferente dos arts. 9º e 10)."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 12, §2º",
        "titulo": "Multa pode ser aumentada até o dobro",
        "texto": "§ 2º A multa pode ser aumentada até o dobro, se o juiz considerar que, em virtude da situação econômica do réu, o valor calculado na forma dos incisos I, II e III do caput deste artigo é ineficaz para reprovação e prevenção do ato de improbidade.",
        "chaves": "a multa pode ser aumentada até o dobro, se o juiz considerar que o valor é ineficaz para reprovação e prevenção, em virtude da situação econômica do réu."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Deixar de prestar contas é violação de princípios do artigo onze, com dolo e lesividade relevante, sem precisar de dano nem de enriquecimento."
      }
    ],
    "insight": "Se cobrou \"deixou de prestar contas\" → {{negrito|art. 11, VI, violação de princípios, com dolo e lesividade relevante — e NÃO precisa de dano ao erário nem de enriquecimento ilícito}} (Q47, E). Como descobrir: no art. 11, pergunte se a conduta é {{negrito|DOLOSA}} e se há {{negrito|LESIVIDADE RELEVANTE}}; se a alternativa exige dano ou enriquecimento, ela está errada (§4º dispensa os dois); se a alternativa diz que omissão não caracteriza, ela está errada ({{negrito|o caput fala em \"ação ou omissão dolosa\"}}).",
    "questoes": [
      {
        "id": "Q47",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, reaplicação, Q57 — Qconcursos Q3252525; gabarito original: E na ordem do Qconcursos, A na ordem da Versão Imprensa; ordem apresentada: Qconcursos",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q47",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Suponha que Arquibaldo, funcionário público estadual, no exercício da função pública, tenha dolosamente deixado de prestar contas quando estava obrigado a fazê-lo, e tinha as condições para isso, com vistas a ocultar irregularidades. Analisando a referida conduta, nos termos da Lei nº 8.429/92, é correto afirmar que Arquibaldo",
            "alternativas": [
              {
                "letra": "a",
                "texto": "cometeu ato de improbidade administrativa que causa lesão ao erário, independentemente de ter havido enriquecimento ilícito.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "cometeu ato de improbidade, por omissão, que, para ser sancionado, exige que tenha ocorrido enriquecimento ilícito do agente público.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não cometeu ato de improbidade administrativa, uma vez que, após a alteração da lei, a conduta omissiva do agente público não caracteriza a improbidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cometeu ato de improbidade, por omissão, que, no entanto, depende do reconhecimento da produção de danos ao erário.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cometeu ato de improbidade administrativa, que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento.",
                "correta": true,
                "glosa": "art. 11, VI, com dolo e lesividade relevante (§4º)."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a conduta é do art. 11, VI (violação de princípios: deixar de prestar contas), não do art. 10 (lesão ao erário); e o art. 11 independe do reconhecimento de dano ao erário e de enriquecimento ilícito (§4º)",
              "b": "Errada — o art. 11 independe do reconhecimento de enriquecimento ilícito (§4º); o que ele exige é lesividade relevante ao bem jurídico tutelado",
              "c": "Errada — o art. 11 é \"ação OU OMISSÃO dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade\": a conduta omissiva dolosa caracteriza, sim, a improbidade",
              "d": "Errada — o art. 11 independe do reconhecimento da produção de danos ao erário (§4º)",
              "e": "Certa — deixar dolosamente de prestar contas, estando obrigado e dispondo das condições, com vistas a ocultar irregularidades, é ato de improbidade que atenta contra os princípios (art. 11, VI), que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento (§4º)."
            }
          },
          {
            "id": "Q47-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Suponha que Arquibaldo, funcionário público estadual, no exercício da função pública, tenha dolosamente deixado de prestar contas quando estava obrigado a fazê-lo, e tinha as condições para isso, com vistas a ocultar irregularidades. Sobre a {{negrito|lesão ao erário no art. 11}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/92.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "cometeu ato de improbidade administrativa que causa lesão ao erário, independentemente de ter havido enriquecimento ilícito.",
                "correta": true,
                "glosa": "a conduta é do art. 11, VI (princípios), não do art. 10 (lesão ao erário); e o art. 11 independe de dano (§4º)."
              },
              {
                "letra": "b",
                "texto": "cometeu ato de improbidade, por omissão, que, para ser sancionado, exige que tenha ocorrido enriquecimento ilícito do agente público.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não cometeu ato de improbidade administrativa, uma vez que, após a alteração da lei, a conduta omissiva do agente público não caracteriza a improbidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cometeu ato de improbidade, por omissão, que, no entanto, depende do reconhecimento da produção de danos ao erário.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cometeu ato de improbidade administrativa, que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a lesão ao erário no art. 11}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre a lesão ao erário: a conduta é do art. 11, VI (violação de princípios), não do art. 10 (lesão ao erário); e o art. 11 independe do reconhecimento de dano ao erário (§4º)",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o enriquecimento ilícito (§4º: o art. 11 independe dele), mas não trata da lesão ao erário",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a omissão (o caput do art. 11 inclui a omissão dolosa), mas não trata da lesão ao erário",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o dano ao erário (§4º), mas trata da dependência do dano, não da classificação como lesão ao erário",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a lesividade relevante (§4º), mas não é a incorreta pedida."
            }
          },
          {
            "id": "Q47-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Suponha que Arquibaldo, funcionário público estadual, no exercício da função pública, tenha dolosamente deixado de prestar contas quando estava obrigado a fazê-lo, e tinha as condições para isso, com vistas a ocultar irregularidades. Sobre a {{negrito|exigência de enriquecimento ilícito no art. 11}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/92.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "cometeu ato de improbidade administrativa que causa lesão ao erário, independentemente de ter havido enriquecimento ilícito.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "cometeu ato de improbidade, por omissão, que, para ser sancionado, exige que tenha ocorrido enriquecimento ilícito do agente público.",
                "correta": true,
                "glosa": "o art. 11 independe de enriquecimento ilícito (§4º)."
              },
              {
                "letra": "c",
                "texto": "não cometeu ato de improbidade administrativa, uma vez que, após a alteração da lei, a conduta omissiva do agente público não caracteriza a improbidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cometeu ato de improbidade, por omissão, que, no entanto, depende do reconhecimento da produção de danos ao erário.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cometeu ato de improbidade administrativa, que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a exigência de enriquecimento ilícito no art. 11}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a lesão ao erário (a conduta é do art. 11, VI), mas não trata da exigência de enriquecimento",
              "b": "Certa — é a incorreta sobre o enriquecimento ilícito: os atos do art. 11 independem do reconhecimento de enriquecimento ilícito dos agentes públicos (§4º); o que ele exige é lesividade relevante",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a omissão (o caput do art. 11 inclui a omissão dolosa), mas não trata da exigência de enriquecimento",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o dano ao erário (§4º), mas não trata da exigência de enriquecimento",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a lesividade relevante (§4º), mas não é a incorreta pedida."
            }
          }
        ]
      },
      {
        "id": "V-Q47",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q47, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q47",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Suponha que Beltrano, servidor público estadual, no exercício da função pública, tenha dolosamente deixado de prestar contas dos recursos que administrava, embora estivesse obrigado a fazê-lo e dispusesse de todas as condições para isso, com o objetivo de ocultar irregularidades. Analisando a referida conduta, nos termos da Lei nº 8.429/92, é correto afirmar que Beltrano",
            "alternativas": [
              {
                "letra": "a",
                "texto": "cometeu ato de improbidade administrativa que causa lesão ao erário, independentemente de ter havido enriquecimento ilícito.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "cometeu ato de improbidade, por omissão, que, para ser sancionado, exige que tenha ocorrido enriquecimento ilícito do agente público.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não cometeu ato de improbidade administrativa, uma vez que, após a alteração da lei, a conduta omissiva do agente público não caracteriza a improbidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cometeu ato de improbidade, por omissão, que, no entanto, depende do reconhecimento da produção de danos ao erário.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cometeu ato de improbidade administrativa, que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento.",
                "correta": true,
                "glosa": "art. 11, VI, com dolo e lesividade relevante (§4º)."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a conduta é do art. 11, VI (violação de princípios: deixar de prestar contas), não do art. 10 (lesão ao erário); e o art. 11 independe do reconhecimento de dano ao erário e de enriquecimento ilícito (§4º)",
              "b": "Errada — o art. 11 independe do reconhecimento de enriquecimento ilícito (§4º); o que ele exige é lesividade relevante ao bem jurídico tutelado",
              "c": "Errada — o art. 11 é \"ação OU OMISSÃO dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade\": a conduta omissiva dolosa caracteriza, sim, a improbidade",
              "d": "Errada — o art. 11 independe do reconhecimento da produção de danos ao erário (§4º)",
              "e": "Certa — deixar dolosamente de prestar contas, estando obrigado e dispondo das condições, com vistas a ocultar irregularidades, é ato de improbidade que atenta contra os princípios (art. 11, VI), que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento (§4º)."
            }
          },
          {
            "id": "V-Q47-a",
            "rotulo": "Variante a) — treino",
            "tipo": "variante",
            "enunciado": "Suponha que Beltrano, servidor público estadual, no exercício da função pública, tenha dolosamente deixado de prestar contas dos recursos que administrava, embora estivesse obrigado a fazê-lo e dispusesse de todas as condições para isso, com o objetivo de ocultar irregularidades. Sobre a {{negrito|lesão ao erário no art. 11}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/92.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "cometeu ato de improbidade administrativa que causa lesão ao erário, independentemente de ter havido enriquecimento ilícito.",
                "correta": true,
                "glosa": "a conduta é do art. 11, VI (princípios), não do art. 10 (lesão ao erário); e o art. 11 independe de dano (§4º)."
              },
              {
                "letra": "b",
                "texto": "cometeu ato de improbidade, por omissão, que, para ser sancionado, exige que tenha ocorrido enriquecimento ilícito do agente público.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não cometeu ato de improbidade administrativa, uma vez que, após a alteração da lei, a conduta omissiva do agente público não caracteriza a improbidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cometeu ato de improbidade, por omissão, que, no entanto, depende do reconhecimento da produção de danos ao erário.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cometeu ato de improbidade administrativa, que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a lesão ao erário no art. 11}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre a lesão ao erário: a conduta é do art. 11, VI (violação de princípios), não do art. 10 (lesão ao erário); e o art. 11 independe do reconhecimento de dano ao erário (§4º)",
              "b": "Errada para o comando — é uma afirmação incorreta sobre o enriquecimento ilícito (§4º: o art. 11 independe dele), mas não trata da lesão ao erário",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a omissão (o caput do art. 11 inclui a omissão dolosa), mas não trata da lesão ao erário",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o dano ao erário (§4º), mas trata da dependência do dano, não da classificação como lesão ao erário",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a lesividade relevante (§4º), mas não é a incorreta pedida."
            }
          },
          {
            "id": "V-Q47-b",
            "rotulo": "Variante b) — treino",
            "tipo": "variante",
            "enunciado": "Suponha que Beltrano, servidor público estadual, no exercício da função pública, tenha dolosamente deixado de prestar contas dos recursos que administrava, embora estivesse obrigado a fazê-lo e dispusesse de todas as condições para isso, com o objetivo de ocultar irregularidades. Sobre a {{negrito|exigência de enriquecimento ilícito no art. 11}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/92.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "cometeu ato de improbidade administrativa que causa lesão ao erário, independentemente de ter havido enriquecimento ilícito.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "cometeu ato de improbidade, por omissão, que, para ser sancionado, exige que tenha ocorrido enriquecimento ilícito do agente público.",
                "correta": true,
                "glosa": "o art. 11 independe de enriquecimento ilícito (§4º)."
              },
              {
                "letra": "c",
                "texto": "não cometeu ato de improbidade administrativa, uma vez que, após a alteração da lei, a conduta omissiva do agente público não caracteriza a improbidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cometeu ato de improbidade, por omissão, que, no entanto, depende do reconhecimento da produção de danos ao erário.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cometeu ato de improbidade administrativa, que exige lesividade relevante ao bem jurídico tutelado para ser passível de sancionamento.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a exigência de enriquecimento ilícito no art. 11}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a lesão ao erário (a conduta é do art. 11, VI), mas não trata da exigência de enriquecimento",
              "b": "Certa — é a incorreta sobre o enriquecimento ilícito: os atos do art. 11 independem do reconhecimento de enriquecimento ilícito dos agentes públicos (§4º); o que ele exige é lesividade relevante",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a omissão (o caput do art. 11 inclui a omissão dolosa), mas não trata da exigência de enriquecimento",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o dano ao erário (§4º), mas não trata da exigência de enriquecimento",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre a lesividade relevante (§4º), mas não é a incorreta pedida."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 25,
    "titulo": "Improbidade, Lei 8.429/1992, arts. 13 e 16 — Declaração de bens; indisponibilidade",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 13, caput e §§ 2º e 3º",
        "titulo": "Declaração de bens",
        "texto": "Art. 13. A posse e o exercício de agente público ficam condicionados à apresentação de declaração de imposto de renda e proventos de qualquer natureza, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, a fim de ser arquivada no serviço de pessoal competente.\n§ 2º A declaração de bens a que se refere o caput deste artigo será atualizada anualmente e na data em que o agente público deixar o exercício do mandato, do cargo, do emprego ou da função.\n§ 3º Será apenado com a pena de demissão, sem prejuízo de outras sanções cabíveis, o agente público que se recusar a prestar a declaração dos bens a que se refere o caput deste artigo dentro do prazo determinado ou que prestar declaração falsa.",
        "chaves": "a posse E o exercício ficam CONDICIONADOS à apresentação da declaração de imposto de renda já apresentada à Receita Federal — vale para TODOS os agentes públicos, de qualquer nível de escolaridade e de qualquer Poder (não há exceção para o Judiciário, nem só para nível superior); quem se recusa a prestar a declaração ou presta declaração FALSA é apenado com demissão; a declaração é atualizada anualmente e ao deixar o exercício."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 16, caput",
        "titulo": "Indisponibilidade de bens",
        "texto": "Art. 16. Na ação por improbidade administrativa poderá ser formulado, em caráter antecedente ou incidente, pedido de indisponibilidade de bens dos réus, a fim de garantir a integral recomposição do erário ou do acréscimo patrimonial resultante de enriquecimento ilícito.",
        "chaves": "a indisponibilidade é pedida para garantir a integral recomposição do erário ou do acréscimo patrimonial do enriquecimento ilícito."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 16, §9º",
        "titulo": "Recurso contra a decisão sobre a indisponibilidade",
        "texto": "§ 9º Da decisão que deferir ou indeferir a medida relativa à indisponibilidade de bens caberá agravo de instrumento, nos termos da Lei nº 13.105, de 16 de março de 2015 (Código de Processo Civil).",
        "chaves": "da decisão que DEFERIR OU INDEFERIR a indisponibilidade cabe AGRAVO DE INSTRUMENTO — não apelação, não embargos de divergência, não recurso inominado, e não é verdade que \"não caberá recurso\"."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "art. 16, §§ 13 e 14",
        "titulo": "Limites da indisponibilidade",
        "texto": "§ 13. É vedada a decretação de indisponibilidade da quantia de até 40 (quarenta) salários mínimos depositados em caderneta de poupança, em outras aplicações financeiras ou em conta-corrente.\n§ 14. É vedada a decretação de indisponibilidade do bem de família do réu, salvo se comprovado que o imóvel seja fruto de vantagem patrimonial indevida, conforme descrito no art. 9º desta Lei.",
        "chaves": "é vedada a indisponibilidade de até 40 salários mínimos em poupança, aplicações ou conta-corrente, e do bem de família — salvo se o imóvel for fruto de vantagem patrimonial indevida (art. 9º)."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, X",
        "titulo": "Intimidade, vida privada, honra e imagem (distrator da Q48, A)",
        "texto": "X - são invioláveis a intimidade, a vida privada, a honra e a imagem das pessoas, assegurado o direito a indenização pelo dano material ou moral decorrente de sua violação;\nInformações-chave (recursos — distratores da Q49): apelação é o recurso da sentença (CPC, art. 1.009); embargos de divergência são para divergência entre órgãos fracionários (CPC, art. 1.043); recurso inominado não é o recurso da decisão sobre indisponibilidade; a decisão que deferir ou indeferir a indisponibilidade tem recurso próprio: agravo de instrumento (art. 16, §9º).",
        "chaves": "a intimidade, a vida privada, a honra e a imagem são invioláveis — MAS a exigência da declaração de bens para a posse (art. 13 da Lei 8.429/1992) não viola a privacidade: é condição legal para a posse e o exercício do cargo público."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Posse e exercício ficam condicionados à declaração de bens, e da decisão sobre a indisponibilidade cabe agravo de instrumento."
      }
    ],
    "insight": "Se cobrou \"declaração de bens na posse\" → {{negrito|art. 13: posse e exercício condicionados à declaração de imposto de renda já apresentada à Receita Federal}} (Q48, B). Se cobrou \"recurso contra a indisponibilidade\" → {{negrito|art. 16, §9º: agravo de instrumento}} (Q49, E). Como descobrir: no art. 13, a palavra é {{negrito|\"condicionados\"}} — sem declaração, não há posse nem exercício; no art. 16, §9º, decore o par: {{negrito|indisponibilidade → agravo de instrumento}}.",
    "questoes": [
      {
        "id": "Q48",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, Oficial de Justiça, Q62 — Qconcursos Q3253590; gabarito original: B; ordem da listagem do Qconcursos",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q48",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "João da Silva foi nomeado para cargo público com exigência de escolaridade até o ensino médio, no âmbito do Poder Judiciário do Estado de São Paulo, e, junto aos documentos obrigatórios para a posse, verificou a necessidade de apresentação da sua declaração de imposto de renda. Na sua declaração consta como dependente uma filha que João teve fora do casamento e mantém em segredo há anos. Por essa razão, João gostaria de evitar a entrega da declaração do imposto de renda para a posse e posterior exercício do cargo. Considerando essa situação hipotética e o previsto no ordenamento jurídico brasileiro, é correto afirmar que:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a exigência formulada pelo órgão para a posse é contrária ao direito à privacidade, à proteção da honra, bem como à proteção de dados pessoais e do sigilo fiscal e bancário garantidos pela Constituição Federal.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a posse e o exercício do cargo público ficam condicionados à apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, a fim de ser arquivada no serviço de pessoal.",
                "correta": true,
                "glosa": "art. 13, caput."
              },
              {
                "letra": "c",
                "texto": "embora exija-se, em regra, a apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, essa regra não se aplica aos servidores do Poder Judiciário em razão da separação de poderes.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a posse em cargo público de nível superior fica condicionada à apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, mas não a posse em cargo público de nível médio.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "para evitar a exposição do seu drama familiar, João poderia modificar a sua declaração de imposto de renda, apresentando, para posse, declaração que não contivesse a informação relativa aos recebimentos e pagamentos de sua filha.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a exigência da declaração de bens para a posse não viola a privacidade, a honra, a proteção de dados ou o sigilo fiscal e bancário: é condição legal para a posse e o exercício do cargo público (art. 13, caput)",
              "b": "Certa — a posse e o exercício de agente público ficam condicionados à apresentação de declaração de imposto de renda e proventos de qualquer natureza, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, a fim de ser arquivada no serviço de pessoal competente (art. 13, caput)",
              "c": "Errada — a regra do art. 13 vale para todos os agentes públicos, inclusive os do Poder Judiciário; não há exceção em razão da separação de poderes",
              "d": "Errada — a posse e o exercício ficam condicionados à declaração para os cargos de qualquer nível de escolaridade, inclusive nível médio",
              "e": "Errada — quem presta declaração falsa é apenado com a pena de demissão, sem prejuízo de outras sanções cabíveis (art. 13, §3º); João não pode modificar a declaração para esconder a filha."
            }
          },
          {
            "id": "Q48-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "João da Silva foi nomeado para cargo público com exigência de escolaridade até o ensino médio, no âmbito do Poder Judiciário do Estado de São Paulo, e, junto aos documentos obrigatórios para a posse, verificou a necessidade de apresentação da sua declaração de imposto de renda. Na sua declaração consta como dependente uma filha que João teve fora do casamento e mantém em segredo há anos. Por essa razão, João gostaria de evitar a entrega da declaração do imposto de renda para a posse e posterior exercício do cargo. Sobre a {{negrito|privacidade e o sigilo fiscal na exigência da declaração}}, assinale a alternativa que NÃO está de acordo com o ordenamento jurídico brasileiro.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a exigência formulada pelo órgão para a posse é contrária ao direito à privacidade, à proteção da honra, bem como à proteção de dados pessoais e do sigilo fiscal e bancário garantidos pela Constituição Federal.",
                "correta": true,
                "glosa": "a exigência é condição legal para a posse (art. 13); não viola a privacidade."
              },
              {
                "letra": "b",
                "texto": "a posse e o exercício do cargo público ficam condicionados à apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, a fim de ser arquivada no serviço de pessoal.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "embora exija-se, em regra, a apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, essa regra não se aplica aos servidores do Poder Judiciário em razão da separação de poderes.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a posse em cargo público de nível superior fica condicionada à apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, mas não a posse em cargo público de nível médio.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "para evitar a exposição do seu drama familiar, João poderia modificar a sua declaração de imposto de renda, apresentando, para posse, declaração que não contivesse a informação relativa aos recebimentos e pagamentos de sua filha.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a privacidade e o sigilo fiscal na exigência da declaração}} — a resposta tem de tratar deles e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre a privacidade e o sigilo: a exigência da declaração de bens para a posse não viola a privacidade, a honra, a proteção de dados ou o sigilo fiscal e bancário — é condição legal para a posse e o exercício do cargo público (art. 13, caput)",
              "b": "Errada para o comando — é uma afirmação CORRETA sobre a condição da posse e do exercício (art. 13, caput), mas não é a incorreta pedida",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a exceção ao Judiciário (não há exceção), mas não trata da privacidade e do sigilo",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o nível de escolaridade (vale para todos os níveis), mas não trata da privacidade e do sigilo",
              "e": "Errada para o comando — é uma afirmação incorreta sobre modificar a declaração (declaração falsa → demissão, art. 13, §3º), mas não trata da privacidade e do sigilo."
            }
          },
          {
            "id": "Q48-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "João da Silva foi nomeado para cargo público com exigência de escolaridade até o ensino médio, no âmbito do Poder Judiciário do Estado de São Paulo, e, junto aos documentos obrigatórios para a posse, verificou a necessidade de apresentação da sua declaração de imposto de renda. Na sua declaração consta como dependente uma filha que João teve fora do casamento e mantém em segredo há anos. Por essa razão, João gostaria de evitar a entrega da declaração do imposto de renda para a posse e posterior exercício do cargo. Sobre a {{negrito|possibilidade de modificar a declaração para a posse}}, assinale a alternativa que NÃO está de acordo com o ordenamento jurídico brasileiro.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a exigência formulada pelo órgão para a posse é contrária ao direito à privacidade, à proteção da honra, bem como à proteção de dados pessoais e do sigilo fiscal e bancário garantidos pela Constituição Federal.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a posse e o exercício do cargo público ficam condicionados à apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, a fim de ser arquivada no serviço de pessoal.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "embora exija-se, em regra, a apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, essa regra não se aplica aos servidores do Poder Judiciário em razão da separação de poderes.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a posse em cargo público de nível superior fica condicionada à apresentação da declaração de imposto de renda, que tenha sido apresentada à Secretaria Especial da Receita Federal do Brasil, mas não a posse em cargo público de nível médio.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "para evitar a exposição do seu drama familiar, João poderia modificar a sua declaração de imposto de renda, apresentando, para posse, declaração que não contivesse a informação relativa aos recebimentos e pagamentos de sua filha.",
                "correta": true,
                "glosa": "declaração falsa → demissão (art. 13, §3º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a possibilidade de modificar a declaração para a posse}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a privacidade e o sigilo (a exigência é condição legal, art. 13, caput), mas não trata de modificar a declaração",
              "b": "Errada para o comando — é uma afirmação CORRETA sobre a condição da posse e do exercício (art. 13, caput), mas não é a incorreta pedida",
              "c": "Errada para o comando — é uma afirmação incorreta sobre a exceção ao Judiciário (não há exceção), mas não trata de modificar a declaração",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o nível de escolaridade (vale para todos os níveis), mas não trata de modificar a declaração",
              "e": "Certa — é a incorreta sobre modificar a declaração: quem presta declaração falsa é apenado com a pena de demissão, sem prejuízo de outras sanções cabíveis (art. 13, §3º); João não pode apresentar declaração sem a informação da filha."
            }
          }
        ]
      },
      {
        "id": "Q49",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, reaplicação, Q58 — Qconcursos Q3252526; gabarito original: E na ordem do Gran/Ceisc (Versão Imprensa), C na ordem do Qconcursos; ordem apresentada: Gran/Ceisc; a divergência de letras está registrada no §6",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q49",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A Lei nº 8.429/92 estabelece que, da decisão do juiz que determinar a indisponibilidade de bens do réu",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não caberá recurso;",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "caberá embargos de divergência;",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "caberá recurso inominado;",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "caberá recurso de apelação;",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "caberá agravo de instrumento.",
                "correta": true,
                "glosa": "da decisão que deferir ou indeferir a indisponibilidade cabe agravo de instrumento (art. 16, §9º)."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — da decisão que deferir ou indeferir a indisponibilidade cabe recurso: o agravo de instrumento (art. 16, §9º)",
              "b": "Errada — embargos de divergência são para divergência entre órgãos fracionários (CPC, art. 1.043), não para a decisão sobre indisponibilidade",
              "c": "Errada — recurso inominado não é o recurso da decisão que determina a indisponibilidade de bens; o recurso é o agravo de instrumento (art. 16, §9º)",
              "d": "Errada — apelação é o recurso da sentença (CPC, art. 1.009), não da decisão interlocutória que determina a indisponibilidade",
              "e": "Certa — da decisão que deferir ou indeferir a medida relativa à indisponibilidade de bens caberá agravo de instrumento, nos termos do CPC (art. 16, §9º)."
            }
          },
          {
            "id": "Q49-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A Lei nº 8.429/92 estabelece que, da decisão do juiz que determinar a indisponibilidade de bens do réu, a respeito dos {{negrito|embargos de divergência como recurso dessa decisão}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/92.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não caberá recurso;",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "caberá embargos de divergência;",
                "correta": true,
                "glosa": "embargos de divergência são para divergência entre órgãos fracionários (CPC, art. 1.043); o recurso é o agravo de instrumento (art. 16, §9º)."
              },
              {
                "letra": "c",
                "texto": "caberá recurso inominado;",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "caberá recurso de apelação;",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "caberá agravo de instrumento.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre os embargos de divergência como recurso dessa decisão}} — a resposta tem de tratar deles e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a recorribilidade (cabe agravo de instrumento, art. 16, §9º), mas não trata dos embargos de divergência",
              "b": "Certa — é a incorreta sobre os embargos de divergência: eles são para divergência entre órgãos fracionários (CPC, art. 1.043), não para a decisão sobre indisponibilidade — o recurso é o agravo de instrumento (art. 16, §9º)",
              "c": "Errada para o comando — é uma afirmação incorreta sobre o recurso inominado, mas não trata dos embargos de divergência",
              "d": "Errada para o comando — é uma afirmação incorreta sobre a apelação (recurso da sentença, CPC, art. 1.009), mas não trata dos embargos de divergência",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre o agravo de instrumento (art. 16, §9º), mas não é a incorreta pedida."
            }
          },
          {
            "id": "Q49-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "A Lei nº 8.429/92 estabelece que, da decisão do juiz que determinar a indisponibilidade de bens do réu, a respeito do {{negrito|recurso de apelação como recurso dessa decisão}}, assinale a alternativa que NÃO está de acordo com a Lei nº 8.429/92.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não caberá recurso;",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "caberá embargos de divergência;",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "caberá recurso inominado;",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "caberá recurso de apelação;",
                "correta": true,
                "glosa": "apelação é o recurso da sentença (CPC, art. 1.009); o recurso é o agravo de instrumento (art. 16, §9º)."
              },
              {
                "letra": "e",
                "texto": "caberá agravo de instrumento.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o recurso de apelação como recurso dessa decisão}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre a recorribilidade (cabe agravo de instrumento, art. 16, §9º), mas não trata da apelação",
              "b": "Errada para o comando — é uma afirmação incorreta sobre os embargos de divergência (CPC, art. 1.043), mas não trata da apelação",
              "c": "Errada para o comando — é uma afirmação incorreta sobre o recurso inominado, mas não trata da apelação",
              "d": "Certa — é a incorreta sobre a apelação: a apelação é o recurso da sentença (CPC, art. 1.009), não da decisão interlocutória que determina a indisponibilidade — o recurso é o agravo de instrumento (art. 16, §9º)",
              "e": "Errada para o comando — é uma afirmação CORRETA sobre o agravo de instrumento (art. 16, §9º), mas não é a incorreta pedida."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 26,
    "titulo": "Lei 10.261/1968, arts. 60 e 75 — Exercício e afastamento",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional e Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 10.261/1968",
        "artigo": "art. 52",
        "titulo": "Posse",
        "texto": "Artigo 52 - A posse deverá verificar-se no prazo de 30 (trinta) dias, contados da data da publicação do ato de provimento do cargo, no órgão oficial.\n§ 1° - O prazo fixado neste artigo poderá ser prorrogado por mais 30 (trinta) dias, a requerimento do interessado.\n§ 3° - Se a posse não se der dentro do prazo, será tornado sem efeito o ato de provimento.",
        "chaves": "posse é 30 dias + 30 dias de prorrogação (não 45 + 15); sem posse no prazo, o ato de provimento é tornado SEM EFEITO — não é exoneração."
      },
      {
        "lei": "Lei 10.261/1968",
        "artigo": "art. 57",
        "titulo": "Exercício",
        "texto": "Artigo 57 - O exercício é o ato pelo qual o funcionário assume as atribuições e responsabilidades do cargo.",
        "chaves": "exercício é assumir as atribuições e responsabilidades do cargo — é diferente da posse (que é o ato que investe o cidadão no cargo, art. 46)."
      },
      {
        "lei": "Lei 10.261/1968",
        "artigo": "art. 60",
        "titulo": "Início do exercício",
        "texto": "Artigo 60 - O exercício do cargo terá início dentro do prazo de 30 (trinta) dias, contados: I - da data da posse; e II - da data da publicação oficial do ato, no caso de remoção.\n§ 1° - Os prazos previstos neste artigo poderão ser prorrogados por 30 (trinta) dias, a requerimento do interessado e a juízo da autoridade competente.\n§ 4° - O funcionário que não entrar em exercício dentro do prazo será exonerado.",
        "chaves": "exercício é 30 dias da posse (ou da publicação do ato, no caso de remoção) + 30 dias de prorrogação, a requerimento e a juízo da autoridade; quem não entra em exercício no prazo é EXONERADO — não é \"sem efeito da nomeação\" (isso é a posse, art. 52, §3º)."
      },
      {
        "lei": "Lei 10.261/1968",
        "artigo": "art. 75",
        "titulo": "Afastamento para competições desportivas",
        "texto": "Artigo 75 - O funcionário, devidamente autorizado pelo Governador, poderá afastar-se do cargo para participar de provas de competições desportivas, dentro ou fora do Estado.\n§ 1° - O afastamento de que trata este artigo, será precedido de requisição justificada do órgão competente.\n§ 2° - O funcionário será afastado por prazo certo, nas seguintes condições: I - sem prejuízo do vencimento ou remuneração, quando representar o Brasil, ou o Estado, em competições desportivas oficiais; e II - com prejuízo do vencimento ou remuneração, em quaisquer outros casos.",
        "chaves": "o afastamento exige autorização do Governador e requisição justificada do órgão competente; SEM PREJUÍZO só quando representar o Brasil ou o Estado em competições desportivas OFICIAIS; representar CLUBE ou participar de torneio interestadual de clubes é COM PREJUÍZO; \"relevância esportiva\" não é o critério — o critério é QUEM o funcionário representa (Brasil/Estado ou clube) e se a competição é oficial."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Sem posse no prazo, o ato fica sem efeito; sem exercício no prazo, exoneração; sem prejuízo, só representando o Brasil ou o Estado."
      }
    ],
    "insight": "Se cobrou \"não entrou em exercício no prazo\" → {{negrito|exoneração (art. 60, §4º)}} — não é \"sem efeito da nomeação\" (isso é posse, art. 52, §3º) (Q50, C). Se cobrou \"afastamento para competir\" → {{negrito|sem prejuízo só representando o Brasil ou o Estado em competição oficial; clube = com prejuízo}} (Q51, C). Como descobrir: {{negrito|separe posse de exercício — a banca troca um pelo outro}}; e {{negrito|separe representar o Brasil/Estado de representar clube — a banca troca o representado}}.",
    "questoes": [
      {
        "id": "Q50",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q37 — Qconcursos Q3769017; gabarito original: C; ordem da listagem do Qconcursos = caderno oficial TJSP2503/001",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q50",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Maria, recém-aprovada em concurso público para o cargo civil no Governo do Estado de São Paulo, tomou posse em 15 de agosto de 2025. No entanto, em 10 de setembro de 2025, Maria sofreu um acidente doméstico e necessitou de repouso absoluto, impossibilitando sua entrada em exercício no prazo. No dia 12 de setembro de 2025, sua advogada protocolou um requerimento solicitando a prorrogação do prazo para início do exercício por mais 90 dias. Não houve qualquer pedido de licença por motivo de saúde por parte de Maria. A autoridade competente, avaliando o caso, concedeu a prorrogação solicitada para o início do exercício, porém, apenas até 14 de outubro de 2025. De acordo com o Estatuto dos Funcionários Públicos Civis do Estado de São Paulo (Lei nº 10.261/1968) e com a situação hipotética descrita, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a autoridade competente agiu corretamente ao fixar o prazo para início do exercício em 14 de outubro, posto que o prazo regular é de 45 dias, postergável por mais 15.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido, será considerada sem efeito a sua nomeação, sendo dispensado o ato de exoneração.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido será exonerada do cargo.",
                "correta": true,
                "glosa": "quem não entra em exercício no prazo é exonerado (art. 60, §4º)."
              },
              {
                "letra": "d",
                "texto": "a autoridade competente agiu errado ao fixar o prazo limite, posto que a legislação não fixa prazo máximo para a prorrogação do início do exercício em cargo público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido nada ocorrerá, posto que o afastamento de Maria se deve por questão de saúde.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — o prazo regular para o início do exercício é de 30 dias da posse, prorrogável por mais 30 dias (art. 60, caput e §1º); não é 45 dias, postergável por mais 15; a autoridade concedeu exatamente o máximo legal: posse em 15/08/2025 → 30 dias = 14/09/2025; prorrogação de 30 dias = 14/10/2025",
              "b": "Errada — quem não entra em exercício dentro do prazo é EXONERADO (art. 60, §4º); \"tornado sem efeito o ato de provimento\" é a consequência de não tomar POSSE no prazo (art. 52, §3º)",
              "c": "Certa — o funcionário que não entrar em exercício dentro do prazo será exonerado (art. 60, §4º)",
              "d": "Errada — a legislação fixa, sim, o prazo máximo da prorrogação: 30 dias, a requerimento do interessado e a juízo da autoridade competente (art. 60, §1º)",
              "e": "Errada — a saúde não afasta a exoneração: quem não entra em exercício dentro do prazo é exonerado (art. 60, §4º); e Maria não pediu licença por motivo de saúde."
            }
          },
          {
            "id": "Q50-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Maria, recém-aprovada em concurso público para o cargo civil no Governo do Estado de São Paulo, tomou posse em 15 de agosto de 2025. No entanto, em 10 de setembro de 2025, Maria sofreu um acidente doméstico e necessitou de repouso absoluto, impossibilitando sua entrada em exercício no prazo. No dia 12 de setembro de 2025, sua advogada protocolou um requerimento solicitando a prorrogação do prazo para início do exercício por mais 90 dias. Não houve qualquer pedido de licença por motivo de saúde por parte de Maria. A autoridade competente, avaliando o caso, concedeu a prorrogação solicitada para o início do exercício, porém, apenas até 14 de outubro de 2025. Sobre o {{negrito|prazo regular de 45 dias, postergável por mais 15}}, assinale a alternativa que NÃO está de acordo com a Lei nº 10.261/1968.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a autoridade competente agiu corretamente ao fixar o prazo para início do exercício em 14 de outubro, posto que o prazo regular é de 45 dias, postergável por mais 15.",
                "correta": true,
                "glosa": "o prazo é de 30 dias, prorrogável por mais 30 (art. 60, caput e §1º)."
              },
              {
                "letra": "b",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido, será considerada sem efeito a sua nomeação, sendo dispensado o ato de exoneração.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido será exonerada do cargo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a autoridade competente agiu errado ao fixar o prazo limite, posto que a legislação não fixa prazo máximo para a prorrogação do início do exercício em cargo público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido nada ocorrerá, posto que o afastamento de Maria se deve por questão de saúde.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o prazo regular de 45 dias, postergável por mais 15}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Certa — é a incorreta sobre o prazo: o prazo regular para o início do exercício é de 30 dias da posse, prorrogável por mais 30 dias (art. 60, caput e §1º); não é 45 dias, postergável por mais 15",
              "b": "Errada para o comando — é uma afirmação incorreta sobre a consequência de não entrar em exercício (exoneração, art. 60, §4º — não \"sem efeito\"), mas não trata do prazo de 45 + 15",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre a exoneração (art. 60, §4º), mas não é a incorreta pedida",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o prazo máximo da prorrogação (há prazo máximo: 30 dias, art. 60, §1º), mas não trata do prazo de 45 + 15",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a saúde afastar a exoneração (não afasta, art. 60, §4º), mas não trata do prazo de 45 + 15."
            }
          },
          {
            "id": "Q50-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Maria, recém-aprovada em concurso público para o cargo civil no Governo do Estado de São Paulo, tomou posse em 15 de agosto de 2025. No entanto, em 10 de setembro de 2025, Maria sofreu um acidente doméstico e necessitou de repouso absoluto, impossibilitando sua entrada em exercício no prazo. No dia 12 de setembro de 2025, sua advogada protocolou um requerimento solicitando a prorrogação do prazo para início do exercício por mais 90 dias. Não houve qualquer pedido de licença por motivo de saúde por parte de Maria. A autoridade competente, avaliando o caso, concedeu a prorrogação solicitada para o início do exercício, porém, apenas até 14 de outubro de 2025. Sobre a {{negrito|consequência de Maria não entrar em exercício dentro do prazo}}, assinale a alternativa que NÃO está de acordo com a Lei nº 10.261/1968.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a autoridade competente agiu corretamente ao fixar o prazo para início do exercício em 14 de outubro, posto que o prazo regular é de 45 dias, postergável por mais 15.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido, será considerada sem efeito a sua nomeação, sendo dispensado o ato de exoneração.",
                "correta": true,
                "glosa": "quem não entra em exercício é EXONERADO (art. 60, §4º); \"sem efeito\" é da posse (art. 52, §3º)."
              },
              {
                "letra": "c",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido será exonerada do cargo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a autoridade competente agiu errado ao fixar o prazo limite, posto que a legislação não fixa prazo máximo para a prorrogação do início do exercício em cargo público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "se, porventura, Maria não entrar em exercício dentro do prazo estabelecido nada ocorrerá, posto que o afastamento de Maria se deve por questão de saúde.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre a consequência de não entrar em exercício no prazo}} — a resposta tem de tratar dela e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre o prazo de 45 + 15 (o prazo é 30 + 30, art. 60, caput e §1º), mas não trata da consequência",
              "b": "Certa — é a incorreta sobre a consequência: quem não entra em exercício dentro do prazo é EXONERADO (art. 60, §4º); \"tornado sem efeito o ato de provimento\" é a consequência de não tomar POSSE no prazo (art. 52, §3º)",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre a exoneração (art. 60, §4º), mas não é a incorreta pedida",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o prazo máximo da prorrogação (há prazo máximo: 30 dias, art. 60, §1º), mas não trata da consequência",
              "e": "Errada para o comando — é uma afirmação incorreta sobre a saúde afastar a exoneração (não afasta, art. 60, §4º), mas não trata da consequência."
            }
          }
        ]
      },
      {
        "id": "Q51",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Escrevente Técnico Judiciário, Q36 — Qconcursos Q3769016; gabarito original: C; ordem da listagem do Qconcursos; o espelho do caderno no aprovaconcursos traz outra versão — correta na letra E; a ordem Qconcursos/V1 é a apresentada aqui, correta C, confirmada pelo rodapé do Qconcursos e pelo Siga SE14915",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q51",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "João, servidor público do Estado de São Paulo, é um atleta de destaque em sua modalidade esportiva. Ele recebeu um convite para participar de duas competições importantes: (1) os Jogos Sul-Americanos, que acontecerão na Colômbia, onde representará o Brasil, conforme requisição formal da Confederação Brasileira de sua modalidade; e (2) o torneio interestadual, em Minas Gerais, no qual a equipe do clube esportivo que irá representar, baseada em São Paulo, irá competir com chances reais de pódio. O clube esportivo fez a solicitação de seu afastamento para o segundo caso. Supondo que João buscou a devida autorização junto à autoridade competente, é correto afirmar, com base no Estatuto dos Funcionários Públicos Civis do Estado de São Paulo (Lei nº 10.261/1968), que o afastamento de João para participar",
            "alternativas": [
              {
                "letra": "a",
                "texto": "de ambas as competições será com prejuízo do vencimento ou remuneração, por se tratar de atividades esportivas não relacionadas diretamente às atribuições do cargo, independentemente de autorização da autoridade competente.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "dos Jogos Sul-Americanos será com prejuízo do vencimento ou remuneração, pois se trata de uma competição internacional.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "dos Jogos Sul-Americanos será sem prejuízo do vencimento ou remuneração, e o torneio interestadual de clubes será com prejuízo do vencimento ou remuneração, sempre mediante autorização do governador.",
                "correta": true,
                "glosa": "representar o Brasil em competição oficial: sem prejuízo; clube: com prejuízo (art. 75, §2º)."
              },
              {
                "letra": "d",
                "texto": "dos Jogos Sul-Americanos será sem prejuízo do vencimento ou remuneração, e o torneio interestadual de clubes será igualmente sem prejuízo, em virtude da relevância esportiva.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "de ambas as competições será sem prejuízo do vencimento ou remuneração, desde que haja a devida autorização do governador.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — o afastamento para representar o Brasil em competição desportiva oficial é SEM prejuízo do vencimento ou remuneração (art. 75, §2º, I); e o afastamento exige autorização do Governador (art. 75, caput), não é \"independentemente de autorização\"",
              "b": "Errada — representar o Brasil em competição desportiva oficial é SEM prejuízo (art. 75, §2º, I); o fato de ser competição internacional não torna o afastamento com prejuízo",
              "c": "Certa — os Jogos Sul-Americanos, representando o Brasil em competição desportiva oficial, são sem prejuízo do vencimento ou remuneração (art. 75, §2º, I); o torneio interestadual de clubes é com prejuízo (art. 75, §2º, II); sempre mediante autorização do Governador (art. 75, caput)",
              "d": "Errada — o torneio interestadual de clubes é COM prejuízo (art. 75, §2º, II); \"relevância esportiva\" não é o critério — o critério é quem o funcionário representa (Brasil/Estado ou clube) e se a competição é oficial",
              "e": "Errada — o torneio interestadual de clubes é COM prejuízo (art. 75, §2º, II); a autorização do Governador não torna o afastamento sem prejuízo."
            }
          },
          {
            "id": "Q51-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "João, servidor público do Estado de São Paulo, é um atleta de destaque em sua modalidade esportiva. Ele recebeu um convite para participar de duas competições importantes: (1) os Jogos Sul-Americanos, que acontecerão na Colômbia, onde representará o Brasil, conforme requisição formal da Confederação Brasileira de sua modalidade; e (2) o torneio interestadual, em Minas Gerais, no qual a equipe do clube esportivo que irá representar, baseada em São Paulo, irá competir com chances reais de pódio. O clube esportivo fez a solicitação de seu afastamento para o segundo caso. Sobre o {{negrito|afastamento para os Jogos Sul-Americanos ser com prejuízo por se tratar de competição internacional}}, assinale a alternativa que NÃO está de acordo com a Lei nº 10.261/1968.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "de ambas as competições será com prejuízo do vencimento ou remuneração, por se tratar de atividades esportivas não relacionadas diretamente às atribuições do cargo, independentemente de autorização da autoridade competente.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "dos Jogos Sul-Americanos será com prejuízo do vencimento ou remuneração, pois se trata de uma competição internacional.",
                "correta": true,
                "glosa": "representar o Brasil em competição oficial é SEM prejuízo (art. 75, §2º, I)."
              },
              {
                "letra": "c",
                "texto": "dos Jogos Sul-Americanos será sem prejuízo do vencimento ou remuneração, e o torneio interestadual de clubes será com prejuízo do vencimento ou remuneração, sempre mediante autorização do governador.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "dos Jogos Sul-Americanos será sem prejuízo do vencimento ou remuneração, e o torneio interestadual de clubes será igualmente sem prejuízo, em virtude da relevância esportiva.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "de ambas as competições será sem prejuízo do vencimento ou remuneração, desde que haja a devida autorização do governador.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o afastamento para os Jogos Sul-Americanos ser com prejuízo por se tratar de competição internacional}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre ambas as competições com prejuízo e sem autorização, mas não trata dos Jogos com prejuízo por ser internacional",
              "b": "Certa — é a incorreta sobre os Jogos com prejuízo: representar o Brasil em competição desportiva oficial é SEM prejuízo do vencimento ou remuneração (art. 75, §2º, I); o fato de ser competição internacional não torna o afastamento com prejuízo",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre os Jogos sem prejuízo e o interestadual com prejuízo (art. 75, §2º), mas não é a incorreta pedida",
              "d": "Errada para o comando — é uma afirmação incorreta sobre o interestadual sem prejuízo (é com prejuízo, art. 75, §2º, II), mas não trata dos Jogos com prejuízo por ser internacional",
              "e": "Errada para o comando — é uma afirmação incorreta sobre ambas sem prejuízo (o interestadual é com prejuízo), mas não trata dos Jogos com prejuízo por ser internacional."
            }
          },
          {
            "id": "Q51-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "João, servidor público do Estado de São Paulo, é um atleta de destaque em sua modalidade esportiva. Ele recebeu um convite para participar de duas competições importantes: (1) os Jogos Sul-Americanos, que acontecerão na Colômbia, onde representará o Brasil, conforme requisição formal da Confederação Brasileira de sua modalidade; e (2) o torneio interestadual, em Minas Gerais, no qual a equipe do clube esportivo que irá representar, baseada em São Paulo, irá competir com chances reais de pódio. O clube esportivo fez a solicitação de seu afastamento para o segundo caso. Sobre o {{negrito|torneio interestadual de clubes ser igualmente sem prejuízo}}, assinale a alternativa que NÃO está de acordo com a Lei nº 10.261/1968.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "de ambas as competições será com prejuízo do vencimento ou remuneração, por se tratar de atividades esportivas não relacionadas diretamente às atribuições do cargo, independentemente de autorização da autoridade competente.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "dos Jogos Sul-Americanos será com prejuízo do vencimento ou remuneração, pois se trata de uma competição internacional.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "dos Jogos Sul-Americanos será sem prejuízo do vencimento ou remuneração, e o torneio interestadual de clubes será com prejuízo do vencimento ou remuneração, sempre mediante autorização do governador.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "dos Jogos Sul-Americanos será sem prejuízo do vencimento ou remuneração, e o torneio interestadual de clubes será igualmente sem prejuízo, em virtude da relevância esportiva.",
                "correta": true,
                "glosa": "o torneio de clubes é COM prejuízo (art. 75, §2º, II); \"relevância esportiva\" não é o critério."
              },
              {
                "letra": "e",
                "texto": "de ambas as competições será sem prejuízo do vencimento ou remuneração, desde que haja a devida autorização do governador.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a alternativa INCORRETA {{negrito|sobre o torneio interestadual de clubes ser igualmente sem prejuízo}} — a resposta tem de tratar dele e estar errada.",
            "porquePorAlternativa": {
              "a": "Errada para o comando — é uma afirmação incorreta sobre ambas as competições com prejuízo e sem autorização, mas não trata do interestadual sem prejuízo",
              "b": "Errada para o comando — é uma afirmação incorreta sobre os Jogos com prejuízo por ser internacional, mas não trata do interestadual sem prejuízo",
              "c": "Errada para o comando — é uma afirmação CORRETA sobre os Jogos sem prejuízo e o interestadual com prejuízo (art. 75, §2º), mas não é a incorreta pedida",
              "d": "Certa — é a incorreta sobre o interestadual sem prejuízo: o torneio interestadual de clubes é COM prejuízo do vencimento ou remuneração (art. 75, §2º, II); \"relevância esportiva\" não é o critério — o critério é quem o funcionário representa (Brasil/Estado ou clube) e se a competição é oficial",
              "e": "Errada para o comando — é uma afirmação incorreta sobre ambas sem prejuízo (o interestadual é com prejuízo), mas não trata do interestadual \"igualmente sem prejuízo\" por relevância esportiva."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 27,
    "titulo": "Peculato e concussão — CP, arts. 312 e 316",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 312 — Peculato",
        "titulo": "",
        "texto": "Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio:\nPena - reclusão, de dois a doze anos, e multa.\n§ 1º - Aplica-se a mesma pena, se o funcionário público, embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, em proveito próprio ou alheio, valendo-se de facilidade que lhe proporciona a qualidade de funcionário.\n§ 2º - Se o funcionário concorre culposamente para o crime de outrem:\nPena - detenção, de três meses a um ano.\n§ 3º - No caso do parágrafo anterior, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.",
        "chaves": "peculato doloso (caput): apropriar-se ou desviar dinheiro, valor ou bem móvel, {{negrito|público ou particular}}, de que tem a posse em razão do cargo — reclusão de 2 a 12 anos, e multa. Peculato-furto (§ 1º): subtrair sem ter a posse, valendo-se da facilidade do cargo — {{negrito|a mesma pena}} do caput. Peculato culposo (§ 2º): concorrer culposamente para o crime de outrem — detenção, de 3 meses a 1 ano. Reparação do dano (§ 3º): se {{negrito|precede}} à sentença irrecorrível, {{negrito|extingue a punibilidade}}; se lhe é {{negrito|posterior}}, {{negrito|reduz de metade}} a pena imposta."
      },
      {
        "lei": "CP",
        "artigo": "art. 316 — Concussão e excesso de exação",
        "titulo": "",
        "texto": "Art. 316 - Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida:\nPena - reclusão, de 2 (dois) a 12 (doze) anos, e multa.\n§ 1º - Se o funcionário exige tributo ou contribuição social que sabe ou deveria saber indevido, ou, quando devido, emprega na cobrança meio vexatório ou gravoso, que a lei não autoriza:\nPena - reclusão, de 3 (três) a 8 (oito) anos, e multa.\n§ 2º - Se o funcionário desvia, em proveito próprio ou de outrem, o que recebeu indevidamente para recolher aos cofres públicos:\nPena - reclusão, de dois a doze anos, e multa.",
        "chaves": "concussão (caput): {{negrito|exigir}} vantagem indevida — reclusão de 2 a 12 anos, e multa; é crime {{negrito|formal}} (consuma-se com a exigência, não precisa receber). Excesso de exação, § 1º: exigir tributo indevido ou empregar meio vexatório na cobrança — reclusão de 3 a 8 anos, e multa. Excesso de exação, § 2º: {{negrito|desviar}} o que recebeu indevidamente para recolher aos cofres públicos — reclusão de 2 a 12 anos, e multa; é crime {{negrito|material}} (exige o desvio). Não há modalidade culposa no art. 316. A extinção da punibilidade pela reparação do dano {{negrito|não}} está no art. 316 — é regra do peculato culposo (art. 312, § 3º)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "No peculato culposo, reparar antes da sentença irrecorrível extingue e depois só reduz pela metade; concussão é exigir, crime formal, e excesso de exação é desviar, crime material."
      }
    ],
    "insight": "Se cobrou peculato culposo → {{negrito|reparação do dano antes da sentença irrecorrível extingue a punibilidade}} (Q52, C); se depois da sentença, só reduz a pena pela metade. Se cobrou concussão → {{negrito|o caput é formal, mas o excesso de exação do § 2º é material}} (Q53, E). Como descobrir: no peculato, a pegadinha é o MOMENTO da reparação ({{negrito|antes}} ou {{negrito|depois}} da sentença irrecorrível) e o EFEITO ({{negrito|extingue}} ou {{negrito|reduz pela metade}}); na concussão, a pegadinha é o VERBO — {{negrito|exigir}} (formal: basta a exigência) × {{negrito|desviar}} (material: exige o desvio). {{negrito|Atenção:}} a regra da reparação do dano é do {{negrito|peculato (art. 312, § 3º)}} — a banca a transplanta para o excesso de exação na alternativa (B) da Q53; não caia.",
    "questoes": [
      {
        "id": "Q52",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2015, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q27; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q52",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "O peculato culposo",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é fato atípico, pois não está expressamente previsto no CP.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "tem a ilicitude excluída se o agente repara o dano a qualquer tempo.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "tem a punibilidade extinta se o agente repara o dano antes da sentença irrecorrível.",
                "correta": true,
                "glosa": "peculato culposo: reparação do dano antes da sentença irrecorrível extingue a punibilidade (art. 312, § 3º)."
              },
              {
                "letra": "d",
                "texto": "é punido com detenção, de dois a doze anos, e multa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "é punido com a mesma pena do peculato doloso.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — o peculato culposo está expressamente previsto no CP, art. 312, § 2º",
              "b": "Errada — a reparação do dano não exclui a ilicitude; no peculato culposo, a reparação do dano, se precede à sentença irrecorrível, extingue a PUNIBILIDADE (art. 312, § 3º) — e \"a qualquer tempo\" está errado, pois, se a reparação é posterior à sentença, só reduz a pena pela metade",
              "c": "Certa — art. 312, § 3º: a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade",
              "d": "Errada — o peculato culposo é punido com detenção, de 3 meses a 1 ano (art. 312, § 2º); \"de dois a doze anos\" é a pena do peculato doloso (caput) — e com reclusão, não detenção",
              "e": "Errada — o peculato culposo tem pena própria, menor que a do doloso: detenção, de 3 meses a 1 ano (art. 312, § 2º), contra reclusão, de 2 a 12 anos, e multa (caput)."
            }
          },
          {
            "id": "Q52-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "O funcionário público, embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, em proveito próprio ou alheio, {{negrito|valendo-se de facilidade que lhe proporciona a qualidade de funcionário}} (CP, art. 312, § 1º — peculato-furto). Sobre essa conduta, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é fato atípico, pois não está expressamente previsto no CP.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "tem a ilicitude excluída se o agente repara o dano a qualquer tempo.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "tem a punibilidade extinta se o agente repara o dano antes da sentença irrecorrível.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "é punido com detenção, de dois a doze anos, e multa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "é punido com a mesma pena do peculato doloso.",
                "correta": true,
                "glosa": "peculato-furto: aplica-se a mesma pena do caput (reclusão, de 2 a 12 anos, e multa) — art. 312, § 1º."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pergunta pela pena do {{negrito|peculato-furto}} (art. 312, § 1º) — a resposta tem de ser a pena do § 1º.",
            "porquePorAlternativa": {
              "a": "Errada — o peculato-furto está expressamente previsto no art. 312, § 1º",
              "b": "Errada — a reparação do dano não exclui a ilicitude de nenhum crime; a regra da reparação é do peculato CULPOSO (art. 312, § 3º), não do peculato-furto",
              "c": "Errada — a extinção da punibilidade pela reparação do dano antes da sentença irrecorrível é regra do peculato culposo (art. 312, § 3º: \"No caso do parágrafo anterior\"), não do peculato-furto",
              "d": "Errada — o peculato-furto é punido com reclusão, de 2 a 12 anos, e multa (a mesma pena do caput), não com detenção",
              "e": "Certa — art. 312, § 1º: \"Aplica-se a mesma pena\" — a mesma pena do peculato doloso (caput): reclusão, de 2 a 12 anos, e multa."
            }
          }
        ]
      },
      {
        "id": "Q53",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, reaplicação 24/11/2024, Versão 3, Q28 — Qconcursos Q3252496; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q53",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Considerando os crimes de concussão e de excesso de exação, previstos no caput e nos parágrafos do artigo 316 do Código Penal, é correto afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "são crimes formais.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o crime de excesso de exação prevê a extinção da punibilidade, na hipótese de reparação do dano, até a sentença condenatória irrecorrível.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "admitem a modalidade culposa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "são crimes materiais.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o crime de concussão, previsto no caput, é formal, mas a figura qualificada, do crime de excesso de exação, previsto no parágrafo 2º, é material.",
                "correta": true,
                "glosa": "concussão (exigir) é formal; excesso de exação, § 2º (desviar), é material."
              }
            ],
            "gabarito": "E",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — nem todos são formais: o excesso de exação do § 2º (desviar) é material, pois exige o resultado do desvio",
              "b": "Errada — a extinção da punibilidade pela reparação do dano até a sentença irrecorrível é regra do peculato culposo (art. 312, § 3º), não do excesso de exação — a banca transplantou a regra do peculato para o art. 316",
              "c": "Errada — concussão e excesso de exação só admitem a modalidade dolosa; não há previsão de modalidade culposa no art. 316",
              "d": "Errada — nem todos são materiais: a concussão do caput (exigir) é formal, consuma-se com a exigência, sem necessidade de resultado",
              "e": "Certa — o caput (exigir vantagem indevida) é formal; o § 2º (desviar o que recebeu indevidamente) é material, pois exige o desvio."
            }
          },
          {
            "id": "Q53-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Considerando APENAS os crimes de concussão (art. 316, caput) e de excesso de exação na modalidade do § 1º (exigir tributo ou contribuição social que sabe ou deveria saber indevido, ou, quando devido, empregar na cobrança meio vexatório ou gravoso, que a lei não autoriza), é correto afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "são crimes formais.",
                "correta": true,
                "glosa": "concussão (caput) e excesso de exação, § 1º, consumam-se com a exigência, sem necessidade de resultado."
              },
              {
                "letra": "b",
                "texto": "o crime de excesso de exação prevê a extinção da punibilidade, na hipótese de reparação do dano, até a sentença condenatória irrecorrível.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "admitem a modalidade culposa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "são crimes materiais.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o crime de concussão, previsto no caput, é formal, mas a figura qualificada, do crime de excesso de exação, previsto no parágrafo 2º, é material.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pergunta APENAS sobre o caput e o § 1º do art. 316 — a resposta tem de ser sobre esses dois.",
            "porquePorAlternativa": {
              "a": "Certa — tanto a concussão do caput (exigir vantagem indevida) quanto o excesso de exação do § 1º (exigir tributo indevido ou empregar meio vexatório) são crimes formais, que se consumam com a exigência, sem necessidade de resultado",
              "b": "Errada — a extinção da punibilidade pela reparação do dano é regra do peculato culposo (art. 312, § 3º), não do excesso de exação",
              "c": "Errada — o caput e o § 1º só admitem a modalidade dolosa",
              "d": "Errada — o caput e o § 1º são formais; só o § 2º (desviar) é material",
              "e": "Errada — a afirmação é verdadeira sobre o § 2º (desviar é material), mas o § 2º está FORA do comando desta variante, que pergunta só sobre o caput e o § 1º."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 28,
    "titulo": "Corrupção passiva e inserção de dados falsos — CP, arts. 313-A e 317",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 312, caput — Peculato (distrator da Q54)",
        "titulo": "",
        "texto": "Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio:\nPena - reclusão, de dois a doze anos, e multa.",
        "chaves": "o peculato alcança bem móvel {{negrito|público ou particular}} — a alternativa (E) da Q54 erra ao exigir que o bem seja público."
      },
      {
        "lei": "CP",
        "artigo": "art. 313-A — Inserção de dados falsos em sistema de informações",
        "titulo": "",
        "texto": "Art. 313-A. Inserir ou facilitar, o funcionário autorizado, a inserção de dados falsos, alterar ou excluir indevidamente dados corretos nos sistemas informatizados ou bancos de dados da Administração Pública com o fim de obter vantagem indevida para si ou para outrem ou para causar dano:\nPena – reclusão, de 2 (dois) a 12 (doze) anos, e multa.",
        "chaves": "o tipo pune quatro condutas — {{negrito|inserir}} dados falsos, {{negrito|facilitar}} a inserção, {{negrito|alterar}} dados corretos e {{negrito|excluir}} indevidamente dados corretos. O crime é {{negrito|formal}}: basta o {{negrito|fim}} de obter vantagem indevida (para si ou para outrem) ou de causar dano — não é necessário que o agente obtenha vantagem efetiva nem que haja dano efetivo."
      },
      {
        "lei": "CP",
        "artigo": "art. 317 — Corrupção passiva",
        "titulo": "",
        "texto": "Art. 317 - Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem:\nPena – reclusão, de 2 (dois) a 12 (doze) anos, e multa.\n§ 1º - A pena é aumentada de um terço, se, em conseqüência da vantagem ou promessa, o funcionário retarda ou deixa de praticar qualquer ato de ofício ou o pratica infringindo dever funcional.\n§ 2º - Se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, cedendo a pedido ou influência de outrem:\nPena - detenção, de três meses a um ano, ou multa.",
        "chaves": "corrupção passiva: {{negrito|solicitar ou receber}} vantagem indevida, ou {{negrito|aceitar promessa}} de tal vantagem. É crime {{negrito|formal}}: consuma-se com a solicitação (ou com a aceitação da promessa), ainda que o funcionário não receba a vantagem. O § 2º (corrupção passiva privilegiada) é outra conduta: praticar, deixar de praticar ou retardar ato de ofício, com infração de dever funcional, {{negrito|cedendo a pedido ou influência de outrem}} — detenção, de 3 meses a 1 ano, ou multa."
      },
      {
        "lei": "CP",
        "artigo": "art. 319 — Prevaricação (distrator da Q54)",
        "titulo": "",
        "texto": "Art. 319 - Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal:\nPena - detenção, de três meses a um ano, e multa.",
        "chaves": "a prevaricação exige o fim especial de {{negrito|satisfazer interesse ou sentimento pessoal}}. \"Cedendo a pedido ou influência de outrem\" NÃO é prevaricação — é a corrupção passiva privilegiada (art. 317, § 2º)."
      },
      {
        "lei": "CP",
        "artigo": "art. 321 — Advocacia administrativa (distrator da Q54)",
        "titulo": "",
        "texto": "Art. 321 - Patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário:\nPena - detenção, de um a três meses, ou multa.\nParágrafo único - Se o interesse é ilegítimo:\nPena - detenção, de três meses a um ano, além da multa.",
        "chaves": "a advocacia administrativa exige que o agente seja {{negrito|funcionário público}} e patrocine interesse privado {{negrito|valendo-se da qualidade de funcionário}}."
      },
      {
        "lei": "CP",
        "artigo": "art. 323 — Abandono de função (distrator da Q54)",
        "titulo": "",
        "texto": "Art. 323 - Abandonar cargo público, fora dos casos permitidos em lei:\nPena - detenção, de quinze dias a um mês, ou multa.\n§ 1º - Se do fato resulta prejuízo público:\nPena - detenção, de três meses a um ano, e multa.",
        "chaves": "o abandono de função se caracteriza SEM prejuízo público (caput). O prejuízo público (§ 1º) só aumenta a pena — não é elemento do tipo, e o crime não é material."
      },
      {
        "lei": "CP",
        "artigo": "art. 333, caput — Corrupção ativa (distrator da Q54)",
        "titulo": "",
        "texto": "Art. 333 - Oferecer ou prometer vantagem indevida a funcionário público, para determiná-lo a praticar, omitir ou retardar ato de ofício:\nPena – reclusão, de 2 (dois) a 12 (doze) anos, e multa.",
        "chaves": "{{negrito|oferecer ou prometer}} vantagem indevida a funcionário público, para determiná-lo a praticar, omitir ou retardar ato de ofício, é corrupção ATIVA — não advocacia administrativa."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Solicitar, receber ou aceitar promessa consuma a corrupção passiva, e inserir, facilitar, alterar ou excluir dados falsos basta o fim de vantagem indevida."
      }
    ],
    "insight": "Se cobrou corrupção passiva → {{negrito|é crime formal: consuma-se com a solicitação, ainda que o funcionário não receba vantagem indevida}} (Q54, B). Se cobrou inserção de dados falsos → {{negrito|basta o mero fim de obtenção de vantagem indevida; não é necessário que o agente obtenha vantagem efetiva nem que haja dano}} (Q55, C). Como descobrir: na corrupção passiva, a pegadinha é o verbo — {{negrito|solicitar, receber ou aceitar promessa}} (qualquer um consuma o crime); na inserção de dados, a pegadinha é o {{negrito|fim}} (vantagem indevida ou dano) — o crime é formal, não exige resultado. {{negrito|Atenção: \"cedendo a pedido ou influência de outrem\" é corrupção passiva privilegiada (art. 317, § 2º), não prevaricação (art. 319)}} — a banca troca o crime na alternativa (C) da Q54. E {{negrito|facilitar a inserção e excluir dados corretos também são típicos}} no art. 313-A — a banca nega isso nas alternativas (A) e (E) da Q55.",
    "questoes": [
      {
        "id": "Q54",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2023, TJ-SP, Escrevente Técnico Judiciário, 28/05/2023, Versão 3, Q26; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q54",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Tendo em conta os Crimes contra a Administração Pública, previstos no Código Penal, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O crime de abandono de função somente se caracteriza se ocorrer prejuízo público, tratando-se, assim, de crime material.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O crime de corrupção passiva é formal, consumando-se ainda que o funcionário público não receba vantagem indevida.",
                "correta": true,
                "glosa": "corrupção passiva: solicitar ou receber vantagem indevida, ou aceitar promessa — crime formal (art. 317)."
              },
              {
                "letra": "c",
                "texto": "Para a caracterização do crime de prevaricação, é necessário que o funcionário público retarde ou deixe de praticar, indevidamente, ato de ofício, cedendo a pedido ou influência de outro.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O crime de advocacia administrativa se consuma quando o advogado privado, para defender interesse de seu cliente, junto à Administração Pública, oferece vantagem a funcionário público, para o influenciar na prática de ato.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O crime de peculato é praticado por funcionário público, exigindo que o bem ou valor apropriado seja público.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — art. 323, caput: o abandono de função se caracteriza sem prejuízo público (abandonar o cargo, fora dos casos permitidos em lei); o prejuízo público (§ 1º) só aumenta a pena (detenção, de 3 meses a 1 ano, e multa) — não é elemento do tipo, e o crime não é material",
              "b": "Certa — art. 317: solicitar ou receber vantagem indevida, ou aceitar promessa de tal vantagem — o crime é formal, consuma-se com a solicitação (ou com a aceitação da promessa), ainda que o funcionário não receba a vantagem",
              "c": "Errada — \"cedendo a pedido ou influência de outro\" é a corrupção passiva privilegiada (art. 317, § 2º); a prevaricação (art. 319) exige retardar ou deixar de praticar ato de ofício, ou praticá-lo contra disposição expressa de lei, {{negrito|para satisfazer interesse ou sentimento pessoal}}",
              "d": "Errada — oferecer vantagem a funcionário público, para o influenciar na prática de ato, é corrupção ATIVA (art. 333); a advocacia administrativa (art. 321) é patrocinar interesse privado perante a Administração Pública, {{negrito|valendo-se da qualidade de funcionário}} — exige que o agente seja funcionário público, o que o advogado privado não é",
              "e": "Errada — art. 312, caput: o peculato alcança bem móvel {{negrito|público ou particular}} (\"dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo\")."
            }
          }
        ]
      },
      {
        "id": "Q55",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q19 — Qconcursos Q3768999; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q55",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Com relação ao crime previsto no art. 313-A do CP (inserção de dados falsos em sistema de informações), é correto afirmar que, para que o crime se configure,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é necessário que o funcionário efetivamente insira dados falsos, não caracterizando figura típica a facilitação para inserção.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "é necessário que haja efetivo dano a administrado, não caracterizando figura típica a mera intenção de causar dano.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "basta o mero fim de obtenção de vantagem indevida para si ou terceiro, não sendo necessário que o agente obtenha vantagem efetiva.",
                "correta": true,
                "glosa": "art. 313-A: basta o fim de obter vantagem indevida (ou de causar dano); crime formal."
              },
              {
                "letra": "d",
                "texto": "é necessário que haja efetivo dano à Administração, não caracterizando figura típica a mera intenção de causar dano.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "é necessário que o funcionário efetivamente insira dados falsos, não caracterizando figura típica a exclusão de dados corretos.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o que basta para configurar o art. 313-A — o crime é formal: basta o fim.",
            "porquePorAlternativa": {
              "a": "Errada — art. 313-A: \"Inserir {{negrito|ou facilitar}}, o funcionário autorizado, a inserção de dados falsos\" — a facilitação é típica; não é necessário inserir efetivamente",
              "b": "Errada — o crime é formal: basta o FIM de obter vantagem indevida ou de causar dano; não é necessário efetivo dano a administrado",
              "c": "Certa — art. 313-A: basta o fim de obter vantagem indevida para si ou para outrem (ou o fim de causar dano); não é necessário que o agente obtenha vantagem efetiva",
              "d": "Errada — o crime é formal: basta o fim de causar dano; não é necessário efetivo dano à Administração",
              "e": "Errada — art. 313-A: \"alterar ou {{negrito|excluir indevidamente dados corretos}}\" também é típico; não é necessário inserir efetivamente dados falsos."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 29,
    "titulo": "Prevaricação e coação no curso do processo — CP, arts. 319 e 344",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 319 — Prevaricação",
        "titulo": "",
        "texto": "Art. 319 - Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal:\nPena - detenção, de três meses a um ano, e multa.",
        "chaves": "prevaricação: retardar ou deixar de praticar, indevidamente, ato de ofício (ou praticá-lo contra disposição expressa de lei), {{negrito|para satisfazer interesse ou sentimento pessoal}}. A omissão (retardar) é o núcleo do tipo — a conduta omissiva não exclui o crime."
      },
      {
        "lei": "CP",
        "artigo": "art. 320 — Condescendência criminosa (contraste com a prevaricação)",
        "titulo": "",
        "texto": "Art. 320 - Deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente:\nPena - detenção, de quinze dias a um mês, ou multa.",
        "chaves": "condescendência criminosa: deixar de responsabilizar subordinado {{negrito|por indulgência}}. O elemento que a distingue da prevaricação é o motivo: {{negrito|indulgência}} (art. 320) × {{negrito|interesse ou sentimento pessoal}} (art. 319)."
      },
      {
        "lei": "CP",
        "artigo": "art. 321 — Advocacia administrativa (distrator da Q56)",
        "titulo": "",
        "texto": "Art. 321 - Patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário:\nPena - detenção, de um a três meses, ou multa.\nParágrafo único - Se o interesse é ilegítimo:\nPena - detenção, de três meses a um ano, além da multa.",
        "chaves": "advocacia administrativa: {{negrito|patrocinar interesse privado}} perante a Administração, {{negrito|valendo-se da qualidade de funcionário}}."
      },
      {
        "lei": "CP",
        "artigo": "art. 323 — Abandono de função (distrator da Q56)",
        "titulo": "",
        "texto": "Art. 323 - Abandonar cargo público, fora dos casos permitidos em lei:\nPena - detenção, de quinze dias a um mês, ou multa.\n§ 1º - Se do fato resulta prejuízo público:\nPena - detenção, de três meses a um ano, e multa.",
        "chaves": "abandono de função: {{negrito|abandonar o cargo}} público, fora dos casos permitidos em lei. É diferente de apenas postergar um ato permanecendo no cargo."
      },
      {
        "lei": "CP",
        "artigo": "art. 344 — Coação no curso do processo",
        "titulo": "",
        "texto": "Art. 344 - Usar de violência ou grave ameaça, com o fim de favorecer interesse próprio ou alheio, contra autoridade, parte, ou qualquer outra pessoa que funciona ou é chamada a intervir em processo judicial, policial ou administrativo, ou em juízo arbitral:\nPena - reclusão, de um a quatro anos, e multa, além da pena correspondente à violência.\nParágrafo único. A pena aumenta-se de 1/3 (um terço) até a metade se o processo envolver crime contra a dignidade sexual.",
        "chaves": "coação no curso do processo: usar de {{negrito|violência ou grave ameaça}} (meio de execução do tipo) com o fim de favorecer interesse próprio ou alheio, contra quem funciona ou é chamado a intervir em processo judicial, policial ou administrativo, ou em juízo arbitral. Causa de aumento (parágrafo único): a pena aumenta-se de {{negrito|1/3 até a metade se o processo envolver crime contra a dignidade sexual}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Prevaricação é retardar ou deixar de praticar ato de ofício por interesse ou sentimento pessoal, e a coação aumenta de um terço até a metade em crime contra a dignidade sexual."
      }
    ],
    "insight": "Se cobrou prevaricação → {{negrito|retardar ou deixar de praticar ato de ofício, indevidamente, para satisfazer interesse ou sentimento pessoal}} (Q56, D). Se cobrou coação no curso do processo → {{negrito|a pena aumenta de 1/3 até a metade se o processo envolver crime contra a dignidade sexual}} (Q57, C). Como descobrir: na prevaricação, identifique o DEVER do servidor e o MOTIVO PESSOAL (inimigo) antes de olhar os nomes dos crimes; elimine os crimes do mesmo capítulo que exigem outro elemento (patrocinar interesse privado; abandonar o cargo) e as alternativas que negam o crime pela omissão — o retardamento indevido do ato de ofício por sentimento pessoal é o núcleo do tipo. Na coação, pergunte o que o artigo prevê: {{negrito|a violência é o meio de execução do tipo; a dignidade sexual é a causa de aumento}} — não confunda os dois. {{negrito|Atenção: condescendência criminosa (art. 320) é deixar de responsabilizar subordinado POR INDULGÊNCIA}} — \"para satisfazer interesse pessoal\" é da prevaricação, não da condescendência.",
    "questoes": [
      {
        "id": "Q56",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Analista de Sistemas Judiciário, Versão 1, Q66 — Qconcursos Q3350292; gabarito original: D — Mesma banca, outros cargos",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q56",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Imagine que determinado funcionário público, que tem o dever legal de expedir alvarás de soltura, ao perceber que a pessoa a ser solta é seu inimigo, posterga indevidamente a emissão do documento, prolongando a prisão por 5 dias.\nDiante desse fato, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "se caracterizou crime de advocacia administrativa.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "se caracterizou crime de abandono de função.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não se caracterizou qualquer crime, pois a conduta foi omissiva.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "se caracterizou crime de prevaricação.",
                "correta": true,
                "glosa": "retardar indevidamente ato de ofício (expedir o alvará de soltura) para satisfazer sentimento pessoal (a pessoa é seu inimigo) — art. 319."
              },
              {
                "letra": "e",
                "texto": "não se caracterizou qualquer crime, podendo ser apurado eventual desvio funcional.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o crime do minicaso — identifique o dever do servidor e o motivo pessoal antes de olhar os nomes dos crimes.",
            "porquePorAlternativa": {
              "a": "Errada — a advocacia administrativa (art. 321) exige patrocinar interesse privado perante a Administração, valendo-se da qualidade de funcionário; aqui o servidor apenas retarda ato de ofício por sentimento pessoal",
              "b": "Errada — o abandono de função (art. 323) exige abandonar o cargo; aqui o servidor permanece no cargo e apenas posterga o ato",
              "c": "Errada — a conduta omissiva (retardar indevidamente ato de ofício) é justamente o núcleo da prevaricação; a omissão não exclui o crime",
              "d": "Certa — retardar indevidamente ato de ofício (expedir o alvará de soltura) para satisfazer sentimento pessoal (a pessoa é seu inimigo) é o tipo do art. 319",
              "e": "Errada — há crime caracterizado (prevaricação, art. 319); não é mero desvio funcional."
            }
          },
          {
            "id": "Q56-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Imagine que determinado funcionário público, {{negrito|valendo-se da qualidade de funcionário}}, patrocina, direta ou indiretamente, {{negrito|interesse privado}} de um particular perante a Administração Pública, para que esse particular obtenha uma licença.\nDiante desse fato, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "se caracterizou crime de advocacia administrativa.",
                "correta": true,
                "glosa": "patrocinar interesse privado perante a Administração, valendo-se da qualidade de funcionário (art. 321)."
              },
              {
                "letra": "b",
                "texto": "se caracterizou crime de abandono de função.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não se caracterizou qualquer crime, pois a conduta foi omissiva.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "se caracterizou crime de prevaricação.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não se caracterizou qualquer crime, podendo ser apurado eventual desvio funcional.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pergunta pelo crime do novo minicaso — o elemento que direciona é o {{negrito|patrocínio de interesse privado valendo-se da qualidade de funcionário}}.",
            "porquePorAlternativa": {
              "a": "Certa — patrocinar interesse privado perante a Administração, valendo-se da qualidade de funcionário, é a advocacia administrativa (art. 321)",
              "b": "Errada — não houve abandono do cargo (art. 323); o servidor permanece no cargo e patrocina o interesse",
              "c": "Errada — a conduta é comissiva (patrocinar) e é crime; a omissão não é o caso aqui",
              "d": "Errada — não há retardamento de ato de ofício por sentimento pessoal (art. 319); o que há é o patrocínio de interesse privado",
              "e": "Errada — há crime caracterizado (advocacia administrativa, art. 321); não é mero desvio funcional."
            }
          },
          {
            "id": "Q56-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Imagine que determinado funcionário público, {{negrito|fora dos casos permitidos em lei, abandona o cargo público}}, deixando de comparecer ao serviço por 30 dias, sem justificativa.\nDiante desse fato, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "se caracterizou crime de advocacia administrativa.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "se caracterizou crime de abandono de função.",
                "correta": true,
                "glosa": "abandonar cargo público, fora dos casos permitidos em lei (art. 323)."
              },
              {
                "letra": "c",
                "texto": "não se caracterizou qualquer crime, pois a conduta foi omissiva.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "se caracterizou crime de prevaricação.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não se caracterizou qualquer crime, podendo ser apurado eventual desvio funcional.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pergunta pelo crime do novo minicaso — o elemento que direciona é o {{negrito|abandono do cargo}}.",
            "porquePorAlternativa": {
              "a": "Errada — não houve patrocínio de interesse privado perante a Administração (art. 321)",
              "b": "Certa — abandonar cargo público, fora dos casos permitidos em lei, é o abandono de função (art. 323)",
              "c": "Errada — a conduta é omissiva (abandonar) e É crime: a omissão não exclui o crime — o abandono de função é justamente um crime de conduta omissiva",
              "d": "Errada — não há retardamento de ato de ofício específico por sentimento pessoal (art. 319); o que há é o abandono do cargo",
              "e": "Errada — há crime caracterizado (abandono de função, art. 323); não é mero desvio funcional."
            }
          }
        ]
      },
      {
        "id": "Q57",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Analista de Sistemas Judiciário, Versão 1, Q67 — Qconcursos Q3350293; gabarito original: C — Mesma banca, outros cargos",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q57",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "O tipo penal do art. 344, do Código Penal, crime de coação no curso do processo, tem pena aumentada se a coação",
            "alternativas": [
              {
                "letra": "a",
                "texto": "causa prejuízo à Administração Pública.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "é acompanhada de violência.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ocorre no curso de processo que envolva crime contra a dignidade sexual.",
                "correta": true,
                "glosa": "art. 344, parágrafo único: a pena aumenta-se de 1/3 até a metade."
              },
              {
                "letra": "d",
                "texto": "ocorre no curso de processo penal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "causa dano patrimonial.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a {{negrito|causa de aumento}} de pena do art. 344 — a resposta tem de ser a causa de aumento do parágrafo único.",
            "porquePorAlternativa": {
              "a": "Errada — o prejuízo à Administração Pública não é causa de aumento do art. 344",
              "b": "Errada — a violência (ou grave ameaça) é o {{negrito|meio de execução}} do próprio tipo do art. 344, não a causa de aumento da pena",
              "c": "Certa — art. 344, parágrafo único: a pena aumenta-se de 1/3 até a metade se o processo envolver crime contra a dignidade sexual",
              "d": "Errada — o processo penal é apenas um dos processos em que a coação pode ocorrer (judicial, policial, administrativo ou juízo arbitral); não é, por si só, a causa de aumento",
              "e": "Errada — o dano patrimonial não é causa de aumento do art. 344."
            }
          },
          {
            "id": "Q57-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O tipo penal do art. 344, do Código Penal, crime de coação no curso do processo, tem como {{negrito|meio de execução}} a coação que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "causa prejuízo à Administração Pública.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "é acompanhada de violência.",
                "correta": true,
                "glosa": "usar de violência ou grave ameaça é o meio de execução do tipo (art. 344, caput)."
              },
              {
                "letra": "c",
                "texto": "ocorre no curso de processo que envolva crime contra a dignidade sexual.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "ocorre no curso de processo penal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "causa dano patrimonial.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pergunta pelo {{negrito|meio de execução}} do tipo — a resposta tem de ser o meio de execução, e não a causa de aumento.",
            "porquePorAlternativa": {
              "a": "Errada — o prejuízo à Administração Pública não é meio de execução do art. 344",
              "b": "Certa — art. 344, caput: \"Usar de violência ou grave ameaça\" — a violência é o meio de execução do tipo",
              "c": "Errada — o processo que envolve crime contra a dignidade sexual é a causa de AUMENTO da pena (parágrafo único), não o meio de execução",
              "d": "Errada — o processo penal é apenas um dos processos em que a coação pode ocorrer; não é o meio de execução",
              "e": "Errada — o dano patrimonial não é meio de execução do art. 344."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 30,
    "titulo": "Fé pública: falsificação de selo e supressão de carimbo — CP, arts. 293 e 296",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 293 — Falsificação de papéis públicos",
        "titulo": "",
        "texto": "Art. 293 - Falsificar, fabricando-os ou alterando-os: I – selo destinado a controle tributário, papel selado ou qualquer papel de emissão legal destinado à arrecadação de tributo; II - papel de crédito público que não seja moeda de curso legal; III - vale postal; IV - cautela de penhor, caderneta de depósito de caixa econômica ou de outro estabelecimento mantido por entidade de direito público; V - talão, recibo, guia, alvará ou qualquer outro documento relativo a arrecadação de rendas públicas ou a depósito ou caução por que o poder público seja responsável; VI - bilhete, passe ou conhecimento de empresa de transporte administrada pela União, por Estado ou por Município:\nPena - reclusão, de dois a oito anos, e multa.\n§ 1º Incorre na mesma pena quem: I – usa, guarda, possui ou detém qualquer dos papéis falsificados a que se refere este artigo;\n§ 2º - Suprimir, em qualquer desses papéis, quando legítimos, com o fim de torná-los novamente utilizáveis, carimbo ou sinal indicativo de sua inutilização:\nPena - reclusão, de um a quatro anos, e multa.\n§ 3º - Incorre na mesma pena quem usa, depois de alterado, qualquer dos papéis a que se refere o parágrafo anterior.",
        "chaves": "falsificar a cautela de penhor (caput + inciso IV): reclusão de 2 a 8 anos, e multa. {{negrito|Suprimir}} o carimbo ou sinal de inutilização de um desses papéis, quando legítimos, para torná-los novamente utilizáveis (§ 2º): reclusão de {{negrito|1 a 4 anos}}, e multa — pena DIFERENTE da do caput. Quem usa, depois de alterado, o papel do § 2º (§ 3º) incorre na mesma pena do § 2º (1 a 4 anos). A \"mesma pena\" do § 1º, I é a do caput (2 a 8 anos) e vale para quem usa, guarda, possui ou detém o papel FALSIFICADO — não para quem suprime o carimbo."
      },
      {
        "lei": "CP",
        "artigo": "art. 296 — Falsificação de selo ou sinal público",
        "titulo": "",
        "texto": "Art. 296 - Falsificar, fabricando-os ou alterando-os: I - selo público destinado a autenticar atos oficiais da União, de Estado ou de Município; II - selo ou sinal atribuído por lei a entidade de direito público, ou a autoridade, ou sinal público de tabelião:\nPena - reclusão, de dois a seis anos, e multa.\n§ 1º - Incorre nas mesmas penas: I - quem faz uso do selo ou sinal falsificado; II - quem utiliza indevidamente o selo ou sinal verdadeiro em prejuízo de outrem ou em proveito próprio ou alheio. III - quem altera, falsifica ou faz uso indevido de marcas, logotipos, siglas ou quaisquer outros símbolos utilizados ou identificadores de órgãos ou entidades da Administração Pública.\n§ 2º - Se o agente é funcionário público, e comete o crime prevalecendo-se do cargo, aumenta-se a pena de sexta parte.",
        "chaves": "falsificar selo público (caput, I): o selo autentica atos oficiais da União, de Estado {{negrito|ou de Município}} — os Municípios estão incluídos. O § 1º, II pune quem utiliza indevidamente o selo ou sinal {{negrito|verdadeiro}}, em {{negrito|prejuízo de outrem ou em proveito próprio ou alheio}} — é a única modalidade que exige o prejuízo ou o proveito. O crime é comum (qualquer pessoa pode cometê-lo); o § 2º só aumenta a pena de 1/6 se o agente é funcionário público prevalecendo-se do cargo."
      },
      {
        "lei": "CP",
        "artigo": "art. 305 — Supressão de documento (distrator da Q59)",
        "titulo": "",
        "texto": "Art. 305 - Destruir, suprimir ou ocultar, em benefício próprio ou de outrem, ou em prejuízo alheio, documento público ou particular verdadeiro, de que não podia dispor:\nPena - reclusão, de dois a seis anos, e multa, se o documento é público, e reclusão, de um a cinco anos, e multa, se o documento é particular.",
        "chaves": "o art. 305 pune a supressão de DOCUMENTO (público ou particular) verdadeiro. A supressão do CARIMBO de inutilização da cautela de penhor NÃO é o art. 305 — é o art. 293, § 2º (reclusão, de 1 a 4 anos). Não confunda os dois \"suprimir\"."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Selo ou sinal verdadeiro usado em prejuízo ou proveito é falsificação, e suprimir o carimbo da cautela de penhor é artigo 293, parágrafo segundo, de um a quatro anos."
      }
    ],
    "insight": "Se cobrou falsificação de selo ou sinal público → {{negrito|o § 1º, II tem por objeto selo ou sinal público VERDADEIROS, utilizados em prejuízo de outrem ou em proveito próprio ou alheio}} (Q58, C). Se cobrou supressão do carimbo da cautela de penhor → {{negrito|a conduta é típica e punida pelo art. 293, § 2º (reclusão, de 1 a 4 anos), não pelo caput}} (Q59, D). Como descobrir: no art. 296, leia o inciso I até o fim — {{negrito|os Municípios ESTÃO incluídos}} (a banca os exclui na alternativa (B) da Q58); no art. 293, separe {{negrito|falsificar}} (caput, 2 a 8 anos) de {{negrito|suprimir o carimbo}} (§ 2º, 1 a 4 anos) — a banca troca o dispositivo e a pena nas alternativas (A) e (C) da Q59. {{negrito|Atenção: o § 1º, II do art. 296 é a única modalidade que exige prejuízo ou proveito}} — por isso nem todas as modalidades são de perigo abstrato (alternativa (D) da Q58).",
    "questoes": [
      {
        "id": "Q58",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, reaplicação 24/11/2024, Versão 3, Q25 — Qconcursos Q3252493; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q58",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Tendo em conta as condutas criminalizadas no artigo 296, caput e parágrafos, do Código Penal (crime de falsificação de selo ou sinal público), é correto afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todas as modalidades previstas exigem elemento subjetivo especial, consistente na finalidade de prejudicar terceiros, em benefício próprio ou alheio.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a modalidade de falsificar, prevista no caput, tem por objeto material selo para autenticação de ato oficial da União e dos Estados, excluídos os Municípios.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a modalidade de utilizar, prevista no inciso II, do parágrafo 1º, tem por objeto material selo ou sinal público verdadeiros.",
                "correta": true,
                "glosa": "art. 296, § 1º, II: utilizar indevidamente o selo ou sinal verdadeiro."
              },
              {
                "letra": "d",
                "texto": "todas as modalidades previstas são crime de perigo abstrato, não se exigindo resultado naturalístico diverso da conduta realizada.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "todas as modalidades previstas são crimes próprios de funcionários públicos.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — nem todas as modalidades exigem o fim especial: o caput (falsificar) não exige finalidade de prejudicar terceiros; só o § 1º, II exige o prejuízo de outrem ou o proveito próprio ou alheio",
              "b": "Errada — art. 296, I: o selo público destina-se a autenticar atos oficiais da União, de Estado {{negrito|ou de Município}} — os Municípios estão incluídos",
              "c": "Certa — art. 296, § 1º, II: quem utiliza indevidamente o selo ou sinal {{negrito|verdadeiro}}, em prejuízo de outrem ou em proveito próprio ou alheio",
              "d": "Errada — nem todas são de perigo abstrato: o § 1º, II exige o prejuízo de outrem ou o proveito próprio ou alheio, elemento que vai além da conduta",
              "e": "Errada — a falsificação de selo ou sinal público é crime comum (qualquer pessoa pode cometê-lo); o § 2º só AUMENTA a pena de 1/6 se o agente é funcionário público prevalecendo-se do cargo."
            }
          },
          {
            "id": "Q58-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Tendo em conta APENAS as condutas de {{negrito|falsificar}} previstas no caput do artigo 296, do Código Penal (crime de falsificação de selo ou sinal público), é correto afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todas as modalidades previstas exigem elemento subjetivo especial, consistente na finalidade de prejudicar terceiros, em benefício próprio ou alheio.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a modalidade de falsificar, prevista no caput, tem por objeto material selo para autenticação de ato oficial da União e dos Estados, excluídos os Municípios.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a modalidade de utilizar, prevista no inciso II, do parágrafo 1º, tem por objeto material selo ou sinal público verdadeiros.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "todas as modalidades previstas são crime de perigo abstrato, não se exigindo resultado naturalístico diverso da conduta realizada.",
                "correta": true,
                "glosa": "as modalidades de falsificar do caput são crimes de perigo abstrato."
              },
              {
                "letra": "e",
                "texto": "todas as modalidades previstas são crimes próprios de funcionários públicos.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pergunta APENAS sobre as modalidades de falsificar do caput — a resposta tem de ser sobre o caput.",
            "porquePorAlternativa": {
              "a": "Errada — as modalidades de falsificar do caput não exigem elemento subjetivo especial (finalidade de prejudicar terceiros)",
              "b": "Errada — art. 296, I: o selo público autentica atos oficiais da União, de Estado {{negrito|ou de Município}}",
              "c": "Errada — a alternativa (C) é verdadeira sobre o § 1º, II (utilizar selo verdadeiro), mas o § 1º, II está FORA do comando desta variante, que pergunta só sobre o caput",
              "d": "Certa — as modalidades de falsificar do caput (incisos I, II e III) são crimes de perigo abstrato, que se consumam com a falsificação, sem exigir resultado naturalístico diverso da conduta",
              "e": "Errada — a falsificação de selo ou sinal público é crime comum; o § 2º só aumenta a pena de 1/6 se o agente é funcionário público."
            }
          }
        ]
      },
      {
        "id": "Q59",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q17 — Qconcursos Q3768997; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q59",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "É crime, expressamente previsto no \"caput\" combinado com o inciso IV do art. 293 do CP, falsificar cautela de penhor emitida por entidade de direito público. Na hipótese de o documento de cautela ser legitimamente cancelado pela entidade, mediante a aposição de um carimbo, a conduta do sujeito que suprime tal carimbo, visando a uma nova utilização da cautela de penhor, é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "típica e punida com a mesma pena, tendo em vista a equivalência das condutas de falsificar e suprimir.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "atípica, tendo em vista ausência de expressa previsão legal para a punição da supressão.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "típica e punida pelo próprio \"caput\" combinado com o inciso IV do art. 293 do CP, tendo em vista que a supressão também é considerada uma forma de falsificação.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "típica e punida pelo CP, tendo em vista que o bem jurídico também é atingido pela supressão.",
                "correta": true,
                "glosa": "a supressão do carimbo é punida pelo art. 293, § 2º (reclusão, de 1 a 4 anos)."
              },
              {
                "letra": "e",
                "texto": "atípica, tendo em vista que não se pode admitir interpretação extensiva para que a supressão seja englobada pelo conceito de falsificação.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a qualificação da supressão do carimbo de cancelamento da cautela de penhor — a resposta está no art. 293, § 2º.",
            "porquePorAlternativa": {
              "a": "Errada — a supressão é punida pelo § 2º com reclusão, de 1 a 4 anos, e multa — pena DIFERENTE da do caput (reclusão, de 2 a 8 anos, e multa); não há equivalência de penas entre falsificar e suprimir",
              "b": "Errada — há expressa previsão legal: o art. 293, § 2º pune a supressão do carimbo ou sinal de inutilização",
              "c": "Errada — a supressão não é punida pelo caput + inciso IV (que pune a FALSIFICAÇÃO da cautela); a supressão é punida pelo § 2º, com pena própria (reclusão, de 1 a 4 anos)",
              "d": "Certa — a conduta é típica e punida pelo CP (art. 293, § 2º), pois o bem jurídico (a fé pública) também é atingido pela supressão do carimbo de cancelamento",
              "e": "Errada — não é preciso interpretação extensiva: o § 2º do art. 293 prevê expressamente a supressão do carimbo."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 31,
    "titulo": "Falsa identidade e uso de documento alheio — CP, arts. 307 e 308",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 307 — Falsa identidade",
        "titulo": "",
        "texto": "Art. 307 - Atribuir-se ou atribuir a terceiro falsa identidade para obter vantagem, em proveito próprio ou alheio, ou para causar dano a outrem:\nPena - detenção, de três meses a um ano, ou multa, se o fato não constitui elemento de crime mais grave.",
        "chaves": "falsa identidade: atribuir-se ou atribuir a terceiro falsa identidade {{negrito|para obter vantagem}} (própria ou alheia) {{negrito|ou para causar dano a outrem}}. O crime é comum (qualquer pessoa pode cometê-lo). Cláusula final: \"{{negrito|se o fato não constitui elemento de crime mais grave}}\" — a falsa identidade só é punível como crime autônomo se não for elemento de crime mais grave (subsidiariedade)."
      },
      {
        "lei": "CP",
        "artigo": "art. 308 — Uso de documento falso alheio (uso de documento de identidade alheia)",
        "titulo": "",
        "texto": "Art. 308 - Usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia ou ceder a outrem, para que dele se utilize, documento dessa natureza, próprio ou de terceiro:\nPena - detenção, de quatro meses a dois anos, e multa, se o fato não constitui elemento de crime mais grave.",
        "chaves": "o art. 308 pune duas condutas: {{negrito|usar, como próprio}}, documento de identidade alheia; e {{negrito|ceder a outrem}}, para que dele se utilize, documento dessa natureza, próprio ou de terceiro. Também traz a cláusula \"{{negrito|se o fato não constitui elemento de crime mais grave}}\". O art. 308 é crime contra a {{negrito|fé pública}} (Título X, Capítulo III — Da falsidade documental) — não contra a Administração Pública. Não admite modalidade culposa e não prevê isenção de pena para quem cede o documento."
      },
      {
        "lei": "CP",
        "artigo": "art. 312, caput — Peculato (usado na variante da Q60 e no contraste da Q61)",
        "titulo": "",
        "texto": "Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio:\nPena - reclusão, de dois a doze anos, e multa.",
        "chaves": "o peculato é crime {{negrito|próprio de funcionário público}} (só o funcionário público pode cometê-lo) e é crime contra a {{negrito|Administração Pública}} (Título XI, Capítulo I). O bem pode ser {{negrito|público ou particular}} — o peculato não exige prejuízo à Administração Pública como condição."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Falsa identidade e uso de documento alheio só punem se o fato não for elemento de crime mais grave; usar e ceder são as duas condutas do artigo 308."
      }
    ],
    "insight": "Se cobrou falsa identidade → {{negrito|só é punível se não constitui elemento de crime mais grave}} (Q60, A). Se cobrou uso de documento alheio → {{negrito|apenas Remo e Capitolina cometeram crime}} (Q61, C) — Remo usou, Capitolina cedeu, Rômulo nada sabia. Como descobrir: nos arts. 307 e 308, leia a parte final do tipo — {{negrito|\"se o fato não constitui elemento de crime mais grave\"}} é a cláusula de subsidiariedade dos dois crimes. No minicaso do art. 308, pergunte QUEM FEZ O QUÊ: {{negrito|usar}} (Remo) e {{negrito|ceder}} (Capitolina) são as duas condutas do tipo; quem nada fez (Rômulo) não comete crime. {{negrito|Atenção: o art. 308 é crime contra a fé pública, não contra a Administração Pública}} — a banca troca o bem jurídico na alternativa (A) da Q61. E {{negrito|o art. 308 não admite modalidade culposa nem prevê isenção de pena}} — alternativas (B) e (E) da Q61.",
    "questoes": [
      {
        "id": "Q60",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q18 — Qconcursos Q3768998; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q60",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "O crime de falsa identidade previsto no art. 307 do CP apenas é punível se",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não constitui elemento de crime mais grave.",
                "correta": true,
                "glosa": "art. 307: \"se o fato não constitui elemento de crime mais grave\"."
              },
              {
                "letra": "b",
                "texto": "cometido por funcionário público.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "cometido em conjunto por aquele a que se atribui falsa identidade e pelo terceiro que cede a própria identidade para utilização.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "causa prejuízo a terceiro.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "causa prejuízo à Administração Pública.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a condição de punibilidade do art. 307 — a resposta está na parte final do tipo.",
            "porquePorAlternativa": {
              "a": "Certa — art. 307: \"se o fato não constitui elemento de crime mais grave\" — a falsa identidade só é punível como crime autônomo se não for elemento de crime mais grave (subsidiariedade)",
              "b": "Errada — a falsa identidade é crime comum (qualquer pessoa pode cometê-la); não exige que o agente seja funcionário público",
              "c": "Errada — o art. 307 não exige o cometimento em conjunto; atribuir-se falsa identidade já é típico, e a cessão da identidade por terceiro é outro crime (art. 308)",
              "d": "Errada — o art. 307 exige o FIM de obter vantagem ou de causar dano (\"para obter vantagem... ou para causar dano a outrem\"), não o efetivo prejuízo a terceiro",
              "e": "Errada — o art. 307 não exige prejuízo à Administração Pública; o fim pode ser vantagem própria ou alheia, ou dano a outrem."
            }
          },
          {
            "id": "Q60-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O crime de peculato, previsto no art. 312 do CP, {{negrito|apenas é punível se}} for",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não constitui elemento de crime mais grave.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "cometido por funcionário público.",
                "correta": true,
                "glosa": "peculato é crime próprio de funcionário público (art. 312, caput)."
              },
              {
                "letra": "c",
                "texto": "cometido em conjunto por aquele a que se atribui falsa identidade e pelo terceiro que cede a própria identidade para utilização.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "causa prejuízo a terceiro.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "causa prejuízo à Administração Pública.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pergunta pela condição do {{negrito|peculato}} (art. 312) — a resposta tem de ser a condição do peculato.",
            "porquePorAlternativa": {
              "a": "Errada — o peculato não tem a cláusula \"se o fato não constitui elemento de crime mais grave\" (essa cláusula é dos arts. 307 e 308)",
              "b": "Certa — o peculato é crime próprio de funcionário público: só o funcionário público (art. 312, caput) pode cometê-lo",
              "c": "Errada — o peculato não exige cometimento em conjunto",
              "d": "Errada — o peculato não exige prejuízo a terceiro como condição; o tipo é apropriar-se ou desviar bem de que tem a posse em razão do cargo",
              "e": "Errada — o peculato não exige prejuízo à Administração Pública como condição — e o bem pode ser PARTICULAR (art. 312: \"público ou particular\")."
            }
          }
        ]
      },
      {
        "id": "Q61",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, 14/12/2024, Versão 1, Q29 — Qconcursos Q3253557; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q61",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "É crime \"usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia\". Imagine que Remo utilizou ilicitamente o documento de seu irmão, Rômulo. E que esse documento tenha sido prévia e conscientemente cedido pela mãe de ambos, Capitolina, sem ciência de Rômulo.\nDiante desse cenário, nos termos do artigo 308 do CP, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Remo e Capitolina cometeram crime contra a Administração Pública.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Capitolina, Remo e Rômulo cometeram crime, mas Rômulo na modalidade culposa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "apenas Remo e Capitolina cometeram crime.",
                "correta": true,
                "glosa": "Remo usou documento alheio como próprio; Capitolina cedeu documento de terceiro; Rômulo nada fez."
              },
              {
                "letra": "d",
                "texto": "apenas Remo cometeu crime.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "apenas Remo e Capitolina cometeram crime, mas Capitolina é isenta de pena por expressa disposição legal.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede quem cometeu crime no minicaso — pergunte QUEM FEZ O QUÊ.",
            "porquePorAlternativa": {
              "a": "Errada — o art. 308 é crime contra a FÉ PÚBLICA (Título X, Capítulo III — Da falsidade documental), não contra a Administração Pública",
              "b": "Errada — Rômulo não cometeu crime: nada sabia e nada fez; e o art. 308 não admite modalidade culposa",
              "c": "Certa — Remo usou documento alheio como próprio e Capitolina cedeu documento de terceiro para que dele se utilizasse — as duas condutas do art. 308; Rômulo nada fez",
              "d": "Errada — Capitolina também cometeu crime: ceder a outrem, para que dele se utilize, documento dessa natureza, próprio ou de terceiro, é típico (art. 308)",
              "e": "Errada — não há, no art. 308, disposição legal que isente de pena quem cede o documento; Capitolina responde pelo crime."
            }
          },
          {
            "id": "Q61-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "É crime \"usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheia\". Imagine que Remo utilizou ilicitamente o documento de seu irmão, Rômulo, {{negrito|tomando-o sem o conhecimento de sua mãe, Capitolina, e sem ciência de Rômulo}}.\nDiante desse cenário, nos termos do artigo 308 do CP, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Remo e Capitolina cometeram crime contra a Administração Pública.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Capitolina, Remo e Rômulo cometeram crime, mas Rômulo na modalidade culposa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "apenas Remo e Capitolina cometeram crime.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "apenas Remo cometeu crime.",
                "correta": true,
                "glosa": "só Remo agiu: usou documento alheio como próprio; Capitolina nada cedeu e Rômulo nada sabia."
              },
              {
                "letra": "e",
                "texto": "apenas Remo e Capitolina cometeram crime, mas Capitolina é isenta de pena por expressa disposição legal.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante muda UM elemento do minicaso — Capitolina NÃO cedeu o documento.",
            "porquePorAlternativa": {
              "a": "Errada — o art. 308 é crime contra a fé pública, não contra a Administração Pública",
              "b": "Errada — Capitolina e Rômulo não cometeram crime (nada fizeram); e o art. 308 não admite modalidade culposa",
              "c": "Errada — Capitolina não cometeu crime, pois não cedeu o documento",
              "d": "Certa — apenas Remo cometeu crime (usou, como próprio, documento de identidade alheia — art. 308)",
              "e": "Errada — Capitolina não cometeu crime (não cedeu o documento), então não há o que isentar — e o art. 308 não prevê isenção de pena."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 32,
    "titulo": "Impedimento e suspeição — CPP, arts. 252 a 258",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 252 — Impedimento do juiz",
        "titulo": "",
        "texto": "Art. 252. O juiz não poderá exercer jurisdição no processo em que: I - tiver funcionado seu cônjuge ou parente, consanguíneo ou afim, em linha reta ou colateral até o terceiro grau, inclusive, como defensor ou advogado, órgão do Ministério Público, autoridade policial, auxiliar da justiça ou perito; II - ele próprio houver desempenhado qualquer dessas funções ou servido como testemunha; III - tiver funcionado como juiz de outra instância, pronunciando-se, de fato ou de direito, sobre a questão; IV - ele próprio ou seu cônjuge ou parente, consanguíneo ou afim em linha reta ou colateral até o terceiro grau, inclusive, for parte ou diretamente interessado no feito.",
        "chaves": "impedimento é o juiz NÃO PODER exercer jurisdição. O impedimento ALCANÇA o cônjuge ou parente, consanguíneo ou afim, até o 3º grau, que atuou como defensor, advogado, órgão do MP, autoridade policial, auxiliar da justiça ou perito (inciso I). E alcança o próprio juiz que serviu como testemunha (inciso II), que funcionou como juiz de outra instância (inciso III), e o cônjuge ou parente até o 3º grau que é parte ou diretamente interessado (inciso IV)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 253 — Juízos coletivos",
        "titulo": "",
        "texto": "Art. 253. Nos juízos coletivos, não poderão servir no mesmo processo os juízes que forem entre si parentes, consanguíneos ou afins, em linha reta ou colateral até o terceiro grau, inclusive."
      },
      {
        "lei": "CPP",
        "artigo": "art. 254 — Suspeição do juiz",
        "titulo": "",
        "texto": "Art. 254. O juiz dar-se-á por suspeito, e, se não o fizer, poderá ser recusado por qualquer das partes: I - se for amigo íntimo ou inimigo capital de qualquer deles; II - se ele, seu cônjuge, ascendente ou descendente, estiver respondendo a processo por fato análogo, sobre cujo caráter criminoso haja controvérsia; III - se ele, seu cônjuge, ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive, sustentar demanda ou responder a processo que tenha de ser julgado por qualquer das partes; IV - se tiver aconselhado qualquer das partes; V - se for credor ou devedor, tutor ou curador, de qualquer das partes; VI - se for sócio, acionista ou administrador de sociedade interessada no processo.",
        "chaves": "suspeição é o juiz DAR-SE POR SUSPEITO (ou ser recusado). O inciso II é restrito: só ele, o cônjuge, o ASCENDENTE ou o DESCENDENTE respondendo a processo por fato análogo — não qualquer parente. Aconselhar qualquer das partes (IV), ser credor ou devedor, tutor ou curador (V) são SUSPEIÇÃO — não impedimento. O inciso III (parente até o 3º grau sustenta demanda ou responde a processo a ser julgado por qualquer das partes) também é suspeição."
      },
      {
        "lei": "CPP",
        "artigo": "art. 255 — Fim da afinidade",
        "titulo": "",
        "texto": "Art. 255. O impedimento ou suspeição decorrente de parentesco por afinidade cessará pela dissolução do casamento que lhe tiver dado causa, salvo sobrevindo descendentes; mas, ainda que dissolvido o casamento sem descendentes, não funcionará como juiz o sogro, o padrasto, o cunhado, o genro ou enteado de quem for parte no processo.",
        "chaves": "a afinidade cessa com a dissolução do casamento, SALVO sobrevindo descendentes — sem limite de idade (filhos menores ou adultos, a afinidade permanece se houver descendentes)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 256 — Suspeição provocada",
        "titulo": "",
        "texto": "Art. 256. A suspeição não poderá ser declarada nem reconhecida, quando a parte injuriar o juiz ou de propósito der motivo para criá-la."
      },
      {
        "lei": "CPP",
        "artigo": "art. 258 — Ministério Público",
        "titulo": "",
        "texto": "Art. 258. O órgão do Ministério Público não funcionará no processo em que o juiz ou qualquer das partes for seu cônjuge, ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive, e a ele se estendem, no que couber, as prescrições relativas à suspeição e aos impedimentos dos juízes.",
        "chaves": "ao promotor de justiça estendem-se as prescrições de suspeição e de impedimento dos juízes — o promotor que serviu como TESTEMUNHA também não pode atuar (art. 252, II)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Impedimento é não poder exercer jurisdição e suspeição é dar-se por suspeito, com parente até o terceiro grau e primo fora."
      }
    ],
    "insight": "Se cobrou impedimento e suspeição → {{negrito|a troca é entre \"impedido\" e \"suspeito\"}} (Q63, A). Como descobrir: impedimento é o art. 252 (o juiz NÃO PODE exercer jurisdição: cônjuge/parente até 3º grau atuou como advogado/MP/policial/perito; ele próprio foi advogado/testemunha; foi juiz de outra instância; ele ou cônjuge/parente até 3º grau é parte ou diretamente interessado) e o art. 253 (juízos coletivos — Q11, E); suspeição é o art. 254 (amigo íntimo/inimigo capital; ele, cônjuge, ascendente ou descendente responde a processo análogo; parente até 3º grau sustenta demanda; {{negrito|ACONSELHOU qualquer das partes}} — Q12, A; credor/devedor, tutor/curador; sócio/acionista/administrador). {{negrito|Atenção: a banca troca o grau de parentesco}} — primo é 4º grau, fora do \"até o terceiro grau\" (alternativa (D) da Q63) — {{negrito|e troca quem responde ao processo análogo}} — só ele, cônjuge, ascendente ou descendente, não qualquer parente (alternativa (B) da Q62). E {{negrito|o original grafa \"suspensão\" onde o correto é \"suspeição\"}} (enunciado e alternativa (D) da Q62).",
    "questoes": [
      {
        "id": "Q62",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2023, TJ-SP, Escrevente Técnico Judiciário, 28/05/2023, Versão 3, Q31; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q62",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Tendo em conta as regras de impedimento e suspensão, previstas nos artigos 252 a 258, do Código de Processo Penal, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O promotor de justiça não poderá atuar em processos em que tenha figurado como advogado de qualquer das partes, podendo, no entanto, atuar naqueles em que figurou como testemunha ou informante.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O juiz dar-se-á por suspeito e, se não o fizer, poderá ser recusado por qualquer das partes, se parente seu, consanguíneo ou afim, em linha reta ou colateral, estiver respondendo a processo análogo.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O juiz não poderá atuar em processo em que ele próprio tenha figurado como advogado de qualquer das partes, não se aplicando o impedimento, no entanto, se a atuação como advogado é de parentes seus, por afinidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "As causas de impedimento e suspensão decorrentes do parentesco por afinidade não cessarão com a dissolução do casamento, se houver filhos menores, cessando, no entanto, se inexistir filhos ou, se existir, já tenham atingido a idade adulta.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não poderão figurar no mesmo processo, em juízos coletivos, juízes que sejam parentes entre si, ainda que afins, em linha reta ou colateral, inclusive até o terceiro grau.",
                "correta": true,
                "glosa": "art. 253."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa correta sobre impedimento e suspeição (arts. 252 a 258) — e o original grafa \"suspensão\" onde o correto é \"suspeição\".",
            "porquePorAlternativa": {
              "a": "Errada — art. 258: estendem-se ao Ministério Público as prescrições relativas à suspeição e aos impedimentos dos juízes; o art. 252, II impede o juiz que serviu como TESTEMUNHA — o promotor que serviu como testemunha também não pode atuar",
              "b": "Errada — art. 254, II: o juiz é suspeito se ELE, seu cônjuge, ASCENDENTE ou DESCENDENTE estiver respondendo a processo por fato análogo — não qualquer parente",
              "c": "Errada — art. 252, I: o impedimento ALCANÇA o caso em que o cônjuge ou parente, consanguíneo ou afim, até o 3º grau, atuou como defensor ou advogado",
              "d": "Errada — art. 255: a afinidade cessa com a dissolução do casamento, SALVO sobrevindo descendentes — sem limite de idade (filhos menores ou adultos, a afinidade permanece se houver descendentes)",
              "e": "Certa — art. 253: nos juízos coletivos, não poderão servir no mesmo processo os juízes que forem entre si parentes, consanguíneos ou afins, em linha reta ou colateral até o terceiro grau, inclusive."
            }
          },
          {
            "id": "Q62-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Tendo em conta as regras de {{negrito|suspeição}}, previstas no artigo 254, do Código de Processo Penal, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O promotor de justiça não poderá atuar em processos em que tenha figurado como advogado de qualquer das partes, podendo, no entanto, atuar naqueles em que figurou como testemunha ou informante.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O juiz dar-se-á por suspeito e, se não o fizer, poderá ser recusado por qualquer das partes, se seu filho estiver respondendo a processo por fato análogo, sobre cujo caráter criminoso haja controvérsia.",
                "correta": true,
                "glosa": "art. 254, II: descendente respondendo a processo por fato análogo."
              },
              {
                "letra": "c",
                "texto": "O juiz não poderá atuar em processo em que ele próprio tenha figurado como advogado de qualquer das partes, não se aplicando o impedimento, no entanto, se a atuação como advogado é de parentes seus, por afinidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "As causas de impedimento e suspeição decorrentes do parentesco por afinidade não cessarão com a dissolução do casamento, se houver filhos menores, cessando, no entanto, se inexistir filhos ou, se existir, já tenham atingido a idade adulta.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não poderão figurar no mesmo processo, em juízos coletivos, juízes que sejam parentes entre si, ainda que afins, em linha reta ou colateral, inclusive até o terceiro grau.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pergunta APENAS sobre a suspeição do art. 254 — e troca UM elemento da alternativa (B): o \"parente\" genérico vira o FILHO (descendente) do juiz, e o processo é por fato ANÁLOGO, sobre cujo caráter criminoso há controvérsia.",
            "porquePorAlternativa": {
              "a": "Errada — art. 258 + art. 252, II: o promotor que serviu como testemunha também não pode atuar",
              "b": "Certa — art. 254, II: o juiz dar-se-á por suspeito, e, se não o fizer, poderá ser recusado por qualquer das partes, se ele, seu cônjuge, ascendente ou DESCENDENTE, estiver respondendo a processo por fato análogo, sobre cujo caráter criminoso haja controvérsia",
              "c": "Errada — art. 252, I: o impedimento alcança o parente por afinidade que atuou como advogado",
              "d": "Errada — art. 255: a afinidade cessa com a dissolução, salvo sobrevindo descendentes, sem limite de idade",
              "e": "Errada — a alternativa (E) é verdadeira sobre os juízos coletivos (art. 253), mas o art. 253 está FORA do comando desta variante, que pergunta só sobre a suspeição do art. 254."
            }
          }
        ]
      },
      {
        "id": "Q63",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q21; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q63",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "De acordo com o Código de Processo Penal, é correto afirmar que o juiz será considerado",
            "alternativas": [
              {
                "letra": "a",
                "texto": "suspeito se tiver aconselhado qualquer das partes.",
                "correta": true,
                "glosa": "art. 254, IV."
              },
              {
                "letra": "b",
                "texto": "impedido se for credor ou devedor, tutor ou curador, de qualquer das partes.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "suspeito se tiver funcionado como juiz de outra instância, pronunciando-se, de fato ou de direito, sobre a questão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "impedido se um parente seu (no caso, seu primo) responde a processo que tenha de ser julgado por qualquer das partes.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "suspeito se o seu cônjuge for diretamente interessado no feito.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a distinção entre impedimento e suspeição — impedimento: arts. 252 e 253; suspeição: art. 254.",
            "porquePorAlternativa": {
              "a": "Certa — art. 254, IV: o juiz dar-se-á por suspeito se tiver aconselhado qualquer das partes",
              "b": "Errada — ser credor ou devedor, tutor ou curador é SUSPEIÇÃO (art. 254, V), não impedimento",
              "c": "Errada — funcionar como juiz de outra instância, pronunciando-se sobre a questão, é IMPEDIMENTO (art. 252, III), não suspeição",
              "d": "Errada — primo é parente de 4º grau (fora do \"até o terceiro grau\") e a hipótese é de SUSPEIÇÃO (art. 254, III), não impedimento",
              "e": "Errada — o cônjuge diretamente interessado no feito é IMPEDIMENTO (art. 252, IV), não suspeição."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 33,
    "titulo": "Juizado Especial Criminal — Lei 9.099/1995",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 60 — Competência do JECrim",
        "titulo": "",
        "texto": "Art. 60. O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a conciliação, o julgamento e a execução das infrações penais de menor potencial ofensivo, respeitadas as regras de conexão e continência."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 61 — Menor potencial ofensivo",
        "titulo": "",
        "texto": "Art. 61. Consideram-se infrações penais de menor potencial ofensivo, para os efeitos desta Lei, as contravenções penais e os crimes a que a lei comine pena máxima não superior a 2 (dois) anos, cumulada ou não com multa.",
        "chaves": "menor potencial ofensivo = contravenções + crimes com pena máxima {{negrito|não superior a 2 anos}} (cumulada ou não com multa)."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 66, parágrafo único — Acusado não encontrado",
        "titulo": "",
        "texto": "Art. 66. A citação será pessoal e far-se-á no próprio Juizado, sempre que possível, ou por mandado.\nParágrafo único. Não encontrado o acusado para ser citado, o juiz encaminhará as peças existentes ao Juízo comum para adoção do procedimento previsto em lei."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 82 — Apelação no JECrim",
        "titulo": "",
        "texto": "Art. 82. Da decisão de rejeição da denúncia ou queixa e da sentença caberá apelação, que poderá ser julgada por turma composta de três Juízes em exercício no primeiro grau de jurisdição, reunidos na sede do Juizado.\n§ 1º A apelação será interposta no prazo de dez dias, contados da ciência da sentença pelo Ministério Público, pelo réu e seu defensor, por petição escrita, da qual constarão as razões e o pedido do recorrente.\n§ 2º O recorrido será intimado para oferecer resposta escrita no prazo de dez dias.",
        "chaves": "da REJEIÇÃO da denúncia ou queixa e da SENTENÇA cabe {{negrito|APELAÇÃO}} (não recurso em sentido estrito), julgada por turma de 3 juízes. Apelação em {{negrito|10 dias}} (§ 1º); resposta do recorrido em {{negrito|10 dias}} (§ 2º)."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 83 — Embargos de declaração no JECrim",
        "titulo": "",
        "texto": "Art. 83. Caberão embargos de declaração quando, em sentença ou acórdão, houver obscuridade, contradição, omissão ou dúvida.\n§ 1º Os embargos de declaração serão opostos por escrito ou oralmente, no prazo de cinco dias, contados da ciência da decisão.\n§ 2º Os embargos de declaração interrompem o prazo para a interposição de recurso.\n§ 3º Os erros materiais podem ser corrigidos de ofício.",
        "chaves": "embargos de declaração em {{negrito|5 dias}} (§ 1º); {{negrito|INTERROMPEM}} o prazo para a interposição de recurso (§ 2º); os erros materiais PODEM ser corrigidos de ofício (§ 3º)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 394, § 1º — Procedimento comum",
        "titulo": "",
        "texto": "Art. 394. O procedimento será comum ou especial.\n§ 1º O procedimento comum será ordinário, sumário ou sumaríssimo: I - ordinário, quando tiver por objeto crime cuja sanção máxima cominada for igual ou superior a 4 (quatro) anos de pena privativa de liberdade; II - sumário, quando tiver por objeto crime cuja sanção máxima cominada seja inferior a 4 (quatro) anos de pena privativa de liberdade; III - sumaríssimo, para as infrações penais de menor potencial ofensivo, na forma da lei.\n§ 5º Aplicam-se subsidiariamente aos procedimentos especial, sumário e sumaríssimo as disposições do procedimento ordinário.",
        "chaves": "ordinário = sanção máxima {{negrito|igual ou superior a 4 anos}}; sumário = sanção máxima {{negrito|inferior a 4 anos}}; sumaríssimo = menor potencial ofensivo (Lei 9.099)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 396 — Resposta à acusação",
        "titulo": "",
        "texto": "Art. 396. Nos procedimentos ordinário e sumário, oferecida a denúncia ou queixa, o juiz, se não a rejeitar liminarmente, recebê-la-á e ordenará a citação do acusado para responder à acusação, por escrito, no prazo de 10 (dez) dias."
      },
      {
        "lei": "CPP",
        "artigo": "art. 397 — Absolvição sumária",
        "titulo": "",
        "texto": "Art. 397. Após o cumprimento do disposto no art. 396-A, e ouvidas as partes, o juiz, nos procedimentos ordinário e sumário, poderá absolver sumariamente o acusado quando verificar: I - a existência manifesta de causa excludente da ilicitude do fato; II - a existência manifesta de causa excludente da culpabilidade do agente, salvo inimputabilidade; III - que o fato narrado evidentemente não constitui crime; ou IV - extinta a punibilidade do agente.",
        "chaves": "o estado de necessidade é causa excludente da ilicitude (inciso I) — a absolvição sumária cabe também no rito sumário (por força do art. 394, § 5º, as disposições do ordinário aplicam-se subsidiariamente ao sumário)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 532 — Testemunhas no sumário",
        "titulo": "",
        "texto": "Art. 532. Na instrução, poderão ser inquiridas até 5 (cinco) testemunhas arroladas pela acusação e 5 (cinco) pela defesa."
      },
      {
        "lei": "CPP",
        "artigo": "art. 538 — Encaminhamento ao juízo comum",
        "titulo": "",
        "texto": "Art. 538. Nas infrações penais de menor potencial ofensivo, quando o juizado especial criminal encaminhar ao juízo comum as peças existentes para a adoção de outro procedimento, observar-se-á o procedimento sumário previsto neste Capítulo."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Pena máxima até dois anos é Juizado Especial Criminal, três anos é sumário e quatro anos ou mais é ordinário; se o acusado não é encontrado, as peças vão ao juízo comum."
      }
    ],
    "insight": "Se cobrou Juizado Especial Criminal → {{negrito|pena máxima não superior a 2 anos = menor potencial ofensivo = JECrim}} (Q64, B). Como descobrir: o número é {{negrito|2 anos}} (Lei 9.099, art. 61); se a pena máxima é de {{negrito|3 anos}}, o rito é o SUMÁRIO (CPP, art. 394, § 1º, II); se é igual ou superior a {{negrito|4 anos}}, ORDINÁRIO. {{negrito|Atenção: no JECrim, se o acusado não é encontrado para ser citado, as peças vão ao Juízo Comum e o rito passa a ser o sumário}} (Lei 9.099, art. 66, parágrafo único + CPP, art. 538). Nos recursos do JECrim, a banca troca o PRAZO e o RECURSO: {{negrito|da rejeição da denúncia e da sentença cabe APELAÇÃO}} (art. 82), {{negrito|em 10 dias}} (§ 1º), com resposta do recorrido em {{negrito|10 dias}} (§ 2º); {{negrito|os embargos de declaração INTERROMPEM o prazo}} (art. 83, § 2º), são opostos em {{negrito|5 dias}} (§ 1º) e {{negrito|os erros materiais PODEM ser corrigidos de ofício}} (§ 3º) (Q65, D).",
    "questoes": [
      {
        "id": "Q64",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2023, TJ-SP, Escrevente Técnico Judiciário, 28/05/2023, Versão 3, Q34; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q64",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Tício foi denunciado por crime cuja pena máxima não ultrapassa dois anos de reclusão. Diante dessa situação hipotética, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O processo seguirá pelo rito sumário, com a resposta à acusação apresentada em audiência, oralmente, ocasião em que se inquirirão as testemunhas de defesa, no máximo 03 (três), apresentadas no dia e independente de intimação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O processo seguirá pelo rito do juizado especial criminal e, não sendo Tício localizado, para ser pessoalmente citado, haverá remessa ao Juízo Comum, para prosseguir sob o rito sumário.",
                "correta": true,
                "glosa": "Lei 9.099, arts. 60 e 61 + art. 66, parágrafo único + CPP, art. 538."
              },
              {
                "letra": "c",
                "texto": "O processo seguirá pelo rito sumário e, após a resposta à acusação, apresentada por escrito, no prazo de 10 (dez) dias, Tício será sumariamente absolvido se comprovar ter praticado o fato em estado de necessidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O processo seguirá pelo rito ordinário e, uma vez citado, deverá apresentar resposta à acusação no prazo de 10 (dez) dias, podendo arrolar até 08 (oito) testemunhas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O processo seguirá pelo rito sumário e, uma vez citado, deverá apresentar resposta à acusação no prazo de 10 (dez) dias, podendo arrolar até 05 (cinco) testemunhas.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o rito de um crime com pena máxima não superior a 2 anos — menor potencial ofensivo (Lei 9.099, art. 61).",
            "porquePorAlternativa": {
              "a": "Errada — pena máxima ≤ 2 anos → JECrim (rito sumaríssimo), não sumário; a resposta oral em audiência com 3 testemunhas de defesa não é o rito sumário",
              "b": "Certa — Lei 9.099, arts. 60 e 61 (menor potencial ofensivo: pena máxima não superior a 2 anos) + art. 66, parágrafo único (não encontrado o acusado para ser citado, remessa ao Juízo Comum) + CPP, art. 538 (o juízo comum observa o procedimento sumário)",
              "c": "Errada — o rito é o do JECrim, não o sumário (embora a absolvição sumária por estado de necessidade, art. 397, I, seja correta em si)",
              "d": "Errada — o rito é o do JECrim, não o ordinário (a resposta em 10 dias e as 8 testemunhas são do ordinário)",
              "e": "Errada — o rito é o do JECrim, não o sumário (a resposta em 10 dias e as 5 testemunhas são do sumário)."
            }
          },
          {
            "id": "Q64-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Tício foi denunciado por crime cuja {{negrito|pena máxima é de 3 (três) anos de reclusão}}. Após apresentar a resposta à acusação, Tício {{negrito|comprova ter praticado o fato em estado de necessidade}}. Diante dessa situação hipotética, assinale a alternativa correta sobre a absolvição sumária.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O processo seguirá pelo rito sumário, com a resposta à acusação apresentada em audiência, oralmente, ocasião em que se inquirirão as testemunhas de defesa, no máximo 03 (três), apresentadas no dia e independente de intimação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O processo seguirá pelo rito do juizado especial criminal e, não sendo Tício localizado, para ser pessoalmente citado, haverá remessa ao Juízo Comum, para prosseguir sob o rito sumário.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O processo seguirá pelo rito sumário e, após a resposta à acusação, apresentada por escrito, no prazo de 10 (dez) dias, Tício será sumariamente absolvido se comprovar ter praticado o fato em estado de necessidade.",
                "correta": true,
                "glosa": "pena máxima de 3 anos → sumário; estado de necessidade é causa excludente da ilicitude (art. 397, I)."
              },
              {
                "letra": "d",
                "texto": "O processo seguirá pelo rito ordinário e, uma vez citado, deverá apresentar resposta à acusação no prazo de 10 (dez) dias, podendo arrolar até 08 (oito) testemunhas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O processo seguirá pelo rito sumário e, uma vez citado, deverá apresentar resposta à acusação no prazo de 10 (dez) dias, podendo arrolar até 05 (cinco) testemunhas.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante muda UM elemento — a pena máxima passa de 2 anos para {{negrito|3 anos}} (superior a 2 anos, inferior a 4 anos) — e pergunta sobre a ABSOLVIÇÃO SUMÁRIA após a comprovação do estado de necessidade.",
            "porquePorAlternativa": {
              "a": "Errada — a resposta à acusação é por ESCRITO, no prazo de 10 dias (art. 396); a resposta oral em audiência com 3 testemunhas não é o rito sumário",
              "b": "Errada — pena máxima de 3 anos não é menor potencial ofensivo (Lei 9.099, art. 61: até 2 anos); não há JECrim nem remessa ao Juízo Comum",
              "c": "Certa — pena máxima de 3 anos → rito SUMÁRIO (art. 394, § 1º, II); resposta à acusação por escrito, em 10 dias (art. 396); e o estado de necessidade é causa excludente da ilicitude manifesta, que autoriza a absolvição sumária (art. 397, I)",
              "d": "Errada — o rito é o sumário, não o ordinário (o ordinário é para pena máxima igual ou superior a 4 anos — art. 394, § 1º, I)",
              "e": "Errada — a alternativa (E) é verdadeira sobre o rito sumário (resposta em 10 dias, 5 testemunhas — arts. 396 e 532), mas o comando desta variante pergunta sobre a ABSOLVIÇÃO SUMÁRIA após a comprovação do estado de necessidade — a (E) não trata da absolvição."
            }
          },
          {
            "id": "Q64-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Tício foi denunciado por crime cuja {{negrito|pena máxima é de 3 (três) anos de reclusão}}. Uma vez citado, Tício deverá apresentar resposta à acusação. Diante dessa situação hipotética, assinale a alternativa correta sobre o rito e a resposta à acusação.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O processo seguirá pelo rito sumário, com a resposta à acusação apresentada em audiência, oralmente, ocasião em que se inquirirão as testemunhas de defesa, no máximo 03 (três), apresentadas no dia e independente de intimação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O processo seguirá pelo rito do juizado especial criminal e, não sendo Tício localizado, para ser pessoalmente citado, haverá remessa ao Juízo Comum, para prosseguir sob o rito sumário.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O processo seguirá pelo rito sumário e, após a resposta à acusação, apresentada por escrito, no prazo de 10 (dez) dias, Tício será sumariamente absolvido se comprovar ter praticado o fato em estado de necessidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O processo seguirá pelo rito ordinário e, uma vez citado, deverá apresentar resposta à acusação no prazo de 10 (dez) dias, podendo arrolar até 08 (oito) testemunhas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O processo seguirá pelo rito sumário e, uma vez citado, deverá apresentar resposta à acusação no prazo de 10 (dez) dias, podendo arrolar até 05 (cinco) testemunhas.",
                "correta": true,
                "glosa": "pena máxima de 3 anos → sumário; resposta em 10 dias (art. 396); 5 testemunhas por parte (art. 532)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante muda UM elemento — a pena máxima passa de 2 anos para {{negrito|3 anos}} — e pergunta sobre o RITO e a RESPOSTA À ACUSAÇÃO.",
            "porquePorAlternativa": {
              "a": "Errada — a resposta à acusação é por ESCRITO, no prazo de 10 dias (art. 396); a resposta oral em audiência com 3 testemunhas não é o rito sumário",
              "b": "Errada — pena máxima de 3 anos não é menor potencial ofensivo (Lei 9.099, art. 61: até 2 anos); não há JECrim nem remessa ao Juízo Comum",
              "c": "Errada — a alternativa (C) é verdadeira em si (no rito sumário, a absolvição sumária por estado de necessidade cabe — art. 397, I), mas o comando desta variante pergunta sobre o rito e a RESPOSTA À ACUSAÇÃO — e a absolvição sumária depende de um fato (o estado de necessidade) que não foi alegado aqui",
              "d": "Errada — o rito é o sumário, não o ordinário (o ordinário é para pena máxima igual ou superior a 4 anos — art. 394, § 1º, I)",
              "e": "Certa — pena máxima de 3 anos → rito SUMÁRIO (art. 394, § 1º, II); resposta à acusação por escrito, no prazo de 10 dias (art. 396); até 5 testemunhas por parte (art. 532)."
            }
          }
        ]
      },
      {
        "id": "Q65",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q25; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q65",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Sobre os Juizados Especiais Criminais, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os embargos de declaração não interrompem o prazo para a interposição de recurso.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Da decisão de rejeição da denúncia ou queixa caberá recurso em sentido estrito, que poderá ser julgado por turma composta de três juízes em exercício no primeiro grau de jurisdição, reunidos na sede do juizado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Da sentença caberá apelação, a qual será interposta no prazo de 15 (quinze) dias, contados da ciência da decisão pelo Ministério Público, pelo réu e seu defensor, por petição escrita, da qual constarão as razões e o pedido do recorrente.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No recurso de apelação, a parte recorrida terá o prazo de 10 (dez) dias para oferecer sua resposta escrita.",
                "correta": true,
                "glosa": "Lei 9.099, art. 82, § 2º."
              },
              {
                "letra": "e",
                "texto": "Os erros materiais não poderão ser corrigidos de ofício pelo juiz, motivo pelo qual a parte interessada deverá opor embargos de declaração no prazo de 3 (três) dias, contados da ciência da decisão.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa correta sobre os Juizados Especiais Criminais — a resposta está nos arts. 82 e 83 da Lei 9.099/1995.",
            "porquePorAlternativa": {
              "a": "Errada — art. 83, § 2º: os embargos de declaração INTERROMPEM o prazo para a interposição de recurso",
              "b": "Errada — art. 82: da rejeição da denúncia ou queixa cabe APELAÇÃO (não recurso em sentido estrito), julgada por turma de três juízes",
              "c": "Errada — art. 82, § 1º: a apelação é interposta no prazo de 10 dias, não 15",
              "d": "Certa — art. 82, § 2º: o recorrido será intimado para oferecer resposta escrita no prazo de 10 dias",
              "e": "Errada — art. 83, § 3º: os erros materiais PODEM ser corrigidos de ofício; e os embargos de declaração são opostos no prazo de 5 dias (§ 1º), não 3."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 34,
    "titulo": "Citação e intimação — CPP, arts. 351 a 372",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 358 — Citação do militar",
        "titulo": "",
        "texto": "Art. 358. O militar será requisitado à autoridade superior.",
        "chaves": "o militar é citado por intermédio do chefe do respectivo serviço."
      },
      {
        "lei": "CPP",
        "artigo": "art. 359 — Notificação do funcionário público",
        "titulo": "",
        "texto": "Art. 359. O dia designado para o funcionário público ser ouvido será notificado a ele e ao chefe da repartição em que servir.",
        "chaves": "o funcionário público acusado é notificado ELE E o chefe da repartição — não só o chefe."
      },
      {
        "lei": "CPP",
        "artigo": "art. 360 — Réu preso",
        "titulo": "",
        "texto": "Art. 360. Se o réu estiver preso, será pessoalmente citado.",
        "chaves": "o réu preso é citado PESSOALMENTE (a requisição para a apresentação em juízo não dispensa a citação pessoal)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 361 — Citação por edital",
        "titulo": "",
        "texto": "Art. 361. Se o réu não for encontrado, será citado por edital, com o prazo de 15 (quinze) dias.",
        "chaves": "o edital é para o réu NÃO ENCONTRADO — prazo de {{negrito|15 dias}} (não 120)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 362 — Citação com hora certa",
        "titulo": "",
        "texto": "Art. 362. Verificando que o réu se oculta para não ser citado, o oficial de justiça certificará a ocorrência e procederá à citação com hora certa, na forma estabelecida nos arts. 227 a 229 da Lei nº 5.869, de 11 de janeiro de 1973 - Código de Processo Civil.\nParágrafo único. Completada a citação com hora certa, se o acusado não comparecer, ser-lhe-á nomeado defensor dativo.",
        "chaves": "a hora certa é para o réu que SE OCULTA para não ser citado. Completada a citação com hora certa, se o acusado não comparecer, {{negrito|nomeia-se defensor dativo}} (parágrafo único) e o processo prossegue — a hora certa NÃO suspende o processo nem a prescrição."
      },
      {
        "lei": "CPP",
        "artigo": "art. 363 — Formação do processo",
        "titulo": "",
        "texto": "Art. 363. O processo terá completada a sua formação quando realizada a citação do acusado.\n§ 1º Não sendo encontrado o acusado, será procedida a citação por edital.",
        "chaves": "o processo completa a sua formação com a citação do acusado."
      },
      {
        "lei": "CPP",
        "artigo": "art. 366 — Acusado citado por edital que não comparece (contraste da Q66)",
        "titulo": "",
        "texto": "Art. 366. Se o acusado, citado por edital, não comparecer, nem constituir advogado, ficarão suspensos o processo e o curso do prazo prescricional, podendo o juiz determinar a produção antecipada das provas consideradas urgentes e, se for o caso, decretar prisão preventiva, nos termos do disposto no art. 312.",
        "chaves": "a suspensão do processo E do prazo prescricional é do EDITAL (art. 366) — não da hora certa. O art. 366 está no programa do Escrevente (CPP, arts. 351 a 372) e fora do recorte do Oficial (arts. 351 a 363 e 370 a 372); aparece aqui só como contraste com a hora certa."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Hora certa não suspende nada e edital suspende tudo: oculta-se, defensor dativo; não encontrado, edital de quinze dias e suspensão do processo e da prescrição."
      }
    ],
    "insight": "Se cobrou citação → {{negrito|hora certa não suspende nada; edital suspende tudo}} (Q66, D). Como descobrir: a hora certa é para o réu que SE OCULTA (art. 362) — se ele não comparece, {{negrito|nomeia-se defensor dativo}} (parágrafo único) e o processo prossegue; o edital é para o réu que NÃO É ENCONTRADO (art. 361, prazo de {{negrito|15 dias}}) — se ele não comparece nem constitui advogado, {{negrito|suspendem-se o processo E o prazo prescricional}} (art. 366). {{negrito|Atenção: a banca troca o prazo do edital}} — 15 dias, não 120 (alternativa (D) da Q67) — {{negrito|e troca o destinatário da notificação}} — o funcionário público é notificado ELE E o chefe (art. 359), e o militar é citado por intermédio do chefe do serviço (art. 358) (Q67, B); {{negrito|o réu preso é citado PESSOALMENTE}} (art. 360).",
    "questoes": [
      {
        "id": "Q66",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, reaplicação 24/11/2024, Versão 3, Q34 — Qconcursos Q3252502; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q66",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Caio teve recebida, pelo juiz, a denúncia ofertada pelo Ministério Público. Determinada sua citação pessoal, o oficial de justiça esteve, por diversas vezes, no endereço constante dos autos e, desconfiando de que Caio estava se ocultando para não receber a citação, citou-o por hora certa. Como Caio não constituiu defensor nem compareceu ao feito, o juiz suspendeu o processo e o prazo prescricional. Com base na situação hipotética, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A citação por hora certa, embora sem previsão expressa no Código de Processo Penal, é admitida como forma de cientificar o réu da acusação e tem como consequência a suspensão do processo e da prescrição.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "É correta a suspensão do processo e do prazo prescricional, visto que a citação por hora certa é ficta e não comporta a nomeação de defensor dativo ou público, em caso de não comparecimento do acusado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A citação por hora certa não tem previsão no processo penal e, não sendo localizado o acusado no endereço constante dos autos e inexistindo informação a respeito de outro, a citação deveria ter se dado por edital.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A citação por hora certa, embora ficta, não autoriza a suspensão do processo, devendo o juiz, na hipótese de não comparecimento do acusado, nomear defensor dativo, prosseguindo-se o processo.",
                "correta": true,
                "glosa": "art. 362, parágrafo único."
              },
              {
                "letra": "e",
                "texto": "É correta a suspensão do processo, mas não a suspensão do prazo prescricional, que se aplica apenas à situação de citação por edital.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa correta sobre a citação por hora certa — a resposta está no art. 362, parágrafo único.",
            "porquePorAlternativa": {
              "a": "Errada — a hora certa TEM previsão expressa (art. 362) e NÃO suspende o processo e a prescrição",
              "b": "Errada — a suspensão é incorreta e a hora certa COMPORTA nomeação de defensor dativo (art. 362, parágrafo único)",
              "c": "Errada — a hora certa tem previsão (art. 362) e era a forma correta (o réu se ocultava)",
              "d": "Certa — art. 362, parágrafo único: completada a citação com hora certa, se o acusado não comparecer, ser-lhe-á nomeado defensor dativo, prosseguindo-se o processo",
              "e": "Errada — na hora certa não há suspensão nenhuma; a suspensão do processo E do prazo prescricional é do edital (art. 366)."
            }
          }
        ]
      },
      {
        "id": "Q67",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q23; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q67",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Sobre a temática da citação judicial no processo penal, é correto afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a notificação judicial para o comparecimento de funcionário público em juízo, na condição de acusado, não deve ser endereçada ao próprio acusado, mas tão somente ao chefe da repartição a que pertence o funcionário acusado.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o militar deve ser citado por intermédio do chefe do respectivo serviço.",
                "correta": true,
                "glosa": "art. 358."
              },
              {
                "letra": "c",
                "texto": "se o réu estiver preso, será requisitada a sua apresentação em juízo, no dia e hora designados, ao diretor do presídio onde se encontra recolhido, por isso desnecessária a citação pessoal do preso.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "se o réu não for encontrado, será citado por edital, com o prazo de 120 (cento e vinte) dias.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "não sendo encontrado o acusado, será procedida a citação por carta-convite.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa correta sobre a citação judicial — a resposta está nos arts. 358 a 362.",
            "porquePorAlternativa": {
              "a": "Errada — art. 359: o dia designado para o funcionário público ser ouvido será notificado a ele E ao chefe da repartição",
              "b": "Certa — art. 358: o militar será requisitado à autoridade superior (citado por intermédio do chefe do respectivo serviço)",
              "c": "Errada — art. 360: se o réu estiver preso, será PESSOALMENTE citado (a requisição para a apresentação em juízo não dispensa a citação pessoal)",
              "d": "Errada — art. 361: o edital tem prazo de 15 dias, não 120",
              "e": "Errada — não existe \"carta-convite\" no CPP."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 35,
    "titulo": "Procedimento comum e júri — CPP, arts. 394 a 497",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 3",
    "materia": "Direito Penal e Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 367 — Revelia",
        "titulo": "",
        "texto": "Art. 367. O processo seguirá sem a presença do acusado que, citado ou intimado pessoalmente para qualquer ato, deixar de comparecer sem motivo justificado, ou, no caso de mudança de residência, não comunicar o novo endereço ao juízo.",
        "chaves": "o acusado citado ou intimado pessoalmente para qualquer ato, que deixa de comparecer sem motivo justificado, é revel — o processo segue sem a sua presença, ainda que o ato seja o interrogatório (meio de defesa)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 394 — Procedimento comum",
        "titulo": "",
        "texto": "Art. 394. O procedimento será comum ou especial.\n§ 1º O procedimento comum será ordinário, sumário ou sumaríssimo: I - ordinário, quando tiver por objeto crime cuja sanção máxima cominada for igual ou superior a 4 (quatro) anos de pena privativa de liberdade; II - sumário, quando tiver por objeto crime cuja sanção máxima cominada seja inferior a 4 (quatro) anos de pena privativa de liberdade; III - sumaríssimo, para as infrações penais de menor potencial ofensivo, na forma da lei.\n§ 5º Aplicam-se subsidiariamente aos procedimentos especial, sumário e sumaríssimo as disposições do procedimento ordinário.",
        "chaves": "ordinário = sanção máxima {{negrito|igual ou superior a 4 anos}}; sumário = sanção máxima {{negrito|inferior a 4 anos}}; sumaríssimo = menor potencial ofensivo. O procedimento comum é ordinário, sumário ou sumaríssimo — o ESPECIAL é o outro procedimento (comum OU especial). O § 5º faz as disposições do ordinário aplicarem-se subsidiariamente ao sumário — por isso a absolvição sumária e os memoriais cabem no sumário."
      },
      {
        "lei": "CPP",
        "artigo": "art. 394-A — Prioridade de tramitação",
        "titulo": "",
        "texto": "Art. 394-A. Os processos que apurem a prática de crime hediondo ou violência contra a mulher terão prioridade de tramitação em todas as instâncias.",
        "chaves": "a prioridade de tramitação NÃO depende de requerimento expresso do Ministério Público ou do(a) ofendido(a)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 396 — Resposta à acusação",
        "titulo": "",
        "texto": "Art. 396. Nos procedimentos ordinário e sumário, oferecida a denúncia ou queixa, o juiz, se não a rejeitar liminarmente, recebê-la-á e ordenará a citação do acusado para responder à acusação, por escrito, no prazo de 10 (dez) dias."
      },
      {
        "lei": "CPP",
        "artigo": "art. 396-A — Conteúdo da resposta",
        "titulo": "",
        "texto": "Art. 396-A. Na resposta, o acusado poderá argüir preliminares e alegar tudo o que interesse à sua defesa, oferecer documentos e justificações, especificar as provas pretendidas e arrolar testemunhas, qualificando-as e requerendo sua intimação, quando necessário."
      },
      {
        "lei": "CPP",
        "artigo": "art. 397 — Absolvição sumária",
        "titulo": "",
        "texto": "Art. 397. Após o cumprimento do disposto no art. 396-A, e ouvidas as partes, o juiz, nos procedimentos ordinário e sumário, poderá absolver sumariamente o acusado quando verificar: I - a existência manifesta de causa excludente da ilicitude do fato; II - a existência manifesta de causa excludente da culpabilidade do agente, salvo inimputabilidade; III - que o fato narrado evidentemente não constitui crime; ou IV - extinta a punibilidade do agente.",
        "chaves": "a absolvição sumária cabe nos procedimentos ORDINÁRIO E SUMÁRIO (o art. 397 diz os dois) — o juiz da Q68 errou ao afirmar que o sumário não a admite."
      },
      {
        "lei": "CPP",
        "artigo": "art. 401 — Testemunhas no ordinário",
        "titulo": "",
        "texto": "Art. 401. Na instrução, poderão ser inquiridas até 8 (oito) testemunhas arroladas pela acusação e 8 (oito) pela defesa.\n§ 1º Nesse número não se compreendem as que não prestem compromisso e as referidas.\n§ 2º A parte poderá desistir da inquirição de qualquer das testemunhas arroladas, ressalvado o disposto no art. 209.",
        "chaves": "no ordinário, até {{negrito|8 testemunhas}} por parte (no sumário, até 5 — art. 532)."
      },
      {
        "lei": "CPP",
        "artigo": "art. 403 — Alegações finais e memoriais",
        "titulo": "",
        "texto": "Art. 403. Não havendo requerimento de diligências, ou sendo indeferido, serão oferecidas alegações finais orais por 20 (vinte) minutos, respectivamente, pela acusação e pela defesa, prorrogáveis por mais 10 (dez), proferindo o juiz, a seguir, sentença.\n§ 3º O juiz poderá, considerada a complexidade do caso ou o número de acusados, conceder às partes o prazo de 5 (cinco) dias sucessivamente para a apresentação de memoriais. Nesse caso, terá o prazo de 10 (dez) dias para proferir a sentença.",
        "chaves": "o juiz poderá conceder {{negrito|5 dias sucessivos}} para memoriais (§ 3º) — e, por aplicação subsidiária (art. 394, § 5º), os memoriais cabem também no sumário; não há vedação expressa."
      },
      {
        "lei": "CPP",
        "artigo": "art. 406 — Procedimento do júri (primeira fase)",
        "titulo": "",
        "texto": "Art. 406. O juiz, ao receber a denúncia ou a queixa, ordenará a citação do acusado para responder a acusação, por escrito, no prazo de 10 (dez) dias.\n§ 3º Na resposta, o acusado poderá arrolar até 8 (oito) testemunhas e requerer diligências.",
        "chaves": "no júri (primeira fase), a resposta à acusação também é por escrito, em {{negrito|10 dias}}, com até {{negrito|8 testemunhas}} (§ 3º)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O número é quatro anos: igual ou superior é ordinário e inferior é sumário, com absolvição sumária e memoriais também no sumário."
      }
    ],
    "insight": "Se cobrou procedimento comum → {{negrito|o número é 4 anos}} (Q68, E; Q18, B). Como descobrir: pena máxima {{negrito|igual ou superior a 4 anos = ordinário}}; {{negrito|inferior a 4 anos = sumário}} (art. 394, § 1º, I e II); {{negrito|a banca troca os dois}} nas alternativas (A) e (D) da Q69. {{negrito|Atenção: a absolvição sumária (art. 397) cabe também no sumário}} (por aplicação subsidiária do ordinário — art. 394, § 5º) — o juiz da Q68 errou ao negá-la; {{negrito|os memoriais cabem no sumário}} (art. 403, § 3º, via art. 394, § 5º) — não há vedação expressa (alternativa (D) da Q68); {{negrito|o acusado intimado pessoalmente que não comparece sem motivo justificado é revel}} (art. 367) — ainda que se trate do interrogatório, meio de defesa (Q68, E). E {{negrito|a prioridade de tramitação dos crimes hediondos e de violência contra a mulher NÃO depende de requerimento expresso}} (art. 394-A) (alternativa (C) da Q69).",
    "questoes": [
      {
        "id": "Q68",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, reaplicação 24/11/2024, Versão 3, Q35 — Qconcursos Q3252503; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q68",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Mévio foi denunciado por crime apenado com pena máxima privativa de liberdade de 3 anos. Após 15 dias da devida citação, Mévio, tendo constituído advogado, apresentou resposta à acusação, pleiteando a absolvição sumária. Na mesma ocasião, arrolou oito testemunhas de defesa. O juiz, em decisão, afirmou que o procedimento previsto para o crime imputado não admite a possibilidade de absolvição sumária, dando prosseguimento à instrução processual. Ainda, reputando precluso o rol de testemunhas apresentado fora do prazo, designou audiência para a oitiva das testemunhas de acusação e interrogatório. Intimado pessoalmente para o interrogatório, Mévio não compareceu ao ato. Seu defensor, presente à audiência, afirmou que, por se tratar de meio de defesa, Mévio poderia não participar do interrogatório, pleiteando a respectiva dispensa. O juiz decretou a revelia de Mévio e, dando prosseguimento ao processo, deu a palavra ao advogado de defesa e ao membro do Ministério Público, para debates orais. Tendo em vista o crime imputado a Mévio, é correto afirmar que o procedimento a ser seguido deve ser",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o ordinário, sendo possível, por expressa disposição legal, a absolvição sumária, após a apresentação da resposta à acusação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o sumário, em que é vedada, por expressa disposição legal, a absolvição sumária, após a apresentação da resposta à acusação.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "o ordinário, em que se admite arrolar até oito testemunhas, no prazo legal para a resposta à acusação, mas, tratando-se de processo penal, é inviável reputar precluso o rol de testemunhas apresentado fora do prazo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o sumário, sendo vedada, por expressa disposição legal, a substituição dos debates orais por memoriais escritos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o sumário e, tendo o acusado não comparecido a ato do qual foi devidamente intimado, ainda que se trate do interrogatório, é possível a decretação da revelia, prosseguindo-se o feito sem sua presença.",
                "correta": true,
                "glosa": "pena máxima de 3 anos → sumário (art. 394, § 1º, II); revelia (art. 367)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o procedimento do crime com pena máxima de 3 anos — sumário (art. 394, § 1º, II).",
            "porquePorAlternativa": {
              "a": "Errada — pena máxima de 3 anos → sumário, não ordinário (embora a absolvição sumária seja possível)",
              "b": "Errada — a absolvição sumária (art. 397) cabe também no sumário (art. 394, § 5º)",
              "c": "Errada — o rito é o sumário, não o ordinário; e o rol apresentado fora do prazo (15 dias, quando a resposta é em 10 dias) pode ser reputado precluso",
              "d": "Errada — os memoriais cabem no sumário por aplicação subsidiária do art. 403, § 3º (via art. 394, § 5º); não há vedação expressa",
              "e": "Certa — art. 394, § 1º, II (3 anos → sumário) + art. 367 (revelia: acusado intimado pessoalmente que não comparece sem motivo justificado)."
            }
          },
          {
            "id": "Q68-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Mévio foi denunciado por crime apenado com pena máxima privativa de liberdade de {{negrito|5 anos}}. Após 10 dias da devida citação, Mévio, tendo constituído advogado, apresentou resposta à acusação, pleiteando a absolvição sumária. Na mesma ocasião, arrolou oito testemunhas de defesa. O juiz, em decisão, afirmou que o procedimento previsto para o crime imputado não admite a possibilidade de absolvição sumária, dando prosseguimento à instrução processual. Tendo em vista o crime imputado a Mévio, é correto afirmar que o procedimento a ser seguido deve ser",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o ordinário, sendo possível, por expressa disposição legal, a absolvição sumária, após a apresentação da resposta à acusação.",
                "correta": true,
                "glosa": "pena máxima de 5 anos → ordinário (art. 394, § 1º, I); absolvição sumária (art. 397)."
              },
              {
                "letra": "b",
                "texto": "o sumário, em que é vedada, por expressa disposição legal, a absolvição sumária, após a apresentação da resposta à acusação.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "o ordinário, em que se admite arrolar até oito testemunhas, no prazo legal para a resposta à acusação, mas, tratando-se de processo penal, é inviável reputar precluso o rol de testemunhas apresentado fora do prazo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o sumário, sendo vedada, por expressa disposição legal, a substituição dos debates orais por memoriais escritos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o sumário e, tendo o acusado não comparecido a ato do qual foi devidamente intimado, ainda que se trate do interrogatório, é possível a decretação da revelia, prosseguindo-se o feito sem sua presença.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante muda UM elemento — a pena máxima passa de 3 anos para {{negrito|5 anos}} (igual ou superior a 4 anos) — e o rito muda com ela.",
            "porquePorAlternativa": {
              "a": "Certa — pena máxima de 5 anos → rito ORDINÁRIO (art. 394, § 1º, I); e a absolvição sumária é possível, por expressa disposição legal, após a apresentação da resposta à acusação (art. 397)",
              "b": "Errada — o rito é o ordinário, não o sumário; e a absolvição sumária não é vedada (art. 397)",
              "c": "Errada — embora o rito seja o ordinário e se admita arrolar até 8 testemunhas no prazo da resposta (arts. 396 e 401), o rol apresentado FORA do prazo PODE ser reputado precluso — não é inviável",
              "d": "Errada — o rito é o ordinário, não o sumário; e os memoriais cabem no ordinário (art. 403, § 3º)",
              "e": "Errada — o rito é o ordinário, não o sumário (embora a revelia seja possível — art. 367)."
            }
          }
        ]
      },
      {
        "id": "Q69",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, Versão 1, Q24; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q69",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No tocante ao tema \"instrução criminal – procedimento comum\", assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O procedimento será comum ordinário quando tiver por objeto crime cuja sanção máxima cominada seja inferior a 4 (quatro) anos de pena privativa de liberdade.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Nos procedimentos ordinário e sumário, oferecida a denúncia ou queixa, o juiz, se não a rejeitar liminarmente, recebê-la-á e ordenará a citação do acusado para responder à acusação, por escrito, no prazo de 10 (dez) dias.",
                "correta": true,
                "glosa": "art. 396."
              },
              {
                "letra": "c",
                "texto": "Os processos que apurem a prática de crime hediondo ou violência contra a mulher terão prioridade de tramitação em todas as instâncias, desde que haja requerimento expresso do Ministério Público ou do(a) ofendido(a).",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O procedimento será comum sumário quando tiver por objeto crime cuja sanção máxima cominada for igual ou superior a 4 (quatro) anos de pena privativa de liberdade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O procedimento comum será ordinário, sumário, sumariíssimo e especial.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa correta sobre a instrução criminal no procedimento comum — a resposta está nos arts. 394 a 406.",
            "porquePorAlternativa": {
              "a": "Errada — art. 394, § 1º, I: ordinário é sanção máxima IGUAL OU SUPERIOR a 4 anos; inferior a 4 anos é sumário",
              "b": "Certa — art. 396 (e 396-A)",
              "c": "Errada — art. 394-A: a prioridade NÃO depende de requerimento expresso",
              "d": "Errada — art. 394, § 1º, II: sumário é sanção máxima INFERIOR a 4 anos; igual ou superior é ordinário",
              "e": "Errada — art. 394: o procedimento comum é ordinário, sumário ou sumaríssimo; o ESPECIAL é o outro procedimento (comum OU especial)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 36,
    "titulo": "Tutela da evidência (CPC, art. 311) —",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "CPC",
        "artigo": "art. 294",
        "titulo": "Tutela provisória: fundamentos",
        "texto": "Art. 294. A tutela provisória pode fundamentar-se em urgência ou evidência.\nParágrafo único. A tutela provisória de urgência, cautelar ou antecipada, pode ser concedida em caráter antecedente ou incidental.",
        "chaves": "a tutela provisória tem dois fundamentos — urgência ou evidência. Só a de urgência pode ser antecedente ou incidental. A tutela da evidência é sempre incidental (requerida no curso do processo)."
      },
      {
        "lei": "CPC",
        "artigo": "art. 295",
        "titulo": "Tutela incidental e custas",
        "texto": "Art. 295. A tutela provisória requerida em caráter incidental independe do pagamento de custas.",
        "chaves": "pedir tutela no curso do processo não custa nada a mais — a hipossuficiência não é condição."
      },
      {
        "lei": "CPC",
        "artigo": "art. 300",
        "titulo": "Tutela de urgência",
        "texto": "Art. 300. A tutela de urgência será concedida quando houver elementos que evidenciem a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo.\n§ 1º Para a concessão da tutela de urgência, o juiz pode, conforme o caso, exigir caução real ou fidejussória idônea para ressarcir os danos que a outra parte possa vir a sofrer, podendo a caução ser dispensada se a parte economicamente hipossuficiente não puder oferecê-la.\n§ 2º A tutela de urgência pode ser concedida liminarmente ou após justificação prévia.\n§ 3º A tutela de urgência de natureza antecipada não será concedida quando houver perigo de irreversibilidade dos efeitos da decisão.",
        "chaves": "urgência = probabilidade do direito {{negrito|e}} perigo de dano ou risco ao resultado útil do processo. A caução é uma faculdade do juiz (\"pode exigir\"), não uma exigência — e pode ser dispensada se a parte hipossuficiente não puder oferecê-la. A antecipada não será concedida com perigo de irreversibilidade."
      },
      {
        "lei": "CPC",
        "artigo": "art. 301",
        "titulo": "Tutela cautelar",
        "texto": "Art. 301. A tutela de urgência de natureza cautelar pode ser efetivada mediante arresto, sequestro, arrolamento de bens, registro de protesto contra alienação de bem e qualquer outra medida idônea para asseguração do direito.",
        "chaves": "a cautelar {{negrito|assegura}} o direito (arresto, sequestro, arrolamento, protesto contra alienação) — não satisfaz o direito."
      },
      {
        "lei": "CPC",
        "artigo": "art. 303",
        "titulo": "Tutela antecipada antecedente",
        "texto": "Art. 303. Nos casos em que a urgência for contemporânea à propositura da ação, a petição inicial pode limitar-se ao requerimento da tutela antecipada e à indicação do pedido de tutela final, com a exposição da lide, do direito que se busca realizar e do perigo de dano ou do risco ao resultado útil do processo.\n§ 1º Concedida a tutela antecipada: I - o autor deverá aditar a petição inicial, com a complementação de sua argumentação, a juntada de novos documentos e a confirmação do pedido de tutela final, em 15 (quinze) dias ou em outro prazo maior que o juiz fixar; II - o réu será citado e intimado para a audiência de conciliação ou de mediação na forma do art. 334; III - não havendo autocomposição, o prazo para contestação será contado na forma do art. 335.\n§ 3º O aditamento dar-se-á nos mesmos autos, sem incidência de novas custas processuais.",
        "chaves": "urgência contemporânea à propositura = a inicial limita-se ao requerimento da tutela antecipada + indicação do pedido final; concedida, o autor adita em 15 dias; o réu é citado e intimado para a audiência; o aditamento é nos mesmos autos, sem novas custas."
      },
      {
        "lei": "CPC",
        "artigo": "art. 304",
        "titulo": "Estabilização da tutela antecipada antecedente",
        "texto": "Art. 304. A tutela antecipada, concedida nos termos do art. 303, torna-se estável se da decisão que a conceder não for interposto o respectivo recurso.\n§ 6º A decisão que concede a tutela não fará coisa julgada, mas a estabilidade dos respectivos efeitos só será afastada por decisão que a revir, reformar ou invalidar, proferida em ação ajuizada por uma das partes.",
        "chaves": "a tutela antecipada antecedente torna-se estável se não houver recurso — mas a decisão que a concede {{negrito|não faz coisa julgada}} (§6º)."
      },
      {
        "lei": "CPC",
        "artigo": "art. 306",
        "titulo": "Tutela cautelar antecedente: contestação",
        "texto": "Art. 306. O réu será citado para, no prazo de 5 (cinco) dias, contestar o pedido e indicar as provas que pretende produzir.",
        "chaves": "na cautelar antecedente, o réu é citado para contestar em {{negrito|5 dias}} — não 15."
      },
      {
        "lei": "CPC",
        "artigo": "art. 311",
        "titulo": "Tutela da evidência",
        "texto": "Art. 311. A tutela da evidência será concedida, independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, quando:\nI - ficar caracterizado o abuso do direito de defesa ou o manifesto propósito protelatório da parte;\nII - as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos ou em súmula vinculante;\nIII - se tratar de pedido reipersecutório fundado em prova documental adequada do contrato de depósito, caso em que será decretada a ordem de entrega do objeto custodiado, sob cominação de multa;\nIV - a petição inicial for instruída com prova documental suficiente dos fatos constitutivos do direito do autor, a que o réu não oponha prova capaz de gerar dúvida razoável.\nParágrafo único. Nas hipóteses dos incisos II e III, o juiz poderá decidir liminarmente.",
        "chaves": "a evidência {{negrito|dispensa}} a demonstração de perigo de dano ou de risco ao resultado útil do processo. Inciso I: abuso do direito de defesa ou manifesto propósito protelatório. Inciso IV: prova documental suficiente + réu sem prova capaz de gerar dúvida razoável. Nos incisos II e III, o juiz pode decidir liminarmente."
      },
      {
        "lei": "CPC",
        "artigo": "art. 335",
        "titulo": "Contestação no procedimento comum",
        "texto": "Art. 335. O réu poderá oferecer contestação, por petição, no prazo de 15 (quinze) dias, cujo termo inicial será a data: (...)",
        "chaves": "15 dias é o prazo da contestação no procedimento comum — não o da cautelar antecedente (5 dias, art. 306)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Evidência dispensa perigo de dano e é sempre incidental: sem prova capaz de gerar dúvida razoável é artigo 311, inciso quarto, e protelar é inciso primeiro."
      }
    ],
    "insight": "Se a questão trouxer um caso em que o réu {{negrito|não opõe prova capaz de gerar dúvida razoável}} contra a prova documental do autor → {{negrito|tutela da evidência, art. 311, IV}} (Q70, c). Se trouxer embargos de declaração repetindo teses rejeitadas só para atrasar → {{negrito|abuso do direito de defesa / manifesto propósito protelatório, art. 311, I}} (Q71, a). Como descobrir: a evidência {{negrito|não exige perigo de dano}} — é o que a diferencia da urgência; e ela é {{negrito|sempre incidental}} (não existe evidência antecedente). {{negrito|A pegadinha:}} a banca mistura os rótulos — \"antecipada\" e \"cautelar\" são espécies de {{negrito|urgência}} (arts. 294 e 300), não de evidência; e mistura os prazos — 15 dias é a contestação do procedimento comum (art. 335), 5 dias é a contestação da cautelar antecedente (art. 306).",
    "questoes": [
      {
        "id": "Q70",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q40 — Qconcursos Q3252508; gabarito oficial definitivo, Versão 3: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q70",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Na Vara Cível de Montanha Verde, Mariana move uma ação de cobrança contra João pelo não pagamento de um contrato de prestação de serviços de consultoria, no valor de R$ 10.000,00. Na petição inicial, Mariana junta o contrato assinado por ambos, notas fiscais dos serviços prestados e e-mails nos quais João reconhece a dívida. João, por sua vez, apresenta contestação, alegando apenas dificuldades financeiras, sem opor prova capaz de gerar dúvida razoável. Com base na situação hipotética, é correto afirmar que o juiz poderá conceder tutela",
            "alternativas": [
              {
                "letra": "a",
                "texto": "antecipada em caráter incidental.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "cautelar em caráter incidental.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "da evidência.",
                "correta": true,
                "glosa": "tutela da evidência: a petição inicial foi instruída com prova documental suficiente dos fatos constitutivos do direito da autora, e o réu não opôs prova capaz de gerar dúvida razoável (art. 311, IV)."
              },
              {
                "letra": "d",
                "texto": "antecipada em caráter antecedente.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cautelar em caráter antecedente.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a espécie de tutela que o juiz poderá conceder no caso — e o caso traz os dois elementos do art. 311, IV.",
            "porquePorAlternativa": {
              "a": "Errada — a tutela antecipada é espécie de tutela de {{negrito|urgência}} (art. 294, parágrafo único; art. 300), que exige probabilidade do direito {{negrito|e}} perigo de dano ou risco ao resultado útil do processo; o caso não traz perigo de dano, e sim prova documental suficiente sem dúvida razoável — o que é evidência, não urgência",
              "b": "Errada — a tutela cautelar também é espécie de urgência (art. 294, parágrafo único; art. 301) e tem natureza conservativa (assegurar o direito), não satisfativa; o caso pede a satisfação do direito com base na prova documental — evidência",
              "c": "Certa — tutela da evidência, art. 311, IV: petição inicial instruída com prova documental suficiente dos fatos constitutivos do direito do autor, a que o réu não oponha prova capaz de gerar dúvida razoável; {{negrito|não é preciso demonstrar perigo de dano}} (art. 311, caput)",
              "d": "Errada — a tutela antecipada antecedente (art. 303) é a espécie de urgência requerida {{negrito|antes}} da propositura da ação, quando a urgência é contemporânea a ela; aqui a ação já foi proposta e o réu já contestou — a tutela é incidental, não antecedente",
              "e": "Errada — a tutela cautelar antecedente (arts. 305 e 306) é urgência conservativa requerida antes da ação; aqui não há urgência nem caráter antecedente — o caso é de evidência incidental."
            }
          },
          {
            "id": "Q70-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Durante uma ação de cobrança já em curso, o autor descobre que o réu está prestes a alienar os únicos bens que poderiam garantir o pagamento, e junta documentos que evidenciam a probabilidade do seu direito. Com base na situação hipotética, é correto afirmar que o juiz poderá conceder tutela",
            "alternativas": [
              {
                "letra": "a",
                "texto": "antecipada em caráter incidental.",
                "correta": true,
                "glosa": "tutela antecipada incidental: há probabilidade do direito e perigo de dano (art. 300), e o pedido é feito no curso do processo (arts. 294, parágrafo único, e 295)."
              },
              {
                "letra": "b",
                "texto": "cautelar em caráter incidental.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "da evidência.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "antecipada em caráter antecedente.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cautelar em caráter antecedente.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a espécie de tutela — e o caso agora traz {{negrito|perigo de dano}} (alienação dos bens) no curso do processo.",
            "porquePorAlternativa": {
              "a": "Certa — tutela antecipada incidental: urgência (probabilidade do direito + perigo de dano, art. 300), requerida em caráter incidental, no curso do processo (art. 294, parágrafo único; art. 295: independe de custas)",
              "b": "Errada — a cautelar é conservativa (assegurar o direito, art. 301); aqui o autor quer a satisfação antecipada do direito (o pagamento), não apenas assegurá-lo",
              "c": "Errada — a evidência (art. 311) dispensa a demonstração de perigo de dano e se funda nas hipóteses dos incisos I a IV; aqui o elemento que direciona é justamente o perigo de dano — urgência, não evidência",
              "d": "Errada — a antecipada antecedente (art. 303) é requerida {{negrito|antes}} da propositura da ação, quando a urgência é contemporânea a ela; aqui a ação já está em curso",
              "e": "Errada — a cautelar antecedente (arts. 305 e 306) é urgência conservativa anterior à ação; aqui a ação já existe e o pedido é satisfativo."
            }
          },
          {
            "id": "Q70-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Uma empresa precisa, com urgência, obter a satisfação de um direito antes mesmo de propor a ação, porque o dano é iminente e não há tempo para aguardar a petição inicial completa. Com base na situação hipotética, é correto afirmar que o juiz poderá conceder tutela",
            "alternativas": [
              {
                "letra": "a",
                "texto": "antecipada em caráter incidental.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "cautelar em caráter incidental.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "da evidência.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "antecipada em caráter antecedente.",
                "correta": true,
                "glosa": "tutela antecipada antecedente: a urgência é contemporânea à propositura da ação, e a petição inicial pode limitar-se ao requerimento da tutela antecipada e à indicação do pedido final (art. 303)."
              },
              {
                "letra": "e",
                "texto": "cautelar em caráter antecedente.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a espécie de tutela — e o caso traz urgência {{negrito|contemporânea à propositura}} da ação.",
            "porquePorAlternativa": {
              "a": "Errada — a antecipada incidental (arts. 294, parágrafo único, e 295) é requerida no curso de processo já existente; aqui a ação ainda não foi proposta",
              "b": "Errada — a cautelar incidental é conservativa e pressupõe processo em curso; aqui o pedido é satisfativo e anterior à ação",
              "c": "Errada — a evidência (art. 311) é sempre incidental e dispensa perigo de dano; aqui há urgência e não há processo em curso",
              "d": "Certa — tutela antecipada antecedente, art. 303: nos casos em que a urgência for contemporânea à propositura da ação, a petição inicial pode limitar-se ao requerimento da tutela antecipada e à indicação do pedido de tutela final",
              "e": "Errada — a cautelar antecedente (arts. 305 e 306) é conservativa (assegurar o direito); aqui o pedido é satisfativo (antecipar o próprio direito)."
            }
          }
        ]
      },
      {
        "id": "Q71",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Prefeitura de Paulínia, Analista de Procuradoria, Q39 — Qconcursos Q3775164; gabarito oficial VUNESP: A — \"Mesma banca, outros cargos\"",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q71",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Celso propôs ação de obrigação de fazer contra operadora de plano de saúde para custear seu tratamento médico. A ação foi julgada procedente em 1º grau e confirmada em 2º grau. A operadora de plano de saúde, buscando ganhar tempo, interpõe embargos de declaração repetindo teses rejeitadas apenas para atrasar o cumprimento da sentença.\nDiante da situação hipotética, considerando o disposto no Código de Processo Civil, é correto afirmar que Celso poderá se valer de tutela",
            "alternativas": [
              {
                "letra": "a",
                "texto": "da evidência, sendo desnecessário demonstrar perigo de dano ou de risco ao resultado útil do processo.",
                "correta": true,
                "glosa": "tutela da evidência: ficou caracterizado o manifesto propósito protelatório da parte (art. 311, I); a evidência dispensa a demonstração de perigo de dano (art. 311, caput)."
              },
              {
                "letra": "b",
                "texto": "provisória, requerida em caráter incidental, mediante o pagamento das custas, caso não reste demonstrada a sua hipossuficiência.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "de urgência, sendo necessária a caução real ou fidejussória idônea para ressarcir eventuais danos da operadora de plano de saúde.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cautelar, requerida em caráter incidental, sendo a operadora de plano de saúde citada para contestar o pedido e indicar as provas que pretende produzir no prazo de 15 (quinze) dias.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "antecipada, requerida em caráter incidental, que, se for julgada procedente, fará coisa julgada.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a tutela de que Celso poderá se valer — e o caso traz embargos repetindo teses rejeitadas só para atrasar.",
            "porquePorAlternativa": {
              "a": "Certa — tutela da evidência, art. 311, I: ficou caracterizado o manifesto propósito protelatório da parte; a evidência é concedida {{negrito|independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo}} (art. 311, caput)",
              "b": "Errada — art. 295: a tutela provisória requerida em caráter incidental {{negrito|independe do pagamento de custas}} — a hipossuficiência não é condição para pedir tutela incidental",
              "c": "Errada — art. 300, §1º: para a concessão da tutela de urgência, o juiz {{negrito|pode}}, conforme o caso, exigir caução real ou fidejussória — a caução é uma faculdade do juiz, não uma exigência, e pode ser dispensada se a parte hipossuficiente não puder oferecê-la",
              "d": "Errada — a tutela cautelar incidental (arts. 294, parágrafo único, e 301) é requerida no juízo da causa, no curso do processo — não há nova citação para a cautelar; a citação para contestar em 15 dias é a do procedimento comum (art. 335), e na cautelar antecedente a citação é para contestar em {{negrito|5 dias}} (art. 306) — a alternativa mistura os dois regimes",
              "e": "Errada — art. 304, §6º: a decisão que concede a tutela {{negrito|não fará coisa julgada}} — a estabilidade dos efeitos não é coisa julgada."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 37,
    "titulo": "Julgamento parcial do mérito + coisa julgada (CPC, arts. 356, 502/505) —",
    "marca": "AMBOS",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "CPC",
        "artigo": "art. 356",
        "titulo": "Julgamento antecipado parcial do mérito",
        "texto": "Art. 356. O juiz decidirá parcialmente o mérito quando um ou mais dos pedidos formulados ou parcela deles:\nI - mostrar-se incontroverso;\nII - estiver em condições de imediato julgamento, nos termos do art. 355.\n§ 1º A decisão que julgar parcialmente o mérito poderá reconhecer a existência de obrigação líquida ou ilíquida.\n§ 2º A parte poderá liquidar ou executar, desde logo, a obrigação reconhecida na decisão que julgar parcialmente o mérito, independentemente de caução, ainda que haja recurso contra essa interposto.\n§ 3º Na hipótese do § 2º, se houver trânsito em julgado da decisão, a execução será definitiva.\n§ 4º A liquidação e o cumprimento da decisão que julgar parcialmente o mérito poderão ser processados em autos suplementares, a requerimento da parte ou a critério do juiz.\n§ 5º A decisão proferida com base neste artigo é impugnável por agravo de instrumento.",
        "chaves": "o juiz decide parcialmente o mérito quando um pedido (ou parcela dele) é incontroverso ou está em condições de imediato julgamento. A obrigação reconhecida pode ser liquidada ou executada {{negrito|desde logo, independentemente de caução, ainda que haja recurso}} (§2º). A liquidação e o cumprimento {{negrito|poderão}} ser processados em autos suplementares (§4º — é faculdade, não obrigação). A decisão é impugnável por {{negrito|agravo de instrumento}} (§5º)."
      },
      {
        "lei": "CPC",
        "artigo": "art. 502",
        "titulo": "Coisa julgada material",
        "texto": "Art. 502. Denomina-se coisa julgada material a autoridade que torna imutável e indiscutível a decisão de mérito não mais sujeita a recurso.",
        "chaves": "coisa julgada material = a decisão de mérito não mais sujeita a recurso torna-se imutável e indiscutível."
      },
      {
        "lei": "CPC",
        "artigo": "art. 504",
        "titulo": "O que não faz coisa julgada",
        "texto": "Art. 504. Não fazem coisa julgada:\nI - os motivos, ainda que importantes para determinar o alcance da parte dispositiva da sentença;\nII - a verdade dos fatos, estabelecida como fundamento da sentença.",
        "chaves": "os motivos e a verdade dos fatos (ainda que estabelecida como fundamento) {{negrito|não fazem coisa julgada}} — só a parte dispositiva faz."
      },
      {
        "lei": "CPC",
        "artigo": "art. 505",
        "titulo": "Revisão da coisa julgada",
        "texto": "Art. 505. Nenhum juiz decidirá novamente as questões já decididas relativas à mesma lide, salvo:\nI - se, tratando-se de relação jurídica de trato continuado, sobreveio modificação no estado de fato ou de direito, caso em que poderá a parte pedir a revisão do que foi estatuído na sentença;\nII - nos demais casos prescritos em lei.",
        "chaves": "a sentença de relação de trato continuado {{negrito|faz}} coisa julgada — mas, sobrevindo modificação no estado de fato ou de direito, a questão pode ser novamente decidida (revisão do que foi estatuído)."
      },
      {
        "lei": "CPC",
        "artigo": "art. 506",
        "titulo": "Limites subjetivos da coisa julgada",
        "texto": "Art. 506. A sentença faz coisa julgada às partes entre as quais é dada, não prejudicando terceiros.",
        "chaves": "a coisa julgada vale entre as partes — {{negrito|não prejudica terceiros}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Pedido incontroverso ou em condições de imediato julgamento é agravo de instrumento e execução desde logo sem caução; motivos e verdade dos fatos não fazem coisa julgada."
      }
    ],
    "insight": "Se a decisão julga parte do mérito (um pedido incontroverso ou em condições de imediato julgamento) → decisão impugnável por {{negrito|agravo de instrumento}} (art. 356, §5º) e executável {{negrito|desde logo, independentemente de caução}} (art. 356, §2º); o cumprimento pode ser em {{negrito|autos suplementares}} (§4º). Se a questão é se a sentença de trato continuado faz coisa julgada → {{negrito|faz}}, mas pode ser revista se sobrevier modificação no estado de fato ou de direito (art. 505, I). {{negrito|A pegadinha:}} a banca troca o recurso (agravo × apelação), a caução (exige onde a lei dispensa), os autos (mesmos × suplementares) e o alcance da coisa julgada (motivos e verdade dos fatos não fazem coisa julgada, art. 504; a sentença não prejudica terceiros, art. 506).",
    "questoes": [
      {
        "id": "Q72",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q41 — Qconcursos Q3252509; gabarito oficial definitivo, Versão 3: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q72",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Na 1ª Vara Cível de Nova Esperança, Pedro move uma ação contra a fictícia construtora Move Ltda. alegando vícios de construção no imóvel adquirido. Pedro pede indenização por danos materiais, referente aos custos de reparos, e indenização por danos morais, alegando que o estresse com a situação impactou sua saúde. Após a fase de instrução, o juiz verifica que o pedido de danos materiais já pode ser julgado de imediato, pois a perícia técnica comprovou os defeitos de construção e os valores necessários para o conserto, não havendo necessidade de mais provas. Entretanto, quanto ao pedido de danos morais, o juiz entende que ainda é necessária a produção de prova testemunhal, para verificar o impacto emocional sobre Pedro, e decide adiar essa parte do julgamento, proferindo decisão condenando a construtora Move Ltda. a pagar o valor relativo aos danos materiais que será posteriormente liquidado.\nCom base na situação hipotética, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Apenas no caso em que a construtora Move Ltda. não interponha recurso contra a decisão, Pedro poderá executar desde logo a obrigação.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O cumprimento da decisão deverá ser processado nos mesmos autos.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A decisão do juiz está incorreta, uma vez que a matéria não comporta o julgamento parcial do mérito, devendo todo o objeto do processo ser abrangido por uma única sentença.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A decisão do juiz é impugnável por meio de agravo de instrumento.",
                "correta": true,
                "glosa": "julgamento parcial do mérito: a decisão proferida com base no art. 356 é impugnável por agravo de instrumento (art. 356, §5º)."
              },
              {
                "letra": "e",
                "texto": "Pedro poderá executar desde logo a obrigação reconhecida na decisão, desde que mediante caução.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa correta sobre a decisão que julgou parcialmente o mérito.",
            "porquePorAlternativa": {
              "a": "Errada — art. 356, §2º: a parte pode executar desde logo a obrigação reconhecida, independentemente de caução, {{negrito|ainda que haja recurso}} contra a decisão — a interposição de recurso não impede a execução imediata",
              "b": "Errada — art. 356, §4º: a liquidação e o cumprimento {{negrito|poderão}} ser processados em autos suplementares, a requerimento da parte ou a critério do juiz — não \"deverão ser processados nos mesmos autos\"",
              "c": "Errada — art. 356, caput: o juiz decidirá parcialmente o mérito quando um ou mais dos pedidos (ou parcela deles) se mostrar incontroverso ou estiver em condições de imediato julgamento — os danos materiais, comprovados por perícia, estavam; a decisão está correta",
              "d": "Certa — art. 356, §5º: a decisão proferida com base neste artigo é impugnável por agravo de instrumento",
              "e": "Errada — art. 356, §2º: a execução desde logo é {{negrito|independentemente de caução}} — a caução é justamente o elemento trocado pela banca."
            }
          }
        ]
      },
      {
        "id": "Q73",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Prefeitura de Paulínia, Analista de Procuradoria, Q42 — Qconcursos Q3775167; gabarito oficial VUNESP: E — \"Mesma banca, outros cargos\"",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q73",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Cláudia ajuíza ação de alimentos em favor de seu filho, João, de cinco anos, pleiteando pensão de 05 (cinco) salários mínimos mensais. Na sentença, o juiz julga parcialmente procedente o pedido, fixando os alimentos definitivos em 03 (três) salários mínimos, mas deixa para fase de liquidação a definição sobre as despesas extraordinárias de saúde e educação, por dependerem de comprovação futura.\nDiante da situação hipotética, considerando o disposto no Código de Processo Civil, é correto afirmar que a sentença",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não faz coisa julgada, uma vez que se trata de relação jurídica de trato continuado.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "faz coisa julgada entre as partes, podendo, eventualmente, prejudicar terceiros.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não faz coisa julgada, uma vez que a decisão do juiz julgou apenas parcialmente o mérito.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "faz coisa julgada, incluindo-se como coisa julgada a verdade dos fatos, desde que estabelecida como fundamento da sentença.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "faz coisa julgada, podendo a questão ser novamente decidida caso sobrevenha modificação no estado de fato ou de direito.",
                "correta": true,
                "glosa": "coisa julgada material: a sentença faz coisa julgada (art. 502); tratando-se de relação de trato continuado, sobrevindo modificação no estado de fato ou de direito, a questão pode ser novamente decidida (art. 505, I)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede se a sentença faz ou não faz coisa julgada — e por qual motivo.",
            "porquePorAlternativa": {
              "a": "Errada — a relação de trato continuado {{negrito|faz}} coisa julgada (art. 502); o que o art. 505, I permite é a {{negrito|revisão}} quando sobrevém modificação no estado de fato ou de direito — não a ausência de coisa julgada",
              "b": "Errada — art. 506: a sentença faz coisa julgada às partes entre as quais é dada, {{negrito|não prejudicando terceiros}}",
              "c": "Errada — o julgamento parcial do mérito (art. 356) produz decisão de mérito que faz coisa julgada; \"julgar parcialmente\" não impede a coisa julgada",
              "d": "Errada — art. 504, II: a verdade dos fatos, estabelecida como fundamento da sentença, {{negrito|não faz coisa julgada}} (assim como os motivos, inciso I)",
              "e": "Certa — arts. 502 e 505, I: a sentença faz coisa julgada material, podendo a questão ser novamente decidida caso sobrevenha modificação no estado de fato ou de direito (relação jurídica de trato continuado)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 38,
    "titulo": "Agravo interno (CPC, art. 1.021) —",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "CPC",
        "artigo": "art. 1.021",
        "titulo": "Agravo interno",
        "texto": "Art. 1.021. Contra decisão proferida pelo relator caberá agravo interno para o respectivo órgão colegiado, observadas, quanto ao processamento, as regras do regimento interno do tribunal.\n§ 1º Na petição de agravo interno, o recorrente impugnará especificadamente os fundamentos da decisão agravada.\n§ 2º O agravo será dirigido ao relator, que intimará o agravado para manifestar-se sobre o recurso no prazo de 15 (quinze) dias, ao final do qual, não havendo retratação, o relator levá-lo-á a julgamento pelo órgão colegiado, com inclusão em pauta.\n§ 3º É vedado ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente o agravo interno.\n§ 4º Quando o agravo interno for declarado manifestamente inadmissível ou improcedente em votação unânime, o órgão colegiado, em decisão fundamentada, condenará o agravante a pagar ao agravado multa fixada entre um e cinco por cento do valor atualizado da causa.\n§ 5º A interposição de qualquer outro recurso está condicionada ao depósito prévio do valor da multa prevista no § 4º, à exceção da Fazenda Pública e do beneficiário de gratuidade da justiça, que farão o pagamento ao final.",
        "chaves": "impugnação {{negrito|especificada}} (§1º — não genérica); intimação do agravado por {{negrito|15 dias}} (§2º — não 5); {{negrito|vedado}} ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente (§3º); multa de {{negrito|1% a 5%}}, paga {{negrito|ao agravado}} (§4º — não 5% a 10%, não ao Tribunal); outro recurso condicionado ao {{negrito|depósito prévio}} da multa, {{negrito|exceto Fazenda Pública e beneficiário de gratuidade, que pagam ao final}} (§5º)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Impugnação especificada, intimação em quinze dias, vedada a reprodução dos fundamentos, multa de um a cinco por cento ao agravado e depósito prévio para outro recurso."
      }
    ],
    "insight": "No agravo interno, a banca troca {{negrito|um número ou um destinatário por tese}}: impugnação {{negrito|especificada}} (§1º — não genérica); intimação do agravado por {{negrito|15 dias}} (§2º — não 5); {{negrito|vedado}} ao relator limitar-se à reprodução dos fundamentos (§3º); multa de {{negrito|1% a 5%}}, revertida {{negrito|ao agravado}} (§4º — não 5% a 10%, não ao Tribunal); outro recurso condicionado ao {{negrito|depósito prévio}} da multa, {{negrito|exceto Fazenda Pública e beneficiário de gratuidade, que pagam ao final}} (§5º). Se cobrou \"Cleide pagou as custas + improcedente em votação unânime\" → depósito prévio obrigatório (Q74, e). Se cobrou o §3º puro → vedação à reprodução dos fundamentos (Q75, c).",
    "questoes": [
      {
        "id": "Q74",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q42 — Qconcursos Q3252510; gabarito oficial definitivo, Versão 3: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q74",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Em uma ação de indenização movida por Cleide contra o Banco X, na qual Cleide pagou as custas processuais, o relator do caso no Tribunal de Justiça, desembargador Roberto, decide monocraticamente negar o agravo de instrumento interposto por Cleide, alegando falta de urgência. Cleide, insatisfeita com a decisão monocrática, entende que a urgência estava claramente demonstrada, já que sua conta bancária foi indevidamente bloqueada.\nAssim, ela interpõe um agravo interno, requerendo que a Câmara Cível reconsidere a decisão, submetendo-a à análise colegiada. O órgão colegiado, por sua vez, em votação unânime, julga improcedente o agravo interno interposto.\nCom base na situação hipotética, é correto afirmar que Cleide",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não será condenada a pagar multa, uma vez que, para isso, seria necessário que o agravo interno fosse manifestamente inadmissível.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "será condenada a pagar multa no valor de até 10% (dez por cento) sobre o valor atualizado da causa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "será condenada a pagar multa, cujo valor será revertido ao próprio Tribunal de Justiça.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "deverá ser condenada ao pagamento da multa fixada entre 1% e 5% por cento do valor atualizado da causa, que poderá ser paga ao final do processo.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "apenas poderá interpor qualquer outro recurso se depositar previamente o valor da multa a ela fixada.",
                "correta": true,
                "glosa": "agravo interno: a interposição de qualquer outro recurso está condicionada ao depósito prévio do valor da multa prevista no §4º (art. 1.021, §5º); Cleide pagou as custas — não é beneficiária da gratuidade."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que acontece com Cleide — e o caso traz os dois elementos que direcionam: ela {{negrito|pagou as custas}} e o agravo foi julgado improcedente {{negrito|em votação unânime}}.",
            "porquePorAlternativa": {
              "a": "Errada — art. 1.021, §4º: a multa é fixada quando o agravo for declarado manifestamente inadmissível {{negrito|ou}} improcedente em votação unânime — a improcedência unânime basta; não é preciso ser manifestamente inadmissível",
              "b": "Errada — §4º: a multa é fixada entre {{negrito|um e cinco por cento}} do valor atualizado da causa — não \"até 10%\"",
              "c": "Errada — §4º: a multa é paga {{negrito|ao agravado}} — não revertida ao Tribunal de Justiça",
              "d": "Errada — §5º: a interposição de outro recurso está condicionada ao {{negrito|depósito prévio}} da multa; o pagamento ao final só vale para a Fazenda Pública e o beneficiário de gratuidade — e Cleide {{negrito|pagou as custas}} (não é beneficiária da gratuidade)",
              "e": "Certa — §5º: a interposição de qualquer outro recurso está condicionada ao depósito prévio do valor da multa prevista no §4º."
            }
          },
          {
            "id": "Q74-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Em uma ação de indenização movida por Cleide contra o Banco X, na qual Cleide é {{negrito|beneficiária da gratuidade da justiça}}, o relator do caso no Tribunal de Justiça, desembargador Roberto, decide monocraticamente negar o agravo de instrumento interposto por Cleide, alegando falta de urgência. Cleide interpõe um agravo interno, requerendo que a Câmara Cível reconsidere a decisão. O órgão colegiado, por sua vez, em votação unânime, julga improcedente o agravo interno interposto.\nCom base na situação hipotética, é correto afirmar que Cleide",
            "alternativas": [
              {
                "letra": "a",
                "texto": "não será condenada a pagar multa, uma vez que, para isso, seria necessário que o agravo interno fosse manifestamente inadmissível.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "será condenada a pagar multa no valor de até 10% (dez por cento) sobre o valor atualizado da causa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "será condenada a pagar multa, cujo valor será revertido ao próprio Tribunal de Justiça.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "deverá ser condenada ao pagamento da multa fixada entre 1% e 5% por cento do valor atualizado da causa, que poderá ser paga ao final do processo.",
                "correta": true,
                "glosa": "agravo interno: multa de 1% a 5% (art. 1.021, §4º); sendo Cleide beneficiária da gratuidade da justiça, fará o pagamento {{negrito|ao final}} (exceção do §5º)."
              },
              {
                "letra": "e",
                "texto": "apenas poderá interpor qualquer outro recurso se depositar previamente o valor da multa a ela fixada.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando é o mesmo da Q74 — mas o fato que direciona mudou: agora Cleide é {{negrito|beneficiária da gratuidade da justiça}}.",
            "porquePorAlternativa": {
              "a": "Errada — §4º: a improcedência unânime basta para a multa; não é preciso ser manifestamente inadmissível",
              "b": "Errada — §4º: a multa é de 1% a 5%, não \"até 10%\"",
              "c": "Errada — §4º: a multa é paga ao agravado, não ao Tribunal",
              "d": "Certa — §§4º e 5º: multa de 1% a 5% do valor atualizado da causa; sendo Cleide beneficiária da gratuidade da justiça, fará o pagamento {{negrito|ao final}} (exceção do §5º)",
              "e": "Errada — §5º: o depósito prévio é a regra; o beneficiário de gratuidade {{negrito|não}} precisa depositar previamente — paga ao final."
            }
          }
        ]
      },
      {
        "id": "Q75",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Prefeitura de Paulínia, Analista de Procuradoria, Q43 — Qconcursos Q3775168; gabarito oficial VUNESP: C — \"Mesma banca, outros cargos\"",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q75",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Contra decisão proferida pelo relator, caberá agravo interno para o respectivo órgão colegiado, observadas, quanto ao processamento, as regras do regimento interno do tribunal.\nAcerca do tema, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Na petição de agravo interno, o recorrente deverá impugnar, ainda que de forma genérica, todos fundamentos da decisão agravada.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O agravo será dirigido ao relator, que terá o prazo de 05 (cinco) dias para se retratar.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É vedado ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente o agravo interno.",
                "correta": true,
                "glosa": "agravo interno: é vedado ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente o agravo interno (art. 1.021, §3º)."
              },
              {
                "letra": "d",
                "texto": "Quando o agravo interno for declarado manifestamente inadmissível ou improcedente em votação unânime, o órgão colegiado, em decisão fundamentada, condenará o agravante a pagar ao agravado multa fixada entre cinco e dez por cento do valor atualizado da causa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Eventual multa para o caso de improcedência unânime será paga ao final do processo.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa correta sobre o agravo interno — cada tese deve ser testada contra o art. 1.021.",
            "porquePorAlternativa": {
              "a": "Errada — §1º: o recorrente impugnará {{negrito|especificadamente}} os fundamentos da decisão agravada — não \"ainda que de forma genérica\"",
              "b": "Errada — §2º: o relator intimará o agravado para manifestar-se no prazo de {{negrito|15 dias}}, e só depois, não havendo retratação, levará a julgamento — não há prazo de 5 dias para o relator se retratar",
              "c": "Certa — §3º: é vedado ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente o agravo interno",
              "d": "Errada — §4º: a multa é fixada entre {{negrito|um e cinco por cento}} do valor atualizado da causa — não entre cinco e dez por cento",
              "e": "Errada — §5º: a regra é o {{negrito|depósito prévio}} da multa para interpor outro recurso; o pagamento ao final é exceção para a Fazenda Pública e o beneficiário de gratuidade — o enunciado não traz nenhum dos dois."
            }
          },
          {
            "id": "Q75-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "A {{negrito|Fazenda Pública}} interpôs agravo interno contra decisão proferida pelo relator. O órgão colegiado, em votação unânime, julgou o agravo interno improcedente.\nAcerca do momento do pagamento da multa fixada no agravo interno julgado improcedente em votação unânime, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Na petição de agravo interno, o recorrente deverá impugnar, ainda que de forma genérica, todos fundamentos da decisão agravada.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O agravo será dirigido ao relator, que terá o prazo de 05 (cinco) dias para se retratar.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É vedado ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente o agravo interno.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Quando o agravo interno for declarado manifestamente inadmissível ou improcedente em votação unânime, o órgão colegiado, em decisão fundamentada, condenará o agravante a pagar ao agravado multa fixada entre cinco e dez por cento do valor atualizado da causa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Eventual multa para o caso de improcedência unânime será paga ao final do processo.",
                "correta": true,
                "glosa": "agravo interno: a interposição de outro recurso está condicionada ao depósito prévio da multa, {{negrito|à exceção da Fazenda Pública}} e do beneficiário de gratuidade, que farão o pagamento {{negrito|ao final}} (art. 1.021, §5º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pergunta pelo {{negrito|momento do pagamento da multa}} — e o caso traz a Fazenda Pública como agravante.",
            "porquePorAlternativa": {
              "a": "Errada — §1º: a impugnação deve ser especificada, não genérica",
              "b": "Errada — §2º: o prazo de 15 dias é do agravado para se manifestar, não do relator para se retratar",
              "c": "Errada para o comando — é uma regra verdadeira (§3º: vedação à reprodução dos fundamentos), mas não é a regra sobre o pagamento da multa que o comando pede",
              "d": "Errada — §4º: a multa é de 1% a 5%, não de 5% a 10%",
              "e": "Certa — §5º: a Fazenda Pública (e o beneficiário de gratuidade) faz o pagamento da multa {{negrito|ao final}} — é a exceção ao depósito prévio."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 39,
    "titulo": "Juizados Especiais: partes e comunicação dos atos (Lei 9.099/1995) —",
    "marca": "AMBOS",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 8º",
        "titulo": "Quem pode ser parte",
        "texto": "Art. 8º Não poderão ser partes, no processo instituído por esta Lei, o incapaz, o preso, as pessoas jurídicas de direito público, as empresas públicas da União, a massa falida e o insolvente civil.\n§ 2º O maior de dezoito anos poderá ser autor, independentemente de assistência, inclusive para fins de conciliação.",
        "chaves": "o {{negrito|maior de 18 anos}} pode ser autor independentemente de assistência — 16 anos não basta."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 9º",
        "titulo": "Comparecimento e assistência",
        "texto": "Art. 9º Nas causas de valor até vinte salários mínimos, as partes comparecerão pessoalmente, podendo ser assistidas por advogado; nas de valor superior, a assistência é obrigatória.\n§ 1º Sendo facultativa a assistência, se uma das partes comparecer assistida por advogado, ou se o réu for pessoa jurídica ou firma individual, terá a outra parte, {{negrito|se quiser}}, assistência judiciária prestada por órgão instituído junto ao Juizado Especial, na forma da lei local.\n§ 3º O mandato ao advogado poderá ser verbal, salvo quanto aos poderes especiais.\n§ 4º O réu, sendo pessoa jurídica ou titular de firma individual, poderá ser representado por preposto credenciado, munido de carta de preposição com poderes para transigir, {{negrito|sem haver necessidade de vínculo empregatício}}.",
        "chaves": "a assistência judiciária é facultativa — a outra parte terá assistência {{negrito|se quiser}} (§1º — não \"deverá ter\"). O mandato ao advogado {{negrito|pode ser verbal}}, salvo quanto aos poderes especiais (§3º). O preposto da pessoa jurídica {{negrito|não precisa ter vínculo empregatício}} (§4º)."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 10",
        "titulo": "Intervenção de terceiro",
        "texto": "Art. 10. Não se admitirá, no processo, qualquer forma de intervenção de terceiro nem de assistência. Admitir-se-á o litisconsórcio.",
        "chaves": "{{negrito|não se admite qualquer forma de intervenção de terceiro}} — a denunciação da lide é intervenção de terceiro e, portanto, é vedada no JEC."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "art. 19",
        "titulo": "Intimações",
        "texto": "Art. 19. As intimações serão feitas na forma prevista para citação, ou por qualquer outro meio idôneo de comunicação.\n§ 1º Dos atos praticados na audiência, considerar-se-ão desde logo cientes as partes.\n§ 2º As partes comunicarão ao juízo as mudanças de endereço ocorridas no curso do processo, reputando-se eficazes as intimações enviadas ao local anteriormente indicado, na ausência da comunicação.",
        "chaves": "as intimações serão feitas por {{negrito|qualquer meio idôneo de comunicação}} — não \"preferencialmente\" por correspondência com AR, não \"necessariamente\" por AR. Dos atos praticados em audiência, as partes consideram-se desde logo cientes (§1º)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Maior de dezoito anos pode ser autor sem assistência, intervenção de terceiro é vedada e intimações por qualquer meio idôneo de comunicação."
      }
    ],
    "insight": "No JEC, a banca troca {{negrito|um verbo ou um número por alternativa}}: \"se quiser\" × \"deverá\" (art. 9º, §1º — a assistência judiciária é facultativa); \"sem haver necessidade de vínculo empregatício\" (art. 9º, §4º — o preposto não precisa ter vínculo); \"qualquer forma de intervenção de terceiro\" é {{negrito|vedada}} (art. 10); \"maior de 18 anos\" pode ser autor {{negrito|independentemente de assistência}} (art. 8º, §2º — 16 anos não basta); intimações por {{negrito|qualquer meio idôneo de comunicação}} (art. 19 — não \"preferencialmente\" por AR, não \"necessariamente\" por AR). Se cobrou \"mandato verbal\" → {{negrito|pode ser verbal, salvo quanto aos poderes especiais}} (art. 9º, §3º — Q7, a). Se cobrou \"intimações\" → {{negrito|qualquer meio idôneo, o que inclui meios eletrônicos e virtuais}} (Q77, a).",
    "questoes": [
      {
        "id": "Q76",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q43 — Qconcursos Q3252511; gabarito oficial definitivo, Versão 3: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q76",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Com base nas situações hipotéticas apresentadas a seguir, acerca das partes no Juizado Especial Cível, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Teresa decide propor ação contra Elis por danos morais em razão de uma publicação ofensiva em suas redes sociais. Para tanto, contrata advogado e concede a ele um mandato verbal com poderes gerais.",
                "correta": true,
                "glosa": "partes no JEC: o mandato ao advogado poderá ser verbal, salvo quanto aos poderes especiais (art. 9º, §3º); os poderes concedidos são gerais, não especiais."
              },
              {
                "letra": "b",
                "texto": "Se Raquel propuser ação contra uma pessoa jurídica, deverá ter assistência judiciária prestada por órgão instituído pelo Juizado Especial, na forma da lei local.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Cláudia processa Ricardo por danos materiais após um acidente de carro. Ricardo contesta, alegando que a colisão ocorreu por uma falha mecânica em seu veículo, causada pela fictícia oficina mecânica Boa Vista, que fez a manutenção recente. Ricardo pede a denunciação da lide, solicitando que a oficina seja incluída no processo, já que ela é a responsável pelos danos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Alexandre propôs ação contra a fictícia empresa Flores do Amanhã S.A. perante uma Vara do Juizado Especial Cível da Capital, cobrando indenização por danos morais em razão do atraso na entrega de flores para o seu casamento. A empresa Flores do Amanhã S.A. poderá ser representada por preposto, desde que com vínculo empregatício, munido de carta de preposição com poderes para transigir.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Vinícius, de dezesseis anos, independentemente de assistência, propõe ação contra Manuel, requerendo o cumprimento do contrato firmado para a pintura da sua sala de estudos, sendo possível a conciliação entre as partes.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa correta sobre as partes no JEC — cada situação testa um artigo diferente.",
            "porquePorAlternativa": {
              "a": "Certa — art. 9º, §3º: o mandato ao advogado {{negrito|poderá ser verbal}}, salvo quanto aos poderes especiais; Teresa concedeu mandato verbal com {{negrito|poderes gerais}} — permitido",
              "b": "Errada — art. 9º, §1º: sendo facultativa a assistência, se o réu for pessoa jurídica, terá a outra parte, {{negrito|se quiser}}, assistência judiciária — \"se quiser\", não \"deverá ter\"",
              "c": "Errada — art. 10: {{negrito|não se admitirá qualquer forma de intervenção de terceiro}} no processo do JEC; a denunciação da lide é intervenção de terceiro — vedada",
              "d": "Errada — art. 9º, §4º: o réu pessoa jurídica poderá ser representado por preposto credenciado, munido de carta de preposição com poderes para transigir, {{negrito|sem haver necessidade de vínculo empregatício}} — o vínculo é justamente o elemento trocado",
              "e": "Errada — art. 8º, §2º: o {{negrito|maior de dezoito anos}} poderá ser autor, independentemente de assistência; Vinícius tem 16 anos — não pode."
            }
          }
        ]
      },
      {
        "id": "Q77",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Oficial de Justiça — 15/12/2024, Q46 — Qconcursos Q3253574; gabarito oficial, Versão 1: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q77",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Segundo estabelece a Lei nº 9.099/1995 e com base na jurisprudência dos tribunais superiores no Brasil, nos processos em trâmite nos Juizados Especiais Cíveis, as intimações ocorrerão",
            "alternativas": [
              {
                "letra": "a",
                "texto": "por qualquer meio idôneo de comunicação, o que inclui meios eletrônicos e virtuais.",
                "correta": true,
                "glosa": "intimações no JEC: serão feitas na forma prevista para citação, ou por qualquer outro meio idôneo de comunicação (art. 19)."
              },
              {
                "letra": "b",
                "texto": "preferencialmente por correspondência com aviso de recebimento em mão própria ou de terceiros.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "necessariamente por correspondência com aviso de recebimento em mão própria.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "preferencialmente em audiência considerando-se cientes as partes a partir da sua oitiva.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "preferencialmente na pessoa do seu advogado devidamente constituído para a prática de atos processuais.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede como ocorrem as intimações no JEC.",
            "porquePorAlternativa": {
              "a": "Certa — art. 19: as intimações serão feitas na forma prevista para citação, {{negrito|ou por qualquer outro meio idôneo de comunicação}} — o que inclui meios eletrônicos e virtuais",
              "b": "Errada — a lei não diz \"preferencialmente por correspondência com AR\"; a correspondência com AR é uma das formas previstas para a {{negrito|citação}}, não a forma preferencial das intimações",
              "c": "Errada — a lei não diz \"necessariamente por correspondência com AR em mão própria\"; o art. 19 admite qualquer meio idôneo",
              "d": "Errada — art. 19, §1º: dos atos praticados {{negrito|na audiência}}, as partes consideram-se {{negrito|desde logo cientes}} — não \"preferencialmente em audiência\" nem \"a partir da sua oitiva\"",
              "e": "Errada — o art. 19 não prevê a intimação \"preferencialmente na pessoa do advogado\"; a intimação é da parte, por qualquer meio idôneo."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 40,
    "titulo": "Normas da Corregedoria: correições (Cap. II, arts. 6º–14) —",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 6º",
        "titulo": "Função correcional",
        "texto": "Art. 6º A função correcional será exercida em caráter permanente, mediante correições ordinárias ou extraordinárias e visitas correcionais.\n§ 1º A correição ordinária consiste na fiscalização prevista e efetivada segundo as normas e leis de organização judiciária.\n§ 2º A correição extraordinária consiste na fiscalização excepcional, realizada a qualquer momento e {{negrito|sem prévio anúncio}}, geral ou parcial.\n§ 3º A visita correcional consiste na fiscalização direcionada à verificação da regularidade de funcionamento da unidade, saneamento de irregularidades constatadas em correições ou exame de algum aspecto da regularidade ou continuidade dos serviços.\n§ 4º As atas das correições serão encaminhadas à Corregedoria Geral da Justiça nos prazos de {{negrito|até 60 (sessenta) dias}} após a realização, quando se tratar de correição ordinária, e de {{negrito|até 15 (quinze) dias}} após a realização, quando se tratar de correição extraordinária ou visita correcional.\n§ 5º A correição virtual será implementada de forma gradativa.",
        "chaves": "correição extraordinária = fiscalização excepcional, a qualquer momento e {{negrito|sem}} prévio anúncio (§2º). Atas: ordinária até {{negrito|60 dias}}; extraordinária ou visita correcional até {{negrito|15 dias}} (§4º). A correição virtual está em implementação gradativa (§5º) — não é vedada."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 7º",
        "titulo": "Corregedoria Permanente",
        "texto": "Art. 7º A Corregedoria Permanente será exercida pelo juiz a que a normatividade correcional cometer tal atribuição.\n§ 1º O Corregedor Geral, {{negrito|com aprovação do Conselho Superior da Magistratura}}, poderá, por motivo de {{negrito|interesse público ou conveniência da administração}}, alterar a designação do Corregedor Permanente.\n§ 2º Não havendo alteração no início do ano judiciário, prevalecem as designações do ano anterior.",
        "chaves": "a alteração da designação do Corregedor Permanente depende da {{negrito|aprovação do Conselho Superior da Magistratura}} e de motivo de {{negrito|interesse público ou conveniência da administração}} (§1º) — não de consulta ao Presidente do Tribunal nem do princípio da eficiência."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 8º",
        "titulo": "Correição ordinária anual",
        "texto": "Art. 8º O Juiz Corregedor Permanente efetuará, uma vez por ano, {{negrito|de preferência no mês de dezembro}}, correição ordinária em todas as serventias, repartições e demais estabelecimentos sujeitos à sua fiscalização correcional, lavrando-se o correspondente termo no livro próprio.\n§ 1º A correição ordinária anual será anunciada por edital, afixado no átrio do fórum e publicado no Diário da Justiça Eletrônico, com antecedência mínima de 15 (quinze) dias, comunicada à Ordem dos Advogados do Brasil.\n§ 3º É dispensada a correição ordinária anual para os distritos policiais, prevalecendo, quanto aos estabelecimentos penais, as inspeções mensais.",
        "chaves": "a correição ordinária anual é feita uma vez por ano, {{negrito|de preferência no mês de dezembro}} — não em fevereiro. É anunciada por edital (≥15 dias de antecedência, comunicada à OAB)."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 9º",
        "titulo": "Visita correcional ao assumir",
        "texto": "Art. 9º Em até 30 (trinta) dias depois de assumir a corregedoria permanente em caráter definitivo, o juiz fará visita correcional às unidades sob sua corregedoria.\n§ 1º A visita correcional {{negrito|independe de edital}}, lavrando-se termo sucinto no livro de visitas e correições.\n§ 2º Se assumir a corregedoria permanente a partir do mês de novembro, a correição geral ordinária prescindirá da visita correcional.",
        "chaves": "a visita correcional {{negrito|independe de edital}} (§1º) — não há exigência de comunicação prévia de dia e horário. O termo é sucinto, no livro de visitas e correições."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 10",
        "titulo": "Auxílio do escrivão",
        "texto": "Art. 10. O escrivão auxiliará o Juiz Corregedor Permanente nas diligências correcionais, {{negrito|facultada a nomeação de escrivão \"ad hoc\"}} entre os demais servidores da unidade.",
        "chaves": "a nomeação de escrivão \"ad hoc\" é {{negrito|facultada}} — não vedada."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 11",
        "titulo": "Serventuários à disposição",
        "texto": "Art. 11. Durante os serviços correcionais, todos os funcionários permanecerão à disposição do Corregedor Geral da Justiça, dos Juízes Assessores ou do Juiz Corregedor Permanente.",
        "chaves": "durante os serviços correcionais, {{negrito|todos}} os funcionários permanecem à disposição — a lei não condiciona à anuência do Juiz Titular."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 13",
        "titulo": "Visitas mensais a estabelecimentos de recolhimento",
        "texto": "Art. 13. Os estabelecimentos prisionais e outros destinados ao recolhimento de pessoas serão visitados {{negrito|uma vez por mês}}.\n§ 1º A visita de que trata o caput será realizada pelo Juiz Corregedor Permanente ou por juiz delegado pelo Corregedor Geral da Justiça.\n§ 2º A inspeção mensal será registrada em termo sucinto no Livro de Visitas e Correições.\n§ 3º O Juiz Corregedor Permanente realizará, pessoalmente, as visitas mensais, vedada a atribuição dessa atividade ao juiz que estiver respondendo pela vara por período inferior, ressalvado o caso de afastamento por período igual ou superior a 30 (trinta) dias ou outro motivo relevante comunicado à Corregedoria Geral da Justiça.",
        "chaves": "estabelecimentos prisionais e outros destinados ao recolhimento de pessoas são visitados {{negrito|uma vez por mês}} — visita mensal, registrada em termo sucinto."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Ata da ordinária em sessenta dias, ordinária de preferência em dezembro, extraordinária sem prévio anúncio, visita sem edital e recolhimento com visita mensal."
      }
    ],
    "insight": "Nas correições, a banca troca {{negrito|um número, um mês ou uma palavra por alternativa}}: ata da ordinária em {{negrito|60 dias}} (não 15 — 15 dias é a extraordinária e a visita, art. 6º, §4º); ordinária anual de preferência em {{negrito|dezembro}} (não fevereiro, art. 8º); extraordinária {{negrito|sem}} prévio anúncio (art. 6º, §2º — não \"com\"); visita correcional {{negrito|independe de edital}} (art. 9º, §1º — não há comunicação prévia de dia e horário); escrivão \"ad hoc\" {{negrito|facultada}} a nomeação (art. 10 — não vedada); alteração da designação do Corregedor Permanente com {{negrito|aprovação do CSM}}, por {{negrito|interesse público ou conveniência da administração}} (art. 7º, §1º — não consulta ao Presidente, não princípio da eficiência); estabelecimentos de recolhimento de pessoas com visita {{negrito|mensal}} (art. 13). {{negrito|Marca [ESCREVENTE]:}} a correição (Cap. II, arts. 6º–14) não está na lista de artigos das Normas no edital do Oficial 2026 — só o Cap. I (arts. 1º–4) e o Cap. III em diante.",
    "questoes": [
      {
        "id": "Q78",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q60 — Qconcursos Q3252528; gabarito oficial definitivo, Versão 3: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q78",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "João foi recentemente empossado no cargo de escrevente judiciário e, em conversa com colegas de trabalho, soube que, em breve, o Juiz Corregedor Permanente comparecerá à unidade, para apurar em termos gerais a regularidade das rotinas do cartório e dos serventuários.\nCom base na situação hipotética e no disposto nas Normas da Corregedoria Geral de Justiça, é correto afirmar que caso",
            "alternativas": [
              {
                "letra": "a",
                "texto": "compareça no contexto de uma visita correcional, o Juiz deverá comunicar, previamente, à unidade, o dia e horário, devendo também fazer um relato sucinto no livro de visitas e correições.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "se trate de unidade responsável pelo recolhimento de pessoas, João pode concluir que visitas dessa natureza podem ser realizadas mensalmente.",
                "correta": true,
                "glosa": "correições: os estabelecimentos prisionais e outros destinados ao recolhimento de pessoas serão visitados uma vez por mês (art. 13)."
              },
              {
                "letra": "c",
                "texto": "compareça durante serviços correcionais, todos os serventuários permanecerão à disposição do Juiz Corregedor Permanente, caso haja a anuência do Juiz Titular responsável pela unidade.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o comparecimento aconteça no contexto de uma correição ordinária, o Juiz elaborará uma ata de correição em até 15 dias, em que descreverá todos os eventos relevantes ocorridos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o comparecimento se dê no contexto de um ato correcional, o contato do Juiz Corregedor Permanente com a unidade deve ocorrer preferencialmente de forma presencial, pois são vedadas correições virtuais.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que é correto afirmar sobre a vinda do Juiz Corregedor Permanente — cada alternativa testa um artigo do Cap. II.",
            "porquePorAlternativa": {
              "a": "Errada — art. 9º, §1º: a visita correcional {{negrito|independe de edital}}; não há exigência de comunicação prévia de dia e horário — o que a lei exige é o termo sucinto no livro de visitas e correições",
              "b": "Certa — art. 13: os estabelecimentos prisionais e outros destinados ao recolhimento de pessoas serão visitados {{negrito|uma vez por mês}}",
              "c": "Errada — art. 11: durante os serviços correcionais, {{negrito|todos}} os funcionários permanecerão à disposição do CGJ, dos Juízes Assessores ou do Juiz Corregedor Permanente — a lei não condiciona à anuência do Juiz Titular",
              "d": "Errada — art. 6º, §4º: a ata da correição {{negrito|ordinária}} é encaminhada em até {{negrito|60 dias}} após realizada; 15 dias é o prazo da extraordinária e da visita correcional",
              "e": "Errada — art. 6º, §5º: a correição virtual será implementada de forma gradativa — não é vedada."
            }
          }
        ]
      },
      {
        "id": "Q79",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — 08/09/2024, caderno 001, Versão 3, Q60 — Qconcursos Q3174072; gabarito oficial: Versão 3: B; Versão 1: A",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "Q79",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A respeito da Corregedoria Permanente e das correições, com base nas Normas da Corregedoria Geral de Justiça, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O escrivão auxiliará o Juiz Corregedor Permanente nas diligências correcionais, vedada a nomeação de escrivão \"ad hoc\".",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "As atas das correições serão encaminhadas à Corregedoria Geral da Justiça nos prazos de até 60 dias para a ordinária e até 15 dias para a extraordinária, após realizadas.",
                "correta": true,
                "glosa": "correições: atas em até 60 dias (ordinária) e até 15 dias (extraordinária ou visita correcional), após realizadas (art. 6º, §4º)."
              },
              {
                "letra": "c",
                "texto": "A correição ordinária será realizada uma vez por ano, de preferência no mês de fevereiro, em todas as serventias, repartições e demais estabelecimentos sujeitos à sua fiscalização correcional.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A correição extraordinária consiste em fiscalização excepcional, realizada a qualquer momento e com prévio anúncio, e poderá ser geral ou parcial.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O Corregedor Geral, após consulta ao Presidente do Tribunal de Justiça, visando ao princípio da eficiência e ao interesse da administração, poderá alterar a designação do Corregedor Permanente.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa correta sobre a Corregedoria Permanente e as correições.",
            "porquePorAlternativa": {
              "a": "Errada — art. 10: o escrivão auxiliará o Juiz Corregedor Permanente nas diligências, {{negrito|facultada}} a nomeação de escrivão \"ad hoc\" entre os demais servidores — não vedada",
              "b": "Certa — art. 6º, §4º: as atas serão encaminhadas à CGJ em até {{negrito|60 dias}} após realizada (correição ordinária) e em até {{negrito|15 dias}} após realizada (correição extraordinária ou visita correcional)",
              "c": "Errada — art. 8º: a correição ordinária anual é feita uma vez por ano, {{negrito|de preferência no mês de dezembro}} — não em fevereiro",
              "d": "Errada — art. 6º, §2º: a correição extraordinária é realizada a qualquer momento e {{negrito|sem prévio anúncio}} — não \"com prévio anúncio\"",
              "e": "Errada — art. 7º, §1º: o Corregedor Geral poderá alterar a designação do Corregedor Permanente {{negrito|com aprovação do Conselho Superior da Magistratura}}, por motivo de {{negrito|interesse público ou conveniência da administração}} — não após consulta ao Presidente, nem pelo princípio da eficiência."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 41,
    "titulo": "Lei 10.261/1968: proibições (art. 242) —",
    "marca": "AMBOS",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "Lei 10.261/1968",
        "artigo": "art. 241",
        "titulo": "Deveres do funcionário",
        "texto": "Art. 241. São deveres do funcionário:\nI - ser assíduo e pontual;\nII - cumprir as ordens superiores, representando quando forem manifestamente ilegais;\nIII - desempenhar com zelo e presteza os trabalhos de que for incumbido;\nIV - guardar sigilo sobre os assuntos da repartição e, especialmente, sobre despachos, decisões ou providências;\nV - representar aos superiores sobre todas as irregularidades de que tiver conhecimento no exercício de suas funções;\nVI - tratar com urbanidade os companheiros de serviço e as partes;\nVII - residir no local onde exerce o cargo ou, onde autorizado, em localidade vizinha;\nVIII - providenciar para que esteja sempre em ordem, no assentamento individual, a sua declaração de família;\nIX - zelar pela economia do material do Estado e pela conservação do que for confiado à sua guarda ou utilização;\nX - apresentar-se convenientemente trajado em serviço ou com uniforme determinado, quando for o caso;\nXI - atender prontamente, com preferência sobre qualquer outro serviço, às requisições de papéis, documentos, informações ou providências feitas pelas autoridades judiciárias ou administrativas, para a defesa do Estado, em Juízo;\nXII - cooperar e manter espírito de solidariedade com os companheiros de trabalho;\nXIII - estar em dia com as leis, regulamentos, regimentos, instruções e ordens de serviço que digam respeito às suas funções;\nXIV - proceder na vida pública e privada na forma que dignifique a função pública.\nParágrafo único. O dever de que trata o inciso V deste artigo será considerado cumprido quando o funcionário denunciar a irregularidade diretamente à ouvidoria ou a outro órgão competente para apuração, nos termos da regulamentação.",
        "chaves": "entre os deveres estão desempenhar com {{negrito|zelo e presteza}} os trabalhos (inciso III) e zelar pela economia do material do Estado e pela conservação do que for confiado à sua guarda (inciso IX)."
      },
      {
        "lei": "Lei 10.261/1968",
        "artigo": "art. 242",
        "titulo": "Proibições",
        "texto": "Art. 242. Ao funcionário é proibido:\nI - Revogado;\nII - {{negrito|retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição}};\nIII - entreter-se, durante as horas de trabalho, em palestras, leituras ou outras atividades estranhas ao serviço;\nIV - deixar de comparecer ao serviço sem causa justificada;\nV - tratar de interesses particulares na repartição;\nVI - promover manifestações de apreço ou desapreço dentro da repartição, ou tornar-se solidário com elas;\nVII - {{negrito|exercer comércio entre os companheiros de serviço, promover ou subscrever listas de donativos dentro da repartição}}; e\nVIII - empregar material do serviço público em serviço particular.",
        "chaves": "é proibido {{negrito|retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição}} (inciso II); é proibido {{negrito|promover ou subscrever listas de donativos dentro da repartição}} (inciso VII) — sem exceção para lista em favor de pessoa enferma ou da própria família, e sem exceção por prévia autorização da chefia (a lei não prevê essa exceção); é proibido {{negrito|empregar material do serviço público em serviço particular}} (inciso VIII). O inciso III proíbe \"entreter-se, durante as horas de trabalho, em palestras, leituras ou outras atividades estranhas ao serviço\" — não há na lei uma proibição de \"participar de cursos\" como tal."
      },
      {
        "lei": "Lei 10.261/1968",
        "artigo": "art. 243",
        "titulo": "Outras proibições",
        "texto": "Art. 243. É proibido ainda, ao funcionário:\nI - fazer contratos de natureza comercial e industrial com o Governo, por si, ou como representante de outrem;\nII - participar da gerência ou administração de empresas bancárias ou industriais, ou de sociedades comerciais, que mantenham relações comerciais ou administrativas com o Governo do Estado, sejam por este subvencionadas ou estejam diretamente relacionadas com a finalidade da repartição ou serviço em que esteja lotado;\nIII - requerer ou promover a concessão de privilégios, garantias de juros ou outros favores semelhantes, federais, estaduais ou municipais, exceto privilégio de invenção própria;\nIV - exercer, mesmo fora das horas de trabalho, emprego ou função em empresas, estabelecimentos ou instituições que tenham relações com o Governo, em matéria que se relacione com a finalidade da repartição ou serviço em que esteja lotado;\nV - aceitar representação de Estado estrangeiro, sem autorização do Presidente da República;\nVI - comerciar ou ter parte em sociedades comerciais nas condições mencionadas no item II deste artigo, podendo, em qualquer caso, ser acionista, quotista ou comanditário;\nVII - incitar greves ou a elas aderir, ou praticar atos de sabotagem contra o serviço público;\nVIII - praticar a usura;\nIX - constituir-se procurador de partes ou servir de intermediário perante qualquer repartição pública, exceto quando se tratar de interesse de cônjuge ou parente até segundo grau;\nX - receber estipêndios de firmas fornecedoras ou de entidades fiscalizadas, no País, ou no estrangeiro, mesmo quando estiver em missão referente à compra de material ou fiscalização de qualquer natureza;\nXI - valer-se de sua qualidade de funcionário para desempenhar atividade estranha às funções ou para lograr, direta ou indiretamente, qualquer proveito; e\nXII - fundar sindicato de funcionários ou deles fazer parte.\nParágrafo único. Não está compreendida na proibição dos itens II e VI deste artigo, a participação do funcionário em sociedades em que o Estado seja acionista, bem assim na direção ou gerência de cooperativas e associações de classe, ou como seu sócio.",
        "chaves": "o art. 243 traz outras proibições (contratos com o Governo, gerência de empresas relacionadas, usura, greve, etc.) — nenhuma delas é o caso das duas questões deste par, mas o rol completo está aqui para que nenhuma alternativa traga assunto fora da leitura."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Promover ou subscrever lista de donativos é proibido sempre, e retirar documento sem permissão da autoridade competente também é proibido sempre."
      }
    ],
    "insight": "Nas proibições do Estatuto, a banca troca {{negrito|a exceção que não existe}}: promover ou subscrever lista de donativos dentro da repartição é proibido {{negrito|sempre}} (art. 242, VII) — não há exceção para pessoa enferma, para familiar, nem por autorização da chefia; e {{negrito|subscrever}} a lista também é proibido, não só promovê-la — por isso Adelaide também violou (Q80, a). Retirar documento da repartição sem prévia permissão da autoridade competente é proibido {{negrito|sempre}} (art. 242, II) — levar para casa para terminar o trabalho não é exceção (Q81, d). {{negrito|Marca [AMBOS]:}} a Lei 10.261/1968 está no edital do Oficial 2026 (Direito Administrativo, arts. 241 a 243) e no do Escrevente 2026.",
    "questoes": [
      {
        "id": "Q80",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — 08/09/2024, caderno 001, Versão 3, Q52 — Qconcursos Q3174064; gabarito oficial: Versão 3: A; Versão 1: B",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "Q80",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Policarpo é funcionário público estadual e, com a finalidade de arrecadar fundos para o tratamento médico de uma criança da sua família que está gravemente enferma, teve a iniciativa de promover uma lista de donativos dentro da repartição em que trabalha. Adelaide foi uma das colegas que subscreveu a referida lista. Nessa situação hipotética, segundo o disposto na Lei nº 10.261/68 (Estatuto dos Funcionários Públicos do Estado de São Paulo), é correto afirmar que Policarpo",
            "alternativas": [
              {
                "letra": "a",
                "texto": "e Adelaide violaram o Estatuto, pois ambos praticaram conduta proibida pela Lei.",
                "correta": true,
                "glosa": "proibições: é proibido promover {{negrito|ou subscrever}} listas de donativos dentro da repartição (art. 242, VII)."
              },
              {
                "letra": "b",
                "texto": "e Adelaide não cometeram infração ao Estatuto, se a promoção da lista contou com a prévia e devida autorização da chefia da repartição.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não violou o Estatuto, pois a promoção de lista de donativos em favor de pessoa enferma é permitida pela Lei, baseada no princípio da dignidade humana.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "não violou o Estatuto, pois a promoção de lista de donativos em favor de pessoa enferma, que seja da própria família, é permitida pela Lei.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cometeu uma infração ao promover a lista de donativos, conduta proibida pelo Estatuto, mas Adelaide não cometeu qualquer infração.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que é correto afirmar sobre Policarpo e Adelaide — e o caso traz a lista de donativos dentro da repartição.",
            "porquePorAlternativa": {
              "a": "Certa — art. 242, VII: é proibido {{negrito|exercer comércio entre os companheiros de serviço, promover ou subscrever listas de donativos dentro da repartição}} — Policarpo promoveu e Adelaide subscreveu; ambos praticaram conduta proibida",
              "b": "Errada — o art. 242, VII não prevê exceção por prévia autorização da chefia; a proibição é absoluta dentro da repartição",
              "c": "Errada — o art. 242, VII não prevê exceção para lista em favor de pessoa enferma; o princípio da dignidade humana não cria exceção onde a lei não prevê",
              "d": "Errada — o art. 242, VII não prevê exceção para lista em favor de pessoa enferma da própria família",
              "e": "Errada — o art. 242, VII proíbe {{negrito|promover ou subscrever}} listas de donativos; Adelaide subscreveu — também violou o Estatuto."
            }
          }
        ]
      },
      {
        "id": "Q81",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Oficial de Justiça — 15/12/2024, Q60 — Qconcursos Q3253588; gabarito oficial, Versão 1: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q81",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Abelardo Nogueira é servidor público na Secretaria Estadual de Justiça e Cidadania do Governo do Estado de São Paulo e está cursando o quinto semestre de Direito em renomada faculdade, a qual realiza algumas palestras e cursos on-line, de participação obrigatória dos alunos, em horário que seria de expediente de Abelardo. Como a repartição possui boa conexão com a internet, Abelardo usa o computador e a rede do órgão em que atua para acompanhar as palestras. Ciente de que as suas responsabilidades como estudante não podem comprometer a sua produtividade como servidor público, nos dias em que deixa de executar alguma tarefa em razão dos estudos, costuma levar para a sua casa, sem conhecimento da chefia do setor, os documentos de trabalho necessários para a conclusão das suas tarefas profissionais durante a noite, levando-os novamente à repartição no dia seguinte.\nCom base nessa situação hipotética e no Estatuto dos Funcionários Públicos Civis do Estado de São Paulo (Estatuto), é correto afirmar que:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a conduta do servidor viola o Estatuto, o qual proíbe a participação em cursos não diretamente relacionados às atividades do cargo durante horário de expediente, salvo quando houver expressa autorização da chefia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Abelardo cumpre na íntegra seus deveres profissionais de diligência e de manter-se atualizado em relação aos conhecimentos necessários para a sua função.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não há violação ao Estatuto por Abelardo levar documentos da repartição para sua casa a fim de concluir os trabalhos pendentes, mas há pelo fato de se utilizar de instrumentos da repartição para a realização de atividades acadêmicas.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "há, na conduta de Abelardo, violação da expressa proibição de retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição.",
                "correta": true,
                "glosa": "proibições: é proibido retirar, sem prévia permissão da autoridade competente, qualquer documento ou objeto existente na repartição (art. 242, II); Abelardo levou os documentos para casa sem conhecimento da chefia."
              },
              {
                "letra": "e",
                "texto": "como estudante regularmente matriculado em curso superior, Abelardo tem o direito de utilizar os recursos e materiais da sua repartição para a realização das suas atividades acadêmicas.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o que é correto afirmar sobre a conduta de Abelardo — e o caso traz dois fatos: usar o computador da repartição para as palestras e levar documentos para casa sem conhecimento da chefia.",
            "porquePorAlternativa": {
              "a": "Errada — o Estatuto não proíbe \"a participação em cursos não diretamente relacionados às atividades do cargo\"; o que o art. 242, III proíbe é \"entreter-se, durante as horas de trabalho, em palestras, leituras ou outras atividades estranhas ao serviço\" — a alternativa inventa uma proibição de cursos com exceção por autorização da chefia",
              "b": "Errada — Abelardo não cumpre seus deveres: levar documentos para casa sem permissão viola o art. 242, II",
              "c": "Errada — há violação justamente por levar os documentos para casa (art. 242, II — sem prévia permissão da autoridade competente); o uso dos instrumentos da repartição para atividades acadêmicas é proibido pelo art. 242, VIII (empregar material do serviço público em serviço particular), mas a alternativa inverte o juízo sobre os documentos",
              "d": "Certa — art. 242, II: é proibido retirar, {{negrito|sem prévia permissão da autoridade competente}}, qualquer documento ou objeto existente na repartição — Abelardo levou os documentos para casa {{negrito|sem conhecimento da chefia}}",
              "e": "Errada — não há no Estatuto um \"direito\" de usar os recursos da repartição para atividades acadêmicas; ao contrário, o art. 242, VIII proíbe empregar material do serviço público em serviço particular."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 42,
    "titulo": "Normas da Corregedoria: escrituração (Cap. III, Seção VII, arts. 80–86) —",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 80",
        "titulo": "Requisitos da lavratura",
        "texto": "Art. 80. Na lavratura de atos processuais e termos, serão observados os seguintes requisitos: I - uso de papel branco ou reciclado; II - uso do vernáculo, preferencialmente por meio eletrônico, ou tinta preta ou azul indelével; III - os numerais serão grafados em algarismos e por extenso, quando referentes a valores ou datas; IV - os espaços em branco serão inutilizados; V - as assinaturas serão apostas imediatamente após a lavratura do ato ou termo, identificadas com o nome por extenso do signatário.",
        "chaves": "a lavratura tem requisitos formais (papel, vernáculo, tinta indelével, numerais em algarismos e por extenso, espaços em branco inutilizados, assinaturas logo após a lavratura, com nome por extenso)."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 81",
        "titulo": "O que evitar na escrituração",
        "texto": "Art. 81. Na escrituração, serão evitadas: I - entrelinhas, erros, omissões, emendas, rasuras, borrões ou outros vícios que possam gerar dúvidas; II - anotações de \"sem efeito\"; III - anotações a lápis.\n§ 1º As ressalvas, antes da subscrição do ato ou termo, serão feitas de forma legível e autenticadas pelo subscritor.\n§ 2º Quando estritamente necessárias, as anotações de \"sem efeito\" serão datadas e autenticadas pelo subscritor.",
        "chaves": "as anotações de \"sem efeito\" devem ser {{negrito|evitadas}} — mas, quando estritamente necessárias, {{negrito|podem}} ser feitas, datadas e autenticadas (§2º). Não são \"nunca permitidas\"."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 82",
        "titulo": "Vedações na escrituração",
        "texto": "Art. 82. Na escrituração é vedada:\nI - a utilização de borracha ou raspagem por outro meio mecânico, corretivo, detergente ou outro meio químico;\nII - a assinatura de atos ou termos em branco, total ou parcialmente;\nIII - a utilização de abreviaturas, abreviações, acrônimos, siglas ou símbolos, {{negrito|excetuando-se as formas consagradas pelo Vocabulário Ortográfico da Língua Portuguesa (VOLP) da Academia Brasileira de Letras (ABL), as adotadas por órgãos oficiais e as convencionadas por determinada área do conhecimento humano}};\nIV - {{negrito|a utilização de chancela, ou de qualquer recurso que propicie a reprodução mecânica da assinatura do juiz}}.",
        "chaves": "é vedada a borracha/raspagem/corretivo (inciso I); é vedada a assinatura de atos ou termos em branco (inciso II); as abreviaturas são vedadas {{negrito|em qualquer hipótese? Não}} — o inciso III tem exceções (VOLP/ABL, órgãos oficiais, área do conhecimento); é vedada a chancela ou qualquer recurso de reprodução mecânica da assinatura do juiz (inciso IV)."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 83",
        "titulo": "Clareza e qualificação",
        "texto": "Art. 83. Na escrituração, serão observadas a clareza, a objetividade e a síntese, bem como a qualificação das pessoas, com o nome completo e, quando possível, o número do CPF ou do RG e a filiação; tratando-se de pessoa jurídica, a firma ou denominação social, o número do CNPJ e o endereço da sede.",
        "chaves": "clareza, objetividade e síntese; qualificação das pessoas (nome completo + CPF/RG/filiação; pessoa jurídica: firma/denominação + CNPJ + endereço da sede)."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 84",
        "titulo": "Nome e cargo nos instrumentos",
        "texto": "Art. 84. Os instrumentos de ordens, ofícios e autorizações judiciais, bem como dos demais atos e termos processuais (sentenças, decisões e despachos), conterão, de forma legível, o nome completo, o cargo ou função da autoridade judiciária {{negrito|e dos servidores que os lavrem, confiram e subscrevam}}.\n§ 1º O escrivão certificará a autenticidade da firma do juiz nos alvarás de soltura, mandados e contramandados de prisão e demais documentos que, por sua natureza, exijam essa providência, bem como quando houver dúvida quanto à autenticidade.\n§ 2º Com a assinatura por certificação digital, dispensa-se a certificação de que trata o § 1º deste artigo.",
        "chaves": "os instrumentos conterão o nome completo e o cargo/função da autoridade judiciária {{negrito|e dos servidores}} que os lavrem, confiram e subscrevam — a inclusão da qualificação dos servidores não é \"facultada\", é imposta."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 85",
        "titulo": "Assinatura de mandados, cartas e ofícios",
        "texto": "Art. 85. Os mandados, as cartas postais e os ofícios gerais de comunicação serão assinados pelos escrivães, declarando que o fazem por ordem do juiz.\n§ 1º A subscrição do juiz será obrigatória quando: I - a lei ou estas Normas o exigirem; II - houver determinação de desconto de pensão alimentícia; III - os documentos forem dirigidos a autoridades.\n§ 2º A emissão de cartas postais {{negrito|independerá da assinatura}} do escrivão ou dos escreventes, desde que conste do documento o nome e o cargo do funcionário emitente, inexista determinação do juiz em contrário, não se enquadre nas hipóteses do § 1º deste artigo e seja observado o disposto no art. 94, parágrafo único.",
        "chaves": "a subscrição do juiz é obrigatória quando houver determinação de {{negrito|desconto de pensão alimentícia}} (§1º, II) — o ofício de desconto de pensão não pode ser assinado pelos escrivães. A emissão de cartas postais {{negrito|independerá}} da assinatura do escrivão ou dos escreventes (§2º) — não \"depende\"."
      },
      {
        "lei": "Normas da Corregedoria Geral de Justiça, Tomo I",
        "artigo": "art. 86",
        "titulo": "Escrituração informatizada",
        "texto": "Art. 86. As regras de escrituração em meio físico aplicam-se, no que couber, à escrituração no sistema informatizado.",
        "chaves": "as regras de escrituração em meio físico valem, no que couber, para o sistema informatizado."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Abreviaturas vedadas, exceto VOLP e ABL, órgãos oficiais e área do conhecimento; chancela vedada e ofício de pensão alimentícia exige a subscrição do juiz."
      }
    ],
    "insight": "Na escrituração, a banca troca {{negrito|a exceção e o verbo por alternativa}}: abreviaturas são vedadas, {{negrito|exceto}} VOLP/ABL, órgãos oficiais e área do conhecimento (art. 82, III — não \"em qualquer hipótese\"); chancela e reprodução mecânica da assinatura do juiz são {{negrito|vedadas}} (art. 82, IV — Q13, d); ofício de desconto de pensão alimentícia exige a {{negrito|subscrição do juiz}} (art. 85, §1º, II — não pode ser assinado pelos escrivães); cartas postais {{negrito|independem}} da assinatura do escrivão (art. 85, §2º — não \"dependem\"); os instrumentos conterão o nome e o cargo da autoridade {{negrito|e dos servidores}} (art. 84 — não é \"facultada\" a inclusão). {{negrito|Marca [ESCREVENTE]:}} os arts. 80–86 não estão na lista de artigos das Normas no edital do Oficial 2026.",
    "questoes": [
      {
        "id": "Q82",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q61 — Qconcursos Q3252529; gabarito oficial definitivo, Versão 3: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q82",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A respeito da atividade de escrituração, com base nas Normas da Corregedoria Geral de Justiça, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Na escrituração é vedada, em qualquer hipótese, a utilização de abreviaturas, abreviações, acrônimos, siglas ou símbolos, bem como a assinatura de atos ou termos em branco, total ou parcialmente.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O Ofício que contenha a determinação para o desconto de pensão alimentícia poderá ser assinado pelos escrivães.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A emissão de cartas postais, expedidas de forma física ou eletrônica, depende da assinatura do escrivão ou dos escreventes e de que no documento conste o nome e o cargo do funcionário signatário.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Na escrituração de atos processuais é vedada a utilização de chancela ou de qualquer recurso que propicie a reprodução mecânica da assinatura do juiz.",
                "correta": true,
                "glosa": "escrituração: é vedada a utilização de chancela, ou de qualquer recurso que propicie a reprodução mecânica da assinatura do juiz (art. 82, IV)."
              },
              {
                "letra": "e",
                "texto": "Os instrumentos de ordens, ofícios e autorizações judiciais, bem como dos demais atos e termos processuais (sentenças, decisões e despachos), conterão, de forma legível, o nome completo, o cargo ou função da autoridade judiciária, facultada a inclusão da qualificação dos servidores que os lavrem, confiram e subscrevam.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa correta sobre a escrituração — cada alternativa testa um artigo da Seção VII.",
            "porquePorAlternativa": {
              "a": "Errada — art. 82, III: a vedação às abreviaturas, abreviações, acrônimos, siglas ou símbolos {{negrito|não}} é \"em qualquer hipótese\" — excetuam-se as formas consagradas pelo VOLP/ABL, as adotadas por órgãos oficiais e as convencionadas por determinada área do conhecimento",
              "b": "Errada — art. 85, §1º, II: a subscrição do juiz é {{negrito|obrigatória}} quando houver determinação de desconto de pensão alimentícia — o ofício não pode ser assinado pelos escrivães",
              "c": "Errada — art. 85, §2º: a emissão de cartas postais {{negrito|independerá}} da assinatura do escrivão ou dos escreventes, desde que conste o nome e o cargo do funcionário emitente — não \"depende\"",
              "d": "Certa — art. 82, IV: na escrituração é vedada a utilização de chancela, ou de qualquer recurso que propicie a reprodução mecânica da assinatura do juiz",
              "e": "Errada — art. 84: os instrumentos conterão o nome completo, o cargo ou função da autoridade judiciária {{negrito|e dos servidores}} que os lavrem, confiram e subscrevam — a inclusão da qualificação dos servidores não é \"facultada\", é imposta."
            }
          }
        ]
      },
      {
        "id": "V-Q82",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q82, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q82",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A respeito da atividade de escrituração, com base nas Normas da Corregedoria Geral de Justiça, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Na escrituração é vedada a utilização de borracha ou raspagem por outro meio mecânico, bem como o uso de corretivo, detergente ou outro meio químico de correção.",
                "correta": true,
                "glosa": "escrituração: é vedada a utilização de borracha ou raspagem por outro meio mecânico, corretivo, detergente ou outro meio químico (art. 82, I)."
              },
              {
                "letra": "b",
                "texto": "Na escrituração, serão evitadas as anotações de \"sem efeito\", que nunca poderão ser feitas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Na escrituração, é permitida a assinatura de atos ou termos em branco, desde que o juiz autorize.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os instrumentos de ordens, ofícios e autorizações judiciais conterão o nome completo e o cargo da autoridade judiciária, sendo vedada a inclusão da qualificação dos servidores que os lavrem, confiram e subscrevam.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A emissão de cartas postais depende da assinatura do juiz, em todos os casos.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando é o mesmo da Q82, mas o tema agora é outro inciso do art. 82.",
            "porquePorAlternativa": {
              "a": "Certa — art. 82, I: na escrituração é vedada a utilização de borracha ou raspagem por outro meio mecânico, corretivo, detergente ou outro meio químico",
              "b": "Errada — art. 81, II e §2º: as anotações de \"sem efeito\" devem ser evitadas, mas, quando estritamente necessárias, {{negrito|podem}} ser feitas, datadas e autenticadas — não \"nunca poderão ser feitas\"",
              "c": "Errada — art. 82, II: é vedada a assinatura de atos ou termos em branco, total ou parcialmente — a lei não prevê exceção por autorização do juiz",
              "d": "Errada — art. 84: os instrumentos conterão o nome completo e o cargo da autoridade judiciária {{negrito|e dos servidores}} que os lavrem, confiram e subscrevam — a inclusão não é vedada, é imposta",
              "e": "Errada — art. 85, §1º: a subscrição do juiz é obrigatória apenas nos casos listados (lei ou Normas exigirem, desconto de pensão alimentícia, documentos dirigidos a autoridades); e o §2º diz que a emissão de cartas postais {{negrito|independerá}} da assinatura do escrivão ou dos escreventes — não há exigência de assinatura do juiz \"em todos os casos\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 43,
    "titulo": "Res. TJSP 963/2025 (eproc) —",
    "marca": "ESCREVENTE",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "Res. TJSP 963/2025",
        "artigo": "art. 9º",
        "titulo": "Implantação gradativa",
        "texto": "Art. 9º A implantação do sistema eproc e a migração de processos do sistema legado serão realizadas de forma gradativa, por competências, em unidades judiciárias previamente definidas, conforme cronograma divulgado pela Presidência.",
        "chaves": "a implantação do eproc e a migração são {{negrito|gradativas}}, por competências, em unidades previamente definidas, conforme cronograma da Presidência."
      },
      {
        "lei": "Res. TJSP 963/2025",
        "artigo": "art. 10",
        "titulo": "Novos processos no eproc",
        "texto": "Art. 10. Implantado o sistema eproc em determinada competência de uma unidade judiciária, o ajuizamento de novos processos nessa competência será admitido {{negrito|exclusivamente por meio do eproc}}.\n§ 1º Os processos em tramitação no sistema eproc somente admitirão o protocolo de petições intermediárias, incidentes e recursos por meio do próprio sistema.\n§ 2º O cumprimento definitivo de sentença no sistema eproc será iniciado por petição inicial autônoma, observada a classe processual \"Cumprimento de Sentença\", que será vinculado ao principal, quando tramitar na mesma unidade.",
        "chaves": "implantado o eproc na competência, os novos processos entram {{negrito|exclusivamente}} pelo eproc — não há opção pelo sistema legado. O cumprimento definitivo de sentença no eproc é iniciado por petição inicial autônoma, classe \"Cumprimento de Sentença\" (§2º)."
      },
      {
        "lei": "Res. TJSP 963/2025",
        "artigo": "art. 11",
        "titulo": "Processos anteriores à implantação",
        "texto": "Art. 11. Os processos ajuizados antes da implantação do sistema eproc, bem como os recursos, incidentes e processos dependentes ou conexos, {{negrito|continuarão tramitando no sistema legado até o seu encerramento}}, ressalvada a hipótese de migração.\n§ 1º Os processos que tramitam no sistema legado somente admitirão o protocolo de petições intermediárias, incidentes e recursos pelo próprio sistema, salvo disposição em contrário regulamentada pela Presidência.\n§ 2º O cumprimento definitivo de sentença oriundo de processo que tramitou no sistema legado deverá ser iniciado {{negrito|nesse mesmo sistema}}, até que seja disponibilizada, no eproc, a funcionalidade específica para essa finalidade, conforme regulamentação própria.",
        "chaves": "os processos ajuizados antes da implantação {{negrito|continuam no sistema legado até o encerramento}}, ressalvada a migração — não são migrados de imediato. O cumprimento definitivo de sentença oriundo do legado é iniciado {{negrito|no próprio legado}} (§2º) — não no eproc."
      },
      {
        "lei": "Res. TJSP 963/2025",
        "artigo": "art. 12",
        "titulo": "Migração",
        "texto": "Art. 12. A migração de processos do sistema legado para o sistema eproc observará os procedimentos e regramentos estabelecidos em ato conjunto da Presidência e da Corregedoria.",
        "chaves": "a migração segue procedimentos de ato conjunto da Presidência e da Corregedoria — não é feita pelas partes, que não transmitem os arquivos."
      },
      {
        "lei": "Res. TJSP 963/2025",
        "artigo": "art. 13",
        "titulo": "Remessa entre unidades",
        "texto": "Art. 13. Ato próprio da Presidência regulamentará a remessa de autos entre unidades judiciais, nos casos de incompetência, em que os autos devam ser remetidos a outro juízo ou instância que não disponha de sistema compatível.",
        "chaves": "a remessa de autos entre unidades (incompetência, sistema incompatível) é regulamentada por ato próprio da Presidência."
      },
      {
        "lei": "Res. TJSP 963/2025",
        "artigo": "art. 14",
        "titulo": "Responsabilidade do peticionante",
        "texto": "Art. 14. A identificação do sistema processual correto e a prática do respectivo ato processual competem {{negrito|exclusivamente ao peticionante}}, sob pena de não produção dos respectivos efeitos jurídicos.",
        "chaves": "identificar o sistema correto e praticar o ato compete {{negrito|exclusivamente ao peticionante}} — não à Secretaria — sob pena de não produção dos efeitos jurídicos."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Processos anteriores continuam no legado até o encerramento, novos entram exclusivamente pelo eproc e identificar o sistema correto compete exclusivamente ao peticionante."
      }
    ],
    "insight": "No eproc, a banca troca {{negrito|o sistema e o prazo por alternativa}}: processos anteriores à implantação {{negrito|continuam no legado até o encerramento}}, ressalvada a migração (art. 11 — Q14, e); novos processos, implantado o eproc, entram {{negrito|exclusivamente}} pelo eproc (art. 10 — não há 60 dias de convivência); cumprimento definitivo de sentença {{negrito|no eproc}} é por petição inicial autônoma, classe \"Cumprimento de Sentença\" (art. 10, §2º), e {{negrito|oriundo do legado}} é iniciado no próprio legado (art. 11, §2º); a migração segue ato conjunto da Presidência e da Corregedoria (art. 12 — não é feita pelas partes); identificar o sistema correto compete {{negrito|exclusivamente ao peticionante}} (art. 14 — não à Secretaria). {{negrito|Marca [ESCREVENTE]:}} a Res. 963/2025 não está no item 7 (Legislação Especial) do edital do Oficial 2026.",
    "questoes": [
      {
        "id": "Q83",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ SP, Escrevente Técnico Judiciário — 07/12/2025, Q42; gabarito oficial VUNESP, Versão 1: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q83",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "O juiz diretor de uma Comarca reuniu os servidores para informar sobre a implantação do sistema eproc na unidade. Fabiana, escrevente técnica judiciária, atenderá o público externo. Com base na Resolução nº 963/2025 do Tribunal de Justiça de São Paulo, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o protocolo de petição em sistema equivocado não produz prejuízo; a Secretaria intimará o peticionante para regularizar em 05 dias.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "as ações poderão ser propostas no eproc e no esaj por 60 dias, findo o qual somente o eproc será admitido.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "os processos no esaj serão migrados, devendo as partes transmitir os arquivos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o cumprimento definitivo de sentença oriundo do sistema legado deverá ser iniciado no eproc, por petição inicial autônoma com cópia integral.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "os processos ajuizados antes da implantação do eproc, bem como recursos, incidentes e processos dependentes ou conexos, continuarão tramitando no sistema legado até o seu encerramento, ressalvada a hipótese de migração.",
                "correta": true,
                "glosa": "eproc: os processos ajuizados antes da implantação do sistema eproc, bem como os recursos, incidentes e processos dependentes ou conexos, continuarão tramitando no sistema legado até o seu encerramento, ressalvada a hipótese de migração (art. 11, caput)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que é correto afirmar sobre o eproc — cada alternativa testa um artigo da Res. 963/2025.",
            "porquePorAlternativa": {
              "a": "Errada — art. 14: a identificação do sistema processual correto e a prática do respectivo ato competem {{negrito|exclusivamente ao peticionante}}, sob pena de não produção dos efeitos jurídicos — não há intimação da Secretaria para regularizar em 5 dias",
              "b": "Errada — art. 10: implantado o eproc em determinada competência, o ajuizamento de novos processos será admitido {{negrito|exclusivamente}} por meio do eproc — não há prazo de 60 dias de convivência com o esaj",
              "c": "Errada — art. 12: a migração observará os procedimentos de ato conjunto da Presidência e da Corregedoria — não cabe às partes transmitir os arquivos",
              "d": "Errada — art. 11, §2º: o cumprimento definitivo de sentença oriundo de processo que tramitou no sistema legado deverá ser iniciado {{negrito|nesse mesmo sistema}} (o legado), até que seja disponibilizada no eproc a funcionalidade específica — não no eproc",
              "e": "Certa — art. 11, caput: os processos ajuizados antes da implantação do eproc, bem como os recursos, incidentes e processos dependentes ou conexos, continuarão tramitando no sistema legado até o seu encerramento, ressalvada a hipótese de migração."
            }
          }
        ]
      },
      {
        "id": "V-Q83",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q83, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q83",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "O juiz diretor de uma Comarca reuniu os servidores para informar sobre a implantação do sistema eproc na unidade. Fabiana, escrevente técnica judiciária, atenderá o público externo. Com base na Resolução nº 963/2025 do Tribunal de Justiça de São Paulo, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o cumprimento definitivo de sentença no sistema eproc será iniciado por petição inicial autônoma, observada a classe processual \"Cumprimento de Sentença\".",
                "correta": true,
                "glosa": "eproc: o cumprimento definitivo de sentença no sistema eproc será iniciado por petição inicial autônoma, observada a classe processual \"Cumprimento de Sentença\" (art. 10, §2º)."
              },
              {
                "letra": "b",
                "texto": "implantado o eproc em determinada competência, o ajuizamento de novos processos nessa competência poderá ser feito pelo eproc ou pelo sistema legado, à escolha da parte.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a identificação do sistema processual correto e a prática do respectivo ato processual competem à Secretaria da Vara, sob pena de nulidade do ato.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a migração de processos do sistema legado para o eproc será feita pelas partes, que deverão transmitir os arquivos do processo para o novo sistema.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "os processos ajuizados antes da implantação do eproc serão imediatamente migrados para o eproc, sem exceção.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando é o mesmo da Q83, mas o tema agora é o cumprimento de sentença no eproc.",
            "porquePorAlternativa": {
              "a": "Certa — art. 10, §2º: o cumprimento definitivo de sentença no sistema eproc será iniciado por petição inicial autônoma, observada a classe processual \"Cumprimento de Sentença\", que será vinculado ao principal, quando tramitar na mesma unidade",
              "b": "Errada — art. 10, caput: implantado o eproc, o ajuizamento de novos processos será admitido {{negrito|exclusivamente}} por meio do eproc — não há escolha da parte",
              "c": "Errada — art. 14: a identificação do sistema correto e a prática do ato competem {{negrito|exclusivamente ao peticionante}}, sob pena de não produção dos efeitos jurídicos — não à Secretaria, nem sob pena de nulidade",
              "d": "Errada — art. 12: a migração observará os procedimentos de ato conjunto da Presidência e da Corregedoria — não é feita pelas partes",
              "e": "Errada — art. 11, caput: os processos ajuizados antes da implantação {{negrito|continuarão tramitando no sistema legado até o seu encerramento}}, ressalvada a hipótese de migração — não são migrados imediatamente."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 44,
    "titulo": "PcD: atendimento prioritário (arts. 9º e 11) —",
    "marca": "AMBOS",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 9º",
        "titulo": "Atendimento prioritário",
        "texto": "Art. 9º A pessoa com deficiência tem direito a receber atendimento prioritário, sobretudo com a finalidade de:\nI - proteção e socorro em quaisquer circunstâncias;\nII - atendimento em todas as instituições e serviços de atendimento ao público;\nIII - disponibilização de recursos, tanto humanos quanto tecnológicos, que garantam atendimento em igualdade de condições com as demais pessoas;\nIV - disponibilização de pontos de parada, estações e terminais acessíveis de transporte coletivo de passageiros e garantia de segurança no embarque e no desembarque;\nV - acesso a informações e disponibilização de recursos de comunicação acessíveis;\nVI - recebimento de restituição de imposto de renda;\nVII - tramitação processual e procedimentos judiciais e administrativos em que for parte ou interessada, em todos os atos e diligências.\n§ 1º Os direitos previstos neste artigo são extensivos ao acompanhante da pessoa com deficiência ou ao seu atendente pessoal, {{negrito|exceto quanto ao disposto nos incisos VI e VII}} deste artigo.\n§ 2º Nos serviços de emergência públicos e privados, a prioridade conferida por esta Lei é condicionada aos protocolos de atendimento médico.",
        "chaves": "a pessoa com deficiência tem atendimento prioritário (inciso II) {{negrito|e}} prioridade na tramitação processual (inciso VII). O acompanhante tem os mesmos direitos, {{negrito|exceto}} a restituição de IR (inciso VI) e a prioridade processual (inciso VII) — §1º."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 2º-A",
        "titulo": "Cordão de girassóis",
        "texto": "Art. 2º-A. É instituído o cordão de fita com desenhos de girassóis como símbolo nacional de identificação de pessoas com deficiências ocultas.\n§ 1º O uso do símbolo de que trata o caput deste artigo é {{negrito|opcional}}, e sua ausência não prejudica o exercício de direitos e garantias previstos em lei.\n§ 2º A utilização do símbolo de que trata o caput deste artigo {{negrito|não dispensa a apresentação de documento comprobatório da deficiência, caso seja solicitado}} pelo atendente ou pela autoridade competente.",
        "chaves": "o cordão de girassóis é {{negrito|opcional}}; sua ausência não prejudica o exercício de direitos (§1º); e o seu uso {{negrito|não dispensa}} o documento comprobatório da deficiência, caso solicitado (§2º) — o funcionário {{negrito|pode}} exigir o documento."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 11",
        "titulo": "Intervenção, tratamento e institucionalização forçados",
        "texto": "Art. 11. A pessoa com deficiência {{negrito|não poderá ser obrigada}} a se submeter a intervenção clínica ou cirúrgica, a tratamento ou a institucionalização forçada.\nParágrafo único. O consentimento da pessoa com deficiência em situação de curatela {{negrito|poderá ser suprido}}, na forma da lei.",
        "chaves": "a pessoa com deficiência não pode ser obrigada a intervenção, tratamento ou institucionalização forçada — sem exceção por \"meio mais benéfico para a sua saúde\". O consentimento em situação de curatela {{negrito|poderá}} ser suprido, na forma da lei (parágrafo único) — não \"não poderá\"."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 12",
        "titulo": "Consentimento prévio, livre e esclarecido",
        "texto": "Art. 12. O consentimento prévio, livre e esclarecido da pessoa com deficiência é {{negrito|indispensável}} para a realização de tratamento, procedimento, hospitalização e {{negrito|pesquisa científica}}.\n§ 1º Em caso de pessoa com deficiência em situação de curatela, deve ser assegurada sua participação, no maior grau possível, para a obtenção de consentimento.\n§ 2º A pesquisa científica envolvendo pessoa com deficiência em situação de tutela ou de curatela deve ser realizada, {{negrito|em caráter excepcional}}, apenas quando houver indícios de benefício direto para sua saúde ou para a saúde de outras pessoas com deficiência e desde que não haja outra opção de pesquisa de eficácia comparável com participantes não tutelados ou curatelados.",
        "chaves": "o consentimento é indispensável, entre outros, para a pesquisa científica (caput). A pesquisa com pessoa em tutela ou curatela não é vedada — é {{negrito|excepcional}}, apenas com indícios de benefício direto e sem outra opção de pesquisa (§2º)."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 13",
        "titulo": "Atendimento sem consentimento",
        "texto": "Art. 13. A pessoa com deficiência {{negrito|somente será atendida sem seu consentimento}} prévio, livre e esclarecido {{negrito|em casos de risco de morte e de emergência em saúde}}, resguardado seu superior interesse e adotadas as salvaguardas legais cabíveis.",
        "chaves": "a pessoa com deficiência {{negrito|somente}} será atendida sem consentimento em casos de risco de morte e de emergência em saúde — a emergência é justamente o caso em que o atendimento sem consentimento é permitido, não proibido."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Atendimento prioritário e prioridade processual são da pessoa com deficiência; o acompanhante tem o atendimento, mas não a prioridade nem a restituição; o cordão é opcional e o consentimento é indispensável."
      }
    ],
    "insight": "No atendimento prioritário, a banca troca {{negrito|quem tem o direito e o verbo por alternativa}}: a pessoa com deficiência tem atendimento prioritário {{negrito|e}} prioridade processual (art. 9º, II e VII); o acompanhante tem o atendimento prioritário, {{negrito|mas não}} a prioridade processual nem a restituição de IR (art. 9º, §1º — exclui os incisos VI e VII); o funcionário {{negrito|pode}} exigir o documento comprobatório (art. 2º-A, §2º — o cordão não dispensa o documento); o cordão de girassóis é {{negrito|opcional}} (art. 2º-A, §1º). No direito à vida: o consentimento é {{negrito|indispensável}}, entre outros, para a pesquisa científica (art. 12, caput); a pesquisa com pessoa em tutela/curatela não é vedada — é {{negrito|excepcional}} (art. 12, §2º); o consentimento em curatela {{negrito|poderá}} ser suprido (art. 11, parágrafo único); a pessoa com deficiência {{negrito|não poderá}} ser obrigada a intervenção (art. 11); e {{negrito|somente}} será atendida sem consentimento em risco de morte e emergência em saúde (art. 13).",
    "questoes": [
      {
        "id": "Q84",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q69 — Qconcursos Q3252537; gabarito oficial definitivo, Versão 3: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q84",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Simplício, que é pessoa com deficiência, e Maria Auxiliadora, sua regular acompanhante, que lhe ajuda em suas tarefas, compareceram ao Cartório de uma Vara Judicial e solicitaram atendimento prioritário para eles, querendo saber, ainda, se teriam direito à prioridade na tramitação de ações judiciais, como autores, que ambos acabaram de ajuizar naquele Fórum.\nNesse sentido, com base nesses fatos, e tendo em vista o disposto na Lei nº 13.146/2015, é correto afirmar que Simplício tem direito ao atendimento prioritário,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "bem como à prioridade processual, podendo o funcionário exigir documento comprobatório da deficiência, tendo Maria direito ao atendimento prioritário, mas não à prioridade processual.",
                "correta": true,
                "glosa": "atendimento prioritário: Simplício tem atendimento prioritário (art. 9º, II) e prioridade processual (art. 9º, VII); o funcionário pode exigir o documento comprobatório (art. 2º-A, §2º); Maria, acompanhante, tem o atendimento prioritário, mas não a prioridade processual (art. 9º, §1º)."
              },
              {
                "letra": "b",
                "texto": "bem como à prioridade processual, mas o funcionário do Cartório pode exigir o documento comprobatório da sua deficiência, e Maria não tem direito ao atendimento prioritário nem à prioridade processual.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "mas não à prioridade processual, não podendo o funcionário exigir documento de identificação da deficiência, e Maria tem direito ao atendimento prioritário e, também, à prioridade processual.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "bem como à prioridade processual, podendo o funcionário exigir o documento de identificação da deficiência, tendo Maria direito ao atendimento prioritário e à prioridade processual.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "mas não à prioridade processual, não podendo o funcionário exigir documento de identificação da deficiência, desde que Simplício esteja usando o cordão identificador previsto na Lei, não tendo Maria direito a qualquer tipo de prioridade.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que é correto afirmar sobre Simplício {{negrito|e}} Maria — cada alternativa combina três elementos (prioridade de Simplício, exigência do documento, direitos de Maria).",
            "porquePorAlternativa": {
              "a": "Certa — art. 9º, II e VII: Simplício tem atendimento prioritário e prioridade na tramitação processual; art. 2º-A, §2º: o uso do cordão não dispensa o documento comprobatório, caso solicitado — o funcionário pode exigir; art. 9º, §1º: os direitos são extensivos ao acompanhante, {{negrito|exceto}} os incisos VI e VII — Maria tem o atendimento prioritário, mas não a prioridade processual",
              "b": "Errada — art. 9º, §1º: Maria, como acompanhante, tem direito ao atendimento prioritário (só não tem a prioridade processual, inciso VII); a alternativa tira dela até o atendimento prioritário",
              "c": "Errada — art. 9º, VII: Simplício {{negrito|tem}} direito à prioridade processual; art. 2º-A, §2º: o funcionário {{negrito|pode}} exigir o documento comprobatório; e Maria {{negrito|não}} tem prioridade processual (§1º)",
              "d": "Errada — art. 9º, §1º: Maria tem o atendimento prioritário, mas {{negrito|não}} a prioridade processual (inciso VII, excluído para o acompanhante)",
              "e": "Errada — art. 9º, VII: Simplício {{negrito|tem}} prioridade processual; art. 2º-A, §1º: o cordão é {{negrito|opcional}} e sua ausência não prejudica o exercício de direitos — o cordão não é condição para o atendimento prioritário; e Maria {{negrito|tem}} direito ao atendimento prioritário (§1º)."
            }
          }
        ]
      },
      {
        "id": "Q85",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Capital, Q70 — Qconcursos Q3252538; gabarito oficial definitivo, Versão 3: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q85",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Considerando o disposto na Lei nº 13.146/2015, assinale a alternativa correta no tocante ao direito à vida.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "É vedada a realização de pesquisa científica envolvendo pessoa com deficiência em situação de tutela ou curatela.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O consentimento da pessoa com deficiência em situação de curatela, para fins de tratamento médico, não poderá ser suprido.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O consentimento prévio, livre e esclarecido da pessoa com deficiência é indispensável, entre outros casos, para a realização de pesquisa científica.",
                "correta": true,
                "glosa": "direito à vida: o consentimento prévio, livre e esclarecido é indispensável para a realização de tratamento, procedimento, hospitalização e pesquisa científica (art. 12, caput)."
              },
              {
                "letra": "d",
                "texto": "A pessoa com deficiência poderá ser obrigada a se submeter à intervenção cirúrgica, quando provado que ela será o meio mais benéfico para a sua saúde.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A pessoa com deficiência não será atendida sem seu consentimento prévio, livre e esclarecido, ainda que se trate de emergência em saúde.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa correta sobre o direito à vida — cada alternativa é um artigo com {{negrito|uma palavra trocada}}.",
            "porquePorAlternativa": {
              "a": "Errada — art. 12, §2º: a pesquisa científica com pessoa em tutela ou curatela não é vedada — deve ser realizada {{negrito|em caráter excepcional}}, apenas quando houver indícios de benefício direto e não houver outra opção de pesquisa",
              "b": "Errada — art. 11, parágrafo único: o consentimento da pessoa com deficiência em situação de curatela {{negrito|poderá ser suprido}}, na forma da lei — não \"não poderá\"",
              "c": "Certa — art. 12, caput: o consentimento prévio, livre e esclarecido é indispensável para a realização de tratamento, procedimento, hospitalização e pesquisa científica",
              "d": "Errada — art. 11: a pessoa com deficiência {{negrito|não poderá ser obrigada}} a se submeter a intervenção clínica ou cirúrgica, a tratamento ou a institucionalização forçada — não há exceção por \"meio mais benéfico para a sua saúde\"",
              "e": "Errada — art. 13: a pessoa com deficiência {{negrito|somente será atendida sem seu consentimento}} em casos de risco de morte e de emergência em saúde — a emergência é justamente o caso em que o atendimento sem consentimento é permitido, não proibido."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 45,
    "titulo": "PcD: avaliação biopsicossocial (art. 2º) —",
    "marca": "AMBOS",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Civil, Legislação Interna e Estatuto da Pessoa com Deficiência",
    "leitura": [
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 2º",
        "titulo": "Pessoa com deficiência e avaliação biopsicossocial",
        "texto": "Art. 2º Considera-se pessoa com deficiência aquela que tem impedimento de longo prazo de natureza {{negrito|física, mental, intelectual ou sensorial}}, o qual, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas.\n§ 1º A avaliação da deficiência, quando necessária, será {{negrito|biopsicossocial}}, realizada por equipe multiprofissional e interdisciplinar e considerará:\nI - os impedimentos nas funções e nas estruturas do corpo;\nII - os fatores socioambientais, psicológicos e pessoais;\nIII - a limitação no desempenho de atividades; e\nIV - a restrição de participação.\n§ 2º O Poder Executivo criará instrumentos para avaliação da deficiência.\n§ 3º O exame médico-pericial componente da avaliação biopsicossocial da deficiência de que trata o § 1º deste artigo {{negrito|poderá ser realizado com o uso de tecnologia de telemedicina ou por análise documental}} conforme situações e requisitos definidos em regulamento.",
        "chaves": "pessoa com deficiência = impedimento de longo prazo de natureza física, mental, intelectual {{negrito|ou sensorial}} — os sensoriais se incluem. A avaliação, quando necessária, é {{negrito|biopsicossocial}}, por equipe multiprofissional e interdisciplinar, e considera {{negrito|quatro}} fatores (impedimentos; fatores socioambientais, psicológicos e pessoais; limitação no desempenho de atividades; restrição de participação) — não \"exclusivamente\" dois. O exame médico-pericial {{negrito|pode}} ser por telemedicina ou análise documental (§3º) — não é exigido presencial."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 2º-A",
        "titulo": "Cordão de girassóis",
        "texto": "Art. 2º-A. É instituído o {{negrito|cordão de fita com desenhos de girassóis}} como símbolo nacional de identificação de pessoas com deficiências ocultas.\n§ 1º O uso do símbolo de que trata o caput deste artigo é {{negrito|opcional}}, e sua ausência não prejudica o exercício de direitos e garantias previstos em lei.\n§ 2º A utilização do símbolo de que trata o caput deste artigo não dispensa a apresentação de documento comprobatório da deficiência, caso seja solicitado pelo atendente ou pela autoridade competente.",
        "chaves": "o símbolo nacional é o {{negrito|cordão de fita com desenhos de girassóis}} — não um \"berloque azul e amarelo\". O uso é {{negrito|opcional}} (§1º)."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 5º",
        "titulo": "Proteção e vulnerabilidade",
        "texto": "Art. 5º A pessoa com deficiência será protegida de toda forma de negligência, discriminação, exploração, violência, tortura, crueldade, opressão e tratamento desumano ou degradante.\nParágrafo único. Para os fins da proteção mencionada no caput deste artigo, são considerados {{negrito|especialmente vulneráveis a criança, o adolescente, a mulher e o idoso, com deficiência}}.",
        "chaves": "são considerados especialmente vulneráveis a criança, {{negrito|o adolescente}}, a mulher e o idoso, com deficiência (parágrafo único)."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 6º",
        "titulo": "Capacidade civil",
        "texto": "Art. 6º A deficiência não afeta a plena capacidade civil da pessoa, inclusive para:\nI - casar-se e constituir união estável;\nII - exercer direitos sexuais e reprodutivos;\nIII - exercer o direito de decidir sobre o número de filhos e de ter acesso a informações adequadas sobre reprodução e planejamento familiar;\nIV - conservar sua fertilidade, sendo vedada a esterilização compulsória;\nV - exercer o direito à família e à convivência familiar e comunitária; e\nVI - exercer o direito à guarda, à tutela, à curatela e à adoção, como adotante ou adotando, {{negrito|em igualdade de oportunidades com as demais pessoas}}.",
        "chaves": "a deficiência não afeta o direito à guarda, à tutela, à curatela e à adoção — {{negrito|em igualdade de oportunidades}} com as demais pessoas (inciso VI) — não há preferência como adotante."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 7º",
        "titulo": "Comunicação de violações",
        "texto": "Art. 7º É dever de todos comunicar à autoridade competente qualquer forma de ameaça ou de violação aos direitos da pessoa com deficiência.\nParágrafo único. Se, no exercício de suas funções, os juízes e os tribunais tiverem conhecimento de fatos que caracterizem as violações previstas nesta Lei, {{negrito|devem remeter peças ao Ministério Público}} para as providências cabíveis.",
        "chaves": "juízes e tribunais que souberem de violações devem {{negrito|remeter peças ao Ministério Público}} — não instaurar inquérito policial."
      },
      {
        "lei": "Lei 13.146/2015",
        "artigo": "art. 9º, §1º",
        "titulo": "Direitos do acompanhante (recorte)",
        "texto": "Art. 9º, § 1º Os direitos previstos neste artigo são extensivos ao acompanhante da pessoa com deficiência ou ao seu atendente pessoal, {{negrito|exceto quanto ao disposto nos incisos VI e VII}} deste artigo.",
        "chaves": "o acompanhante não tem a restituição de IR (inciso VI) nem a prioridade processual (inciso VII) — ver a leitura completa do art. 9º no Par 44."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Avaliação biopsicossocial com quatro fatores e impedimentos sensoriais, cordão de girassóis opcional, adolescente especialmente vulnerável, guarda e adoção em igualdade de oportunidades e juízes remetem peças ao Ministério Público."
      }
    ],
    "insight": "Na avaliação biopsicossocial, a banca troca {{negrito|um fator, um símbolo ou um verbo por alternativa}}: a avaliação é {{negrito|biopsicossocial}}, por equipe multiprofissional e interdisciplinar, considerando {{negrito|quatro}} fatores (art. 2º, §1º — não \"exclusivamente\" dois); os impedimentos incluem os {{negrito|sensoriais}} (art. 2º, caput); o exame médico-pericial {{negrito|pode}} ser por telemedicina ou análise documental (art. 2º, §3º — não exige presencial); o símbolo é o {{negrito|cordão de girassóis}}, de uso {{negrito|opcional}} (art. 2º-A — não \"berloque azul e amarelo\", não obrigatório); o adolescente com deficiência é {{negrito|especialmente vulnerável}} (art. 5º, parágrafo único — Q18, e); a guarda, a tutela, a curatela e a adoção são {{negrito|em igualdade de oportunidades}} (art. 6º, VI — não há preferência como adotante); juízes que souberem de violações {{negrito|remetem peças ao MP}} (art. 7º, parágrafo único — não instauram inquérito).",
    "questoes": [
      {
        "id": "Q86",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Escrevente Técnico Judiciário — 08/09/2024, caderno 001, Versão 3, Q69 — Qconcursos Q3174081; gabarito oficial: Versão 3: D; Versão 1: C",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "Q86",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A respeito do Estatuto da Pessoa com Deficiência, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os juízes que souberem de violações contra pessoas com deficiência devem instaurar inquérito policial.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A deficiência não afeta o direito à guarda, à tutela, à curatela e à adoção, tendo, inclusive, preferência como adotante.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A pessoa com deficiência e seu acompanhante têm direito prioritário, entre outros, ao recebimento da restituição de imposto de renda e na tramitação processual.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A avaliação da deficiência, quando necessária, será biopsicossocial e considerará, entre outros fatores, a limitação no desempenho de atividades e a restrição de participação.",
                "correta": true,
                "glosa": "avaliação da deficiência: será biopsicossocial, realizada por equipe multiprofissional e interdisciplinar, e considerará, entre outros fatores, a limitação no desempenho de atividades e a restrição de participação (art. 2º, §1º, III e IV)."
              },
              {
                "letra": "e",
                "texto": "Será instituído o berloque no formato clássico de fita em azul e amarelo como símbolo nacional de identificação de pessoas com deficiências ocultas.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa correta sobre o Estatuto — cada alternativa é um artigo com {{negrito|um elemento trocado}}.",
            "porquePorAlternativa": {
              "a": "Errada — art. 7º, parágrafo único: os juízes e tribunais que tiverem conhecimento de violações devem {{negrito|remeter peças ao Ministério Público}} — não instaurar inquérito policial",
              "b": "Errada — art. 6º, VI: a deficiência não afeta o direito à guarda, à tutela, à curatela e à adoção, como adotante ou adotando, {{negrito|em igualdade de oportunidades com as demais pessoas}} — não há preferência como adotante",
              "c": "Errada — art. 9º, §1º: os direitos do art. 9º são extensivos ao acompanhante, {{negrito|exceto}} os incisos VI (restituição de IR) e VII (tramitação processual) — o acompanhante não tem esses dois direitos",
              "d": "Certa — art. 2º, §1º: a avaliação da deficiência, quando necessária, será biopsicossocial, realizada por equipe multiprofissional e interdisciplinar, e considerará, entre outros fatores, a limitação no desempenho de atividades (inciso III) e a restrição de participação (inciso IV)",
              "e": "Errada — art. 2º-A: o símbolo nacional é o {{negrito|cordão de fita com desenhos de girassóis}} — não um \"berloque no formato clássico de fita em azul e amarelo\"."
            }
          }
        ]
      },
      {
        "id": "Q87",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ SP, Oficial de Justiça — 15/12/2024, Q81 — Qconcursos Q3253609; gabarito oficial, Versão 1: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q87",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Suponha que Alice é filha de Luísa, tem 12 anos e, desde o seu nascimento, apresenta impedimento de natureza sensorial, o qual, em interação com uma barreira, obstrui sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas. Luísa suspeita que a filha possa ser considerada uma pessoa com deficiência oculta e, então, procura ajuda médica para realizar uma avaliação de deficiência. Ao agendar o exame médico-pericial, Mariluz, secretária de Dr. Luan, médico-perito, informou à Luísa que só haveria disponibilidade para a realização do exame com o uso de tecnologia de telemedicina, pois o médico estava em congresso no exterior.\nCom fundamento na situação hipotética apresentada e no disposto no Estatuto da Pessoa com Deficiência, é correto afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Alice deverá passar por avaliação biopsicossocial realizada por equipe multiprofissional e interdisciplinar, que considerará exclusivamente a limitação no desempenho das atividades cotidianas e a restrição de participação na vida social em igualdade de condições com as outras pessoas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Alice não poderá ser considerada uma pessoa com deficiência, pois os impedimentos considerados para tanto são os de natureza física, mental ou intelectual, não se incluindo os sensoriais.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Mariluz errou ao informar que o exame médico-pericial poderá ser realizado com o uso de tecnologia de telemedicina, pois a natureza e a importância da avaliação exigem que ela ocorra de forma presencial.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "uma vez constatado que Alice é uma pessoa com deficiência oculta, a ela deverá ser entregue um cordão de fita com desenhos de girassóis, que é de uso obrigatório para o exercício das garantias previstas em lei.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "após passar pela avaliação biopsicossocial, confirmando-se que Alice é pessoa com deficiência oculta, mesmo ela sendo adolescente, será considerada como especialmente vulnerável.",
                "correta": true,
                "glosa": "proteção: são considerados especialmente vulneráveis a criança, o adolescente, a mulher e o idoso, com deficiência (art. 5º, parágrafo único); Alice tem 12 anos — é adolescente."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que é correto afirmar sobre Alice — cada alternativa testa um elemento do art. 2º ou do art. 5º.",
            "porquePorAlternativa": {
              "a": "Errada — art. 2º, §1º: a avaliação biopsicossocial considera {{negrito|quatro}} fatores (impedimentos nas funções e estruturas do corpo; fatores socioambientais, psicológicos e pessoais; limitação no desempenho de atividades; restrição de participação) — não \"exclusivamente\" dois",
              "b": "Errada — art. 2º, caput: pessoa com deficiência é a que tem impedimento de longo prazo de natureza física, mental, intelectual {{negrito|ou sensorial}} — os sensoriais se incluem",
              "c": "Errada — art. 2º, §3º: o exame médico-pericial {{negrito|poderá ser realizado com o uso de tecnologia de telemedicina}} ou por análise documental — Mariluz não errou",
              "d": "Errada — art. 2º-A, §1º: o uso do cordão de girassóis é {{negrito|opcional}}, e sua ausência não prejudica o exercício de direitos e garantias — não é de uso obrigatório",
              "e": "Certa — art. 5º, parágrafo único: são considerados especialmente vulneráveis a criança, {{negrito|o adolescente}}, a mulher e o idoso, com deficiência; Alice tem 12 anos — é adolescente."
            }
          }
        ]
      }
    ]
  }
];
