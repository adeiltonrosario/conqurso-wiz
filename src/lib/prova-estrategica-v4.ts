/**
 * Prova Estratégica v4 — PC-BA Investigador (AOCP) — dados gerados.
 *
 * Fonte: `workspace/goals/pc-ba-and-tj-sp-exam-study/files/prova-estrategica-top5-pcba-2026-11-28-v4.md`
 * Gerado por `hidden_files/v4/converter_pares_para_ts.py` — NÃO EDITAR À MÃO.
 * Contagens validadas na geração: 38 pares, 58 questões reais (Q1–Q58),
 * 18 variações de treino, 173 versões reais, 191 blocos, 191 Por quê:.
 * Gabarito = alternativa em negrito no arquivo; Por quê: = texto do arquivo.
 * Negrito `**x**` virou `{{negrito|x}}` (o `Marcado` do app renderiza).
 */
import type { ParEstrategico } from "./pares-estrategicos";

export const PARES_V4: ParEstrategico[] = [
  {
    "id": 1,
    "titulo": "Lei 13.303/2016 — Comitê de Auditoria e função social",
    "bloco": "Bloco 1",
    "materia": "Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 13.303/2016",
        "artigo": "art. 24 (caput, §2º e §3º)",
        "titulo": "Comitê de Auditoria Estatutário",
        "texto": "Art. 24. A empresa pública e a sociedade de economia mista deverão possuir em sua estrutura societária Comitê de Auditoria Estatutário como órgão auxiliar do Conselho de Administração, ao qual se reportará diretamente.\n§ 2º O Comitê de Auditoria Estatutário deverá possuir meios para receber denúncias, inclusive sigilosas, internas e externas à empresa pública ou à sociedade de economia mista, em matérias relacionadas ao escopo de suas atividades.\n§ 3º O Comitê de Auditoria Estatutário deverá se reunir quando necessário, no mínimo bimestralmente, de modo que as informações contábeis sejam sempre apreciadas antes de sua divulgação.",
        "chaves": "o Comitê é órgão auxiliar do Conselho de Administração, ao qual se reporta diretamente; recebe denúncias, inclusive sigilosas; reúne-se, no mínimo, bimestralmente."
      },
      {
        "lei": "Lei 13.303/2016",
        "artigo": "art. 27 (caput, §1º, §2º e §3º)",
        "titulo": "Função social",
        "texto": "Art. 27. A empresa pública e a sociedade de economia mista terão a função social de realização do interesse coletivo ou de atendimento a imperativo da segurança nacional expressa no instrumento de autorização legal para a sua criação.\n§ 1º A realização do interesse coletivo de que trata este artigo deverá ser orientada para o alcance do bem-estar econômico e para a alocação socialmente eficiente dos recursos geridos pela empresa pública e pela sociedade de economia mista, bem como para o seguinte:\nI - ampliação economicamente sustentada do acesso de consumidores aos produtos e serviços da empresa pública ou da sociedade de economia mista;\nII - desenvolvimento ou emprego de tecnologia brasileira para produção e oferta de produtos e serviços da empresa pública ou da sociedade de economia mista, sempre de maneira economicamente justificada.\n§ 2º A empresa pública e a sociedade de economia mista deverão, nos termos da lei, adotar práticas de sustentabilidade ambiental e de responsabilidade social corporativa compatíveis com o mercado em que atuam.\n§ 3º A empresa pública e a sociedade de economia mista poderão celebrar convênio ou contrato de patrocínio com pessoa física ou com pessoa jurídica para promoção de atividades culturais, sociais, esportivas, educacionais e de inovação tecnológica, desde que comprovadamente vinculadas ao fortalecimento de sua marca, observando-se, no que couber, as normas de licitação e contratos desta Lei.",
        "chaves": "função social é a realização do interesse coletivo; patrocínio é faculdade — \"poderão\" — e só \"desde que comprovadamente vinculadas ao fortalecimento de sua marca\"; realização do interesse coletivo: ampliação do acesso, tecnologia brasileira, bem-estar econômico e alocação eficiente."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Comitê auxiliar do Conselho, bimestral, recebe denúncias sigilosas; função social é o interesse coletivo e o patrocínio é faculdade, só desde que comprovadamente fortaleça a marca."
      }
    ],
    "insight": "Se cobrou o Comitê de Auditoria (art. 24) → resposta é V-V-F: a troca é {{negrito|'bimestralmente' por 'anualmente'}}. Se cobrou a função social (art. 27) → resposta é A: a troca é {{negrito|'poderão, desde que comprovado' por 'deverão, ainda que não haja comprovação'}}. Como descobrir: no art. 24 procure a frequência ({{negrito|bimestral}}); no art. 27 procure {{negrito|'poderão' + 'desde que comprovadamente'}}.",
    "questoes": [
      {
        "id": "Q1",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q51 — Qconcursos Q1960201; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q1",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A Lei nº 13.303/2016 dispõe sobre o estatuto jurídico da empresa pública, da sociedade de economia mista e de suas subsidiárias e traz disposições sobre o Comitê de Auditoria Estatutário. Sobre o assunto, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) A empresa pública e a sociedade de economia mista deverão possuir em sua estrutura societária Comitê de Auditoria Estatutário como órgão auxiliar do Conselho de Administração, ao qual se reportará diretamente.}}\n{{negrito|(V) O Comitê de Auditoria Estatutário deverá possuir meios para receber denúncias, inclusive sigilosas, internas e externas à empresa pública ou à sociedade de economia mista, em matérias relacionadas ao escopo de suas atividades.}}\n(F) O Comitê de Auditoria Estatutário deverá se reunir quando necessário, no mínimo {{negrito|anualmente}}, de modo que as informações contábeis sejam sempre apreciadas antes de sua divulgação.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": true,
                "glosa": "a terceira afirmativa é falsa: o Comitê reúne-se no mínimo bimestralmente, não anualmente (art. 24, §3º)."
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência V/F das três afirmativas do art. 24. A primeira afirmativa é verdadeira (o Comitê é órgão auxiliar do Conselho de Administração, ao qual se reporta diretamente — art. 24, caput); a segunda é verdadeira (meios para receber denúncias, inclusive sigilosas, internas e externas — art. 24, §2º); a terceira é falsa (o Comitê reúne-se, no mínimo, bimestralmente, não anualmente — art. 24, §3º).",
            "porquePorAlternativa": {
              "a": "V-V-V — Errada — a terceira afirmativa é falsa: o prazo mínimo é bimestral, não anual (§3º)",
              "b": "V-V-F — Certa — as duas primeiras são verdadeiras e a terceira é falsa",
              "c": "V-F-V — Errada — a segunda afirmativa é verdadeira: o Comitê recebe denúncias internas e externas (§2º)",
              "d": "F-F-V — Errada — a primeira e a segunda afirmativas são verdadeiras (caput e §2º)",
              "e": "F-V-F — Errada — a primeira afirmativa é verdadeira (caput) e a terceira é falsa (§3º)."
            }
          },
          {
            "id": "Q1-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei nº 13.303/2016 dispõe sobre o estatuto jurídico da empresa pública, da sociedade de economia mista e de suas subsidiárias e traz disposições sobre o Comitê de Auditoria Estatutário. Sobre o assunto, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) A empresa pública e a sociedade de economia mista deverão possuir em sua estrutura societária Comitê de Auditoria Estatutário como órgão auxiliar do Conselho de Administração, ao qual se reportará diretamente.}}\n{{negrito|(V) O Comitê de Auditoria Estatutário deverá possuir meios para receber denúncias, inclusive sigilosas, internas e externas à empresa pública ou à sociedade de economia mista, em matérias relacionadas ao escopo de suas atividades.}}\n{{negrito|(V) O Comitê de Auditoria Estatutário deverá se reunir quando necessário, no mínimo bimestralmente, de modo que as informações contábeis sejam sempre apreciadas antes de sua divulgação.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": true,
                "glosa": "todas verdadeiras: o Comitê reúne-se no mínimo bimestralmente (art. 24, §3º)."
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a sequência V/F das três afirmativas do art. 24. Nesta variante as três afirmativas são verdadeiras (caput, §2º e §3º).",
            "porquePorAlternativa": {
              "a": "V-V-V — Certa — as três são verdadeiras: o Comitê é órgão auxiliar do Conselho de Administração (caput), recebe denúncias internas e externas (§2º) e reúne-se no mínimo bimestralmente (§3º)",
              "b": "V-V-F — Errada — a terceira afirmativa é verdadeira: o prazo mínimo é bimestral (§3º)",
              "c": "V-F-V — Errada — a segunda afirmativa é verdadeira: o Comitê recebe denúncias internas e externas (§2º)",
              "d": "F-F-V — Errada — a primeira e a segunda afirmativas são verdadeiras (caput e §2º)",
              "e": "F-V-F — Errada — a primeira e a terceira afirmativas são verdadeiras (caput e §3º)."
            }
          },
          {
            "id": "Q1-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A Lei nº 13.303/2016 dispõe sobre o estatuto jurídico da empresa pública, da sociedade de economia mista e de suas subsidiárias e traz disposições sobre o Comitê de Auditoria Estatutário. Sobre o assunto, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) A empresa pública e a sociedade de economia mista deverão possuir em sua estrutura societária Comitê de Auditoria Estatutário como órgão auxiliar do Conselho de Administração, ao qual se reportará diretamente.}}\n(F) O Comitê de Auditoria Estatutário deverá possuir meios para receber denúncias, {{negrito|apenas internas}} à empresa pública ou à sociedade de economia mista, em matérias relacionadas ao escopo de suas atividades.\n{{negrito|(V) O Comitê de Auditoria Estatutário deverá se reunir quando necessário, no mínimo bimestralmente, de modo que as informações contábeis sejam sempre apreciadas antes de sua divulgação.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": true,
                "glosa": "a segunda afirmativa é falsa: o Comitê recebe denúncias internas e externas (art. 24, §2º)."
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a sequência V/F das três afirmativas do art. 24. A primeira afirmativa é verdadeira (caput); a segunda é falsa: o Comitê recebe denúncias internas e externas, não apenas internas (art. 24, §2º); a terceira é verdadeira: o prazo mínimo é bimestral (art. 24, §3º).",
            "porquePorAlternativa": {
              "a": "V-V-V — Errada — a segunda afirmativa é falsa (§2º)",
              "b": "V-V-F — Errada — a segunda é falsa e a terceira é verdadeira",
              "c": "V-F-V — Certa — só a segunda afirmativa é falsa",
              "d": "F-F-V — Errada — a primeira afirmativa é verdadeira (caput)",
              "e": "F-V-F — Errada — a primeira é verdadeira (caput) e a terceira é verdadeira (§3º)."
            }
          }
        ]
      },
      {
        "id": "Q2",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q52 — Qconcursos Q1960202; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q2",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A Lei nº 13.303/2016 (Lei das Estatais) dispõe que a empresa pública e a sociedade de economia mista terão a função social de realização do interesse coletivo ou de atendimento a imperativo da segurança nacional expressa no instrumento de autorização legal para a sua criação. Sobre o assunto, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ainda que não haja comprovação sobre a vinculação ao fortalecimento de sua marca, a empresa pública e a sociedade de economia mista deverão celebrar convênio ou contrato de patrocínio com pessoa física ou com pessoa jurídica para promoção de atividades culturais, sociais, esportivas, educacionais e de inovação tecnológica",
                "correta": true,
                "glosa": "a alternativa erra duas vezes: a lei diz \"poderão\", não \"deverão\", e exige comprovação da vinculação ao fortalecimento da marca (art. 27, §3º)."
              },
              {
                "letra": "b",
                "texto": "A realização do interesse coletivo visa à ampliação economicamente sustentada do acesso de consumidores aos produtos e serviços da empresa pública ou da sociedade de economia mista",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A empresa pública e a sociedade de economia mista deverão, nos termos da lei, adotar práticas de sustentabilidade ambiental e de responsabilidade social corporativa compatíveis com o mercado em que atuam",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Para a realização do interesse coletivo, as estatais estão orientadas ao desenvolvimento ou emprego de tecnologia brasileira para produção e oferta de produtos e serviços da empresa pública ou da sociedade de economia mista, sempre de maneira economicamente justificada",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A realização do interesse coletivo deverá ser orientada para o alcance do bem-estar econômico e para a alocação socialmente eficiente dos recursos geridos pela empresa pública e pela sociedade de economia mista",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa INCORRETA — a que contraria o art. 27.",
            "porquePorAlternativa": {
              "a": "Certa — é a alternativa incorreta que o comando pede: a lei diz \"poderão celebrar\", não \"deverão\", e exige que o patrocínio seja \"desde que comprovadamente\" vinculado ao fortalecimento da marca (art. 27, §3º)",
              "b": "Errada — é verdadeira: a ampliação economicamente sustentada do acesso de consumidores é objetivo da realização do interesse coletivo (art. 27, §1º, I)",
              "c": "Errada — é verdadeira: as estatais deverão adotar práticas de sustentabilidade ambiental e de responsabilidade social corporativa (art. 27, §2º)",
              "d": "Errada — é verdadeira: o desenvolvimento ou emprego de tecnologia brasileira é orientação da realização do interesse coletivo (art. 27, §1º, II)",
              "e": "Errada — é verdadeira: o bem-estar econômico e a alocação socialmente eficiente dos recursos são a orientação do caput do art. 27, §1º."
            }
          },
          {
            "id": "Q2-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A Lei nº 13.303/2016, art. 27, §1º, I, orienta a realização do interesse coletivo para a {{negrito|ampliação economicamente sustentada do acesso de consumidores}} aos produtos e serviços da empresa pública ou da sociedade de economia mista. Sobre o assunto, assinale a alternativa que apresenta esse objetivo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ainda que não haja comprovação sobre a vinculação ao fortalecimento de sua marca, a empresa pública e a sociedade de economia mista deverão celebrar convênio ou contrato de patrocínio com pessoa física ou com pessoa jurídica para promoção de atividades culturais, sociais, esportivas, educacionais e de inovação tecnológica",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A realização do interesse coletivo visa à ampliação economicamente sustentada do acesso de consumidores aos produtos e serviços da empresa pública ou da sociedade de economia mista",
                "correta": true,
                "glosa": "ampliação do acesso: objetivo da realização do interesse coletivo (art. 27, §1º, I)."
              },
              {
                "letra": "c",
                "texto": "A empresa pública e a sociedade de economia mista deverão, nos termos da lei, adotar práticas de sustentabilidade ambiental e de responsabilidade social corporativa compatíveis com o mercado em que atuam",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Para a realização do interesse coletivo, as estatais estão orientadas ao desenvolvimento ou emprego de tecnologia brasileira para produção e oferta de produtos e serviços da empresa pública ou da sociedade de economia mista, sempre de maneira economicamente justificada",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A realização do interesse coletivo deverá ser orientada para o alcance do bem-estar econômico e para a alocação socialmente eficiente dos recursos geridos pela empresa pública e pela sociedade de economia mista",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede o objetivo da realização do interesse coletivo do art. 27, §1º, I — a ampliação do acesso.",
            "porquePorAlternativa": {
              "a": "Errada — é falsa: a lei diz \"poderão\", não \"deverão\", e exige comprovação da vinculação ao fortalecimento da marca (art. 27, §3º)",
              "b": "Certa — a ampliação economicamente sustentada do acesso de consumidores é o objetivo do art. 27, §1º, I",
              "c": "Errada — é verdadeira (práticas de sustentabilidade ambiental e de responsabilidade social corporativa, art. 27, §2º), mas não é o objetivo do §1º, I",
              "d": "Errada — é verdadeira (tecnologia brasileira, art. 27, §1º, II), mas não é o objetivo do §1º, I",
              "e": "Errada — é verdadeira (bem-estar econômico e alocação socialmente eficiente, art. 27, §1º, caput), mas não é o objetivo do §1º, I."
            }
          },
          {
            "id": "Q2-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "A Lei nº 13.303/2016, art. 27, §1º, orienta a realização do interesse coletivo para o alcance do {{negrito|bem-estar econômico e para a alocação socialmente eficiente dos recursos}} geridos pela empresa pública e pela sociedade de economia mista. Sobre o assunto, assinale a alternativa que apresenta essa orientação.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ainda que não haja comprovação sobre a vinculação ao fortalecimento de sua marca, a empresa pública e a sociedade de economia mista deverão celebrar convênio ou contrato de patrocínio com pessoa física ou com pessoa jurídica para promoção de atividades culturais, sociais, esportivas, educacionais e de inovação tecnológica",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A realização do interesse coletivo visa à ampliação economicamente sustentada do acesso de consumidores aos produtos e serviços da empresa pública ou da sociedade de economia mista",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A empresa pública e a sociedade de economia mista deverão, nos termos da lei, adotar práticas de sustentabilidade ambiental e de responsabilidade social corporativa compatíveis com o mercado em que atuam",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Para a realização do interesse coletivo, as estatais estão orientadas ao desenvolvimento ou emprego de tecnologia brasileira para produção e oferta de produtos e serviços da empresa pública ou da sociedade de economia mista, sempre de maneira economicamente justificada",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A realização do interesse coletivo deverá ser orientada para o alcance do bem-estar econômico e para a alocação socialmente eficiente dos recursos geridos pela empresa pública e pela sociedade de economia mista",
                "correta": true,
                "glosa": "bem-estar econômico e alocação socialmente eficiente dos recursos: orientação da realização do interesse coletivo (art. 27, §1º, caput)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a orientação da realização do interesse coletivo do caput do art. 27, §1º — o bem-estar econômico e a alocação socialmente eficiente dos recursos.",
            "porquePorAlternativa": {
              "a": "Errada — é falsa: a lei diz \"poderão\", não \"deverão\", e exige comprovação da vinculação ao fortalecimento da marca (art. 27, §3º)",
              "b": "Errada — é verdadeira (ampliação do acesso, art. 27, §1º, I), mas não é a orientação do caput do §1º",
              "c": "Errada — é verdadeira (sustentabilidade ambiental e responsabilidade social corporativa, art. 27, §2º), mas não é a orientação do caput do §1º",
              "d": "Errada — é verdadeira (tecnologia brasileira, art. 27, §1º, II), mas não é a orientação do caput do §1º",
              "e": "Certa — o bem-estar econômico e a alocação socialmente eficiente dos recursos são a orientação do caput do art. 27, §1º."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "titulo": "Lei 14.133/2021 — Princípios e segregação de funções",
    "bloco": "Bloco 1",
    "materia": "Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 14.133/2021",
        "artigo": "art. 5º",
        "titulo": "Princípios",
        "texto": "Art. 5º Na aplicação desta Lei, serão observados os princípios da legalidade, da impessoalidade, da moralidade, da publicidade, da eficiência, do interesse público, da probidade administrativa, da igualdade, do planejamento, da transparência, da eficácia, da segregação de funções, da motivação, da vinculação ao edital, do julgamento objetivo, da segurança jurídica, da razoabilidade, da competitividade, da proporcionalidade, da celeridade, da economicidade e do desenvolvimento nacional sustentável, assim como as disposições do Decreto-Lei nº 4.657, de 4 de setembro de 1942 (Lei de Introdução às Normas do Direito Brasileiro).",
        "chaves": "o rol de princípios inclui a segregação de funções; \"Precaução\" não está no rol."
      },
      {
        "lei": "Lei 14.133/2021",
        "artigo": "art. 6º, LVIII e LIX",
        "titulo": "Reajustamento em sentido estrito e repactuação",
        "texto": "Art. 6º, LVIII - reajustamento em sentido estrito: forma de manutenção do equilíbrio econômico-financeiro de contrato consistente na aplicação do índice de correção monetária previsto no contrato, que deve retratar a variação efetiva do custo de produção, admitida a adoção de índices específicos ou setoriais;\nArt. 6º, LIX - repactuação: forma de manutenção do equilíbrio econômico-financeiro de contrato utilizada para serviços contínuos com regime de dedicação exclusiva de mão de obra ou predominância de mão de obra, por meio da análise da variação dos custos contratuais, devendo estar prevista no edital com data vinculada à apresentação das propostas, para os custos decorrentes do mercado, e com data vinculada ao acordo, à convenção coletiva ou ao dissídio coletivo ao qual o orçamento esteja vinculado, para os custos decorrentes da mão de obra;",
        "chaves": "reajustamento e repactuação são formas de manutenção do equilíbrio econômico-financeiro do contrato — não são princípios; na Q5, são distratores."
      },
      {
        "lei": "Lei 14.133/2021",
        "artigo": "art. 6º, LX",
        "titulo": "Agente de contratação",
        "texto": "Art. 6º, LX - agente de contratação: pessoa designada pela autoridade competente, entre servidores efetivos ou empregados públicos dos quadros permanentes da Administração Pública, para tomar decisões, acompanhar o trâmite da licitação, dar impulso ao procedimento licitatório e executar quaisquer outras atividades necessárias ao bom andamento do certame até a homologação.",
        "chaves": "o agente de contratação é a pessoa designada para conduzir a licitação (o art. 8º repete a definição); é uma pessoa, não um princípio."
      },
      {
        "lei": "Lei 14.133/2021",
        "artigo": "art. 7º, §1º",
        "titulo": "Segregação de funções",
        "texto": "Art. 7º, § 1º A autoridade referida no caput deste artigo deverá observar o princípio da segregação de funções, vedada a designação do mesmo agente público para atuação simultânea em funções mais suscetíveis a riscos, de modo a reduzir a possibilidade de ocultação de erros e de ocorrência de fraudes na respectiva contratação.",
        "chaves": "segregação de funções é a vedação à designação do mesmo agente público para atuação simultânea em funções mais suscetíveis a riscos."
      },
      {
        "lei": "Lei 14.133/2021",
        "artigo": "art. 18, §1º, XII",
        "titulo": "Estudo técnico preliminar (medidas mitigadoras)",
        "texto": "XII - descrição de possíveis impactos ambientais e respectivas medidas mitigadoras, incluídos requisitos de baixo consumo de energia e de outros recursos, bem como logística reversa para desfazimento e reciclagem de bens e refugos, quando aplicável.",
        "chaves": "é aqui que a lei fala em \"medidas mitigadoras\" — no estudo técnico preliminar, sobre impactos ambientais. Não há na lei um \"dever de mitigar os impactos sociais, econômicos e ambientais\" como definição de princípio."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Precaução não está no rol do art. 5º e segregação é vedar o mesmo agente em funções mais suscetíveis a riscos."
      }
    ],
    "insight": "Se cobrou \"qual princípio NÃO está no rol\" → resposta é {{negrito|Precaução}} (Q4, C). Se cobrou \"o que é segregação de funções\" → {{negrito|vedação ao mesmo agente público em funções mais suscetíveis a riscos}} (Q5, D). Como descobrir: decore o rol do art. 5º e a definição do art. 7º, §1º; {{negrito|\"Precaução\"}} é a palavra que não está no rol. {{negrito|Atenção: a Q5 envolve 2 artigos}} — o art. 5º (o rol de princípios) e o art. 7º, §1º (a definição da segregação) — e os insights são diferentes: pelo art. 5º o senhor descobre que a segregação é princípio; pelo art. 7º, §1º, descobre a definição exata. {{negrito|A pegadinha da Q5:}} a (a) é uma ação, não uma definição; a (e) define uma pessoa, não um princípio; as (b) e (c) definem o equilíbrio do contrato, não um princípio — só a (d) define o princípio pedido.",
    "questoes": [
      {
        "id": "Q4",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q54 — Qconcursos Q1960204; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q4",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A Nova Lei de Licitação e Contratos (Lei nº 14.133/2021) trouxe novos princípios para a aplicação da lei. Sobre o assunto, assinale a alternativa que apresente um princípio que não está previsto na lei de maneira expressa.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Segregação de funções",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Razoabilidade",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Precaução",
                "correta": true,
                "glosa": "princípio da cautela diante do risco; não consta no rol do art. 5º da Lei 14.133/2021."
              },
              {
                "letra": "d",
                "texto": "Competitividade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Proporcionalidade",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a segregação de funções está no rol de princípios do art. 5º, por isso não é o princípio que falta",
              "b": "Errada — a razoabilidade está no rol de princípios do art. 5º",
              "c": "Certa — \"Precaução\" não consta no rol do art. 5º; o insight é procurar no rol a palavra que não está lá",
              "d": "Errada — a competitividade está no rol de princípios do art. 5º",
              "e": "Errada — a proporcionalidade está no rol de princípios do art. 5º."
            }
          },
          {
            "id": "Q4-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei nº 14.133/2021, art. 7º, §1º, {{negrito|veda a designação do mesmo agente público}} para atuar simultaneamente em {{negrito|funções mais suscetíveis a riscos}}, de modo a reduzir a possibilidade de ocultação de erros e de fraudes. Sobre o assunto, assinale a alternativa que apresenta o princípio correspondente.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Segregação de funções",
                "correta": true,
                "glosa": "vedação à designação do mesmo agente público para atuar simultaneamente em funções mais suscetíveis a riscos (art. 7º, §1º)."
              },
              {
                "letra": "b",
                "texto": "Razoabilidade",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Precaução",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Competitividade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Proporcionalidade",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Certa — a vedação ao mesmo agente público em funções mais suscetíveis a riscos é a segregação de funções (art. 7º, §1º)",
              "b": "Errada — a razoabilidade é a adequação entre meios e fins, sem excesso (art. 5º), não a vedação do art. 7º, §1º",
              "c": "Errada — \"Precaução\" nem está no rol do art. 5º, e não é a definição do art. 7º, §1º",
              "d": "Errada — a competitividade está no rol do art. 5º, mas não é a definição do art. 7º, §1º",
              "e": "Errada — a proporcionalidade está no rol do art. 5º, mas não é a definição do art. 7º, §1º."
            }
          },
          {
            "id": "Q4-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A Lei nº 14.133/2021, art. 5º, traz entre os princípios a exigência de {{negrito|adequação entre os meios empregados e os fins visados, vedando o excesso}}. Sobre o assunto, assinale a alternativa que apresenta esse princípio.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Segregação de funções",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Razoabilidade",
                "correta": true,
                "glosa": "razoabilidade: adequação entre meios e fins, sem excesso (art. 5º)."
              },
              {
                "letra": "c",
                "texto": "Precaução",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Competitividade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Proporcionalidade",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "",
            "porquePorAlternativa": {
              "a": "Errada — a segregação de funções é a vedação do art. 7º, §1º, não a adequação entre meios e fins",
              "b": "Certa — a razoabilidade é a adequação entre os meios empregados e os fins visados, vedando o excesso (art. 5º)",
              "c": "Errada — \"Precaução\" não está no rol do art. 5º, e não é a adequação entre meios e fins",
              "d": "Errada — a competitividade está no rol do art. 5º, mas não é a adequação entre meios e fins",
              "e": "Errada — a proporcionalidade está no rol do art. 5º, mas não é a adequação entre meios e fins."
            }
          }
        ]
      },
      {
        "id": "Q5",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q55 — Qconcursos Q1960205; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q5",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Sobre os princípios previstos na Nova Lei de Licitações e Contratos (Lei nº 14.133/2021), assinale a alternativa que apresenta a definição do princípio da segregação de funções.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Dever de mitigar os impactos sociais, econômicos e ambientais quando realizada licitação",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Forma de manutenção do equilíbrio econômico-financeiro de contrato consistente na aplicação do índice de correção monetária previsto no contrato, que deve retratar a variação efetiva do custo de produção, admitida a adoção de índices específicos ou setoriais",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Forma de manutenção do equilíbrio econômico-financeiro de contrato utilizada para serviços contínuos com regime de dedicação exclusiva de mão de obra ou predominância de mão de obra, por meio da análise da variação dos custos contratuais, devendo estar prevista no edital com data vinculada à apresentação das propostas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Vedação a designação do mesmo agente público para atuação simultânea em funções mais suscetíveis a riscos, de modo a reduzir a possibilidade de ocultação de erros e de ocorrência de fraudes na respectiva contratação",
                "correta": true,
                "glosa": "segregação de funções: vedação à designação do mesmo agente público para atuação simultânea em funções mais suscetíveis a riscos (art. 7º, §1º)."
              },
              {
                "letra": "e",
                "texto": "Pessoa designada pela autoridade competente, entre servidores efetivos ou empregados públicos dos quadros permanentes da Administração Pública, para tomar decisões, acompanhar o trâmite da licitação, dar impulso ao procedimento licitatório e executar quaisquer outras atividades necessárias ao bom andamento do certame até a homologação",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a {{negrito|definição}} do princípio da segregação de funções — a resposta tem de ser uma definição, e tem de ser da segregação.",
            "porquePorAlternativa": {
              "a": "Errada — é uma {{negrito|ação}}, não uma definição: um \"dever de mitigar\" ligado ao desenvolvimento nacional sustentável (art. 5º); na lei, \"medidas mitigadoras\" aparecem só no art. 18, §1º, XII, sobre impactos {{negrito|ambientais}} no estudo técnico preliminar — não \"sociais, econômicos e ambientais\" — e \"mitigar\" nem aparece na lei",
              "b": "Errada — é uma definição verdadeira (reajustamento em sentido estrito, art. 6º, LVIII: manutenção do equilíbrio econômico-financeiro do contrato por índice de correção monetária), mas de outro instituto — não é a definição de um princípio",
              "c": "Errada — é uma definição verdadeira (repactuação, art. 6º, LIX: manutenção do equilíbrio econômico-financeiro do contrato para serviços contínuos), mas de outro instituto — não é a definição de um princípio",
              "d": "Certa — segregação de funções, art. 7º, §1º: vedação à designação do mesmo agente público para atuação simultânea em funções mais suscetíveis a riscos",
              "e": "Errada — é uma definição verdadeira (agente de contratação, art. 6º, LX, e art. 8º: a pessoa designada para tomar decisões e conduzir a licitação), mas define uma {{negrito|pessoa}}, não um princípio — e não a segregação."
            }
          },
          {
            "id": "Q5-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei nº 14.133/2021 prevê, entre os princípios, o desenvolvimento nacional sustentável. Sobre o assunto, assinale a alternativa que apresenta o dever de {{negrito|mitigar os impactos sociais, econômicos e ambientais quando realizada licitação}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Dever de mitigar os impactos sociais, econômicos e ambientais quando realizada licitação",
                "correta": true,
                "glosa": "mitigação de impactos: dever ligado ao desenvolvimento nacional sustentável (art. 5º); gancho na lei: art. 18, §1º, XII (medidas mitigadoras de impactos ambientais, no estudo técnico preliminar)."
              },
              {
                "letra": "b",
                "texto": "Forma de manutenção do equilíbrio econômico-financeiro de contrato consistente na aplicação do índice de correção monetária previsto no contrato, que deve retratar a variação efetiva do custo de produção, admitida a adoção de índices específicos ou setoriais",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Forma de manutenção do equilíbrio econômico-financeiro de contrato utilizada para serviços contínuos com regime de dedicação exclusiva de mão de obra ou predominância de mão de obra, por meio da análise da variação dos custos contratuais, devendo estar prevista no edital com data vinculada à apresentação das propostas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Vedação a designação do mesmo agente público para atuação simultânea em funções mais suscetíveis a riscos, de modo a reduzir a possibilidade de ocultação de erros e de ocorrência de fraudes na respectiva contratação",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pessoa designada pela autoridade competente, entre servidores efetivos ou empregados públicos dos quadros permanentes da Administração Pública, para tomar decisões, acompanhar o trâmite da licitação, dar impulso ao procedimento licitatório e executar quaisquer outras atividades necessárias ao bom andamento do certame até a homologação",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede o {{negrito|dever}} ligado ao desenvolvimento nacional sustentável — a resposta tem de ser esse dever.",
            "porquePorAlternativa": {
              "a": "Certa — o dever de mitigar os impactos está ligado ao desenvolvimento nacional sustentável (art. 5º); na lei, \"medidas mitigadoras\" aparecem no art. 18, §1º, XII, sobre impactos ambientais no estudo técnico preliminar",
              "b": "Errada — o reajustamento em sentido estrito (art. 6º, LVIII) é uma forma de manutenção do equilíbrio do contrato — não é o dever de mitigar impactos",
              "c": "Errada — a repactuação (art. 6º, LIX) é uma forma de manutenção do equilíbrio do contrato para serviços contínuos — não é o dever de mitigar impactos",
              "d": "Errada — a segregação de funções é a vedação ao mesmo agente público (art. 7º, §1º) — é uma definição, não o dever de mitigar impactos",
              "e": "Errada — o agente de contratação é a pessoa designada para conduzir a licitação (art. 6º, LX; art. 8º) — é uma definição de pessoa, não o dever de mitigar impactos."
            }
          },
          {
            "id": "Q5-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "A Lei nº 14.133/2021, art. 6º, LX, define o agente de contratação como a {{negrito|pessoa designada pela autoridade competente}}, entre servidores efetivos ou empregados públicos dos quadros permanentes da Administração Pública, {{negrito|para tomar decisões, acompanhar o trâmite da licitação, dar impulso ao procedimento licitatório}} e executar quaisquer outras atividades necessárias ao bom andamento do certame até a homologação. Sobre o assunto, assinale a alternativa que apresenta essa definição.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Dever de mitigar os impactos sociais, econômicos e ambientais quando realizada licitação",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Forma de manutenção do equilíbrio econômico-financeiro de contrato consistente na aplicação do índice de correção monetária previsto no contrato, que deve retratar a variação efetiva do custo de produção, admitida a adoção de índices específicos ou setoriais",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Forma de manutenção do equilíbrio econômico-financeiro de contrato utilizada para serviços contínuos com regime de dedicação exclusiva de mão de obra ou predominância de mão de obra, por meio da análise da variação dos custos contratuais, devendo estar prevista no edital com data vinculada à apresentação das propostas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Vedação a designação do mesmo agente público para atuação simultânea em funções mais suscetíveis a riscos, de modo a reduzir a possibilidade de ocultação de erros e de ocorrência de fraudes na respectiva contratação",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pessoa designada pela autoridade competente, entre servidores efetivos ou empregados públicos dos quadros permanentes da Administração Pública, para tomar decisões, acompanhar o trâmite da licitação, dar impulso ao procedimento licitatório e executar quaisquer outras atividades necessárias ao bom andamento do certame até a homologação",
                "correta": true,
                "glosa": "agente de contratação: pessoa designada para tomar decisões e acompanhar a licitação (art. 6º, LX)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a {{negrito|definição}} do agente de contratação — a resposta tem de ser essa definição.",
            "porquePorAlternativa": {
              "a": "Errada — o dever de mitigar impactos é uma ação ligada ao desenvolvimento nacional sustentável (art. 5º) e às medidas mitigadoras do art. 18, §1º, XII; não é a definição do agente",
              "b": "Errada — o reajustamento em sentido estrito (art. 6º, LVIII) é a manutenção do equilíbrio do contrato por índice de correção monetária; não é a definição do agente",
              "c": "Errada — a repactuação (art. 6º, LIX) é a manutenção do equilíbrio do contrato para serviços contínuos; não é a definição do agente",
              "d": "Errada — a segregação de funções é a vedação ao mesmo agente público (art. 7º, §1º); não é a definição do agente",
              "e": "Certa — agente de contratação, art. 6º, LX (e art. 8º): pessoa designada pela autoridade competente, entre servidores efetivos ou empregados públicos dos quadros permanentes, para tomar decisões, acompanhar o trâmite da licitação, dar impulso ao procedimento licitatório e executar as demais atividades até a homologação."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "titulo": "Lei 14.133/2021 — Modalidades de licitação",
    "bloco": "Bloco 1",
    "materia": "Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 14.133/2021",
        "artigo": "art. 28",
        "titulo": "Modalidades de licitação",
        "texto": "Art. 28. São modalidades de licitação:\nI - pregão;\nII - concorrência;\nIII - concurso;\nIV - leilão;\nV - diálogo competitivo.\n§ 1º Além das modalidades referidas no caput deste artigo, a Administração pode servir-se dos procedimentos auxiliares previstos no art. 78 desta Lei.\n§ 2º É vedada a criação de outras modalidades de licitação ou, ainda, a combinação daquelas referidas no caput deste artigo.",
        "chaves": "modalidades são pregão, concorrência, concurso, leilão e diálogo competitivo — \"convite\" não existe mais; §2º: vedada a criação de outras modalidades ou a combinação das previstas."
      },
      {
        "lei": "Lei 14.133/2021",
        "artigo": "art. 30",
        "titulo": "Concurso",
        "texto": "Art. 30. O concurso observará as regras e condições previstas em edital, que indicará:\nI - a qualificação exigida dos participantes;\nII - as diretrizes e formas de apresentação do trabalho;\nIII - as condições de realização e o prêmio ou remuneração a ser concedida ao vencedor.\nParágrafo único. Nos concursos destinados à elaboração de projeto, o vencedor deverá ceder à Administração Pública, nos termos do art. 93 desta Lei, todos os direitos patrimoniais relativos ao projeto e autorizar sua execução conforme juízo de conveniência e oportunidade das autoridades competentes.",
        "chaves": "concurso observa as regras em edital (qualificação exigida, diretrizes e formas de apresentação do trabalho, condições de realização e prêmio ou remuneração)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Pregão, concorrência, concurso, leilão e diálogo competitivo; convite e tomada de preços não existem na Lei 14.133."
      }
    ],
    "insight": "Se cobrou com {{negrito|'convite'}} na lista → errada: o convite não existe na Lei 14.133/2021. Se cobrou com {{negrito|'tomada de preços'}} → também errada, pelo mesmo motivo. Como descobrir: a lista do art. 28 é fechada — {{negrito|pregão, concorrência, concurso, leilão e diálogo competitivo}} — e o §2º veda criar outras modalidades ou combiná-las; risque qualquer nome da lei velha (8.666/1993).",
    "questoes": [
      {
        "id": "Q3",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q53 — Qconcursos Q1960203; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q3",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Acerca das modalidades de licitação previstas na Lei nº 14.133/2021, analise as afirmativas abaixo.\n{{negrito|I. É vedada a criação de outras modalidades de licitação ou, ainda, a combinação das modalidades previstas na Lei de Licitação e Contratos.}}\n{{negrito|II. O concurso observará as regras e condições previstas em edital, que indicará a qualificação exigida dos participantes, as diretrizes e formas de apresentação do trabalho e as condições de realização e o prêmio ou remuneração a ser concedida ao vencedor.}}\nIII. São modalidades de licitação o pregão, a concorrência, o concurso, o {{negrito|convite}} e o diálogo competitivo.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I e III apenas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e II apenas",
                "correta": true,
                "glosa": "I é verdadeira (art. 28, §2º) e II é verdadeira (art. 30); III é falsa: \"convite\" não é modalidade da Lei 14.133/2021."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede as afirmativas corretas sobre as modalidades (arts. 28 e 30). I é verdadeira (art. 28, §2º — é vedada a criação de outras modalidades ou a combinação das previstas); II é verdadeira (art. 30, caput — o concurso observa as regras e condições previstas em edital); III é falsa: \"convite\" não é modalidade da Lei 14.133/2021 (art. 28: pregão, concorrência, concurso, leilão e diálogo competitivo) — era modalidade da Lei 8.666/1993, revogada.",
            "porquePorAlternativa": {
              "a": "I apenas — Errada — II também é verdadeira (art. 30)",
              "b": "I, II e III — Errada — III é falsa: \"convite\" não está no art. 28",
              "c": "II e III apenas — Errada — I é verdadeira (art. 28, §2º) e III é falsa",
              "d": "I e III apenas — Errada — III é falsa e II é verdadeira",
              "e": "I e II apenas — Certa — I e II são verdadeiras e III é falsa."
            }
          },
          {
            "id": "Q3-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Acerca das modalidades de licitação previstas na Lei nº 14.133/2021, analise as afirmativas abaixo.\n{{negrito|I. É vedada a criação de outras modalidades de licitação ou, ainda, a combinação das modalidades previstas na Lei de Licitação e Contratos.}}\nII. O concurso observará as regras e condições previstas em {{negrito|lei complementar}}, que indicará a qualificação exigida dos participantes, as diretrizes e formas de apresentação do trabalho e as condições de realização e o prêmio ou remuneração a ser concedida ao vencedor.\nIII. São modalidades de licitação o pregão, a concorrência, o concurso, o {{negrito|convite}} e o diálogo competitivo.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": true,
                "glosa": "só I é verdadeira: II erra ao dizer \"lei complementar\" (é o edital, art. 30) e III traz \"convite\", que não é modalidade (art. 28)."
              },
              {
                "letra": "b",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I e III apenas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e II apenas",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede as afirmativas corretas sobre as modalidades (arts. 28 e 30). I é verdadeira (art. 28, §2º); II é falsa: o concurso observa as regras e condições previstas em edital, não em lei complementar (art. 30, caput); III é falsa: \"convite\" não é modalidade da Lei 14.133/2021 (art. 28).",
            "porquePorAlternativa": {
              "a": "I apenas — Certa — só I é verdadeira",
              "b": "I, II e III — Errada — II e III são falsas",
              "c": "II e III apenas — Errada — II e III são falsas",
              "d": "I e III apenas — Errada — III é falsa",
              "e": "I e II apenas — Errada — II é falsa: o concurso observa as regras do edital (art. 30)."
            }
          },
          {
            "id": "Q3-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Acerca das modalidades de licitação previstas na Lei nº 14.133/2021, analise as afirmativas abaixo.\n{{negrito|I. É vedada a criação de outras modalidades de licitação ou, ainda, a combinação das modalidades previstas na Lei de Licitação e Contratos.}}\n{{negrito|II. O concurso observará as regras e condições previstas em edital, que indicará a qualificação exigida dos participantes, as diretrizes e formas de apresentação do trabalho e as condições de realização e o prêmio ou remuneração a ser concedida ao vencedor.}}\n{{negrito|III. São modalidades de licitação o pregão, a concorrência, o concurso, o leilão e o diálogo competitivo.}}\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I, II e III",
                "correta": true,
                "glosa": "as três são verdadeiras: art. 28, §2º (I); art. 30 (II); art. 28 (III — leilão)."
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I e III apenas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e II apenas",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede as afirmativas corretas sobre as modalidades (arts. 28 e 30). I é verdadeira (art. 28, §2º); II é verdadeira (art. 30, caput); III é verdadeira (art. 28 — pregão, concorrência, concurso, leilão e diálogo competitivo).",
            "porquePorAlternativa": {
              "a": "I apenas — Errada — II e III também são verdadeiras",
              "b": "I, II e III — Certa — as três são verdadeiras",
              "c": "II e III apenas — Errada — I também é verdadeira (art. 28, §2º)",
              "d": "I e III apenas — Errada — II também é verdadeira (art. 30)",
              "e": "I e II apenas — Errada — III também é verdadeira (art. 28)."
            }
          }
        ]
      },
      {
        "id": "V-Q3",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q3, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q3",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Acerca das modalidades de licitação previstas na Lei nº 14.133/2021, analise as afirmativas abaixo.\n{{negrito|I. É vedada a criação de outras modalidades de licitação ou, ainda, a combinação das modalidades previstas na Lei de Licitação e Contratos.}}\n{{negrito|II. O concurso observará as regras e condições previstas em edital, que indicará a qualificação exigida dos participantes, as diretrizes e formas de apresentação do trabalho e as condições de realização e o prêmio ou remuneração a ser concedida ao vencedor.}}\nIII. São modalidades de licitação o pregão, a concorrência, o concurso, o leilão e a {{negrito|tomada de preços}}.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I e III apenas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e II apenas",
                "correta": true,
                "glosa": "I é verdadeira (art. 28, §2º) e II é verdadeira (art. 30); III é falsa: \"tomada de preços\" era modalidade da Lei 8.666/1993, revogada, e não está no art. 28."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede as afirmativas corretas sobre as modalidades (arts. 28 e 30). I é verdadeira (art. 28, §2º); II é verdadeira (art. 30, caput); III é falsa: \"tomada de preços\" era modalidade da Lei 8.666/1993, revogada, e não está no art. 28 (pregão, concorrência, concurso, leilão e diálogo competitivo).",
            "porquePorAlternativa": {
              "a": "I apenas — Errada — II também é verdadeira (art. 30)",
              "b": "I, II e III — Errada — III é falsa: \"tomada de preços\" não está no art. 28",
              "c": "II e III apenas — Errada — I é verdadeira (art. 28, §2º) e III é falsa",
              "d": "I e III apenas — Errada — III é falsa e II é verdadeira",
              "e": "I e II apenas — Certa — I e II são verdadeiras e III é falsa. A troca da banca aqui foi 'convite' (Q3) por 'tomada de preços' — as duas são da lei velha."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "titulo": "Atos administrativos — conteúdo e forma",
    "bloco": "Bloco 1",
    "materia": "Direito Administrativo",
    "leitura": [
      {
        "lei": "Licença x autorização",
        "artigo": "",
        "titulo": "conteúdo do ato",
        "texto": "Licença é ato declaratório e vinculado: o particular já tem o direito, se preencher os requisitos legais. Autorização é ato constitutivo e discricionário, fundado no poder de polícia.",
        "chaves": "licença é declaratória e vinculada; autorização é constitutiva e discricionária, fundada no poder de polícia — não no poder hierárquico e disciplinar."
      },
      {
        "lei": "Decreto",
        "artigo": "",
        "titulo": "forma do ato",
        "texto": "Decreto é a forma dos atos do Chefe do Poder Executivo (Presidente da República, Governador e Prefeito). Circular transmite ordens internas uniformes aos subordinados. Alvará é o instrumento da licença ou da autorização, ambas sujeitas ao poder de polícia.",
        "chaves": "conteúdo pergunta \"o que o ato faz\"; forma pergunta \"como ele se reveste\"."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Licença é declaratória e vinculada, autorização é constitutiva e discricionária no poder de polícia; forma é decreto, circular e alvará."
      }
    ],
    "insight": "Se cobrou o conteúdo (licença x autorização) → licença é {{negrito|declaratória e vinculada}}, autorização é {{negrito|constitutiva e discricionária}}, fundada no {{negrito|poder de polícia}} (Q6, B). Se cobrou a forma (decreto, circular, alvará) → as três afirmativas são verdadeiras (Q7, D). Como descobrir: conteúdo pergunta 'o que o ato faz'; forma pergunta 'como ele se reveste'.",
    "questoes": [
      {
        "id": "Q6",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q56 — Qconcursos Q1960206; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q6",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Acerca das espécies dos atos administrativos, especialmente quanto ao seu conteúdo, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Licença é o ato administrativo unilateral e vinculado pelo qual a Administração faculta àquele que preencha os requisitos legais o exercício de uma atividade.}}\n{{negrito|(V) A autorização é ato constitutivo e a licença é ato declaratório de direito preexistente.}}\n(F) A autorização administrativa baseia-se no {{negrito|poder hierárquico e disciplinar}} do Estado sobre a atividade privada.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": true,
                "glosa": "a terceira afirmativa é falsa: a autorização baseia-se no poder de polícia, não no poder hierárquico e disciplinar."
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência V/F sobre o conteúdo dos atos (licença e autorização). A primeira afirmativa é verdadeira: a licença é ato unilateral e vinculado, que faculta o exercício de uma atividade a quem preencha os requisitos legais; a segunda é verdadeira: a autorização é ato constitutivo e a licença é ato declaratório de direito preexistente; a terceira é falsa: a autorização baseia-se no poder de polícia do Estado sobre a atividade privada, não no poder hierárquico e disciplinar.",
            "porquePorAlternativa": {
              "a": "V-V-V — Errada — a terceira afirmativa é falsa: a autorização baseia-se no poder de polícia",
              "b": "V-V-F — Certa — as duas primeiras são verdadeiras e a terceira é falsa",
              "c": "V-F-V — Errada — a segunda afirmativa é verdadeira: a autorização é constitutiva e a licença é declaratória",
              "d": "F-F-V — Errada — a primeira e a segunda afirmativas são verdadeiras",
              "e": "F-V-F — Errada — a primeira afirmativa é verdadeira (a licença é vinculada) e a terceira é falsa (poder de polícia)."
            }
          },
          {
            "id": "Q6-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Acerca das espécies dos atos administrativos, especialmente quanto ao seu conteúdo, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Licença é o ato administrativo unilateral e vinculado pelo qual a Administração faculta àquele que preencha os requisitos legais o exercício de uma atividade.}}\n{{negrito|(V) A autorização é ato constitutivo e a licença é ato declaratório de direito preexistente.}}\n{{negrito|(V) A autorização administrativa baseia-se no poder de polícia do Estado sobre a atividade privada.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": true,
                "glosa": "todas verdadeiras: a autorização baseia-se no poder de polícia."
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a sequência V/F sobre o conteúdo dos atos (licença e autorização). Nesta variante as três afirmativas são verdadeiras: a licença é ato unilateral e vinculado; a autorização é constitutiva e a licença é declaratória; a autorização baseia-se no poder de polícia.",
            "porquePorAlternativa": {
              "a": "V-V-V — Certa — as três são verdadeiras",
              "b": "V-V-F — Errada — a terceira afirmativa é verdadeira: a autorização baseia-se no poder de polícia",
              "c": "V-F-V — Errada — a segunda afirmativa é verdadeira: a autorização é constitutiva e a licença é declaratória",
              "d": "F-F-V — Errada — a primeira e a segunda afirmativas são verdadeiras",
              "e": "F-V-F — Errada — a primeira e a terceira afirmativas são verdadeiras."
            }
          },
          {
            "id": "Q6-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Acerca das espécies dos atos administrativos, especialmente quanto ao seu conteúdo, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Licença é o ato administrativo unilateral e vinculado pelo qual a Administração faculta àquele que preencha os requisitos legais o exercício de uma atividade.}}\n(F) A autorização é ato {{negrito|declaratório}} e a licença é ato {{negrito|constitutivo}} de direito preexistente.\n{{negrito|(V) A autorização administrativa baseia-se no poder de polícia do Estado sobre a atividade privada.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": true,
                "glosa": "a segunda afirmativa é falsa: a autorização é constitutiva e a licença é declaratória — a afirmativa inverte os dois."
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a sequência V/F sobre o conteúdo dos atos (licença e autorização). A primeira afirmativa é verdadeira (a licença é vinculada); a segunda é falsa: a afirmativa inverte os dois — a autorização é ato constitutivo e a licença é ato declaratório de direito preexistente; a terceira é verdadeira: a autorização baseia-se no poder de polícia.",
            "porquePorAlternativa": {
              "a": "V-V-V — Errada — a segunda afirmativa é falsa: a autorização é constitutiva e a licença é declaratória",
              "b": "V-V-F — Errada — a segunda é falsa e a terceira é verdadeira",
              "c": "V-F-V — Certa — só a segunda afirmativa é falsa",
              "d": "F-F-V — Errada — a primeira afirmativa é verdadeira (a licença é vinculada)",
              "e": "F-V-F — Errada — a primeira é verdadeira e a terceira é verdadeira (poder de polícia)."
            }
          }
        ]
      },
      {
        "id": "Q7",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q57 — Qconcursos Q1960207; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q7",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que se refere às espécies de ato administrativo e sua classificação quanto à forma, analise as afirmativas abaixo.\n{{negrito|I. Decreto é a forma de que se revestem os atos individuais ou gerais, emanados do Chefe do Poder Executivo (Presidente da República, Governador e Prefeito).}}\n{{negrito|II. Circular é o instrumento de que se valem as autoridades para transmitir ordens internas uniformes a seus subordinados.}}\n{{negrito|III. Alvará é o instrumento pelo qual a Administração Pública confere licença ou autorização para a prática de ato ou exercício de atividade sujeitos ao poder de polícia do Estado. Em suma, o alvará é o instrumento da licença ou da autorização.}}\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": true,
                "glosa": "as três afirmativas são verdadeiras: decreto é a forma dos atos do Chefe do Executivo; circular transmite ordens internas uniformes; alvará é o instrumento da licença ou da autorização."
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede as afirmativas corretas sobre a forma dos atos. I é verdadeira: o decreto é a forma dos atos individuais ou gerais emanados do Chefe do Poder Executivo (Presidente da República, Governador e Prefeito); II é verdadeira: a circular transmite ordens internas uniformes a seus subordinados; III é verdadeira: o alvará é o instrumento pelo qual a Administração confere licença ou autorização para atividade sujeita ao poder de polícia — é o instrumento da licença ou da autorização.",
            "porquePorAlternativa": {
              "a": "I apenas — Errada — II e III também são verdadeiras",
              "b": "I e II apenas — Errada — III também é verdadeira",
              "c": "II e III apenas — Errada — I também é verdadeira",
              "d": "I, II e III — Certa — as três são verdadeiras",
              "e": "I e III apenas — Errada — II também é verdadeira."
            }
          },
          {
            "id": "Q7-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "No que se refere às espécies de ato administrativo e sua classificação quanto à forma, analise as afirmativas abaixo.\n{{negrito|I. Decreto é a forma de que se revestem os atos individuais ou gerais, emanados do Chefe do Poder Executivo (Presidente da República, Governador e Prefeito).}}\n{{negrito|II. Circular é o instrumento de que se valem as autoridades para transmitir ordens internas uniformes a seus subordinados.}}\nIII. Alvará é o instrumento pelo qual a Administração Pública confere licença ou autorização para a prática de ato ou exercício de atividade sujeitos ao {{negrito|poder hierárquico}} do Estado. Em suma, o alvará é o instrumento da licença ou da autorização.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": true,
                "glosa": "III é falsa: o alvará confere licença ou autorização para atividade sujeita ao poder de polícia, não ao poder hierárquico."
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede as afirmativas corretas sobre a forma dos atos. I é verdadeira (o decreto é a forma dos atos do Chefe do Poder Executivo); II é verdadeira (a circular transmite ordens internas uniformes aos subordinados); III é falsa: o alvará confere licença ou autorização para atividade sujeita ao poder de polícia, não ao poder hierárquico.",
            "porquePorAlternativa": {
              "a": "I apenas — Errada — II também é verdadeira",
              "b": "I e II apenas — Certa — I e II são verdadeiras e III é falsa",
              "c": "II e III apenas — Errada — I é verdadeira e III é falsa",
              "d": "I, II e III — Errada — III é falsa",
              "e": "I e III apenas — Errada — III é falsa e II é verdadeira."
            }
          },
          {
            "id": "Q7-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "No que se refere às espécies de ato administrativo e sua classificação quanto à forma, analise as afirmativas abaixo.\nI. Decreto é a forma de que se revestem os atos individuais ou gerais, emanados do {{negrito|Chefe do Poder Legislativo}}.\n{{negrito|II. Circular é o instrumento de que se valem as autoridades para transmitir ordens internas uniformes a seus subordinados.}}\n{{negrito|III. Alvará é o instrumento pelo qual a Administração Pública confere licença ou autorização para a prática de ato ou exercício de atividade sujeitos ao poder de polícia do Estado. Em suma, o alvará é o instrumento da licença ou da autorização.}}\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": true,
                "glosa": "I é falsa: o decreto é a forma dos atos do Chefe do Poder Executivo."
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede as afirmativas corretas sobre a forma dos atos. I é falsa: o decreto é a forma dos atos do Chefe do Poder Executivo (Presidente da República, Governador e Prefeito), não do Chefe do Poder Legislativo; II é verdadeira (a circular transmite ordens internas uniformes aos subordinados); III é verdadeira (o alvará é o instrumento da licença ou da autorização, sujeitas ao poder de polícia).",
            "porquePorAlternativa": {
              "a": "I apenas — Errada — I é falsa",
              "b": "I e II apenas — Errada — I é falsa e III é verdadeira",
              "c": "II e III apenas — Certa — II e III são verdadeiras e I é falsa",
              "d": "I, II e III — Errada — I é falsa",
              "e": "I e III apenas — Errada — I é falsa e II é verdadeira."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "titulo": "Servidor público — exercício e acumulação",
    "bloco": "Bloco 1",
    "materia": "Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 6.677/1994",
        "artigo": "art. 21 (caput, §§ 1º a 4º)",
        "titulo": "Exercício",
        "texto": "Art. 21 - Exercício é o efetivo desempenho das atribuições do cargo.\n§ 1º - É de 30 (trinta) dias o prazo para o servidor entrar em exercício, contados da data da posse, ou, quando inexigível esta, da data de publicação oficial do ato de provimento.\n§ 2º - Na hipótese de encontrar-se o servidor afastado legalmente, o prazo a que se refere o § 1º será contado a partir do término do afastamento.\n§ 3º - O servidor que não entrar em exercício, dentro do prazo legal, será exonerado de ofício.\n§ 4º - À autoridade competente do órgão ou entidade para onde for designado o servidor incumbe dar-lhe exercício.",
        "chaves": "exercício é o efetivo desempenho das atribuições do cargo; prazo de 30 dias para entrar em exercício, contados da posse; quem não entrar em exercício no prazo é exonerado de ofício."
      },
      {
        "lei": "CF",
        "artigo": "art. 37 (caput, VI, VIII, IX, XIII e XVII)",
        "titulo": "Agentes públicos",
        "texto": "Art. 37. A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência e, também, ao seguinte:\nVI - é garantido ao servidor público civil o direito à livre associação sindical;\nVIII - a lei reservará percentual dos cargos e empregos públicos para as pessoas portadoras de deficiência e definirá os critérios de sua admissão;\nIX - a lei estabelecerá os casos de contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público;\nXIII - é vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público;\nXVII - a proibição de acumular estende-se a empregos e funções e abrange autarquias, fundações, empresas públicas, sociedades de economia mista, suas subsidiárias, e sociedades controladas, direta ou indiretamente, pelo poder público;",
        "chaves": "acumulação (inciso XVII): a proibição abrange autarquias, fundações, empresas públicas, sociedades de economia mista, suas subsidiárias e sociedades controladas — não \"entidades do Terceiro Setor\"; livre associação sindical (VI); reserva de vagas para pessoas com deficiência (VIII); contratação temporária (IX); vedação de vinculação ou equiparação remuneratória (XIII)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Trinta dias para entrar em exercício ou exoneração de ofício; a acumulação não alcança o Terceiro Setor."
      }
    ],
    "insight": "Se cobrou a Lei 6.677/1994 (exercício) → tudo V: {{negrito|30 dias}} e {{negrito|exoneração de ofício}} (Q8, D). Se cobrou a CF, art. 37 (acumulação) → a incorreta é a que inclui {{negrito|'entidades do Terceiro Setor'}} (Q9, A). Como descobrir: Lei 6.677 = número {{negrito|30}}; art. 37, XVII = {{negrito|lista fechada}} de entidades, e o Terceiro Setor não entra nela.",
    "questoes": [
      {
        "id": "Q8",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q58 — Qconcursos Q1960208; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q8",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Sobre o exercício de cargo público, nos termos da Lei Estadual nº 6677/1994 (Estatuto do Servidor Público do Estado da Bahia), analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Exercício é o efetivo desempenho das atribuições do cargo.}}\n{{negrito|(V) É de 30 (trinta) dias o prazo para o servidor entrar em exercício, contados da data da posse, ou, quando inexigível esta, da data de publicação oficial do ato de provimento.}}\n{{negrito|(V) O servidor que não entrar em exercício, dentro do prazo legal, será exonerado de ofício.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - V",
                "correta": true,
                "glosa": "as três afirmativas são verdadeiras: exercício é o efetivo desempenho das atribuições do cargo; prazo de 30 dias; quem não entrar em exercício no prazo é exonerado de ofício (art. 21)."
              },
              {
                "letra": "e",
                "texto": "V - V - F",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a sequência V/F das três afirmativas do art. 21 da Lei 6.677/1994. As três afirmativas são verdadeiras: exercício é o efetivo desempenho das atribuições do cargo (caput); o prazo para entrar em exercício é de 30 dias, contados da posse (ou da publicação do ato, quando a posse for inexigível — §1º); quem não entrar em exercício no prazo é exonerado de ofício (§3º).",
            "porquePorAlternativa": {
              "a": "F-V-F — Errada — a primeira e a terceira afirmativas são verdadeiras (caput e §3º)",
              "b": "V-F-V — Errada — a segunda afirmativa é verdadeira: o prazo é de 30 dias, não 15 (§1º)",
              "c": "F-F-V — Errada — a primeira e a segunda afirmativas são verdadeiras (caput e §1º)",
              "d": "V-V-V — Certa — as três são verdadeiras",
              "e": "V-V-F — Errada — a terceira afirmativa é verdadeira: quem não entra em exercício é exonerado de ofício, não demitido (§3º)."
            }
          },
          {
            "id": "Q8-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Sobre o exercício de cargo público, nos termos da Lei Estadual nº 6677/1994 (Estatuto do Servidor Público do Estado da Bahia), analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Exercício é o efetivo desempenho das atribuições do cargo.}}\n(F) É de {{negrito|15 (quinze)}} dias o prazo para o servidor entrar em exercício, contados da data da posse, ou, quando inexigível esta, da data de publicação oficial do ato de provimento.\n{{negrito|(V) O servidor que não entrar em exercício, dentro do prazo legal, será exonerado de ofício.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - F - V",
                "correta": true,
                "glosa": "a segunda afirmativa é falsa: o prazo é de 30 dias, não 15 (art. 21, §1º)."
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - V - F",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência V/F das três afirmativas do art. 21 da Lei 6.677/1994. A primeira afirmativa é verdadeira (exercício é o efetivo desempenho das atribuições do cargo — caput); a segunda é falsa: o prazo para entrar em exercício é de 30 dias, não 15 (§1º); a terceira é verdadeira: quem não entrar em exercício no prazo é exonerado de ofício (§3º).",
            "porquePorAlternativa": {
              "a": "F-V-F — Errada — a primeira e a terceira afirmativas são verdadeiras (caput e §3º)",
              "b": "V-F-V — Certa — só a segunda afirmativa é falsa",
              "c": "F-F-V — Errada — a primeira afirmativa é verdadeira (caput)",
              "d": "V-V-V — Errada — a segunda afirmativa é falsa: o prazo é de 30 dias (§1º)",
              "e": "V-V-F — Errada — a segunda é falsa e a terceira é verdadeira (§3º)."
            }
          },
          {
            "id": "Q8-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Sobre o exercício de cargo público, nos termos da Lei Estadual nº 6677/1994 (Estatuto do Servidor Público do Estado da Bahia), analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Exercício é o efetivo desempenho das atribuições do cargo.}}\n{{negrito|(V) É de 30 (trinta) dias o prazo para o servidor entrar em exercício, contados da data da posse, ou, quando inexigível esta, da data de publicação oficial do ato de provimento.}}\n(F) O servidor que não entrar em exercício, dentro do prazo legal, será {{negrito|demitido}} de ofício.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - V - F",
                "correta": true,
                "glosa": "a terceira afirmativa é falsa: quem não entra em exercício é exonerado de ofício, não demitido (art. 21, §3º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a sequência V/F das três afirmativas do art. 21 da Lei 6.677/1994. A primeira afirmativa é verdadeira (caput); a segunda é verdadeira: o prazo é de 30 dias (§1º); a terceira é falsa: quem não entrar em exercício no prazo é exonerado de ofício, não demitido (§3º).",
            "porquePorAlternativa": {
              "a": "F-V-F — Errada — a primeira afirmativa é verdadeira (caput) e a terceira é falsa: é exoneração, não demissão",
              "b": "V-F-V — Errada — a segunda é verdadeira (§1º) e a terceira é falsa (§3º)",
              "c": "F-F-V — Errada — a primeira e a segunda afirmativas são verdadeiras (caput e §1º)",
              "d": "V-V-V — Errada — a terceira afirmativa é falsa: é exoneração de ofício (§3º)",
              "e": "V-V-F — Certa — as duas primeiras são verdadeiras e a terceira é falsa."
            }
          }
        ]
      },
      {
        "id": "Q9",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q59 — Qconcursos Q1960209; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q9",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Acerca das disposições constitucionais sobre agentes públicos, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A proibição de acumular cargos públicos estende-se a empregos e funções e abrange autarquias, fundações, empresas públicas, sociedades de economia mista e entidades do Terceiro Setor",
                "correta": true,
                "glosa": "a proibição de acumular não abrange entidades do Terceiro Setor: o art. 37, XVII traz uma lista fechada (autarquias, fundações, empresas públicas, sociedades de economia mista, suas subsidiárias e sociedades controladas)."
              },
              {
                "letra": "b",
                "texto": "É garantido ao servidor público civil o direito à livre associação sindical",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A lei reservará percentual dos cargos e empregos públicos para as pessoas portadoras de deficiência e definirá os critérios de sua admissão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A lei estabelecerá os casos de contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "É vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa INCORRETA sobre os agentes públicos (CF, art. 37).",
            "porquePorAlternativa": {
              "a": "Certa — é a alternativa incorreta que o comando pede: a proibição de acumular estende-se a empregos e funções e abrange autarquias, fundações, empresas públicas, sociedades de economia mista, suas subsidiárias e sociedades controladas, direta ou indiretamente, pelo poder público (art. 37, XVII) — \"entidades do Terceiro Setor\" não está nessa lista fechada",
              "b": "Errada — é verdadeira: é garantido ao servidor público civil o direito à livre associação sindical (art. 37, VI)",
              "c": "Errada — é verdadeira: a lei reservará percentual dos cargos e empregos públicos para as pessoas portadoras de deficiência e definirá os critérios de sua admissão (art. 37, VIII)",
              "d": "Errada — é verdadeira: a lei estabelecerá os casos de contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público (art. 37, IX)",
              "e": "Errada — é verdadeira: é vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público (art. 37, XIII)."
            }
          },
          {
            "id": "Q9-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A Constituição Federal, art. 37, VI, garante ao servidor público civil o direito à {{negrito|livre associação sindical}}. Sobre o assunto, assinale a alternativa que apresenta esse direito.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A proibição de acumular cargos públicos estende-se a empregos e funções e abrange autarquias, fundações, empresas públicas, sociedades de economia mista e entidades do Terceiro Setor",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "É garantido ao servidor público civil o direito à livre associação sindical",
                "correta": true,
                "glosa": "livre associação sindical: direito garantido ao servidor público civil (art. 37, VI)."
              },
              {
                "letra": "c",
                "texto": "A lei reservará percentual dos cargos e empregos públicos para as pessoas portadoras de deficiência e definirá os critérios de sua admissão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A lei estabelecerá os casos de contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "É vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede o direito garantido pelo art. 37, VI — a livre associação sindical.",
            "porquePorAlternativa": {
              "a": "Errada — é falsa: a proibição de acumular não abrange entidades do Terceiro Setor (art. 37, XVII)",
              "b": "Certa — é garantido ao servidor público civil o direito à livre associação sindical (art. 37, VI)",
              "c": "Errada — é verdadeira (reserva de percentual para pessoas portadoras de deficiência, art. 37, VIII), mas não é o direito pedido",
              "d": "Errada — é verdadeira (contratação por tempo determinado, art. 37, IX), mas não é o direito pedido",
              "e": "Errada — é verdadeira (vedação de vinculação ou equiparação remuneratória, art. 37, XIII), mas não é o direito pedido."
            }
          },
          {
            "id": "Q9-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "A Constituição Federal, art. 37, XIII, {{negrito|veda a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público}}. Sobre o assunto, assinale a alternativa que apresenta essa vedação.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A proibição de acumular cargos públicos estende-se a empregos e funções e abrange autarquias, fundações, empresas públicas, sociedades de economia mista e entidades do Terceiro Setor",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "É garantido ao servidor público civil o direito à livre associação sindical",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A lei reservará percentual dos cargos e empregos públicos para as pessoas portadoras de deficiência e definirá os critérios de sua admissão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A lei estabelecerá os casos de contratação por tempo determinado para atender a necessidade temporária de excepcional interesse público",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "É vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público",
                "correta": true,
                "glosa": "vedação de vinculação ou equiparação remuneratória (art. 37, XIII)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a vedação do art. 37, XIII — a vinculação ou equiparação remuneratória.",
            "porquePorAlternativa": {
              "a": "Errada — é falsa: a proibição de acumular não abrange entidades do Terceiro Setor (art. 37, XVII)",
              "b": "Errada — é verdadeira (livre associação sindical, art. 37, VI), mas não é a vedação pedida",
              "c": "Errada — é verdadeira (reserva de percentual para pessoas portadoras de deficiência, art. 37, VIII), mas não é a vedação pedida",
              "d": "Errada — é verdadeira (contratação por tempo determinado, art. 37, IX), mas não é a vedação pedida",
              "e": "Certa — é vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público (art. 37, XIII)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "titulo": "Lei 11.370/2009 — Princípios institucionais",
    "bloco": "Bloco 1",
    "materia": "Direito Administrativo",
    "leitura": [
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 3º",
        "titulo": "Princípios institucionais",
        "texto": "Art. 3º - São princípios institucionais da Polícia Civil do Estado da Bahia:\nI - a legalidade;\nII - a impessoalidade;\nIII - a moralidade;\nIV - a eficiência;\nV - a hierarquia funcional;\nVI - a disciplina funcional;\nVII - a unidade de doutrina e a unidade técnico-científica, aplicados à investigação policial;\nVIII - a indivisibilidade institucional e da investigação;\nIX - a interdisciplinaridade da investigação;\nX - a indelegabilidade das atribuições funcionais;\nXI - a proteção e promoção dos direitos da dignidade da pessoa humana;\nXII - a autonomia na execução da atividade policial.\nParágrafo único - A Polícia Civil do Estado da Bahia exercerá suas atividades de forma integrada com os demais órgãos que compõem o Sistema Estadual de Segurança Pública, visando à manutenção da segurança e da ordem pública.",
        "chaves": "os princípios institucionais são a indivisibilidade institucional e da investigação — não \"divisibilidade\" —, a hierarquia funcional, a interdisciplinaridade, a unidade de doutrina e a unidade técnico-científica, e a disciplina funcional. Na V-Q10, \"Centralização da investigação\", \"Autonomia funcional\" e \"Sigilo funcional\" não constam do art. 3º — são distratores."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Indivisibilidade, não divisibilidade; interdisciplinaridade da investigação é princípio."
      }
    ],
    "insight": "Se cobrou 'o que NÃO é princípio' → resposta é {{negrito|'Divisibilidade'}} (Q10, A). Se cobrou 'o que É princípio' → resposta é {{negrito|'Interdisciplinaridade da investigação'}} (V-Q10, C). Como descobrir: leia o comando primeiro — {{negrito|NÃO x É}} inverte tudo — depois confira a palavra: o princípio é a {{negrito|indivisibilidade}}, não a divisibilidade.",
    "questoes": [
      {
        "id": "Q10",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q60 — Qconcursos Q1960210; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q10",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A Lei Estadual nº 11.370, de 04 de fevereiro de 2009, institui a Lei Orgânica da Polícia Civil do Estado da Bahia. Sobre o assunto, assinale a alternativa que não apresenta um princípio institucional da Polícia Civil do Estado da Bahia.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Divisibilidade institucional e da investigação",
                "correta": true,
                "glosa": "divisibilidade é o que pode ser dividido; o princípio da lei é o contrário, a indivisibilidade (art. 3º, VIII): a instituição e a investigação funcionam como um todo só."
              },
              {
                "letra": "b",
                "texto": "Hierarquia funcional",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Interdisciplinaridade da investigação",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Unidade de doutrina e a unidade técnico-científica, aplicados à investigação policial",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Disciplina funcional",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que NÃO apresenta um princípio institucional (art. 3º) — a resposta tem de ser o que não está na lista do art. 3º.",
            "porquePorAlternativa": {
              "a": "Certa — é a resposta: \"Divisibilidade\" não é princípio — o princípio é a indivisibilidade institucional e da investigação (art. 3º, VIII)",
              "b": "Errada — é princípio: hierarquia funcional (art. 3º, V)",
              "c": "Errada — é princípio: interdisciplinaridade da investigação (art. 3º, IX)",
              "d": "Errada — é princípio: unidade de doutrina e unidade técnico-científica, aplicados à investigação policial (art. 3º, VII)",
              "e": "Errada — é princípio: disciplina funcional (art. 3º, VI)."
            }
          },
          {
            "id": "Q10-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A Lei 11.370/2009, art. 3º, V, traz como princípio institucional a {{negrito|hierarquia funcional}}, isto é, a subordinação entre os níveis da estrutura da Polícia Civil. Sobre o assunto, assinale a alternativa que apresenta esse princípio.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Divisibilidade institucional e da investigação",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Hierarquia funcional",
                "correta": true,
                "glosa": "hierarquia funcional: subordinação entre os níveis da estrutura (art. 3º, V)."
              },
              {
                "letra": "c",
                "texto": "Interdisciplinaridade da investigação",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Unidade de doutrina e a unidade técnico-científica, aplicados à investigação policial",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Disciplina funcional",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede o princípio institucional do art. 3º, V — a hierarquia funcional.",
            "porquePorAlternativa": {
              "a": "Errada — \"Divisibilidade\" não é princípio: o princípio é a indivisibilidade institucional e da investigação (art. 3º, VIII)",
              "b": "Certa — hierarquia funcional (art. 3º, V)",
              "c": "Errada — é princípio (interdisciplinaridade da investigação, art. 3º, IX), mas não é o pedido",
              "d": "Errada — é princípio (unidade de doutrina e unidade técnico-científica, art. 3º, VII), mas não é o pedido",
              "e": "Errada — é princípio (disciplina funcional, art. 3º, VI), mas não é o pedido."
            }
          },
          {
            "id": "Q10-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "A Lei 11.370/2009, art. 3º, VII, traz como princípio institucional a {{negrito|unidade de doutrina e a unidade técnico-científica, aplicados à investigação policial}}. Sobre o assunto, assinale a alternativa que apresenta esse princípio.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Divisibilidade institucional e da investigação",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Hierarquia funcional",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Interdisciplinaridade da investigação",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Unidade de doutrina e a unidade técnico-científica, aplicados à investigação policial",
                "correta": true,
                "glosa": "unidade de doutrina e unidade técnico-científica: aplicados à investigação policial (art. 3º, VII)."
              },
              {
                "letra": "e",
                "texto": "Disciplina funcional",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede o princípio institucional do art. 3º, VII — a unidade de doutrina e a unidade técnico-científica.",
            "porquePorAlternativa": {
              "a": "Errada — \"Divisibilidade\" não é princípio: o princípio é a indivisibilidade institucional e da investigação (art. 3º, VIII)",
              "b": "Errada — é princípio (hierarquia funcional, art. 3º, V), mas não é o pedido",
              "c": "Errada — é princípio (interdisciplinaridade da investigação, art. 3º, IX), mas não é o pedido",
              "d": "Certa — unidade de doutrina e unidade técnico-científica, aplicados à investigação policial (art. 3º, VII)",
              "e": "Errada — é princípio (disciplina funcional, art. 3º, VI), mas não é o pedido."
            }
          }
        ]
      },
      {
        "id": "V-Q10",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q10, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q10",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A Lei Estadual nº 11.370, de 04 de fevereiro de 2009, institui a Lei Orgânica da Polícia Civil do Estado da Bahia. Sobre o assunto, assinale a alternativa que apresenta um princípio institucional da Polícia Civil do Estado da Bahia.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Divisibilidade institucional e da investigação",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Centralização da investigação",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Interdisciplinaridade da investigação",
                "correta": true,
                "glosa": "interdisciplinaridade da investigação: princípio institucional (art. 3º, IX); \"divisibilidade\" é a troca da banca (o princípio é a indivisibilidade); centralização, autonomia funcional e sigilo funcional não constam do art. 3º."
              },
              {
                "letra": "d",
                "texto": "Autonomia funcional",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Sigilo funcional",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa que apresenta um princípio institucional (art. 3º) — a resposta tem de estar na lista do art. 3º.",
            "porquePorAlternativa": {
              "a": "Divisibilidade institucional e da investigação — Errada — não é princípio: o princípio é a indivisibilidade institucional e da investigação (art. 3º, VIII)",
              "b": "Centralização da investigação — Errada — não consta do art. 3º",
              "c": "Interdisciplinaridade da investigação — Certa — princípio institucional (art. 3º, IX)",
              "d": "Autonomia funcional — Errada — não consta do art. 3º",
              "e": "Sigilo funcional — Errada — não consta do art. 3º."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "titulo": "Nacionalidade — CF, art. 12",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 12, §3º",
        "titulo": "Cargos privativos de brasileiro nato",
        "texto": "§ 3º São privativos de brasileiro nato os cargos:\nI - de Presidente e Vice-Presidente da República;\nII - de Presidente da Câmara dos Deputados;\nIII - de Presidente do Senado Federal;\nIV - de Ministro do Supremo Tribunal Federal;\nV - da carreira diplomática;\nVI - de oficial das Forças Armadas.\nVII - de Ministro de Estado da Defesa.",
        "chaves": "a lista do §3º é fechada — Presidente e Vice, Presidentes da Câmara e do Senado, Ministro do STF, carreira diplomática, oficial das Forças Armadas, Ministro de Estado da Defesa. Ministro da Justiça NÃO é privativo de nato."
      },
      {
        "lei": "CF",
        "artigo": "art. 12, §4º",
        "titulo": "Perda da nacionalidade",
        "texto": "§ 4º Será declarada a perda da nacionalidade do brasileiro que:\nI - tiver cancelada sua naturalização, por sentença judicial, em virtude de fraude relacionada ao processo de naturalização ou de atentado contra a ordem constitucional e o Estado Democrático;\nII - fizer pedido expresso de perda da nacionalidade brasileira perante autoridade brasileira competente, ressalvadas situações que acarretem apatridia.\nAtenção: a Q17 foi elaborada com a redação anterior do §4º, I (\"atividade nociva ao interesse nacional\"); a redação vigente, transcrita acima, é outra (\"fraude relacionada ao processo de naturalização ou atentado contra a ordem constitucional e o Estado Democrático\"). Para a prova de 2026, vale a redação vigente.",
        "chaves": "perda por cancelamento da naturalização, por sentença judicial (§4º, I). Não há perda por imposição de naturalização pela norma estrangeira nem por reconhecimento de nacionalidade originária — nessas hipóteses a nacionalidade se mantém. Deixar de votar (não exercer a capacidade eleitoral) não é hipótese de perda."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Defesa é privativo de nato, Justiça não é; cancelamento da naturalização por sentença judicial perde a nacionalidade."
      }
    ],
    "insight": "Se cobrou cargo privativo de brasileiro nato → {{negrito|Ministro da Justiça}} NÃO é (Q11, A); o privativo é o {{negrito|Ministro da Defesa}}. Se cobrou perda da nacionalidade → {{negrito|cancelamento da naturalização por sentença judicial}} (Q17, A). Como descobrir: nato = lista do §3º ({{negrito|Defesa}} sim, {{negrito|Justiça}} não); perda = §4º, I — e as exceções ({{negrito|imposição de naturalização}} e {{negrito|nacionalidade originária}}) NÃO perdem a nacionalidade.",
    "questoes": [
      {
        "id": "Q11",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q61 — Qconcursos Q1960211; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q11",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A lei não poderá estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos nesta Constituição Federal (CF). A CF prevê cargos privativos de brasileiro nato. Sobre o assunto, assinale a alternativa que apresente um cargo que não seja privativo de brasileiro nato.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ministro de Estado da Justiça e Segurança Pública",
                "correta": true,
                "glosa": "não é privativo de brasileiro nato: o cargo não está na lista do art. 12, §3º; o privativo é o Ministro de Estado da Defesa."
              },
              {
                "letra": "b",
                "texto": "Ministro de Estado da Defesa",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Ministro do Supremo Tribunal Federal",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Cargo de carreira diplomática",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Oficial das Forças Armadas",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o cargo que {{negrito|não}} seja privativo de brasileiro nato — a resposta tem de ser um cargo fora da lista fechada do §3º.",
            "porquePorAlternativa": {
              "a": "Certa — o Ministro de Estado da Justiça e Segurança Pública não está na lista do art. 12, §3º; o privativo é o Ministro de Estado da Defesa (§3º, VII)",
              "b": "Errada — o Ministro de Estado da Defesa é privativo de brasileiro nato (art. 12, §3º, VII)",
              "c": "Errada — o Ministro do Supremo Tribunal Federal é privativo de brasileiro nato (art. 12, §3º, IV)",
              "d": "Errada — o cargo da carreira diplomática é privativo de brasileiro nato (art. 12, §3º, V)",
              "e": "Errada — o oficial das Forças Armadas é privativo de brasileiro nato (art. 12, §3º, VI)."
            }
          },
          {
            "id": "Q11-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A CF, art. 12, §3º, VII, prevê como privativo de brasileiro nato o cargo de {{negrito|Ministro de Estado da Defesa}}. Sobre o assunto, assinale a alternativa que apresente esse cargo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ministro de Estado da Justiça e Segurança Pública",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Ministro de Estado da Defesa",
                "correta": true,
                "glosa": "privativo de brasileiro nato (art. 12, §3º, VII); não confundir com o Ministro da Justiça, que não é privativo."
              },
              {
                "letra": "c",
                "texto": "Ministro do Supremo Tribunal Federal",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Cargo de carreira diplomática",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Oficial das Forças Armadas",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o cargo privativo de brasileiro nato do §3º, VII — a resposta tem de ser o Ministro da Defesa.",
            "porquePorAlternativa": {
              "a": "Errada — o Ministro de Estado da Justiça e Segurança Pública não está na lista do art. 12, §3º",
              "b": "Certa — o Ministro de Estado da Defesa é privativo de brasileiro nato (art. 12, §3º, VII)",
              "c": "Errada — o Ministro do Supremo Tribunal Federal é privativo (art. 12, §3º, IV), mas não é o do inciso VII",
              "d": "Errada — o cargo da carreira diplomática é privativo (art. 12, §3º, V), mas não é o do inciso VII",
              "e": "Errada — o oficial das Forças Armadas é privativo (art. 12, §3º, VI), mas não é o do inciso VII."
            }
          },
          {
            "id": "Q11-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A CF, art. 12, §3º, IV, prevê como privativo de brasileiro nato o cargo de {{negrito|Ministro do Supremo Tribunal Federal}}. Sobre o assunto, assinale a alternativa que apresente esse cargo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ministro de Estado da Justiça e Segurança Pública",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Ministro de Estado da Defesa",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Ministro do Supremo Tribunal Federal",
                "correta": true,
                "glosa": "privativo de brasileiro nato (art. 12, §3º, IV)."
              },
              {
                "letra": "d",
                "texto": "Cargo de carreira diplomática",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Oficial das Forças Armadas",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o cargo privativo de brasileiro nato do §3º, IV — a resposta tem de ser o Ministro do STF.",
            "porquePorAlternativa": {
              "a": "Errada — o Ministro de Estado da Justiça e Segurança Pública não está na lista do art. 12, §3º",
              "b": "Errada — o Ministro de Estado da Defesa é privativo (art. 12, §3º, VII), mas não é o do inciso IV",
              "c": "Certa — o Ministro do Supremo Tribunal Federal é privativo de brasileiro nato (art. 12, §3º, IV)",
              "d": "Errada — o cargo da carreira diplomática é privativo (art. 12, §3º, V), mas não é o do inciso IV",
              "e": "Errada — o oficial das Forças Armadas é privativo (art. 12, §3º, VI), mas não é o do inciso IV."
            }
          }
        ]
      },
      {
        "id": "Q17",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q67 — Qconcursos Q1960217; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q17",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que tange às disposições constitucionais sobre nacionalidade, assinale a alternativa em que será declarada a perda da nacionalidade.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Brasileiro que tiver cancelada sua naturalização, por sentença judicial, em virtude de atividade nociva ao interesse nacional",
                "correta": true,
                "glosa": "cancelamento da naturalização por sentença judicial é hipótese de perda da nacionalidade (art. 12, §4º, I, na redação da época da prova)."
              },
              {
                "letra": "b",
                "texto": "Brasileiro que não exercer a capacidade eleitoral ativa por 15 anos consecutivos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Brasileiro que adquirir outra nacionalidade caso haja imposição de naturalização, pela norma estrangeira, ao brasileiro residente em estado estrangeiro, como condição para permanência em seu território ou para o exercício de direitos civis",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Brasileiro que adquirir outra nacionalidade caso haja reconhecimento de nacionalidade originária pela lei estrangeira",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Brasileiro que não exercer a capacidade eleitoral passiva por 10 anos consecutivos",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a hipótese em que {{negrito|será declarada a perda}} da nacionalidade — a resposta tem de ser uma hipótese do art. 12, §4º.",
            "porquePorAlternativa": {
              "a": "Certa — o cancelamento da naturalização, por sentença judicial, é hipótese de perda (art. 12, §4º, I); na redação da época da prova, o motivo era a \"atividade nociva ao interesse nacional\"; na redação vigente (EC 131/2023), o motivo é a \"fraude relacionada ao processo de naturalização ou atentado contra a ordem constitucional e o Estado Democrático\" — o mecanismo é o mesmo, e o gabarito não muda",
              "b": "Errada — deixar de exercer a capacidade eleitoral ativa (deixar de votar) não é hipótese de perda da nacionalidade; a perda só ocorre nas hipóteses do art. 12, §4º",
              "c": "Errada — a imposição de naturalização pela norma estrangeira não acarreta perda da nacionalidade",
              "d": "Errada — o reconhecimento de nacionalidade originária pela lei estrangeira não acarreta perda da nacionalidade",
              "e": "Errada — deixar de exercer a capacidade eleitoral passiva (deixar de ser votado) não é hipótese de perda da nacionalidade."
            }
          },
          {
            "id": "Q17-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Um brasileiro residente em estado estrangeiro foi obrigado pela norma estrangeira a se naturalizar, como condição para permanecer em seu território. Sobre a perda da nacionalidade, assinale a alternativa que descreve essa situação.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Brasileiro que tiver cancelada sua naturalização, por sentença judicial, em virtude de atividade nociva ao interesse nacional",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Brasileiro que não exercer a capacidade eleitoral ativa por 15 anos consecutivos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Brasileiro que adquirir outra nacionalidade caso haja imposição de naturalização, pela norma estrangeira, ao brasileiro residente em estado estrangeiro, como condição para permanência em seu território ou para o exercício de direitos civis",
                "correta": true,
                "glosa": "imposição de naturalização pela norma estrangeira é exceção: não acarreta perda da nacionalidade."
              },
              {
                "letra": "d",
                "texto": "Brasileiro que adquirir outra nacionalidade caso haja reconhecimento de nacionalidade originária pela lei estrangeira",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Brasileiro que não exercer a capacidade eleitoral passiva por 10 anos consecutivos",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa que descreve a situação do enredo — a imposição de naturalização pela norma estrangeira.",
            "porquePorAlternativa": {
              "a": "Errada — descreve o cancelamento da naturalização por sentença judicial (art. 12, §4º, I), que é hipótese de perda, não a situação do enredo",
              "b": "Errada — deixar de exercer a capacidade eleitoral ativa não é hipótese de perda, nem é a situação do enredo",
              "c": "Certa — a imposição de naturalização pela norma estrangeira é a situação descrita, e não acarreta perda da nacionalidade",
              "d": "Errada — o reconhecimento de nacionalidade originária pela lei estrangeira é outra exceção (também não acarreta perda), mas não é a situação do enredo",
              "e": "Errada — deixar de exercer a capacidade eleitoral passiva não é hipótese de perda, nem é a situação do enredo."
            }
          },
          {
            "id": "Q17-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Um brasileiro teve reconhecida sua nacionalidade originária pela lei estrangeira. Sobre a perda da nacionalidade, assinale a alternativa que descreve essa situação.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Brasileiro que tiver cancelada sua naturalização, por sentença judicial, em virtude de atividade nociva ao interesse nacional",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Brasileiro que não exercer a capacidade eleitoral ativa por 15 anos consecutivos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Brasileiro que adquirir outra nacionalidade caso haja imposição de naturalização, pela norma estrangeira, ao brasileiro residente em estado estrangeiro, como condição para permanência em seu território ou para o exercício de direitos civis",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Brasileiro que adquirir outra nacionalidade caso haja reconhecimento de nacionalidade originária pela lei estrangeira",
                "correta": true,
                "glosa": "reconhecimento de nacionalidade originária pela lei estrangeira é exceção: não acarreta perda da nacionalidade."
              },
              {
                "letra": "e",
                "texto": "Brasileiro que não exercer a capacidade eleitoral passiva por 10 anos consecutivos",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa que descreve a situação do enredo — o reconhecimento de nacionalidade originária pela lei estrangeira.",
            "porquePorAlternativa": {
              "a": "Errada — descreve o cancelamento da naturalização por sentença judicial (art. 12, §4º, I), que é hipótese de perda, não a situação do enredo",
              "b": "Errada — deixar de exercer a capacidade eleitoral ativa não é hipótese de perda, nem é a situação do enredo",
              "c": "Errada — a imposição de naturalização pela norma estrangeira é outra exceção (também não acarreta perda), mas não é a situação do enredo",
              "d": "Certa — o reconhecimento de nacionalidade originária pela lei estrangeira é a situação descrita, e não acarreta perda da nacionalidade",
              "e": "Errada — deixar de exercer a capacidade eleitoral passiva não é hipótese de perda, nem é a situação do enredo."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "titulo": "Direitos políticos e partidos políticos",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 14, §8º",
        "titulo": "Militar alistável",
        "texto": "§ 8º O militar alistável é elegível, atendidas as seguintes condições:\nI - se contar menos de dez anos de serviço, deverá afastar-se da atividade;\nII - se contar mais de dez anos de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade.",
        "chaves": "militar com menos de 10 anos de serviço afasta-se da atividade; com mais de 10 anos, é agregado e, se eleito, passa à inatividade no ato da diplomação."
      },
      {
        "lei": "CF",
        "artigo": "art. 14, §11",
        "titulo": "Ação de impugnação de mandato",
        "texto": "§ 11 - A ação de impugnação de mandato tramitará em segredo de justiça, respondendo o autor, na forma da lei, se temerária ou de manifesta má-fé.",
        "chaves": "a ação de impugnação de mandato tramita em segredo de justiça."
      },
      {
        "lei": "CF",
        "artigo": "art. 14, §12",
        "titulo": "Consultas populares",
        "texto": "§ 12. Serão realizadas concomitantemente às eleições municipais as consultas populares sobre questões locais aprovadas pelas Câmaras Municipais e encaminhadas à Justiça Eleitoral até 90 (noventa) dias antes da data das eleições, observados os limites operacionais relativos ao número de quesitos.",
        "chaves": "consultas populares junto com as eleições municipais; encaminhadas à Justiça Eleitoral até 90 dias antes."
      },
      {
        "lei": "CF",
        "artigo": "art. 17, §2º",
        "titulo": "Registro dos estatutos",
        "texto": "§ 2º Os partidos políticos, após adquirirem personalidade jurídica, na forma da lei civil, registrarão seus estatutos no Tribunal Superior Eleitoral.",
        "chaves": "após a personalidade jurídica, registro dos estatutos no TSE."
      },
      {
        "lei": "CF",
        "artigo": "art. 17, §4º",
        "titulo": "Vedação de organização paramilitar",
        "texto": "§ 4º É vedada a utilização pelos partidos políticos de organização paramilitar.",
        "chaves": "organização paramilitar é vedada aos partidos políticos."
      },
      {
        "lei": "CF",
        "artigo": "art. 17, §7º",
        "titulo": "Fundo partidário e participação das mulheres",
        "texto": "§ 7º Os partidos políticos devem aplicar no mínimo 5% (cinco por cento) dos recursos do fundo partidário na criação e na manutenção de programas de promoção e difusão da participação política das mulheres, de acordo com os interesses intrapartidários.",
        "chaves": "mínimo de 5% do fundo partidário para programas de participação política das mulheres."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Menos de dez anos afasta-se, mais de dez agrega-se; partido aplica 5% do fundo às mulheres, sem paramilitar, com registro no TSE."
      }
    ],
    "insight": "Se cobrou militar, consultas e impugnação → V-F-V: a troca é '{{negrito|menos de 10 anos, agregado}}' (Q12, E). Se cobrou partidos políticos → tudo V: {{negrito|5% do fundo partidário para as mulheres}}, {{negrito|paramilitar vedado}}, {{negrito|registro no TSE}} (Q13, D). Como descobrir: militar com menos de 10 anos {{negrito|afasta-se}}; com mais de 10, {{negrito|agrega-se}}. Partido = {{negrito|5%}} + {{negrito|TSE}} + {{negrito|sem paramilitar}}.",
    "questoes": [
      {
        "id": "Q12",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q62 — Qconcursos Q1960212; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q12",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Acerca das disposições constitucionais sobre direitos políticos, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Serão realizadas concomitantemente às eleições municipais as consultas populares sobre questões locais aprovadas pelas Câmaras Municipais e encaminhadas à Justiça Eleitoral até 90 (noventa) dias antes da data das eleições, observados os limites operacionais relativos ao número de quesitos.}}\n(F) O militar alistável é elegível e, se contar com {{negrito|menos de dez anos}} de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade.\n{{negrito|(V) A ação de impugnação de mandato tramitará em segredo de justiça, respondendo o autor, na forma da lei, se temerária ou de manifesta má-fé.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - F - V",
                "correta": true,
                "glosa": "consultas populares (90 dias) e impugnação em segredo de justiça são verdadeiras; o militar com menos de 10 anos afasta-se, não se agrega (art. 14, §§ 8º, 11 e 12)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a sequência V/F das três afirmativas — cada uma tem de ser julgada pelo seu artigo. 1ª afirmativa: {{negrito|Verdadeira}} — as consultas populares são realizadas junto com as eleições municipais e encaminhadas à Justiça Eleitoral até 90 dias antes (art. 14, §12). 2ª afirmativa: {{negrito|Falsa}} — o militar com {{negrito|menos de dez anos}} de serviço deve {{negrito|afastar-se}} da atividade (art. 14, §8º, I); quem é agregado é o militar com {{negrito|mais de dez anos}} (§8º, II) — a troca da banca foi o \"menos de dez anos\" no lugar do \"mais de dez anos\". 3ª afirmativa: {{negrito|Verdadeira}} — a ação de impugnação de mandato tramita em segredo de justiça (art. 14, §11). A sequência certa é V-F-V:",
            "porquePorAlternativa": {
              "a": "F-V-F, Errada — a 1ª é V e a 2ª é F",
              "b": "V-V-V, Errada — a 2ª é F",
              "c": "F-F-V, Errada — a 1ª é V",
              "d": "V-V-F, Errada — a 2ª é F e a 3ª é V",
              "e": "V-F-V, Certa."
            }
          },
          {
            "id": "Q12-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Acerca das disposições constitucionais sobre direitos políticos, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Serão realizadas concomitantemente às eleições municipais as consultas populares sobre questões locais aprovadas pelas Câmaras Municipais e encaminhadas à Justiça Eleitoral até 90 (noventa) dias antes da data das eleições, observados os limites operacionais relativos ao número de quesitos.}}\n{{negrito|(V) O militar alistável é elegível e, se contar com mais de dez anos de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade.}}\n{{negrito|(V) A ação de impugnação de mandato tramitará em segredo de justiça, respondendo o autor, na forma da lei, se temerária ou de manifesta má-fé.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - V",
                "correta": true,
                "glosa": "as três são verdadeiras: consultas populares (90 dias), militar com mais de 10 anos agregado, impugnação em segredo de justiça (art. 14, §§ 8º, 11 e 12)."
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - F - V",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência V/F das três afirmativas. 1ª afirmativa: {{negrito|Verdadeira}} — consultas populares junto com as eleições municipais, encaminhadas até 90 dias antes (art. 14, §12). 2ª afirmativa: {{negrito|Verdadeira}} — o militar com {{negrito|mais de dez anos}} de serviço é agregado pela autoridade superior e, se eleito, passa à inatividade no ato da diplomação (art. 14, §8º, II). 3ª afirmativa: {{negrito|Verdadeira}} — a impugnação de mandato tramita em segredo de justiça (art. 14, §11). A sequência certa é V-V-V:",
            "porquePorAlternativa": {
              "a": "F-V-F, Errada — a 1ª é V e a 3ª é V",
              "b": "V-V-V, Certa",
              "c": "F-F-V, Errada — a 1ª e a 2ª são V",
              "d": "V-V-F, Errada — a 3ª é V",
              "e": "V-F-V, Errada — a 2ª é V."
            }
          },
          {
            "id": "Q12-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Acerca das disposições constitucionais sobre direitos políticos, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Serão realizadas concomitantemente às eleições municipais as consultas populares sobre questões locais aprovadas pelas Câmaras Municipais e encaminhadas à Justiça Eleitoral até 90 (noventa) dias antes da data das eleições, observados os limites operacionais relativos ao número de quesitos.}}\n{{negrito|(V) O militar alistável é elegível e, se contar com mais de dez anos de serviço, será agregado pela autoridade superior e, se eleito, passará automaticamente, no ato da diplomação, para a inatividade.}}\n(F) A ação de impugnação de mandato tramitará em {{negrito|audiência pública}}, respondendo o autor, na forma da lei, se temerária ou de manifesta má-fé.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - F",
                "correta": true,
                "glosa": "as duas primeiras são verdadeiras; a terceira é falsa (a impugnação tramita em segredo de justiça, não em audiência pública)."
              },
              {
                "letra": "e",
                "texto": "V - F - V",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a sequência V/F das três afirmativas. 1ª afirmativa: {{negrito|Verdadeira}} — consultas populares junto com as eleições municipais, encaminhadas até 90 dias antes (art. 14, §12). 2ª afirmativa: {{negrito|Verdadeira}} — o militar com mais de dez anos é agregado (art. 14, §8º, II). 3ª afirmativa: {{negrito|Falsa}} — a ação de impugnação de mandato tramita em {{negrito|segredo de justiça}} (art. 14, §11), não em audiência pública. A sequência certa é V-V-F:",
            "porquePorAlternativa": {
              "a": "F-V-F, Errada — a 1ª é V e a 2ª é V",
              "b": "V-V-V, Errada — a 3ª é F",
              "c": "F-F-V, Errada — a 1ª e a 2ª são V e a 3ª é F",
              "d": "V-V-F, Certa",
              "e": "V-F-V, Errada — a 2ª é V e a 3ª é F."
            }
          }
        ]
      },
      {
        "id": "Q13",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q63 — Qconcursos Q1960213; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q13",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que se refere às disposições constitucionais sobre partidos políticos, analise as afirmativas abaixo.\nI. Os partidos políticos devem aplicar no mínimo 5% (cinco por cento) dos recursos do fundo partidário na criação e na manutenção de programas de promoção e difusão da participação política das mulheres, de acordo com os interesses intrapartidários.\nII. É vedada a utilização pelos partidos políticos de organização paramilitar.\nIII. Os partidos políticos, após adquirirem personalidade jurídica, na forma da lei civil, registrarão seus estatutos no Tribunal Superior Eleitoral.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": true,
                "glosa": "as três afirmativas são verdadeiras: 5% do fundo partidário para as mulheres (§7º), organização paramilitar vedada (§4º), registro dos estatutos no TSE (§2º)."
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede quais afirmativas estão corretas — cada uma tem de ser julgada pelo seu parágrafo do art. 17. I: {{negrito|Verdadeira}} — mínimo de 5% do fundo partidário para programas de participação política das mulheres (art. 17, §7º). II: {{negrito|Verdadeira}} — organização paramilitar é vedada aos partidos políticos (art. 17, §4º). III: {{negrito|Verdadeira}} — após a personalidade jurídica, os estatutos são registrados no Tribunal Superior Eleitoral (art. 17, §2º). As três estão corretas:",
            "porquePorAlternativa": {
              "a": "I apenas, Errada — II e III também estão corretas",
              "b": "I e II apenas, Errada — III também está correta",
              "c": "II e III apenas, Errada — I também está correta",
              "d": "I, II e III, Certa",
              "e": "I e III apenas, Errada — II também está correta."
            }
          },
          {
            "id": "Q13-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "No que se refere às disposições constitucionais sobre partidos políticos, analise as afirmativas abaixo.\nI. Os partidos políticos devem aplicar no mínimo 5% (cinco por cento) dos recursos do fundo partidário na criação e na manutenção de programas de promoção e difusão da participação política das mulheres, de acordo com os interesses intrapartidários.\nII. É vedada a utilização pelos partidos políticos de organização paramilitar.\nIII. Os partidos políticos, após adquirirem personalidade jurídica, na forma da lei civil, registrarão seus estatutos no {{negrito|Tribunal Regional Eleitoral}}.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": true,
                "glosa": "I e II são verdadeiras; a III é falsa (o registro é no TSE, §2º)."
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede quais afirmativas estão corretas. I: {{negrito|Verdadeira}} — mínimo de 5% do fundo partidário para as mulheres (art. 17, §7º). II: {{negrito|Verdadeira}} — organização paramilitar vedada (art. 17, §4º). III: {{negrito|Falsa}} — os estatutos são registrados no {{negrito|Tribunal Superior Eleitoral}}, não no Tribunal Regional Eleitoral (art. 17, §2º). Só I e II estão corretas:",
            "porquePorAlternativa": {
              "a": "I apenas, Errada — II também está correta",
              "b": "I e II apenas, Certa",
              "c": "II e III apenas, Errada — I está correta e III está errada",
              "d": "I, II e III, Errada — III está errada",
              "e": "I e III apenas, Errada — II está correta e III está errada."
            }
          },
          {
            "id": "Q13-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "No que se refere às disposições constitucionais sobre partidos políticos, analise as afirmativas abaixo.\nI. Os partidos políticos devem aplicar no mínimo {{negrito|10% (dez por cento)}} dos recursos do fundo partidário na criação e na manutenção de programas de promoção e difusão da participação política das mulheres, de acordo com os interesses intrapartidários.\nII. É vedada a utilização pelos partidos políticos de organização paramilitar.\nIII. Os partidos políticos, após adquirirem personalidade jurídica, na forma da lei civil, registrarão seus estatutos no Tribunal Superior Eleitoral.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": true,
                "glosa": "a I é falsa (o mínimo é 5%, não 10%, §7º); II e III são verdadeiras."
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede quais afirmativas estão corretas. I: {{negrito|Falsa}} — o mínimo é {{negrito|5%}} do fundo partidário, não 10% (art. 17, §7º). II: {{negrito|Verdadeira}} — organização paramilitar vedada (art. 17, §4º). III: {{negrito|Verdadeira}} — registro dos estatutos no Tribunal Superior Eleitoral (art. 17, §2º). Só II e III estão corretas:",
            "porquePorAlternativa": {
              "a": "I apenas, Errada — I está errada e II e III estão corretas",
              "b": "I e II apenas, Errada — I está errada e III está correta",
              "c": "II e III apenas, Certa",
              "d": "I, II e III, Errada — I está errada",
              "e": "I e III apenas, Errada — I está errada e II está correta."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "titulo": "Estados federados — incorporação e características",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 18, §3º",
        "titulo": "Incorporação, subdivisão ou desmembramento de Estados",
        "texto": "§ 3º Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de plebiscito, e do Congresso Nacional, por lei complementar.",
        "chaves": "incorporação, subdivisão ou desmembramento — plebiscito da população interessada + Congresso Nacional, por lei complementar. \"Lei estadual\" e \"referendo\" são as trocas da banca."
      },
      {
        "lei": "CF",
        "artigo": "art. 1º, I",
        "titulo": "Soberania",
        "texto": "Art. 1º A República Federativa do Brasil, formada pela união indissolúvel dos Estados e Municípios e do Distrito Federal, constitui-se em Estado Democrático de Direito e tem como fundamentos: I - a soberania;",
        "chaves": "a soberania é só da União — não é característica dos Estados federados, que têm autoadministração, autonomia, autogoverno e autolegislação."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Incorporar, subdividir ou desmembrar é plebiscito mais Congresso por lei complementar; soberania é só da União."
      }
    ],
    "insight": "Se cobrou incorporação, subdivisão ou desmembramento de Estados → {{negrito|plebiscito + Congresso Nacional, por lei complementar}} (Q14, B). Se cobrou o que NÃO é característica dos Estados → {{negrito|soberania}} (Q15, E). Como descobrir: '{{negrito|lei estadual}}' e '{{negrito|referendo}}' são as trocas da banca; a soberania é só da União.",
    "questoes": [
      {
        "id": "Q14",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q64 — Qconcursos Q1960214; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q14",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Acerca do procedimento para incorporação, subdivisão ou desmembramento dos Estados, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A incorporação, subdivisão ou desmembramento de Estados far-se-ão por lei estadual, dentro do período determinado por Lei Complementar Federal, e dependerão de consulta prévia, mediante plebiscito, à população diretamente interessada, após divulgação dos Estudos de Viabilidade, apresentados e publicados na forma da lei",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de plebiscito, e do Congresso Nacional, por lei complementar",
                "correta": true,
                "glosa": "plebiscito é a consulta prévia à população; lei complementar é a lei do Congresso Nacional para esse procedimento (art. 18, §3º)."
              },
              {
                "letra": "c",
                "texto": "A incorporação, subdivisão ou desmembramento de Estados far-se-ão por lei estadual, dentro do período determinado por Lei Complementar Federal, e dependerão de consulta prévia, mediante referendo, à população diretamente interessada, após divulgação dos Estudos de Viabilidade, apresentados e publicados na forma da lei",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de plebiscito, e das respectivas Assembleias Legislativas, por lei",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de referendo, e do Congresso Nacional, por lei complementar",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o procedimento {{negrito|correto}} — a resposta tem de trazer plebiscito + Congresso Nacional, por lei complementar (art. 18, §3º).",
            "porquePorAlternativa": {
              "a": "Errada — o procedimento não é por {{negrito|lei estadual}}, nem depende de Estudos de Viabilidade: é plebiscito + Congresso Nacional, por lei complementar",
              "b": "Certa — plebiscito da população diretamente interessada + Congresso Nacional, por lei complementar (art. 18, §3º)",
              "c": "Errada — {{negrito|lei estadual}} e {{negrito|referendo}}: o procedimento é por lei complementar do Congresso Nacional e a consulta é plebiscito, não referendo",
              "d": "Errada — a aprovação não é das {{negrito|Assembleias Legislativas, por lei}}: é do Congresso Nacional, por lei complementar",
              "e": "Errada — a consulta é {{negrito|plebiscito}}, não referendo."
            }
          },
          {
            "id": "Q14-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, mediante aprovação da população diretamente interessada, através de plebiscito, e das respectivas {{negrito|Assembleias Legislativas, por lei}}. Sobre o assunto, assinale a alternativa que descreve esse procedimento.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A incorporação, subdivisão ou desmembramento de Estados far-se-ão por lei estadual, dentro do período determinado por Lei Complementar Federal, e dependerão de consulta prévia, mediante plebiscito, à população diretamente interessada, após divulgação dos Estudos de Viabilidade, apresentados e publicados na forma da lei",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de plebiscito, e do Congresso Nacional, por lei complementar",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A incorporação, subdivisão ou desmembramento de Estados far-se-ão por lei estadual, dentro do período determinado por Lei Complementar Federal, e dependerão de consulta prévia, mediante referendo, à população diretamente interessada, após divulgação dos Estudos de Viabilidade, apresentados e publicados na forma da lei",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de plebiscito, e das respectivas Assembleias Legislativas, por lei",
                "correta": true,
                "glosa": "descreve o procedimento com aprovação das Assembleias Legislativas (não é o da CF, art. 18, §3º — é o Congresso Nacional, por lei complementar)."
              },
              {
                "letra": "e",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de referendo, e do Congresso Nacional, por lei complementar",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa que descreve o procedimento do enredo — aprovação pelas Assembleias Legislativas, por lei.",
            "porquePorAlternativa": {
              "a": "Errada — descreve o procedimento por {{negrito|lei estadual}}, com Estudos de Viabilidade, que não é o do enredo nem o da CF",
              "b": "Errada — descreve o procedimento correto da CF (plebiscito + Congresso Nacional, por lei complementar, art. 18, §3º), mas não o procedimento do enredo",
              "c": "Errada — descreve o procedimento por lei estadual e com {{negrito|referendo}}",
              "d": "Certa — descreve o procedimento do enredo: aprovação da população por plebiscito e das respectivas Assembleias Legislativas, por lei",
              "e": "Errada — descreve o procedimento com {{negrito|referendo}}, não com as Assembleias Legislativas."
            }
          },
          {
            "id": "Q14-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, mediante aprovação da população diretamente interessada, através de {{negrito|referendo}}, e do Congresso Nacional, por lei complementar. Sobre o assunto, assinale a alternativa que descreve esse procedimento.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A incorporação, subdivisão ou desmembramento de Estados far-se-ão por lei estadual, dentro do período determinado por Lei Complementar Federal, e dependerão de consulta prévia, mediante plebiscito, à população diretamente interessada, após divulgação dos Estudos de Viabilidade, apresentados e publicados na forma da lei",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de plebiscito, e do Congresso Nacional, por lei complementar",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A incorporação, subdivisão ou desmembramento de Estados far-se-ão por lei estadual, dentro do período determinado por Lei Complementar Federal, e dependerão de consulta prévia, mediante referendo, à população diretamente interessada, após divulgação dos Estudos de Viabilidade, apresentados e publicados na forma da lei",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de plebiscito, e das respectivas Assembleias Legislativas, por lei",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os Estados podem incorporar-se entre si, subdividir-se ou desmembrar-se para se anexarem a outros, ou formarem novos Estados ou Territórios Federais, mediante aprovação da população diretamente interessada, através de referendo, e do Congresso Nacional, por lei complementar",
                "correta": true,
                "glosa": "descreve o procedimento com referendo (não é o da CF, art. 18, §3º — é plebiscito, não referendo)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa que descreve o procedimento do enredo — aprovação por referendo.",
            "porquePorAlternativa": {
              "a": "Errada — descreve o procedimento por {{negrito|lei estadual}}, com Estudos de Viabilidade",
              "b": "Errada — descreve o procedimento correto da CF (plebiscito + Congresso Nacional, por lei complementar, art. 18, §3º), mas com plebiscito, não com referendo",
              "c": "Errada — descreve o procedimento por lei estadual e com referendo, mas com lei estadual, não com o Congresso Nacional",
              "d": "Errada — descreve o procedimento com as {{negrito|Assembleias Legislativas, por lei}}, não com referendo e Congresso Nacional",
              "e": "Certa — descreve o procedimento do enredo: aprovação da população por referendo e do Congresso Nacional, por lei complementar."
            }
          }
        ]
      },
      {
        "id": "Q15",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q65 — Qconcursos Q1960215; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q15",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que se refere aos Estados Federados, assinale que não apresenta uma de suas características.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Autoadministração",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Autonomia",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Autogoverno",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Autolegislação",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Soberania",
                "correta": true,
                "glosa": "soberania é o poder supremo e independente do Estado; os Estados federados não a têm — ela é só da União (CF, art. 1º, I)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que {{negrito|não}} é característica dos Estados federados.",
            "porquePorAlternativa": {
              "a": "Errada — a autoadministração é característica dos Estados: administram-se com órgãos e recursos próprios",
              "b": "Errada — a autonomia é característica dos Estados: organizam-se e governam-se dentro dos limites da CF",
              "c": "Errada — o autogoverno é característica dos Estados: elegem os próprios governantes",
              "d": "Errada — a autolegislação é característica dos Estados: elaboram as próprias leis dentro da CF",
              "e": "Certa — a soberania {{negrito|não}} é característica dos Estados federados: ela é só da União, fundamento da República (CF, art. 1º, I)."
            }
          },
          {
            "id": "Q15-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Os Estados federados {{negrito|organizam-se e governam-se dentro dos limites da Constituição Federal}}, com capacidade própria de decisão. Sobre o assunto, assinale a alternativa que apresenta essa característica dos Estados.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Autoadministração",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Autonomia",
                "correta": true,
                "glosa": "autonomia é a capacidade de organização e governo próprios dentro da CF."
              },
              {
                "letra": "c",
                "texto": "Autogoverno",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Autolegislação",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Soberania",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a característica descrita no enredo — organizar-se e governar-se dentro da CF, com capacidade própria de decisão.",
            "porquePorAlternativa": {
              "a": "Errada — a autoadministração é a capacidade de o Estado se administrar com órgãos e recursos próprios, não a capacidade de organização e governo próprios",
              "b": "Certa — a autonomia é a capacidade de organização e governo próprios dentro da Constituição Federal",
              "c": "Errada — o autogoverno é a capacidade de eleger os próprios governantes, não a de se organizar e governar dentro da CF",
              "d": "Errada — a autolegislação é a capacidade de elaborar as próprias leis, não a de se organizar e governar dentro da CF",
              "e": "Errada — a soberania não é característica dos Estados federados: é só da União (CF, art. 1º, I)."
            }
          },
          {
            "id": "Q15-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Os Estados federados {{negrito|elegem seus próprios governantes}} — Governador e Deputados Estaduais — sem interferência da União. Sobre o assunto, assinale a alternativa que apresenta essa característica dos Estados.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Autoadministração",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Autonomia",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Autogoverno",
                "correta": true,
                "glosa": "autogoverno é a capacidade de eleger os próprios governantes."
              },
              {
                "letra": "d",
                "texto": "Autolegislação",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Soberania",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a característica descrita no enredo — eleger os próprios governantes.",
            "porquePorAlternativa": {
              "a": "Errada — a autoadministração é a capacidade de o Estado se administrar com órgãos e recursos próprios, não a de eleger governantes",
              "b": "Errada — a autonomia é a capacidade de organização e governo próprios dentro da CF, não especificamente a de eleger governantes",
              "c": "Certa — o autogoverno é a capacidade de eleger os próprios governantes",
              "d": "Errada — a autolegislação é a capacidade de elaborar as próprias leis, não a de eleger governantes",
              "e": "Errada — a soberania não é característica dos Estados federados: é só da União (CF, art. 1º, I)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "titulo": "Territórios Federais",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 18, §2º",
        "titulo": "Territórios Federais",
        "texto": "§ 2º Os Territórios Federais integram a União, e sua criação, transformação em Estado ou reintegração ao Estado de origem serão reguladas em lei complementar.",
        "chaves": "os Territórios integram a União; criação, transformação em Estado ou reintegração ao Estado de origem por lei complementar."
      },
      {
        "lei": "CF",
        "artigo": "art. 33",
        "titulo": "Organização dos Territórios",
        "texto": "Art. 33. A lei disporá sobre a organização administrativa e judiciária dos Territórios.\n§ 1º Os Territórios poderão ser divididos em Municípios, aos quais se aplicará, no que couber, o disposto no Capítulo IV deste Título.\n§ 2º As contas do Governo do Território serão submetidas ao Congresso Nacional, com parecer prévio do Tribunal de Contas da União.\n§ 3º Nos Territórios Federais com mais de cem mil habitantes, além do Governador nomeado na forma desta Constituição, haverá órgãos judiciários de primeira e segunda instância, membros do Ministério Público e defensores públicos federais; a lei disporá sobre as eleições para a Câmara Territorial e sua competência deliberativa.",
        "chaves": "os Territórios podem ser divididos em Municípios (§1º) — diferente do Distrito Federal, que não pode (CF, art. 32). Os Territórios têm personalidade jurídica, mas não têm autonomia política. Hoje não existe nenhum Território Federal no Brasil."
      },
      {
        "lei": "CF",
        "artigo": "art. 32, caput",
        "titulo": "Distrito Federal (contraste com os Territórios)",
        "texto": "Art. 32. O Distrito Federal, vedada sua divisão em Municípios, reger-se-á por lei orgânica, votada em dois turnos com interstício mínimo de dez dias, e aprovada por dois terços da Câmara Legislativa, que a promulgará, atendidos os princípios estabelecidos nesta Constituição.",
        "chaves": "é vedada a divisão do Distrito Federal em Municípios — o DF {{negrito|não pode}} ser dividido em Municípios, ao contrário dos Territórios Federais (art. 33, §1º)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Território tem personalidade jurídica sem autonomia política, pode ser dividido em Municípios e hoje não existe nenhum."
      }
    ],
    "insight": "Se cobrou 'apesar de terem personalidade jurídica, os Territórios {{negrito|não são dotados de autonomia política}}' → verdadeira (Q16). Se cobrou com os valores trocados → a sequência é F-V-F: {{negrito|sem autonomia}}, {{negrito|podem ser divididos em Municípios}}, e hoje {{negrito|não existe nenhum}} (V-Q16, B). Como descobrir: pergunte 'quem pode ser dividido em Municípios?' — Território {{negrito|sim}}, DF {{negrito|não}} — e 'existe algum hoje?' — {{negrito|não}}.",
    "questoes": [
      {
        "id": "Q16",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q66 — Qconcursos Q1960216; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q16",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Acerca dos Territórios Federais, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Apesar de terem personalidade jurídica, os Territórios Federais não são dotados de autonomia política.}}\n(F) Assim, como o Distrito Federal, os Territórios {{negrito|não podem}} ser divididos em Municípios.\n{{negrito|(V) Atualmente não existem Territórios Federais no Brasil.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - F - V",
                "correta": true,
                "glosa": "os Territórios têm personalidade jurídica, mas não autonomia política; podem ser divididos em Municípios (art. 33, §1º) — quem não pode é o DF; hoje não existe nenhum Território Federal no Brasil."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a sequência V/F das três afirmativas. 1ª afirmativa: {{negrito|Verdadeira}} — os Territórios Federais têm personalidade jurídica, mas não são dotados de autonomia política (integram a União, art. 18, §2º). 2ª afirmativa: {{negrito|Falsa}} — os Territórios {{negrito|podem}} ser divididos em Municípios (art. 33, §1º); quem não pode ser dividido em Municípios é o Distrito Federal (art. 32) — a troca da banca foi o \"{{negrito|não podem}}\". 3ª afirmativa: {{negrito|Verdadeira}} — atualmente não existem Territórios Federais no Brasil. A sequência certa é V-F-V:",
            "porquePorAlternativa": {
              "a": "F-V-F, Errada — a 1ª é V e a 2ª é F",
              "b": "V-V-V, Errada — a 2ª é F",
              "c": "F-F-V, Errada — a 1ª é V",
              "d": "V-V-F, Errada — a 2ª é F e a 3ª é V",
              "e": "V-F-V, Certa."
            }
          },
          {
            "id": "Q16-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Acerca dos Territórios Federais, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Apesar de terem personalidade jurídica, os Territórios Federais não são dotados de autonomia política.}}\n{{negrito|(V) Os Territórios Federais podem ser divididos em Municípios.}}\n{{negrito|(V) Atualmente não existem Territórios Federais no Brasil.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - V",
                "correta": true,
                "glosa": "as três são verdadeiras: sem autonomia política, podem ser divididos em Municípios, e hoje não existe nenhum."
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - F - V",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência V/F das três afirmativas. 1ª afirmativa: {{negrito|Verdadeira}} — os Territórios têm personalidade jurídica, mas não autonomia política (art. 18, §2º). 2ª afirmativa: {{negrito|Verdadeira}} — os Territórios podem ser divididos em Municípios (art. 33, §1º). 3ª afirmativa: {{negrito|Verdadeira}} — hoje não existe nenhum Território Federal no Brasil. A sequência certa é V-V-V:",
            "porquePorAlternativa": {
              "a": "F-V-F, Errada — a 1ª e a 2ª são V e a 3ª é V",
              "b": "V-V-V, Certa",
              "c": "F-F-V, Errada — a 1ª e a 2ª são V",
              "d": "V-V-F, Errada — a 3ª é V",
              "e": "V-F-V, Errada — a 2ª é V."
            }
          },
          {
            "id": "Q16-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Acerca dos Territórios Federais, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Apesar de terem personalidade jurídica, os Territórios Federais não são dotados de autonomia política.}}\n{{negrito|(V) Os Territórios Federais podem ser divididos em Municípios.}}\n(F) Atualmente {{negrito|existem}} Territórios Federais no Brasil.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - F",
                "correta": true,
                "glosa": "as duas primeiras são verdadeiras; a terceira é falsa (hoje não existe nenhum Território Federal no Brasil)."
              },
              {
                "letra": "e",
                "texto": "V - F - V",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a sequência V/F das três afirmativas. 1ª afirmativa: {{negrito|Verdadeira}} — os Territórios têm personalidade jurídica, mas não autonomia política (art. 18, §2º). 2ª afirmativa: {{negrito|Verdadeira}} — os Territórios podem ser divididos em Municípios (art. 33, §1º). 3ª afirmativa: {{negrito|Falsa}} — hoje {{negrito|não existe}} nenhum Território Federal no Brasil — a troca foi o \"{{negrito|existem}}\". A sequência certa é V-V-F:",
            "porquePorAlternativa": {
              "a": "F-V-F, Errada — a 1ª e a 2ª são V e a 3ª é F",
              "b": "V-V-V, Errada — a 3ª é F",
              "c": "F-F-V, Errada — a 1ª e a 2ª são V",
              "d": "V-V-F, Certa",
              "e": "V-F-V, Errada — a 2ª é V e a 3ª é F."
            }
          }
        ]
      },
      {
        "id": "V-Q16",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q16, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q16",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Acerca dos Territórios Federais, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n(F) Os Territórios Federais {{negrito|são dotados de autonomia política}}.\n{{negrito|(V) Os Territórios Federais podem ser divididos em Municípios.}}\n(F) Atualmente {{negrito|existem}} Territórios Federais no Brasil.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "F - V - F",
                "correta": true,
                "glosa": "os Territórios não têm autonomia política; podem ser divididos em Municípios (art. 33, §1º); hoje não existe nenhum Território Federal no Brasil."
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - V - F",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência V/F das três afirmativas. 1ª afirmativa: {{negrito|Falsa}} — os Territórios Federais {{negrito|não}} são dotados de autonomia política (integram a União, art. 18, §2º). 2ª afirmativa: {{negrito|Verdadeira}} — os Territórios podem ser divididos em Municípios (art. 33, §1º). 3ª afirmativa: {{negrito|Falsa}} — hoje {{negrito|não existe}} nenhum Território Federal no Brasil. A sequência certa é F-V-F:",
            "porquePorAlternativa": {
              "a": "V-V-V, Errada — a 1ª é F e a 3ª é F",
              "b": "F-V-F, Certa",
              "c": "V-F-V, Errada — a 1ª é F, a 2ª é V e a 3ª é F",
              "d": "F-F-V, Errada — a 2ª é V e a 3ª é F",
              "e": "V-V-F, Errada — a 1ª é F."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "titulo": "Ordem social e seguridade social",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 193",
        "titulo": "Ordem social",
        "texto": "Art. 193. A ordem social tem como base o primado do trabalho, e como objetivo o bem-estar e a justiça sociais.\nParágrafo único. O Estado exercerá a função de planejamento das políticas sociais, assegurada, na forma da lei, a participação da sociedade nos processos de formulação, de monitoramento, de controle e de avaliação dessas políticas.",
        "chaves": "a ordem social tem como base o primado do trabalho e como objetivo o bem-estar e a justiça sociais."
      },
      {
        "lei": "CF",
        "artigo": "art. 194",
        "titulo": "Seguridade social",
        "texto": "Art. 194. A seguridade social compreende um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social.\nParágrafo único. Compete ao Poder Público, nos termos da lei, organizar a seguridade social, com base nos seguintes objetivos:\nI - universalidade da cobertura e do atendimento;\nII - uniformidade e equivalência dos benefícios e serviços às populações urbanas e rurais;\nIII - seletividade e distributividade na prestação dos benefícios e serviços;\nIV - irredutibilidade do valor dos benefícios;\nV - eqüidade na forma de participação no custeio;\nVI - diversidade da base de financiamento, identificando-se, em rubricas contábeis específicas para cada área, as receitas e as despesas vinculadas a ações de saúde, previdência e assistência social, preservado o caráter contributivo da previdência social;\nVII - caráter democrático e descentralizado da administração, mediante gestão quadripartite, com participação dos trabalhadores, dos empregadores, dos aposentados e do Governo nos órgãos colegiados.",
        "chaves": "a seguridade social é saúde, previdência e assistência social; um dos objetivos é a universalidade da cobertura e do atendimento (parágrafo único, I)."
      },
      {
        "lei": "CF",
        "artigo": "art. 195, caput",
        "titulo": "Financiamento da seguridade social",
        "texto": "Art. 195. A seguridade social será financiada por toda a sociedade, de forma direta e indireta, nos termos da lei, mediante recursos provenientes dos orçamentos da União, dos Estados, do Distrito Federal e dos Municípios, e das seguintes contribuições sociais:\nI - do empregador, da empresa e da entidade a ela equiparada na forma da lei, incidentes sobre:\na) a folha de salários e demais rendimentos do trabalho pagos ou creditados, a qualquer título, à pessoa física que lhe preste serviço, mesmo sem vínculo empregatício;\nb) a receita ou o faturamento;\nc) o lucro;\nII - do trabalhador e dos demais segurados da previdência social, podendo ser adotadas alíquotas progressivas de acordo com o valor do salário de contribuição, não incidindo contribuição sobre aposentadoria e pensão concedidas pelo Regime Geral de Previdência Social;\nIII - sobre a receita de concursos de prognósticos.\nIV - do importador de bens ou serviços do exterior, ou de quem a lei a ele equiparar.\nV - sobre bens e serviços, nos termos de lei complementar.",
        "chaves": "a seguridade social é financiada por toda a sociedade, de forma direta e indireta."
      },
      {
        "lei": "CF",
        "artigo": "art. 195, §1º",
        "titulo": "Receitas dos Estados, do DF e dos Municípios",
        "texto": "§ 1º As receitas dos Estados, do Distrito Federal e dos Municípios destinadas à seguridade social constarão dos respectivos orçamentos, não integrando o orçamento da União.",
        "chaves": "as receitas dos Estados, do Distrito Federal e dos Municípios destinadas à seguridade social constarão dos respectivos orçamentos, não integrando o orçamento da União."
      },
      {
        "lei": "CF",
        "artigo": "art. 3º, III",
        "titulo": "Objetivo fundamental da República (distrator da Q18)",
        "texto": "Art. 3º Constituem objetivos fundamentais da República Federativa do Brasil:\nIII - erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais;",
        "chaves": "erradicar a pobreza e reduzir as desigualdades sociais é objetivo fundamental da República (art. 3º, III) — é o gancho da alternativa \"Igualdade social\" da Q18, mas não é a base da ordem social, que é o primado do trabalho (art. 193)."
      },
      {
        "lei": "CF",
        "artigo": "art. 5º, XXII e XXIII",
        "titulo": "Direito de propriedade (distrator da Q18)",
        "texto": "XXII - é garantido o direito de propriedade;\nXXIII - a propriedade atenderá a sua função social;",
        "chaves": "o direito de propriedade é garantido (art. 5º, XXII) e a propriedade atenderá a sua função social (XXIII) — é o gancho da alternativa \"Defesa da propriedade\" da Q18, mas não é a base da ordem social (art. 193)."
      },
      {
        "lei": "CF",
        "artigo": "",
        "titulo": "Da Defesa do Estado e das Instituições Democráticas (distrator da Q18)",
        "texto": "Título V — Da Defesa do Estado e Das Instituições Democráticas (arts. 136 a 144: estado de defesa, estado de sítio e segurança pública).",
        "chaves": "a defesa do Estado e das instituições democráticas é o tema do Título V da CF (arts. 136 a 144) — é o gancho da alternativa \"Defesa das instituições\" da Q18, mas não é a base da ordem social (art. 193)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Ordem social é o primado do trabalho; seguridade é financiada por toda a sociedade, com universalidade da cobertura e do atendimento."
      }
    ],
    "insight": "Se cobrou a base da ordem social → {{negrito|primado do trabalho}} (Q18, B). Se cobrou a seguridade social → tudo V: {{negrito|financiada por toda a sociedade}}, {{negrito|universalidade da cobertura e do atendimento}} (Q19, D). Como descobrir: ordem social = {{negrito|trabalho}}; seguridade = {{negrito|toda a sociedade}} + {{negrito|universalidade}}.",
    "questoes": [
      {
        "id": "Q18",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q68 — Qconcursos Q1960218; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q18",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Acerca das disposições da Constituição Federal de 1988, assinale a alternativa que apresenta a base da Ordem Social.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Assistência social",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Primado do trabalho",
                "correta": true,
                "glosa": "primado é a primazia, a base: a ordem social se assenta no trabalho (art. 193)."
              },
              {
                "letra": "c",
                "texto": "Igualdade social",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Defesa da propriedade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Defesa das instituições",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a {{negrito|base}} da Ordem Social — a resposta tem de ser o que o art. 193 diz que é a base.",
            "porquePorAlternativa": {
              "a": "Errada — a assistência social é um dos direitos assegurados pela seguridade social (art. 194: saúde, previdência e assistência social), não a base da ordem social",
              "b": "Certa — a ordem social tem como base o primado do trabalho (art. 193)",
              "c": "Errada — a igualdade social (reduzir as desigualdades sociais) é objetivo fundamental da República (art. 3º, III), não a base da ordem social",
              "d": "Errada — a defesa da propriedade é um direito garantido (art. 5º, XXII), com a função social da propriedade (XXIII), não a base da ordem social",
              "e": "Errada — a defesa das instituições é tema da defesa do Estado (Título V, arts. 136 a 144), não a base da ordem social."
            }
          },
          {
            "id": "Q18-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A seguridade social compreende um conjunto integrado de ações destinadas a assegurar os direitos relativos à {{negrito|saúde, à previdência e à assistência social}}. Sobre o assunto, assinale a alternativa que apresenta um desses direitos.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Assistência social",
                "correta": true,
                "glosa": "assistência social é um dos direitos da seguridade social (art. 194) — mas não é a base da ordem social, que é o primado do trabalho (art. 193)."
              },
              {
                "letra": "b",
                "texto": "Primado do trabalho",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Igualdade social",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Defesa da propriedade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Defesa das instituições",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede um dos direitos assegurados pela seguridade social — a resposta tem de ser um dos três do art. 194.",
            "porquePorAlternativa": {
              "a": "Certa — a assistência social é um dos direitos relativos à seguridade social (art. 194: saúde, previdência e assistência social)",
              "b": "Errada — o primado do trabalho é a base da ordem social (art. 193), não um direito da seguridade social",
              "c": "Errada — a igualdade social (reduzir as desigualdades sociais) é objetivo fundamental da República (art. 3º, III), não um direito da seguridade social",
              "d": "Errada — a defesa da propriedade é um direito garantido (art. 5º, XXII), não um direito da seguridade social",
              "e": "Errada — a defesa das instituições é tema do Título V (arts. 136 a 144), não um direito da seguridade social."
            }
          },
          {
            "id": "Q18-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Um dos objetivos fundamentais da República é erradicar a pobreza e {{negrito|reduzir as desigualdades sociais}}. Sobre o assunto, assinale a alternativa que apresenta esse valor.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Assistência social",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Primado do trabalho",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Igualdade social",
                "correta": true,
                "glosa": "igualdade social é um valor da República (art. 3º, III) — mas a base da ordem social é o primado do trabalho (art. 193)."
              },
              {
                "letra": "d",
                "texto": "Defesa da propriedade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Defesa das instituições",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o valor do enredo — reduzir as desigualdades sociais, objetivo fundamental da República.",
            "porquePorAlternativa": {
              "a": "Errada — a assistência social é um dos direitos da seguridade social (art. 194), não o valor do enredo",
              "b": "Errada — o primado do trabalho é a base da ordem social (art. 193), não o valor do enredo",
              "c": "Certa — a igualdade social (reduzir as desigualdades sociais e regionais) é objetivo fundamental da República (art. 3º, III)",
              "d": "Errada — a defesa da propriedade é um direito garantido (art. 5º, XXII), não o valor do enredo",
              "e": "Errada — a defesa das instituições é tema do Título V (arts. 136 a 144), não o valor do enredo."
            }
          }
        ]
      },
      {
        "id": "Q19",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q69 — Qconcursos Q1960219; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q19",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Sobre as disposições constitucionais sobre seguridade social, analise as afirmativas abaixo.\nI. A seguridade social será financiada por toda a sociedade, de forma direta e indireta, nos termos da lei, mediante recursos provenientes dos orçamentos da União, dos Estados, do Distrito Federal e dos Municípios, e das contribuições sociais elencadas na Constituição Federal.\nII. As receitas dos Estados, do Distrito Federal e dos Municípios destinadas à seguridade social constarão dos respectivos orçamentos, não integrando o orçamento da União.\nIII. Um dos objetivos da seguridade social é a universalidade da cobertura e do atendimento.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": true,
                "glosa": "as três afirmativas são verdadeiras: financiamento por toda a sociedade (art. 195, caput), receitas nos respectivos orçamentos (art. 195, §1º), universalidade da cobertura e do atendimento (art. 194, parágrafo único, I)."
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede quais afirmativas estão corretas. I: {{negrito|Verdadeira}} — a seguridade social será financiada por toda a sociedade, de forma direta e indireta (art. 195, caput). II: {{negrito|Verdadeira}} — as receitas dos Estados, do DF e dos Municípios destinadas à seguridade social constarão dos respectivos orçamentos, não integrando o orçamento da União (art. 195, §1º). III: {{negrito|Verdadeira}} — a universalidade da cobertura e do atendimento é um dos objetivos da seguridade social (art. 194, parágrafo único, I). As três estão corretas:",
            "porquePorAlternativa": {
              "a": "I apenas, Errada — II e III também estão corretas",
              "b": "I e II apenas, Errada — III também está correta",
              "c": "II e III apenas, Errada — I também está correta",
              "d": "I, II e III, Certa",
              "e": "I e III apenas, Errada — II também está correta."
            }
          },
          {
            "id": "Q19-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Sobre as disposições constitucionais sobre seguridade social, analise as afirmativas abaixo.\nI. A seguridade social será financiada por toda a sociedade, de forma direta e indireta, nos termos da lei, mediante recursos provenientes dos orçamentos da União, dos Estados, do Distrito Federal e dos Municípios, e das contribuições sociais elencadas na Constituição Federal.\nII. As receitas dos Estados, do Distrito Federal e dos Municípios destinadas à seguridade social constarão dos respectivos orçamentos, não integrando o orçamento da União.\nIII. Um dos objetivos da seguridade social é a {{negrito|universalidade do financiamento}}.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": true,
                "glosa": "I e II são verdadeiras; a III é falsa (a universalidade é da cobertura e do atendimento, art. 194, parágrafo único, I)."
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede quais afirmativas estão corretas. I: {{negrito|Verdadeira}} — financiamento por toda a sociedade, de forma direta e indireta (art. 195, caput). II: {{negrito|Verdadeira}} — receitas nos respectivos orçamentos, não integrando o da União (art. 195, §1º). III: {{negrito|Falsa}} — a universalidade é da {{negrito|cobertura e do atendimento}}, não do financiamento (art. 194, parágrafo único, I). Só I e II estão corretas:",
            "porquePorAlternativa": {
              "a": "I apenas, Errada — II também está correta",
              "b": "I e II apenas, Certa",
              "c": "II e III apenas, Errada — I está correta e III está errada",
              "d": "I, II e III, Errada — III está errada",
              "e": "I e III apenas, Errada — II está correta e III está errada."
            }
          },
          {
            "id": "Q19-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Sobre as disposições constitucionais sobre seguridade social, analise as afirmativas abaixo.\nI. A seguridade social será financiada por toda a sociedade, de forma direta e indireta, nos termos da lei, mediante recursos provenientes dos orçamentos da União, dos Estados, do Distrito Federal e dos Municípios, e das contribuições sociais elencadas na Constituição Federal.\nII. As receitas dos Estados, do Distrito Federal e dos Municípios destinadas à seguridade social {{negrito|integrarão o orçamento da União}}.\nIII. Um dos objetivos da seguridade social é a universalidade da cobertura e do atendimento.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "I apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I e III apenas",
                "correta": true,
                "glosa": "I e III são verdadeiras; a II é falsa (as receitas constam dos respectivos orçamentos, não integrando o da União, art. 195, §1º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede quais afirmativas estão corretas. I: {{negrito|Verdadeira}} — financiamento por toda a sociedade, de forma direta e indireta (art. 195, caput). II: {{negrito|Falsa}} — as receitas constam dos respectivos orçamentos, {{negrito|não integrando}} o orçamento da União (art. 195, §1º) — a troca foi o \"{{negrito|integrarão}}\". III: {{negrito|Verdadeira}} — universalidade da cobertura e do atendimento (art. 194, parágrafo único, I). Só I e III estão corretas:",
            "porquePorAlternativa": {
              "a": "I apenas, Errada — III também está correta",
              "b": "I e II apenas, Errada — II está errada e III está correta",
              "c": "II e III apenas, Errada — II está errada e I está correta",
              "d": "I, II e III, Errada — II está errada",
              "e": "I e III apenas, Certa."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "titulo": "Família — CF, art. 226",
    "bloco": "Bloco 2",
    "materia": "Direito Constitucional",
    "leitura": [
      {
        "lei": "CF",
        "artigo": "art. 226, caput",
        "titulo": "Família",
        "texto": "Art. 226. A família, base da sociedade, tem especial proteção do Estado.",
        "chaves": "a família é a base da sociedade e tem especial proteção do Estado."
      },
      {
        "lei": "CF",
        "artigo": "art. 226, §1º",
        "titulo": "Casamento civil",
        "texto": "§ 1º O casamento é civil e gratuita a celebração.",
        "chaves": "o casamento é civil e gratuita a celebração."
      },
      {
        "lei": "CF",
        "artigo": "art. 226, §2º",
        "titulo": "Casamento religioso",
        "texto": "§ 2º O casamento religioso tem efeito civil, nos termos da lei.",
        "chaves": "o casamento religioso tem efeito civil, nos termos da lei."
      },
      {
        "lei": "CF",
        "artigo": "art. 226, §3º",
        "titulo": "União estável",
        "texto": "§ 3º Para efeito da proteção do Estado, é reconhecida a união estável entre o homem e a mulher como entidade familiar, devendo a lei facilitar sua conversão em casamento.",
        "chaves": "a união estável entre o homem e a mulher é reconhecida como entidade familiar; a lei deve facilitar sua conversão em casamento."
      },
      {
        "lei": "CF",
        "artigo": "art. 226, §8º",
        "titulo": "Assistência à família",
        "texto": "§ 8º O Estado assegurará a assistência à família na pessoa de cada um dos que a integram, criando mecanismos para coibir a violência no âmbito de suas relações.",
        "chaves": "o Estado assegura assistência à família e cria mecanismos para coibir a violência doméstica."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Casamento religioso tem efeito civil, nos termos da lei; casamento é civil e gratuita a celebração."
      }
    ],
    "insight": "Se cobrou 'qual é a incorreta' sobre a família → '{{negrito|o casamento religioso não pode possuir efeito civil}}' (Q20, E). Se cobrou 'qual é a correta' → '{{negrito|o casamento religioso tem efeito civil, nos termos da lei}}' (V-Q20, C). Como descobrir: leia o comando primeiro; depois procure o '{{negrito|não}}' — ele inverte o art. 226, §2º.",
    "questoes": [
      {
        "id": "Q20",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q70 — Qconcursos Q1960220; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q20",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A Constituição Federal de 1988 traz disposições sobre a família. Sobre o assunto, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A família, base da sociedade, tem especial proteção do Estado",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O Estado assegurará a assistência à família na pessoa de cada um dos que a integram, criando mecanismos para coibir a violência no âmbito de suas relações",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O casamento é civil e gratuito a celebração",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Para efeito da proteção do Estado, é reconhecida a união estável entre o homem e a mulher como entidade familiar, devendo a lei facilitar sua conversão em casamento",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O casamento religioso não pode possuir efeito civil, em razão da laicidade do Estado",
                "correta": true,
                "glosa": "o casamento religioso TEM efeito civil, nos termos da lei (art. 226, §2º); a alternativa diz o contrário — por isso é a incorreta."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a resposta tem de ser a que diz o contrário do art. 226.",
            "porquePorAlternativa": {
              "a": "Errada — a família, base da sociedade, tem especial proteção do Estado: é o que diz o art. 226, caput, portanto é verdadeira, não a incorreta",
              "b": "Errada — o Estado assegurará assistência à família, criando mecanismos para coibir a violência: é o art. 226, §8º, portanto verdadeira",
              "c": "Errada — o casamento é civil e gratuita a celebração: é o art. 226, §1º, portanto verdadeira",
              "d": "Errada — a união estável entre o homem e a mulher é reconhecida como entidade familiar, devendo a lei facilitar sua conversão em casamento: é o art. 226, §3º, portanto verdadeira",
              "e": "Certa — o casamento religioso {{negrito|tem}} efeito civil, nos termos da lei (art. 226, §2º); a alternativa diz que ele {{negrito|não pode}} possuir efeito civil — diz o contrário da lei, por isso é a incorreta."
            }
          },
          {
            "id": "Q20-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A CF, art. 226, §1º, dispõe que o casamento é civil e {{negrito|gratuita}} a celebração. Sobre o assunto, assinale a alternativa que apresenta o que diz o §1º do art. 226.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A família, base da sociedade, tem especial proteção do Estado",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O Estado assegurará a assistência à família na pessoa de cada um dos que a integram, criando mecanismos para coibir a violência no âmbito de suas relações",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O casamento é civil e gratuito a celebração",
                "correta": true,
                "glosa": "o casamento é civil e gratuita a celebração (art. 226, §1º)."
              },
              {
                "letra": "d",
                "texto": "Para efeito da proteção do Estado, é reconhecida a união estável entre o homem e a mulher como entidade familiar, devendo a lei facilitar sua conversão em casamento",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O casamento religioso não pode possuir efeito civil, em razão da laicidade do Estado",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o que diz o §1º do art. 226 — a resposta tem de ser o casamento civil e gratuita a celebração.",
            "porquePorAlternativa": {
              "a": "Errada — a família, base da sociedade, tem especial proteção do Estado: é o caput do art. 226, não o §1º",
              "b": "Errada — a assistência à família e os mecanismos para coibir a violência são o §8º do art. 226, não o §1º",
              "c": "Certa — o casamento é civil e gratuita a celebração (art. 226, §1º)",
              "d": "Errada — a união estável como entidade familiar é o §3º do art. 226, não o §1º",
              "e": "Errada — o casamento religioso {{negrito|tem}} efeito civil, nos termos da lei (art. 226, §2º); a alternativa diz o contrário da lei."
            }
          },
          {
            "id": "Q20-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "A CF, art. 226, §3º, reconhece a {{negrito|união estável}} entre o homem e a mulher como entidade familiar, devendo a lei facilitar sua conversão em casamento. Sobre o assunto, assinale a alternativa que apresenta o que diz o §3º do art. 226.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A família, base da sociedade, tem especial proteção do Estado",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O Estado assegurará a assistência à família na pessoa de cada um dos que a integram, criando mecanismos para coibir a violência no âmbito de suas relações",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O casamento é civil e gratuito a celebração",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Para efeito da proteção do Estado, é reconhecida a união estável entre o homem e a mulher como entidade familiar, devendo a lei facilitar sua conversão em casamento",
                "correta": true,
                "glosa": "a união estável entre o homem e a mulher é entidade familiar; a lei facilita sua conversão em casamento (art. 226, §3º)."
              },
              {
                "letra": "e",
                "texto": "O casamento religioso não pode possuir efeito civil, em razão da laicidade do Estado",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o que diz o §3º do art. 226 — a resposta tem de ser a união estável como entidade familiar.",
            "porquePorAlternativa": {
              "a": "Errada — a família, base da sociedade, tem especial proteção do Estado: é o caput do art. 226, não o §3º",
              "b": "Errada — a assistência à família e os mecanismos para coibir a violência são o §8º do art. 226, não o §3º",
              "c": "Errada — o casamento civil e gratuita a celebração é o §1º do art. 226, não o §3º",
              "d": "Certa — a união estável entre o homem e a mulher é reconhecida como entidade familiar, devendo a lei facilitar sua conversão em casamento (art. 226, §3º)",
              "e": "Errada — o casamento religioso {{negrito|tem}} efeito civil, nos termos da lei (art. 226, §2º); a alternativa diz o contrário da lei."
            }
          }
        ]
      },
      {
        "id": "V-Q20",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q20, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q20",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A Constituição Federal de 1988 traz disposições sobre a família. Sobre o assunto, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A família não tem especial proteção do Estado",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O casamento é civil e oneroso a celebração",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O casamento religioso tem efeito civil, nos termos da lei",
                "correta": true,
                "glosa": "o casamento religioso tem efeito civil, nos termos da lei (art. 226, §2º)."
              },
              {
                "letra": "d",
                "texto": "O casamento religioso não pode possuir efeito civil, em razão da laicidade do Estado",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O Estado não assegurará assistência à família",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa {{negrito|correta}} — a resposta tem de ser o que o art. 226 diz.",
            "porquePorAlternativa": {
              "a": "Errada — a família, base da sociedade, {{negrito|tem}} especial proteção do Estado (art. 226, caput); a alternativa diz o contrário",
              "b": "Errada — o casamento é civil e {{negrito|gratuita}} a celebração (art. 226, §1º), não onerosa",
              "c": "Certa — o casamento religioso tem efeito civil, nos termos da lei (art. 226, §2º)",
              "d": "Errada — é a incorreta da Q20, repetida aqui como distrator: o casamento religioso {{negrito|tem}} efeito civil (§2º)",
              "e": "Errada — o Estado {{negrito|assegurará}} assistência à família (art. 226, §8º); a alternativa diz o contrário."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "titulo": "Direito Penal — Princípios e ilicitude",
    "bloco": "Bloco 3",
    "materia": "Direito Penal",
    "leitura": [
      {
        "lei": "Princípios do Direito Penal",
        "artigo": "",
        "titulo": "",
        "texto": "",
        "chaves": "ofensividade/lesividade — não há crime sem lesão ou perigo real de lesão a bem jurídico; intervenção mínima — o Direito Penal é a última opção, só quando os outros ramos do direito não forem suficientes; fragmentariedade — só os bens jurídicos mais relevantes são tutelados; adequação social — condutas historicamente aceitas e adequadas pela sociedade não merecem intervenção penal; humanidade — a pena não pode ser instrumento de violência nem tratamento desumano ou cruel."
      },
      {
        "lei": "CP",
        "artigo": "art. 23, parágrafo único",
        "titulo": "",
        "texto": "Art. 23 - Não há crime quando o agente pratica o fato:\nI - em estado de necessidade;\nII - em legítima defesa;\nIII - em estrito cumprimento de dever legal ou no exercício regular de direito.\nParágrafo único - O agente, em qualquer das hipóteses deste artigo, responderá pelo excesso doloso ou culposo.",
        "chaves": "excesso punível — o agente responde pelo excesso doloso ou culposo (art. 23, parágrafo único)."
      },
      {
        "lei": "CP",
        "artigo": "art. 24 (caput, § 1º e § 2º)",
        "titulo": "",
        "texto": "Art. 24 - Considera-se em estado de necessidade quem pratica o fato para salvar de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, direito próprio ou alheio, cujo sacrifício, nas circunstâncias, não era razoável exigir-se.\n§ 1º - Não pode alegar estado de necessidade quem tinha o dever legal de enfrentar o perigo.\n§ 2º - Embora seja razoável exigir-se o sacrifício do direito ameaçado, a pena poderá ser reduzida de um a dois terços.",
        "chaves": "estado de necessidade — salvar direito próprio ou alheio de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, cujo sacrifício não era razoável exigir-se (caput); quem tem o dever legal de enfrentar o perigo não pode alegar estado de necessidade (§ 1º); ainda que seja razoável exigir-se o sacrifício do direito ameaçado, a pena pode ser reduzida de 1/3 a 2/3 — a redução não é vedada (§ 2º)."
      },
      {
        "lei": "CP",
        "artigo": "art. 25",
        "titulo": "",
        "texto": "Art. 25 - Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem.\nParágrafo único. Observados os requisitos previstos no caput deste artigo, considera-se também em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes.",
        "chaves": "legítima defesa — usar moderadamente dos meios necessários para repelir injusta agressão, atual ou iminente, a direito seu ou de outrem (art. 25)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Sem lesão ou perigo real de lesão não há crime; no estado de necessidade a pena pode ser reduzida de 1/3 a 2/3."
      }
    ],
    "insight": "Se cobrou princípios do Direito Penal → {{negrito|ofensividade: sem lesão ou perigo real de lesão a bem jurídico, não há crime}} (Q21, A). Se cobrou ilicitude → a incorreta é {{negrito|\"é vedada a redução\"}}: o art. 24, § 2º {{negrito|PERMITE reduzir a pena de 1/3 a 2/3}} (Q25, C). Como descobrir: princípio pergunta \"o que significa\"; ilicitude pergunta \"o que está errado\" — procure o {{negrito|\"vedado\"}} que na lei é {{negrito|\"poderá\"}}.",
    "questoes": [
      {
        "id": "Q21",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q71 — Qconcursos Q1960221; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q21",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que apresenta o significado do princípio da ofensividade.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Não há crime se não há lesão ou perigo real de lesão a bem jurídico tutelado pelo Direito Penal",
                "correta": true,
                "glosa": "ofensividade (ou lesividade): não há crime sem lesão ou perigo real de lesão a bem jurídico tutelado."
              },
              {
                "letra": "b",
                "texto": "Só se deve recorrer ao Direito Penal se outros ramos do direito não forem suficientes; o Direito Penal deve ser concebido como a última opção, para ser usado somente quando estritamente necessário",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O Direito Penal deve tutelar os bens jurídicos mais relevantes para a vida em sociedade, sem levar em consideração valores exclusivamente morais ou ideológicos",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Condutas historicamente aceitas e consideradas adequadas pela sociedade em tese não merecem intervenção penal punitiva, não sendo abrangidas pelos tipos penais",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Decorrente do princípio da dignidade da pessoa humana, impõe impedir que a pena venha a ser empregada como instrumento de violência, com tratamento desumano ou cruel",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o {{negrito|significado}} do princípio da ofensividade — a resposta tem de ser a definição da ofensividade, e não a de outro princípio.",
            "porquePorAlternativa": {
              "a": "Certa — ofensividade (lesividade): não há crime sem lesão ou perigo real de lesão a bem jurídico tutelado",
              "b": "Errada — é a definição da intervenção mínima: o Direito Penal como última opção, só quando os outros ramos não bastam — não é a ofensividade",
              "c": "Errada — é a definição da fragmentariedade: só os bens jurídicos mais relevantes são tutelados — não é a ofensividade",
              "d": "Errada — é a definição da adequação social: condutas socialmente adequadas não são abrangidas pelos tipos penais — não é a ofensividade",
              "e": "Errada — é a definição da humanidade: a pena não pode ser instrumento de violência nem tratamento desumano ou cruel — não é a ofensividade."
            }
          },
          {
            "id": "Q21-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O Direito Penal deve ser concebido como a {{negrito|última opção}}, a ser usado somente quando estritamente necessário e quando outros ramos do direito não forem suficientes. Assinale a alternativa que apresenta o princípio correspondente.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Não há crime se não há lesão ou perigo real de lesão a bem jurídico tutelado pelo Direito Penal",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Só se deve recorrer ao Direito Penal se outros ramos do direito não forem suficientes; o Direito Penal deve ser concebido como a última opção, para ser usado somente quando estritamente necessário",
                "correta": true,
                "glosa": "intervenção mínima: o Direito Penal como última opção (ultima ratio)."
              },
              {
                "letra": "c",
                "texto": "O Direito Penal deve tutelar os bens jurídicos mais relevantes para a vida em sociedade, sem levar em consideração valores exclusivamente morais ou ideológicos",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Condutas historicamente aceitas e consideradas adequadas pela sociedade em tese não merecem intervenção penal punitiva, não sendo abrangidas pelos tipos penais",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Decorrente do princípio da dignidade da pessoa humana, impõe impedir que a pena venha a ser empregada como instrumento de violência, com tratamento desumano ou cruel",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede o princípio da {{negrito|última opção}} — a resposta tem de ser a definição da intervenção mínima.",
            "porquePorAlternativa": {
              "a": "Errada — é a definição da ofensividade (lesividade): não há crime sem lesão ou perigo real de lesão a bem jurídico — não é a última opção",
              "b": "Certa — intervenção mínima: o Direito Penal como última opção, só quando os outros ramos do direito não forem suficientes",
              "c": "Errada — é a definição da fragmentariedade: só os bens jurídicos mais relevantes são tutelados — não é a última opção",
              "d": "Errada — é a definição da adequação social: condutas socialmente adequadas não são abrangidas pelos tipos penais — não é a última opção",
              "e": "Errada — é a definição da humanidade: a pena não pode ser instrumento de violência nem tratamento desumano ou cruel — não é a última opção."
            }
          },
          {
            "id": "Q21-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "O Direito Penal deve tutelar apenas os {{negrito|bens jurídicos mais relevantes}} para a vida em sociedade, sem levar em consideração valores exclusivamente morais ou ideológicos. Assinale a alternativa que apresenta o princípio correspondente.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Não há crime se não há lesão ou perigo real de lesão a bem jurídico tutelado pelo Direito Penal",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Só se deve recorrer ao Direito Penal se outros ramos do direito não forem suficientes; o Direito Penal deve ser concebido como a última opção, para ser usado somente quando estritamente necessário",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O Direito Penal deve tutelar os bens jurídicos mais relevantes para a vida em sociedade, sem levar em consideração valores exclusivamente morais ou ideológicos",
                "correta": true,
                "glosa": "fragmentariedade: só os bens jurídicos mais relevantes são tutelados pelo Direito Penal."
              },
              {
                "letra": "d",
                "texto": "Condutas historicamente aceitas e consideradas adequadas pela sociedade em tese não merecem intervenção penal punitiva, não sendo abrangidas pelos tipos penais",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Decorrente do princípio da dignidade da pessoa humana, impõe impedir que a pena venha a ser empregada como instrumento de violência, com tratamento desumano ou cruel",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede o princípio que tutela só os {{negrito|bens jurídicos mais relevantes}} — a resposta tem de ser a definição da fragmentariedade.",
            "porquePorAlternativa": {
              "a": "Errada — é a definição da ofensividade (lesividade): não há crime sem lesão ou perigo real de lesão a bem jurídico — não é a tutela só dos bens mais relevantes",
              "b": "Errada — é a definição da intervenção mínima: o Direito Penal como última opção — não é a tutela só dos bens mais relevantes",
              "c": "Certa — fragmentariedade: o Direito Penal tutela só os bens jurídicos mais relevantes para a vida em sociedade",
              "d": "Errada — é a definição da adequação social: condutas socialmente adequadas não são abrangidas pelos tipos penais — não é a tutela só dos bens mais relevantes",
              "e": "Errada — é a definição da humanidade: a pena não pode ser instrumento de violência nem tratamento desumano ou cruel — não é a tutela só dos bens mais relevantes."
            }
          }
        ]
      },
      {
        "id": "Q25",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q75 — Qconcursos Q1960225; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q25",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que se refere à exclusão da ilicitude, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Considera-se em estado de necessidade quem pratica o fato para salvar de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, direito próprio ou alheio, cujo sacrifício, nas circunstâncias, não era razoável exigir-se",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O agente, em meio ao estrito cumprimento do dever legal, haverá de responder pelo excesso doloso ou culposo",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Embora seja razoável exigir-se o sacrifício do direito ameaçado, é vedado, nesta hipótese, a redução de pena",
                "correta": true,
                "glosa": "\"é vedado\", não: o art. 24, § 2º permite reduzir a pena de 1/3 a 2/3; \"vedado\" é o elemento trocado."
              },
              {
                "letra": "d",
                "texto": "Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não pode alegar estado de necessidade quem tinha o dever legal de enfrentar o perigo",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a resposta é a afirmativa que CONTRARIA a lei.",
            "porquePorAlternativa": {
              "a": "Verdadeira — estado de necessidade, art. 24, caput: salvar direito próprio ou alheio de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, cujo sacrifício não era razoável exigir-se — por isso não é a resposta",
              "b": "Verdadeira — excesso punível, art. 23, parágrafo único: o agente responde pelo excesso doloso ou culposo — por isso não é a resposta",
              "c": "Falsa — o art. 24, § 2º diz que a pena {{negrito|poderá}} ser reduzida de 1/3 a 2/3 — a redução é permitida, não vedada; \"vedado\" é o elemento trocado; é a incorreta, por isso é a resposta",
              "d": "Verdadeira — legítima defesa, art. 25: usar moderadamente dos meios necessários para repelir injusta agressão, atual ou iminente — por isso não é a resposta",
              "e": "Verdadeira — art. 24, § 1º: quem tinha o dever legal de enfrentar o perigo não pode alegar estado de necessidade — por isso não é a resposta."
            }
          },
          {
            "id": "Q25-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Quem pratica o fato para {{negrito|salvar de perigo atual}}, que não provocou por sua vontade, nem podia de outro modo evitar, {{negrito|direito próprio ou alheio}}, cujo sacrifício, nas circunstâncias, {{negrito|não era razoável exigir-se}}, está em estado de necessidade (CP, art. 24, caput). Assinale a alternativa que apresenta corretamente essa excludente de ilicitude.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Considera-se em estado de necessidade quem pratica o fato para salvar de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, direito próprio ou alheio, cujo sacrifício, nas circunstâncias, não era razoável exigir-se",
                "correta": true,
                "glosa": "estado de necessidade: salvar direito próprio ou alheio de perigo atual (art. 24, caput)."
              },
              {
                "letra": "b",
                "texto": "O agente, em meio ao estrito cumprimento do dever legal, haverá de responder pelo excesso doloso ou culposo",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Embora seja razoável exigir-se o sacrifício do direito ameaçado, é vedado, nesta hipótese, a redução de pena",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não pode alegar estado de necessidade quem tinha o dever legal de enfrentar o perigo",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a excludente do {{negrito|estado de necessidade}} — a resposta tem de ser a definição do art. 24, caput.",
            "porquePorAlternativa": {
              "a": "Certa — estado de necessidade: salvar direito próprio ou alheio de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, cujo sacrifício não era razoável exigir-se (art. 24, caput)",
              "b": "Errada — o excesso punível (art. 23, parágrafo único) é outra regra: quem responde pelo excesso — não é a definição do estado de necessidade",
              "c": "Errada — o art. 24, § 2º PERMITE a redução de 1/3 a 2/3 — \"é vedado\" está errado — e não é a definição do estado de necessidade",
              "d": "Errada — a legítima defesa (art. 25) é outra excludente: repelir injusta agressão com meios moderados — não é o estado de necessidade",
              "e": "Errada — o art. 24, § 1º trata de quem NÃO pode alegar estado de necessidade (quem tinha o dever legal de enfrentar o perigo) — não é a definição do estado de necessidade."
            }
          },
          {
            "id": "Q25-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Quem tinha o {{negrito|dever legal de enfrentar o perigo}} não pode alegar estado de necessidade (CP, art. 24, § 1º). Assinale a alternativa que apresenta corretamente essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Considera-se em estado de necessidade quem pratica o fato para salvar de perigo atual, que não provocou por sua vontade, nem podia de outro modo evitar, direito próprio ou alheio, cujo sacrifício, nas circunstâncias, não era razoável exigir-se",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O agente, em meio ao estrito cumprimento do dever legal, haverá de responder pelo excesso doloso ou culposo",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Embora seja razoável exigir-se o sacrifício do direito ameaçado, é vedado, nesta hipótese, a redução de pena",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Entende-se em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não pode alegar estado de necessidade quem tinha o dever legal de enfrentar o perigo",
                "correta": true,
                "glosa": "dever legal de enfrentar o perigo: quem o tem não pode alegar estado de necessidade (art. 24, § 1º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a regra de quem {{negrito|não pode alegar}} estado de necessidade — a resposta tem de ser o art. 24, § 1º.",
            "porquePorAlternativa": {
              "a": "Errada — o art. 24, caput define o estado de necessidade — não é a regra de quem não pode alegá-lo",
              "b": "Errada — o excesso punível (art. 23, parágrafo único) é outra regra: quem responde pelo excesso — não é a regra do § 1º",
              "c": "Errada — o art. 24, § 2º PERMITE a redução de 1/3 a 2/3 — \"é vedado\" está errado — e não é a regra do § 1º",
              "d": "Errada — a legítima defesa (art. 25) é outra excludente — não é a regra do § 1º",
              "e": "Certa — quem tinha o dever legal de enfrentar o perigo não pode alegar estado de necessidade (art. 24, § 1º)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "titulo": "Direito Penal — Extraterritorialidade (CP, art. 7º)",
    "bloco": "Bloco 3",
    "materia": "Direito Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 7º, inciso I",
        "titulo": "",
        "texto": "Art. 7º - Ficam sujeitos à lei brasileira, embora cometidos no estrangeiro:\nI - os crimes:\na) contra a vida ou a liberdade do Presidente da República;\nb) contra o patrimônio ou a fé pública da União, do Distrito Federal, de Estado, de Território, de Município, de empresa pública, sociedade de economia mista, autarquia ou fundação instituída pelo Poder Público;\nc) contra a administração pública, por quem está a seu serviço;\nd) de genocídio, quando o agente for brasileiro ou domiciliado no Brasil;",
        "chaves": "extraterritorialidade incondicionada — ficam sujeitos à lei brasileira, embora cometidos no estrangeiro, os crimes contra a vida ou a liberdade do Presidente; contra o patrimônio ou a fé pública da União, do DF, de Estado, de Território, de Município, de empresa pública, sociedade de economia mista, autarquia ou fundação instituída pelo Poder Público; contra a administração pública, por quem está a seu serviço; de genocídio, quando o agente for brasileiro ou domiciliado no Brasil. \"Contra a administração pública, por qualquer agente\" está errado: o texto exige \"por quem está a seu serviço\". \"Contra o patrimônio do Presidente\" também está errado: o texto diz \"contra a vida ou a liberdade do Presidente\". \"De genocídio, quando o agente for brasileiro ou estrangeiro\" também está errado: o texto exige \"brasileiro ou domiciliado no Brasil\". Crimes em aeronaves de propriedade privada não estão no inciso I."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Contra a administração pública, só por quem está a seu serviço; crime contra fundação instituída pelo Poder Público é julgado pela lei brasileira."
      }
    ],
    "insight": "Se cobrou \"qual crime É sujeito à lei brasileira\" → {{negrito|fundação instituída pelo Poder Público}} (Q22, E). Se cobrou \"qual NÃO é\" → {{negrito|\"contra a administração pública, por qualquer agente\"}} (V-Q22, C). Como descobrir: no art. 7º, I, \"c\", sublinhe {{negrito|\"por quem está a seu serviço\"}}; \"por qualquer agente\", sem vínculo, não entra.",
    "questoes": [
      {
        "id": "Q22",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q72 — Qconcursos Q1960222; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q22",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Ficam sujeitos à lei brasileira, embora cometidos no estrangeiro, os crimes:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "praticados em aeronaves de propriedade privada, quando em território estrangeiro",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "contra o patrimônio do Presidente da República",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "contra a administração pública, por qualquer agente",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "de genocídio, quando o agente for brasileiro ou estrangeiro",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público",
                "correta": true,
                "glosa": "fundação instituída pelo Poder Público: o art. 7º, I, \"b\" inclui os crimes contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o crime que {{negrito|está}} no rol do art. 7º, I — a resposta tem de estar no texto do inciso I.",
            "porquePorAlternativa": {
              "a": "Errada — crimes em aeronaves de propriedade privada não estão no rol do art. 7º, I",
              "b": "Errada — o art. 7º, I, \"a\" diz \"contra a vida ou a liberdade do Presidente\", não \"contra o patrimônio\" — o bem jurídico foi trocado",
              "c": "Errada — o art. 7º, I, \"c\" exige \"por quem está a seu serviço\", não \"por qualquer agente\" — o vínculo foi retirado",
              "d": "Errada — o art. 7º, I, \"d\" exige \"brasileiro ou domiciliado no Brasil\", não \"brasileiro ou estrangeiro\" — a condição do agente foi ampliada",
              "e": "Certa — crimes contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público estão no rol (art. 7º, I, \"b\")."
            }
          },
          {
            "id": "Q22-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "O art. 7º, I, \"c\", exige que o crime contra a administração pública seja praticado {{negrito|por quem está a seu serviço}}. Assinale a alternativa que apresenta um crime que NÃO está no rol do art. 7º, I, por dispensar esse vínculo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "praticados em aeronaves de propriedade privada, quando em território estrangeiro",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "contra o patrimônio do Presidente da República",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "contra a administração pública, por qualquer agente",
                "correta": true,
                "glosa": "\"por qualquer agente\": o art. 7º, I, \"c\" exige \"por quem está a seu serviço\", não \"por qualquer agente\"."
              },
              {
                "letra": "d",
                "texto": "de genocídio, quando o agente for brasileiro ou estrangeiro",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede o crime que NÃO está no rol {{negrito|por dispensar o vínculo}} com a administração pública — só a (c) é esse caso.",
            "porquePorAlternativa": {
              "a": "Errada — aeronaves de propriedade privada também não estão no rol do art. 7º, I, mas por outro motivo (aeronaves não aparecem no inciso I), não por dispensar o vínculo",
              "b": "Errada — \"contra o patrimônio do Presidente\" também não está no rol, mas por trocar o bem jurídico (\"vida ou liberdade\", art. 7º, I, \"a\"), não por dispensar o vínculo",
              "c": "Certa — \"por qualquer agente\": o art. 7º, I, \"c\" exige \"por quem está a seu serviço\"; sem o vínculo, o crime não entra no rol",
              "d": "Errada — \"brasileiro ou estrangeiro\" também não está no rol, mas por ampliar o sujeito ativo (\"brasileiro ou domiciliado no Brasil\", art. 7º, I, \"d\"), não por dispensar o vínculo",
              "e": "Errada — crimes contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público ESTÃO no rol (art. 7º, I, \"b\")."
            }
          },
          {
            "id": "Q22-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "O art. 7º, I, \"d\", exige que o agente do genocídio seja {{negrito|brasileiro ou domiciliado no Brasil}}. Assinale a alternativa que apresenta um crime que NÃO está no rol do art. 7º, I, por ampliar o sujeito ativo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "praticados em aeronaves de propriedade privada, quando em território estrangeiro",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "contra o patrimônio do Presidente da República",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "contra a administração pública, por qualquer agente",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "de genocídio, quando o agente for brasileiro ou estrangeiro",
                "correta": true,
                "glosa": "\"brasileiro ou estrangeiro\": o art. 7º, I, \"d\" exige \"brasileiro ou domiciliado no Brasil\", não \"estrangeiro\"."
              },
              {
                "letra": "e",
                "texto": "contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede o crime que NÃO está no rol {{negrito|por ampliar o sujeito ativo}} — só a (d) é esse caso.",
            "porquePorAlternativa": {
              "a": "Errada — aeronaves de propriedade privada também não estão no rol do art. 7º, I, mas por outro motivo (aeronaves não aparecem no inciso I), não por ampliar o sujeito ativo",
              "b": "Errada — \"contra o patrimônio do Presidente\" também não está no rol, mas por trocar o bem jurídico (\"vida ou liberdade\", art. 7º, I, \"a\"), não por ampliar o sujeito ativo",
              "c": "Errada — \"por qualquer agente\" também não está no rol, mas por dispensar o vínculo (\"por quem está a seu serviço\", art. 7º, I, \"c\"), não por ampliar o sujeito ativo",
              "d": "Certa — \"brasileiro ou estrangeiro\": o art. 7º, I, \"d\" exige \"brasileiro ou domiciliado no Brasil\"; o estrangeiro não domiciliado no Brasil não entra",
              "e": "Errada — crimes contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público ESTÃO no rol (art. 7º, I, \"b\")."
            }
          }
        ]
      },
      {
        "id": "V-Q22",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q22, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q22",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que não apresenta um crime sujeito à lei brasileira, embora cometido no estrangeiro, nos termos do art. 7º, I, do Código Penal.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Crime contra a vida ou a liberdade do Presidente da República",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Crime contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Crime contra a administração pública, por qualquer agente",
                "correta": true,
                "glosa": "\"por qualquer agente\": a alínea \"c\" do art. 7º, I exige \"por quem está a seu serviço\"; sem vínculo, não entra."
              },
              {
                "letra": "d",
                "texto": "Crime de genocídio, quando o agente for brasileiro ou domiciliado no Brasil",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Crime contra o patrimônio ou a fé pública da União",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa que {{negrito|não apresenta}} um crime do art. 7º, I — a resposta é a única que contraria o texto do inciso I.",
            "porquePorAlternativa": {
              "a": "Errada — crime contra a vida ou a liberdade do Presidente ESTÁ no rol (art. 7º, I, \"a\")",
              "b": "Errada — crime contra o patrimônio ou a fé pública de fundação instituída pelo Poder Público ESTÁ no rol (art. 7º, I, \"b\")",
              "c": "Certa — \"por qualquer agente\": a alínea \"c\" do art. 7º, I exige \"por quem está a seu serviço\"; sem o vínculo, o crime não entra no rol",
              "d": "Errada — crime de genocídio, quando o agente for brasileiro ou domiciliado no Brasil, ESTÁ no rol (art. 7º, I, \"d\")",
              "e": "Errada — crime contra o patrimônio ou a fé pública da União ESTÁ no rol (art. 7º, I, \"b\")."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "titulo": "Direito Penal — Teoria do crime",
    "bloco": "Bloco 3",
    "materia": "Direito Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 13 (caput, § 1º e § 2º)",
        "titulo": "",
        "texto": "Art. 13 - O resultado, de que depende a existência do crime, somente é imputável a quem lhe deu causa. Considera-se causa a ação ou omissão sem a qual o resultado não teria ocorrido.\n§ 1º - A superveniência de causa relativamente independente exclui a imputação quando, por si só, produziu o resultado; os fatos anteriores, entretanto, imputam-se a quem os praticou.\n§ 2º - A omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado. O dever de agir incumbe a quem:\na) tenha por lei obrigação de cuidado, proteção ou vigilância;\nb) de outra forma, assumiu a responsabilidade de impedir o resultado;\nc) com seu comportamento anterior, criou o risco da ocorrência do resultado.",
        "chaves": "nexo causal — o resultado só é imputável a quem lhe deu causa; causa é a ação ou omissão sem a qual o resultado não teria ocorrido (caput); superveniência de causa relativamente independente exclui a imputação quando, por si só, produziu o resultado (§ 1º); omissão relevante — o omitente devia e podia agir para evitar o resultado (§ 2º)."
      },
      {
        "lei": "CP",
        "artigo": "art. 14, parágrafo único",
        "titulo": "",
        "texto": "Parágrafo único - Salvo disposição em contrário, pune-se a tentativa com a pena correspondente ao crime consumado, diminuída de um a dois terços.",
        "chaves": "tentativa — pena do crime consumado diminuída de 1/3 a 2/3, salvo disposição em contrário (art. 14, parágrafo único)."
      },
      {
        "lei": "CP",
        "artigo": "art. 15",
        "titulo": "",
        "texto": "Art. 15 - O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, só responde pelos atos já praticados.",
        "chaves": "desistência voluntária e arrependimento eficaz — quem desiste voluntariamente ou impede o resultado só responde pelos atos já praticados, não por tentativa (art. 15)."
      },
      {
        "lei": "CP",
        "artigo": "art. 16",
        "titulo": "",
        "texto": "Art. 16 - Nos crimes cometidos sem violência ou grave ameaça à pessoa, reparado o dano ou restituída a coisa, até o recebimento da denúncia ou da queixa, por ato voluntário do agente, a pena será reduzida de um a dois terços.",
        "chaves": "arrependimento posterior — sem violência ou grave ameaça, reparado o dano até o recebimento da denúncia, redução de 1/3 a 2/3 (art. 16)."
      },
      {
        "lei": "CP",
        "artigo": "art. 17",
        "titulo": "",
        "texto": "Art. 17 - Não se pune a tentativa quando, por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar-se o crime.",
        "chaves": "crime impossível — meio absolutamente ineficaz ou objeto absolutamente impróprio; não se pune a tentativa (art. 17)."
      },
      {
        "lei": "CP",
        "artigo": "art. 19",
        "titulo": "",
        "texto": "Art. 19 - Pelo resultado que agrava especialmente a pena, só responde o agente que o houver causado ao menos culposamente.",
        "chaves": "só responde pelo resultado agravador quem o causou ao menos culposamente (art. 19)."
      },
      {
        "lei": "CP",
        "artigo": "art. 20, § 1º e § 3º",
        "titulo": "",
        "texto": "Art. 20 - O erro sobre elemento constitutivo do tipo legal de crime exclui o dolo, mas permite a punição por crime culposo, se previsto em lei.\n§ 1º - É isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima. Não há isenção de pena quando o erro deriva de culpa e o fato é punível como crime culposo.\n§ 3º - O erro quanto à pessoa contra a qual o crime é praticado não isenta de pena. Não se consideram, neste caso, as condições ou qualidades da vítima, senão as da pessoa contra quem o agente queria praticar o crime.",
        "chaves": "descriminante putativa — é isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima (§ 1º); erro quanto à pessoa — não se consideram as condições ou qualidades da vítima, e sim as da pessoa contra quem o agente queria praticar o crime (§ 3º)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Quem desiste voluntariamente só responde pelos atos já praticados; no erro quanto à pessoa valem as condições da pessoa pretendida, não as da vítima."
      }
    ],
    "insight": "Se cobrou tentativa, desistência e omissão → a incorreta é {{negrito|\"responde por tentativa\"}} quem desistiu voluntariamente (Q23, D). Se cobrou erro, superveniência e arrependimento → a incorreta é {{negrito|\"consideram-se as condições da vítima\"}} no erro quanto à pessoa (Q24, B). Como descobrir: quem desiste responde {{negrito|só pelos atos já praticados}}; no erro quanto à pessoa valem {{negrito|as condições da pessoa pretendida, não as da vítima}}.",
    "questoes": [
      {
        "id": "Q23",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q73 — Qconcursos Q1960223; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q23",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que se refere à teoria do crime, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Salvo disposição em contrário, pune-se a tentativa com a pena correspondente ao crime consumado, diminuída de um a dois terços",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O resultado, de que depende a existência do crime, somente é imputável a quem lhe deu causa. Considera-se causa a ação ou omissão sem a qual o resultado não teria ocorrido",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não se pune a tentativa quando, por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar-se o crime",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, responde por tentativa de crime",
                "correta": true,
                "glosa": "\"responde por tentativa\", não: quem desiste voluntariamente só responde pelos atos já praticados (art. 15)."
              },
              {
                "letra": "e",
                "texto": "A omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a resposta é a afirmativa que CONTRARIA a lei.",
            "porquePorAlternativa": {
              "a": "Verdadeira — tentativa, art. 14, parágrafo único: pune-se a tentativa com a pena do crime consumado, diminuída de 1/3 a 2/3, salvo disposição em contrário — por isso não é a resposta",
              "b": "Verdadeira — nexo causal, art. 13, caput: o resultado só é imputável a quem lhe deu causa; causa é a ação ou omissão sem a qual o resultado não teria ocorrido — por isso não é a resposta",
              "c": "Verdadeira — crime impossível, art. 17: por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, não se pune a tentativa — por isso não é a resposta",
              "d": "Falsa — o art. 15 diz que o agente que desiste voluntariamente ou impede o resultado {{negrito|só responde pelos atos já praticados}} — não responde por tentativa; \"responde por tentativa\" é o elemento trocado; é a incorreta, por isso é a resposta",
              "e": "Verdadeira — omissão relevante, art. 13, § 2º: a omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado — por isso não é a resposta."
            }
          },
          {
            "id": "Q23-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A tentativa é punida com a {{negrito|pena correspondente ao crime consumado, diminuída de um a dois terços}}, salvo disposição em contrário (CP, art. 14, parágrafo único). Assinale a alternativa que apresenta corretamente a regra da tentativa.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Salvo disposição em contrário, pune-se a tentativa com a pena correspondente ao crime consumado, diminuída de um a dois terços",
                "correta": true,
                "glosa": "tentativa: pena do consumado diminuída de 1/3 a 2/3 (art. 14, parágrafo único)."
              },
              {
                "letra": "b",
                "texto": "O resultado, de que depende a existência do crime, somente é imputável a quem lhe deu causa. Considera-se causa a ação ou omissão sem a qual o resultado não teria ocorrido",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não se pune a tentativa quando, por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar-se o crime",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, responde por tentativa de crime",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a regra da {{negrito|tentativa}} — a resposta tem de ser a pena da tentativa do art. 14, parágrafo único.",
            "porquePorAlternativa": {
              "a": "Certa — tentativa: pena do crime consumado diminuída de 1/3 a 2/3, salvo disposição em contrário (art. 14, parágrafo único)",
              "b": "Errada — o nexo causal (art. 13, caput) é outra regra: a causa é a ação ou omissão sem a qual o resultado não teria ocorrido — não é a pena da tentativa",
              "c": "Errada — o crime impossível (art. 17) é outra regra: meio absolutamente ineficaz ou objeto absolutamente impróprio — não é a pena da tentativa",
              "d": "Errada — quem desiste voluntariamente só responde pelos atos já praticados (art. 15) — não responde por tentativa — e não é a pena da tentativa",
              "e": "Errada — a omissão relevante (art. 13, § 2º) é outra regra: o omitente devia e podia agir para evitar o resultado — não é a pena da tentativa."
            }
          },
          {
            "id": "Q23-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "A omissão é penalmente relevante quando o omitente {{negrito|devia e podia agir para evitar o resultado}} (CP, art. 13, § 2º). Assinale a alternativa que apresenta corretamente essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Salvo disposição em contrário, pune-se a tentativa com a pena correspondente ao crime consumado, diminuída de um a dois terços",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O resultado, de que depende a existência do crime, somente é imputável a quem lhe deu causa. Considera-se causa a ação ou omissão sem a qual o resultado não teria ocorrido",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não se pune a tentativa quando, por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar-se o crime",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O agente que, voluntariamente, desiste de prosseguir na execução ou impede que o resultado se produza, responde por tentativa de crime",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado",
                "correta": true,
                "glosa": "omissão relevante: o omitente devia e podia agir para evitar o resultado (art. 13, § 2º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a regra da {{negrito|omissão relevante}} — a resposta tem de ser o art. 13, § 2º.",
            "porquePorAlternativa": {
              "a": "Errada — a pena da tentativa (art. 14, parágrafo único) é outra regra: pena do consumado diminuída de 1/3 a 2/3 — não é a omissão relevante",
              "b": "Errada — o nexo causal (art. 13, caput) é outra regra: a causa é a ação ou omissão sem a qual o resultado não teria ocorrido — não é a omissão relevante",
              "c": "Errada — o crime impossível (art. 17) é outra regra: meio absolutamente ineficaz ou objeto absolutamente impróprio — não é a omissão relevante",
              "d": "Errada — quem desiste voluntariamente só responde pelos atos já praticados (art. 15) — não responde por tentativa — e não é a omissão relevante",
              "e": "Certa — omissão relevante: a omissão é penalmente relevante quando o omitente devia e podia agir para evitar o resultado (art. 13, § 2º)."
            }
          }
        ]
      },
      {
        "id": "Q24",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q74 — Qconcursos Q1960224; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q24",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Ainda no que diz respeito à teoria do crime, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A superveniência de causa relativamente independente exclui a imputação quando, por si só, produziu o resultado; os fatos anteriores, entretanto, imputam-se a quem os praticou",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O erro quanto à pessoa contra a qual o crime é praticado não isenta de pena, sendo certo que, neste caso, devem ser consideradas as condições ou qualidades da vítima",
                "correta": true,
                "glosa": "\"devem ser consideradas as condições da vítima\", não: o art. 20, § 3º diz que não se consideram as condições da vítima, e sim as da pessoa contra quem o agente queria praticar o crime."
              },
              {
                "letra": "c",
                "texto": "É isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nos crimes cometidos sem violência ou grave ameaça à pessoa, reparado o dano ou restituída a coisa, até o recebimento da denúncia ou da queixa, por ato voluntário do agente, a pena será reduzida de um a dois terços",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pelo resultado que agrava especialmente a pena, só responde o agente que o houver causado ao menos culposamente",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a resposta é a afirmativa que CONTRARIA a lei.",
            "porquePorAlternativa": {
              "a": "Verdadeira — superveniência de causa relativamente independente, art. 13, § 1º: exclui a imputação quando, por si só, produziu o resultado; os fatos anteriores imputam-se a quem os praticou — por isso não é a resposta",
              "b": "Falsa — o art. 20, § 3º diz: \"Não se consideram, neste caso, as condições ou qualidades da vítima, senão as da pessoa contra quem o agente queria praticar o crime\" — a alternativa diz o contrário; \"devem ser consideradas as condições da vítima\" é o elemento trocado; é a incorreta, por isso é a resposta",
              "c": "Verdadeira — descriminante putativa, art. 20, § 1º: é isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima — por isso não é a resposta",
              "d": "Verdadeira — arrependimento posterior, art. 16: sem violência ou grave ameaça, reparado o dano até o recebimento da denúncia, redução de 1/3 a 2/3 — por isso não é a resposta",
              "e": "Verdadeira — resultado agravador, art. 19: só responde quem o causou ao menos culposamente — por isso não é a resposta."
            }
          },
          {
            "id": "Q24-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A {{negrito|superveniência de causa relativamente independente exclui a imputação}} quando, por si só, produziu o resultado; os fatos anteriores, entretanto, imputam-se a quem os praticou (CP, art. 13, § 1º). Assinale a alternativa que apresenta corretamente essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A superveniência de causa relativamente independente exclui a imputação quando, por si só, produziu o resultado; os fatos anteriores, entretanto, imputam-se a quem os praticou",
                "correta": true,
                "glosa": "superveniência de causa relativamente independente: exclui a imputação quando, por si só, produziu o resultado (art. 13, § 1º)."
              },
              {
                "letra": "b",
                "texto": "O erro quanto à pessoa contra a qual o crime é praticado não isenta de pena, sendo certo que, neste caso, devem ser consideradas as condições ou qualidades da vítima",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nos crimes cometidos sem violência ou grave ameaça à pessoa, reparado o dano ou restituída a coisa, até o recebimento da denúncia ou da queixa, por ato voluntário do agente, a pena será reduzida de um a dois terços",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pelo resultado que agrava especialmente a pena, só responde o agente que o houver causado ao menos culposamente",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a regra da {{negrito|superveniência de causa relativamente independente}} — a resposta tem de ser o art. 13, § 1º.",
            "porquePorAlternativa": {
              "a": "Certa — superveniência de causa relativamente independente: exclui a imputação quando, por si só, produziu o resultado; os fatos anteriores imputam-se a quem os praticou (art. 13, § 1º)",
              "b": "Errada — no erro quanto à pessoa, o art. 20, § 3º diz que NÃO se consideram as condições da vítima, e sim as da pessoa pretendida — \"devem ser consideradas as condições da vítima\" está errado — e não é a superveniência",
              "c": "Errada — a descriminante putativa (art. 20, § 1º) é outra regra: erro plenamente justificado que supõe situação que tornaria a ação legítima — não é a superveniência",
              "d": "Errada — o arrependimento posterior (art. 16) é outra regra: sem violência ou grave ameaça, dano reparado até o recebimento da denúncia — não é a superveniência",
              "e": "Errada — o resultado agravador (art. 19) é outra regra: só responde quem o causou ao menos culposamente — não é a superveniência."
            }
          },
          {
            "id": "Q24-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "É isento de pena quem, por {{negrito|erro plenamente justificado pelas circunstâncias}}, supõe situação de fato que, se existisse, tornaria a ação legítima (CP, art. 20, § 1º). Assinale a alternativa que apresenta corretamente a descriminante putativa.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A superveniência de causa relativamente independente exclui a imputação quando, por si só, produziu o resultado; os fatos anteriores, entretanto, imputam-se a quem os praticou",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O erro quanto à pessoa contra a qual o crime é praticado não isenta de pena, sendo certo que, neste caso, devem ser consideradas as condições ou qualidades da vítima",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima",
                "correta": true,
                "glosa": "descriminante putativa: erro plenamente justificado que supõe situação que tornaria a ação legítima; isento de pena (art. 20, § 1º)."
              },
              {
                "letra": "d",
                "texto": "Nos crimes cometidos sem violência ou grave ameaça à pessoa, reparado o dano ou restituída a coisa, até o recebimento da denúncia ou da queixa, por ato voluntário do agente, a pena será reduzida de um a dois terços",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pelo resultado que agrava especialmente a pena, só responde o agente que o houver causado ao menos culposamente",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a {{negrito|descriminante putativa}} — a resposta tem de ser o art. 20, § 1º.",
            "porquePorAlternativa": {
              "a": "Errada — a superveniência de causa relativamente independente (art. 13, § 1º) é outra regra: exclui a imputação quando, por si só, produziu o resultado — não é a descriminante putativa",
              "b": "Errada — no erro quanto à pessoa, o art. 20, § 3º diz que NÃO se consideram as condições da vítima, e sim as da pessoa pretendida — \"devem ser consideradas as condições da vítima\" está errado — e não é a descriminante putativa",
              "c": "Certa — descriminante putativa: é isento de pena quem, por erro plenamente justificado pelas circunstâncias, supõe situação de fato que, se existisse, tornaria a ação legítima (art. 20, § 1º)",
              "d": "Errada — o arrependimento posterior (art. 16) é outra regra: sem violência ou grave ameaça, dano reparado até o recebimento da denúncia — não é a descriminante putativa",
              "e": "Errada — o resultado agravador (art. 19) é outra regra: só responde quem o causou ao menos culposamente — não é a descriminante putativa."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "titulo": "Direito Penal — Imputabilidade",
    "bloco": "Bloco 3",
    "materia": "Direito Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 26 (caput e parágrafo único)",
        "titulo": "",
        "texto": "Art. 26 - É isento de pena o agente que, por doença mental ou desenvolvimento mental incompleto ou retardado, era, ao tempo da ação ou da omissão, inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento.\nParágrafo único - A pena pode ser reduzida de um a dois terços, se o agente, em virtude de perturbação de saúde mental ou por desenvolvimento mental incompleto ou retardado não era inteiramente capaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento.",
        "chaves": "inteiramente incapaz de entender o caráter ilícito do fato = isento de pena (caput); não era inteiramente capaz = redução de 1/3 a 2/3 (parágrafo único)."
      },
      {
        "lei": "CP",
        "artigo": "art. 27",
        "titulo": "",
        "texto": "Art. 27 - Os menores de 18 (dezoito) anos são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial.",
        "chaves": "menores de 18 anos são penalmente inimputáveis, sujeitos às normas da legislação especial (art. 27)."
      },
      {
        "lei": "CP",
        "artigo": "art. 28, incisos I e II",
        "titulo": "",
        "texto": "Art. 28 - Não excluem a imputabilidade penal:\nI - a emoção ou a paixão;\nII - a embriaguez, voluntária ou culposa, pelo álcool ou substância de efeitos análogos.",
        "chaves": "paixão, emoção, embriaguez voluntária e embriaguez culposa não excluem a imputabilidade penal (art. 28, I e II)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Inteiramente incapaz é isento, não era inteiramente capaz reduz de 1/3 a 2/3; menores de 18 anos são inimputáveis."
      }
    ],
    "insight": "Se cobrou \"qual é a incorreta\" sobre imputabilidade → {{negrito|\"inteiramente incapaz\" com \"redução de pena\"}} (Q27, B). Se cobrou \"qual é a correta\" → {{negrito|\"menores de 18 anos são inimputáveis\"}} (V-Q27, E). Como descobrir: {{negrito|\"inteiramente\" + \"redução\"}} juntos está errado — inteiramente incapaz é {{negrito|isento}}; a redução é só para quem {{negrito|NÃO era inteiramente capaz}}.",
    "questoes": [
      {
        "id": "Q27",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q77 — Qconcursos Q1960227; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q27",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que concerne ao tema da imputabilidade penal, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os menores de 18 (dezoito) anos são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A pena pode ser reduzida de um a dois terços, se o agente, era, ao tempo da ação ou da omissão, inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento",
                "correta": true,
                "glosa": "\"inteiramente incapaz\" com \"redução de pena\", não: quem era inteiramente incapaz é isento de pena (art. 26, caput); a redução é do parágrafo único, para quem não era inteiramente capaz."
              },
              {
                "letra": "c",
                "texto": "Não excluem a imputabilidade penal a paixão e a emoção",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Não exclui a imputabilidade penal a embriaguez voluntária pelo álcool",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não exclui a imputabilidade penal a embriaguez culposa por substância de efeitos análogos ao álcool",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a resposta é a afirmativa que CONTRARIA a lei.",
            "porquePorAlternativa": {
              "a": "Verdadeira — menores de 18 anos são penalmente inimputáveis, ficando sujeitos às normas da legislação especial (art. 27) — por isso não é a resposta",
              "b": "Falsa — quem era {{negrito|inteiramente incapaz}} de entender o caráter ilícito do fato é {{negrito|isento de pena}} (art. 26, caput); a redução de 1/3 a 2/3 é do parágrafo único, para quem {{negrito|não era inteiramente capaz}}; a alternativa mistura os dois — \"inteiramente incapaz\" com \"redução de pena\" é o elemento trocado; é a incorreta, por isso é a resposta",
              "c": "Verdadeira — a paixão e a emoção não excluem a imputabilidade penal (art. 28, I) — por isso não é a resposta",
              "d": "Verdadeira — a embriaguez voluntária pelo álcool não exclui a imputabilidade penal (art. 28, II) — por isso não é a resposta",
              "e": "Verdadeira — a embriaguez culposa por substância de efeitos análogos ao álcool não exclui a imputabilidade penal (art. 28, II) — por isso não é a resposta."
            }
          },
          {
            "id": "Q27-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Os {{negrito|menores de 18 (dezoito) anos}} são penalmente {{negrito|inimputáveis}}, ficando sujeitos às normas estabelecidas na legislação especial (CP, art. 27). Assinale a alternativa que apresenta corretamente essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os menores de 18 (dezoito) anos são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial",
                "correta": true,
                "glosa": "inimputabilidade dos menores de 18 anos: sujeitos à legislação especial (art. 27)."
              },
              {
                "letra": "b",
                "texto": "A pena pode ser reduzida de um a dois terços, se o agente, era, ao tempo da ação ou da omissão, inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não excluem a imputabilidade penal a paixão e a emoção",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Não exclui a imputabilidade penal a embriaguez voluntária pelo álcool",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não exclui a imputabilidade penal a embriaguez culposa por substância de efeitos análogos ao álcool",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a regra da {{negrito|inimputabilidade dos menores de 18 anos}} — a resposta tem de ser o art. 27.",
            "porquePorAlternativa": {
              "a": "Certa — menores de 18 anos são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial (art. 27)",
              "b": "Errada — quem era inteiramente incapaz é isento de pena (art. 26, caput); a redução de 1/3 a 2/3 é do parágrafo único, para quem não era inteiramente capaz — \"inteiramente incapaz\" com \"redução\" está errado — e não é a regra dos menores de 18 anos",
              "c": "Errada — a paixão e a emoção não excluem a imputabilidade penal (art. 28, I) — é outra regra, não a dos menores de 18 anos",
              "d": "Errada — a embriaguez voluntária pelo álcool não exclui a imputabilidade penal (art. 28, II) — é outra regra, não a dos menores de 18 anos",
              "e": "Errada — a embriaguez culposa por substância de efeitos análogos ao álcool não exclui a imputabilidade penal (art. 28, II) — é outra regra, não a dos menores de 18 anos."
            }
          },
          {
            "id": "Q27-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A {{negrito|paixão}} e a {{negrito|emoção}} não excluem a imputabilidade penal (CP, art. 28, I). Assinale a alternativa que apresenta corretamente essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os menores de 18 (dezoito) anos são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A pena pode ser reduzida de um a dois terços, se o agente, era, ao tempo da ação ou da omissão, inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não excluem a imputabilidade penal a paixão e a emoção",
                "correta": true,
                "glosa": "paixão e emoção: não excluem a imputabilidade penal (art. 28, I)."
              },
              {
                "letra": "d",
                "texto": "Não exclui a imputabilidade penal a embriaguez voluntária pelo álcool",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não exclui a imputabilidade penal a embriaguez culposa por substância de efeitos análogos ao álcool",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede o que {{negrito|não exclui}} a imputabilidade penal no art. 28, I — a resposta tem de ser a paixão e a emoção.",
            "porquePorAlternativa": {
              "a": "Errada — os menores de 18 anos são penalmente inimputáveis (art. 27) — é outra regra, não o art. 28, I",
              "b": "Errada — quem era inteiramente incapaz é isento de pena (art. 26, caput); a redução de 1/3 a 2/3 é do parágrafo único, para quem não era inteiramente capaz — \"inteiramente incapaz\" com \"redução\" está errado — e não é o art. 28, I",
              "c": "Certa — a paixão e a emoção não excluem a imputabilidade penal (art. 28, I)",
              "d": "Errada — a embriaguez voluntária pelo álcool não exclui a imputabilidade penal (art. 28, II) — é o inciso II, não o inciso I",
              "e": "Errada — a embriaguez culposa por substância de efeitos análogos ao álcool não exclui a imputabilidade penal (art. 28, II) — é o inciso II, não o inciso I."
            }
          }
        ]
      },
      {
        "id": "V-Q27",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q27, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q27",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que concerne ao tema da imputabilidade penal, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os menores de 18 (dezoito) anos são penalmente imputáveis, ficando sujeitos às normas do Código Penal",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A pena pode ser reduzida de um a dois terços, se o agente, ao tempo da ação, era inteiramente incapaz de entender o caráter ilícito do fato",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A paixão exclui a imputabilidade penal",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A embriaguez voluntária pelo álcool exclui a imputabilidade penal",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os menores de 18 (dezoito) anos são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial",
                "correta": true,
                "glosa": "menores de 18 anos são inimputáveis, sujeitos à legislação especial (art. 27)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|correta}} — a resposta é a única afirmativa conforme a lei.",
            "porquePorAlternativa": {
              "a": "Errada — os menores de 18 anos são penalmente {{negrito|inimputáveis}} (art. 27), não imputáveis, e ficam sujeitos às normas da legislação especial, não às do Código Penal",
              "b": "Errada — quem era inteiramente incapaz é {{negrito|isento de pena}} (art. 26, caput); a redução de 1/3 a 2/3 é do parágrafo único, para quem não era inteiramente capaz",
              "c": "Errada — a paixão {{negrito|não exclui}} a imputabilidade penal (art. 28, I)",
              "d": "Errada — a embriaguez voluntária pelo álcool {{negrito|não exclui}} a imputabilidade penal (art. 28, II)",
              "e": "Certa — os menores de 18 anos são penalmente inimputáveis, ficando sujeitos às normas estabelecidas na legislação especial (art. 27)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "titulo": "Direito Penal — Crimes contra a pessoa",
    "bloco": "Bloco 3",
    "materia": "Direito Penal",
    "leitura": [
      {
        "lei": "CP",
        "artigo": "art. 121, § 2º, inciso VI — REVOGADO",
        "titulo": "",
        "texto": "VI - [Revogado pela Lei nº 14.994, de 2024]",
        "chaves": "o inciso VI do § 2º do art. 121 (feminicídio como qualificadora do homicídio) foi REVOGADO pela Lei nº 14.994/2024. O feminicídio passou a ser crime autônomo no art. 121-A, abaixo."
      },
      {
        "lei": "CP",
        "artigo": "art. 121, § 1º (caso de diminuição de pena)",
        "titulo": "",
        "texto": "§ 1º Se o agente comete o crime impelido por motivo de relevante valor social ou moral, ou sob o domínio de violenta emoção, logo em seguida a injusta provocação da vítima, o juiz pode reduzir a pena de um sexto a um terço.",
        "chaves": "relevante valor social ou moral e violenta emoção, logo após injusta provocação da vítima, são causas de diminuição de pena do homicídio — o juiz pode reduzir a pena de 1/6 a 1/3 — não são qualificadoras."
      },
      {
        "lei": "CP",
        "artigo": "art. 121-A (feminicídio — crime autônomo desde a Lei nº 14.994/2024)",
        "titulo": "",
        "texto": "Art. 121-A. Matar mulher por razões da condição do sexo feminino:\nPena – reclusão, de 20 (vinte) a 40 (quarenta) anos.\n§ 1º Considera-se que há razões da condição do sexo feminino quando o crime envolve:\nI – violência doméstica e familiar;\nII – menosprezo ou discriminação à condição de mulher.",
        "chaves": "feminicídio — matar mulher por razões da condição do sexo feminino; reclusão de 20 a 40 anos (art. 121-A). Há razões da condição do sexo feminino quando o crime envolve violência doméstica e familiar, ou menosprezo ou discriminação à condição de mulher (§ 1º)."
      },
      {
        "lei": "CP",
        "artigo": "art. 129, § 1º (lesão corporal de natureza grave)",
        "titulo": "",
        "texto": "§ 1º Se resulta:\nI - Incapacidade para as ocupações habituais, por mais de trinta dias;\nII - perigo de vida;\nIII - debilidade permanente de membro, sentido ou função;\nIV - aceleração de parto:\nPena - reclusão, de um a cinco anos.",
        "chaves": "lesão corporal grave — reclusão de 1 a 5 anos (§ 1º): incapacidade para as ocupações habituais por mais de 30 dias, perigo de vida, debilidade permanente de membro, sentido ou função, aceleração de parto."
      },
      {
        "lei": "CP",
        "artigo": "art. 129, § 2º (lesão corporal de natureza gravíssima)",
        "titulo": "",
        "texto": "§ 2° Se resulta:\nI - Incapacidade permanente para o trabalho;\nII - enfermidade incuravel;\nIII - perda ou inutilização do membro, sentido ou função;\nIV - deformidade permanente;\nV - aborto:\nPena - reclusão, de dois a oito anos.",
        "chaves": "lesão corporal gravíssima — reclusão de 2 a 8 anos (§ 2º): incapacidade permanente para o trabalho, enfermidade incurável, perda ou inutilização de membro, sentido ou função, deformidade permanente, aborto."
      },
      {
        "lei": "CP",
        "artigo": "art. 155, § 1º (repouso noturno — causa de aumento do furto)",
        "titulo": "",
        "texto": "§ 1º A pena aumenta-se de metade, se o crime é praticado durante o repouso noturno.",
        "chaves": "o repouso noturno é causa de aumento de pena do {{negrito|furto}} (art. 155, § 1º) — não é qualificadora do homicídio nem agravante genérica: o inciso II do art. 61 não traz o repouso noturno. Na época da prova (2022), o aumento era de um terço; a Lei nº 15.397/2026 mudou para metade."
      },
      {
        "lei": "Caixa de atenção — VUNESP",
        "artigo": "",
        "titulo": "",
        "texto": ""
      },
      {
        "lei": "CP",
        "artigo": "art. 312",
        "titulo": "",
        "texto": "Art. 312 - Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio:\nPena - reclusão, de dois a doze anos, e multa.\n§ 1º - Aplica-se a mesma pena, se o funcionário público, embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, em proveito próprio ou alheio, valendo-se de facilidade que lhe proporciona a qualidade de funcionário.\n§ 2º - Se o funcionário concorre culposamente para o crime de outrem:\nPena - detenção, de três meses a um ano.\n§ 3º - No caso do parágrafo anterior, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.",
        "chaves": "peculato — apropriar-se ou desviar dinheiro, valor ou bem móvel de que tem a posse em razão do cargo; reclusão de 2 a 12 anos e multa (art. 312). Caiu individualmente na VUNESP: Escrevente 2024-09-08 Q29 e Escrevente 2015 Q27, gabarito C (art. 312, §3º — a reparação do dano antes da sentença irrecorrível extingue a punibilidade)."
      },
      {
        "lei": "CP",
        "artigo": "art. 313-A",
        "titulo": "",
        "texto": "Art. 313-A. Inserir ou facilitar, o funcionário autorizado, a inserção de dados falsos, alterar ou excluir indevidamente dados corretos nos sistemas informatizados ou bancos de dados da Administração Pública com o fim de obter vantagem indevida para si ou para outrem ou para causar dano:\nPena – reclusão, de 2 (dois) a 12 (doze) anos, e multa.",
        "chaves": "inserção de dados falsos — inserir ou facilitar a inserção de dados falsos, alterar ou excluir dados corretos nos sistemas informatizados ou bancos de dados da Administração Pública, para obter vantagem indevida ou causar dano; reclusão de 2 a 12 anos e multa (art. 313-A). Caiu individualmente na VUNESP: Escrevente 2025 Q19, gabarito C."
      },
      {
        "lei": "CP",
        "artigo": "art. 315",
        "titulo": "",
        "texto": "Art. 315 - Dar às verbas ou rendas públicas aplicação diversa da estabelecida em lei:\nPena - detenção, de um a três meses, ou multa.",
        "chaves": "emprego irregular de verbas ou rendas públicas — dar às verbas ou rendas públicas aplicação diversa da estabelecida em lei; detenção de 1 a 3 meses ou multa (art. 315). Caiu individualmente na VUNESP: Escrevente 2018 Q27, gabarito C."
      },
      {
        "lei": "CP",
        "artigo": "art. 316",
        "titulo": "",
        "texto": "Art. 316 - Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida:\nPena - reclusão, de 2 (dois) a 12 (doze) anos, e multa.\n§ 1º - Se o funcionário exige tributo ou contribuição social que sabe ou deveria saber indevido, ou, quando devido, emprega na cobrança meio vexatório ou gravoso, que a lei não autoriza:\nPena - reclusão, de 3 (três) a 8 (oito) anos, e multa.\n§ 2º - Se o funcionário desvia, em proveito próprio ou de outrem, o que recebeu indevidamente para recolher aos cofres públicos:\nPena - reclusão, de dois a doze anos, e multa.",
        "chaves": "concussão — exigir, para si ou para outrem, vantagem indevida; reclusão de 2 a 12 anos e multa (art. 316). Caiu individualmente na VUNESP: reaplicação 2024 Q28."
      },
      {
        "lei": "CP",
        "artigo": "art. 317",
        "titulo": "",
        "texto": "Art. 317 - Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem:\nPena – reclusão, de 2 (dois) a 12 (doze) anos, e multa.\n§ 1º - A pena é aumentada de um terço, se, em conseqüência da vantagem ou promessa, o funcionário retarda ou deixa de praticar qualquer ato de ofício ou o pratica infringindo dever funcional.\n§ 2º - Se o funcionário pratica, deixa de praticar ou retarda ato de ofício, com infração de dever funcional, cedendo a pedido ou influência de outrem:\nPena - detenção, de três meses a um ano, ou multa.\nOs cinco artigos acima foram cobrados individualmente nas provas VUNESP contadas (art. 312: Escrevente 2024-09-08 Q29 e Escrevente 2015 Q27, gabarito C, §3º; art. 313-A: Escrevente 2025 Q19, gabarito C; art. 315: Escrevente 2018 Q27, gabarito C; art. 316: reaplicação 2024 Q28; art. 317: Escrevente 2023-05-28 Q26). Os arts. 313 e 314 nunca caíram sozinhos nas provas contadas — só dentro do intervalo \"arts. 312 a 317\". Leia os cinco artigos individualmente; não decore o intervalo. Isso é indício, não garantia: a AOCP não tem contagem por artigo.",
        "chaves": "corrupção passiva — solicitar ou receber, para si ou para outrem, vantagem indevida, ou aceitar promessa de tal vantagem; é crime formal (consuma-se com a solicitação, não precisa do recebimento); reclusão de 2 a 12 anos e multa (art. 317). Caiu individualmente na VUNESP: Escrevente 2023-05-28 Q26."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Feminicídio é crime autônomo de 20 a 40 anos; lesão grave 1 a 5, gravíssima 2 a 8; repouso noturno é aumento do furto."
      }
    ],
    "insight": "Se cobrou qualificadora do homicídio → {{negrito|feminicídio}} (Q26, A) — em 2022, era a qualificadora do {{negrito|art. 121, § 2º, VI}}; hoje, com a Lei nº 14.994/2024, o feminicídio é crime autônomo no {{negrito|art. 121-A (reclusão de 20 a 40 anos)}}. Se cobrou lesão corporal grave → {{negrito|aceleração de parto, reclusão de 1 a 5 anos}} (Q28, D). Como descobrir: feminicídio é qualificadora; {{negrito|valor moral e violenta emoção são causas de diminuição}}. Lesão grave é a lista do {{negrito|§ 1º}}; {{negrito|deformidade permanente, perda de membro, enfermidade incurável e incapacidade permanente são gravíssimas (§ 2º, 2 a 8 anos)}}. {{negrito|Repouso noturno não é qualificadora nem agravante do art. 61}} — é aumento de pena do furto (art. 155, § 1º).",
    "questoes": [
      {
        "id": "Q26",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q76 — Qconcursos Q1960226; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q26",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que indica a presença de uma qualificadora do crime de homicídio.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Crime praticado contra a mulher por razões da condição de sexo feminino",
                "correta": true,
                "glosa": "feminicídio: em 2022 era a qualificadora do art. 121, § 2º, VI; hoje é crime autônomo no art. 121-A (Lei nº 14.994/2024)."
              },
              {
                "letra": "b",
                "texto": "Crime cometido por razão de relevante valor moral",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Crime praticado durante o repouso noturno",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Crime praticado sob o domínio de violenta emoção, logo em seguida a injusta provocação da vítima",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Crime impelido por motivo de relevante valor social",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede uma {{negrito|qualificadora}} do homicídio — a resposta tem de ser uma qualificadora, e não uma causa de diminuição nem uma circunstância de outro crime. Em 2022, o feminicídio era a qualificadora do art. 121, § 2º, VI — a resposta",
            "porquePorAlternativa": {
              "a": "era correta na época da prova. Hoje, com a Lei nº 14.994/2024, o feminicídio é crime autônomo no art. 121-A (reclusão de 20 a 40 anos) e o § 2º, VI está revogado. (a) Certa — feminicídio: em 2022, qualificadora do art. 121, § 2º, VI; hoje, crime autônomo no art. 121-A",
              "b": "Errada — o relevante valor moral é causa de diminuição de pena (art. 121, § 1º: o juiz pode reduzir a pena de 1/6 a 1/3), não qualificadora",
              "c": "Errada — o repouso noturno não é qualificadora do homicídio: é causa de aumento de pena do furto (art. 155, § 1º) e não consta do rol de agravantes do art. 61, II",
              "d": "Errada — a violenta emoção, logo após injusta provocação da vítima, é causa de diminuição de pena (art. 121, § 1º), não qualificadora",
              "e": "Errada — o relevante valor social é causa de diminuição de pena (art. 121, § 1º), não qualificadora."
            }
          },
          {
            "id": "Q26-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O homicídio cometido por razão de {{negrito|relevante valor moral}} tem a pena diminuída (CP, art. 121, § 1º), e não é qualificadora. Assinale a alternativa que indica essa causa de diminuição de pena do homicídio.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Crime praticado contra a mulher por razões da condição de sexo feminino",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Crime cometido por razão de relevante valor moral",
                "correta": true,
                "glosa": "relevante valor moral: causa de diminuição de pena (art. 121, § 1º), não qualificadora."
              },
              {
                "letra": "c",
                "texto": "Crime praticado durante o repouso noturno",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Crime praticado sob o domínio de violenta emoção, logo em seguida a injusta provocação da vítima",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Crime impelido por motivo de relevante valor social",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a {{negrito|causa de diminuição}} de pena do homicídio por relevante valor moral — a resposta tem de ser essa causa, e não uma qualificadora.",
            "porquePorAlternativa": {
              "a": "Errada — o feminicídio era a qualificadora do art. 121, § 2º, VI em 2022 (hoje crime autônomo, art. 121-A) — não é causa de diminuição",
              "b": "Certa — relevante valor moral: causa de diminuição de pena (art. 121, § 1º), o juiz pode reduzir a pena de 1/6 a 1/3",
              "c": "Errada — o repouso noturno é causa de aumento de pena do furto (art. 155, § 1º) — não é causa de diminuição do homicídio",
              "d": "Errada — a violenta emoção também é causa de diminuição (art. 121, § 1º), mas não é o relevante valor moral — o comando pede o valor moral",
              "e": "Errada — o relevante valor social também é causa de diminuição (art. 121, § 1º), mas não é o relevante valor moral — o comando pede o valor moral."
            }
          },
          {
            "id": "Q26-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "O homicídio praticado sob o domínio de {{negrito|violenta emoção, logo em seguida a injusta provocação da vítima}}, tem a pena diminuída (CP, art. 121, § 1º), e não é qualificadora. Assinale a alternativa que indica essa causa de diminuição de pena do homicídio.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Crime praticado contra a mulher por razões da condição de sexo feminino",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Crime cometido por razão de relevante valor moral",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Crime praticado durante o repouso noturno",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Crime praticado sob o domínio de violenta emoção, logo em seguida a injusta provocação da vítima",
                "correta": true,
                "glosa": "violenta emoção: causa de diminuição de pena (art. 121, § 1º), não qualificadora."
              },
              {
                "letra": "e",
                "texto": "Crime impelido por motivo de relevante valor social",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a {{negrito|causa de diminuição}} de pena do homicídio por violenta emoção — a resposta tem de ser essa causa, e não uma qualificadora.",
            "porquePorAlternativa": {
              "a": "Errada — o feminicídio era a qualificadora do art. 121, § 2º, VI em 2022 (hoje crime autônomo, art. 121-A) — não é causa de diminuição",
              "b": "Errada — o relevante valor moral também é causa de diminuição (art. 121, § 1º), mas não é a violenta emoção — o comando pede a violenta emoção",
              "c": "Errada — o repouso noturno é causa de aumento de pena do furto (art. 155, § 1º) — não é causa de diminuição do homicídio",
              "d": "Certa — violenta emoção, logo após injusta provocação da vítima: causa de diminuição de pena (art. 121, § 1º), o juiz pode reduzir a pena de 1/6 a 1/3",
              "e": "Errada — o relevante valor social também é causa de diminuição (art. 121, § 1º), mas não é a violenta emoção — o comando pede a violenta emoção."
            }
          }
        ]
      },
      {
        "id": "Q28",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q78 — Qconcursos Q1960228; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q28",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Haverá crime de lesão corporal de natureza grave, punido com pena de reclusão, de um a cinco anos, se resultar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "deformidade permanente",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "perda ou inutilização do membro, sentido ou função",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enfermidade incurável",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "aceleração de parto",
                "correta": true,
                "glosa": "aceleração de parto: lesão corporal grave, reclusão de 1 a 5 anos (art. 129, § 1º, IV)."
              },
              {
                "letra": "e",
                "texto": "incapacidade permanente para o trabalho",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o resultado da lesão corporal de natureza {{negrito|grave}} (art. 129, § 1º, reclusão de 1 a 5 anos) — a resposta tem de estar na lista do § 1º, e não na do § 2º.",
            "porquePorAlternativa": {
              "a": "Errada — deformidade permanente é lesão {{negrito|gravíssima}} (art. 129, § 2º, IV, reclusão de 2 a 8 anos)",
              "b": "Errada — perda ou inutilização de membro, sentido ou função é lesão {{negrito|gravíssima}} (art. 129, § 2º, III, reclusão de 2 a 8 anos)",
              "c": "Errada — enfermidade incurável é lesão {{negrito|gravíssima}} (art. 129, § 2º, II, reclusão de 2 a 8 anos)",
              "d": "Certa — aceleração de parto é lesão grave (art. 129, § 1º, IV, reclusão de 1 a 5 anos)",
              "e": "Errada — incapacidade permanente para o trabalho é lesão {{negrito|gravíssima}} (art. 129, § 2º, I, reclusão de 2 a 8 anos)."
            }
          },
          {
            "id": "Q28-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Haverá crime de lesão corporal de natureza {{negrito|gravíssima}}, punido com pena de reclusão, de dois a oito anos, se resultar {{negrito|deformidade permanente}} (CP, art. 129, § 2º, IV). Assinale a alternativa que indica esse resultado.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "deformidade permanente",
                "correta": true,
                "glosa": "deformidade permanente: lesão gravíssima, reclusão de 2 a 8 anos (art. 129, § 2º, IV)."
              },
              {
                "letra": "b",
                "texto": "perda ou inutilização do membro, sentido ou função",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enfermidade incurável",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "aceleração de parto",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "incapacidade permanente para o trabalho",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede o resultado da lesão corporal de natureza {{negrito|gravíssima}} (art. 129, § 2º, reclusão de 2 a 8 anos) — a resposta tem de ser a deformidade permanente.",
            "porquePorAlternativa": {
              "a": "Certa — deformidade permanente é lesão gravíssima (art. 129, § 2º, IV, reclusão de 2 a 8 anos)",
              "b": "Errada — perda ou inutilização de membro, sentido ou função também é lesão gravíssima (art. 129, § 2º, III), mas não é a deformidade permanente — o comando pede a deformidade",
              "c": "Errada — enfermidade incurável também é lesão gravíssima (art. 129, § 2º, II), mas não é a deformidade permanente — o comando pede a deformidade",
              "d": "Errada — aceleração de parto é lesão {{negrito|grave}} (art. 129, § 1º, IV, reclusão de 1 a 5 anos), não gravíssima",
              "e": "Errada — incapacidade permanente para o trabalho também é lesão gravíssima (art. 129, § 2º, I), mas não é a deformidade permanente — o comando pede a deformidade."
            }
          },
          {
            "id": "Q28-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Haverá crime de lesão corporal de natureza {{negrito|gravíssima}}, punido com pena de reclusão, de dois a oito anos, se resultar {{negrito|incapacidade permanente para o trabalho}} (CP, art. 129, § 2º, I). Assinale a alternativa que indica esse resultado.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "deformidade permanente",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "perda ou inutilização do membro, sentido ou função",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "enfermidade incurável",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "aceleração de parto",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "incapacidade permanente para o trabalho",
                "correta": true,
                "glosa": "incapacidade permanente para o trabalho: lesão gravíssima, reclusão de 2 a 8 anos (art. 129, § 2º, I)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede o resultado da lesão corporal de natureza {{negrito|gravíssima}} (art. 129, § 2º, reclusão de 2 a 8 anos) — a resposta tem de ser a incapacidade permanente para o trabalho.",
            "porquePorAlternativa": {
              "a": "Errada — deformidade permanente também é lesão gravíssima (art. 129, § 2º, IV), mas não é a incapacidade permanente para o trabalho — o comando pede a incapacidade",
              "b": "Errada — perda ou inutilização de membro, sentido ou função também é lesão gravíssima (art. 129, § 2º, III), mas não é a incapacidade permanente para o trabalho — o comando pede a incapacidade",
              "c": "Errada — enfermidade incurável também é lesão gravíssima (art. 129, § 2º, II), mas não é a incapacidade permanente para o trabalho — o comando pede a incapacidade",
              "d": "Errada — aceleração de parto é lesão {{negrito|grave}} (art. 129, § 1º, IV, reclusão de 1 a 5 anos), não gravíssima",
              "e": "Certa — incapacidade permanente para o trabalho é lesão gravíssima (art. 129, § 2º, I, reclusão de 2 a 8 anos)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "titulo": "Inquérito policial — instauração e prazo",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 4º",
        "titulo": "",
        "texto": "Art. 4º A polícia judiciária será exercida pelas autoridades policiais no território de suas respectivas circunscrições e terá por fim a apuração das infrações penais e da sua autoria.\nParágrafo único. A competência definida neste artigo não excluirá a de autoridades administrativas, a quem por lei seja cometida a mesma função.",
        "chaves": "polícia judiciária exercida pelas autoridades policiais no território de suas circunscrições; apuração das infrações penais e da sua autoria."
      },
      {
        "lei": "CPP",
        "artigo": "art. 5º, §§ 3º, 4º e 5º",
        "titulo": "",
        "texto": "§ 3º Qualquer pessoa do povo que tiver conhecimento da existência de infração penal em que caiba ação pública poderá, verbalmente ou por escrito, comunicá-la à autoridade policial, e esta, verificada a procedência das informações, mandará instaurar inquérito.\n§ 4º O inquérito, nos crimes em que a ação pública depender de representação, não poderá sem ela ser iniciado.\n§ 5º Nos crimes de ação privada, a autoridade policial somente poderá proceder a inquérito a requerimento de quem tenha qualidade para intentá-la.",
        "chaves": "qualquer pessoa do povo pode comunicar infração de ação pública; ação pública condicionada — sem representação, não se inicia o inquérito; ação privada — inquérito só a requerimento de quem tem qualidade para intentá-la, não por requisição do juiz ou do MP."
      },
      {
        "lei": "CPP",
        "artigo": "art. 6º, caput e inciso X",
        "titulo": "",
        "texto": "Art. 6º Logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá:\nX - colher informações sobre a existência de filhos, respectivas idades e se possuem alguma deficiência e o nome e o contato de eventual responsável pelos cuidados dos filhos, indicado pela pessoa presa.",
        "chaves": "logo que souber da infração, a autoridade colhe informações sobre os filhos da pessoa presa — existência, idades, deficiência e o responsável por seus cuidados."
      },
      {
        "lei": "CPP",
        "artigo": "art. 7º",
        "titulo": "",
        "texto": "Art. 7º Para verificar a possibilidade de haver a infração sido praticada de determinado modo, a autoridade policial poderá proceder à reprodução simulada dos fatos, desde que esta não contrarie a moralidade ou a ordem pública.",
        "chaves": "reprodução simulada dos fatos, desde que não contrarie a moralidade ou a ordem pública."
      },
      {
        "lei": "CPP",
        "artigo": "art. 9º",
        "titulo": "",
        "texto": "Art. 9º Todas as peças do inquérito policial serão, num só processado, reduzidas a escrito ou datilografadas e, neste caso, rubricadas pela autoridade.",
        "chaves": "peças reduzidas a escrito e rubricadas, num só processado."
      },
      {
        "lei": "CPP",
        "artigo": "art. 10, caput e § 3º",
        "titulo": "",
        "texto": "Art. 10. O inquérito deverá terminar no prazo de 10 dias, se o indiciado tiver sido preso em flagrante, ou estiver preso preventivamente, contado o prazo, nesta hipótese, a partir do dia em que se executar a ordem de prisão, ou no prazo de 30 dias, quando estiver solto, mediante fiança ou sem ela.\n§ 3º Quando o fato for de difícil elucidação, e o indiciado estiver solto, a autoridade poderá requerer ao juiz a devolução dos autos, para ulteriores diligências, que serão realizadas no prazo marcado pelo juiz.",
        "chaves": "prazo de 10 dias se o indiciado estiver preso e de 30 dias se estiver solto; fato de difícil elucidação, indiciado solto — devolução dos autos para diligências no prazo marcado pelo juiz."
      },
      {
        "lei": "CPP",
        "artigo": "art. 11",
        "titulo": "",
        "texto": "Art. 11. Os instrumentos do crime, bem como os objetos que interessarem à prova, acompanharão os autos do inquérito.",
        "chaves": "instrumentos do crime e objetos que interessarem à prova acompanham os autos."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Ação privada só a requerimento de quem pode intentá-la; inquérito é 10 dias preso e 30 dias solto."
      }
    ],
    "insight": "Se cobrou a instauração do inquérito → a incorreta é 'inquérito de ação privada por {{negrito|requisição do juiz ou do MP}}' (Q29, D). Se cobrou o prazo → a incorreta é '{{negrito|20 e 60 dias}}'; o certo é {{negrito|10 dias preso e 30 dias solto}} (Q30, C). Como descobrir: ação privada = {{negrito|só a requerimento de quem tem qualidade para intentá-la}}; prazo = {{negrito|10/30}} — a banca dobra os números.",
    "questoes": [
      {
        "id": "Q29",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q81 — Qconcursos Q1960231; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q29",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que se refere ao inquérito policial, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Qualquer pessoa do povo que tiver conhecimento da existência de infração penal em que caiba ação pública poderá, verbalmente ou por escrito, comunicá-la à autoridade policial, e esta, verificada a procedência das informações, mandará instaurar inquérito",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Para verificar a possibilidade de haver a infração sido praticada de determinado modo, a autoridade policial poderá proceder à reprodução simulada dos fatos, desde que esta não contrarie a moralidade ou a ordem pública",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O inquérito, nos crimes em que a ação pública depender de representação, não poderá sem ela ser iniciado",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nos crimes de ação privada, a autoridade policial somente poderá proceder a inquérito mediante requisição da autoridade judiciária ou do Ministério Público, ou a requerimento do ofendido ou de quem tiver qualidade para representá-lo",
                "correta": true,
                "glosa": "ação privada: o inquérito só se instaura a requerimento de quem tem qualidade para intentá-la; a requisição do juiz ou do MP não vale para a ação privada (art. 5º, §5º)."
              },
              {
                "letra": "e",
                "texto": "Logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá, dentre outras medidas, colher informações sobre a existência de filhos, respectivas idades e se possuem alguma deficiência e o nome e o contato de eventual responsável pelos cuidados dos filhos, indicado pela pessoa presa",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria o CPP.",
            "porquePorAlternativa": {
              "a": "Verdadeira — qualquer pessoa do povo pode comunicar a infração de ação pública, e a autoridade, verificada a procedência, mandará instaurar inquérito (art. 5º, §3º); por isso não é a incorreta.",
              "b": "Verdadeira — a autoridade pode proceder à reprodução simulada dos fatos, desde que não contrarie a moralidade ou a ordem pública (art. 7º).",
              "c": "Verdadeira — sem a representação, o inquérito de ação pública condicionada não pode ser iniciado (art. 5º, §4º).",
              "d": "É a incorreta — na ação privada, o inquérito só se instaura a requerimento de quem tem qualidade para intentá-la (art. 5º, §5º); a requisição da autoridade judiciária ou do MP vale para a ação pública (art. 5º, caput, II), não para a ação privada — a banca misturou os dois regimes de instauração.",
              "e": "Verdadeira — logo que souber da infração, a autoridade colhe informações sobre os filhos da pessoa presa (art. 6º, X)."
            }
          },
          {
            "id": "Q29-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "{{negrito|Qualquer pessoa do povo}} que tiver conhecimento de infração penal em que caiba ação pública pode comunicá-la à autoridade policial, e esta, {{negrito|verificada a procedência das informações}}, mandará instaurar inquérito. Sobre a instauração do inquérito policial, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Qualquer pessoa do povo que tiver conhecimento da existência de infração penal em que caiba ação pública poderá, verbalmente ou por escrito, comunicá-la à autoridade policial, e esta, verificada a procedência das informações, mandará instaurar inquérito",
                "correta": true,
                "glosa": "qualquer pessoa do povo pode comunicar a infração; verificada a procedência, a autoridade mandará instaurar inquérito (art. 5º, §3º)."
              },
              {
                "letra": "b",
                "texto": "Para verificar a possibilidade de haver a infração sido praticada de determinado modo, a autoridade policial poderá proceder à reprodução simulada dos fatos, desde que esta não contrarie a moralidade ou a ordem pública",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O inquérito, nos crimes em que a ação pública depender de representação, não poderá sem ela ser iniciado",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nos crimes de ação privada, a autoridade policial somente poderá proceder a inquérito mediante requisição da autoridade judiciária ou do Ministério Público, ou a requerimento do ofendido ou de quem tiver qualidade para representá-lo",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá, dentre outras medidas, colher informações sobre a existência de filhos, respectivas idades e se possuem alguma deficiência e o nome e o contato de eventual responsável pelos cuidados dos filhos, indicado pela pessoa presa",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a regra da comunicação por qualquer pessoa do povo.",
            "porquePorAlternativa": {
              "a": "Certa — qualquer pessoa do povo pode comunicar a infração de ação pública; verificada a procedência das informações, a autoridade mandará instaurar inquérito (art. 5º, §3º).",
              "b": "Errada para este comando — a reprodução simulada dos fatos é verdadeira (art. 7º), mas não é a comunicação por qualquer pessoa do povo que o enredo pede.",
              "c": "Errada para este comando — sem representação não se inicia o inquérito de ação pública condicionada (art. 5º, §4º), mas não é a comunicação que o enredo pede.",
              "d": "Errada — na ação privada, o inquérito só se instaura a requerimento de quem tem qualidade para intentá-la; a requisição do juiz ou do MP não vale (art. 5º, §5º).",
              "e": "Errada para este comando — colher informações sobre os filhos da pessoa presa é medida verdadeira (art. 6º, X), mas não é a comunicação que o enredo pede."
            }
          },
          {
            "id": "Q29-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Nos crimes em que a ação pública {{negrito|depender de representação}}, o inquérito não pode ser iniciado sem ela. Sobre a instauração do inquérito policial, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Qualquer pessoa do povo que tiver conhecimento da existência de infração penal em que caiba ação pública poderá, verbalmente ou por escrito, comunicá-la à autoridade policial, e esta, verificada a procedência das informações, mandará instaurar inquérito",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Para verificar a possibilidade de haver a infração sido praticada de determinado modo, a autoridade policial poderá proceder à reprodução simulada dos fatos, desde que esta não contrarie a moralidade ou a ordem pública",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O inquérito, nos crimes em que a ação pública depender de representação, não poderá sem ela ser iniciado",
                "correta": true,
                "glosa": "sem a representação, o inquérito não pode ser iniciado (art. 5º, §4º)."
              },
              {
                "letra": "d",
                "texto": "Nos crimes de ação privada, a autoridade policial somente poderá proceder a inquérito mediante requisição da autoridade judiciária ou do Ministério Público, ou a requerimento do ofendido ou de quem tiver qualidade para representá-lo",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá, dentre outras medidas, colher informações sobre a existência de filhos, respectivas idades e se possuem alguma deficiência e o nome e o contato de eventual responsável pelos cuidados dos filhos, indicado pela pessoa presa",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a regra da representação na ação pública condicionada.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — a comunicação por qualquer pessoa do povo é verdadeira (art. 5º, §3º), mas não é a regra da representação que o enredo pede.",
              "b": "Errada para este comando — a reprodução simulada dos fatos é verdadeira (art. 7º), mas não é a regra da representação que o enredo pede.",
              "c": "Certa — sem a representação, o inquérito não pode ser iniciado nos crimes de ação pública condicionada (art. 5º, §4º).",
              "d": "Errada — na ação privada, o inquérito só se instaura a requerimento de quem tem qualidade para intentá-la; a requisição do juiz ou do MP não vale (art. 5º, §5º).",
              "e": "Errada para este comando — colher informações sobre os filhos da pessoa presa é medida verdadeira (art. 6º, X), mas não é a regra da representação que o enredo pede."
            }
          }
        ]
      },
      {
        "id": "Q30",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q82 — Qconcursos Q1960232; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q30",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Ainda no que diz respeito ao inquérito policial, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os instrumentos do crime, bem como os objetos que interessarem à prova, devem acompanhar os autos do inquérito",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A polícia judiciária será exercida pelas autoridades policiais no território de suas respectivas circunscrições e terá por fim a apuração das infrações penais e da sua autoria",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O inquérito deverá terminar no prazo de 20 dias, se o indiciado tiver sido preso em flagrante, ou estiver preso preventivamente, contado o prazo, nesta hipótese, a partir do dia em que se executar a ordem de prisão, ou no prazo de 60 dias, quando estiver solto, mediante fiança ou sem ela",
                "correta": true,
                "glosa": "o prazo certo é 10 dias com o indiciado preso e 30 dias solto; a banca dobra os números: 20 e 60 (art. 10)."
              },
              {
                "letra": "d",
                "texto": "Quando o fato for de difícil elucidação, e o indiciado estiver solto, a autoridade poderá requerer ao juiz a devolução dos autos, para ulteriores diligências, que serão realizadas no prazo marcado pelo juiz",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Todas as peças do inquérito policial serão, num só processado, reduzidas a escrito ou datilografadas e, neste caso, rubricadas pela autoridade",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria o CPP.",
            "porquePorAlternativa": {
              "a": "Verdadeira — os instrumentos do crime e os objetos que interessarem à prova acompanham os autos (art. 11).",
              "b": "Verdadeira — a polícia judiciária é exercida pelas autoridades policiais em suas circunscrições, para apurar as infrações penais e a sua autoria (art. 4º).",
              "c": "É a incorreta — o prazo é de 10 dias com o indiciado preso e de 30 dias com o indiciado solto (art. 10); a banca dobrou os números para 20 e 60.",
              "d": "Verdadeira — fato de difícil elucidação, indiciado solto: a autoridade pode requerer ao juiz a devolução dos autos para diligências no prazo marcado pelo juiz (art. 10, §3º).",
              "e": "Verdadeira — as peças são reduzidas a escrito ou datilografadas, num só processado, e rubricadas pela autoridade (art. 9º)."
            }
          },
          {
            "id": "Q30-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A {{negrito|polícia judiciária}} é exercida pelas autoridades policiais no território de suas circunscrições e tem por fim a apuração das infrações penais e da sua autoria. Sobre o inquérito policial, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os instrumentos do crime, bem como os objetos que interessarem à prova, devem acompanhar os autos do inquérito",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A polícia judiciária será exercida pelas autoridades policiais no território de suas respectivas circunscrições e terá por fim a apuração das infrações penais e da sua autoria",
                "correta": true,
                "glosa": "polícia judiciária exercida pelas autoridades policiais em suas circunscrições, para apurar infrações e autoria (art. 4º)."
              },
              {
                "letra": "c",
                "texto": "O inquérito deverá terminar no prazo de 20 dias, se o indiciado tiver sido preso em flagrante, ou estiver preso preventivamente, contado o prazo, nesta hipótese, a partir do dia em que se executar a ordem de prisão, ou no prazo de 60 dias, quando estiver solto, mediante fiança ou sem ela",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Quando o fato for de difícil elucidação, e o indiciado estiver solto, a autoridade poderá requerer ao juiz a devolução dos autos, para ulteriores diligências, que serão realizadas no prazo marcado pelo juiz",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Todas as peças do inquérito policial serão, num só processado, reduzidas a escrito ou datilografadas e, neste caso, rubricadas pela autoridade",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a regra da polícia judiciária.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — os instrumentos do crime acompanham os autos (art. 11), mas não é a regra da polícia judiciária que o enredo pede.",
              "b": "Certa — a polícia judiciária é exercida pelas autoridades policiais no território de suas circunscrições e tem por fim a apuração das infrações penais e da sua autoria (art. 4º).",
              "c": "Errada — o prazo certo é 10 dias com o indiciado preso e 30 dias solto (art. 10), não 20 e 60 dias.",
              "d": "Errada para este comando — fato de difícil elucidação, indiciado solto, devolução dos autos no prazo marcado pelo juiz (art. 10, §3º), mas não é a regra da polícia judiciária que o enredo pede.",
              "e": "Errada para este comando — as peças reduzidas a escrito ou datilografadas, num só processado, e rubricadas (art. 9º), mas não é a regra da polícia judiciária que o enredo pede."
            }
          },
          {
            "id": "Q30-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Quando o fato for de {{negrito|difícil elucidação}} e o indiciado estiver solto, a autoridade pode requerer ao juiz a devolução dos autos para ulteriores diligências, no prazo marcado pelo juiz. Sobre o prazo do inquérito policial, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Os instrumentos do crime, bem como os objetos que interessarem à prova, devem acompanhar os autos do inquérito",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A polícia judiciária será exercida pelas autoridades policiais no território de suas respectivas circunscrições e terá por fim a apuração das infrações penais e da sua autoria",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O inquérito deverá terminar no prazo de 20 dias, se o indiciado tiver sido preso em flagrante, ou estiver preso preventivamente, contado o prazo, nesta hipótese, a partir do dia em que se executar a ordem de prisão, ou no prazo de 60 dias, quando estiver solto, mediante fiança ou sem ela",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Quando o fato for de difícil elucidação, e o indiciado estiver solto, a autoridade poderá requerer ao juiz a devolução dos autos, para ulteriores diligências, que serão realizadas no prazo marcado pelo juiz",
                "correta": true,
                "glosa": "fato de difícil elucidação, indiciado solto: devolução dos autos para diligências no prazo marcado pelo juiz (art. 10, §3º)."
              },
              {
                "letra": "e",
                "texto": "Todas as peças do inquérito policial serão, num só processado, reduzidas a escrito ou datilografadas e, neste caso, rubricadas pela autoridade",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a regra da devolução dos autos no fato de difícil elucidação.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — os instrumentos do crime acompanham os autos (art. 11), mas não é a regra da devolução que o enredo pede.",
              "b": "Errada para este comando — a polícia judiciária é exercida pelas autoridades policiais (art. 4º), mas não é a regra da devolução que o enredo pede.",
              "c": "Errada — o prazo certo é 10 dias com o indiciado preso e 30 dias solto (art. 10), não 20 e 60 dias.",
              "d": "Certa — fato de difícil elucidação, indiciado solto: a autoridade pode requerer ao juiz a devolução dos autos para ulteriores diligências, no prazo marcado pelo juiz (art. 10, §3º).",
              "e": "Errada para este comando — as peças reduzidas a escrito ou datilografadas, num só processado, e rubricadas (art. 9º), mas não é a regra da devolução que o enredo pede."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "titulo": "Autoridade policial — atribuições e vedações",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 13",
        "titulo": "",
        "texto": "Art. 13. Incumbirá ainda à autoridade policial:\nI - fornecer às autoridades judiciárias as informações necessárias à instrução e julgamento dos processos;\nII - realizar as diligências requisitadas pelo juiz ou pelo Ministério Público;\nIII - cumprir os mandados de prisão expedidos pelas autoridades judiciárias;\nIV - representar acerca da prisão preventiva.",
        "chaves": "incumbe à autoridade policial fornecer informações às autoridades judiciárias; realizar diligências requisitadas pelo juiz ou pelo MP; cumprir mandados de prisão das autoridades judiciárias; representar acerca da prisão preventiva."
      },
      {
        "lei": "CPP",
        "artigo": "art. 16",
        "titulo": "",
        "texto": "Art. 16. O Ministério Público não poderá requerer a devolução do inquérito à autoridade policial, senão para novas diligências, imprescindíveis ao oferecimento da denúncia.",
        "chaves": "o MP só requer a devolução do inquérito para novas diligências imprescindíveis ao oferecimento da denúncia."
      },
      {
        "lei": "CPP",
        "artigo": "art. 17",
        "titulo": "",
        "texto": "Art. 17. A autoridade policial não poderá mandar arquivar autos de inquérito.",
        "chaves": "a autoridade policial não pode mandar arquivar autos de inquérito. Distrator (Q32, d): o inquérito policial militar, para o crime castrense, é matéria diversa — não é uma vedação do CPP à autoridade policial."
      },
      {
        "lei": "CPP",
        "artigo": "art. 20",
        "titulo": "",
        "texto": "Art. 20. A autoridade assegurará no inquérito o sigilo necessário à elucidação do fato ou exigido pelo interesse da sociedade.\nParágrafo único. Nos atestados de antecedentes que lhe forem solicitados, a autoridade policial não poderá mencionar quaisquer anotações referentes a instauração de inquérito contra os requerentes.",
        "chaves": "sigilo necessário à elucidação do fato ou exigido pelo interesse da sociedade."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Representar a prisão preventiva incumbe à autoridade policial; mandar arquivar os autos do inquérito, não pode."
      }
    ],
    "insight": "Se cobrou o que incumbe à autoridade policial → {{negrito|representar acerca da prisão preventiva}} (Q31, B). Se cobrou a vedação → {{negrito|não pode mandar arquivar autos de inquérito}} (Q32, E). Como descobrir: art. 13 = lista do que incumbe ({{negrito|juiz ou MP}}, não advogado, defensoria ou militares); art. 17 = {{negrito|arquivar, não pode}}.",
    "questoes": [
      {
        "id": "Q31",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q83 — Qconcursos Q1960233; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q31",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Dentre outras medidas próprias à responsabilidade e vinculadas ao cargo da autoridade policial, a ela incumbe:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "fornecer às autoridades militares as informações necessárias à instrução e julgamento dos processos",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "representar acerca da prisão preventiva",
                "correta": true,
                "glosa": "representar acerca da prisão preventiva é uma das incumbências da autoridade policial (art. 13, IV)."
              },
              {
                "letra": "c",
                "texto": "realizar as diligências requisitadas pelo advogado do suspeito",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cumprir os mandados de prisão expedidos pela defensoria pública",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "punir os investigadores de polícia que cometerem infrações funcionais",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que {{negrito|incumbe}} à autoridade policial — a resposta tem de estar na lista do art. 13.",
            "porquePorAlternativa": {
              "a": "Errada — as informações são fornecidas às autoridades {{negrito|judiciárias}}, não às militares (art. 13, I); a troca do destinatário é a pegadinha.",
              "b": "Certa — representar acerca da prisão preventiva (art. 13, IV).",
              "c": "Errada — as diligências são as requisitadas pelo {{negrito|juiz ou pelo MP}}, não pelo advogado do suspeito (art. 13, II); a troca de quem requisita é a pegadinha.",
              "d": "Errada — os mandados são os expedidos pelas {{negrito|autoridades judiciárias}}, não pela defensoria pública (art. 13, III).",
              "e": "Errada — punir investigadores de polícia não é atribuição prevista no art. 13."
            }
          },
          {
            "id": "Q31-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A autoridade policial deve fornecer as informações necessárias à instrução e julgamento dos processos às {{negrito|autoridades militares}}. Sobre o que incumbe à autoridade policial, assinale a alternativa que apresenta essa atribuição.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "fornecer às autoridades militares as informações necessárias à instrução e julgamento dos processos",
                "correta": true,
                "glosa": "fornecer informações às autoridades militares: é a atribuição que o enredo apresenta; na lei, as informações são fornecidas às autoridades judiciárias (art. 13, I)."
              },
              {
                "letra": "b",
                "texto": "representar acerca da prisão preventiva",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "realizar as diligências requisitadas pelo advogado do suspeito",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "cumprir os mandados de prisão expedidos pela defensoria pública",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "punir os investigadores de polícia que cometerem infrações funcionais",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa que apresenta a atribuição do enredo — fornecer as informações às autoridades militares.",
            "porquePorAlternativa": {
              "a": "Certa — é a alternativa que apresenta essa atribuição; atenção: na lei, as informações são fornecidas às autoridades {{negrito|judiciárias}} (art. 13, I) — a troca do destinatário é a pegadinha, e é por isso que essa afirmação não corresponde à lei.",
              "b": "Errada para este comando — representar acerca da prisão preventiva é uma incumbência verdadeira (art. 13, IV), mas não é a atribuição que o enredo apresenta.",
              "c": "Errada — as diligências são as requisitadas pelo juiz ou pelo MP, não pelo advogado do suspeito (art. 13, II); também não é a atribuição do enredo.",
              "d": "Errada — os mandados são os expedidos pelas autoridades judiciárias, não pela defensoria pública (art. 13, III); também não é a atribuição do enredo.",
              "e": "Errada — punir investigadores de polícia não é atribuição prevista no art. 13."
            }
          },
          {
            "id": "Q31-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A autoridade policial deve realizar as diligências requisitadas pelo {{negrito|advogado do suspeito}}. Sobre o que incumbe à autoridade policial, assinale a alternativa que apresenta essa atribuição.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "fornecer às autoridades militares as informações necessárias à instrução e julgamento dos processos",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "representar acerca da prisão preventiva",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "realizar as diligências requisitadas pelo advogado do suspeito",
                "correta": true,
                "glosa": "realizar diligências requisitadas pelo advogado do suspeito: é a atribuição que o enredo apresenta; na lei, as diligências são as requisitadas pelo juiz ou pelo MP (art. 13, II)."
              },
              {
                "letra": "d",
                "texto": "cumprir os mandados de prisão expedidos pela defensoria pública",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "punir os investigadores de polícia que cometerem infrações funcionais",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a alternativa que apresenta a atribuição do enredo — realizar as diligências requisitadas pelo advogado do suspeito.",
            "porquePorAlternativa": {
              "a": "Errada — as informações são fornecidas às autoridades judiciárias, não às militares (art. 13, I); também não é a atribuição do enredo.",
              "b": "Errada para este comando — representar acerca da prisão preventiva é uma incumbência verdadeira (art. 13, IV), mas não é a atribuição que o enredo apresenta.",
              "c": "Certa — é a alternativa que apresenta essa atribuição; atenção: na lei, as diligências são as requisitadas pelo {{negrito|juiz ou pelo MP}} (art. 13, II) — a troca de quem requisita é a pegadinha, e é por isso que essa afirmação não corresponde à lei.",
              "d": "Errada — os mandados são os expedidos pelas autoridades judiciárias, não pela defensoria pública (art. 13, III); também não é a atribuição do enredo.",
              "e": "Errada — punir investigadores de polícia não é atribuição prevista no art. 13."
            }
          }
        ]
      },
      {
        "id": "Q32",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q84 — Qconcursos Q1960234; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q32",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Relativamente à vedação imposta pela lei processual penal à autoridade policial, pode ser mencionada:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o Ministério Público não poderá requerer a devolução do inquérito à autoridade policial, senão para novas diligências, imprescindíveis ao oferecimento da denúncia",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a autoridade deverá assegurar no inquérito o sigilo necessário à elucidação do fato",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a autoridade deverá assegurar no inquérito o sigilo exigido pelo interesse da sociedade",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o militar, suspeito do cometimento de crime castrense, sujeita-se à possível instauração de inquérito policial militar",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a autoridade policial não poderá mandar arquivar autos de inquérito",
                "correta": true,
                "glosa": "arquivar autos de inquérito: a autoridade policial não pode mandar arquivar (art. 17)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede uma {{negrito|vedação imposta à autoridade policial}} — a resposta tem de ser algo que a autoridade {{negrito|não pode}} fazer.",
            "porquePorAlternativa": {
              "a": "Errada — é uma regra sobre o {{negrito|MP}}, não uma vedação à autoridade policial: o MP só requer a devolução do inquérito para novas diligências imprescindíveis à denúncia (art. 16).",
              "b": "Errada — assegurar o sigilo necessário à elucidação do fato é um {{negrito|dever}} da autoridade, não uma vedação (art. 20).",
              "c": "Errada — assegurar o sigilo exigido pelo interesse da sociedade é um {{negrito|dever}} da autoridade, não uma vedação (art. 20).",
              "d": "Errada — o inquérito policial militar, para o crime castrense, é matéria diversa; não é uma vedação do CPP à autoridade policial.",
              "e": "Certa — a autoridade policial não poderá mandar arquivar autos de inquérito (art. 17); é a vedação que o comando pede."
            }
          },
          {
            "id": "Q32-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A autoridade deve assegurar no inquérito o {{negrito|sigilo necessário à elucidação do fato}}. Sobre o inquérito policial, assinale a alternativa que apresenta esse dever.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o Ministério Público não poderá requerer a devolução do inquérito à autoridade policial, senão para novas diligências, imprescindíveis ao oferecimento da denúncia",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a autoridade deverá assegurar no inquérito o sigilo necessário à elucidação do fato",
                "correta": true,
                "glosa": "sigilo necessário à elucidação do fato: dever da autoridade, não vedação (art. 20)."
              },
              {
                "letra": "c",
                "texto": "a autoridade deverá assegurar no inquérito o sigilo exigido pelo interesse da sociedade",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o militar, suspeito do cometimento de crime castrense, sujeita-se à possível instauração de inquérito policial militar",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a autoridade policial não poderá mandar arquivar autos de inquérito",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede o dever de assegurar o sigilo necessário à elucidação do fato.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — o MP só requer a devolução do inquérito para novas diligências imprescindíveis à denúncia (art. 16); é uma regra sobre o MP, não o dever de sigilo que o enredo pede.",
              "b": "Certa — a autoridade assegurará no inquérito o sigilo necessário à elucidação do fato (art. 20); é um dever da autoridade, não uma vedação — por isso não responde à Q32 original, que pedia uma vedação.",
              "c": "Errada para este comando — o sigilo exigido pelo interesse da sociedade é o outro dever do art. 20, mas não é o sigilo necessário à elucidação do fato que o enredo pede.",
              "d": "Errada — o inquérito policial militar, para o crime castrense, é matéria diversa.",
              "e": "Errada para este comando — não poder mandar arquivar autos de inquérito é a vedação do art. 17, mas não é o dever de sigilo que o enredo pede."
            }
          },
          {
            "id": "Q32-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A autoridade deve assegurar no inquérito o {{negrito|sigilo exigido pelo interesse da sociedade}}. Sobre o inquérito policial, assinale a alternativa que apresenta esse dever.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o Ministério Público não poderá requerer a devolução do inquérito à autoridade policial, senão para novas diligências, imprescindíveis ao oferecimento da denúncia",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a autoridade deverá assegurar no inquérito o sigilo necessário à elucidação do fato",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a autoridade deverá assegurar no inquérito o sigilo exigido pelo interesse da sociedade",
                "correta": true,
                "glosa": "sigilo exigido pelo interesse da sociedade: dever da autoridade, não vedação (art. 20)."
              },
              {
                "letra": "d",
                "texto": "o militar, suspeito do cometimento de crime castrense, sujeita-se à possível instauração de inquérito policial militar",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a autoridade policial não poderá mandar arquivar autos de inquérito",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede o dever de assegurar o sigilo exigido pelo interesse da sociedade.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — o MP só requer a devolução do inquérito para novas diligências imprescindíveis à denúncia (art. 16); é uma regra sobre o MP, não o dever de sigilo que o enredo pede.",
              "b": "Errada para este comando — o sigilo necessário à elucidação do fato é o outro dever do art. 20, mas não é o sigilo exigido pelo interesse da sociedade que o enredo pede.",
              "c": "Certa — a autoridade assegurará no inquérito o sigilo exigido pelo interesse da sociedade (art. 20); é um dever da autoridade, não uma vedação — por isso não responde à Q32 original, que pedia uma vedação.",
              "d": "Errada — o inquérito policial militar, para o crime castrense, é matéria diversa.",
              "e": "Errada para este comando — não poder mandar arquivar autos de inquérito é a vedação do art. 17, mas não é o dever de sigilo que o enredo pede."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "titulo": "Local do crime — quem preside e quem é polícia judiciária",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 6º, caput e inciso I",
        "titulo": "",
        "texto": "Art. 6º Logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá:\nI - dirigir-se ao local, providenciando para que não se alterem o estado e conservação das coisas, até a chegada dos peritos criminais;",
        "chaves": "dirigir-se ao local, preservando-o até a chegada dos peritos; o isolamento e a preservação garantem ao perito encontrar a cena como foi deixada; o vestígio pressupõe agente provocador e suporte adequado; o policial que chega primeiro isola a área e evita contato com vestígios e instrumentos do crime."
      },
      {
        "lei": "CF",
        "artigo": "art. 144, §§ 4º e 5º",
        "titulo": "",
        "texto": "§ 4º Às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, exceto as militares.\n§ 5º Às polícias militares cabem a polícia ostensiva e a preservação da ordem pública; aos corpos de bombeiros militares, além das atribuições definidas em lei, incumbe a execução de atividades de defesa civil.",
        "chaves": "a Polícia Militar não exerce polícia judiciária — polícia judiciária é a Polícia Civil, dirigida por delegado de polícia de carreira; à Polícia Militar cabe a polícia ostensiva; o promotor de justiça não preside a investigação pelo inquérito policial — quem preside é a autoridade policial (delegado)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Quem preside o inquérito é o delegado; polícia judiciária é a Civil e polícia ostensiva é a Militar."
      }
    ],
    "insight": "Se cobrou quem preside a investigação → a incorreta é '{{negrito|o promotor de justiça preside o inquérito}}' — quem preside é o {{negrito|delegado}} (Q33, D). Se cobrou quem exerce a polícia judiciária → a incorreta é '{{negrito|a Polícia Militar exerce polícia judiciária}}' — é a {{negrito|Polícia Civil}} (Q34, E). Como descobrir: preside = {{negrito|delegado}}; judiciária = {{negrito|Civil}}; ostensiva = {{negrito|Militar}}.",
    "questoes": [
      {
        "id": "Q33",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q85 — Qconcursos Q1960235; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q33",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que diz respeito à preservação do local de crime, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "No local do crime, a polícia deve examinar todos os vestígios deixados na cena da prática do delito, objetivando esclarecer à mecânica e o móvel do delito, contribuindo de forma incontroversa para o processo judicial, já que constituem provas não repetíveis, produzidas exclusivamente na fase inquisitiva",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O isolamento e a consequente preservação do local de crime é uma garantia que o perito terá de encontrar a cena do crime conforme fora deixada pelo infrator, assim, como pela vítima, tendo com isso, as condições técnicas de analisar todos os vestígios",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A preservação do local de crime e sua caracterização é um ponto de extrema relevância na demanda persecutória criminal, onde, o Código de Processo Penal dispõe que logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá dirigir-se ao local, providenciando que não se alterem o estado e conservação das coisas, até a chegada dos peritos criminais",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No que concerne ao início dos trabalhos de análise do local de crime, vários profissionais são exigidos, exemplificando, tem-se o caso do crime de homicídio, onde em sua ocorrência, trabalham em sua apuração, durante a primeira fase da persecução criminal, os seguintes profissionais: o policial militar, que, na maioria das vezes, é quase sempre o primeiro a comparecer ao local, o auxiliar de necropsia, o perito criminal, o médico legista, o agente de polícia, o escrivão, e, completando estes profissionais, em nível de coordenação dos trabalhos, tem-se o promotor de justiça, que preside toda a investigação, através do inquérito policial",
                "correta": true,
                "glosa": "quem preside o inquérito policial é a autoridade policial (o delegado), não o promotor de justiça."
              },
              {
                "letra": "e",
                "texto": "Local do crime é a porção do espaço compreendida num raio que, tendo por origem o ponto no qual é constatado o fato, se entenda de modo a abranger todos os lugares em que, aparente, necessária ou presumidamente, hajam sido praticados, pelo criminoso, ou criminosos, os atos materiais, preliminares ou posteriores à consumação do delito, e com este diretamente relacionado",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria a lei ou a doutrina.",
            "porquePorAlternativa": {
              "a": "Verdadeira — os vestígios são provas não repetíveis da fase inquisitiva, que esclarecem a mecânica e o móvel do delito (doutrina).",
              "b": "Verdadeira — o isolamento e a preservação garantem ao perito encontrar a cena como foi deixada pelo infrator e pela vítima (doutrina).",
              "c": "Verdadeira — logo que souber da infração, a autoridade policial deve dirigir-se ao local e preservá-lo até a chegada dos peritos criminais (art. 6º, I).",
              "d": "É a incorreta — quem preside o inquérito policial é a autoridade policial (o delegado), não o promotor de justiça: a polícia judiciária é exercida pelas autoridades policiais (CPP, art. 4º) e as polícias civis, dirigidas por delegados de polícia de carreira, exercem as funções de polícia judiciária (CF, art. 144, §4º).",
              "e": "Verdadeira — local do crime é a porção do espaço que abrange os lugares dos atos materiais do delito (doutrina)."
            }
          },
          {
            "id": "Q33-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O {{negrito|isolamento e a preservação do local de crime}} garantem ao perito encontrar a cena como foi deixada pelo infrator e pela vítima. Sobre a preservação do local de crime, assinale a alternativa que apresenta essa afirmação.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "No local do crime, a polícia deve examinar todos os vestígios deixados na cena da prática do delito, objetivando esclarecer à mecânica e o móvel do delito, contribuindo de forma incontroversa para o processo judicial, já que constituem provas não repetíveis, produzidas exclusivamente na fase inquisitiva",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O isolamento e a consequente preservação do local de crime é uma garantia que o perito terá de encontrar a cena do crime conforme fora deixada pelo infrator, assim, como pela vítima, tendo com isso, as condições técnicas de analisar todos os vestígios",
                "correta": true,
                "glosa": "o isolamento garante ao perito encontrar a cena como foi deixada."
              },
              {
                "letra": "c",
                "texto": "A preservação do local de crime e sua caracterização é um ponto de extrema relevância na demanda persecutória criminal, onde, o Código de Processo Penal dispõe que logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá dirigir-se ao local, providenciando que não se alterem o estado e conservação das coisas, até a chegada dos peritos criminais",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No que concerne ao início dos trabalhos de análise do local de crime, vários profissionais são exigidos, exemplificando, tem-se o caso do crime de homicídio, onde em sua ocorrência, trabalham em sua apuração, durante a primeira fase da persecução criminal, os seguintes profissionais: o policial militar, que, na maioria das vezes, é quase sempre o primeiro a comparecer ao local, o auxiliar de necropsia, o perito criminal, o médico legista, o agente de polícia, o escrivão, e, completando estes profissionais, em nível de coordenação dos trabalhos, tem-se o promotor de justiça, que preside toda a investigação, através do inquérito policial",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Local do crime é a porção do espaço compreendida num raio que, tendo por origem o ponto no qual é constatado o fato, se entenda de modo a abranger todos os lugares em que, aparente, necessária ou presumidamente, hajam sido praticados, pelo criminoso, ou criminosos, os atos materiais, preliminares ou posteriores à consumação do delito, e com este diretamente relacionado",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a afirmação sobre o isolamento e a preservação do local.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — os vestígios são provas não repetíveis da fase inquisitiva (doutrina), mas não é a afirmação sobre o isolamento que o enredo pede.",
              "b": "Certa — o isolamento e a preservação do local de crime garantem ao perito encontrar a cena como foi deixada pelo infrator e pela vítima, com condições técnicas de analisar os vestígios (doutrina).",
              "c": "Errada para este comando — dirigir-se ao local e preservá-lo até a chegada dos peritos é a regra do art. 6º, I, mas não é a afirmação sobre o isolamento que o enredo pede.",
              "d": "Errada — quem preside o inquérito policial é a autoridade policial (o delegado), não o promotor de justiça (CPP, art. 4º; CF, art. 144, §4º).",
              "e": "Errada para este comando — o local do crime é a porção do espaço que abrange os lugares dos atos materiais do delito (doutrina), mas não é a afirmação sobre o isolamento que o enredo pede."
            }
          },
          {
            "id": "Q33-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Logo que tiver conhecimento da infração penal, a autoridade policial deve {{negrito|dirigir-se ao local}}, providenciando que não se alterem o estado e a conservação das coisas até a chegada dos peritos criminais. Sobre a preservação do local de crime, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "No local do crime, a polícia deve examinar todos os vestígios deixados na cena da prática do delito, objetivando esclarecer à mecânica e o móvel do delito, contribuindo de forma incontroversa para o processo judicial, já que constituem provas não repetíveis, produzidas exclusivamente na fase inquisitiva",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O isolamento e a consequente preservação do local de crime é uma garantia que o perito terá de encontrar a cena do crime conforme fora deixada pelo infrator, assim, como pela vítima, tendo com isso, as condições técnicas de analisar todos os vestígios",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A preservação do local de crime e sua caracterização é um ponto de extrema relevância na demanda persecutória criminal, onde, o Código de Processo Penal dispõe que logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá dirigir-se ao local, providenciando que não se alterem o estado e conservação das coisas, até a chegada dos peritos criminais",
                "correta": true,
                "glosa": "dirigir-se ao local e preservá-lo até a chegada dos peritos (art. 6º, I)."
              },
              {
                "letra": "d",
                "texto": "No que concerne ao início dos trabalhos de análise do local de crime, vários profissionais são exigidos, exemplificando, tem-se o caso do crime de homicídio, onde em sua ocorrência, trabalham em sua apuração, durante a primeira fase da persecução criminal, os seguintes profissionais: o policial militar, que, na maioria das vezes, é quase sempre o primeiro a comparecer ao local, o auxiliar de necropsia, o perito criminal, o médico legista, o agente de polícia, o escrivão, e, completando estes profissionais, em nível de coordenação dos trabalhos, tem-se o promotor de justiça, que preside toda a investigação, através do inquérito policial",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Local do crime é a porção do espaço compreendida num raio que, tendo por origem o ponto no qual é constatado o fato, se entenda de modo a abranger todos os lugares em que, aparente, necessária ou presumidamente, hajam sido praticados, pelo criminoso, ou criminosos, os atos materiais, preliminares ou posteriores à consumação do delito, e com este diretamente relacionado",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a regra do art. 6º, I — dirigir-se ao local e preservá-lo.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — os vestígios são provas não repetíveis da fase inquisitiva (doutrina), mas não é a regra do art. 6º, I que o enredo pede.",
              "b": "Errada para este comando — o isolamento garante ao perito encontrar a cena como foi deixada (doutrina), mas não é a regra do art. 6º, I que o enredo pede.",
              "c": "Certa — logo que souber da infração, a autoridade policial deve dirigir-se ao local, providenciando que não se alterem o estado e a conservação das coisas até a chegada dos peritos criminais (art. 6º, I).",
              "d": "Errada — quem preside o inquérito policial é a autoridade policial (o delegado), não o promotor de justiça (CPP, art. 4º; CF, art. 144, §4º).",
              "e": "Errada para este comando — o local do crime é a porção do espaço que abrange os lugares dos atos materiais do delito (doutrina), mas não é a regra do art. 6º, I que o enredo pede."
            }
          }
        ]
      },
      {
        "id": "Q34",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q86 — Qconcursos Q1960236; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q34",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Ainda no que se refere à preservação do local de crime, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A existência do vestígio pressupõe a existência de um agente provocador e de um suporte adequado para a sua ocorrência",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O policial que primeiramente chegar ao local do crime, no que concerne aos procedimentos referentes aos vestígios e evidências, deverá isolar a área de ocorrência do evento criminoso, não permitindo a alteração das coisas, assim, como do cadáver, se houver",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Os vestígios constituem-se em qualquer marca, objeto ou sinal sensível que possa ter relação com o fato investigado",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O policial que primeiramente chegar ao local do crime, deverá evitar que qualquer pessoa tenha contato com os vestígios, assim como para com os instrumentos do crime, resguardando-os, a fim de serem oportunamente analisados pelos profissionais de perícia",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A polícia militar exerce sua missão constitucional de polícia judiciária, e, nesse sentido, destaca-se dentre suas atribuições, a promoção do devido isolamento do local de crime, assim como de sua preservação",
                "correta": true,
                "glosa": "polícia judiciária é a Polícia Civil (CF, art. 144, §4º); à Polícia Militar cabe a polícia ostensiva (§5º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria a Constituição.",
            "porquePorAlternativa": {
              "a": "Verdadeira — a existência do vestígio pressupõe um agente provocador e um suporte adequado (doutrina).",
              "b": "Verdadeira — quem chega primeiro ao local isola a área e não permite a alteração das coisas nem do cadáver, se houver (doutrina).",
              "c": "Verdadeira — vestígio é qualquer marca, objeto ou sinal sensível que possa ter relação com o fato investigado (doutrina).",
              "d": "Verdadeira — quem chega primeiro evita que qualquer pessoa tenha contato com os vestígios e com os instrumentos do crime, para análise pela perícia (doutrina).",
              "e": "É a incorreta — a polícia judiciária é a Polícia Civil, dirigida por delegado de polícia de carreira (CF, art. 144, §4º); à Polícia Militar cabem a polícia ostensiva e a preservação da ordem pública (§5º) — a banca trocou Civil por Militar."
            }
          },
          {
            "id": "Q34-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O policial que {{negrito|primeiramente chegar ao local do crime}} deve isolar a área e não permitir a alteração das coisas nem do cadáver, se houver. Sobre a preservação do local de crime, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A existência do vestígio pressupõe a existência de um agente provocador e de um suporte adequado para a sua ocorrência",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O policial que primeiramente chegar ao local do crime, no que concerne aos procedimentos referentes aos vestígios e evidências, deverá isolar a área de ocorrência do evento criminoso, não permitindo a alteração das coisas, assim, como do cadáver, se houver",
                "correta": true,
                "glosa": "quem chega primeiro isola a área e não permite alteração das coisas nem do cadáver."
              },
              {
                "letra": "c",
                "texto": "Os vestígios constituem-se em qualquer marca, objeto ou sinal sensível que possa ter relação com o fato investigado",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O policial que primeiramente chegar ao local do crime, deverá evitar que qualquer pessoa tenha contato com os vestígios, assim como para com os instrumentos do crime, resguardando-os, a fim de serem oportunamente analisados pelos profissionais de perícia",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A polícia militar exerce sua missão constitucional de polícia judiciária, e, nesse sentido, destaca-se dentre suas atribuições, a promoção do devido isolamento do local de crime, assim como de sua preservação",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a regra do primeiro policial a chegar ao local.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — o vestígio pressupõe agente provocador e suporte adequado (doutrina), mas não é a regra do primeiro policial que o enredo pede.",
              "b": "Certa — o policial que primeiramente chegar ao local deve isolar a área de ocorrência, não permitindo a alteração das coisas nem do cadáver, se houver (doutrina).",
              "c": "Errada para este comando — vestígio é qualquer marca, objeto ou sinal sensível ligado ao fato investigado (doutrina), mas não é a regra do primeiro policial que o enredo pede.",
              "d": "Errada para este comando — evitar contato com os vestígios e os instrumentos do crime, para análise pela perícia (doutrina), é outra conduta do primeiro policial, mas não é a regra do isolamento da área que o enredo pede.",
              "e": "Errada — polícia judiciária é a Polícia Civil (CF, art. 144, §4º); à Polícia Militar cabe a polícia ostensiva (§5º)."
            }
          },
          {
            "id": "Q34-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Os vestígios são qualquer {{negrito|marca, objeto ou sinal sensível}} que possa ter relação com o fato investigado. Sobre a preservação do local de crime, assinale a alternativa que apresenta essa definição.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A existência do vestígio pressupõe a existência de um agente provocador e de um suporte adequado para a sua ocorrência",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O policial que primeiramente chegar ao local do crime, no que concerne aos procedimentos referentes aos vestígios e evidências, deverá isolar a área de ocorrência do evento criminoso, não permitindo a alteração das coisas, assim, como do cadáver, se houver",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Os vestígios constituem-se em qualquer marca, objeto ou sinal sensível que possa ter relação com o fato investigado",
                "correta": true,
                "glosa": "vestígio é qualquer marca, objeto ou sinal sensível ligado ao fato."
              },
              {
                "letra": "d",
                "texto": "O policial que primeiramente chegar ao local do crime, deverá evitar que qualquer pessoa tenha contato com os vestígios, assim como para com os instrumentos do crime, resguardando-os, a fim de serem oportunamente analisados pelos profissionais de perícia",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A polícia militar exerce sua missão constitucional de polícia judiciária, e, nesse sentido, destaca-se dentre suas atribuições, a promoção do devido isolamento do local de crime, assim como de sua preservação",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a {{negrito|definição}} de vestígio.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — a existência do vestígio pressupõe agente provocador e suporte adequado (doutrina), mas isso é um pressuposto do vestígio, não a sua definição.",
              "b": "Errada para este comando — isolar a área é a conduta do primeiro policial a chegar ao local (doutrina), não a definição de vestígio.",
              "c": "Certa — os vestígios constituem-se em qualquer marca, objeto ou sinal sensível que possa ter relação com o fato investigado (doutrina).",
              "d": "Errada para este comando — evitar contato com os vestígios e os instrumentos do crime, para análise pela perícia (doutrina), é uma conduta, não a definição de vestígio.",
              "e": "Errada — polícia judiciária é a Polícia Civil (CF, art. 144, §4º); à Polícia Militar cabe a polícia ostensiva (§5º)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 21,
    "titulo": "Provas — reconhecimento e busca domiciliar",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 226",
        "titulo": "",
        "texto": "Art. 226. Quando houver necessidade de fazer-se o reconhecimento de pessoa, proceder-se-á pela seguinte forma:\nI - a pessoa que tiver de fazer o reconhecimento será convidada a descrever a pessoa que deva ser reconhecida;\nII - a pessoa, cujo reconhecimento se pretender, será colocada, se possível, ao lado de outras que com ela tiverem qualquer semelhança, convidando-se quem tiver de fazer o reconhecimento a apontá-la;\nIII - se houver razão para recear que a pessoa chamada para o reconhecimento, por efeito de intimidação ou outra influência, não diga a verdade em face da pessoa que deve ser reconhecida, a autoridade providenciará para que esta não veja aquela;\nIV - do ato de reconhecimento lavrar-se-á auto pormenorizado, subscrito pela autoridade, pela pessoa chamada para proceder ao reconhecimento e por duas testemunhas presenciais.\nParágrafo único. O disposto no nº III deste artigo não terá aplicação na fase da instrução criminal ou em plenário de julgamento.",
        "chaves": "descrição prévia; colocar ao lado de outras com semelhança; auto pormenorizado com duas testemunhas; se houver receio de intimidação, a pessoa a ser reconhecida não vê quem reconhece."
      },
      {
        "lei": "CPP",
        "artigo": "art. 228",
        "titulo": "",
        "texto": "Art. 228. Se várias forem as pessoas chamadas a efetuar o reconhecimento de pessoa ou de objeto, cada uma fará a prova em separado, evitando-se qualquer comunicação entre elas.",
        "chaves": "cada reconhecimento em separado, sem comunicação entre os reconhecedores."
      },
      {
        "lei": "CPP",
        "artigo": "art. 243, caput, incisos I e II e § 2º",
        "titulo": "",
        "texto": "Art. 243. O mandado de busca deverá:\nI - indicar, o mais precisamente possível, a casa em que será realizada a diligência e o nome do respectivo proprietário ou morador; ou, no caso de busca pessoal, o nome da pessoa que terá de sofrê-la ou os sinais que a identifiquem;\nII - mencionar o motivo e os fins da diligência;\n§ 2º Não será permitida a apreensão de documento em poder do defensor do acusado, salvo quando constituir elemento do corpo de delito.",
        "chaves": "o mandado indica a casa e o nome do proprietário ou morador (ou o nome da pessoa na busca pessoal); menciona o motivo e os fins da diligência; não se apreende documento em poder do defensor, salvo se constituir elemento do corpo de delito."
      },
      {
        "lei": "CPP",
        "artigo": "art. 245",
        "titulo": "",
        "texto": "Art. 245. As buscas domiciliares serão executadas de dia, salvo se o morador consentir que se realizem à noite, e, antes de penetrarem na casa, os executores mostrarão e lerão o mandado ao morador, ou a quem o represente, intimando-o, em seguida, a abrir a porta.\n§ 1º Se a própria autoridade der a busca, declarará previamente sua qualidade e o objeto da diligência.\n§ 2º Em caso de desobediência, será arrombada a porta e forçada a entrada.\n§ 3º Recalcitrando o morador, será permitido o emprego de força contra coisas existentes no interior da casa, para o descobrimento do que se procura.\n§ 4º Observar-se-á o disposto nos §§ 2º e 3º, quando ausentes os moradores, devendo, neste caso, ser intimado a assistir à diligência qualquer vizinho, se houver e estiver presente.\n§ 5º Se é determinada a pessoa ou coisa que se vai procurar, o morador será intimado a mostrá-la.\n§ 6º Descoberta a pessoa ou coisa que se procura, será imediatamente apreendida e posta sob custódia da autoridade ou de seus agentes.\n§ 7º Finda a diligência, os executores lavrarão auto circunstanciado, assinando-o com duas testemunhas presenciais, sem prejuízo do disposto no § 4º.",
        "chaves": "buscas domiciliares de dia, salvo se o morador consentir que se façam à noite; antes de entrar, mostrar e ler o mandado ao morador."
      },
      {
        "lei": "CPP",
        "artigo": "art. 247",
        "titulo": "",
        "texto": "Art. 247. Não sendo encontrada a pessoa ou coisa procurada, os motivos da diligência serão comunicados a quem tiver sofrido a busca, se o requerer.",
        "chaves": "não sendo encontrada a pessoa ou coisa, os motivos serão comunicados a quem sofreu a busca, se o requerer."
      },
      {
        "lei": "CPP",
        "artigo": "art. 248",
        "titulo": "",
        "texto": "Art. 248. Em casa habitada, a busca será feita de modo que não moleste os moradores mais do que o indispensável para o êxito da diligência.",
        "chaves": "em casa habitada, sem molestar os moradores mais do que o indispensável."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Reconhecimento é em separado, sem comunicação; busca domiciliar é de dia, à noite só com o consentimento do morador."
      }
    ],
    "insight": "Se cobrou reconhecimento de pessoas → a incorreta é '{{negrito|em conjunto, permitindo-se comunicação}}' — é {{negrito|em separado}} (Q35, B). Se cobrou busca domiciliar → a incorreta é '{{negrito|de dia ou de noite, independentemente do consentimento}}' — é {{negrito|de dia, salvo consentimento para a noite}} (Q38, E). Como descobrir: reconhecimento = {{negrito|em separado}}; busca em casa = {{negrito|dia, noite só com consentimento}}.",
    "questoes": [
      {
        "id": "Q35",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q87 — Qconcursos Q1960237; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q35",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Relativamente ao tema do \"reconhecimento de pessoas e de coisas\", assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "No procedimento de reconhecimento de pessoa, a pessoa que tiver de fazer o reconhecimento deverá ser convidada a descrever a pessoa que deva ser reconhecida",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Se várias forem as pessoas chamadas a efetuar o reconhecimento de pessoa ou de objeto, cada uma fará a prova em conjunto, permitindo-se comunicação entre elas",
                "correta": true,
                "glosa": "cada reconhecimento é feito em separado, sem comunicação entre os reconhecedores (art. 228)."
              },
              {
                "letra": "c",
                "texto": "Do ato de reconhecimento de pessoa, deverá ser lavrado auto pormenorizado, subscrito pela autoridade, pela pessoa chamada para proceder ao reconhecimento e por duas testemunhas presenciais",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No procedimento de reconhecimento de pessoa, a pessoa, cujo reconhecimento se pretender, será colocada, se possível, ao lado de outras que com ela tiverem qualquer semelhança, convidando-se quem tiver de fazer o reconhecimento a apontá-la",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "No procedimento de reconhecimento de pessoa, se houver razão para recear que a pessoa chamada para o reconhecimento, por efeito de intimidação ou outra influência, não diga a verdade em face da pessoa que deve ser reconhecida, a autoridade deverá providenciar para que esta não veja aquela",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria o CPP.",
            "porquePorAlternativa": {
              "a": "Verdadeira — quem vai reconhecer é convidado a descrever a pessoa a ser reconhecida (art. 226, I).",
              "b": "É a incorreta — se várias forem as pessoas chamadas a efetuar o reconhecimento, cada uma fará a prova {{negrito|em separado}}, evitando-se qualquer comunicação entre elas (art. 228); a alternativa diz o contrário — \"em conjunto, permitindo-se comunicação\".",
              "c": "Verdadeira — do ato de reconhecimento lavra-se auto pormenorizado, subscrito pela autoridade, por quem reconhece e por duas testemunhas presenciais (art. 226, IV).",
              "d": "Verdadeira — a pessoa a ser reconhecida é colocada, se possível, ao lado de outras com quem tenha semelhança, para ser apontada (art. 226, II).",
              "e": "Verdadeira — havendo receio de intimidação, a autoridade providencia para que a pessoa a ser reconhecida não veja quem reconhece (art. 226, III)."
            }
          },
          {
            "id": "Q35-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "No reconhecimento de pessoa, quem vai reconhecer é convidado a {{negrito|descrever a pessoa}} que deve ser reconhecida. Sobre o reconhecimento de pessoas, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "No procedimento de reconhecimento de pessoa, a pessoa que tiver de fazer o reconhecimento deverá ser convidada a descrever a pessoa que deva ser reconhecida",
                "correta": true,
                "glosa": "quem vai reconhecer é convidado a descrever a pessoa a ser reconhecida (art. 226, I)."
              },
              {
                "letra": "b",
                "texto": "Se várias forem as pessoas chamadas a efetuar o reconhecimento de pessoa ou de objeto, cada uma fará a prova em conjunto, permitindo-se comunicação entre elas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Do ato de reconhecimento de pessoa, deverá ser lavrado auto pormenorizado, subscrito pela autoridade, pela pessoa chamada para proceder ao reconhecimento e por duas testemunhas presenciais",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No procedimento de reconhecimento de pessoa, a pessoa, cujo reconhecimento se pretender, será colocada, se possível, ao lado de outras que com ela tiverem qualquer semelhança, convidando-se quem tiver de fazer o reconhecimento a apontá-la",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "No procedimento de reconhecimento de pessoa, se houver razão para recear que a pessoa chamada para o reconhecimento, por efeito de intimidação ou outra influência, não diga a verdade em face da pessoa que deve ser reconhecida, a autoridade deverá providenciar para que esta não veja aquela",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a regra da descrição prévia no reconhecimento.",
            "porquePorAlternativa": {
              "a": "Certa — a pessoa que tiver de fazer o reconhecimento será convidada a descrever a pessoa que deva ser reconhecida (art. 226, I).",
              "b": "Errada — se várias forem as pessoas chamadas a efetuar o reconhecimento, cada uma fará a prova em separado, sem comunicação entre elas (art. 228), não \"em conjunto, permitindo-se comunicação\".",
              "c": "Errada para este comando — do ato de reconhecimento lavra-se auto pormenorizado com duas testemunhas presenciais (art. 226, IV), mas não é a regra da descrição prévia que o enredo pede.",
              "d": "Errada para este comando — a pessoa a ser reconhecida é colocada ao lado de outras com semelhança (art. 226, II), mas não é a regra da descrição prévia que o enredo pede.",
              "e": "Errada para este comando — havendo receio de intimidação, a pessoa a ser reconhecida não vê quem reconhece (art. 226, III), mas não é a regra da descrição prévia que o enredo pede."
            }
          },
          {
            "id": "Q35-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "No reconhecimento de pessoa, a pessoa a ser reconhecida é colocada, se possível, {{negrito|ao lado de outras com quem tenha semelhança}}, para ser apontada. Sobre o reconhecimento de pessoas, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "No procedimento de reconhecimento de pessoa, a pessoa que tiver de fazer o reconhecimento deverá ser convidada a descrever a pessoa que deva ser reconhecida",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Se várias forem as pessoas chamadas a efetuar o reconhecimento de pessoa ou de objeto, cada uma fará a prova em conjunto, permitindo-se comunicação entre elas",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Do ato de reconhecimento de pessoa, deverá ser lavrado auto pormenorizado, subscrito pela autoridade, pela pessoa chamada para proceder ao reconhecimento e por duas testemunhas presenciais",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "No procedimento de reconhecimento de pessoa, a pessoa, cujo reconhecimento se pretender, será colocada, se possível, ao lado de outras que com ela tiverem qualquer semelhança, convidando-se quem tiver de fazer o reconhecimento a apontá-la",
                "correta": true,
                "glosa": "a pessoa é colocada ao lado de outras com semelhança, para ser apontada (art. 226, II)."
              },
              {
                "letra": "e",
                "texto": "No procedimento de reconhecimento de pessoa, se houver razão para recear que a pessoa chamada para o reconhecimento, por efeito de intimidação ou outra influência, não diga a verdade em face da pessoa que deve ser reconhecida, a autoridade deverá providenciar para que esta não veja aquela",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando desta variante pede a regra de colocar a pessoa ao lado de outras com semelhança.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — quem vai reconhecer é convidado a descrever a pessoa a ser reconhecida (art. 226, I), mas não é a regra de colocar ao lado de semelhantes que o enredo pede.",
              "b": "Errada — se várias forem as pessoas chamadas a efetuar o reconhecimento, cada uma fará a prova em separado, sem comunicação entre elas (art. 228), não \"em conjunto, permitindo-se comunicação\".",
              "c": "Errada para este comando — do ato de reconhecimento lavra-se auto pormenorizado com duas testemunhas presenciais (art. 226, IV), mas não é a regra de colocar ao lado de semelhantes que o enredo pede.",
              "d": "Certa — a pessoa, cujo reconhecimento se pretender, será colocada, se possível, ao lado de outras que com ela tiverem qualquer semelhança, convidando-se quem tiver de fazer o reconhecimento a apontá-la (art. 226, II).",
              "e": "Errada para este comando — havendo receio de intimidação, a pessoa a ser reconhecida não vê quem reconhece (art. 226, III), mas não é a regra de colocar ao lado de semelhantes que o enredo pede."
            }
          }
        ]
      },
      {
        "id": "Q38",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q90 — Qconcursos Q1960240; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q38",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que diz respeito à busca e apreensão, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O mandado de busca deverá mencionar o motivo e os fins da diligência",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Em casa habitada, a busca será feita de modo que não moleste os moradores mais do que o indispensável para o êxito da diligência",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não será permitida a apreensão de documento em poder do defensor do acusado, salvo quando constituir elemento do corpo de delito",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Não sendo encontrada a pessoa ou coisa procurada, os motivos da diligência serão comunicados a quem tiver sofrido a busca, se o requerer",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "As buscas domiciliares serão executadas de dia ou de noite, independentemente do consentimento do morador, e, antes de penetrarem na casa, os executores deverão ler o mandado ao morador, intimando-o a abrir a porta",
                "correta": true,
                "glosa": "buscas domiciliares são executadas de dia, salvo se o morador consentir que se façam à noite (art. 245)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria o CPP.",
            "porquePorAlternativa": {
              "a": "Verdadeira — o mandado de busca deverá mencionar o motivo e os fins da diligência (art. 243, II).",
              "b": "Verdadeira — em casa habitada, a busca é feita de modo que não moleste os moradores mais do que o indispensável (art. 248).",
              "c": "Verdadeira — não se apreende documento em poder do defensor do acusado, salvo quando constituir elemento do corpo de delito (art. 243, §2º).",
              "d": "Verdadeira — não sendo encontrada a pessoa ou coisa procurada, os motivos da diligência serão comunicados a quem sofreu a busca, se o requerer (art. 247).",
              "e": "É a incorreta — as buscas domiciliares serão executadas {{negrito|de dia, salvo se o morador consentir}} que se realizem à noite (art. 245); a alternativa diz \"de dia ou de noite, independentemente do consentimento\" — o contrário da lei. O resto da alternativa (e) é verdadeiro: antes de entrar, os executores mostram e leem o mandado ao morador, intimando-o a abrir a porta (art. 245) — a pegadinha está só no \"independentemente do consentimento\"."
            }
          },
          {
            "id": "Q38-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "O mandado de busca deve mencionar o {{negrito|motivo e os fins da diligência}}. Sobre a busca e apreensão, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O mandado de busca deverá mencionar o motivo e os fins da diligência",
                "correta": true,
                "glosa": "o mandado menciona o motivo e os fins da diligência (art. 243, II)."
              },
              {
                "letra": "b",
                "texto": "Em casa habitada, a busca será feita de modo que não moleste os moradores mais do que o indispensável para o êxito da diligência",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Não será permitida a apreensão de documento em poder do defensor do acusado, salvo quando constituir elemento do corpo de delito",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Não sendo encontrada a pessoa ou coisa procurada, os motivos da diligência serão comunicados a quem tiver sofrido a busca, se o requerer",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "As buscas domiciliares serão executadas de dia ou de noite, independentemente do consentimento do morador, e, antes de penetrarem na casa, os executores deverão ler o mandado ao morador, intimando-o a abrir a porta",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a regra do conteúdo do mandado de busca.",
            "porquePorAlternativa": {
              "a": "Certa — o mandado de busca deverá mencionar o motivo e os fins da diligência (art. 243, II).",
              "b": "Errada para este comando — em casa habitada, a busca não molesta os moradores mais do que o indispensável (art. 248), mas não é a regra do mandado que o enredo pede.",
              "c": "Errada para este comando — documento em poder do defensor: apreensão vedada, salvo corpo de delito (art. 243, §2º), mas não é a regra do mandado que o enredo pede.",
              "d": "Errada para este comando — não achada a pessoa ou coisa, os motivos são comunicados a quem sofreu a busca, se requerer (art. 247), mas não é a regra do mandado que o enredo pede.",
              "e": "Errada — as buscas domiciliares são executadas de dia, salvo se o morador consentir que se façam à noite (art. 245), não \"de dia ou de noite, independentemente do consentimento\"."
            }
          },
          {
            "id": "Q38-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Em {{negrito|casa habitada}}, a busca é feita de modo que não moleste os moradores mais do que o indispensável. Sobre a busca e apreensão, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O mandado de busca deverá mencionar o motivo e os fins da diligência",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Em casa habitada, a busca será feita de modo que não moleste os moradores mais do que o indispensável para o êxito da diligência",
                "correta": true,
                "glosa": "em casa habitada, sem molestar os moradores mais do que o indispensável (art. 248)."
              },
              {
                "letra": "c",
                "texto": "Não será permitida a apreensão de documento em poder do defensor do acusado, salvo quando constituir elemento do corpo de delito",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Não sendo encontrada a pessoa ou coisa procurada, os motivos da diligência serão comunicados a quem tiver sofrido a busca, se o requerer",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "As buscas domiciliares serão executadas de dia ou de noite, independentemente do consentimento do morador, e, antes de penetrarem na casa, os executores deverão ler o mandado ao morador, intimando-o a abrir a porta",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a regra da busca em casa habitada.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — o mandado menciona o motivo e os fins da diligência (art. 243, II), mas não é a regra da casa habitada que o enredo pede.",
              "b": "Certa — em casa habitada, a busca será feita de modo que não moleste os moradores mais do que o indispensável para o êxito da diligência (art. 248).",
              "c": "Errada para este comando — documento em poder do defensor: apreensão vedada, salvo corpo de delito (art. 243, §2º), mas não é a regra da casa habitada que o enredo pede.",
              "d": "Errada para este comando — não achada a pessoa ou coisa, os motivos são comunicados a quem sofreu a busca, se requerer (art. 247), mas não é a regra da casa habitada que o enredo pede.",
              "e": "Errada — as buscas domiciliares são executadas de dia, salvo se o morador consentir que se façam à noite (art. 245), não \"de dia ou de noite, independentemente do consentimento\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 22,
    "titulo": "Documentos — CPP, arts. 231 a 237",
    "bloco": "Bloco 4",
    "materia": "Direito Processual Penal",
    "leitura": [
      {
        "lei": "CPP",
        "artigo": "art. 231",
        "titulo": "",
        "texto": "Art. 231. Salvo os casos expressos em lei, as partes poderão apresentar documentos em qualquer fase do processo.",
        "chaves": "apresentação em qualquer fase, salvo casos expressos."
      },
      {
        "lei": "CPP",
        "artigo": "art. 232",
        "titulo": "",
        "texto": "Art. 232. Consideram-se documentos quaisquer escritos, instrumentos ou papéis, públicos ou particulares.\nParágrafo único. À fotografia do documento, devidamente autenticada, se dará o mesmo valor do original.",
        "chaves": "documento é qualquer escrito, instrumento ou papel, público ou particular; fotografia autenticada tem o valor do original."
      },
      {
        "lei": "CPP",
        "artigo": "art. 233",
        "titulo": "",
        "texto": "Art. 233. As cartas particulares, interceptadas ou obtidas por meios criminosos, não serão admitidas em juízo.\nParágrafo único. As cartas poderão ser exibidas em juízo pelo respectivo destinatário, para a defesa de seu direito, ainda que não haja consentimento do signatário.",
        "chaves": "cartas particulares interceptadas ou obtidas por meios criminosos não serão admitidas em juízo; o destinatário pode exibir a carta em juízo para defesa de seu direito, ainda que não haja consentimento do signatário."
      },
      {
        "lei": "CPP",
        "artigo": "art. 234",
        "titulo": "",
        "texto": "Art. 234. Se o juiz tiver notícia da existência de documento relativo a ponto relevante da acusação ou da defesa, providenciará, independentemente de requerimento de qualquer das partes, para sua juntada aos autos, se possível.",
        "chaves": "se o juiz tiver notícia de documento relevante, providenciará sua juntada independentemente de requerimento."
      },
      {
        "lei": "CPP",
        "artigo": "art. 235",
        "titulo": "",
        "texto": "Art. 235. A letra e firma dos documentos particulares serão submetidas a exame pericial, quando contestada a sua autenticidade.",
        "chaves": "letra e firma de documento particular, contestada a autenticidade, serão submetidas a exame pericial — não se presumem verdadeiras."
      },
      {
        "lei": "CPP",
        "artigo": "art. 236",
        "titulo": "",
        "texto": "Art. 236. Os documentos em língua estrangeira, sem prejuízo de sua juntada imediata, serão, se necessário, traduzidos por tradutor público, ou, na falta, por pessoa idônea nomeada pela autoridade.",
        "chaves": "documento em língua estrangeira — tradução por tradutor público ou pessoa idônea."
      },
      {
        "lei": "CPP",
        "artigo": "art. 237",
        "titulo": "",
        "texto": "Art. 237. As públicas-formas só terão valor quando conferidas com o original, em presença da autoridade.",
        "chaves": "públicas-formas só valem conferidas com o original, em presença da autoridade."
      },
      {
        "lei": "CPP",
        "artigo": "art. 238",
        "titulo": "",
        "texto": "Art. 238. Os documentos originais, juntos a processo findo, quando não exista motivo relevante que justifique a sua conservação nos autos, poderão, mediante requerimento, e ouvido o Ministério Público, ser entregues à parte que os produziu, ficando traslado nos autos.",
        "chaves": "documentos originais em processo findo podem ser devolvidos à parte que os produziu, ouvido o MP, ficando traslado nos autos."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O destinatário exibe a carta mesmo sem consentimento do signatário; letra e firma contestadas vão a exame pericial."
      }
    ],
    "insight": "Se cobrou cartas e fotografia → a incorreta é '{{negrito|a carta só pode ser exibida com consentimento do signatário}}' — o destinatário pode exibi-la {{negrito|ainda que sem consentimento}} (Q36, A). Se cobrou públicas-formas e letra → a incorreta é '{{negrito|letra e firma presumem-se verdadeiras}}' — vão a {{negrito|exame pericial}} (Q37, C). Como descobrir: carta = {{negrito|destinatário pode, mesmo sem consentimento}}; documento particular contestado = {{negrito|perícia, não presunção}}.",
    "questoes": [
      {
        "id": "Q36",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q88 — Qconcursos Q1960238; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q36",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Relativamente aos documentos, em sua qualidade de prova no processo penal, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "As cartas poderão ser exibidas em juízo pelo respectivo destinatário, para a defesa de seu direito, desde que se tenha o consentimento do signatário",
                "correta": true,
                "glosa": "o destinatário pode exibir a carta em juízo para defesa de seu direito, ainda que não haja consentimento do signatário (art. 233, parágrafo único)."
              },
              {
                "letra": "b",
                "texto": "À fotografia do documento, devidamente autenticada, se dará o mesmo valor do original",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Consideram-se documentos quaisquer escritos, instrumentos ou papéis, públicos ou particulares",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Salvo os casos expressos em lei, as partes poderão apresentar documentos em qualquer fase do processo",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "As cartas particulares, interceptadas ou obtidas por meios criminosos, não devem ser admitidas em juízo",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria o CPP.",
            "porquePorAlternativa": {
              "a": "É a incorreta — as cartas poderão ser exibidas em juízo pelo respectivo destinatário, para a defesa de seu direito, {{negrito|ainda que não haja consentimento do signatário}} (art. 233, parágrafo único); a alternativa exige o consentimento — o contrário da lei.",
              "b": "Verdadeira — à fotografia do documento, devidamente autenticada, se dará o mesmo valor do original (art. 232, parágrafo único).",
              "c": "Verdadeira — consideram-se documentos quaisquer escritos, instrumentos ou papéis, públicos ou particulares (art. 232).",
              "d": "Verdadeira — salvo os casos expressos em lei, as partes poderão apresentar documentos em qualquer fase do processo (art. 231).",
              "e": "Verdadeira — as cartas particulares, interceptadas ou obtidas por meios criminosos, não serão admitidas em juízo (art. 233)."
            }
          },
          {
            "id": "Q36-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "À {{negrito|fotografia do documento, devidamente autenticada}}, se dá o mesmo valor do original. Sobre os documentos como prova no processo penal, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "As cartas poderão ser exibidas em juízo pelo respectivo destinatário, para a defesa de seu direito, desde que se tenha o consentimento do signatário",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "À fotografia do documento, devidamente autenticada, se dará o mesmo valor do original",
                "correta": true,
                "glosa": "fotografia autenticada do documento tem o valor do original (art. 232, parágrafo único)."
              },
              {
                "letra": "c",
                "texto": "Consideram-se documentos quaisquer escritos, instrumentos ou papéis, públicos ou particulares",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Salvo os casos expressos em lei, as partes poderão apresentar documentos em qualquer fase do processo",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "As cartas particulares, interceptadas ou obtidas por meios criminosos, não devem ser admitidas em juízo",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a regra da fotografia do documento.",
            "porquePorAlternativa": {
              "a": "Errada — o destinatário pode exibir a carta em juízo para defesa de seu direito ainda que não haja consentimento do signatário (art. 233, parágrafo único); exigir o consentimento é o contrário da lei.",
              "b": "Certa — à fotografia do documento, devidamente autenticada, se dará o mesmo valor do original (art. 232, parágrafo único).",
              "c": "Errada para este comando — documento é qualquer escrito, instrumento ou papel, público ou particular (art. 232), mas não é a regra da fotografia que o enredo pede.",
              "d": "Errada para este comando — os documentos podem ser apresentados em qualquer fase, salvo casos expressos (art. 231), mas não é a regra da fotografia que o enredo pede.",
              "e": "Errada para este comando — cartas interceptadas ou obtidas por meios criminosos não são admitidas em juízo (art. 233), mas não é a regra da fotografia que o enredo pede."
            }
          },
          {
            "id": "Q36-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "As {{negrito|cartas particulares, interceptadas ou obtidas por meios criminosos}}, não são admitidas em juízo. Sobre os documentos como prova no processo penal, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "As cartas poderão ser exibidas em juízo pelo respectivo destinatário, para a defesa de seu direito, desde que se tenha o consentimento do signatário",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "À fotografia do documento, devidamente autenticada, se dará o mesmo valor do original",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Consideram-se documentos quaisquer escritos, instrumentos ou papéis, públicos ou particulares",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Salvo os casos expressos em lei, as partes poderão apresentar documentos em qualquer fase do processo",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "As cartas particulares, interceptadas ou obtidas por meios criminosos, não devem ser admitidas em juízo",
                "correta": true,
                "glosa": "cartas interceptadas ou obtidas por meios criminosos não são admitidas em juízo (art. 233)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando desta variante pede a regra das cartas particulares interceptadas ou obtidas por meios criminosos.",
            "porquePorAlternativa": {
              "a": "Errada — o destinatário pode exibir a carta em juízo para defesa de seu direito ainda que não haja consentimento do signatário (art. 233, parágrafo único); exigir o consentimento é o contrário da lei.",
              "b": "Errada para este comando — à fotografia autenticada do documento se dá o mesmo valor do original (art. 232, parágrafo único), mas não é a regra das cartas que o enredo pede.",
              "c": "Errada para este comando — documento é qualquer escrito, instrumento ou papel, público ou particular (art. 232), mas não é a regra das cartas que o enredo pede.",
              "d": "Errada para este comando — os documentos podem ser apresentados em qualquer fase, salvo casos expressos (art. 231), mas não é a regra das cartas que o enredo pede.",
              "e": "Certa — as cartas particulares, interceptadas ou obtidas por meios criminosos, não serão admitidas em juízo (art. 233)."
            }
          }
        ]
      },
      {
        "id": "Q37",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q89 — Qconcursos Q1960239; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q37",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Ainda com relação aos documentos, em sua qualidade de prova no processo penal, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "As públicas-formas só terão valor quando conferidas com o original, em presença da autoridade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Os documentos originais, juntos a processo findo, quando não exista motivo relevante que justifique a sua conservação nos autos, poderão, mediante requerimento, e ouvido o Ministério Público, ser entregues à parte que os produziu, ficando traslado nos autos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A letra e firma dos documentos particulares devem ser presumidos verdadeiros, quando contestada a sua autenticidade",
                "correta": true,
                "glosa": "letra e firma de documento particular, contestada a autenticidade, vão a exame pericial; não se presumem verdadeiras (art. 235)."
              },
              {
                "letra": "d",
                "texto": "Os documentos em língua estrangeira, sem prejuízo de sua juntada imediata, deverão ser, se necessário, traduzidos por tradutor público, ou, na falta, por pessoa idônea nomeada pela autoridade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Se o juiz tiver notícia da existência de documento relativo a ponto relevante da acusação ou da defesa, deverá providenciar, independentemente de requerimento de qualquer das partes, para sua juntada aos autos, se possível",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} — a que contraria o CPP.",
            "porquePorAlternativa": {
              "a": "Verdadeira — as públicas-formas só terão valor quando conferidas com o original, em presença da autoridade (art. 237).",
              "b": "Verdadeira — os documentos originais, juntos a processo findo, podem ser entregues à parte que os produziu, mediante requerimento e ouvido o MP, ficando traslado nos autos (art. 238).",
              "c": "É a incorreta — a letra e firma dos documentos particulares serão submetidas a {{negrito|exame pericial}}, quando contestada a sua autenticidade (art. 235); não há presunção de veracidade — a alternativa diz o contrário.",
              "d": "Verdadeira — os documentos em língua estrangeira serão, se necessário, traduzidos por tradutor público ou, na falta, por pessoa idônea nomeada pela autoridade (art. 236).",
              "e": "Verdadeira — se o juiz tiver notícia de documento relativo a ponto relevante da acusação ou da defesa, providenciará sua juntada aos autos, independentemente de requerimento, se possível (art. 234)."
            }
          },
          {
            "id": "Q37-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "As {{negrito|públicas-formas}} só têm valor quando conferidas com o original, em presença da autoridade. Sobre os documentos como prova no processo penal, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "As públicas-formas só terão valor quando conferidas com o original, em presença da autoridade",
                "correta": true,
                "glosa": "públicas-formas só valem conferidas com o original, em presença da autoridade (art. 237)."
              },
              {
                "letra": "b",
                "texto": "Os documentos originais, juntos a processo findo, quando não exista motivo relevante que justifique a sua conservação nos autos, poderão, mediante requerimento, e ouvido o Ministério Público, ser entregues à parte que os produziu, ficando traslado nos autos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A letra e firma dos documentos particulares devem ser presumidos verdadeiros, quando contestada a sua autenticidade",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os documentos em língua estrangeira, sem prejuízo de sua juntada imediata, deverão ser, se necessário, traduzidos por tradutor público, ou, na falta, por pessoa idônea nomeada pela autoridade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Se o juiz tiver notícia da existência de documento relativo a ponto relevante da acusação ou da defesa, deverá providenciar, independentemente de requerimento de qualquer das partes, para sua juntada aos autos, se possível",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a regra das públicas-formas.",
            "porquePorAlternativa": {
              "a": "Certa — as públicas-formas só terão valor quando conferidas com o original, em presença da autoridade (art. 237).",
              "b": "Errada para este comando — os documentos originais em processo findo podem ser devolvidos à parte que os produziu, ouvido o MP, ficando traslado (art. 238), mas não é a regra das públicas-formas que o enredo pede.",
              "c": "Errada — a letra e firma dos documentos particulares, contestada a autenticidade, vão a exame pericial (art. 235); não se presumem verdadeiras.",
              "d": "Errada para este comando — documento em língua estrangeira: tradução por tradutor público ou pessoa idônea (art. 236), mas não é a regra das públicas-formas que o enredo pede.",
              "e": "Errada para este comando — o juiz com notícia de documento relevante providencia a juntada, sem precisar de requerimento (art. 234), mas não é a regra das públicas-formas que o enredo pede."
            }
          },
          {
            "id": "Q37-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Os {{negrito|documentos originais, juntos a processo findo}}, podem ser entregues à parte que os produziu, ouvido o MP, ficando traslado nos autos. Sobre os documentos como prova no processo penal, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "As públicas-formas só terão valor quando conferidas com o original, em presença da autoridade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Os documentos originais, juntos a processo findo, quando não exista motivo relevante que justifique a sua conservação nos autos, poderão, mediante requerimento, e ouvido o Ministério Público, ser entregues à parte que os produziu, ficando traslado nos autos",
                "correta": true,
                "glosa": "documentos originais em processo findo: devolvidos à parte que os produziu, ouvido o MP, ficando traslado (art. 238)."
              },
              {
                "letra": "c",
                "texto": "A letra e firma dos documentos particulares devem ser presumidos verdadeiros, quando contestada a sua autenticidade",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Os documentos em língua estrangeira, sem prejuízo de sua juntada imediata, deverão ser, se necessário, traduzidos por tradutor público, ou, na falta, por pessoa idônea nomeada pela autoridade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Se o juiz tiver notícia da existência de documento relativo a ponto relevante da acusação ou da defesa, deverá providenciar, independentemente de requerimento de qualquer das partes, para sua juntada aos autos, se possível",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a regra dos documentos originais em processo findo.",
            "porquePorAlternativa": {
              "a": "Errada para este comando — as públicas-formas só valem conferidas com o original, em presença da autoridade (art. 237), mas não é a regra dos documentos originais em processo findo que o enredo pede.",
              "b": "Certa — os documentos originais, juntos a processo findo, quando não exista motivo relevante que justifique a sua conservação nos autos, poderão, mediante requerimento, e ouvido o Ministério Público, ser entregues à parte que os produziu, ficando traslado nos autos (art. 238).",
              "c": "Errada — a letra e firma dos documentos particulares, contestada a autenticidade, vão a exame pericial (art. 235); não se presumem verdadeiras.",
              "d": "Errada para este comando — documento em língua estrangeira: tradução por tradutor público ou pessoa idônea (art. 236), mas não é a regra dos documentos originais em processo findo que o enredo pede.",
              "e": "Errada para este comando — o juiz com notícia de documento relevante providencia a juntada, sem precisar de requerimento (art. 234), mas não é a regra dos documentos originais em processo findo que o enredo pede."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 23,
    "titulo": "Lei 11.370/2009 — Estrutura e Delegado-Geral",
    "bloco": "Bloco 5",
    "materia": "Legislação Estadual",
    "leitura": [
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 8º",
        "titulo": "Estrutura organizacional",
        "texto": "Art. 8º - A Polícia Civil do Estado da Bahia terá a seguinte estrutura organizacional:\nI - Órgãos de Direção Superior;\nII - Órgãos de Gestão Estratégica;\nIII - Órgãos de Gestão Tática;\nIV - Órgãos de Suporte Operacional;\nV - Unidades Operativas.",
        "chaves": "a estrutura tem 4 órgãos — Direção Superior, Gestão Estratégica, Gestão Tática e Suporte Operacional — e as Unidades Operativas. Não existe \"Órgãos de Gestão de Policiais Infiltrados\" na estrutura."
      },
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 17",
        "titulo": "Delegado-Geral (nomeação)",
        "texto": "Art. 17 - A Polícia Civil do Estado da Bahia será dirigida pelo Delegado-Geral da Polícia Civil, nomeado pelo Governador do Estado, dentre os Delegados de Polícia Civil, classe Especial, da ativa.",
        "chaves": "nomeado pelo Governador do Estado, dentre os Delegados de Polícia Civil, classe Especial, da ativa."
      },
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 18",
        "titulo": "Delegado-Geral (substituição)",
        "texto": "Art. 18 - O Delegado-Geral da Polícia Civil, em suas faltas, férias e impedimentos, será substituído pelo Delegado-Geral Adjunto da Polícia Civil.",
        "chaves": "nas faltas, férias e impedimentos, substituído pelo Delegado-Geral Adjunto."
      },
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 19, V",
        "titulo": "Delegado-Geral (decisão em último grau)",
        "texto": "Art. 19 - Ao Delegado-Geral da Polícia Civil, compete:\nV - decidir, em último grau de recurso, sobre a instauração de inquérito policial e de outros procedimentos formais;",
        "chaves": "decide, em último grau de recurso, sobre a instauração de inquérito policial e de outros procedimentos formais."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Órgãos de Gestão de Policiais Infiltrados não existe na estrutura; o Governador nomeia o Delegado-Geral entre os delegados da classe Especial, o Adjunto o substitui nas faltas, férias e impedimentos, e ele decide em último grau sobre a instauração do inquérito."
      }
    ],
    "insight": "Se cobrou o órgão que {{negrito|NÃO}} integra a estrutura → '{{negrito|Órgãos de Gestão de Policiais Infiltrados}}' (Q39, A). Se cobrou o Delegado-Geral → tudo V: nomeado pelo {{negrito|Governador}} dentre Delegados {{negrito|classe Especial}}, substituído pelo {{negrito|Adjunto}}, decide em {{negrito|último grau}} (Q40, D). Como descobrir: estrutura = 4 órgãos (Direção Superior, Gestão Estratégica, Gestão Tática, Suporte Operacional); Delegado-Geral = {{negrito|Governador}} + {{negrito|classe Especial}}.",
    "questoes": [
      {
        "id": "Q39",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q33 — Qconcursos Q1960183; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q39",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A Lei Estadual nº 11.370/2009 trata da Lei Orgânica da Polícia Civil do Estado da Bahia e dispõe sobre a sua estrutura organizacional. Acerca do assunto, assinale a alternativa que apresenta um órgão que não integra a estrutura organizacional da Polícia Civil do Estado da Bahia.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Órgãos de Gestão de Policiais Infiltrados",
                "correta": true,
                "glosa": "não existe na estrutura: os 4 órgãos são Direção Superior, Gestão Estratégica, Gestão Tática e Suporte Operacional (art. 8º)."
              },
              {
                "letra": "b",
                "texto": "Órgãos de Gestão Estratégica",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Órgãos de Gestão Tática",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Órgãos de Suporte Operacional",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Órgãos de Direção Superior",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o órgão que {{negrito|NÃO}} integra a estrutura — a resposta tem de ser um órgão que não está no art. 8º.",
            "porquePorAlternativa": {
              "a": "Certa — \"Órgãos de Gestão de Policiais Infiltrados\" não existe na estrutura organizacional (art. 8º: os 4 órgãos são Direção Superior, Gestão Estratégica, Gestão Tática e Suporte Operacional, mais as Unidades Operativas)",
              "b": "Errada — os Órgãos de Gestão Estratégica integram a estrutura (art. 8º, II), por isso não são o órgão que falta",
              "c": "Errada — os Órgãos de Gestão Tática integram a estrutura (art. 8º, III)",
              "d": "Errada — os Órgãos de Suporte Operacional integram a estrutura (art. 8º, IV)",
              "e": "Errada — os Órgãos de Direção Superior integram a estrutura (art. 8º, I)."
            }
          },
          {
            "id": "Q39-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A Lei 11.370/2009, art. 8º, II, prevê na estrutura organizacional da Polícia Civil do Estado da Bahia os {{negrito|Órgãos de Gestão Estratégica}}. Acerca do assunto, assinale a alternativa que apresenta esse órgão.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Órgãos de Gestão de Policiais Infiltrados",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Órgãos de Gestão Estratégica",
                "correta": true,
                "glosa": "integra a estrutura organizacional da Polícia Civil (art. 8º, II)."
              },
              {
                "letra": "c",
                "texto": "Órgãos de Gestão Tática",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Órgãos de Suporte Operacional",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Órgãos de Direção Superior",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede o órgão previsto no art. 8º, II — a resposta tem de ser um órgão que integra a estrutura.",
            "porquePorAlternativa": {
              "a": "Errada — \"Órgãos de Gestão de Policiais Infiltrados\" não existe na estrutura (art. 8º)",
              "b": "Certa — os Órgãos de Gestão Estratégica integram a estrutura (art. 8º, II)",
              "c": "Errada — os Órgãos de Gestão Tática integram a estrutura (art. 8º, III), mas não são o órgão do inciso II",
              "d": "Errada — os Órgãos de Suporte Operacional integram a estrutura (art. 8º, IV), mas não são o órgão do inciso II",
              "e": "Errada — os Órgãos de Direção Superior integram a estrutura (art. 8º, I), mas não são o órgão do inciso II."
            }
          },
          {
            "id": "Q39-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A Lei 11.370/2009, art. 8º, III, prevê na estrutura organizacional da Polícia Civil do Estado da Bahia os {{negrito|Órgãos de Gestão Tática}}. Acerca do assunto, assinale a alternativa que apresenta esse órgão.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Órgãos de Gestão de Policiais Infiltrados",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Órgãos de Gestão Estratégica",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Órgãos de Gestão Tática",
                "correta": true,
                "glosa": "integra a estrutura organizacional da Polícia Civil (art. 8º, III)."
              },
              {
                "letra": "d",
                "texto": "Órgãos de Suporte Operacional",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Órgãos de Direção Superior",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede o órgão previsto no art. 8º, III — a resposta tem de ser um órgão que integra a estrutura.",
            "porquePorAlternativa": {
              "a": "Errada — \"Órgãos de Gestão de Policiais Infiltrados\" não existe na estrutura (art. 8º)",
              "b": "Errada — os Órgãos de Gestão Estratégica integram a estrutura (art. 8º, II), mas não são o órgão do inciso III",
              "c": "Certa — os Órgãos de Gestão Tática integram a estrutura (art. 8º, III)",
              "d": "Errada — os Órgãos de Suporte Operacional integram a estrutura (art. 8º, IV), mas não são o órgão do inciso III",
              "e": "Errada — os Órgãos de Direção Superior integram a estrutura (art. 8º, I), mas não são o órgão do inciso III."
            }
          }
        ]
      },
      {
        "id": "Q40",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q34 — Qconcursos Q1960184; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q40",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que se refere às disposições da Lei Orgânica da Polícia Civil do Estado da Bahia sobre o Delegado-Geral da Polícia Civil, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) A Polícia Civil do Estado da Bahia será dirigida pelo Delegado-Geral da Polícia Civil, nomeado pelo Governador do Estado, dentre os Delegados de Polícia Civil, classe Especial, da ativa.}}\n{{negrito|(V) O Delegado-Geral da Polícia Civil, em suas faltas, férias e impedimentos, será substituído pelo Delegado-Geral Adjunto da Polícia Civil.}}\n{{negrito|(V) Dentre outras competências, compete ao Delegado-Geral da Polícia Civil decidir, em último grau de recurso, sobre a instauração de inquérito policial e de outros procedimentos formais.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - V",
                "correta": true,
                "glosa": "todas verdadeiras (arts. 17, 18 e 19, V)."
              },
              {
                "letra": "e",
                "texto": "V - V - F",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a sequência correta — a resposta tem de reproduzir o valor de cada afirmativa na lei.",
            "porquePorAlternativa": {
              "a": "Errada — a 1ª afirmativa é verdadeira (nomeado pelo Governador, dentre Delegados classe Especial, da ativa — art. 17) e a 3ª é verdadeira (decide em último grau — art. 19, V)",
              "b": "Errada — a 2ª afirmativa é verdadeira (substituído pelo Adjunto nas faltas, férias e impedimentos — art. 18)",
              "c": "Errada — a 1ª e a 2ª afirmativas são verdadeiras (arts. 17 e 18)",
              "d": "Certa — as três afirmativas reproduzem a lei (arts. 17, 18 e 19, V)",
              "e": "Errada — a 3ª afirmativa é verdadeira (decide em último grau de recurso — art. 19, V)."
            }
          },
          {
            "id": "Q40-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "No que se refere às disposições da Lei Orgânica da Polícia Civil do Estado da Bahia sobre o Delegado-Geral da Polícia Civil, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n(F) A Polícia Civil do Estado da Bahia será dirigida pelo Delegado-Geral da Polícia Civil, nomeado pelo Governador do Estado, dentre os Delegados de Polícia Civil, {{negrito|classe Inicial}}, da ativa.\n{{negrito|(V) O Delegado-Geral da Polícia Civil, em suas faltas, férias e impedimentos, será substituído pelo Delegado-Geral Adjunto da Polícia Civil.}}\n(F) Dentre outras competências, compete ao Delegado-Geral da Polícia Civil decidir, em {{negrito|primeiro grau}} de recurso, sobre a instauração de inquérito policial e de outros procedimentos formais.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": true,
                "glosa": "a 1ª é falsa (o Delegado-Geral é nomeado dentre Delegados {{negrito|classe Especial}}, não Inicial — art. 17) e a 3ª é falsa (decide em {{negrito|último grau}}, não em primeiro grau — art. 19, V)."
              },
              {
                "letra": "b",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - V - F",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a sequência correta — a resposta tem de reproduzir o valor de cada afirmativa na lei.",
            "porquePorAlternativa": {
              "a": "Certa — a 1ª é falsa (classe {{negrito|Especial}}, não Inicial — art. 17), a 2ª é verdadeira (substituído pelo Adjunto nas faltas, férias e impedimentos — art. 18) e a 3ª é falsa ({{negrito|último grau}}, não primeiro grau — art. 19, V)",
              "b": "Errada — a 2ª afirmativa é verdadeira (art. 18) e a 1ª é falsa (classe Especial — art. 17)",
              "c": "Errada — a 2ª afirmativa é verdadeira (art. 18)",
              "d": "Errada — a 1ª e a 3ª afirmativas são falsas (arts. 17 e 19, V)",
              "e": "Errada — a 1ª afirmativa é falsa (classe Especial — art. 17)."
            }
          },
          {
            "id": "Q40-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "No que se refere às disposições da Lei Orgânica da Polícia Civil do Estado da Bahia sobre o Delegado-Geral da Polícia Civil, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) A Polícia Civil do Estado da Bahia será dirigida pelo Delegado-Geral da Polícia Civil, nomeado pelo Governador do Estado, dentre os Delegados de Polícia Civil, classe Especial, da ativa.}}\n(F) O Delegado-Geral da Polícia Civil será substituído pelo Delegado-Geral Adjunto da Polícia Civil {{negrito|somente em suas férias}}.\n{{negrito|(V) Dentre outras competências, compete ao Delegado-Geral da Polícia Civil decidir, em último grau de recurso, sobre a instauração de inquérito policial e de outros procedimentos formais.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "F - V - F",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - F - V",
                "correta": true,
                "glosa": "a 2ª é falsa: a substituição é nas {{negrito|faltas, férias e impedimentos}}, não somente nas férias (art. 18)."
              },
              {
                "letra": "c",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "V - V - F",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência correta — a resposta tem de reproduzir o valor de cada afirmativa na lei.",
            "porquePorAlternativa": {
              "a": "Errada — a 1ª afirmativa é verdadeira (classe Especial — art. 17) e a 3ª é verdadeira (último grau — art. 19, V)",
              "b": "Certa — a 1ª é verdadeira (art. 17), a 2ª é falsa (a substituição é nas {{negrito|faltas, férias e impedimentos}}, não somente nas férias — art. 18) e a 3ª é verdadeira (art. 19, V)",
              "c": "Errada — a 1ª afirmativa é verdadeira (art. 17)",
              "d": "Errada — a 2ª afirmativa é falsa (art. 18)",
              "e": "Errada — a 2ª afirmativa é falsa (art. 18) e a 3ª é verdadeira (art. 19, V)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 24,
    "titulo": "Lei 11.370/2009 — Penalidades e faltas disciplinares",
    "bloco": "Bloco 5",
    "materia": "Legislação Estadual",
    "leitura": [
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 90",
        "titulo": "Faltas disciplinares",
        "texto": "Art. 90 - Constituem-se faltas disciplinares:\nI - ausentar-se:\na) do serviço durante o expediente, sem prévia autorização do chefe imediato;\nb) do País, no interesse do serviço, sem prévia autorização do Governador do Estado.\nII - simular doença para esquivar-se do cumprimento de suas atribuições;\nIII - indicar ou insinuar advogado para patrocínio de inquérito policial, processo ou atividade objeto de ação policial;\nIV - usurpar, para si ou para outrem, função pública;\nV - concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial;\nVI - deixar de cumprir prazos legais em inquéritos policiais, sindicâncias ou qualquer procedimento administrativo, sem justa causa;\nVII - influir, tentar influir, intermediar ou, de qualquer forma, participar de ações externas visando à promoção, designação, remoção, nomeação ou qualquer vantagem pessoal de servidor;\nVIII - deixar, habitualmente, de saldar dívidas legítimas;\nIX - associar-se, freqüentar ou exibir-se em público, de forma habitual, com pessoas de notórios e desabonadores antecedentes criminais, exceto em razão de serviço policial;\nX - atribuir-se qualidade ou posição na hierarquia funcional diversa daquela que exerce;\nXI - portar-se de modo inconveniente em lugar público ou acessível ao público;\nXII - dificultar, retardar ou frustrar o cumprimento de ordem legal ou deixar de levar ao conhecimento do superior imediato: representação, petição, recurso ou documento que houver recebido desde que não tenha competência para decidí-lo;\nXIII - deixar de adotar providências disciplinares, quando for de sua competência ou, não o sendo, deixar de comunicar, a quem de direito, ilícitos penais ou administrativos de que tenha conhecimento;\nXIV - freqüentar, sem razão de serviço, lugares incompatíveis com o decoro da função policial;\nXV - revelar o que tenha conhecimento em razão do cargo ou função, de natureza sigilosa, salvo depoimento em inquérito policial, processo judicial ou administrativo;\nXVI - publicar, sem ordem expressa da autoridade competente, documentos oficiais reservados ou ensejar, no todo ou em parte, a divulgação do seu conteúdo;\nXVII - opor resistência injustificada:\na) ao cumprimento de ordem legítima, ao andamento de documento ou procedimento ou à execução de serviço;\nb) à realização de inspeção médica a que deva submeter-se por determinação de autoridade competente.\nXVIII - apresentar-se como representante ou servidor lotado no órgão ou unidade de trabalho a que não pertencer, sem estar expressamente autorizado;\nXIX - praticar usura sob qualquer de suas formas;\nXX - praticar ato ou conduzir-se de modo que se afigure assédio moral ou sexual;\nXXI - valer-se do cargo com o fim ostensivo ou velado de obter proveito de natureza político-partidária para si ou para outrem;\nXXII - patrocinar acordos pecuniários entre partes interessadas;\nXXIII - ingerir bebida alcoólica ou apresentar-se alcoolizado no local de serviço;\nXXIV - consumir ou fazer uso de substância entorpecente ou que cause dependência química, em serviço ou fora dele, ou nele apresentar-se em estado decorrente do seu consumo ou uso;\nXXV - dirigir-se ou referir-se ao superior hierárquico e autoridades públicas sem a deferência e urbanidade devidas;\nXXVI - insubordinar-se ou desrespeitar superior hierárquico;\nXXVII - abandonar o serviço para o qual tenha sido designado;\nXXVIII - prevalecer-se, abusivamente, do cargo ou da função que ocupa;\nXXIX - desatender à matrícula ou convocação compulsória para realizar curso de interesse da administração ou do serviço policial;\nXXX - transmitir, de qualquer forma, comunicação de pessoa sob sua guarda - ou a pedido desta, sem autorização da autoridade competente;\nXXXI - deixar de comunicar ao juiz competente, no prazo legal, a prisão em flagrante de qualquer pessoa;\nXXXII - levar à prisão ou nela conservar quem quer que se proponha a prestar fiança, nos casos permitidos em Lei;\nXXXIII - apresentar requerimento, comunicação ou representação contra servidores policiais civis, subordinados ou superiores hierárquicos, sabendo-as infundadas;\nXXXIV - esquivar-se, na ausência da autoridade competente, de atender a ocorrências de intervenção policial que presencie ou de que tenha conhecimento imediato;\nXXXV - desrespeitar ou procrastinar o cumprimento de ordem do dirigente imediato ou de decisão judicial;\nXXXVI - ausentar-se do serviço, sem justa causa, por 30 (trinta) dias consecutivos;\nXXXVII - ausentar-se do serviço, sem causa justificável, por 60 (sessenta) dias interpoladamente, no curso de 12 (doze) meses;\nXXXVIII - submeter pessoa, sob sua guarda, a tortura, vexame ou constrangimento;\nXXXIX - atentar, com abuso de autoridade ou prevalecendo-se dela, contra a inviolabilidade de domicílio;\nXL - utilizar, ceder ou permitir que outrem use bens moveis, imóveis e semoventes sob sua guarda, salvo as exceções previstas em lei;\nXLI - omitir ou deixar de comunicar às autoridades competentes qualquer fato que atente ou coloque em risco o Estado Democrático de Direito;\nXLII - permitir que pessoas sob sua guarda tenham em seu poder instrumentos que possam causar danos a si ou a terceiros, nas dependências em que estejam recolhidos;\nXLIII - praticar ato lesivo à honra ou ao patrimônio da pessoa, natural ou jurídica, abuso ou desvio de poder;\nXLIV - extraviar ou facilitar, por negligência, armas, algemas e outros bens do patrimônio público que estejam sob a sua guarda ou responsabilidade;\nXLV - fazer uso indevido de arma ou equipamento que lhe tenha sido confiado para o serviço;\nXLVI - retirar da repartição sem permissão da autoridade competente, qualquer documento ou objeto oficial;\nXLVII - ceder insígnia ou cédula de identidade funcional, armamento ou indumentária de identificação policial de uso pessoal;\nXLVIII - cometer a pessoa estranha à repartição, fora dos casos previstos em lei, o desempenho de atribuição de sua responsabilidade ou de subordinado;\nXLIX - valer-se do cargo para lograr proveito pessoal ou de outrem;\nL - cobrar despesa que não tenha fundamento legal;\nLI - lançar intencionalmente em livros e registros oficiais dados errôneos, incompletos ou que possam induzir em erro, bem como inserir neles anotações estranhas à sua finalidade;\nLII - utilizar pessoal ou recursos materiais da repartição em serviços ou atividades particulares, próprios ou de terceiro, ou autorizar outrem, subordinado ou não, a fazê-lo;\nLIII - praticar ato definido como infração penal que, por sua natureza e configuração, torne-o incompatível para o exercício da função policial;\nLIV - transacionar com o Estado, quando participar de gerência ou administração de empresa privada ou de sociedade civil;\nLV - atuar como procurador ou intermediário junto a repartições públicas, salvo quando se tratar de percepção de remuneração ou de benefícios previdenciários ou assistenciais de parentes até o 2º grau e de cônjuge ou companheiro;\nLVI - realizar perícia Médico e Odonto-Legais domiciliar no vivo, salvo por impossibilidade física do examinado de comparecer ao Instituto Médico Legal, devidamente comprovado por autoridade médica.",
        "chaves": "faltas cobradas — ausentar-se do serviço durante o expediente, {{negrito|sem prévia autorização}} do chefe imediato (I, a) — com autorização não é falta; deixar de cumprir prazos legais em inquéritos, sindicâncias ou qualquer procedimento administrativo, sem justa causa (VI); concorrer para a divulgação de fatos que provoquem escândalo ou desprestígio à organização policial (V); simular doença para esquivar-se do cumprimento de suas atribuições (II); usurpar, para si ou para outrem, função pública (IV)."
      },
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 91",
        "titulo": "Penalidades disciplinares",
        "texto": "Art. 91 - São penalidades disciplinares:\nI - advertência;\nII - suspensão;\nIII - demissão;\nIV - cassação de aposentadoria ou disponibilidade.",
        "chaves": "lista fechada, 4 itens — advertência, suspensão, demissão, cassação de aposentadoria ou disponibilidade. \"Proibição de contratar com o Poder Público\" NÃO é penalidade disciplinar — é distrator, não está no art. 91."
      },
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 92",
        "titulo": "Aplicação das penalidades",
        "texto": "Art. 92 - Na aplicação das penalidades serão consideradas a natureza e a gravidade da infração, os antecedentes funcionais, os danos que dela provierem para o serviço público e as circunstâncias agravantes ou atenuantes.",
        "chaves": "consideram-se natureza e gravidade da infração, antecedentes funcionais, danos para o serviço público e agravantes/atenuantes."
      },
      {
        "lei": "Lei 11.370/2009",
        "artigo": "art. 96",
        "titulo": "Ato de imposição da penalidade",
        "texto": "Art. 96 - O ato de imposição da penalidade mencionará sempre o fundamento legal e a causa da sanção disciplinar.\nParágrafo único - Na motivação da penalidade a autoridade deverá justificar a punição imposta relacionando-a com o ato irregular cometido pelo servidor e a repercussão danosa para o Poder Público, bem como apontar os dispositivos legais ou regulamentares violados e a cominação prevista.",
        "chaves": "o ato menciona sempre o fundamento legal e a causa da sanção; na motivação, a autoridade justifica a punição relacionando-a com o ato irregular e a repercussão danosa, apontando os dispositivos violados e a cominação prevista."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Advertência, suspensão, demissão e cassação de aposentadoria ou disponibilidade; ausenta, simula, indica, usurpa, escandaliza, atrasa, bebe, insubordina."
      }
    ],
    "insight": "Se cobrou penalidades → só II e III: '{{negrito|proibição de contratar com o Poder Público}}' não é penalidade disciplinar (Q41, A). Se cobrou falta disciplinar → a incorreta é '{{negrito|ausentar-se ainda que com prévia autorização}}' — a falta é {{negrito|SEM autorização}} (Q42, B). Como descobrir: penalidade = lista fechada, contratar não entra; falta = '{{negrito|sem prévia autorização}}' — o '{{negrito|ainda que com}}' inverte o tipo.",
    "questoes": [
      {
        "id": "Q41",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q35 — Qconcursos Q1960185; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q41",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Acerca das penalidades previstas na Lei Orgânica da Polícia Civil do Estado da Bahia, analise as afirmativas abaixo.\nI. São penalidades disciplinares a advertência, a suspensão, a demissão e a {{negrito|proibição de contratar com o Poder Público}}.\n{{negrito|II. Na aplicação das penalidades serão consideradas a natureza e a gravidade da infração, os antecedentes funcionais, os danos que dela provierem para o serviço público e as circunstâncias agravantes ou atenuantes.}}\n{{negrito|III. O ato de imposição da penalidade mencionará sempre o fundamento legal e a causa da sanção disciplinar.}}\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "II e III apenas",
                "correta": true,
                "glosa": "I é falsa: \"proibição de contratar com o Poder Público\" não é penalidade disciplinar (art. 91)."
              },
              {
                "letra": "b",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I e III apenas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I apenas",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede as afirmativas corretas — a resposta tem de reunir só as afirmativas verdadeiras.",
            "porquePorAlternativa": {
              "a": "Certa — a afirmativa I é falsa (\"proibição de contratar com o Poder Público\" não é penalidade disciplinar: o art. 91 traz só advertência, suspensão, demissão e cassação de aposentadoria ou disponibilidade), a II é verdadeira (art. 92) e a III é verdadeira (art. 96)",
              "b": "Errada — inclui a I, que é falsa (art. 91)",
              "c": "Errada — inclui a I, que é falsa (art. 91), e deixa fora a III, que é verdadeira (art. 96)",
              "d": "Errada — inclui a I, que é falsa (art. 91), e deixa fora a II, que é verdadeira (art. 92)",
              "e": "Errada — a I é falsa (art. 91) e a II e a III são verdadeiras (arts. 92 e 96)."
            }
          },
          {
            "id": "Q41-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Acerca das penalidades previstas na Lei Orgânica da Polícia Civil do Estado da Bahia, analise as afirmativas abaixo.\n{{negrito|I. São penalidades disciplinares a advertência, a suspensão, a demissão e a cassação de aposentadoria ou disponibilidade.}}\n{{negrito|II. Na aplicação das penalidades serão consideradas a natureza e a gravidade da infração, os antecedentes funcionais, os danos que dela provierem para o serviço público e as circunstâncias agravantes ou atenuantes.}}\n{{negrito|III. O ato de imposição da penalidade mencionará sempre o fundamento legal e a causa da sanção disciplinar.}}\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I, II e III",
                "correta": true,
                "glosa": "I é verdadeira: a {{negrito|cassação de aposentadoria ou disponibilidade}} é penalidade disciplinar (art. 91, IV)."
              },
              {
                "letra": "c",
                "texto": "I e II apenas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "I e III apenas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I apenas",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede as afirmativas corretas — a resposta tem de reunir só as afirmativas verdadeiras.",
            "porquePorAlternativa": {
              "a": "Errada — deixa fora a I, que é verdadeira (a cassação de aposentadoria ou disponibilidade é penalidade — art. 91, IV)",
              "b": "Certa — as três afirmativas são verdadeiras: I (art. 91, IV), II (art. 92) e III (art. 96)",
              "c": "Errada — deixa fora a III, que é verdadeira (art. 96)",
              "d": "Errada — deixa fora a II, que é verdadeira (art. 92)",
              "e": "Errada — a II e a III são verdadeiras (arts. 92 e 96)."
            }
          },
          {
            "id": "Q41-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Acerca das penalidades previstas na Lei Orgânica da Polícia Civil do Estado da Bahia, analise as afirmativas abaixo.\n{{negrito|I. São penalidades disciplinares a advertência, a suspensão, a demissão e a cassação de aposentadoria ou disponibilidade.}}\n{{negrito|II. Na aplicação das penalidades serão consideradas a natureza e a gravidade da infração, os antecedentes funcionais, os danos que dela provierem para o serviço público e as circunstâncias agravantes ou atenuantes.}}\nIII. O ato de imposição da penalidade {{negrito|não precisa mencionar}} o fundamento legal e a causa da sanção disciplinar.\nEstão corretas as afirmativas:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "II e III apenas",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "I, II e III",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "I e II apenas",
                "correta": true,
                "glosa": "III é falsa: o ato menciona {{negrito|sempre}} o fundamento legal e a causa da sanção (art. 96)."
              },
              {
                "letra": "d",
                "texto": "I e III apenas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "I apenas",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede as afirmativas corretas — a resposta tem de reunir só as afirmativas verdadeiras.",
            "porquePorAlternativa": {
              "a": "Errada — inclui a III, que é falsa (o ato menciona {{negrito|sempre}} o fundamento legal — art. 96), e deixa fora a I, que é verdadeira (art. 91, IV)",
              "b": "Errada — inclui a III, que é falsa (art. 96)",
              "c": "Certa — a I é verdadeira (art. 91, IV), a II é verdadeira (art. 92) e a III é falsa (art. 96)",
              "d": "Errada — inclui a III, que é falsa (art. 96), e deixa fora a II, que é verdadeira (art. 92)",
              "e": "Errada — a II é verdadeira (art. 92)."
            }
          }
        ]
      },
      {
        "id": "Q42",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q36 — Qconcursos Q1960186; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q42",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A Lei Estadual nº 11.370, de 04 de fevereiro de 2009 (Lei Orgânica da Polícia Civil do Estado da Bahia), trata das faltas disciplinares. Sobre o assunto, assinale a alternativa que apresente incorretamente uma falta disciplinar.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Deixar de cumprir prazos legais em inquéritos policiais, sindicâncias ou qualquer procedimento administrativo, sem justa causa",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Ausentar-se do serviço durante o expediente, ainda que com prévia autorização do chefe imediato",
                "correta": true,
                "glosa": "a falta é ausentar-se {{negrito|sem}} prévia autorização (art. 90, I, a): \"ainda que com\" inverte o tipo."
              },
              {
                "letra": "c",
                "texto": "Concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Simular doença para esquivar-se do cumprimento de suas atribuições",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Usurpar, para si ou para outrem, função pública",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa que apresenta {{negrito|incorretamente}} uma falta — a resposta tem de ser a falta descrita de forma errada; as demais são faltas descritas corretamente.",
            "porquePorAlternativa": {
              "a": "Errada — deixar de cumprir prazos legais sem justa causa é falta disciplinar descrita corretamente (art. 90, VI), por isso não é a incorreta",
              "b": "Certa — a falta é ausentar-se do serviço durante o expediente {{negrito|sem}} prévia autorização do chefe imediato (art. 90, I, a); o \"ainda que com prévia autorização\" inverte o tipo",
              "c": "Errada — concorrer para a divulgação de fatos que provoquem escândalo ou desprestígio é falta descrita corretamente (art. 90, V)",
              "d": "Errada — simular doença para esquivar-se das atribuições é falta descrita corretamente (art. 90, II)",
              "e": "Errada — usurpar, para si ou para outrem, função pública é falta descrita corretamente (art. 90, IV)."
            }
          },
          {
            "id": "Q42-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei 11.370/2009, art. 90, VI, prevê como falta disciplinar {{negrito|deixar de cumprir prazos legais em inquéritos policiais, sindicâncias ou qualquer procedimento administrativo, sem justa causa}}. Sobre o assunto, assinale a alternativa que apresenta essa falta disciplinar.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Deixar de cumprir prazos legais em inquéritos policiais, sindicâncias ou qualquer procedimento administrativo, sem justa causa",
                "correta": true,
                "glosa": "falta disciplinar: deixar de cumprir prazos legais sem justa causa (art. 90, VI)."
              },
              {
                "letra": "b",
                "texto": "Ausentar-se do serviço durante o expediente, ainda que com prévia autorização do chefe imediato",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Simular doença para esquivar-se do cumprimento de suas atribuições",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Usurpar, para si ou para outrem, função pública",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a falta do art. 90, VI — a resposta tem de ser essa falta, descrita como na lei.",
            "porquePorAlternativa": {
              "a": "Certa — deixar de cumprir prazos legais em inquéritos, sindicâncias ou qualquer procedimento administrativo, sem justa causa, é falta disciplinar (art. 90, VI)",
              "b": "Errada — ausentar-se {{negrito|ainda que com}} prévia autorização não é a falta do art. 90, I, a (a falta é ausentar-se {{negrito|sem}} prévia autorização)",
              "c": "Errada — concorrer para a divulgação de fatos é falta do art. 90, V, não a do inciso VI",
              "d": "Errada — simular doença é falta do art. 90, II, não a do inciso VI",
              "e": "Errada — usurpar função pública é falta do art. 90, IV, não a do inciso VI."
            }
          },
          {
            "id": "Q42-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A Lei 11.370/2009, art. 90, V, prevê como falta disciplinar {{negrito|concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial}}. Sobre o assunto, assinale a alternativa que apresenta essa falta disciplinar.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Deixar de cumprir prazos legais em inquéritos policiais, sindicâncias ou qualquer procedimento administrativo, sem justa causa",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Ausentar-se do serviço durante o expediente, ainda que com prévia autorização do chefe imediato",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial",
                "correta": true,
                "glosa": "falta disciplinar: concorrer para a divulgação de fatos que provoquem escândalo ou desprestígio (art. 90, V)."
              },
              {
                "letra": "d",
                "texto": "Simular doença para esquivar-se do cumprimento de suas atribuições",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Usurpar, para si ou para outrem, função pública",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando desta variante pede a falta do art. 90, V — a resposta tem de ser essa falta, descrita como na lei.",
            "porquePorAlternativa": {
              "a": "Errada — deixar de cumprir prazos legais é falta do art. 90, VI, não a do inciso V",
              "b": "Errada — ausentar-se {{negrito|ainda que com}} prévia autorização não é a falta do art. 90, I, a (a falta é ausentar-se {{negrito|sem}} prévia autorização)",
              "c": "Certa — concorrer para a divulgação de fatos que possam provocar escândalo ou desprestígio à organização policial é falta disciplinar (art. 90, V)",
              "d": "Errada — simular doença é falta do art. 90, II, não a do inciso V",
              "e": "Errada — usurpar função pública é falta do art. 90, IV, não a do inciso V."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 25,
    "titulo": "Desarmamento — Lei 10.826/2003",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 10.826/2003",
        "artigo": "Art. 1º",
        "titulo": "Sinarm",
        "texto": "Art. 1º O Sistema Nacional de Armas – Sinarm, instituído no Ministério da Justiça, no âmbito da Polícia Federal, tem circunscrição em todo o território nacional.",
        "chaves": "Sinarm = Ministério da Justiça, no âmbito da Polícia Federal; circunscrição em todo o território nacional."
      },
      {
        "lei": "Lei 10.826/2003",
        "artigo": "Art. 2º, VIII",
        "titulo": "Cadastro dos armeiros",
        "texto": "Art. 2º Ao Sinarm compete:\nVIII – cadastrar os armeiros em atividade no País, bem como conceder licença para exercer a atividade;",
        "chaves": "cadastrar os armeiros compete ao Sinarm, não ao Exército."
      },
      {
        "lei": "Lei 10.826/2003",
        "artigo": "Art. 3º",
        "titulo": "Registro de arma de fogo",
        "texto": "Art. 3º É obrigatório o registro de arma de fogo no órgão competente.\nParágrafo único. As armas de fogo de uso restrito serão registradas no Comando do Exército, na forma do regulamento desta Lei.",
        "chaves": "o registro de arma de fogo é obrigatório; as armas de uso restrito são registradas no Comando do Exército — não confundir com o cadastro dos armeiros, que é do Sinarm."
      },
      {
        "lei": "Lei 10.826/2003",
        "artigo": "Art. 4º, §1º e §2º",
        "titulo": "Autorização de compra e munição",
        "texto": "§ 1º O Sinarm expedirá autorização de compra de arma de fogo após atendidos os requisitos anteriormente estabelecidos, em nome do requerente e para a arma indicada, sendo intransferível esta autorização.\n§ 2º A aquisição de munição somente poderá ser feita no calibre correspondente à arma registrada e na quantidade estabelecida no regulamento desta Lei.\nCorreção da v3: estas disposições estão no art. 4º, §1º e §2º — a v2 citava art. 3º, §1º/§2º por engano; o art. 3º tem só caput e parágrafo único.",
        "chaves": "o Sinarm expede a autorização de compra (não a Polícia Militar); a munição só pode ser adquirida no calibre correspondente à arma registrada e na quantidade do regulamento."
      },
      {
        "lei": "Lei 10.826/2003",
        "artigo": "Art. 10",
        "titulo": "Porte de arma de fogo",
        "texto": "Art. 10. A autorização para o porte de arma de fogo de uso permitido, em todo o território nacional, é de competência da Polícia Federal e somente será concedida após autorização do Sinarm.\n§ 1º A autorização prevista neste artigo poderá ser concedida com eficácia temporária e territorial limitada, nos termos de atos regulamentares, e dependerá de o requerente:\nI – demonstrar a sua efetiva necessidade por exercício de atividade profissional de risco ou de ameaça à sua integridade física;\nII – atender às exigências previstas no art. 4º desta Lei;\nIII – apresentar documentação de propriedade de arma de fogo, bem como o seu devido registro no órgão competente.\n§ 2º A autorização de porte de arma de fogo, prevista neste artigo, perderá automaticamente sua eficácia caso o portador dela seja detido ou abordado em estado de embriaguez ou sob efeito de substâncias químicas ou alucinógenas.",
        "chaves": "o porte de arma de uso permitido é de competência da Polícia Federal, após autorização do Sinarm — não o contrário."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Sinarm é do Ministério da Justiça, na Polícia Federal; munição só no calibre da arma registrada."
      }
    ],
    "insight": "Se cobrou 'qual é a correta' sobre o Desarmamento → {{negrito|aquisição de munição só no calibre da arma registrada}} (Q43, C). Se cobrou 'qual é a INCORRETA' → {{negrito|'Sinarm instituído no Ministério da Defesa'}} (V-Q43, E). Como descobrir: Sinarm = {{negrito|Justiça}} + Polícia Federal; {{negrito|'Defesa'}} é a troca da banca — Exército e Polícia Militar também aparecem como trocas de órgão.",
    "questoes": [
      {
        "id": "Q43",
        "forma": "A",
        "treino": false,
        "fonte": "AOCP 2021, PC-PA, Investigador, Q55 — gabarito comentado extraoficial, Estratégia Concursos; gabarito: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q43",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Referente ao Estatuto do Desarmamento (Lei nº 10.826/2003), assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O Sistema Nacional de Armas (Sinarm). Instituído no Ministério da Defesa, no âmbito da Polícia Federal, tem circunscrição em todo o território nacional.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A Polícia Militar expedirá autorização de compra de arma de fogo, após atendidos os requisitos estabelecidos, em nome do requerente e para a arma indicada, sendo essa autorização intransferível.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A aquisição de munição somente poderá ser feita no calibre correspondente à arma registrada e na quantidade estabelecida no regulamento dessa lei.",
                "correta": true,
                "glosa": "aquisição de munição só no calibre da arma registrada e na quantidade do regulamento (art. 4º, §2º)."
              },
              {
                "letra": "d",
                "texto": "Ao Exército compete cadastrar os armeiros em atividade no País, bem como conceder licença para exercer a atividade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A autorização para o porte de arma de fogo, de uso permitido em todo o território nacional, é de competência do Sinarm e somente será concedida após autorização da Polícia Federal.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa {{negrito|correta}} sobre o Desarmamento.",
            "porquePorAlternativa": {
              "a": "Errada — o Sinarm é instituído no {{negrito|Ministério da Justiça}}, não no da Defesa (art. 1º); 'Defesa' é a troca da banca",
              "b": "Errada — quem expede a autorização de compra é o {{negrito|Sinarm}}, não a Polícia Militar (art. 4º, §1º)",
              "c": "Certa — a aquisição de munição somente poderá ser feita no calibre correspondente à arma registrada e na quantidade estabelecida no regulamento (art. 4º, §2º)",
              "d": "Errada — cadastrar os armeiros compete ao {{negrito|Sinarm}}, não ao Exército (art. 2º, VIII)",
              "e": "Errada — o porte de arma de uso permitido é de competência da {{negrito|Polícia Federal}}, após autorização do Sinarm — não o contrário (art. 10)."
            }
          },
          {
            "id": "Q43-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Um candidato afirmou que o Sistema Nacional de Armas (Sinarm) foi instituído no {{negrito|Ministério da Defesa}}, no âmbito da Polícia Federal. Sobre a instituição do Sinarm (Lei 10.826/2003, art. 1º), assinale a alternativa que reproduz a afirmativa do candidato.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O Sistema Nacional de Armas (Sinarm). Instituído no Ministério da Defesa, no âmbito da Polícia Federal, tem circunscrição em todo o território nacional.",
                "correta": true,
                "glosa": "o Sinarm é instituído no {{negrito|Ministério da Justiça}}, não no da Defesa (art. 1º) — 'Defesa' é a troca da banca."
              },
              {
                "letra": "b",
                "texto": "A Polícia Militar expedirá autorização de compra de arma de fogo, após atendidos os requisitos estabelecidos, em nome do requerente e para a arma indicada, sendo essa autorização intransferível.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A aquisição de munição somente poderá ser feita no calibre correspondente à arma registrada e na quantidade estabelecida no regulamento dessa lei.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ao Exército compete cadastrar os armeiros em atividade no País, bem como conceder licença para exercer a atividade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A autorização para o porte de arma de fogo, de uso permitido em todo o território nacional, é de competência do Sinarm e somente será concedida após autorização da Polícia Federal.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que {{negrito|reproduz a afirmativa do candidato}} sobre a instituição do Sinarm.",
            "porquePorAlternativa": {
              "a": "Certa — é a afirmativa do candidato: o Sinarm, instituído no Ministério da Defesa (art. 1º diz {{negrito|Justiça}}, não Defesa)",
              "b": "Errada — é uma afirmativa incorreta (quem expede a autorização de compra é o Sinarm, não a Polícia Militar, art. 4º, §1º), mas não é a afirmativa do candidato, que é sobre a instituição do Sinarm",
              "c": "Correta em si — a munição é só no calibre da arma registrada (art. 4º, §2º) —, mas não é a afirmativa do candidato",
              "d": "Errada — cadastrar os armeiros compete ao Sinarm, não ao Exército (art. 2º, VIII) —, mas não é a afirmativa do candidato",
              "e": "Errada — o porte é da Polícia Federal, após autorização do Sinarm (art. 10) —, mas não é a afirmativa do candidato."
            }
          },
          {
            "id": "Q43-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um candidato afirmou que a {{negrito|Polícia Militar}} expedirá a autorização de compra de arma de fogo. Sobre a expedição da autorização de compra (Lei 10.826/2003, art. 4º, §1º), assinale a alternativa que reproduz a afirmativa do candidato.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O Sistema Nacional de Armas (Sinarm). Instituído no Ministério da Defesa, no âmbito da Polícia Federal, tem circunscrição em todo o território nacional.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A Polícia Militar expedirá autorização de compra de arma de fogo, após atendidos os requisitos estabelecidos, em nome do requerente e para a arma indicada, sendo essa autorização intransferível.",
                "correta": true,
                "glosa": "quem expede a autorização de compra é o {{negrito|Sinarm}}, não a Polícia Militar (art. 4º, §1º)."
              },
              {
                "letra": "c",
                "texto": "A aquisição de munição somente poderá ser feita no calibre correspondente à arma registrada e na quantidade estabelecida no regulamento dessa lei.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ao Exército compete cadastrar os armeiros em atividade no País, bem como conceder licença para exercer a atividade.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A autorização para o porte de arma de fogo, de uso permitido em todo o território nacional, é de competência do Sinarm e somente será concedida após autorização da Polícia Federal.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa que {{negrito|reproduz a afirmativa do candidato}} sobre a expedição da autorização de compra.",
            "porquePorAlternativa": {
              "a": "Errada — o Sinarm é do Ministério da Justiça, não da Defesa (art. 1º) —, mas não é a afirmativa do candidato",
              "b": "Certa — é a afirmativa do candidato: a Polícia Militar expedirá a autorização de compra (art. 4º, §1º diz que quem expede é o {{negrito|Sinarm}})",
              "c": "Correta em si — a munição é só no calibre da arma registrada (art. 4º, §2º) —, mas não é a afirmativa do candidato",
              "d": "Errada — cadastrar os armeiros compete ao Sinarm, não ao Exército (art. 2º, VIII) —, mas não é a afirmativa do candidato",
              "e": "Errada — o porte é da Polícia Federal, após autorização do Sinarm (art. 10) —, mas não é a afirmativa do candidato."
            }
          }
        ]
      },
      {
        "id": "V-Q43",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q43, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q43",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Referente ao Estatuto do Desarmamento (Lei nº 10.826/2003), assinale a alternativa INCORRETA.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O Sistema Nacional de Armas (Sinarm), instituído no Ministério da Justiça, no âmbito da Polícia Federal, tem circunscrição em todo o território nacional.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O Sinarm expedirá autorização de compra de arma de fogo, após atendidos os requisitos estabelecidos, em nome do requerente e para a arma indicada, sendo essa autorização intransferível.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A aquisição de munição somente poderá ser feita no calibre correspondente à arma registrada e na quantidade estabelecida no regulamento dessa lei.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "A autorização para o porte de arma de fogo, de uso permitido em todo o território nacional, é de competência da Polícia Federal e somente será concedida após autorização do Sinarm.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O Sistema Nacional de Armas (Sinarm) é instituído no Ministério da Defesa, no âmbito da Polícia Federal.",
                "correta": true,
                "glosa": "o Sinarm é instituído no {{negrito|Ministério da Justiça}}, não no da Defesa (art. 1º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|incorreta}}.",
            "porquePorAlternativa": {
              "a": "Correta — o Sinarm é instituído no Ministério da Justiça, no âmbito da Polícia Federal (art. 1º) —, por isso não é a resposta",
              "b": "Correta — o Sinarm expede a autorização de compra (art. 4º, §1º) —, por isso não é a resposta",
              "c": "Correta — a munição é só no calibre da arma registrada (art. 4º, §2º) —, por isso não é a resposta",
              "d": "Correta — o porte é da Polícia Federal, após autorização do Sinarm (art. 10) —, por isso não é a resposta",
              "e": "Incorreta — é a resposta: o Sinarm é instituído no {{negrito|Ministério da Justiça}}, não no da Defesa (art. 1º)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 26,
    "titulo": "Racismo — Lei 7.716/1989",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 7.716/1989",
        "artigo": "Art. 20",
        "titulo": "Discriminação e símbolos nazistas",
        "texto": "Art. 20. Praticar, induzir ou incitar a discriminação ou preconceito de raça, cor, etnia, religião ou procedência nacional.\nPena: reclusão de um a três anos e multa.\n§ 1º Fabricar, comercializar, distribuir ou veicular símbolos, emblemas, ornamentos, distintivos ou propaganda que utilizem a cruz suástica ou gamada, para fins de divulgação do nazismo.\nPena: reclusão de dois a cinco anos e multa.",
        "chaves": "fabricar, comercializar, distribuir ou veicular símbolos com a cruz suástica para divulgar o nazismo: {{negrito|reclusão de 2 a 5 anos e multa}}; o caput (praticar, induzir ou incitar a discriminação) é {{negrito|reclusão de 1 a 3 anos e multa}}. Na Lei 7.716/1989 {{negrito|não há pena de detenção}} — todas as penas são de reclusão — e {{negrito|não há pena de 3 a 8 anos}}: as penas da lei são de 1 a 3, 2 a 4, 2 a 5 e 3 a 5 anos de reclusão."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Fabricar, comercializar, distribuir ou veicular é reclusão de 2 a 5 anos e multa; na Lei 7.716 não há detenção."
      }
    ],
    "insight": "Se cobrou com o verbo {{negrito|'distribuiu'}} → {{negrito|reclusão de 2 a 5 anos e multa}} (Q44, D). Se cobrou com o verbo {{negrito|'comercializou'}} → a mesma pena, {{negrito|reclusão de 2 a 5 anos e multa}} (V-Q44, D). Como descobrir: o tipo lista quatro verbos — {{negrito|fabricar, comercializar, distribuir, veicular}} — e a banca troca o verbo; a pena não muda. Não confunda com {{negrito|detenção}} nem com outros prazos.",
    "questoes": [
      {
        "id": "Q44",
        "forma": "A",
        "treino": false,
        "fonte": "AOCP 2021, PC-PA, Investigador, Q56 — gabarito comentado extraoficial, Estratégia Concursos; gabarito: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q44",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Adolfo objetivando a divulgação do nazismo distribuiu pelas ruas de seu município distintivos e ornamentos que utilizavam a cruz suástica. Diante do caso hipotético exposto da Lei nº 7.716/1989, Adolfo, se condenado, estará sujeito à pena de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "detenção de seis meses a dois anos e multa.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "detenção de dois anos a quatro anos e multa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "reclusão de um a três anos e multa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "reclusão de dois a cinco anos e multa.",
                "correta": true,
                "glosa": "fabricar, comercializar, distribuir ou veicular símbolos com a cruz suástica para divulgar o nazismo: reclusão de 2 a 5 anos e multa (art. 20, §1º)."
              },
              {
                "letra": "e",
                "texto": "reclusão de três anos a oito anos e multa.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a {{negrito|pena}} do art. 20, §1º, para quem distribui símbolos com a cruz suástica para divulgar o nazismo.",
            "porquePorAlternativa": {
              "a": "Errada — {{negrito|detenção não é pena prevista na Lei 7.716/1989}}: todas as penas da lei são de reclusão",
              "b": "Errada — {{negrito|detenção não é pena prevista na Lei 7.716/1989}}: todas as penas da lei são de reclusão",
              "c": "Errada — reclusão de 1 a 3 anos e multa é a pena do {{negrito|caput}} (praticar, induzir ou incitar a discriminação), não do §1º",
              "d": "Certa — fabricar, comercializar, distribuir ou veicular símbolos com a cruz suástica para divulgar o nazismo: {{negrito|reclusão de 2 a 5 anos e multa}} (art. 20, §1º)",
              "e": "Errada — {{negrito|não há pena de 3 a 8 anos na Lei 7.716/1989}}."
            }
          },
          {
            "id": "Q44-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Adolfo {{negrito|praticou discriminação de raça}} contra um colega de trabalho. Diante do caso hipotético exposto da Lei nº 7.716/1989 (art. 20, caput), Adolfo, se condenado, estará sujeito à pena de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "detenção de seis meses a dois anos e multa.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "detenção de dois anos a quatro anos e multa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "reclusão de um a três anos e multa.",
                "correta": true,
                "glosa": "praticar, induzir ou incitar a discriminação: {{negrito|reclusão de 1 a 3 anos e multa}} (art. 20, caput); os 2 a 5 anos são do §1º (símbolos nazistas)."
              },
              {
                "letra": "d",
                "texto": "reclusão de dois a cinco anos e multa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "reclusão de três anos a oito anos e multa.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a {{negrito|pena do caput}} do art. 20, para quem pratica discriminação.",
            "porquePorAlternativa": {
              "a": "Errada — {{negrito|detenção não é pena prevista na Lei 7.716/1989}}: todas as penas da lei são de reclusão",
              "b": "Errada — {{negrito|detenção não é pena prevista na Lei 7.716/1989}}: todas as penas da lei são de reclusão",
              "c": "Certa — praticar, induzir ou incitar a discriminação: {{negrito|reclusão de 1 a 3 anos e multa}} (art. 20, caput)",
              "d": "Correta em si — reclusão de 2 a 5 anos e multa é a pena do {{negrito|§1º}} (símbolos nazistas) —, mas o comando pede a pena do caput",
              "e": "Errada — {{negrito|não há pena de 3 a 8 anos na Lei 7.716/1989}}."
            }
          }
        ]
      },
      {
        "id": "V-Q44",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q44, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q44",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Adolfo objetivando a divulgação do nazismo comercializou pelas ruas de seu município distintivos e ornamentos que utilizavam a cruz suástica. Diante do caso hipotético exposto da Lei nº 7.716/1989, Adolfo, se condenado, estará sujeito à pena de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "detenção de seis meses a dois anos e multa.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "detenção de dois anos a quatro anos e multa.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "reclusão de um a três anos e multa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "reclusão de dois a cinco anos e multa.",
                "correta": true,
                "glosa": "fabricar, comercializar, distribuir ou veicular símbolos com a cruz suástica para divulgar o nazismo: reclusão de 2 a 5 anos e multa (art. 20, §1º)."
              },
              {
                "letra": "e",
                "texto": "reclusão de três anos a oito anos e multa.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a {{negrito|pena}} do art. 20, §1º — a única mudança em relação à Q44 é o verbo (distribuiu → comercializou); o tipo lista os quatro verbos e a pena é a mesma.",
            "porquePorAlternativa": {
              "a": "Errada — {{negrito|detenção não é pena prevista na Lei 7.716/1989}}",
              "b": "Errada — {{negrito|detenção não é pena prevista na Lei 7.716/1989}}",
              "c": "Errada — reclusão de 1 a 3 anos e multa é a pena do {{negrito|caput}} (praticar a discriminação), não do §1º",
              "d": "Certa — fabricar, {{negrito|comercializar}}, distribuir ou veicular símbolos com a cruz suástica para divulgar o nazismo: {{negrito|reclusão de 2 a 5 anos e multa}} (art. 20, §1º)",
              "e": "Errada — {{negrito|não há pena de 3 a 8 anos na Lei 7.716/1989}}."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 27,
    "titulo": "Organizações criminosas — Lei 12.850/2013",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 12.850/2013",
        "artigo": "Art. 2º, §6º",
        "titulo": "Condenação do funcionário público",
        "texto": "§ 6º A condenação com trânsito em julgado acarretará ao funcionário público a perda do cargo, função, emprego ou mandato eletivo e a interdição para o exercício de função ou cargo público pelo prazo de 8 (oito) anos subsequentes ao cumprimento da pena.",
        "chaves": "condenação com trânsito em julgado: {{negrito|perda do cargo e interdição por 8 anos}} (não 5)."
      },
      {
        "lei": "Lei 12.850/2013",
        "artigo": "Art. 4º",
        "titulo": "Colaboração premiada",
        "texto": "Art. 4º O juiz poderá, a requerimento das partes, conceder o perdão judicial, reduzir em até 2/3 (dois terços) a pena privativa de liberdade ou substituí-la por restritiva de direitos daquele que tenha colaborado efetiva e voluntariamente com a investigação e com o processo criminal, desde que dessa colaboração advenha um ou mais dos seguintes resultados:\n§ 3º O prazo para oferecimento de denúncia ou o processo, relativos ao colaborador, poderá ser suspenso por até 6 (seis) meses, prorrogáveis por igual período, até que sejam cumpridas as medidas de colaboração, suspendendo-se o respectivo prazo prescricional.",
        "chaves": "colaboração premiada: {{negrito|perdão judicial, redução em até 2/3 ou substituição por restritiva de direitos, a requerimento das partes — não de ofício}}; suspensão do prazo de denúncia por até {{negrito|6 meses, prorrogáveis por igual período}} (não 1 ano)."
      },
      {
        "lei": "Lei 12.850/2013",
        "artigo": "Art. 7º, §1º e §3º",
        "titulo": "Informações e sigilo da colaboração",
        "texto": "§ 1º As informações pormenorizadas da colaboração serão dirigidas diretamente ao juiz a que recair a distribuição, que decidirá no prazo de 48 (quarenta e oito) horas.\n§ 3º O acordo de colaboração premiada e os depoimentos do colaborador serão mantidos em sigilo até o recebimento da denúncia ou da queixa-crime, sendo vedado ao magistrado decidir por sua publicidade em qualquer hipótese.",
        "chaves": "as informações da colaboração vão ao juiz, que decide em {{negrito|48 horas}} (não 72); {{negrito|sigilo do acordo e dos depoimentos até o recebimento da denúncia ou da queixa-crime, vedado ao magistrado decidir por sua publicidade}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Sigilo até o recebimento da denúncia, juiz decide em 48 horas; perdão e redução de até 2/3 a requerimento das partes; interdição de 8 anos e suspensão de 6 meses."
      }
    ],
    "insight": "Se cobrou o {{negrito|sigilo da colaboração}} → sigilo até o recebimento da denúncia, vedado ao magistrado decidir por sua publicidade (Q45, A). Se cobrou o {{negrito|perdão e a redução}} → a requerimento das partes, redução em até {{negrito|2/3}} (V-Q45, C). Como descobrir: decore os quatro números da Lei 12.850/2013 — {{negrito|48 horas, 2/3, 8 anos, 6 meses}} — e risque a alternativa que trocar qualquer um deles.",
    "questoes": [
      {
        "id": "Q45",
        "forma": "A",
        "treino": false,
        "fonte": "AOCP 2021, PC-PA, Investigador, Q57 — gabarito comentado extraoficial, Estratégia Concursos; gabarito: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q45",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "À luz do disposto na Lei de Organizações Criminosas (Lei nº 12.850/2013), assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O acordo de colaboração premiada e os depoimentos do colaborador serão mantidos em sigilo até o recebimento de denúncia ou da queixa-crime, sendo vedado ao magistrado decidir por sua publicidade em qualquer hipótese.",
                "correta": true,
                "glosa": "o acordo de colaboração e os depoimentos ficam em sigilo até o recebimento da denúncia ou da queixa-crime (art. 7º, §3º)."
              },
              {
                "letra": "b",
                "texto": "As informações pormenorizadas da colaboração serão dirigidas diretamente ao juiz a que recair a distribuição, que decidirá no prazo máximo de setenta e duas horas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A condenação com trânsito em julgado acarretará ao funcionário público a perda do cargo, da função, do emprego ou do mandato eletivo e a interdição para o exercício de função ou cargo público pelo prazo de cinco anos subsequentes ao cumprimento da pena.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O juiz poderá, de ofício ou a requerimento das partes, conceder o perdão judicial, reduzir em até a metade a pena privativa de liberdade ou substituí-la por restritiva de direitos daquele que tenha colaborado efetiva e voluntariamente como a investigação e com o processo criminal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O prazo para oferecimento de denúncia ou processo, relativos ao colaborador, poderão ser suspensos por até um ano, prorrogável por igual período, até que sejam cumpridas as medidas de colaboração, suspendendo-se o respectivo prazo prescricional.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa {{negrito|correta}} sobre a Lei 12.850/2013.",
            "porquePorAlternativa": {
              "a": "Certa — o acordo de colaboração premiada e os depoimentos do colaborador serão mantidos em sigilo até o recebimento da denúncia ou da queixa-crime, sendo vedado ao magistrado decidir por sua publicidade em qualquer hipótese (art. 7º, §3º)",
              "b": "Errada — o juiz decide em {{negrito|48 horas}}, não 72 (art. 7º, §1º)",
              "c": "Errada — a interdição é por {{negrito|8 anos}}, não 5 (art. 2º, §6º)",
              "d": "Errada — o perdão judicial e a redução em até {{negrito|2/3}} são {{negrito|a requerimento das partes}}, não de ofício, e a redução é de até 2/3, não até a metade (art. 4º)",
              "e": "Errada — a suspensão do prazo para oferecimento da denúncia é de até {{negrito|6 meses}}, prorrogáveis por igual período, não até 1 ano (art. 4º, §3º)."
            }
          },
          {
            "id": "Q45-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um candidato afirmou que as informações pormenorizadas da colaboração serão dirigidas diretamente ao juiz, que decidirá no prazo máximo de {{negrito|setenta e duas horas}}. Sobre o prazo para o juiz decidir (Lei 12.850/2013, art. 7º, §1º), assinale a alternativa que reproduz a afirmativa do candidato.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O acordo de colaboração premiada e os depoimentos do colaborador serão mantidos em sigilo até o recebimento de denúncia ou da queixa-crime, sendo vedado ao magistrado decidir por sua publicidade em qualquer hipótese.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "As informações pormenorizadas da colaboração serão dirigidas diretamente ao juiz a que recair a distribuição, que decidirá no prazo máximo de setenta e duas horas.",
                "correta": true,
                "glosa": "o juiz decide em {{negrito|48 horas}}, não 72 (art. 7º, §1º)."
              },
              {
                "letra": "c",
                "texto": "A condenação com trânsito em julgado acarretará ao funcionário público a perda do cargo, da função, do emprego ou do mandato eletivo e a interdição para o exercício de função ou cargo público pelo prazo de cinco anos subsequentes ao cumprimento da pena.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O juiz poderá, de ofício ou a requerimento das partes, conceder o perdão judicial, reduzir em até a metade a pena privativa de liberdade ou substituí-la por restritiva de direitos daquele que tenha colaborado efetiva e voluntariamente como a investigação e com o processo criminal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O prazo para oferecimento de denúncia ou processo, relativos ao colaborador, poderão ser suspensos por até um ano, prorrogável por igual período, até que sejam cumpridas as medidas de colaboração, suspendendo-se o respectivo prazo prescricional.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa que {{negrito|reproduz a afirmativa do candidato}} sobre o prazo para o juiz decidir.",
            "porquePorAlternativa": {
              "a": "Correta em si — o acordo e os depoimentos ficam em sigilo até o recebimento da denúncia (art. 7º, §3º) —, mas não é a afirmativa do candidato",
              "b": "Certa — é a afirmativa do candidato: o juiz decidirá em {{negrito|setenta e duas horas}} (art. 7º, §1º diz {{negrito|48 horas}})",
              "c": "Errada — a interdição é por 8 anos, não 5 (art. 2º, §6º) —, mas não é a afirmativa do candidato",
              "d": "Errada — o perdão e a redução em até 2/3 são a requerimento das partes, não de ofício (art. 4º) —, mas não é a afirmativa do candidato",
              "e": "Errada — a suspensão é de até 6 meses, não até 1 ano (art. 4º, §3º) —, mas não é a afirmativa do candidato."
            }
          },
          {
            "id": "Q45-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Um candidato afirmou que o juiz poderá, {{negrito|de ofício}} ou a requerimento das partes, conceder o perdão judicial e {{negrito|reduzir em até a metade}} a pena privativa de liberdade do colaborador. Sobre o perdão judicial e a redução da pena na colaboração premiada (Lei 12.850/2013, art. 4º), assinale a alternativa que reproduz a afirmativa do candidato.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O acordo de colaboração premiada e os depoimentos do colaborador serão mantidos em sigilo até o recebimento de denúncia ou da queixa-crime, sendo vedado ao magistrado decidir por sua publicidade em qualquer hipótese.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "As informações pormenorizadas da colaboração serão dirigidas diretamente ao juiz a que recair a distribuição, que decidirá no prazo máximo de setenta e duas horas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A condenação com trânsito em julgado acarretará ao funcionário público a perda do cargo, da função, do emprego ou do mandato eletivo e a interdição para o exercício de função ou cargo público pelo prazo de cinco anos subsequentes ao cumprimento da pena.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O juiz poderá, de ofício ou a requerimento das partes, conceder o perdão judicial, reduzir em até a metade a pena privativa de liberdade ou substituí-la por restritiva de direitos daquele que tenha colaborado efetiva e voluntariamente como a investigação e com o processo criminal.",
                "correta": true,
                "glosa": "o perdão judicial e a redução em até {{negrito|2/3}} são {{negrito|a requerimento das partes}}, não de ofício (art. 4º)."
              },
              {
                "letra": "e",
                "texto": "O prazo para oferecimento de denúncia ou processo, relativos ao colaborador, poderão ser suspensos por até um ano, prorrogável por igual período, até que sejam cumpridas as medidas de colaboração, suspendendo-se o respectivo prazo prescricional.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa que {{negrito|reproduz a afirmativa do candidato}} sobre o perdão judicial e a redução da pena.",
            "porquePorAlternativa": {
              "a": "Correta em si — o acordo e os depoimentos ficam em sigilo até o recebimento da denúncia (art. 7º, §3º) —, mas não é a afirmativa do candidato",
              "b": "Errada — o juiz decide em 48 horas, não 72 (art. 7º, §1º) —, mas não é a afirmativa do candidato",
              "c": "Errada — a interdição é por 8 anos, não 5 (art. 2º, §6º) —, mas não é a afirmativa do candidato",
              "d": "Certa — é a afirmativa do candidato: perdão {{negrito|de ofício}} e redução em até {{negrito|a metade}} (art. 4º diz {{negrito|a requerimento das partes}} e redução em até {{negrito|2/3}})",
              "e": "Errada — a suspensão é de até 6 meses, não até 1 ano (art. 4º, §3º) —, mas não é a afirmativa do candidato."
            }
          }
        ]
      },
      {
        "id": "V-Q45",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q45, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q45",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "À luz do disposto na Lei de Organizações Criminosas (Lei nº 12.850/2013), assinale a alternativa correta sobre a colaboração premiada.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O juiz poderá, de ofício, conceder o perdão judicial e reduzir em até a metade a pena privativa de liberdade do colaborador.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "As informações pormenorizadas da colaboração serão dirigidas diretamente ao juiz, que decidirá no prazo máximo de setenta e duas horas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O juiz poderá, a requerimento das partes, conceder o perdão judicial, reduzir em até 2/3 (dois terços) a pena privativa de liberdade ou substituí-la por restritiva de direitos daquele que tenha colaborado efetiva e voluntariamente com a investigação e com o processo criminal.",
                "correta": true,
                "glosa": "o perdão judicial, a redução em até 2/3 ou a substituição são {{negrito|a requerimento das partes}}, não de ofício (art. 4º)."
              },
              {
                "letra": "d",
                "texto": "A condenação com trânsito em julgado acarretará a interdição para o exercício de função ou cargo público pelo prazo de cinco anos.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O magistrado pode decidir pela publicidade do acordo de colaboração a qualquer tempo.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa {{negrito|correta}} sobre a colaboração premiada.",
            "porquePorAlternativa": {
              "a": "Errada — o perdão judicial e a redução em até 2/3 são {{negrito|a requerimento das partes}}, não de ofício (art. 4º)",
              "b": "Errada — o juiz decide em {{negrito|48 horas}}, não 72 (art. 7º, §1º)",
              "c": "Certa — o juiz poderá, {{negrito|a requerimento das partes}}, conceder o perdão judicial, reduzir em até {{negrito|2/3}} a pena privativa de liberdade ou substituí-la por restritiva de direitos (art. 4º)",
              "d": "Errada — a interdição é por {{negrito|8 anos}}, não 5 (art. 2º, §6º)",
              "e": "Errada — o acordo e os depoimentos ficam em sigilo até o recebimento da denúncia ou da queixa-crime, sendo {{negrito|vedado ao magistrado decidir por sua publicidade}} (art. 7º, §3º)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 28,
    "titulo": "Maria da Penha e proteção a vítimas",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 11.340/2006",
        "artigo": "Art. 14-A",
        "titulo": "Divórcio no Juizado de Violência Doméstica",
        "texto": "Art. 14-A. A ofendida tem a opção de propor ação de divórcio ou de dissolução de união estável no Juizado de Violência Doméstica e Familiar contra a Mulher.\n§ 1º Exclui-se da competência dos Juizados de Violência Doméstica e Familiar contra a Mulher a pretensão relacionada à partilha de bens.",
        "chaves": "a ofendida pode propor {{negrito|divórcio}} ou dissolução de união estável no Juizado; {{negrito|exclui-se a pretensão de partilha de bens}}."
      },
      {
        "lei": "Lei 11.340/2006",
        "artigo": "Art. 16",
        "titulo": "Renúncia à representação",
        "texto": "Art. 16. Nas ações penais públicas condicionadas à representação da ofendida de que trata esta Lei, só será admitida a renúncia à representação perante o juiz, em audiência especialmente designada com tal finalidade, antes do recebimento da denúncia e ouvido o Ministério Público.\nParágrafo único. A audiência prevista no caput deste artigo tem por objetivo confirmar a retratação da vítima, não a representação, e somente será designada pelo juiz mediante manifestação expressa de seu desejo de se retratar, apresentada por escrito ou oralmente antes do recebimento da denúncia, devendo a retratação ser devidamente registrada nos autos.",
        "chaves": "a renúncia à representação só é admitida {{negrito|perante o juiz, em audiência específica, antes do recebimento da denúncia, ouvido o MP}}."
      },
      {
        "lei": "Lei 11.340/2006",
        "artigo": "Art. 17",
        "titulo": "Penas vedadas",
        "texto": "Art. 17. É vedada a aplicação, nos casos de violência doméstica e familiar contra a mulher, de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique o pagamento isolado de multa.",
        "chaves": "vedadas as {{negrito|penas de cesta básica}} e a substituição por {{negrito|pagamento isolado de multa}}."
      },
      {
        "lei": "Lei 11.340/2006",
        "artigo": "Art. 41",
        "titulo": "Não se aplica a Lei 9.099/1995",
        "texto": "Art. 41. Aos crimes praticados com violência doméstica e familiar contra a mulher, independentemente da pena prevista, não se aplica a Lei nº 9.099, de 26 de setembro de 1995.",
        "chaves": "aos crimes de violência doméstica {{negrito|não se aplica a Lei 9.099/1995}}."
      },
      {
        "lei": "Súmula 542 do STJ",
        "artigo": "",
        "titulo": "Ação penal por lesão corporal doméstica",
        "texto": "A ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é pública incondicionada.",
        "chaves": "a ação penal por lesão corporal leve contra a mulher, no âmbito doméstico e familiar, é {{negrito|pública incondicionada}} — não depende de representação da ofendida (Súmula 542 do STJ; STF, ADI 4424)."
      },
      {
        "lei": "Lei 9.807/1999",
        "artigo": "Art. 11",
        "titulo": "Duração da proteção",
        "texto": "Art. 11. A proteção oferecida pelo programa terá a duração máxima de dois anos.\nParágrafo único. Em circunstâncias excepcionais, perdurando os motivos que autorizam a admissão, a permanência poderá ser prorrogada.",
        "chaves": "a proteção oferecida pelo programa tem duração máxima de {{negrito|2 anos}} (não 1, 3 ou 5); em circunstâncias excepcionais, a permanência {{negrito|poderá ser prorrogada}} (parágrafo único) — a prorrogação não tem prazo fixo na lei."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "No Juizado, divórcio sim, partilha de bens não; a proteção dura no máximo 2 anos."
      }
    ],
    "insight": "Se cobrou Maria da Penha → a incorreta é {{negrito|'divórcio e partilha de bens no Juizado'}} — a partilha está excluída (Q46, E). Se cobrou proteção a vítimas e testemunhas → duração máxima de {{negrito|2 anos}} (Q47, B). Como descobrir: Juizado = {{negrito|divórcio sim, partilha não}}; proteção = {{negrito|2 anos}}, não 1, 3 ou 5.",
    "questoes": [
      {
        "id": "Q46",
        "forma": "A",
        "treino": false,
        "fonte": "AOCP 2021, PC-PA, Investigador, Q58 — gabarito comentado extraoficial, Estratégia Concursos; gabarito: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q46",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Conforme a Lei Maria da Penha (Lei nº 11.340/2006), assinale a alternativa INCORRETA.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Aos crimes praticados com violência doméstica e familiar contra a mulher, independentemente da pena prevista, não se aplica a Lei dos Juizados (Lei nº 9.099/1996).",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A ação penal nos crimes de lesão corporal leve cometidos em detrimento da mulher, no âmbito doméstico e família, é pública incondicionada.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É vedada a aplicação, nos casos de violência contra a mulher, de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique o pagamento isolado de multa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nas ações penais públicas condicionadas à representação da ofendida de que trata essa Lei, só será admitida a renúncia à representação perante o juiz, em audiência especialmente designada com tal finalidade, antes do recebimento da denúncia e ouvido o Ministério Público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "À ofendida é facultada a opção de propor ação de divórcio e de partilha de bens no Juizado de Violência Doméstica e Familiar contra a Mulher.",
                "correta": true,
                "glosa": "a {{negrito|partilha de bens}} está excluída da competência do Juizado de Violência Doméstica (art. 14-A, §1º) — divórcio sim, partilha não."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} sobre a Lei Maria da Penha.",
            "porquePorAlternativa": {
              "a": "Correta — aos crimes de violência doméstica {{negrito|não se aplica a Lei 9.099/1995}} (art. 41) —, por isso não é a resposta. Nota: a fonte grafa \"Lei nº 9.099/1996\"; o correto é Lei 9.099/1995",
              "b": "Correta — a ação penal por lesão corporal leve contra a mulher, no âmbito doméstico e familiar, é {{negrito|pública incondicionada}} (Súmula 542 do STJ) —, por isso não é a resposta",
              "c": "Correta — vedadas as {{negrito|penas de cesta básica}} e a substituição por {{negrito|pagamento isolado de multa}} (art. 17) —, por isso não é a resposta",
              "d": "Correta — a renúncia só é admitida {{negrito|perante o juiz, em audiência específica, antes do recebimento da denúncia, ouvido o MP}} (art. 16) —, por isso não é a resposta",
              "e": "Incorreta — é a resposta: a {{negrito|partilha de bens}} está excluída da competência do Juizado de Violência Doméstica (art. 14-A, §1º) — divórcio sim, partilha não."
            }
          },
          {
            "id": "Q46-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei 11.340/2006, art. 41, diz que aos crimes praticados com violência doméstica e familiar contra a mulher, independentemente da pena prevista, {{negrito|não se aplica a Lei nº 9.099, de 26 de setembro de 1995}}. Sobre a aplicação da Lei 9.099/1995 aos crimes de violência doméstica e familiar contra a mulher, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Aos crimes praticados com violência doméstica e familiar contra a mulher, independentemente da pena prevista, não se aplica a Lei dos Juizados (Lei nº 9.099/1996).",
                "correta": true,
                "glosa": "não se aplica a Lei 9.099/1995 (art. 41). Nota: a fonte grafa \"Lei nº 9.099/1996\"; o correto é 1995."
              },
              {
                "letra": "b",
                "texto": "A ação penal nos crimes de lesão corporal leve cometidos em detrimento da mulher, no âmbito doméstico e família, é pública incondicionada.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É vedada a aplicação, nos casos de violência contra a mulher, de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique o pagamento isolado de multa.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nas ações penais públicas condicionadas à representação da ofendida de que trata essa Lei, só será admitida a renúncia à representação perante o juiz, em audiência especialmente designada com tal finalidade, antes do recebimento da denúncia e ouvido o Ministério Público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "À ofendida é facultada a opção de propor ação de divórcio e de partilha de bens no Juizado de Violência Doméstica e Familiar contra a Mulher.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 41}} (não se aplica a Lei 9.099/1995).",
            "porquePorAlternativa": {
              "a": "Certa — aos crimes de violência doméstica {{negrito|não se aplica a Lei 9.099/1995}} (art. 41)",
              "b": "Correta em si — a ação penal por lesão corporal leve doméstica é pública incondicionada (Súmula 542 do STJ) —, mas não é a regra do art. 41",
              "c": "Correta em si — vedadas as penas de cesta básica e o pagamento isolado de multa (art. 17) —, mas não é a regra do art. 41",
              "d": "Correta em si — a renúncia só é admitida perante o juiz, em audiência específica, antes do recebimento da denúncia, ouvido o MP (art. 16) —, mas não é a regra do art. 41",
              "e": "Errada — a partilha de bens está excluída da competência do Juizado (art. 14-A, §1º) —, e não é a regra do art. 41."
            }
          },
          {
            "id": "Q46-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A Lei 11.340/2006, art. 17, {{negrito|veda}} a aplicação, nos casos de violência doméstica e familiar contra a mulher, de {{negrito|penas de cesta básica}} ou outras de prestação pecuniária, bem como a substituição de pena que implique o {{negrito|pagamento isolado de multa}}. Sobre as penas vedadas nos casos de violência contra a mulher, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Aos crimes praticados com violência doméstica e familiar contra a mulher, independentemente da pena prevista, não se aplica a Lei dos Juizados (Lei nº 9.099/1996).",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A ação penal nos crimes de lesão corporal leve cometidos em detrimento da mulher, no âmbito doméstico e família, é pública incondicionada.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "É vedada a aplicação, nos casos de violência contra a mulher, de penas de cesta básica ou outras de prestação pecuniária, bem como a substituição de pena que implique o pagamento isolado de multa.",
                "correta": true,
                "glosa": "vedadas as {{negrito|penas de cesta básica}} e a substituição por {{negrito|pagamento isolado de multa}} (art. 17)."
              },
              {
                "letra": "d",
                "texto": "Nas ações penais públicas condicionadas à representação da ofendida de que trata essa Lei, só será admitida a renúncia à representação perante o juiz, em audiência especialmente designada com tal finalidade, antes do recebimento da denúncia e ouvido o Ministério Público.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "À ofendida é facultada a opção de propor ação de divórcio e de partilha de bens no Juizado de Violência Doméstica e Familiar contra a Mulher.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 17}} (penas vedadas).",
            "porquePorAlternativa": {
              "a": "Correta em si — não se aplica a Lei 9.099/1995 (art. 41) —, mas não é a regra do art. 17",
              "b": "Correta em si — a ação penal por lesão corporal leve doméstica é pública incondicionada (Súmula 542 do STJ) —, mas não é a regra do art. 17",
              "c": "Certa — vedadas as {{negrito|penas de cesta básica}} e a substituição por {{negrito|pagamento isolado de multa}} (art. 17)",
              "d": "Correta em si — a renúncia só é admitida perante o juiz, em audiência específica, antes do recebimento da denúncia, ouvido o MP (art. 16) —, mas não é a regra do art. 17",
              "e": "Errada — a partilha de bens está excluída da competência do Juizado (art. 14-A, §1º) —, e não é a regra do art. 17."
            }
          }
        ]
      },
      {
        "id": "Q47",
        "forma": "B",
        "treino": false,
        "fonte": "AOCP 2021, PC-PA, Investigador, Q59 — gabarito comentado extraoficial, Estratégia Concursos; gabarito: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q47",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Analise a seguinte situação hipotética com base na Lei nº 9.807/1999:\nMárcia foi testemunha de um crime de homicídio qualificado de um crime e, após o ocorrido, vem sendo coagida e exposta à grave ameaça em razão de estar colaborando com a investigação criminal. Diante disso, a autoridade policial que conduz a investigação solicitou ao órgão executor o ingresso de Márcia no programa de proteção especial a vítimas e testemunhas. Considerando que ela ingressou no referido programa e que não existem circunstâncias excepcionais no caso narrado, a proteção oferecida pelo programa terá duração máxima de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "um ano,",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "dois anos,",
                "correta": true,
                "glosa": "a proteção oferecida pelo programa tem duração máxima de {{negrito|dois anos}} (art. 11)."
              },
              {
                "letra": "c",
                "texto": "três anos,",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "quanto anos,",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cinco anos",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a {{negrito|duração máxima}} da proteção, sem circunstâncias excepcionais.",
            "porquePorAlternativa": {
              "a": "Errada — 1 ano não é a duração máxima; a proteção tem duração máxima de {{negrito|2 anos}} (art. 11)",
              "b": "Certa — a proteção oferecida pelo programa tem duração máxima de {{negrito|dois anos}} (art. 11)",
              "c": "Errada — 3 anos ultrapassa o máximo de 2 anos (sem prorrogação)",
              "d": "Errada — 4 anos ultrapassa o máximo de 2 anos (sem prorrogação). Nota: a alternativa (d) está grafada \"quanto anos\" na fonte — erro de digitação; ler \"quatro anos\"",
              "e": "Errada — 5 anos ultrapassa o máximo de 2 anos (sem prorrogação)."
            }
          },
          {
            "id": "Q47-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Márcia ingressou no programa de proteção especial a vítimas e testemunhas e a proteção durou {{negrito|um ano}}, sem circunstâncias excepcionais. Assinale a alternativa que apresenta a duração da proteção de Márcia.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "um ano,",
                "correta": true,
                "glosa": "a proteção de Márcia durou 1 ano, dentro do máximo legal de {{negrito|2 anos}} (art. 11)."
              },
              {
                "letra": "b",
                "texto": "dois anos,",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "três anos,",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "quanto anos,",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cinco anos",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a {{negrito|duração da proteção de Márcia}} (1 ano).",
            "porquePorAlternativa": {
              "a": "Certa — a proteção de Márcia durou {{negrito|um ano}}, dentro do máximo legal de 2 anos (art. 11)",
              "b": "Correta em si — 2 anos é a {{negrito|duração máxima}} (art. 11) —, mas não é a duração da proteção de Márcia",
              "c": "Errada — 3 anos ultrapassa o máximo de 2 anos (sem prorrogação) e não é a duração de Márcia",
              "d": "Errada — 4 anos ultrapassa o máximo de 2 anos (sem prorrogação) e não é a duração de Márcia. Nota: a alternativa (d) está grafada \"quanto anos\" na fonte — erro de digitação; ler \"quatro anos\"",
              "e": "Errada — 5 anos ultrapassa o máximo de 2 anos (sem prorrogação) e não é a duração de Márcia."
            }
          },
          {
            "id": "Q47-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Márcia ingressou no programa de proteção especial a vítimas e testemunhas e, {{negrito|em circunstâncias excepcionais, perdurando os motivos que autorizaram a admissão, a permanência foi prorrogada}}, de modo que a proteção durou {{negrito|três anos}}. Assinale a alternativa que apresenta a duração da proteção de Márcia.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "um ano,",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "dois anos,",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "três anos,",
                "correta": true,
                "glosa": "com a {{negrito|prorrogação}} por circunstâncias excepcionais (art. 11, parágrafo único), a proteção pode ultrapassar os 2 anos — a de Márcia durou 3 anos."
              },
              {
                "letra": "d",
                "texto": "quanto anos,",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "cinco anos",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a {{negrito|duração da proteção de Márcia}} (3 anos, com prorrogação).",
            "porquePorAlternativa": {
              "a": "Errada — 1 ano não é a duração da proteção de Márcia",
              "b": "Correta em si — 2 anos é a {{negrito|duração máxima sem prorrogação}} (art. 11) —, mas a proteção de Márcia foi prorrogada e durou 3 anos",
              "c": "Certa — com a prorrogação por circunstâncias excepcionais (art. 11, parágrafo único), a proteção de Márcia durou {{negrito|três anos}}",
              "d": "Errada — 4 anos não é a duração da proteção de Márcia. Nota: a alternativa (d) está grafada \"quanto anos\" na fonte — erro de digitação; ler \"quatro anos\"",
              "e": "Errada — 5 anos não é a duração da proteção de Márcia."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 29,
    "titulo": "Tortura — Lei 9.455/1997",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 9.455/1997",
        "artigo": "Art. 1º, §2º a §6º",
        "titulo": "Tortura",
        "texto": "§ 2º Aquele que se omite em face dessas condutas, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de detenção de um a quatro anos.\n§ 3º Se resulta lesão corporal de natureza grave ou gravíssima, a pena é de reclusão de quatro a dez anos; se resulta morte, a reclusão é de oito a dezesseis anos.\n§ 4º Aumenta-se a pena de um sexto até um terço:\nI – se o crime é cometido por agente público;\nII – se o crime é cometido contra criança, gestante, portador de deficiência, adolescente ou maior de 60 (sessenta) anos;\nIII – se o crime é cometido mediante seqüestro.\n§ 5º A condenação acarretará a perda do cargo, função ou emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada.\n§ 6º O crime de tortura é inafiançável e insuscetível de graça ou anistia.",
        "chaves": "omissão diante da tortura, havendo dever de evitá-la ou apurá-la: {{negrito|detenção de 1 a 4 anos}} (não 2 a 4); lesão grave ou gravíssima: {{negrito|reclusão de 4 a 10 anos}} (não 4 a 12); morte: 8 a 16 anos; aumento de {{negrito|1/6 até 1/3}} (não até 2/3), inclusive por sequestro; condenação: {{negrito|perda do cargo e interdição pelo dobro do prazo da pena}} (não pelo mesmo prazo); {{negrito|inafiançável e insuscetível de graça ou anistia — tortura não é imprescritível}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Omissão é detenção de 1 a 4 anos; condenação perde o cargo e interdita pelo dobro do prazo da pena; tortura é inafiançável, mas não é imprescritível."
      }
    ],
    "insight": "Se cobrou a {{negrito|condenação}} por tortura → perda do cargo e interdição pelo {{negrito|dobro do prazo da pena}} (Q48, E). Se cobrou a {{negrito|omissão}} diante da tortura → detenção de {{negrito|1 a 4 anos}} (V-Q48, B). Como descobrir: na tortura a banca só troca número — {{negrito|1-4}} e não 2-4; {{negrito|4-10}} e não 4-12; {{negrito|1/3}} e não 2/3; {{negrito|dobro}} e não o mesmo prazo. Leia o número e compare com o parágrafo exato.",
    "questoes": [
      {
        "id": "Q48",
        "forma": "A",
        "treino": false,
        "fonte": "AOCP 2021, PC-PA, Investigador, Q60 — gabarito comentado extraoficial, Estratégia Concursos; gabarito: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q48",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa correta consoante a Lei de Tortura (Lei nº 9.455/1997).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O crime de tortura imprescritível e insuscetível de graça e anistia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Aquele que se omite diante de condutas tipificadas como tortura, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de detenção de dois a quatro anos.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Se o crime de tortura resulta em lesão corporal de natureza grave ou gravíssima, a pena é de reclusão de quatro a doze anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se o crime de tortura é cometido mediante sequestro, aumenta-se a pena de um sexto até dois terços.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A condenação acarretará a perda do cargo, da função ou do emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada.",
                "correta": true,
                "glosa": "a condenação acarreta a perda do cargo e a interdição pelo {{negrito|dobro do prazo da pena aplicada}} (art. 1º, §5º)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|correta}} sobre a Lei de Tortura.",
            "porquePorAlternativa": {
              "a": "Errada — a tortura é {{negrito|inafiançável e insuscetível de graça ou anistia}}, mas {{negrito|não é imprescritível}} (§6º)",
              "b": "Errada — a omissão diante da tortura é punida com detenção de {{negrito|1 a 4 anos}}, não de 2 a 4 (§2º)",
              "c": "Errada — a lesão grave ou gravíssima tem pena de reclusão de {{negrito|4 a 10 anos}}, não de 4 a 12 (§3º)",
              "d": "Errada — o aumento pelo sequestro é de {{negrito|1/6 até 1/3}}, não até 2/3 (§4º)",
              "e": "Certa — a condenação acarretará a perda do cargo, da função ou do emprego público e a interdição para seu exercício pelo {{negrito|dobro do prazo da pena aplicada}} (§5º)."
            }
          },
          {
            "id": "Q48-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Um candidato afirmou que o crime de tortura é {{negrito|imprescritível}} e insuscetível de graça e anistia. Sobre a imprescritibilidade do crime de tortura (Lei 9.455/1997, art. 1º, §6º), assinale a alternativa que reproduz a afirmativa do candidato.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O crime de tortura imprescritível e insuscetível de graça e anistia.",
                "correta": true,
                "glosa": "a tortura é {{negrito|inafiançável e insuscetível de graça ou anistia}}, mas {{negrito|não é imprescritível}} (§6º)."
              },
              {
                "letra": "b",
                "texto": "Aquele que se omite diante de condutas tipificadas como tortura, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de detenção de dois a quatro anos.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Se o crime de tortura resulta em lesão corporal de natureza grave ou gravíssima, a pena é de reclusão de quatro a doze anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se o crime de tortura é cometido mediante sequestro, aumenta-se a pena de um sexto até dois terços.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A condenação acarretará a perda do cargo, da função ou do emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que {{negrito|reproduz a afirmativa do candidato}} sobre a imprescritibilidade da tortura.",
            "porquePorAlternativa": {
              "a": "Certa — é a afirmativa do candidato: tortura {{negrito|imprescritível}} (§6º diz {{negrito|inafiançável e insuscetível de graça ou anistia}} — não imprescritível)",
              "b": "Errada — a omissão é punida com detenção de 1 a 4 anos, não de 2 a 4 (§2º) —, mas não é a afirmativa do candidato",
              "c": "Errada — a lesão grave ou gravíssima tem pena de 4 a 10 anos, não de 4 a 12 (§3º) —, mas não é a afirmativa do candidato",
              "d": "Errada — o aumento é de 1/6 até 1/3, não até 2/3 (§4º) —, mas não é a afirmativa do candidato",
              "e": "Correta em si — a condenação acarreta a perda do cargo e a interdição pelo dobro do prazo da pena (§5º) —, mas não é a afirmativa do candidato."
            }
          },
          {
            "id": "Q48-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um candidato afirmou que quem se omite diante da tortura, quando tinha o dever de evitá-la ou apurá-la, incorre na pena de {{negrito|detenção de dois a quatro anos}}. Sobre a omissão diante da tortura (Lei 9.455/1997, art. 1º, §2º), assinale a alternativa que reproduz a afirmativa do candidato.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O crime de tortura imprescritível e insuscetível de graça e anistia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Aquele que se omite diante de condutas tipificadas como tortura, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de detenção de dois a quatro anos.",
                "correta": true,
                "glosa": "a omissão é punida com detenção de {{negrito|1 a 4 anos}}, não de 2 a 4 (§2º)."
              },
              {
                "letra": "c",
                "texto": "Se o crime de tortura resulta em lesão corporal de natureza grave ou gravíssima, a pena é de reclusão de quatro a doze anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se o crime de tortura é cometido mediante sequestro, aumenta-se a pena de um sexto até dois terços.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A condenação acarretará a perda do cargo, da função ou do emprego público e a interdição para seu exercício pelo dobro do prazo da pena aplicada.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa que {{negrito|reproduz a afirmativa do candidato}} sobre a omissão diante da tortura.",
            "porquePorAlternativa": {
              "a": "Errada — a tortura é inafiançável e insuscetível de graça ou anistia, mas não é imprescritível (§6º) —, mas não é a afirmativa do candidato",
              "b": "Certa — é a afirmativa do candidato: omissão punida com detenção de {{negrito|dois a quatro anos}} (§2º diz {{negrito|de um a quatro anos}})",
              "c": "Errada — a lesão grave ou gravíssima tem pena de 4 a 10 anos, não de 4 a 12 (§3º) —, mas não é a afirmativa do candidato",
              "d": "Errada — o aumento é de 1/6 até 1/3, não até 2/3 (§4º) —, mas não é a afirmativa do candidato",
              "e": "Correta em si — a condenação acarreta a perda do cargo e a interdição pelo dobro do prazo da pena (§5º) —, mas não é a afirmativa do candidato."
            }
          }
        ]
      },
      {
        "id": "V-Q48",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q48, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q48",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Assinale a alternativa correta consoante a Lei de Tortura (Lei nº 9.455/1997).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O crime de tortura é imprescritível e insuscetível de graça e anistia.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Aquele que se omite diante de condutas tipificadas como tortura, quando tinha o dever de evitá-las ou apurá-las, incorre na pena de detenção de um a quatro anos.",
                "correta": true,
                "glosa": "quem se omite diante da tortura, havendo dever de evitá-la ou apurá-la, incorre em {{negrito|detenção de 1 a 4 anos}} (§2º)."
              },
              {
                "letra": "c",
                "texto": "Se o crime de tortura resulta em lesão corporal de natureza grave ou gravíssima, a pena é de reclusão de quatro a doze anos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se o crime de tortura é cometido mediante sequestro, aumenta-se a pena de um sexto até dois terços.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A condenação acarretará a perda do cargo, da função ou do emprego público e a interdição para seu exercício pelo mesmo prazo da pena aplicada.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa {{negrito|correta}} sobre a Lei de Tortura.",
            "porquePorAlternativa": {
              "a": "Errada — a tortura é {{negrito|inafiançável e insuscetível de graça ou anistia}}, mas {{negrito|não é imprescritível}} (§6º)",
              "b": "Certa — quem se omite diante da tortura, havendo dever de evitá-la ou apurá-la, incorre em {{negrito|detenção de 1 a 4 anos}} (§2º)",
              "c": "Errada — a lesão grave ou gravíssima tem pena de reclusão de {{negrito|4 a 10 anos}}, não de 4 a 12 (§3º)",
              "d": "Errada — o aumento é de {{negrito|1/6 até 1/3}}, não até 2/3 (§4º)",
              "e": "Errada — a condenação acarreta a perda do cargo e a interdição pelo {{negrito|dobro do prazo da pena}}, não pelo mesmo prazo (§5º)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 30,
    "titulo": "Execução penal — Assistência ao egresso",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 7.210/1984",
        "artigo": "Art. 25",
        "titulo": "Assistência ao egresso",
        "texto": "Art. 25. A assistência ao egresso consiste:\nI – na orientação e apoio para reintegrá-lo à vida em liberdade;\nII – na concessão, se necessário, de alojamento e alimentação, em estabelecimento adequado, pelo prazo de dois meses.\nParágrafo único. O prazo estabelecido no inciso II poderá ser prorrogado uma única vez, comprovado, por declaração do assistente social, o empenho na obtenção de emprego.",
        "chaves": "assistência ao egresso: {{negrito|orientação e apoio}}; {{negrito|alojamento e alimentação por até 2 meses, não 1 ano}} (inciso II; o parágrafo único trata só da prorrogação, uma única vez)."
      },
      {
        "lei": "Lei 7.210/1984",
        "artigo": "Art. 26",
        "titulo": "Quem é egresso",
        "texto": "Art. 26. Considera-se egresso para os efeitos desta lei:\nI – o liberado definitivo, pelo prazo de um ano a contar da saída do estabelecimento;\nII – o liberado condicional, durante o período de prova.",
        "chaves": "egresso: {{negrito|liberado definitivo por 1 ano}}; {{negrito|liberado condicional durante o período de prova}}."
      },
      {
        "lei": "Lei 7.210/1984",
        "artigo": "Art. 27",
        "titulo": "Serviço de assistência social",
        "texto": "Art. 27. O serviço de assistência social colaborará com o egresso para a obtenção de trabalho.",
        "chaves": "o serviço de assistência social {{negrito|colaborará com o egresso para a obtenção de trabalho}}."
      },
      {
        "lei": "Lei 7.210/1984",
        "artigo": "Art. 28, §2º",
        "titulo": "Trabalho do preso e CLT",
        "texto": "§ 2º O trabalho do preso não está sujeito ao regime da Consolidação das Leis do Trabalho.",
        "chaves": "o trabalho do preso {{negrito|não está sujeito à CLT}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Liberado definitivo é egresso por 1 ano; alojamento e alimentação por 2 meses."
      }
    ],
    "insight": "Se cobrou 'qual é a incorreta' sobre o egresso → {{negrito|alojamento e alimentação por até 1 ano}} (Q49, B). Se cobrou 'qual é a correta' → {{negrito|alojamento e alimentação por até 2 meses}} (V-Q49, E). Como descobrir: o liberado definitivo é egresso por {{negrito|1 ano}} (art. 26, I) e o alojamento é por {{negrito|2 meses}} (art. 25, II); a banca troca um prazo pelo outro.",
    "questoes": [
      {
        "id": "Q49",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q91 — Qconcursos Q1960241; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q49",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que se refere à assistência ao egresso, assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A assistência ao egresso consiste na orientação e apoio para reintegrá-lo à vida em liberdade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A assistência ao egresso consiste na concessão, se necessário, de alojamento e alimentação, em estabelecimento adequado, pelo prazo de até 1 (um) ano",
                "correta": true,
                "glosa": "o alojamento e a alimentação são por até {{negrito|2 meses}}, não 1 ano (art. 25, II)."
              },
              {
                "letra": "c",
                "texto": "O serviço de assistência social deve colaborar com o egresso para a obtenção de trabalho",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Considera-se egresso para os efeitos da Lei de Execução Penal, o liberado definitivo, pelo prazo de 1 (um) ano a contar da saída do estabelecimento",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Considera-se egresso para os efeitos da Lei de Execução Penal, o liberado condicional, durante o período de prova",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} sobre a assistência ao egresso.",
            "porquePorAlternativa": {
              "a": "Correta — a assistência consiste na {{negrito|orientação e apoio para reintegrá-lo à vida em liberdade}} (art. 25, I) —, por isso não é a resposta",
              "b": "Incorreta — é a resposta: o alojamento e a alimentação são por até {{negrito|2 meses}}, não 1 ano (art. 25, II)",
              "c": "Correta — o serviço de assistência social {{negrito|colaborará com o egresso para a obtenção de trabalho}} (art. 27) —, por isso não é a resposta",
              "d": "Correta — considera-se egresso o liberado definitivo, pelo prazo de {{negrito|1 ano}} a contar da saída do estabelecimento (art. 26, I) —, por isso não é a resposta",
              "e": "Correta — considera-se egresso o liberado condicional, {{negrito|durante o período de prova}} (art. 26, II) —, por isso não é a resposta."
            }
          },
          {
            "id": "Q49-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei 7.210/1984, art. 25, I, diz que a assistência ao egresso consiste na {{negrito|orientação e apoio para reintegrá-lo à vida em liberdade}}. Sobre o conteúdo da assistência ao egresso, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A assistência ao egresso consiste na orientação e apoio para reintegrá-lo à vida em liberdade",
                "correta": true,
                "glosa": "a assistência consiste na {{negrito|orientação e apoio para reintegrá-lo à vida em liberdade}} (art. 25, I)."
              },
              {
                "letra": "b",
                "texto": "A assistência ao egresso consiste na concessão, se necessário, de alojamento e alimentação, em estabelecimento adequado, pelo prazo de até 1 (um) ano",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O serviço de assistência social deve colaborar com o egresso para a obtenção de trabalho",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Considera-se egresso para os efeitos da Lei de Execução Penal, o liberado definitivo, pelo prazo de 1 (um) ano a contar da saída do estabelecimento",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Considera-se egresso para os efeitos da Lei de Execução Penal, o liberado condicional, durante o período de prova",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 25, I}} (orientação e apoio).",
            "porquePorAlternativa": {
              "a": "Certa — a assistência ao egresso consiste na {{negrito|orientação e apoio para reintegrá-lo à vida em liberdade}} (art. 25, I)",
              "b": "Errada — o alojamento e a alimentação são por até {{negrito|2 meses}}, não 1 ano (art. 25, II) —, e não é a regra do art. 25, I",
              "c": "Correta em si — o serviço de assistência social colaborará com o egresso para a obtenção de trabalho (art. 27) —, mas não é a regra do art. 25, I",
              "d": "Correta em si — o liberado definitivo é egresso por 1 ano (art. 26, I) —, mas não é a regra do art. 25, I",
              "e": "Correta em si — o liberado condicional é egresso durante o período de prova (art. 26, II) —, mas não é a regra do art. 25, I."
            }
          },
          {
            "id": "Q49-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "A Lei 7.210/1984, art. 26, I, considera egresso o {{negrito|liberado definitivo, pelo prazo de 1 ano}} a contar da saída do estabelecimento. Sobre quem é egresso, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A assistência ao egresso consiste na orientação e apoio para reintegrá-lo à vida em liberdade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A assistência ao egresso consiste na concessão, se necessário, de alojamento e alimentação, em estabelecimento adequado, pelo prazo de até 1 (um) ano",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O serviço de assistência social deve colaborar com o egresso para a obtenção de trabalho",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Considera-se egresso para os efeitos da Lei de Execução Penal, o liberado definitivo, pelo prazo de 1 (um) ano a contar da saída do estabelecimento",
                "correta": true,
                "glosa": "considera-se egresso o liberado definitivo, pelo prazo de {{negrito|1 ano}} a contar da saída do estabelecimento (art. 26, I)."
              },
              {
                "letra": "e",
                "texto": "Considera-se egresso para os efeitos da Lei de Execução Penal, o liberado condicional, durante o período de prova",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 26, I}} (liberado definitivo por 1 ano).",
            "porquePorAlternativa": {
              "a": "Correta em si — a assistência consiste na orientação e apoio (art. 25, I) —, mas não é a regra do art. 26, I",
              "b": "Errada — o alojamento e a alimentação são por até {{negrito|2 meses}}, não 1 ano (art. 25, II) —, e não é a regra do art. 26, I",
              "c": "Correta em si — o serviço de assistência social colaborará com o egresso (art. 27) —, mas não é a regra do art. 26, I",
              "d": "Certa — considera-se egresso o liberado definitivo, pelo prazo de {{negrito|1 ano}} a contar da saída do estabelecimento (art. 26, I)",
              "e": "Correta em si — o liberado condicional é egresso durante o período de prova (art. 26, II) —, mas não é a regra do art. 26, I."
            }
          }
        ]
      },
      {
        "id": "V-Q49",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q49, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q49",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que se refere à assistência ao egresso, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A assistência ao egresso consiste na concessão, se necessário, de alojamento e alimentação, em estabelecimento adequado, pelo prazo de até 1 (um) ano.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Considera-se egresso, para os efeitos da Lei de Execução Penal, o liberado definitivo, pelo prazo de 2 (dois) anos a contar da saída do estabelecimento.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "O serviço de assistência social não colaborará com o egresso para a obtenção de trabalho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O trabalho do preso está sujeito à Consolidação das Leis do Trabalho.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "A assistência ao egresso consiste na concessão, se necessário, de alojamento e alimentação, em estabelecimento adequado, pelo prazo de até 2 (dois) meses.",
                "correta": true,
                "glosa": "o alojamento e a alimentação são por até {{negrito|2 meses}}, não 1 ano (art. 25, II)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa {{negrito|correta}} sobre a assistência ao egresso.",
            "porquePorAlternativa": {
              "a": "Errada — o alojamento e a alimentação são por até {{negrito|2 meses}}, não 1 ano (art. 25, II)",
              "b": "Errada — o liberado definitivo é egresso por {{negrito|1 ano}}, não 2 (art. 26, I)",
              "c": "Errada — o serviço de assistência social {{negrito|colaborará}} com o egresso para a obtenção de trabalho (art. 27)",
              "d": "Errada — o trabalho do preso {{negrito|não está sujeito à CLT}} (art. 28, §2º)",
              "e": "Certa — o alojamento e a alimentação são por até {{negrito|2 meses}} (art. 25, II)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 31,
    "titulo": "Improbidade — arts. 9º, 10 e 11 da Lei 8.429/1992",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 8.429/1992",
        "artigo": "Art. 9º",
        "titulo": "Enriquecimento ilícito",
        "texto": "Art. 9º Constitui ato de improbidade administrativa importando em enriquecimento ilícito auferir, mediante a prática de ato doloso, qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo, de mandato, de função, de emprego ou de atividade nas entidades referidas no art. 1º desta Lei, e notadamente:",
        "chaves": "{{negrito|art. 9º = enriquecimento ilícito}} — auferir vantagem patrimonial indevida em razão do cargo."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "Art. 10",
        "titulo": "Lesão ao erário",
        "texto": "Art. 10. Constitui ato de improbidade administrativa que causa lesão ao erário qualquer ação ou omissão dolosa, que enseje, efetiva e comprovadamente, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades referidas no art. 1º desta Lei, e notadamente:\nV - permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado;\nVI - realizar operação financeira sem observância das normas legais e regulamentares ou aceitar garantia insuficiente ou inidônea;\nVIII - frustrar a licitude de processo licitatório ou de processo seletivo para celebração de parcerias com entidades sem fins lucrativos, ou dispensá-los indevidamente, acarretando perda patrimonial efetiva;\nXII - permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente;",
        "chaves": "{{negrito|art. 10 = lesão ao erário}} — aquisição por preço superior ao de mercado (V); operação financeira sem observância das normas (VI); frustrar a licitude de licitação, com perda patrimonial efetiva (VIII); {{negrito|permitir que terceiro se enriqueça ilicitamente (XII)}} — a pegadinha: parece enriquecimento ilícito (art. 9º), mas está listado no art. 10, como lesão ao erário."
      },
      {
        "lei": "Lei 8.429/1992",
        "artigo": "Art. 11, VII",
        "titulo": "Atos contra os princípios",
        "texto": "Art. 11. Constitui ato de improbidade administrativa que atenta contra os princípios da administração pública a ação ou omissão dolosa que viole os deveres de honestidade, de imparcialidade e de legalidade, caracterizada por uma das seguintes condutas:\nVII - revelar ou permitir que chegue ao conhecimento de terceiro, antes da respectiva divulgação oficial, teor de medida política ou econômica capaz de afetar o preço de mercadoria, bem ou serviço.",
        "chaves": "{{negrito|art. 11, VII = revelar teor de medida política ou econômica ANTES da divulgação oficial}} — ato contra os princípios."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Art. 9º enriquece, art. 10 lesa o erário, art. 11 fere princípios; revelar teor de medida antes da divulgação oficial é art. 11, VII."
      }
    ],
    "insight": "Se cobrou {{negrito|ato contra os princípios}} → {{negrito|revelar teor de medida antes da divulgação oficial, art. 11, VII}} (Q50, D). Se cobrou {{negrito|lesão ao erário}} → {{negrito|permitir aquisição por preço superior ao de mercado, art. 10, V}} (V-Q50, C). Como descobrir: pergunte primeiro 'qual artigo a banca quer?' — {{negrito|art. 9º enriquece, art. 10 lesa o erário, art. 11 fere princípios}} — depois confira o {{negrito|'antes'}} da divulgação oficial. {{negrito|Atenção à pegadinha da (b):}} 'permitir que terceiro se enriqueça ilicitamente' parece art. 9º (enriquecimento), mas é {{negrito|art. 10, XII (lesão ao erário)}}.",
    "questoes": [
      {
        "id": "Q50",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q95 — Qconcursos Q1960245; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q50",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Constitui ato de improbidade administrativa que atenta contra os princípios da administração pública:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "realizar operação financeira sem observância das normas legais e regulamentares ou aceitar garantia insuficiente ou inidônea",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "frustrar a licitude de processo licitatório ou de processo seletivo para celebração de parcerias com entidades sem fins lucrativos, ou dispensá-los indevidamente, acarretando perda patrimonial efetiva",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "revelar ou permitir que chegue ao conhecimento de terceiro, antes da respectiva divulgação oficial, teor de medida política ou econômica capaz de afetar o preço de mercadoria, bem ou serviço",
                "correta": true,
                "glosa": "revelar teor de medida política ou econômica {{negrito|antes da divulgação oficial}} é ato contra os princípios (art. 11, VII)."
              },
              {
                "letra": "e",
                "texto": "permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o ato que {{negrito|atenta contra os princípios}} da administração pública (art. 11).",
            "porquePorAlternativa": {
              "a": "Errada — realizar operação financeira sem observância das normas ou aceitar garantia insuficiente ou inidônea é {{negrito|lesão ao erário}} (art. 10, VI), não ato contra os princípios",
              "b": "Errada — permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente é {{negrito|lesão ao erário}} (art. 10, XII), não ato contra os princípios — a pegadinha: parece enriquecimento ilícito (art. 9º), mas está listado no art. 10",
              "c": "Errada — frustrar a licitude de licitação, acarretando perda patrimonial efetiva, é {{negrito|lesão ao erário}} (art. 10, VIII), não ato contra os princípios",
              "d": "Certa — revelar ou permitir que chegue ao conhecimento de terceiro, {{negrito|antes da respectiva divulgação oficial}}, teor de medida política ou econômica capaz de afetar o preço de mercadoria, bem ou serviço é ato contra os princípios (art. 11, VII)",
              "e": "Errada — permitir aquisição por preço superior ao de mercado é {{negrito|lesão ao erário}} (art. 10, V), não ato contra os princípios."
            }
          },
          {
            "id": "Q50-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um agente público permitiu que terceiro se enriquecesse ilicitamente, causando lesão ao erário. A Lei 8.429/1992, art. 10, XII, inclui essa conduta entre os atos que causam lesão ao erário. Constitui ato de improbidade administrativa que {{negrito|causa lesão ao erário}}: assinale a alternativa que apresenta a conduta de {{negrito|permitir que terceiro se enriqueça ilicitamente}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "realizar operação financeira sem observância das normas legais e regulamentares ou aceitar garantia insuficiente ou inidônea",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente",
                "correta": true,
                "glosa": "permitir que terceiro {{negrito|se enriqueça ilicitamente}} é {{negrito|lesão ao erário (art. 10, XII)}} — não é enriquecimento ilícito (art. 9º)."
              },
              {
                "letra": "c",
                "texto": "frustrar a licitude de processo licitatório ou de processo seletivo para celebração de parcerias com entidades sem fins lucrativos, ou dispensá-los indevidamente, acarretando perda patrimonial efetiva",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "revelar ou permitir que chegue ao conhecimento de terceiro, antes da respectiva divulgação oficial, teor de medida política ou econômica capaz de afetar o preço de mercadoria, bem ou serviço",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a conduta que {{negrito|causa lesão ao erário}} (art. 10) — permitir que terceiro se enriqueça ilicitamente.",
            "porquePorAlternativa": {
              "a": "Errada — realizar operação financeira sem observância das normas é lesão ao erário (art. 10, VI), mas não é a conduta pedida",
              "b": "Certa — permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente é {{negrito|lesão ao erário (art. 10, XII)}}",
              "c": "Errada — frustrar a licitude de licitação é lesão ao erário (art. 10, VIII), mas não é a conduta pedida",
              "d": "Errada — revelar teor de medida antes da divulgação oficial é ato contra os {{negrito|princípios}} (art. 11, VII), não lesão ao erário",
              "e": "Errada — permitir aquisição por preço superior ao de mercado é lesão ao erário (art. 10, V), mas não é a conduta pedida."
            }
          },
          {
            "id": "Q50-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Um agente público permitiu a aquisição de um bem por {{negrito|preço superior ao de mercado}}. A Lei 8.429/1992, art. 10, V, inclui essa conduta entre os atos que causam lesão ao erário. Constitui ato de improbidade administrativa que {{negrito|causa lesão ao erário}}: assinale a alternativa que apresenta a conduta de {{negrito|permitir aquisição por preço superior ao de mercado}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "realizar operação financeira sem observância das normas legais e regulamentares ou aceitar garantia insuficiente ou inidônea",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "frustrar a licitude de processo licitatório ou de processo seletivo para celebração de parcerias com entidades sem fins lucrativos, ou dispensá-los indevidamente, acarretando perda patrimonial efetiva",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "revelar ou permitir que chegue ao conhecimento de terceiro, antes da respectiva divulgação oficial, teor de medida política ou econômica capaz de afetar o preço de mercadoria, bem ou serviço",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado",
                "correta": true,
                "glosa": "permitir aquisição por preço superior ao de mercado é {{negrito|lesão ao erário (art. 10, V)}}."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a conduta que {{negrito|causa lesão ao erário}} (art. 10) — permitir aquisição por preço superior ao de mercado.",
            "porquePorAlternativa": {
              "a": "Errada — realizar operação financeira sem observância das normas é lesão ao erário (art. 10, VI), mas não é a conduta pedida",
              "b": "Errada — permitir que terceiro se enriqueça ilicitamente é lesão ao erário (art. 10, XII), mas não é a conduta pedida",
              "c": "Errada — frustrar a licitude de licitação é lesão ao erário (art. 10, VIII), mas não é a conduta pedida",
              "d": "Errada — revelar teor de medida antes da divulgação oficial é ato contra os {{negrito|princípios}} (art. 11, VII), não lesão ao erário",
              "e": "Certa — permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por {{negrito|preço superior ao de mercado}} é {{negrito|lesão ao erário (art. 10, V)}}."
            }
          }
        ]
      },
      {
        "id": "V-Q50",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q50, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q50",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Constitui ato de improbidade administrativa que causa lesão ao erário:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "revelar ou permitir que chegue ao conhecimento de terceiro, antes da respectiva divulgação oficial, teor de medida política ou econômica capaz de afetar o preço de mercadoria, bem ou serviço",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado",
                "correta": true,
                "glosa": "permitir aquisição por preço superior ao de mercado é {{negrito|lesão ao erário (art. 10, V)}}."
              },
              {
                "letra": "d",
                "texto": "frustrar a licitude de processo licitatório, sem acarretar perda patrimonial efetiva",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "revelar teor de medida política ou econômica após a respectiva divulgação oficial",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a conduta que {{negrito|causa lesão ao erário}} (art. 10).",
            "porquePorAlternativa": {
              "a": "Errada — revelar teor de medida {{negrito|antes}} da divulgação oficial é ato contra os {{negrito|princípios}} (art. 11, VII), não lesão ao erário",
              "b": "Errada — permitir que terceiro se enriqueça ilicitamente é lesão ao erário ({{negrito|art. 10, XII}}), mas não é a conduta pedida (aquisição por preço superior ao de mercado) — e não é enriquecimento ilícito (art. 9º)",
              "c": "Certa — permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por {{negrito|preço superior ao de mercado}} é {{negrito|lesão ao erário (art. 10, V)}}",
              "d": "Errada — o art. 10, VIII exige {{negrito|perda patrimonial efetiva}}; \"sem acarretar perda\" torna a afirmativa falsa",
              "e": "Errada — o art. 11, VII exige \"{{negrito|antes}} da respectiva divulgação oficial\"; \"após a divulgação\" torna a afirmativa falsa."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 32,
    "titulo": "Lei 12.209/2011 — Processo administrativo",
    "bloco": "Bloco 5",
    "materia": "Legislação Estadual",
    "leitura": [
      {
        "lei": "Lei 12.209/2011",
        "artigo": "art. 2º",
        "titulo": "Definições",
        "texto": "Art. 2º Para os fins desta Lei, considera-se:\nI - órgão: a unidade de atuação integrante da estrutura da Administração direta ou indireta;\nII - entidade: a unidade de atuação dotada de personalidade jurídica;\nIII - autoridade: o servidor ou agente público dotado de poder de decisão;\nIV - procedimento administrativo: a sucessão ordenada de atos e formalidades tendentes à formação e manifestação da vontade da Administração Pública ou à sua execução;\nV - processo administrativo: a relação jurídica que se traduz em procedimento qualificado pelo contraditório e ampla defesa.",
        "chaves": "órgão = unidade de atuação da Administração direta ou indireta; entidade = unidade dotada de personalidade jurídica; autoridade = servidor ou agente público dotado de poder de decisão; procedimento = sucessão ordenada de atos e formalidades; processo = relação jurídica, procedimento qualificado pelo contraditório e ampla defesa."
      },
      {
        "lei": "Lei 12.209/2011",
        "artigo": "art. 3º",
        "titulo": "Princípios (caput, §§ 1º, 2º e 7º)",
        "texto": "Art. 3º A Administração Pública obedecerá aos princípios da legalidade, impessoalidade, moralidade, publicidade, eficiência, celeridade, razoabilidade, proporcionalidade, motivação, devido processo legal e ampla defesa, segurança jurídica, oficialidade, verdade material, gratuidade e, quando cabível, da instrumentalidade das formas.\n§ 1º Somente a lei pode condicionar o exercício de direito, impor dever, prever infração ou prescrever sanção.\n§ 2º A Administração respeitará padrões éticos de probidade, decoro e boa-fé, procedendo, na relação com os administrados, com lealdade, correção e coerência, sem abuso das prerrogativas especiais que lhe são reconhecidas.\n§ 7º A norma administrativa será interpretada da forma que melhor garanta o atendimento ao fim público a que se dirige, sendo vedada a aplicação retroativa de nova interpretação para os atos já publicados.",
        "chaves": "§ 1º — somente a lei pode condicionar o exercício de direito, impor dever, prever infração ou prescrever sanção. § 2º — padrões éticos de probidade, decoro e boa-fé; lealdade, correção e coerência, sem abuso das prerrogativas especiais. § 7º — interpretação da norma: {{negrito|vedada a aplicação retroativa}} de nova interpretação para os atos já publicados."
      },
      {
        "lei": "Lei 12.209/2011",
        "artigo": "art. 7º",
        "titulo": "Prioridade de tramitação",
        "texto": "Art. 7º É assegurada, em qualquer instância, prioridade da tramitação dos processos administrativos e na execução dos atos e diligências em que o postulante ou interveniente for:\nI - pessoa com idade igual ou superior a sessenta anos, na forma definida em regulamento;\nII - pessoa portadora de necessidades especiais ou de doença grave, na forma definida em regulamento.",
        "chaves": "prioridade para quem tem {{negrito|60 anos ou mais}} (não 55); pessoa com necessidades especiais ou doença grave."
      },
      {
        "lei": "Lei 12.209/2011",
        "artigo": "art. 9º, § 2º",
        "titulo": "Intervenção de terceiro",
        "texto": "Art. 9º, § 2º A intervenção de terceiro no processo dependerá de decisão da autoridade competente, quando comprovado o interesse.",
        "chaves": "a intervenção de terceiro {{negrito|depende de decisão}} da autoridade competente, quando {{negrito|comprovado o interesse}}."
      },
      {
        "lei": "Lei 12.209/2011",
        "artigo": "art. 10",
        "titulo": "Forma dos atos; reconhecimento de firma",
        "texto": "Art. 10 Os atos do processo administrativo não dependem de forma determinada, senão quando a lei exigir, podendo ser utilizados modelos padronizados pela Administração.\n§ 2º Salvo em caso de imposição legal, o reconhecimento de firma somente será exigido quando houver dúvida a respeito da autenticidade.",
        "chaves": "atos {{negrito|sem forma determinada}}, senão quando a lei exigir; modelos padronizados podem ser usados. Reconhecimento de firma só quando houver {{negrito|dúvida a respeito da autenticidade}} (salvo imposição legal)."
      },
      {
        "lei": "Lei 12.209/2011",
        "artigo": "art. 12",
        "titulo": "Prazo",
        "texto": "Art. 12 Inexistindo disposição específica, os atos da autoridade competente e dos administrados, que participem do processo, devem ser praticados no prazo de 10 (dez) dias.\nParágrafo único O prazo previsto neste artigo poderá ser prorrogado, mediante comprovada justificação.",
        "chaves": "inexistindo disposição específica, o prazo é de {{negrito|10 (dez) dias}} — não 15. Pode ser prorrogado, mediante comprovada justificação."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Vedada a aplicação retroativa de nova interpretação; atos sem forma determinada; prazo de 10 dias e prioridade a quem tem 60 anos ou mais."
      }
    ],
    "insight": "Se cobrou os princípios do processo (art. 3º) → resposta é V-V-F: a troca é '{{negrito|admitindo-se a aplicação retroativa}}' por '{{negrito|sendo vedada a aplicação retroativa}}' (Q51, B). Se cobrou a alternativa correta sobre o processo → resposta é E: {{negrito|atos sem forma determinada}} (Q52, E). Como descobrir: no art. 3º, § 7º, procure '{{negrito|vedada a aplicação retroativa}}'; no art. 10, procure '{{negrito|não dependem de forma determinada}}'. Os números que a banca troca: {{negrito|10 dias}} (não 15), {{negrito|60 anos}} (não 55).",
    "questoes": [
      {
        "id": "Q51",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q37; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q51",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A Lei Estadual nº 12.209 de 20 de abril de 2011, dispõe sobre o processo administrativo no âmbito da Administração direta e das entidades da Administração indireta, regidas pelo regime de direito público, do Estado da Bahia. Sobre o disposto na lei, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Somente a lei pode condicionar o exercício de direito, impor dever, prever infração ou prescrever sanção.}}\n{{negrito|(V) A Administração respeitará padrões éticos de probidade, decoro e boa-fé, procedendo, na relação com os administrados, com lealdade, correção e coerência, sem abuso das prerrogativas especiais que lhe são reconhecidas.}}\n(F) A norma administrativa será interpretada da forma que melhor garanta o atendimento ao fim público a que se dirige, {{negrito|admitindo-se a aplicação retroativa}} de nova interpretação para os atos já publicados.\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": true,
                "glosa": "a 3ª é falsa: a aplicação retroativa de nova interpretação é {{negrito|vedada}} (art. 3º, § 7º)."
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a sequência correta — a resposta tem de reproduzir o valor de cada afirmativa na lei (art. 3º, §§ 1º, 2º e 7º).",
            "porquePorAlternativa": {
              "a": "Errada — a 3ª afirmativa é falsa (a aplicação retroativa de nova interpretação é {{negrito|vedada}} — art. 3º, § 7º)",
              "b": "Certa — a 1ª é verdadeira (somente a lei — art. 3º, § 1º), a 2ª é verdadeira (padrões éticos, sem abuso das prerrogativas — art. 3º, § 2º) e a 3ª é falsa ({{negrito|vedada}} a aplicação retroativa — art. 3º, § 7º)",
              "c": "Errada — a 2ª afirmativa é verdadeira (art. 3º, § 2º) e a 3ª é falsa (art. 3º, § 7º)",
              "d": "Errada — a 1ª e a 2ª afirmativas são verdadeiras (art. 3º, §§ 1º e 2º)",
              "e": "Errada — a 1ª afirmativa é verdadeira (art. 3º, § 1º) e a 3ª é falsa (art. 3º, § 7º)."
            }
          },
          {
            "id": "Q51-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei Estadual nº 12.209 de 20 de abril de 2011, dispõe sobre o processo administrativo no âmbito da Administração direta e das entidades da Administração indireta, regidas pelo regime de direito público, do Estado da Bahia. Sobre o disposto na lei, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Somente a lei pode condicionar o exercício de direito, impor dever, prever infração ou prescrever sanção.}}\n{{negrito|(V) A Administração respeitará padrões éticos de probidade, decoro e boa-fé, procedendo, na relação com os administrados, com lealdade, correção e coerência, sem abuso das prerrogativas especiais que lhe são reconhecidas.}}\n{{negrito|(V) A norma administrativa será interpretada da forma que melhor garanta o atendimento ao fim público a que se dirige, sendo vedada a aplicação retroativa de nova interpretação para os atos já publicados.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": true,
                "glosa": "a 3ª é verdadeira: a aplicação retroativa de nova interpretação é {{negrito|vedada}} (art. 3º, § 7º)."
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a sequência correta — a resposta tem de reproduzir o valor de cada afirmativa na lei (art. 3º, §§ 1º, 2º e 7º).",
            "porquePorAlternativa": {
              "a": "Certa — as três afirmativas são verdadeiras: 1ª (somente a lei — art. 3º, § 1º), 2ª (padrões éticos, sem abuso — art. 3º, § 2º) e 3ª ({{negrito|vedada}} a aplicação retroativa — art. 3º, § 7º)",
              "b": "Errada — a 3ª afirmativa é verdadeira (art. 3º, § 7º)",
              "c": "Errada — a 2ª e a 3ª afirmativas são verdadeiras (art. 3º, §§ 2º e 7º)",
              "d": "Errada — as três afirmativas são verdadeiras (art. 3º, §§ 1º, 2º e 7º)",
              "e": "Errada — a 1ª e a 3ª afirmativas são verdadeiras (art. 3º, §§ 1º e 7º)."
            }
          },
          {
            "id": "Q51-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A Lei Estadual nº 12.209 de 20 de abril de 2011, dispõe sobre o processo administrativo no âmbito da Administração direta e das entidades da Administração indireta, regidas pelo regime de direito público, do Estado da Bahia. Sobre o disposto na lei, analise as afirmativas abaixo e dê valores de Verdadeiro (V) ou Falso (F).\n{{negrito|(V) Somente a lei pode condicionar o exercício de direito, impor dever, prever infração ou prescrever sanção.}}\n(F) A Administração respeitará padrões éticos de probidade, decoro e boa-fé, procedendo, na relação com os administrados, com lealdade, correção e coerência, {{negrito|com abuso}} das prerrogativas especiais que lhe são reconhecidas.\n{{negrito|(V) A norma administrativa será interpretada da forma que melhor garanta o atendimento ao fim público a que se dirige, sendo vedada a aplicação retroativa de nova interpretação para os atos já publicados.}}\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "V - V - V",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "V - V - F",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "V - F - V",
                "correta": true,
                "glosa": "a 2ª é falsa: a Administração procede {{negrito|sem abuso}} das prerrogativas especiais (art. 3º, § 2º)."
              },
              {
                "letra": "d",
                "texto": "F - F - V",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "F - V - F",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a sequência correta — a resposta tem de reproduzir o valor de cada afirmativa na lei (art. 3º, §§ 1º, 2º e 7º).",
            "porquePorAlternativa": {
              "a": "Errada — a 2ª afirmativa é falsa (a Administração procede {{negrito|sem abuso}} das prerrogativas — art. 3º, § 2º)",
              "b": "Errada — a 2ª afirmativa é falsa (art. 3º, § 2º) e a 3ª é verdadeira ({{negrito|vedada}} a aplicação retroativa — art. 3º, § 7º)",
              "c": "Certa — a 1ª é verdadeira (somente a lei — art. 3º, § 1º), a 2ª é falsa ({{negrito|sem abuso}} das prerrogativas — art. 3º, § 2º) e a 3ª é verdadeira (art. 3º, § 7º)",
              "d": "Errada — a 1ª afirmativa é verdadeira (art. 3º, § 1º)",
              "e": "Errada — a 1ª e a 3ª afirmativas são verdadeiras (art. 3º, §§ 1º e 7º) e a 2ª é falsa (art. 3º, § 2º)."
            }
          }
        ]
      },
      {
        "id": "Q52",
        "forma": "B",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q38; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q52",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No que se refere às disposições legais sobre o processo administrativo no Estado da Bahia (Lei Estadual nº 12.209/2011), assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Inexistindo disposição específica, os atos da autoridade competente e dos administrados, que participem do processo, devem ser praticados no prazo de 15 (quinze) dias",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "É assegurada a prioridade de tramitação se o postulante ou interveniente for maior que cinquenta e cinco anos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A intervenção de terceiro no processo independe de decisão da autoridade competente ou da comprovação de interesse",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Em observância ao princípio da formalidade adequada, o reconhecimento de firma será exigido de todos os documentos",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os atos do processo administrativo não dependem de forma determinada, senão quando a lei exigir, podendo ser utilizados modelos padronizados pela Administração",
                "correta": true,
                "glosa": "atos sem forma determinada: a forma só é exigida quando a lei exigir (art. 10)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa correta — a resposta tem de reproduzir a lei; as demais trazem um elemento trocado.",
            "porquePorAlternativa": {
              "a": "Errada — o prazo, inexistindo disposição específica, é de {{negrito|10 (dez) dias}}, não 15 (art. 12)",
              "b": "Errada — a prioridade de tramitação é para quem tem {{negrito|60 anos ou mais}}, não 55 (art. 7º, I)",
              "c": "Errada — a intervenção de terceiro {{negrito|depende de decisão}} da autoridade competente, quando {{negrito|comprovado o interesse}} (art. 9º, § 2º)",
              "d": "Errada — o reconhecimento de firma só é exigido quando houver {{negrito|dúvida a respeito da autenticidade}} (art. 10, § 2º), não de todos os documentos",
              "e": "Certa — os atos do processo administrativo não dependem de forma determinada, senão quando a lei exigir, podendo ser utilizados modelos padronizados (art. 10)."
            }
          },
          {
            "id": "Q52-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei 12.209/2011, art. 12, trata do {{negrito|prazo}} dos atos do processo administrativo, inexistindo disposição específica. Sobre o assunto, assinale a alternativa que apresenta {{negrito|incorretamente}} esse prazo.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Inexistindo disposição específica, os atos da autoridade competente e dos administrados, que participem do processo, devem ser praticados no prazo de 15 (quinze) dias",
                "correta": true,
                "glosa": "o prazo é de {{negrito|10 (dez) dias}}, não 15 (art. 12)."
              },
              {
                "letra": "b",
                "texto": "É assegurada a prioridade de tramitação se o postulante ou interveniente for maior que cinquenta e cinco anos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A intervenção de terceiro no processo independe de decisão da autoridade competente ou da comprovação de interesse",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Em observância ao princípio da formalidade adequada, o reconhecimento de firma será exigido de todos os documentos",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os atos do processo administrativo não dependem de forma determinada, senão quando a lei exigir, podendo ser utilizados modelos padronizados pela Administração",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando desta variante pede a alternativa que apresenta {{negrito|incorretamente}} o prazo do art. 12 — a resposta tem de ser a afirmação errada sobre o prazo; as demais são afirmações erradas sobre outros assuntos, não sobre o prazo.",
            "porquePorAlternativa": {
              "a": "Certa — o prazo é de {{negrito|10 (dez) dias}}, não 15 (art. 12)",
              "b": "Errada — trata da prioridade de tramitação (art. 7º, I: 60 anos ou mais, não 55), não do prazo do art. 12",
              "c": "Errada — trata da intervenção de terceiro (art. 9º, § 2º: depende de decisão e de comprovação de interesse), não do prazo do art. 12",
              "d": "Errada — trata do reconhecimento de firma (art. 10, § 2º: só quando houver dúvida sobre a autenticidade), não do prazo do art. 12",
              "e": "Errada — trata da forma dos atos (art. 10: não dependem de forma determinada), não do prazo do art. 12."
            }
          },
          {
            "id": "Q52-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "A Lei 12.209/2011, art. 7º, trata da {{negrito|prioridade de tramitação}} do processo administrativo. Sobre o assunto, assinale a alternativa que apresenta {{negrito|incorretamente}} a idade para essa prioridade.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Inexistindo disposição específica, os atos da autoridade competente e dos administrados, que participem do processo, devem ser praticados no prazo de 15 (quinze) dias",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "É assegurada a prioridade de tramitação se o postulante ou interveniente for maior que cinquenta e cinco anos",
                "correta": true,
                "glosa": "a prioridade é para quem tem {{negrito|60 anos ou mais}}, não 55 (art. 7º, I)."
              },
              {
                "letra": "c",
                "texto": "A intervenção de terceiro no processo independe de decisão da autoridade competente ou da comprovação de interesse",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Em observância ao princípio da formalidade adequada, o reconhecimento de firma será exigido de todos os documentos",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Os atos do processo administrativo não dependem de forma determinada, senão quando a lei exigir, podendo ser utilizados modelos padronizados pela Administração",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando desta variante pede a alternativa que apresenta {{negrito|incorretamente}} a idade da prioridade do art. 7º — a resposta tem de ser a afirmação errada sobre a idade; as demais são afirmações erradas sobre outros assuntos, não sobre a idade.",
            "porquePorAlternativa": {
              "a": "Errada — trata do prazo dos atos (art. 12: 10 dias, não 15), não da idade da prioridade",
              "b": "Certa — a prioridade é para quem tem {{negrito|60 anos ou mais}}, não 55 (art. 7º, I)",
              "c": "Errada — trata da intervenção de terceiro (art. 9º, § 2º: depende de decisão e de comprovação de interesse), não da idade da prioridade",
              "d": "Errada — trata do reconhecimento de firma (art. 10, § 2º: só quando houver dúvida sobre a autenticidade), não da idade da prioridade",
              "e": "Errada — trata da forma dos atos (art. 10: não dependem de forma determinada), não da idade da prioridade."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 33,
    "titulo": "ECA — Medidas de proteção — art. 101",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 8.069/1990 (ECA)",
        "artigo": "Art. 101",
        "titulo": "Medidas de proteção",
        "texto": "Art. 101. Verificada qualquer das hipóteses previstas no art. 98, a autoridade competente poderá determinar, dentre outras, as seguintes medidas:\nI – encaminhamento aos pais ou responsável, mediante termo de responsabilidade;\nII – orientação, apoio e acompanhamento temporários;\nIII – matrícula e freqüência obrigatórias em estabelecimento oficial de ensino fundamental;\nIV – inclusão em serviços e programas oficiais ou comunitários de proteção, apoio e promoção da família, da criança e do adolescente;\nV – requisição de tratamento médico, psicológico ou psiquiátrico, em regime hospitalar ou ambulatorial, extensivo às famílias, se for o caso, especialmente em caso de vitimização em crime contra a dignidade sexual;\nVI – inclusão em programa oficial ou comunitário de auxílio, orientação e tratamento a alcoólatras e toxicômanos;\nVII – acolhimento institucional;\nVIII – inclusão em programa de acolhimento familiar;\nIX – colocação em família substituta.\n§ 1º O acolhimento institucional e o acolhimento familiar são medidas provisórias e excepcionais, utilizáveis como forma de transição para reintegração familiar ou, não sendo esta possível, para colocação em família substituta, não implicando privação de liberdade.",
        "chaves": "medidas de proteção (art. 101): {{negrito|encaminhamento aos pais; orientação, apoio e acompanhamento; matrícula e frequência obrigatórias; inclusão em serviços e programas; requisição de tratamento; inclusão em programa de auxílio; acolhimento institucional; acolhimento familiar; colocação em família substituta}}."
      },
      {
        "lei": "Lei 8.069/1990 (ECA)",
        "artigo": "Art. 112",
        "titulo": "Medidas socioeducativas",
        "texto": "Art. 112. Verificada a prática de ato infracional, a autoridade competente poderá aplicar ao adolescente as seguintes medidas:\nI - advertência;\nII - obrigação de reparar o dano;\nIII - prestação de serviços à comunidade;\nIV - liberdade assistida;\nV - inserção em regime de semi-liberdade;\nVI - internação em estabelecimento educacional;\nVII - qualquer uma das previstas no art. 101, I a VI.",
        "chaves": "medidas socioeducativas (art. 112): {{negrito|advertência, obrigação de reparar o dano, prestação de serviços à comunidade, liberdade assistida, semi-liberdade, internação}}. Não confundir com as medidas de proteção do art. 101 ({{negrito|acolhimento institucional, colocação em família substituta}})."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Acolhimento institucional e família substituta são proteção, art. 101; advertência e obrigação de reparar o dano são socioeducativas, art. 112."
      }
    ],
    "insight": "Se cobrou {{negrito|medidas de proteção}} → {{negrito|acolhimento institucional e colocação em família substituta}} (Q53, E). Se cobrou {{negrito|medidas socioeducativas}} → {{negrito|advertência e obrigação de reparar o dano}} (V-Q53, B). Como descobrir: proteção = art. 101 ({{negrito|acolhimento, família substituta}}); socioeducativa = art. 112 ({{negrito|advertência, reparar o dano, liberdade assistida, internação}}) — a banca mistura as duas listas.",
    "questoes": [
      {
        "id": "Q53",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q92; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q53",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que apresenta modalidades de medidas de proteção aplicáveis à criança, em conformidade com o previsto na Lei nº 8.069/1990 (Estatuto da Criança e do Adolescente).",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Inserção em regime de semi-liberdade e encaminhamento aos pais ou responsável, mediante termo de responsabilidade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Obrigação de reparar o dano e advertência",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Liberdade assistida e internação em estabelecimento educacional",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Prestação de serviços à comunidade e matrícula e frequência obrigatórias em estabelecimento oficial de ensino fundamental",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Acolhimento institucional e colocação em família substituta",
                "correta": true,
                "glosa": "acolhimento institucional e colocação em família substituta são {{negrito|medidas de proteção (ECA, art. 101, VII e IX)}}."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede {{negrito|modalidades de medidas de proteção}} (art. 101).",
            "porquePorAlternativa": {
              "a": "Errada — a inserção em regime de semi-liberdade é {{negrito|medida socioeducativa}} (art. 112, V); o encaminhamento aos pais é proteção (art. 101, I) — a alternativa mistura as duas listas",
              "b": "Errada — obrigação de reparar o dano e advertência são {{negrito|medidas socioeducativas}} (art. 112, II e I), não medidas de proteção",
              "c": "Errada — liberdade assistida e internação são {{negrito|medidas socioeducativas}} (art. 112, IV e VI), não medidas de proteção",
              "d": "Errada — a prestação de serviços à comunidade é {{negrito|medida socioeducativa}} (art. 112, III); a matrícula e frequência obrigatórias é proteção (art. 101, III) — a alternativa mistura as duas listas",
              "e": "Certa — acolhimento institucional e colocação em família substituta são {{negrito|medidas de proteção (ECA, art. 101, VII e IX)}}."
            }
          },
          {
            "id": "Q53-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que apresenta modalidades de {{negrito|medidas socioeducativas}} previstas no ECA (art. 112), dentre elas a advertência e a obrigação de reparar o dano.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Inserção em regime de semi-liberdade e encaminhamento aos pais ou responsável, mediante termo de responsabilidade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Obrigação de reparar o dano e advertência",
                "correta": true,
                "glosa": "advertência e obrigação de reparar o dano são {{negrito|medidas socioeducativas (art. 112, I e II)}}, não medidas de proteção."
              },
              {
                "letra": "c",
                "texto": "Liberdade assistida e internação em estabelecimento educacional",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Prestação de serviços à comunidade e matrícula e frequência obrigatórias em estabelecimento oficial de ensino fundamental",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Acolhimento institucional e colocação em família substituta",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede {{negrito|medidas socioeducativas}} (art. 112) — advertência e obrigação de reparar o dano.",
            "porquePorAlternativa": {
              "a": "Errada — a semi-liberdade é socioeducativa (art. 112, V), mas o encaminhamento aos pais é {{negrito|proteção}} (art. 101, I) — a alternativa mistura as duas listas",
              "b": "Certa — obrigação de reparar o dano e advertência são {{negrito|medidas socioeducativas (art. 112, II e I)}}",
              "c": "Correta em si — liberdade assistida e internação são socioeducativas (art. 112, IV e VI) —, mas não são as pedidas (advertência e reparar o dano)",
              "d": "Errada — a prestação de serviços à comunidade é socioeducativa (art. 112, III), mas a matrícula é {{negrito|proteção}} (art. 101, III) — a alternativa mistura as duas listas",
              "e": "Errada — acolhimento institucional e colocação em família substituta são {{negrito|medidas de proteção}} (art. 101, VII e IX), não socioeducativas."
            }
          },
          {
            "id": "Q53-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que apresenta modalidades de {{negrito|medidas socioeducativas}} previstas no ECA (art. 112), dentre elas a liberdade assistida e a internação em estabelecimento educacional.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Inserção em regime de semi-liberdade e encaminhamento aos pais ou responsável, mediante termo de responsabilidade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Obrigação de reparar o dano e advertência",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Liberdade assistida e internação em estabelecimento educacional",
                "correta": true,
                "glosa": "liberdade assistida e internação são {{negrito|medidas socioeducativas (art. 112, IV e VI)}}, não medidas de proteção."
              },
              {
                "letra": "d",
                "texto": "Prestação de serviços à comunidade e matrícula e frequência obrigatórias em estabelecimento oficial de ensino fundamental",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Acolhimento institucional e colocação em família substituta",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede {{negrito|medidas socioeducativas}} (art. 112) — liberdade assistida e internação.",
            "porquePorAlternativa": {
              "a": "Errada — a semi-liberdade é socioeducativa (art. 112, V), mas o encaminhamento aos pais é {{negrito|proteção}} (art. 101, I) — a alternativa mistura as duas listas",
              "b": "Correta em si — obrigação de reparar o dano e advertência são socioeducativas (art. 112, II e I) —, mas não são as pedidas (liberdade assistida e internação)",
              "c": "Certa — liberdade assistida e internação em estabelecimento educacional são {{negrito|medidas socioeducativas (art. 112, IV e VI)}}",
              "d": "Errada — a prestação de serviços à comunidade é socioeducativa (art. 112, III), mas a matrícula é {{negrito|proteção}} (art. 101, III) — a alternativa mistura as duas listas",
              "e": "Errada — acolhimento institucional e colocação em família substituta são {{negrito|medidas de proteção}} (art. 101, VII e IX), não socioeducativas."
            }
          }
        ]
      },
      {
        "id": "V-Q53",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q53, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q53",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que apresenta modalidades de medidas socioeducativas previstas no ECA, dentre elas a advertência e a obrigação de reparar o dano.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Inserção em regime de semi-liberdade e encaminhamento aos pais ou responsável, mediante termo de responsabilidade",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Obrigação de reparar o dano e advertência",
                "correta": true,
                "glosa": "advertência e obrigação de reparar o dano são {{negrito|medidas socioeducativas (art. 112, I e II)}}, não medidas de proteção (art. 101)."
              },
              {
                "letra": "c",
                "texto": "Liberdade assistida e internação em estabelecimento educacional",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Prestação de serviços à comunidade e matrícula e frequência obrigatórias em estabelecimento oficial de ensino fundamental",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Acolhimento institucional e colocação em família substituta",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede {{negrito|medidas socioeducativas}} (art. 112) — advertência e obrigação de reparar o dano.",
            "porquePorAlternativa": {
              "a": "Errada — a semi-liberdade é socioeducativa (art. 112, V), mas o encaminhamento aos pais é {{negrito|proteção}} (art. 101, I) — a alternativa mistura as duas listas",
              "b": "Certa — advertência e obrigação de reparar o dano são {{negrito|medidas socioeducativas (art. 112, I e II)}}",
              "c": "Correta em si — liberdade assistida e internação são socioeducativas (art. 112, IV e VI) —, mas não são as pedidas (advertência e reparar o dano)",
              "d": "Errada — a prestação de serviços à comunidade é socioeducativa (art. 112, III), mas a matrícula é {{negrito|proteção}} (art. 101, III) — a alternativa mistura as duas listas",
              "e": "Errada — acolhimento institucional e colocação em família substituta são {{negrito|medidas de proteção}} (art. 101, VII e IX), não socioeducativas."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 34,
    "titulo": "DUDH — Liberdade de religião — art. 18",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Declaração Universal dos Direitos Humanos",
        "artigo": "Art. 9º",
        "titulo": "Prisão, detenção e exílio",
        "texto": "Artigo 9º Ninguém pode ser arbitrariamente preso, detido ou exilado.",
        "chaves": "{{negrito|ninguém pode ser arbitrariamente preso, detido ou exilado}}."
      },
      {
        "lei": "Declaração Universal dos Direitos Humanos",
        "artigo": "Art. 18",
        "titulo": "Liberdade de pensamento, consciência e religião",
        "texto": "Artigo 18º Toda a pessoa tem direito à liberdade de pensamento, de consciência e de religião; este direito implica a liberdade de mudar de religião ou de convicção, assim como a liberdade de manifestar a religião ou convicção, sozinho ou em comum, tanto em público como em privado, pelo ensino, pela prática, pelo culto e pelos ritos.",
        "chaves": "o art. 18 {{negrito|INCLUI a liberdade de mudar de religião ou de convicção}} e a liberdade de manifestar a religião, sozinho ou em comum, em público ou em privado, pelo ensino, pela prática, pelo culto e pelos ritos."
      },
      {
        "lei": "Declaração Universal dos Direitos Humanos",
        "artigo": "Art. 19",
        "titulo": "Liberdade de opinião e de expressão",
        "texto": "Artigo 19º Todo o indivíduo tem direito à liberdade de opinião e de expressão, o que implica o direito de não ser inquietado pelas suas opiniões e o de procurar, receber e difundir, sem consideração de fronteiras, informações e ideias por qualquer meio de expressão.",
        "chaves": "liberdade de opinião e expressão inclui {{negrito|não ser inquietado pelas opiniões}} e procurar, receber e difundir informações, sem consideração de fronteiras."
      },
      {
        "lei": "Declaração Universal dos Direitos Humanos",
        "artigo": "Art. 22",
        "titulo": "Segurança social",
        "texto": "Artigo 22º Toda a pessoa, como membro da sociedade, tem direito à segurança social; e pode legitimamente exigir a satisfação dos direitos econômicos, sociais e culturais indispensáveis, graças ao esforço nacional e à cooperação internacional, de harmonia com a organização e os recursos de cada país.",
        "chaves": "toda pessoa tem direito à {{negrito|segurança social}} e aos direitos econômicos, sociais e culturais indispensáveis."
      },
      {
        "lei": "Declaração Universal dos Direitos Humanos",
        "artigo": "Art. 24",
        "titulo": "Repouso e lazeres",
        "texto": "Artigo 24º Toda a pessoa tem direito ao repouso e aos lazeres, especialmente, a uma limitação razoável da duração do trabalho e as férias periódicas pagas.",
        "chaves": "toda pessoa tem direito ao repouso, à limitação razoável do trabalho e às {{negrito|férias periódicas pagas}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Art. 18 inclui mudar de religião; ninguém pode ser arbitrariamente preso, detido ou exilado."
      }
    ],
    "insight": "Se cobrou uma {{negrito|asserção contrária}} à DUDH → a que {{negrito|nega a liberdade de mudar de religião}} (Q54, B). Se cobrou uma {{negrito|asserção conforme ao art. 9º}} → {{negrito|ninguém pode ser arbitrariamente preso, detido ou exilado}} (V-Q54, A). Como descobrir: o art. 18 {{negrito|INCLUI}} mudar de religião — o {{negrito|'não implica'}} é a troca da banca.",
    "questoes": [
      {
        "id": "Q54",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q94; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q54",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa em que se encontra uma asserção contrária às disposições constantes da Declaração Universal dos Direitos Humanos, proclamada pela Resolução nº 217A (III) da Assembleia Geral das Nações Unidas, de 10 de dezembro de 1948.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ninguém pode ser arbitrariamente preso, detido ou exilado",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Toda a pessoa tem direito à liberdade de pensamento, de consciência e de religião; este direito, contudo, não implica a liberdade de mudar de religião ou de convicção, assim como a liberdade de manifestar a religião ou convicção, sozinho ou em comum, tanto em público como em privado, pelo ensino, pela prática, pelo culto e pelos ritos",
                "correta": true,
                "glosa": "o art. 18 da DUDH {{negrito|INCLUI a liberdade de mudar de religião ou de convicção}} — a alternativa diz o contrário."
              },
              {
                "letra": "c",
                "texto": "Todo o indivíduo tem direito à liberdade de opinião e de expressão, o que implica o direito de não ser inquietado pelas suas opiniões e o de procurar, receber e difundir, sem consideração de fronteiras, informações e ideias por qualquer meio de expressão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Toda a pessoa tem direito ao repouso e aos lazeres, especialmente, a uma limitação razoável da duração do trabalho e das férias periódicas pagas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Toda a pessoa, como membro da sociedade, tem direito à segurança social; e pode legitimamente exigir a satisfação dos direitos econômicos, sociais e culturais indispensáveis, graças ao esforço nacional e à cooperação internacional, de harmonia com a organização e os recursos de cada país",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a asserção {{negrito|contrária}} à DUDH.",
            "porquePorAlternativa": {
              "a": "Conforme — ninguém pode ser arbitrariamente preso, detido ou exilado (art. 9º) —, por isso não é a resposta",
              "b": "Contrária — é a resposta: o art. 18 da DUDH {{negrito|INCLUI a liberdade de mudar de religião ou de convicção}} — a alternativa diz \"{{negrito|não implica}}\", o contrário",
              "c": "Conforme — liberdade de opinião e de expressão, sem ser inquietado pelas opiniões (art. 19) —, por isso não é a resposta",
              "d": "Conforme — direito ao repouso e aos lazeres, com férias periódicas pagas (art. 24) —, por isso não é a resposta",
              "e": "Conforme — direito à segurança social e aos direitos econômicos, sociais e culturais (art. 22) —, por isso não é a resposta."
            }
          },
          {
            "id": "Q54-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Sobre a {{negrito|prisão, a detenção e o exílio}}, assinale a alternativa que apresenta uma asserção {{negrito|conforme}} à Declaração Universal dos Direitos Humanos.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ninguém pode ser arbitrariamente preso, detido ou exilado",
                "correta": true,
                "glosa": "ninguém pode ser {{negrito|arbitrariamente preso, detido ou exilado}} (art. 9º da DUDH)."
              },
              {
                "letra": "b",
                "texto": "Toda a pessoa tem direito à liberdade de pensamento, de consciência e de religião; este direito, contudo, não implica a liberdade de mudar de religião ou de convicção, assim como a liberdade de manifestar a religião ou convicção, sozinho ou em comum, tanto em público como em privado, pelo ensino, pela prática, pelo culto e pelos ritos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Todo o indivíduo tem direito à liberdade de opinião e de expressão, o que implica o direito de não ser inquietado pelas suas opiniões e o de procurar, receber e difundir, sem consideração de fronteiras, informações e ideias por qualquer meio de expressão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Toda a pessoa tem direito ao repouso e aos lazeres, especialmente, a uma limitação razoável da duração do trabalho e das férias periódicas pagas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Toda a pessoa, como membro da sociedade, tem direito à segurança social; e pode legitimamente exigir a satisfação dos direitos econômicos, sociais e culturais indispensáveis, graças ao esforço nacional e à cooperação internacional, de harmonia com a organização e os recursos de cada país",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede uma asserção {{negrito|conforme}} à DUDH {{negrito|sobre prisão, detenção e exílio}}.",
            "porquePorAlternativa": {
              "a": "Certa — ninguém pode ser {{negrito|arbitrariamente preso, detido ou exilado}} (art. 9º da DUDH)",
              "b": "Errada — é uma asserção {{negrito|contrária}} à DUDH: o art. 18 {{negrito|inclui}} a liberdade de mudar de religião —, e não é sobre prisão, detenção e exílio",
              "c": "Conforme em si — liberdade de opinião e de expressão (art. 19) —, mas não é sobre prisão, detenção e exílio",
              "d": "Conforme em si — repouso e lazeres (art. 24) —, mas não é sobre prisão, detenção e exílio",
              "e": "Conforme em si — segurança social (art. 22) —, mas não é sobre prisão, detenção e exílio."
            }
          },
          {
            "id": "Q54-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Sobre a {{negrito|liberdade de opinião e de expressão}}, assinale a alternativa que apresenta uma asserção {{negrito|conforme}} à Declaração Universal dos Direitos Humanos.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ninguém pode ser arbitrariamente preso, detido ou exilado",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Toda a pessoa tem direito à liberdade de pensamento, de consciência e de religião; este direito, contudo, não implica a liberdade de mudar de religião ou de convicção, assim como a liberdade de manifestar a religião ou convicção, sozinho ou em comum, tanto em público como em privado, pelo ensino, pela prática, pelo culto e pelos ritos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Todo o indivíduo tem direito à liberdade de opinião e de expressão, o que implica o direito de não ser inquietado pelas suas opiniões e o de procurar, receber e difundir, sem consideração de fronteiras, informações e ideias por qualquer meio de expressão",
                "correta": true,
                "glosa": "a liberdade de opinião e expressão inclui {{negrito|não ser inquietado pelas opiniões}} e procurar, receber e difundir informações (art. 19 da DUDH)."
              },
              {
                "letra": "d",
                "texto": "Toda a pessoa tem direito ao repouso e aos lazeres, especialmente, a uma limitação razoável da duração do trabalho e das férias periódicas pagas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Toda a pessoa, como membro da sociedade, tem direito à segurança social; e pode legitimamente exigir a satisfação dos direitos econômicos, sociais e culturais indispensáveis, graças ao esforço nacional e à cooperação internacional, de harmonia com a organização e os recursos de cada país",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede uma asserção {{negrito|conforme}} à DUDH {{negrito|sobre liberdade de opinião e de expressão}}.",
            "porquePorAlternativa": {
              "a": "Conforme em si — ninguém pode ser arbitrariamente preso, detido ou exilado (art. 9º) —, mas não é sobre liberdade de opinião e de expressão",
              "b": "Errada — é uma asserção {{negrito|contrária}} à DUDH: o art. 18 {{negrito|inclui}} a liberdade de mudar de religião —, e não é sobre liberdade de opinião e de expressão",
              "c": "Certa — todo indivíduo tem direito à liberdade de opinião e de expressão, o que implica o direito de {{negrito|não ser inquietado pelas suas opiniões}} e o de procurar, receber e difundir informações (art. 19 da DUDH)",
              "d": "Conforme em si — repouso e lazeres (art. 24) —, mas não é sobre liberdade de opinião e de expressão",
              "e": "Conforme em si — segurança social (art. 22) —, mas não é sobre liberdade de opinião e de expressão."
            }
          }
        ]
      },
      {
        "id": "V-Q54",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q54, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q54",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que apresenta uma asserção conforme ao art. 9º da Declaração Universal dos Direitos Humanos.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Ninguém pode ser arbitrariamente preso, detido ou exilado",
                "correta": true,
                "glosa": "ninguém pode ser {{negrito|arbitrariamente preso, detido ou exilado}} (art. 9º da DUDH)."
              },
              {
                "letra": "b",
                "texto": "Toda a pessoa tem direito à liberdade de pensamento, de consciência e de religião; este direito, contudo, não implica a liberdade de mudar de religião ou de convicção, assim como a liberdade de manifestar a religião ou convicção, sozinho ou em comum, tanto em público como em privado, pelo ensino, pela prática, pelo culto e pelos ritos",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Todo o indivíduo tem direito à liberdade de opinião e de expressão, o que implica o direito de não ser inquietado pelas suas opiniões e o de procurar, receber e difundir, sem consideração de fronteiras, informações e ideias por qualquer meio de expressão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Toda a pessoa tem direito ao repouso e aos lazeres, especialmente, a uma limitação razoável da duração do trabalho e das férias periódicas pagas",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Toda a pessoa, como membro da sociedade, tem direito à segurança social; e pode legitimamente exigir a satisfação dos direitos econômicos, sociais e culturais indispensáveis, graças ao esforço nacional e à cooperação internacional, de harmonia com a organização e os recursos de cada país",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede uma asserção {{negrito|conforme ao art. 9º}} da DUDH.",
            "porquePorAlternativa": {
              "a": "Certa — ninguém pode ser {{negrito|arbitrariamente preso, detido ou exilado}} (art. 9º da DUDH)",
              "b": "Errada — é uma asserção {{negrito|contrária}} à DUDH: o art. 18 {{negrito|inclui}} a liberdade de mudar de religião",
              "c": "Conforme em si — liberdade de opinião e de expressão (art. 19) —, mas não é o art. 9º",
              "d": "Conforme em si — repouso e lazeres (art. 24) —, mas não é o art. 9º",
              "e": "Conforme em si — segurança social (art. 22) —, mas não é o art. 9º."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 35,
    "titulo": "LEP — Trabalho do preso — art. 28, §2º",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 7.210/1984 (LEP)",
        "artigo": "Art. 28",
        "titulo": "Trabalho do preso: finalidade e CLT",
        "texto": "Art. 28. O trabalho do condenado, como dever social e condição de dignidade humana, terá finalidade educativa e produtiva.\n§ 2º O trabalho do preso não está sujeito ao regime da Consolidação das Leis do Trabalho.",
        "chaves": "o trabalho do condenado é {{negrito|dever social e condição de dignidade humana}}, com finalidade {{negrito|educativa e produtiva}}; o trabalho do preso {{negrito|não está sujeito à CLT}}."
      },
      {
        "lei": "Lei 7.210/1984 (LEP)",
        "artigo": "Art. 29",
        "titulo": "Remuneração do trabalho do preso",
        "texto": "Art. 29. O trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a três quartos do salário mínimo.",
        "chaves": "o trabalho do preso é remunerado, não podendo ser inferior a {{negrito|3/4 do salário-mínimo}}."
      },
      {
        "lei": "Lei 7.210/1984 (LEP)",
        "artigo": "Art. 30",
        "titulo": "Prestação de serviço à comunidade",
        "texto": "Art. 30. As tarefas executadas como prestação de serviço à comunidade não serão remuneradas.",
        "chaves": "as tarefas de prestação de serviço à comunidade {{negrito|não serão remuneradas}}."
      },
      {
        "lei": "Lei 7.210/1984 (LEP)",
        "artigo": "Art. 31",
        "titulo": "Obrigação de trabalhar",
        "texto": "Art. 31. O condenado à pena privativa de liberdade está obrigado ao trabalho na medida de suas aptidões e capacidade.",
        "chaves": "o condenado à pena privativa de liberdade está {{negrito|obrigado ao trabalho}}, na medida de suas aptidões e capacidade."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O trabalho do preso não está sujeito à CLT e a remuneração não pode ser inferior a 3/4 do salário-mínimo."
      }
    ],
    "insight": "Se cobrou a {{negrito|incorreta}} sobre o trabalho do preso → {{negrito|'está sujeito à CLT'}} (Q55, D). Se cobrou a {{negrito|remuneração}} → não pode ser inferior a {{negrito|3/4 do salário-mínimo}} (V-Q55, A). Como descobrir: o trabalho do preso {{negrito|NÃO está sujeito à CLT}} (art. 28, §2º) — o {{negrito|'está sujeito'}} é a troca da banca.",
    "questoes": [
      {
        "id": "Q55",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q96; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q55",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que se refere às disposições da Lei nº 7.210/1984 e suas alterações (Lei de Execução Penal), assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a 3/4 (três quartos) do salário-mínimo",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O condenado à pena privativa de liberdade está obrigado ao trabalho na medida de suas aptidões e capacidade",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "As tarefas executadas como prestação de serviço à comunidade não serão remuneradas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O trabalho do preso está sujeito ao regime da Consolidação das Leis do Trabalho",
                "correta": true,
                "glosa": "o trabalho do preso {{negrito|não está sujeito à CLT}} (art. 28, §2º)."
              },
              {
                "letra": "e",
                "texto": "O trabalho do condenado, como dever social e condição de dignidade humana, possui finalidade educativa e produtiva",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} sobre a Lei de Execução Penal.",
            "porquePorAlternativa": {
              "a": "Correta — o trabalho do preso é remunerado, não podendo ser inferior a {{negrito|3/4 do salário-mínimo}} (art. 29) —, por isso não é a resposta",
              "b": "Correta — o condenado à pena privativa de liberdade está {{negrito|obrigado ao trabalho}}, na medida de suas aptidões e capacidade (art. 31) —, por isso não é a resposta",
              "c": "Correta — as tarefas de prestação de serviço à comunidade {{negrito|não serão remuneradas}} (art. 30) —, por isso não é a resposta",
              "d": "Incorreta — é a resposta: o trabalho do preso {{negrito|não está sujeito à CLT}} (art. 28, §2º)",
              "e": "Correta — o trabalho é {{negrito|dever social e condição de dignidade humana}}, com finalidade {{negrito|educativa e produtiva}} (art. 28, caput) —, por isso não é a resposta."
            }
          },
          {
            "id": "Q55-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei 7.210/1984, art. 29, diz que o trabalho do preso será remunerado, mediante prévia tabela, {{negrito|não podendo ser inferior a 3/4 (três quartos) do salário-mínimo}}. Sobre a remuneração do trabalho do preso, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a 3/4 (três quartos) do salário-mínimo",
                "correta": true,
                "glosa": "o trabalho do preso é remunerado, não podendo ser inferior a {{negrito|3/4 do salário-mínimo}} (art. 29)."
              },
              {
                "letra": "b",
                "texto": "O condenado à pena privativa de liberdade está obrigado ao trabalho na medida de suas aptidões e capacidade",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "As tarefas executadas como prestação de serviço à comunidade não serão remuneradas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O trabalho do preso está sujeito ao regime da Consolidação das Leis do Trabalho",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O trabalho do condenado, como dever social e condição de dignidade humana, possui finalidade educativa e produtiva",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 29}} (remuneração).",
            "porquePorAlternativa": {
              "a": "Certa — o trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a {{negrito|3/4 do salário-mínimo}} (art. 29)",
              "b": "Correta em si — o condenado está obrigado ao trabalho (art. 31) —, mas não é a regra do art. 29",
              "c": "Correta em si — as tarefas de prestação de serviço à comunidade não serão remuneradas (art. 30) —, mas não é a regra do art. 29",
              "d": "Errada — o trabalho do preso {{negrito|não está sujeito à CLT}} (art. 28, §2º) —, e não é a regra do art. 29",
              "e": "Correta em si — o trabalho é dever social, com finalidade educativa e produtiva (art. 28, caput) —, mas não é a regra do art. 29."
            }
          },
          {
            "id": "Q55-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "A Lei 7.210/1984, art. 28, diz que o trabalho do condenado, como {{negrito|dever social e condição de dignidade humana}}, tem {{negrito|finalidade educativa e produtiva}}. Sobre a finalidade do trabalho do condenado, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a 3/4 (três quartos) do salário-mínimo",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O condenado à pena privativa de liberdade está obrigado ao trabalho na medida de suas aptidões e capacidade",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "As tarefas executadas como prestação de serviço à comunidade não serão remuneradas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O trabalho do preso está sujeito ao regime da Consolidação das Leis do Trabalho",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O trabalho do condenado, como dever social e condição de dignidade humana, possui finalidade educativa e produtiva",
                "correta": true,
                "glosa": "o trabalho é {{negrito|dever social e condição de dignidade humana}}, com finalidade {{negrito|educativa e produtiva}} (art. 28, caput)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 28, caput}} (finalidade do trabalho).",
            "porquePorAlternativa": {
              "a": "Correta em si — o trabalho é remunerado, não podendo ser inferior a 3/4 do salário-mínimo (art. 29) —, mas não é a regra do art. 28, caput",
              "b": "Correta em si — o condenado está obrigado ao trabalho (art. 31) —, mas não é a regra do art. 28, caput",
              "c": "Correta em si — as tarefas de prestação de serviço à comunidade não serão remuneradas (art. 30) —, mas não é a regra do art. 28, caput",
              "d": "Errada — o trabalho do preso {{negrito|não está sujeito à CLT}} (art. 28, §2º) —, e não é a regra do art. 28, caput",
              "e": "Certa — o trabalho do condenado, como {{negrito|dever social e condição de dignidade humana}}, possui finalidade {{negrito|educativa e produtiva}} (art. 28, caput)."
            }
          }
        ]
      },
      {
        "id": "V-Q55",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q55, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q55",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Sobre a remuneração do trabalho do preso, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "O trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a 3/4 (três quartos) do salário-mínimo",
                "correta": true,
                "glosa": "o trabalho do preso é remunerado, não podendo ser inferior a {{negrito|3/4 do salário-mínimo}} (art. 29)."
              },
              {
                "letra": "b",
                "texto": "O condenado à pena privativa de liberdade está obrigado ao trabalho na medida de suas aptidões e capacidade",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "As tarefas executadas como prestação de serviço à comunidade não serão remuneradas",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O trabalho do preso está sujeito ao regime da Consolidação das Leis do Trabalho",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O trabalho do condenado, como dever social e condição de dignidade humana, possui finalidade educativa e produtiva",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa {{negrito|correta sobre a remuneração}} do trabalho do preso.",
            "porquePorAlternativa": {
              "a": "Certa — o trabalho do preso será remunerado, mediante prévia tabela, não podendo ser inferior a {{negrito|3/4 do salário-mínimo}} (art. 29)",
              "b": "Correta em si — o condenado está obrigado ao trabalho (art. 31) —, mas não é sobre remuneração",
              "c": "Correta em si — as tarefas de prestação de serviço à comunidade não serão remuneradas (art. 30) —, mas não é sobre remuneração",
              "d": "Errada — o trabalho do preso {{negrito|não está sujeito à CLT}} (art. 28, §2º)",
              "e": "Correta em si — o trabalho é dever social, com finalidade educativa e produtiva (art. 28, caput) —, mas não é sobre remuneração."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 36,
    "titulo": "Lei 9.099/1995 — Menor potencial ofensivo — art. 61",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 9.099/1995",
        "artigo": "Art. 60",
        "titulo": "Competência do Juizado Especial Criminal",
        "texto": "Art. 60. O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a conciliação, o julgamento e a execução das infrações penais de menor potencial ofensivo, respeitadas as regras de conexão e continência.",
        "chaves": "o Juizado Especial Criminal é provido por {{negrito|juízes togados ou togados e leigos}} e tem competência para {{negrito|conciliação, julgamento e execução}} das infrações de menor potencial ofensivo."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "Art. 61",
        "titulo": "Infrações de menor potencial ofensivo",
        "texto": "Art. 61. Consideram-se infrações penais de menor potencial ofensivo, para os efeitos desta Lei, as contravenções penais e os crimes a que a lei comine pena máxima não superior a 2 (dois) anos, cumulada ou não com multa.",
        "chaves": "menor potencial ofensivo = pena máxima até {{negrito|2 anos, não 4}}, cumulada ou não com multa."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "Art. 62",
        "titulo": "Critérios do processo no Juizado Especial",
        "texto": "Art. 62. O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, objetivando, sempre que possível, a reparação dos danos sofridos pela vítima e a aplicação de pena não privativa de liberdade.",
        "chaves": "o processo orienta-se pela {{negrito|oralidade, simplicidade, informalidade, economia processual e celeridade}}, buscando a reparação dos danos e a aplicação de pena não privativa de liberdade."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "Art. 63",
        "titulo": "Lugar que determina a competência",
        "texto": "Art. 63. A competência do Juizado será determinada pelo lugar em que foi praticada a infração penal.",
        "chaves": "a competência é determinada pelo {{negrito|lugar em que foi praticada a infração penal}}."
      },
      {
        "lei": "Lei 9.099/1995",
        "artigo": "Art. 69",
        "titulo": "Termo circunstanciado",
        "texto": "Art. 69. A autoridade policial que tomar conhecimento da ocorrência lavrará termo circunstanciado e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários.",
        "chaves": "a autoridade policial lavrará {{negrito|termo circunstanciado}} e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Menor potencial ofensivo é pena máxima até 2 anos, não 4; a competência é o lugar em que foi praticada a infração."
      }
    ],
    "insight": "Se cobrou a {{negrito|incorreta}} sobre o Juizado → menor potencial ofensivo é pena máxima até {{negrito|2 anos, não 4}} (Q56, B). Se cobrou o {{negrito|lugar que determina a competência}} → o {{negrito|lugar em que foi praticada a infração}} (V-Q56, A). Como descobrir: art. 61 = {{negrito|2 anos}}; o {{negrito|'4 anos'}} é a troca da banca.",
    "questoes": [
      {
        "id": "Q56",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q97; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q56",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que se refere às disposições da Lei nº 9.099/1995 (Juizados Especiais Cíveis e Criminais), assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A competência do Juizado será determinada pelo lugar em que foi praticada a infração penal",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Consideram-se infrações penais de menor potencial ofensivo, para os efeitos da Lei nº 9.099/1995 (Juizados Especiais Cíveis e Criminais), os crimes a que a lei comine pena máxima não superior a 4 (quatro) anos, cumulada ou não com multa",
                "correta": true,
                "glosa": "menor potencial ofensivo é pena máxima até {{negrito|2 anos, não 4}} (art. 61)."
              },
              {
                "letra": "c",
                "texto": "A autoridade policial que tomar conhecimento da ocorrência lavrará termo circunstanciado e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, objetivando, sempre que possível, a reparação dos danos sofridos pela vítima e a aplicação de pena não privativa de liberdade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a conciliação, o julgamento e a execução das infrações penais de menor potencial ofensivo, respeitadas as regras de conexão e continência",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} sobre a Lei 9.099/1995.",
            "porquePorAlternativa": {
              "a": "Correta — a competência é determinada pelo {{negrito|lugar em que foi praticada a infração penal}} (art. 63) —, por isso não é a resposta",
              "b": "Incorreta — é a resposta: menor potencial ofensivo é pena máxima até {{negrito|2 anos, não 4}} (art. 61)",
              "c": "Correta — a autoridade policial lavrará {{negrito|termo circunstanciado}} e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima (art. 69) —, por isso não é a resposta",
              "d": "Correta — o processo orienta-se pela {{negrito|oralidade, simplicidade, informalidade, economia processual e celeridade}} (art. 62) —, por isso não é a resposta",
              "e": "Correta — o Juizado Especial Criminal é provido por {{negrito|juízes togados ou togados e leigos}} e tem competência para {{negrito|conciliação, julgamento e execução}} (art. 60) —, por isso não é a resposta."
            }
          },
          {
            "id": "Q56-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei 9.099/1995, art. 63, diz que a competência do Juizado será determinada pelo {{negrito|lugar em que foi praticada a infração penal}}. Sobre o lugar que determina a competência do Juizado, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A competência do Juizado será determinada pelo lugar em que foi praticada a infração penal",
                "correta": true,
                "glosa": "a competência é determinada pelo {{negrito|lugar em que foi praticada a infração penal}} (art. 63)."
              },
              {
                "letra": "b",
                "texto": "Consideram-se infrações penais de menor potencial ofensivo, para os efeitos da Lei nº 9.099/1995 (Juizados Especiais Cíveis e Criminais), os crimes a que a lei comine pena máxima não superior a 4 (quatro) anos, cumulada ou não com multa",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A autoridade policial que tomar conhecimento da ocorrência lavrará termo circunstanciado e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, objetivando, sempre que possível, a reparação dos danos sofridos pela vítima e a aplicação de pena não privativa de liberdade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a conciliação, o julgamento e a execução das infrações penais de menor potencial ofensivo, respeitadas as regras de conexão e continência",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 63}} (lugar da infração).",
            "porquePorAlternativa": {
              "a": "Certa — a competência do Juizado será determinada pelo {{negrito|lugar em que foi praticada a infração penal}} (art. 63)",
              "b": "Errada — menor potencial ofensivo é pena máxima até {{negrito|2 anos, não 4}} (art. 61) —, e não é a regra do art. 63",
              "c": "Correta em si — a autoridade policial lavrará termo circunstanciado (art. 69) —, mas não é a regra do art. 63",
              "d": "Correta em si — o processo orienta-se pela oralidade, simplicidade, informalidade, economia processual e celeridade (art. 62) —, mas não é a regra do art. 63",
              "e": "Correta em si — o Juizado Especial Criminal é provido por juízes togados ou togados e leigos (art. 60) —, mas não é a regra do art. 63."
            }
          },
          {
            "id": "Q56-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A Lei 9.099/1995, art. 69, diz que a autoridade policial que tomar conhecimento da ocorrência {{negrito|lavrará termo circunstanciado}} e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários. Sobre a atuação da autoridade policial que toma conhecimento da ocorrência, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A competência do Juizado será determinada pelo lugar em que foi praticada a infração penal",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Consideram-se infrações penais de menor potencial ofensivo, para os efeitos da Lei nº 9.099/1995 (Juizados Especiais Cíveis e Criminais), os crimes a que a lei comine pena máxima não superior a 4 (quatro) anos, cumulada ou não com multa",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A autoridade policial que tomar conhecimento da ocorrência lavrará termo circunstanciado e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários",
                "correta": true,
                "glosa": "a autoridade policial lavrará {{negrito|termo circunstanciado}} e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima (art. 69)."
              },
              {
                "letra": "d",
                "texto": "O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, objetivando, sempre que possível, a reparação dos danos sofridos pela vítima e a aplicação de pena não privativa de liberdade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a conciliação, o julgamento e a execução das infrações penais de menor potencial ofensivo, respeitadas as regras de conexão e continência",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 69}} (termo circunstanciado).",
            "porquePorAlternativa": {
              "a": "Correta em si — a competência é determinada pelo lugar da infração (art. 63) —, mas não é a regra do art. 69",
              "b": "Errada — menor potencial ofensivo é pena máxima até {{negrito|2 anos, não 4}} (art. 61) —, e não é a regra do art. 69",
              "c": "Certa — a autoridade policial que tomar conhecimento da ocorrência lavrará {{negrito|termo circunstanciado}} e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima (art. 69)",
              "d": "Correta em si — o processo orienta-se pela oralidade, simplicidade, informalidade, economia processual e celeridade (art. 62) —, mas não é a regra do art. 69",
              "e": "Correta em si — o Juizado Especial Criminal é provido por juízes togados ou togados e leigos (art. 60) —, mas não é a regra do art. 69."
            }
          }
        ]
      },
      {
        "id": "V-Q56",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q56, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q56",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Sobre o lugar que determina a competência do Juizado, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "A competência do Juizado será determinada pelo lugar em que foi praticada a infração penal",
                "correta": true,
                "glosa": "a competência é determinada pelo {{negrito|lugar em que foi praticada a infração penal}} (art. 63)."
              },
              {
                "letra": "b",
                "texto": "Consideram-se infrações penais de menor potencial ofensivo, para os efeitos da Lei nº 9.099/1995 (Juizados Especiais Cíveis e Criminais), os crimes a que a lei comine pena máxima não superior a 4 (quatro) anos, cumulada ou não com multa",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A autoridade policial que tomar conhecimento da ocorrência lavrará termo circunstanciado e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O processo perante o Juizado Especial orientar-se-á pelos critérios da oralidade, simplicidade, informalidade, economia processual e celeridade, objetivando, sempre que possível, a reparação dos danos sofridos pela vítima e a aplicação de pena não privativa de liberdade",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O Juizado Especial Criminal, provido por juízes togados ou togados e leigos, tem competência para a conciliação, o julgamento e a execução das infrações penais de menor potencial ofensivo, respeitadas as regras de conexão e continência",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa {{negrito|correta sobre o lugar}} que determina a competência do Juizado.",
            "porquePorAlternativa": {
              "a": "Certa — a competência do Juizado será determinada pelo {{negrito|lugar em que foi praticada a infração penal}} (art. 63)",
              "b": "Errada — menor potencial ofensivo é pena máxima até {{negrito|2 anos, não 4}} (art. 61)",
              "c": "Correta em si — a autoridade policial lavrará termo circunstanciado (art. 69) —, mas não é sobre o lugar da competência",
              "d": "Correta em si — o processo orienta-se pela oralidade, simplicidade, informalidade, economia processual e celeridade (art. 62) —, mas não é sobre o lugar da competência",
              "e": "Correta em si — o Juizado Especial Criminal é provido por juízes togados ou togados e leigos (art. 60) —, mas não é sobre o lugar da competência."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 37,
    "titulo": "Lei 7.492/1986 — Sigilo financeiro — art. 29",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 7.492/1986",
        "artigo": "Art. 26",
        "titulo": "Ação penal e assistência da CVM e do Banco Central",
        "texto": "Art. 26. A ação penal, nos crimes previstos nesta lei, será promovida pelo Ministério Público Federal, perante a Justiça Federal.\nParágrafo único. Sem prejuízo do disposto no art. 268 do Código de Processo Penal, aprovado pelo Decreto-lei nº 3.689, de 3 de outubro de 1941, será admitida a assistência da Comissão de Valores Mobiliários - CVM, quando o crime tiver sido praticado no âmbito de atividade sujeita à disciplina e à fiscalização dessa Autarquia, e do Banco Central do Brasil quando, fora daquela hipótese, houver sido cometido na órbita de atividade sujeita à sua disciplina e fiscalização.",
        "chaves": "a ação penal é promovida pelo {{negrito|MPF, perante a Justiça Federal}}; admite-se a assistência da {{negrito|CVM}} (crime no âmbito de sua disciplina) e do {{negrito|Banco Central}} (fora dessa hipótese)."
      },
      {
        "lei": "Lei 7.492/1986",
        "artigo": "Art. 27",
        "titulo": "Representação ao Procurador-Geral da República",
        "texto": "Art. 27. Quando a denúncia não for intentada no prazo legal, o ofendido poderá representar ao Procurador-Geral da República, para que este a ofereça, designe outro órgão do Ministério Público para oferecê-la ou determine o arquivamento das peças de informação recebidas.",
        "chaves": "se a denúncia não for intentada no prazo legal, o ofendido poderá {{negrito|representar ao PGR}} para que ofereça a denúncia, designe outro órgão ou determine o arquivamento."
      },
      {
        "lei": "Lei 7.492/1986",
        "artigo": "Art. 28",
        "titulo": "Dever de informar o Ministério Público Federal",
        "texto": "Art. 28. Quando, no exercício de suas atribuições legais, o Banco Central do Brasil ou a Comissão de Valores Mobiliários - CVM, verificar a ocorrência de crime previsto nesta lei, disso deverá informar ao Ministério Público Federal, enviando-lhe os documentos necessários à comprovação do fato.",
        "chaves": "o Banco Central ou a CVM, verificando crime da lei, {{negrito|deverá informar ao MPF}}, enviando os documentos necessários."
      },
      {
        "lei": "Lei 7.492/1986",
        "artigo": "Art. 29",
        "titulo": "Requisição do MPF e sigilo financeiro",
        "texto": "Art. 29. O órgão do Ministério Público Federal, sempre que julgar necessário, poderá requisitar, a qualquer autoridade, informação, documento ou diligência, relativa à prova dos crimes previstos nesta lei.\nParágrafo único. O sigilo dos serviços e operações financeiras não pode ser invocado como óbice ao atendimento da requisição prevista no caput deste artigo.",
        "chaves": "o MPF pode requisitar informação, documento ou diligência; o {{negrito|sigilo financeiro NÃO pode ser invocado como óbice}} à requisição."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O sigilo financeiro não pode ser invocado como óbice à requisição do MPF; a ação penal é do MPF perante a Justiça Federal."
      }
    ],
    "insight": "Se cobrou a {{negrito|incorreta}} sobre o sigilo financeiro → o sigilo {{negrito|NÃO pode ser invocado como óbice}} à requisição do MPF (Q57, B). Se cobrou a {{negrito|ação penal}} → {{negrito|MPF, perante a Justiça Federal}} (V-Q57, C). Como descobrir: art. 29, parágrafo único — o sigilo {{negrito|não é óbice}}; o {{negrito|'poderá ser invocado'}} é a troca da banca.",
    "questoes": [
      {
        "id": "Q57",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q99; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q57",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No que se refere às disposições da Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), assinale a alternativa incorreta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Será admitida a assistência da Comissão de Valores Mobiliários - CVM, quando o crime tiver sido praticado no âmbito de atividade sujeita à disciplina e à fiscalização dessa Autarquia, e do Banco Central do Brasil quando, fora daquela hipótese, houver sido cometido na órbita de atividade sujeita à sua disciplina e fiscalização",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Sigilo dos serviços e operações financeiras poderá ser invocado como óbice ao atendimento da requisição do Ministério Público Federal",
                "correta": true,
                "glosa": "o sigilo financeiro {{negrito|não pode ser invocado como óbice}} à requisição do MPF (art. 29, parágrafo único)."
              },
              {
                "letra": "c",
                "texto": "A ação penal, nos crimes previstos na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), será promovida pelo Ministério Público Federal, perante a Justiça Federal",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Quando, no exercício de suas atribuições legais, o Banco Central do Brasil ou a Comissão de Valores Mobiliários - CVM, verificar a ocorrência de crime previsto na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), disso deverá informar ao Ministério Público Federal, enviando-lhe os documentos necessários à comprovação do fato",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Quando a denúncia não for intentada no prazo legal, o ofendido poderá representar ao Procurador-Geral da República, para que este a ofereça, designe outro órgão do Ministério Público para oferecê-la ou determine o arquivamento das peças de informação recebidas",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa {{negrito|incorreta}} sobre a Lei 7.492/1986.",
            "porquePorAlternativa": {
              "a": "Correta — admite-se a assistência da {{negrito|CVM}} (crime no âmbito de sua disciplina) e do {{negrito|Banco Central}} (fora dessa hipótese) (art. 26, parágrafo único) —, por isso não é a resposta",
              "b": "Incorreta — é a resposta: o sigilo financeiro {{negrito|não pode ser invocado como óbice}} à requisição do MPF (art. 29, parágrafo único)",
              "c": "Correta — a ação penal é promovida pelo {{negrito|MPF, perante a Justiça Federal}} (art. 26, caput) —, por isso não é a resposta",
              "d": "Correta — o Banco Central ou a CVM, verificando crime da lei, {{negrito|deverá informar ao MPF}}, enviando os documentos necessários (art. 28) —, por isso não é a resposta",
              "e": "Correta — o ofendido poderá {{negrito|representar ao PGR}} para que ofereça a denúncia, designe outro órgão ou determine o arquivamento (art. 27) —, por isso não é a resposta."
            }
          },
          {
            "id": "Q57-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A Lei 7.492/1986, art. 26, parágrafo único, admite a assistência da {{negrito|CVM}} quando o crime for praticado no âmbito de atividade sujeita à sua disciplina e fiscalização, e do {{negrito|Banco Central do Brasil}} quando, fora dessa hipótese, o crime for cometido na órbita de atividade sujeita à sua disciplina e fiscalização. Sobre a assistência da CVM e do Banco Central do Brasil, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Será admitida a assistência da Comissão de Valores Mobiliários - CVM, quando o crime tiver sido praticado no âmbito de atividade sujeita à disciplina e à fiscalização dessa Autarquia, e do Banco Central do Brasil quando, fora daquela hipótese, houver sido cometido na órbita de atividade sujeita à sua disciplina e fiscalização",
                "correta": true,
                "glosa": "admite-se a assistência da {{negrito|CVM}} (crime no âmbito de sua disciplina) e do {{negrito|Banco Central}} (fora dessa hipótese) (art. 26, parágrafo único)."
              },
              {
                "letra": "b",
                "texto": "Sigilo dos serviços e operações financeiras poderá ser invocado como óbice ao atendimento da requisição do Ministério Público Federal",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A ação penal, nos crimes previstos na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), será promovida pelo Ministério Público Federal, perante a Justiça Federal",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Quando, no exercício de suas atribuições legais, o Banco Central do Brasil ou a Comissão de Valores Mobiliários - CVM, verificar a ocorrência de crime previsto na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), disso deverá informar ao Ministério Público Federal, enviando-lhe os documentos necessários à comprovação do fato",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Quando a denúncia não for intentada no prazo legal, o ofendido poderá representar ao Procurador-Geral da República, para que este a ofereça, designe outro órgão do Ministério Público para oferecê-la ou determine o arquivamento das peças de informação recebidas",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 26, parágrafo único}} (assistência da CVM e do Banco Central).",
            "porquePorAlternativa": {
              "a": "Certa — admite-se a assistência da {{negrito|CVM}} e do {{negrito|Banco Central}} (art. 26, parágrafo único)",
              "b": "Errada — o sigilo financeiro {{negrito|não pode ser invocado como óbice}} à requisição do MPF (art. 29, parágrafo único) —, e não é a regra do art. 26, parágrafo único",
              "c": "Correta em si — a ação penal é promovida pelo MPF, perante a Justiça Federal (art. 26, caput) —, mas não é a regra do art. 26, parágrafo único",
              "d": "Correta em si — o Banco Central ou a CVM deverá informar ao MPF (art. 28) —, mas não é a regra do art. 26, parágrafo único",
              "e": "Correta em si — o ofendido poderá representar ao PGR (art. 27) —, mas não é a regra do art. 26, parágrafo único."
            }
          },
          {
            "id": "Q57-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A Lei 7.492/1986, art. 26, diz que a ação penal, nos crimes previstos na lei, será promovida pelo {{negrito|Ministério Público Federal, perante a Justiça Federal}}. Sobre a ação penal nos crimes da Lei 7.492/1986, assinale a alternativa que apresenta essa regra.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Será admitida a assistência da Comissão de Valores Mobiliários - CVM, quando o crime tiver sido praticado no âmbito de atividade sujeita à disciplina e à fiscalização dessa Autarquia, e do Banco Central do Brasil quando, fora daquela hipótese, houver sido cometido na órbita de atividade sujeita à sua disciplina e fiscalização",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Sigilo dos serviços e operações financeiras poderá ser invocado como óbice ao atendimento da requisição do Ministério Público Federal",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A ação penal, nos crimes previstos na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), será promovida pelo Ministério Público Federal, perante a Justiça Federal",
                "correta": true,
                "glosa": "a ação penal é promovida pelo {{negrito|MPF, perante a Justiça Federal}} (art. 26, caput)."
              },
              {
                "letra": "d",
                "texto": "Quando, no exercício de suas atribuições legais, o Banco Central do Brasil ou a Comissão de Valores Mobiliários - CVM, verificar a ocorrência de crime previsto na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), disso deverá informar ao Ministério Público Federal, enviando-lhe os documentos necessários à comprovação do fato",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Quando a denúncia não for intentada no prazo legal, o ofendido poderá representar ao Procurador-Geral da República, para que este a ofereça, designe outro órgão do Ministério Público para oferecê-la ou determine o arquivamento das peças de informação recebidas",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa que apresenta a {{negrito|regra do art. 26, caput}} (ação penal).",
            "porquePorAlternativa": {
              "a": "Correta em si — admite-se a assistência da CVM e do Banco Central (art. 26, parágrafo único) —, mas não é a regra do art. 26, caput",
              "b": "Errada — o sigilo financeiro {{negrito|não pode ser invocado como óbice}} à requisição do MPF (art. 29, parágrafo único) —, e não é a regra do art. 26, caput",
              "c": "Certa — a ação penal é promovida pelo {{negrito|MPF, perante a Justiça Federal}} (art. 26, caput)",
              "d": "Correta em si — o Banco Central ou a CVM deverá informar ao MPF (art. 28) —, mas não é a regra do art. 26, caput",
              "e": "Correta em si — o ofendido poderá representar ao PGR (art. 27) —, mas não é a regra do art. 26, caput."
            }
          }
        ]
      },
      {
        "id": "V-Q57",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q57, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q57",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Sobre a ação penal nos crimes da Lei 7.492/1986, assinale a alternativa correta.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Será admitida a assistência da Comissão de Valores Mobiliários - CVM, quando o crime tiver sido praticado no âmbito de atividade sujeita à disciplina e à fiscalização dessa Autarquia, e do Banco Central do Brasil quando, fora daquela hipótese, houver sido cometido na órbita de atividade sujeita à sua disciplina e fiscalização",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Sigilo dos serviços e operações financeiras poderá ser invocado como óbice ao atendimento da requisição do Ministério Público Federal",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "A ação penal, nos crimes previstos na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), será promovida pelo Ministério Público Federal, perante a Justiça Federal",
                "correta": true,
                "glosa": "a ação penal é promovida pelo {{negrito|MPF, perante a Justiça Federal}} (art. 26, caput)."
              },
              {
                "letra": "d",
                "texto": "Quando, no exercício de suas atribuições legais, o Banco Central do Brasil ou a Comissão de Valores Mobiliários - CVM, verificar a ocorrência de crime previsto na Lei nº 7.492/1986 (Crimes contra o Sistema Financeiro Nacional), disso deverá informar ao Ministério Público Federal, enviando-lhe os documentos necessários à comprovação do fato",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Quando a denúncia não for intentada no prazo legal, o ofendido poderá representar ao Procurador-Geral da República, para que este a ofereça, designe outro órgão do Ministério Público para oferecê-la ou determine o arquivamento das peças de informação recebidas",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a alternativa {{negrito|correta sobre a ação penal}} nos crimes da Lei 7.492/1986.",
            "porquePorAlternativa": {
              "a": "Correta em si — admite-se a assistência da CVM e do Banco Central (art. 26, parágrafo único) —, mas não é sobre a ação penal",
              "b": "Errada — o sigilo financeiro {{negrito|não pode ser invocado como óbice}} à requisição do MPF (art. 29, parágrafo único)",
              "c": "Certa — a ação penal é promovida pelo {{negrito|MPF, perante a Justiça Federal}} (art. 26, caput)",
              "d": "Correta em si — o Banco Central ou a CVM deverá informar ao MPF (art. 28) —, mas não é sobre a ação penal",
              "e": "Correta em si — o ofendido poderá representar ao PGR (art. 27) —, mas não é sobre a ação penal."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 38,
    "titulo": "Estatuto do Idoso — Reter o cartão magnético — art. 104",
    "bloco": "Bloco 6",
    "materia": "Legislação Penal e Processual Extravagante",
    "leitura": [
      {
        "lei": "Lei 10.741/2003 (Estatuto do Idoso)",
        "artigo": "Art. 104",
        "titulo": "Reter o cartão magnético",
        "texto": "Art. 104. Reter o cartão magnético de conta bancária relativa a benefícios, proventos ou pensão da pessoa idosa, bem como qualquer outro documento com objetivo de assegurar recebimento ou ressarcimento de dívida:\nPena – detenção de 6 (seis) meses a 2 (dois) anos e multa.",
        "chaves": "{{negrito|reter o cartão magnético}} de conta bancária do idoso (benefícios, proventos ou pensão) ou qualquer outro documento para assegurar recebimento ou ressarcimento de dívida: {{negrito|detenção de 6 meses a 2 anos e multa}}."
      },
      {
        "lei": "Lei 8.069/1990 (ECA)",
        "artigo": "Art. 230",
        "titulo": "Privar criança ou adolescente de liberdade",
        "texto": "Art. 230. Privar a criança ou o adolescente de sua liberdade, procedendo à sua apreensão sem estar em flagrante de ato infracional ou inexistindo ordem escrita da autoridade judiciária competente:\nPena - detenção de seis meses a dois anos.",
        "chaves": "privar criança ou adolescente de liberdade, com apreensão sem flagrante de ato infracional ou sem ordem escrita, é crime do {{negrito|ECA (art. 230)}} — não do Estatuto do Idoso; a alternativa (b) da Q58 troca \"criança ou adolescente\" por \"idoso\" e \"apreensão\" por \"prisão\"."
      },
      {
        "lei": "Lei 8.069/1990 (ECA)",
        "artigo": "Art. 232",
        "titulo": "Submeter criança ou adolescente a vexame",
        "texto": "Art. 232. Submeter criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento:\nPena - detenção de seis meses a dois anos.",
        "chaves": "submeter criança ou adolescente a vexame ou constrangimento é crime do {{negrito|ECA (art. 232)}} — não do Estatuto do Idoso; a alternativa (a) da Q58 mistura \"idoso\" com \"criança ou adolescente\"."
      },
      {
        "lei": "Lei 8.069/1990 (ECA)",
        "artigo": "Art. 234",
        "titulo": "Deixar de ordenar a liberação",
        "texto": "Art. 234. Deixar a autoridade competente, sem justa causa, de ordenar a imediata liberação de criança ou adolescente, tão logo tenha conhecimento da ilegalidade da apreensão:\nPena - detenção de seis meses a dois anos.",
        "chaves": "deixar de ordenar a imediata liberação de criança ou adolescente é crime do {{negrito|ECA (art. 234)}} — não do Estatuto do Idoso; a alternativa (c) da Q58 troca \"criança ou adolescente\" por \"idoso\"."
      },
      {
        "lei": "Lei 8.069/1990 (ECA)",
        "artigo": "Art. 239",
        "titulo": "Envio de criança ou adolescente para o exterior",
        "texto": "Art. 239. Promover ou auxiliar a efetivação de ato destinado ao envio de criança ou adolescente para o exterior com inobservância das formalidades legais ou com o fito de obter lucro:\nPena - reclusão de quatro a seis anos, e multa.",
        "chaves": "promover o envio de criança ou adolescente para o exterior é crime do {{negrito|ECA (art. 239)}} — não do Estatuto do Idoso; a alternativa (e) da Q58 troca \"criança ou adolescente\" por \"idoso\"."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Reter o cartão magnético do idoso é art. 104; submeter criança ou adolescente a vexame é ECA, não Estatuto do Idoso."
      }
    ],
    "insight": "Se cobrou {{negrito|crime do Estatuto do Idoso}} → {{negrito|reter o cartão magnético de conta bancária do idoso}} (Q58, D). Se cobrou {{negrito|crime do ECA}} → {{negrito|submeter criança ou adolescente a vexame ou constrangimento}} (V-Q58, A). Como descobrir: art. 104 = {{negrito|reter o cartão magnético}}; {{negrito|'criança ou adolescente'}} é ECA, não Estatuto do Idoso — a banca troca o sujeito. As alternativas (b), (c) e (e) também são crimes do ECA (arts. 230, 234 e 239) com o sujeito trocado por \"idoso\".",
    "questoes": [
      {
        "id": "Q58",
        "forma": "A",
        "treino": false,
        "fonte": "IBFC 2022, PC-BA, Investigador, Versão C, Q100; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q58",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Configura crime previsto expressamente no Estatuto do Idoso:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "submeter idoso criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "privar o idoso de sua liberdade, procedendo à sua prisão sem estar em flagrante de crime ou inexistindo ordem escrita da autoridade judiciária competente",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "deixar a autoridade competente, sem justa causa, de ordenar a imediata liberação de idoso, tão logo tenha conhecimento da ilegalidade da prisão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "reter o cartão magnético de conta bancária relativa a benefícios, proventos ou pensão do idoso, bem como qualquer outro documento com objetivo de assegurar recebimento ou ressarcimento de dívida",
                "correta": true,
                "glosa": "reter o cartão magnético de conta bancária do idoso é crime do {{negrito|Estatuto do Idoso (art. 104)}}."
              },
              {
                "letra": "e",
                "texto": "promover ou auxiliar a efetivação de ato destinado ao envio de idoso para o exterior com inobservância das formalidades legais ou com o fito de obter lucro",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o crime previsto expressamente no {{negrito|Estatuto do Idoso}}.",
            "porquePorAlternativa": {
              "a": "Errada — submeter {{negrito|criança ou adolescente}} a vexame ou constrangimento é crime do {{negrito|ECA (art. 232)}}, não do Estatuto do Idoso; a alternativa mistura \"idoso\" com \"criança ou adolescente\"",
              "b": "Errada — privar {{negrito|criança ou adolescente}} de liberdade, com apreensão sem flagrante de ato infracional ou sem ordem escrita, é crime do {{negrito|ECA (art. 230)}}, não do Estatuto do Idoso; a alternativa troca \"criança ou adolescente\" por \"idoso\" e \"apreensão\" por \"prisão\"",
              "c": "Errada — deixar de ordenar a imediata liberação de {{negrito|criança ou adolescente}} é crime do {{negrito|ECA (art. 234)}}, não do Estatuto do Idoso; a alternativa troca \"criança ou adolescente\" por \"idoso\"",
              "d": "Certa — {{negrito|reter o cartão magnético}} de conta bancária relativa a benefícios, proventos ou pensão do idoso é crime do {{negrito|Estatuto do Idoso (art. 104)}}",
              "e": "Errada — promover o envio de {{negrito|criança ou adolescente}} para o exterior é crime do {{negrito|ECA (art. 239)}}, não do Estatuto do Idoso; a alternativa troca \"criança ou adolescente\" por \"idoso\"."
            }
          },
          {
            "id": "Q58-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Configura crime previsto expressamente no {{negrito|ECA}}: assinale a alternativa que apresenta a conduta de {{negrito|submeter criança ou adolescente a vexame ou constrangimento}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "submeter idoso criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento",
                "correta": true,
                "glosa": "submeter criança ou adolescente a vexame é crime do {{negrito|ECA (art. 232)}}; a alternativa mistura 'idoso' com 'criança ou adolescente'."
              },
              {
                "letra": "b",
                "texto": "privar o idoso de sua liberdade, procedendo à sua prisão sem estar em flagrante de crime ou inexistindo ordem escrita da autoridade judiciária competente",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "deixar a autoridade competente, sem justa causa, de ordenar a imediata liberação de idoso, tão logo tenha conhecimento da ilegalidade da prisão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "reter o cartão magnético de conta bancária relativa a benefícios, proventos ou pensão do idoso, bem como qualquer outro documento com objetivo de assegurar recebimento ou ressarcimento de dívida",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "promover ou auxiliar a efetivação de ato destinado ao envio de idoso para o exterior com inobservância das formalidades legais ou com o fito de obter lucro",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o crime do {{negrito|ECA}} — submeter criança ou adolescente a vexame ou constrangimento.",
            "porquePorAlternativa": {
              "a": "Certa — submeter {{negrito|criança ou adolescente}} sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento é crime do {{negrito|ECA (art. 232)}}; a alternativa traz \"idoso\" junto por erro da fonte, mas é a única que reproduz o tipo do art. 232",
              "b": "Errada — privar criança ou adolescente de liberdade é crime do ECA (art. 230), mas não é a conduta pedida (vexame)",
              "c": "Errada — deixar de ordenar a liberação de criança ou adolescente é crime do ECA (art. 234), mas não é a conduta pedida (vexame)",
              "d": "Errada — reter o cartão magnético é crime do {{negrito|Estatuto do Idoso}} (art. 104), não do ECA",
              "e": "Errada — promover o envio de criança ou adolescente para o exterior é crime do ECA (art. 239), mas não é a conduta pedida (vexame)."
            }
          },
          {
            "id": "Q58-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Configura crime previsto expressamente no {{negrito|ECA}}: assinale a alternativa que apresenta a conduta de {{negrito|promover o envio de criança ou adolescente para o exterior}}.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "submeter idoso criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "privar o idoso de sua liberdade, procedendo à sua prisão sem estar em flagrante de crime ou inexistindo ordem escrita da autoridade judiciária competente",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "deixar a autoridade competente, sem justa causa, de ordenar a imediata liberação de idoso, tão logo tenha conhecimento da ilegalidade da prisão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "reter o cartão magnético de conta bancária relativa a benefícios, proventos ou pensão do idoso, bem como qualquer outro documento com objetivo de assegurar recebimento ou ressarcimento de dívida",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "promover ou auxiliar a efetivação de ato destinado ao envio de idoso para o exterior com inobservância das formalidades legais ou com o fito de obter lucro",
                "correta": true,
                "glosa": "promover o envio de criança ou adolescente para o exterior é crime do {{negrito|ECA (art. 239)}}; a alternativa troca 'criança ou adolescente' por 'idoso'."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o crime do {{negrito|ECA}} — promover o envio de criança ou adolescente para o exterior.",
            "porquePorAlternativa": {
              "a": "Errada — submeter criança ou adolescente a vexame é crime do ECA (art. 232), mas não é a conduta pedida (envio para o exterior)",
              "b": "Errada — privar criança ou adolescente de liberdade é crime do ECA (art. 230), mas não é a conduta pedida",
              "c": "Errada — deixar de ordenar a liberação de criança ou adolescente é crime do ECA (art. 234), mas não é a conduta pedida",
              "d": "Errada — reter o cartão magnético é crime do {{negrito|Estatuto do Idoso}} (art. 104), não do ECA",
              "e": "Certa — promover ou auxiliar a efetivação de ato destinado ao envio de {{negrito|criança ou adolescente}} para o exterior, com inobservância das formalidades legais ou com o fito de obter lucro, é crime do {{negrito|ECA (art. 239)}}; a alternativa troca \"criança ou adolescente\" por \"idoso\", mas é a única que reproduz o tipo do art. 239."
            }
          }
        ]
      },
      {
        "id": "V-Q58",
        "forma": "B",
        "treino": true,
        "fonte": "{{negrito|Variação de treino}} — criada a partir da Q58, não é questão de prova",
        "gabaritoOriginal": "",
        "versoes": [
          {
            "id": "V-Q58",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Configura crime previsto expressamente no ECA: assinale a alternativa que apresenta a conduta de submeter criança ou adolescente a vexame ou constrangimento.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "submeter idoso criança ou adolescente sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento",
                "correta": true,
                "glosa": "submeter criança ou adolescente a vexame é crime do {{negrito|ECA (art. 232)}}; a alternativa mistura 'idoso' com 'criança ou adolescente'."
              },
              {
                "letra": "b",
                "texto": "privar o idoso de sua liberdade, procedendo à sua prisão sem estar em flagrante de crime ou inexistindo ordem escrita da autoridade judiciária competente",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "deixar a autoridade competente, sem justa causa, de ordenar a imediata liberação de idoso, tão logo tenha conhecimento da ilegalidade da prisão",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "reter o cartão magnético de conta bancária relativa a benefícios, proventos ou pensão do idoso, bem como qualquer outro documento com objetivo de assegurar recebimento ou ressarcimento de dívida",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "promover ou auxiliar a efetivação de ato destinado ao envio de idoso para o exterior com inobservância das formalidades legais ou com o fito de obter lucro",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o crime do {{negrito|ECA}} — submeter criança ou adolescente a vexame ou constrangimento.",
            "porquePorAlternativa": {
              "a": "Certa — submeter {{negrito|criança ou adolescente}} sob sua autoridade, guarda ou vigilância a vexame ou a constrangimento é crime do {{negrito|ECA (art. 232)}}",
              "b": "Errada — privar criança ou adolescente de liberdade é crime do ECA (art. 230), mas não é a conduta pedida (vexame)",
              "c": "Errada — deixar de ordenar a liberação de criança ou adolescente é crime do ECA (art. 234), mas não é a conduta pedida (vexame)",
              "d": "Errada — reter o cartão magnético é crime do {{negrito|Estatuto do Idoso}} (art. 104), não do ECA",
              "e": "Errada — promover o envio de criança ou adolescente para o exterior é crime do ECA (art. 239), mas não é a conduta pedida (vexame)."
            }
          }
        ]
      }
    ]
  }
];
