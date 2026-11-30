/**
 * Prova Estratégica VUNESP — Fase 2 — TJ SP (Escrevente e Oficial) — dados gerados.
 *
 * Fonte: `workspace/goals/pc-ba-and-tj-sp-exam-study/files/prova-estrategica-tjsp-vunesp-fase2-2026-11-29.md`
 * Gerado por `hidden_files/vunesp/converter_vunesp_para_ts.py` — NÃO EDITAR À MÃO.
 * Contagens validadas na geração: 26 pares, 52 questões reais,
 * 152 versões reais, 0 de treino, 152 blocos.
 * Gabarito = alternativa em negrito no arquivo; Por quê: = texto do arquivo.
 * Negrito `**x**` virou `{{negrito|x}}` (o `Marcado` do app renderiza).
 */
import type { ParEstrategico } from "./pares-estrategicos";

export const PARES_FASE2: ParEstrategico[] = [
  {
    "id": 1,
    "titulo": "Windows e Explorador: mover pastas e pesquisar arquivos",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Mover no Explorador de Arquivos",
        "texto": "Para mover um item, selecione-o e arraste-o para a pasta de destino — ou recorte-o (Ctrl+X), abra a pasta de destino e cole (Ctrl+V). {{negrito|Mover o CONTEÚDO de uma pasta não é mover a PASTA:}} o conteúdo são os itens de dentro dela (subpastas e arquivos); a pasta de origem fica vazia no lugar. {{negrito|Mover A PASTA}} é mover a pasta com tudo o que está dentro dela."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Ler uma árvore de pastas",
        "texto": "Cada nível de recuo é um nível para dentro: o item recuado está DENTRO do item acima dele. Só pastas aparecem na árvore; arquivos não aparecem. Exemplo: Temp > Pasta1 > Pasta2 significa Pasta1 dentro de Temp, e Pasta2 dentro de Pasta1."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Pesquisar no Explorador",
        "texto": "O padrão de pesquisa casa com o {{negrito|INÍCIO de uma palavra}} do nome do arquivo — as palavras do nome são separadas por espaço, sublinhado, hífen ou ponto. O asterisco * significa \"qualquer sequência de caracteres\" (inclusive nenhuma). Exemplo trabalhado — pasta com normas_sindicato.txt, busca_indicios.txt, indicativo_correto.txt, Introducao.txt, processo_inicial.txt; padrão ind*: casa com palavras que COMEÇAM por \"ind\" — {{negrito|\"indicios\"}} (busca_indicios.txt) e {{negrito|\"indicativo\"}} (indicativo_correto.txt). Não casa com \"inicial\" (processo_inicial.txt — começa por \"ini\", não \"ind\"), nem com \"Introducao\" (começa por \"Int\"), nem com \"normas_sindicato\" (nenhuma palavra começa por \"ind\").",
        "chaves": "mover o conteúdo deixa a pasta vazia no lugar; mover a pasta leva a pasta com tudo dentro; na árvore, o recuo mostra quem está dentro de quem; a pesquisa casa com o início da palavra, não com qualquer parte do nome; * no fim do padrão significa \"começa com\"."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Mover o conteúdo esvazia a pasta, mover a pasta leva tudo junto, e a pesquisa só casa com o início da palavra."
      }
    ],
    "insight": "Se cobrou \"mover o conteúdo\" → pergunte: moveu o CONTEÚDO ou moveu a PASTA? Na Q1, a pegadinha é confundir os dois: a banca cobra Temp contendo Pasta1 e Pasta2. Se cobrou \"pesquisa com padrão\" → pergunte: o padrão casa com o INÍCIO de qual palavra? Na Q2, a pegadinha é achar que ind* casa com qualquer parte do nome: só casa com palavra que COMEÇA por \"ind\" — \"inicial\" e \"Introducao\" começam por \"in\" e ficam de fora.",
    "questoes": [
      {
        "id": "Q1",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, 15/12/2024, Q93 — Qconcursos Q3253621; gabarito oficial, Versão 1: B — preliminar, DJE 17/12/2024; ordem apresentada: Versão 1 do caderno, PDF oficial TJSP2403/001",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q1",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Tem-se a seguinte estrutura de pastas, apresentada pelo Explorador de Arquivos do Microsoft Windows 10, em sua configuração padrão, onde as pastas Temp e Pasta2 não contêm nenhum arquivo, e a pasta Pasta1 contém os arquivos apresentados a seguir.\nEstrutura inicial: Temp (vazia); Pasta1 (contendo Pasta2, Apresentacao.pptx, Documento.docx, Planilha.xlsx e Texto.txt).\nAssinale a alternativa com o resultado da estrutura de pastas quando o usuário seleciona todo o conteúdo da pasta Pasta1, a partir da seção da janela do Explorador de Arquivos que apresenta o conteúdo da Pasta1, e move para a pasta Temp.\n(As alternativas são árvores de pastas — figuras no caderno — transcritas aqui em texto.)",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Temp (expandida) contendo apenas Pasta2.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Temp (expandida) contendo Pasta1 e Pasta2.",
                "correta": true,
                "glosa": "Temp passa a conter Pasta1 e Pasta2."
              },
              {
                "letra": "c",
                "texto": "Temp (expandida) contendo apenas Pasta1.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Temp (recolhida, sem mostrar o conteúdo).",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Temp (expandida) contendo Pasta1, e Pasta2 dentro de Pasta1.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o resultado de mover TODO O CONTEÚDO da Pasta1 para Temp.",
            "porquePorAlternativa": {
              "a": "Errada — mostra só Pasta2 dentro de Temp: é o que daria se a Pasta1 ficasse vazia no lugar (a leitura literal do Windows — ver §5, item 3)",
              "b": "Certa — é a estrutura que a banca cobra: Temp passa a conter Pasta1 e Pasta2",
              "c": "Errada — mostra só Pasta1 dentro de Temp e some com Pasta2, que também foi movida",
              "d": "Errada — Temp recolhida não mostra a estrutura resultante",
              "e": "Errada — mostra Pasta2 ainda dentro de Pasta1: é o que daria se a própria Pasta1 (com tudo dentro) fosse movida para Temp."
            },
            "atencao": "{{negrito|Atenção — divergência registrada:}} pela lógica literal do Windows, mover só o conteúdo deixaria a Pasta1 vazia no lugar — o que corresponderia à alternativa (A). A banca marcou {{negrito|(B)}}, e o Ceisc e a Estratégia confirmam (B). Marque {{negrito|B}} na prova. Ver \"Correções e divergências\", item 3."
          },
          {
            "id": "Q1-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "O usuário seleciona {{negrito|a própria pasta Pasta1}} (na seção de pastas, não o conteúdo dela) e move para a pasta Temp. Assinale a alternativa com o resultado da estrutura de pastas.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Temp (expandida) contendo apenas Pasta2.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Temp (expandida) contendo Pasta1 e Pasta2.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Temp (expandida) contendo apenas Pasta1.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Temp (recolhida, sem mostrar o conteúdo).",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Temp (expandida) contendo Pasta1, e Pasta2 dentro de Pasta1.",
                "correta": true,
                "glosa": "a Pasta1 foi movida com tudo o que estava dentro dela."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o resultado de mover A PASTA Pasta1 (não o conteúdo).",
            "porquePorAlternativa": {
              "a": "Errada — Pasta2 não foi movida sozinha: ela continua dentro de Pasta1",
              "b": "Errada — Pasta2 não virou irmã de Pasta1 dentro de Temp: ela continua DENTRO de Pasta1",
              "c": "Errada — mostra só Pasta1 dentro de Temp e some com Pasta2, que está dentro dela",
              "d": "Errada — Temp recolhida não mostra a estrutura resultante",
              "e": "Certa — mover a pasta leva a pasta com tudo dentro: Temp > Pasta1 > Pasta2."
            }
          },
          {
            "id": "Q1-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "O usuário seleciona {{negrito|apenas a Pasta2}} (dentro da Pasta1) e move para a pasta Temp. Assinale a alternativa com o resultado da estrutura de pastas.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Temp (expandida) contendo apenas Pasta2.",
                "correta": true,
                "glosa": "só a Pasta2 foi movida; a Pasta1 fica vazia no lugar."
              },
              {
                "letra": "b",
                "texto": "Temp (expandida) contendo Pasta1 e Pasta2.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Temp (expandida) contendo apenas Pasta1.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Temp (recolhida, sem mostrar o conteúdo).",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Temp (expandida) contendo Pasta1, e Pasta2 dentro de Pasta1.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o resultado de mover SÓ a Pasta2.",
            "porquePorAlternativa": {
              "a": "Certa — só a Pasta2 muda de lugar; a Pasta1 fica vazia no lugar (a árvore mostra só as pastas — a Pasta1 vazia continua na raiz, fora de Temp)",
              "b": "Errada — a Pasta1 não foi movida",
              "c": "Errada — quem foi movida foi a Pasta2, não a Pasta1",
              "d": "Errada — Temp recolhida não mostra a estrutura resultante",
              "e": "Errada — a Pasta1 não foi para Temp, nem a Pasta2 ficou dentro dela."
            }
          }
        ]
      },
      {
        "id": "Q2",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, 07/12/2025, Q63 — PDF oficial TJSP2503/001, Versão 1; gabarito oficial, Versão 1: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q2",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Um usuário abriu uma pasta local em seu computador, por meio do Explorador de Arquivos do MS-Windows 11, ambos na configuração padrão, e nela estavam somente os seguintes arquivos vazios:\nnormas_sindicato.txt\nbusca_indicios.txt\nindicativo_correto.txt\nIntroducao.txt\nprocesso_inicial.txt\nEm seguida, usou a barra de pesquisa do Explorador de Arquivos na mesma pasta, para pesquisar nessa pasta pelo nome dos arquivos com o seguinte padrão de pesquisa:\nind*\nQuanto aos arquivos retornados como resultado dessa pesquisa, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "apareceram os arquivos busca_indicios.txt e indicativo_correto.txt, apenas.",
                "correta": true,
                "glosa": "só as palavras \"indicios\" e \"indicativo\" começam por \"ind\"."
              },
              {
                "letra": "b",
                "texto": "apareceram os arquivos normas_sindicato.txt, busca_indicios.txt, indicativo_correto.txt, Introducao.txt e processo_inicial.txt.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "apareceu o arquivo indicativo_correto.txt, apenas.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "apareceram os arquivos normas_sindicato.txt, busca_indicios.txt e indicativo_correto.txt, apenas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "nenhum arquivo coincide com o padrão de pesquisa.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede os arquivos que casam com o padrão ind* — palavras que COMEÇAM por \"ind\".",
            "porquePorAlternativa": {
              "a": "Certa — \"indicios\" (busca_indicios.txt) e \"indicativo\" (indicativo_correto.txt) começam por \"ind\"",
              "b": "Errada — inclui todos: \"normas_sindicato\", \"Introducao\" e \"processo_inicial\" não têm palavra começando por \"ind\"",
              "c": "Errada — falta busca_indicios.txt: \"indicios\" também começa por \"ind\"",
              "d": "Errada — inclui normas_sindicato.txt: nenhuma palavra dele (\"normas\", \"sindicato\") começa por \"ind\"",
              "e": "Errada — dois arquivos coincidem com o padrão."
            }
          },
          {
            "id": "Q2-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Na mesma pasta, com os mesmos 5 arquivos, o usuário pesquisa pelo padrão {{negrito|pro}}*. Quanto aos arquivos retornados, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "apareceu o arquivo processo_inicial.txt, apenas.",
                "correta": true,
                "glosa": "só a palavra \"processo\" começa por \"pro\"."
              },
              {
                "letra": "b",
                "texto": "apareceram os arquivos busca_indicios.txt e indicativo_correto.txt, apenas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "apareceram os arquivos processo_inicial.txt e Introducao.txt, apenas.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "nenhum arquivo coincide com o padrão de pesquisa.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "apareceram todos os arquivos.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede os arquivos que casam com pro* — palavras que COMEÇAM por \"pro\".",
            "porquePorAlternativa": {
              "a": "Certa — só \"processo\" (processo_inicial.txt) começa por \"pro\"",
              "b": "Errada — \"busca\", \"indicios\", \"indicativo\" e \"correto\" não começam por \"pro\"",
              "c": "Errada — \"Introducao\" começa por \"Int\", não por \"pro\"",
              "d": "Errada — processo_inicial.txt coincide",
              "e": "Errada — só um arquivo coincide."
            }
          },
          {
            "id": "Q2-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Na mesma pasta, com os mesmos 5 arquivos, o usuário pesquisa pelo padrão {{negrito|in}}*. Quanto aos arquivos retornados, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "apareceram os arquivos busca_indicios.txt e indicativo_correto.txt, apenas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "apareceram os arquivos busca_indicios.txt, indicativo_correto.txt, Introducao.txt e processo_inicial.txt.",
                "correta": true,
                "glosa": "as palavras \"indicios\", \"indicativo\", \"Introducao\" e \"inicial\" começam por \"in\"."
              },
              {
                "letra": "c",
                "texto": "apareceu o arquivo indicativo_correto.txt, apenas.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "apareceram os arquivos normas_sindicato.txt, busca_indicios.txt e indicativo_correto.txt, apenas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "nenhum arquivo coincide com o padrão de pesquisa.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede os arquivos que casam com in* — palavras que COMEÇAM por \"in\".",
            "porquePorAlternativa": {
              "a": "Errada — faltam Introducao.txt (\"Introducao\" começa por \"In\") e processo_inicial.txt (\"inicial\" começa por \"in\")",
              "b": "Certa — \"indicios\", \"indicativo\", \"Introducao\" e \"inicial\" começam por \"in\"",
              "c": "Errada — faltam os outros três",
              "d": "Errada — inclui normas_sindicato.txt, que não tem palavra começando por \"in\" (\"normas\", \"sindicato\")",
              "e": "Errada — quatro arquivos coincidem."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "titulo": "Windows 11: Área de Transferência e Visão de Tarefas",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Área de Transferência (histórico)",
        "texto": "A Área de Transferência guarda o que você copiou (Ctrl+C) ou recortou (Ctrl+X). Com o histórico ativado, pressione {{negrito|Windows + V}} para abrir a lista dos últimos itens copiados (até 25) e escolher qual colar. {{negrito|Fixar}} um item (ícone de alfinete, ou menu de três pontos → Fixar) é marcá-lo como usado com frequência: o item fixado {{negrito|permanece no histórico mesmo após reiniciar o computador}} e {{negrito|não é apagado}} por \"Limpar tudo\" nem para dar lugar a novos itens. Os itens NÃO fixados somem ao reiniciar. Não existem duas Áreas de Transferência (uma de texto e outra de imagem) — é uma só. A Área de Transferência não copia de um computador para outro por e-mail — isso seria sincronização em nuvem, outro recurso. {{negrito|Windows + H}} abre o ditado por voz — não abre o histórico."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Atalhos de janela",
        "texto": "{{negrito|Windows + Tab}} abre a {{negrito|Visão de Tarefas}} (mostra as janelas abertas e as Áreas de Trabalho virtuais). {{negrito|Windows + D}} mostra a Área de Trabalho (minimiza as janelas). {{negrito|Alt + Tab}} alterna entre as janelas abertas. A tecla Windows sozinha abre o menu Iniciar. {{negrito|Windows + I}} abre as Configurações.",
        "chaves": "{{negrito|Win+V = histórico da Área de Transferência}}; {{negrito|fixado sobrevive ao reinício}} (não fixado, não); {{negrito|Win+Tab = Visão de Tarefas}}; Win+D = Área de Trabalho; Alt+Tab = alternar janelas; Win+H = ditado, não histórico."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Win+V abre o histórico, o fixado sobrevive ao reinício, Win+Tab é a Visão de Tarefas e Win+H é ditado."
      }
    ],
    "insight": "Se cobrou \"Área de Transferência\" → procure o FIXAR e o ATALHO: o histórico permite fixar itens usados com frequência, e se abre com Win+V. Na Q3, a pegadinha é o Win+H e as \"duas Áreas\" inventadas. Se cobrou \"atalho\" → pergunte: qual JANELA ele abre? Na Q4, a pegadinha é trocar a Visão de Tarefas por outro recurso do Windows (Narrador, Assistência Rápida, Iniciar, Facilidade de Acesso) — cada atalho abre uma coisa só.",
    "questoes": [
      {
        "id": "Q3",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q77 — Qconcursos Q3174089; gabarito oficial definitivo, Versão 3: E — na Versão 1 do caderno, letra B; ordem apresentada: Versão 1, PDF oficial TJSP2401/001",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q3",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa correta em relação à Área de Transferência do sistema operacional Windows 11.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Uma novidade do Windows 11 é a cópia de textos e imagens da Área de Transferência de um computador para outro, transferidos por meio de e-mails.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "O histórico da Área de Transferência permite fixar itens usados com frequência.",
                "correta": true,
                "glosa": "fixar é o recurso do histórico para os itens de uso frequente."
              },
              {
                "letra": "c",
                "texto": "Diferentemente da versão presente no Windows 10, no Windows 11 foram criadas duas Áreas de Transferência: uma para textos (ATText) e outra para imagens (ATFig).",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Fixar um item na Área de Transferência não impede que ele seja removido do seu histórico para dar espaço a novos itens.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Para se chegar ao histórico da Área de Transferência, deve-se pressionar a tecla do logotipo Windows + H.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a alternativa CORRETA sobre a Área de Transferência do Windows 11.",
            "porquePorAlternativa": {
              "a": "Errada — a Área de Transferência não copia de um computador para outro por e-mail",
              "b": "Certa — o histórico (Win+V) permite fixar os itens usados com frequência",
              "c": "Errada — não existem duas Áreas de Transferência (ATText/ATFig é invenção)",
              "d": "Errada — inverte: o item FIXADO não é removido para dar lugar a novos itens — ele fica; são os não fixados que saem",
              "e": "Errada — o atalho do histórico é {{negrito|Windows + V}}; Windows + H abre o ditado por voz."
            }
          },
          {
            "id": "Q3-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Para abrir o histórico da Área de Transferência do Windows 11, deve-se pressionar",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a tecla do logotipo Windows + V.",
                "correta": true,
                "glosa": "Win+V abre o histórico."
              },
              {
                "letra": "b",
                "texto": "a tecla do logotipo Windows + H.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "a tecla do logotipo Windows + C.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ctrl + V.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a tecla do logotipo Windows + X.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o ATALHO que abre o histórico.",
            "porquePorAlternativa": {
              "a": "Certa — Windows + V abre o histórico da Área de Transferência",
              "b": "Errada — Windows + H abre o ditado por voz",
              "c": "Errada — Windows + C não abre o histórico",
              "d": "Errada — Ctrl + V cola o ÚLTIMO item copiado, não abre o histórico",
              "e": "Errada — Windows + X abre o menu de acesso rápido (WinX)."
            }
          },
          {
            "id": "Q3-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Sobre o item fixado no histórico da Área de Transferência do Windows 11, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ele é excluído ao reiniciar o computador.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "ele permanece no histórico mesmo após a reinicialização.",
                "correta": true,
                "glosa": "fixado sobrevive ao reinício."
              },
              {
                "letra": "c",
                "texto": "ele só pode ficar fixado por 24 horas.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "ele é copiado automaticamente para todos os computadores da rede.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ele não pode ser desfixado.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que acontece com o item FIXADO.",
            "porquePorAlternativa": {
              "a": "Errada — quem some ao reiniciar é o item NÃO fixado; o fixado permanece",
              "b": "Certa — o item fixado fica no histórico após a reinicialização",
              "c": "Errada — não há prazo de 24 horas para o item fixado",
              "d": "Errada — fixar não sincroniza nada: a sincronização entre dispositivos é outro ajuste",
              "e": "Errada — dá para desfixar o item (mesmo menu, \"Desafixar\")."
            }
          }
        ]
      },
      {
        "id": "Q4",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q78 — Qconcursos Q3252546; gabarito oficial definitivo, Versão 4: B; ordem apresentada: Versão 4 do caderno, PDF oficial TJSP2401/004",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q4",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Um usuário de um computador com o sistema operacional Windows 11, em sua configuração padrão, utilizou o atalho Windows + Tab, que abriu",
            "alternativas": [
              {
                "letra": "a",
                "texto": "a aba do Narrador.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a Visão de Tarefas.",
                "correta": true,
                "glosa": "Win+Tab abre a Visão de Tarefas."
              },
              {
                "letra": "c",
                "texto": "a Assistência Rápida.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o menu Iniciar.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "as definições de Facilidade de Acesso.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que o atalho Windows + Tab abre.",
            "porquePorAlternativa": {
              "a": "Errada — o Narrador é o leitor de tela do Windows, aberto por outro atalho (Windows + Ctrl + Enter)",
              "b": "Certa — Windows + Tab abre a Visão de Tarefas (janelas abertas e Áreas de Trabalho virtuais)",
              "c": "Errada — a Assistência Rápida é outro aplicativo (suporte remoto)",
              "d": "Errada — o menu Iniciar abre com a tecla Windows sozinha",
              "e": "Errada — Facilidade de Acesso fica nas Configurações (Windows + I)."
            }
          },
          {
            "id": "Q4-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Um usuário de um computador com o sistema operacional Windows 11, em sua configuração padrão, utilizou o atalho Windows + D, que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "abriu a Visão de Tarefas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "mostrou a Área de Trabalho, minimizando as janelas abertas.",
                "correta": true,
                "glosa": "Win+D mostra a Área de Trabalho."
              },
              {
                "letra": "c",
                "texto": "abriu o menu Iniciar.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "abriu a Central de Notificações.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "abriu o Explorador de Arquivos.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que o atalho Windows + D faz.",
            "porquePorAlternativa": {
              "a": "Errada — a Visão de Tarefas abre com Windows + Tab",
              "b": "Certa — Windows + D mostra a Área de Trabalho (minimiza as janelas; apertar de novo restaura)",
              "c": "Errada — o menu Iniciar abre com a tecla Windows sozinha",
              "d": "Errada — a Central de Notificações abre com Windows + N",
              "e": "Errada — o Explorador de Arquivos abre com Windows + E."
            }
          },
          {
            "id": "Q4-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Um usuário de um computador com o sistema operacional Windows 11, em sua configuração padrão, utilizou o atalho Alt + Tab, que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "abriu a Visão de Tarefas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "abriu o seletor para alternar entre as janelas abertas.",
                "correta": true,
                "glosa": "Alt+Tab alterna entre janelas."
              },
              {
                "letra": "c",
                "texto": "abriu o menu Iniciar.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "abriu o histórico da Área de Transferência.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "abriu as Configurações.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que o atalho Alt + Tab faz.",
            "porquePorAlternativa": {
              "a": "Errada — a Visão de Tarefas abre com Windows + Tab",
              "b": "Certa — Alt + Tab alterna entre as janelas abertas",
              "c": "Errada — o menu Iniciar abre com a tecla Windows sozinha",
              "d": "Errada — o histórico da Área de Transferência abre com Windows + V",
              "e": "Errada — as Configurações abrem com Windows + I."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "titulo": "Excel: SE aninhado com OU e MAIOR/MENOR",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "SE, OU, MAIOR, MENOR, SOMA",
        "texto": "=SE(teste; valor_se_verdadeiro; valor_se_falso): resolve o teste primeiro; se for verdadeiro, devolve o 2º argumento; se for falso, devolve o 3º. =OU(a;b): verdadeiro se {{negrito|PELO MENOS UM}} for verdadeiro. =MAIOR(intervalo;k): o k-ésimo MAIOR valor do intervalo. =MENOR(intervalo;k): o k-ésimo MENOR valor. =SOMA(intervalo; célula): soma todos os valores do intervalo mais a célula. O ponto-e-vírgula ; separa os argumentos."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "resolver de dentro para fora",
        "texto": "1) Monte a tabela com os valores; 2) resolva os testes e as funções internas (OU, MAIOR, MENOR); 3) escolha o ramo do SE; 4) some só o ramo escolhido.\nExemplo trabalhado (Q5) — tabela: A1=1, B1=2, C1=3; A2=2, B2=4, C2=5; A3=8, B3=7, C3=8. Fórmula: =SE(OU(A1>A2;A3>A1);SOMA(B1;C3;A2);SOMA(B1:C3;A2)). OU(1>2; 8>1) = OU(FALSO; VERDADEIRO) = {{negrito|VERDADEIRO}} → ramo verdadeiro: SOMA(B1;C3;A2) = 2 + 8 + 2 = {{negrito|12}}.\nExemplo trabalhado (Q6) — tabela: A1=2, B1=2, C1=5; A2=3, B2=1, C2=2; A3=4, B3=5, C3=5. Fórmula: =SE(MAIOR(A2:C3;2)<5;MENOR(A1:B3;3)+B2;MENOR(A1:B3;3)+B1). MAIOR(A2:C3;2): valores 3, 1, 2, 4, 5, 5 → 2º maior = {{negrito|5}}; 5<5 é {{negrito|FALSO}} (igual não é menor) → ramo falso: MENOR(A1:B3;3): valores 2, 2, 3, 1, 4, 5 → 3º menor = {{negrito|2}}; 2 + B1(2) = {{negrito|4}}.",
        "chaves": "OU = basta um verdadeiro; {{negrito|MAIOR/MENOR contam com repetição}} (o 2º maior de 5, 5, 4 é 5, não 4); 5<5 é falso; SOMA(intervalo) soma o retângulo inteiro; o SE só executa UM dos dois ramos."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Teste primeiro, OU basta um verdadeiro, MAIOR e MENOR contam a repetição, cinco menor que cinco é falso e o SE só executa um ramo."
      }
    ],
    "insight": "Se cobrou \"fórmula com SE\" → resolva o TESTE primeiro e só depois some o ramo certo. Na Q5, a pegadinha é o OU: basta A3>A1 ser verdadeiro para cair no primeiro ramo — quem exige os dois verdadeiros cai no ramo falso (31). Na Q6, a pegadinha é o 5<5: igual NÃO é menor — o teste é falso, e quem lê \"menor ou igual\" resolve o ramo errado (3).",
    "questoes": [
      {
        "id": "Q5",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q81 — Qconcursos Q3174093; gabarito oficial definitivo, Versão 3: A — na Versão 1 do caderno, letra C; ordem apresentada: Versão 1, PDF oficial TJSP2401/001",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q5",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Foi criada a seguinte planilha no MS-Excel, presente no Microsoft-365 (tendo como referência a versão 2016), em português e em sua configuração padrão.\nTabela: A1=1, B1=2, C1=3; A2=2, B2=4, C2=5; A3=8, B3=7, C3=8.\nPosteriormente, na célula A4 foi inserida a seguinte fórmula:\n=SE(OU(A1>A2;A3>A1);SOMA(B1;C3;A2);SOMA(B1:C3;A2))\nO resultado produzido em A4 é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "18",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "29",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "12",
                "correta": true,
                "glosa": "OU verdadeiro → SOMA(B1;C3;A2) = 2 + 8 + 2."
              },
              {
                "letra": "d",
                "texto": "31",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "40",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o RESULTADO da fórmula em A4.",
            "porquePorAlternativa": {
              "a": "18 — Errada: 18 sairia se no lugar de A2 (2) fosse usado A3 (8): 2 + 8 + 8",
              "b": "29 — Errada: 29 é só a soma do retângulo B1:C3 (2+3+4+5+7+8) — faltou somar o A2 do ramo falso",
              "c": "12 — Certa: OU(1>2; 8>1) = OU(F; V) = V → SOMA(B1;C3;A2) = 2 + 8 + 2 = 12",
              "d": "31 — Errada: 31 é o resultado do ramo FALSO (SOMA(B1:C3;A2) = 29 + 2) — é o que daria se o OU fosse falso",
              "e": "40 — Errada: 40 é a soma de TODA a tabela (A1:C3), não de nenhum dos ramos."
            }
          },
          {
            "id": "Q5-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Na mesma planilha, com {{negrito|A3 = 0}} (em vez de 8), a fórmula =SE(OU(A1>A2;A3>A1);SOMA(B1;C3;A2);SOMA(B1:C3;A2)) inserida em A4 produz:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "12",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "29",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "31",
                "correta": true,
                "glosa": "OU falso → SOMA(B1:C3;A2) = 29 + 2."
              },
              {
                "letra": "d",
                "texto": "24",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "40",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o RESULTADO com A3 = 0.",
            "porquePorAlternativa": {
              "a": "12 — Errada: 12 é o resultado do ramo verdadeiro, que não é o caso aqui",
              "b": "29 — Errada: 29 é só o retângulo B1:C3 — faltou somar o A2",
              "c": "31 — Certa: OU(1>2; 0>1) = OU(F; F) = F → SOMA(B1:C3;A2) = (2+3+4+5+7+8) + 2 = 31",
              "d": "24 — Errada: nenhum ramo dá 24 com estes valores",
              "e": "40 — Errada: 40 é a soma de toda a tabela original (com A3 = 8), não deste cálculo."
            }
          },
          {
            "id": "Q5-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Na mesma planilha, com {{negrito|C3 = 20}} (em vez de 8), a fórmula =SE(OU(A1>A2;A3>A1);SOMA(B1;C3;A2);SOMA(B1:C3;A2)) inserida em A4 produz:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "12",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "24",
                "correta": true,
                "glosa": "OU verdadeiro → SOMA(B1;C3;A2) = 2 + 20 + 2."
              },
              {
                "letra": "c",
                "texto": "31",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "29",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "40",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o RESULTADO com C3 = 20.",
            "porquePorAlternativa": {
              "a": "12 — Errada: 12 é o resultado com C3 = 8 (o valor original)",
              "b": "24 — Certa: OU(1>2; 8>1) = V → SOMA(B1;C3;A2) = 2 + 20 + 2 = 24",
              "c": "31 — Errada: 31 é o resultado do ramo falso, que não é o caso aqui",
              "d": "29 — Errada: 29 é só o retângulo B1:C3 (com C3 = 8)",
              "e": "40 — Errada: nenhum ramo dá 40 com estes valores."
            }
          }
        ]
      },
      {
        "id": "Q6",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, 07/12/2025, Q59 — PDF oficial TJSP2503/001, Versão 1; gabarito oficial, Versão 1: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q6",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A planilha a seguir foi elaborada por meio do MS-Excel 365, em sua configuração padrão:\nTabela: A1=2, B1=2, C1=5; A2=3, B2=1, C2=2; A3=4, B3=5, C3=5.\nAssinale a alternativa que apresenta corretamente o valor retornado pela fórmula\n=SE(MAIOR(A2:C3;2)<5;MENOR(A1:B3;3)+B2;MENOR(A1:B3;3)+B1) após esta ser inserida na célula A4.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "1",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "4",
                "correta": true,
                "glosa": "teste falso → MENOR(A1:B3;3) + B1 = 2 + 2."
              },
              {
                "letra": "e",
                "texto": "5",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o VALOR retornado pela fórmula.",
            "porquePorAlternativa": {
              "a": "2 — Errada: 2 é o MENOR(A1:B3;3) — faltou somar o B1 do ramo falso",
              "b": "1 — Errada: 1 é o menor valor de A2:C3 (o B2) — não é o resultado da fórmula",
              "c": "3 — Errada: 3 é o valor de A2 — não é resultado de nenhuma parte da fórmula",
              "d": "4 — Certa: MAIOR(A2:C3;2) = 5; 5<5 é FALSO → MENOR(A1:B3;3) = 2; 2 + B1(2) = 4",
              "e": "5 — Errada: 5 é o MAIOR(A2:C3;2) — quem para no teste e não resolve o resto marca 5."
            }
          },
          {
            "id": "Q6-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Na mesma planilha, com {{negrito|B2 = 9}} (em vez de 1), a fórmula =SE(MAIOR(A2:C3;2)<5;MENOR(A1:B3;3)+B2;MENOR(A1:B3;3)+B1) inserida em A4 retorna:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "1",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "4",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "5",
                "correta": true,
                "glosa": "teste falso → MENOR(A1:B3;3) + B1 = 3 + 2."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o VALOR com B2 = 9.",
            "porquePorAlternativa": {
              "a": "2 — Errada: 2 é o MENOR(A1:B3;3) da planilha original (com B2 = 1)",
              "b": "1 — Errada: 1 não aparece em nenhum cálculo com B2 = 9",
              "c": "3 — Errada: 3 é o MENOR(A1:B3;3) com B2 = 9 — faltou somar o B1",
              "d": "4 — Errada: 4 é o resultado com B2 = 1 (o valor original)",
              "e": "5 — Certa: MAIOR(A2:C3;2) = 5 (valores 3, 9, 2, 4, 5, 5); 5<5 é FALSO → MENOR(A1:B3;3) = 3 (valores 2, 2, 3, 9, 4, 5); 3 + B1(2) = 5."
            }
          },
          {
            "id": "Q6-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Na mesma planilha (valores originais), com a fórmula alterada para =SE(MAIOR(A2:C3;2)<6;MENOR(A1:B3;3)+B2;MENOR(A1:B3;3)+B1) inserida em A4, o valor retornado é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "1",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3",
                "correta": true,
                "glosa": "teste verdadeiro → MENOR(A1:B3;3) + B2 = 2 + 1."
              },
              {
                "letra": "d",
                "texto": "4",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "5",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o VALOR com o teste < 6.",
            "porquePorAlternativa": {
              "a": "2 — Errada: 2 é o MENOR(A1:B3;3) — faltou somar o B2 do ramo verdadeiro",
              "b": "1 — Errada: 1 é o B2 — não é o resultado",
              "c": "3 — Certa: MAIOR(A2:C3;2) = 5; 5<6 é VERDADEIRO → MENOR(A1:B3;3) = 2; 2 + B2(1) = 3",
              "d": "4 — Errada: 4 é o resultado com o teste < 5 (o original)",
              "e": "5 — Errada: 5 é o MAIOR(A2:C3;2) — quem para no teste marca 5."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "titulo": "Excel: funções de texto (CONCATENAR, MAIÚSCULA, MINÚSCULA)",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "CONCATENAR, MAIÚSCULA, MINÚSCULA",
        "texto": "=CONCATENAR(texto1;texto2;...) junta os textos {{negrito|sem acrescentar nada}} — sem espaço, sem vírgula, sem hífen. O espaço só entra se estiver DENTRO de um dos textos (ex.: \" \" ou \"de \" com espaço). =MAIÚSCULA(texto) passa TODAS as letras para maiúsculas. =MINÚSCULA(texto) passa TODAS as letras para minúsculas."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "resolver de dentro para fora",
        "texto": "1) Resolva primeiro as funções internas (MAIÚSCULA, MINÚSCULA); 2) junte os resultados no CONCATENAR, {{negrito|na ordem dos argumentos}}; 3) confira letra por letra — um espaço ou uma maiúscula fora do lugar muda o resultado.\nExemplo trabalhado (Q7): =CONCATENAR(\"casa\";\"de\";\"barro\") = \"casa\" + \"de\" + \"barro\" = {{negrito|\"casadebarro\"}} — sem espaços, porque nenhum argumento tem espaço.\nExemplo trabalhado (Q8): B2=\"abC\", C3=\"ABC\". C5 =MAIÚSCULA(B2) = {{negrito|\"ABC\"}}; C6 =MINÚSCULA(C3) = {{negrito|\"abc\"}}; C7 =CONCATENAR(C5;C6) = \"ABC\" + \"abc\" = {{negrito|\"ABCabc\"}}.",
        "chaves": "CONCATENAR não põe espaço sozinho; MAIÚSCULA/MINÚSCULA mudam TODAS as letras; a ordem dos argumentos é a ordem do resultado; o ; separa argumentos e não entra no texto."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "CONCATENAR não põe espaço sozinho, MAIÚSCULA e MINÚSCULA mudam todas as letras e a ordem dos argumentos é a ordem do resultado."
      }
    ],
    "insight": "Se cobrou \"CONCATENAR\" → procure o ESPAÇO: ele só existe se estiver dentro de um argumento. Na Q7, a pegadinha é \"casa de barro\": parece certo, mas a fórmula não tem nenhum \" \" — por isso sai \"casadebarro\". Se cobrou \"MAIÚSCULA/MINÚSCULA\" → confira QUAL célula cada função recebe. Na Q8, a pegadinha é inverter as funções: MAIÚSCULA vai para B2 (\"abC\") e MINÚSCULA para C3 (\"ABC\") — inverter dá \"abcABC\".",
    "questoes": [
      {
        "id": "Q7",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q82 — Qconcursos Q3174094; gabarito oficial definitivo, Versão 3: B — na Versão 1 do caderno, letra E; ordem apresentada: Versão 1, PDF oficial TJSP2401/001",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q7",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "No MS-Excel, presente no Microsoft-365 (tendo como referência a versão 2016), em português e em sua configuração, uma planilha possui as células A1, A2 e A3, respectivamente, com os seguintes conteúdos, sem as aspas:\nA1: \"casa\"\nA2: \"de\"\nA3: \"barro\"\nNa célula B1, está presente a seguinte fórmula:\n=CONCATENAR(A1;A2;A3)\nAssinale a alternativa que apresenta o resultado produzido em B1.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "casa de barro",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "casa,de,barro",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "casa;de;barro",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "casa-de-barro",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "casadebarro",
                "correta": true,
                "glosa": "os três textos juntos, sem nada entre eles."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o RESULTADO de CONCATENAR(\"casa\";\"de\";\"barro\").",
            "porquePorAlternativa": {
              "a": "Errada — \"casa de barro\" tem espaços, mas nenhum argumento tem espaço",
              "b": "Errada — a vírgula não está em nenhum argumento (a vírgula não entra no resultado)",
              "c": "Errada — o ; separa os argumentos, não entra no texto",
              "d": "Errada — não há \"-\" em nenhum argumento",
              "e": "Certa — CONCATENAR junta sem acrescentar nada: \"casa\"+\"de\"+\"barro\" = \"casadebarro\"."
            }
          },
          {
            "id": "Q7-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Na mesma planilha, com A1=\"bom\", A2=\" dia\" (com espaço antes de \"dia\") e A3=\"!\", a fórmula =CONCATENAR(A1;A2;A3) em B1 produz:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "bom dia!",
                "correta": true,
                "glosa": "o espaço está dentro de A2."
              },
              {
                "letra": "b",
                "texto": "bomdia!",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "bom dia !",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "bomdia !",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "bom dia",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o RESULTADO com A2=\" dia\".",
            "porquePorAlternativa": {
              "a": "Certa — \"bom\" + \" dia\" + \"!\" = \"bom dia!\": o espaço vem de dentro de A2",
              "b": "Errada — ignora o espaço que está em A2",
              "c": "Errada — põe um espaço antes de \"!\" que não existe em A3",
              "d": "Errada — tira o espaço de A2 e põe um antes de \"!\" — dois erros",
              "e": "Errada — falta o \"!\" de A3."
            }
          },
          {
            "id": "Q7-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Na mesma planilha (A1=\"casa\", A2=\"de\", A3=\"barro\"), com a fórmula =CONCATENAR(A1;\" \";A2;\" \";A3) em B1, o resultado é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "casadebarro",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "casa de barro",
                "correta": true,
                "glosa": "os \" \" entre os argumentos põem os espaços."
              },
              {
                "letra": "c",
                "texto": "casa debarro",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "casade barro",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "casa de barro .",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o RESULTADO com \" \" entre os argumentos.",
            "porquePorAlternativa": {
              "a": "Errada — é o resultado SEM os \" \" (a fórmula original)",
              "b": "Certa — \"casa\" + \" \" + \"de\" + \" \" + \"barro\" = \"casa de barro\"",
              "c": "Errada — falta o espaço entre \"casa\" e \"de\"",
              "d": "Errada — falta o espaço entre \"de\" e \"barro\"",
              "e": "Errada — acrescenta um espaço e um ponto que não estão na fórmula."
            }
          }
        ]
      },
      {
        "id": "Q8",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q82 — Qconcursos Q3252550; gabarito oficial definitivo, Versão 4: A; ordem apresentada: Versão 4 do caderno, PDF oficial TJSP2401/004",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q8",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "No MS-Excel, presente no Microsoft-365 (tendo como referência a versão 2016), em português e em sua configuração, uma planilha possui os seguintes valores nas células a seguir.\nB2: abC\nC3: ABC\nConsidere que as seguintes fórmulas foram inseridas nas células C5, C6 e C7:\nC5: =MAIÚSCULA(B2)\nC6: =MINÚSCULA(C3)\nC7: =CONCATENAR(C5;C6)\nAssinale a alternativa que apresenta o resultado produzido em C7.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ABCabc",
                "correta": true,
                "glosa": "MAIÚSCULA(\"abC\") = \"ABC\"; MINÚSCULA(\"ABC\") = \"abc\"."
              },
              {
                "letra": "b",
                "texto": "abcabc",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "abcABC",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "AbCaBC",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ABcabc",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o RESULTADO em C7.",
            "porquePorAlternativa": {
              "a": "Certa — MAIÚSCULA(\"abC\") = \"ABC\"; MINÚSCULA(\"ABC\") = \"abc\"; CONCATENAR(\"ABC\";\"abc\") = \"ABCabc\"",
              "b": "Errada — é o resultado se MINÚSCULA fosse aplicada nas duas células",
              "c": "Errada — é o resultado com as funções INVERTIDAS (MINÚSCULA em B2, MAIÚSCULA em C3)",
              "d": "Errada — mistura as letras sem aplicar as funções (não é resultado de MAIÚSCULA nem de MINÚSCULA)",
              "e": "Errada — \"ABc\" não é MAIÚSCULA(\"abC\"): o \"c\" ficou minúsculo."
            }
          },
          {
            "id": "Q8-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Na mesma planilha, com B2=\"xYz\" e C3=\"PQr\", as fórmulas C5 =MAIÚSCULA(B2), C6 =MINÚSCULA(C3) e C7 =CONCATENAR(C5;C6) produzem em C7:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "XYZpqr",
                "correta": true,
                "glosa": "MAIÚSCULA(\"xYz\") = \"XYZ\"; MINÚSCULA(\"PQr\") = \"pqr\"."
              },
              {
                "letra": "b",
                "texto": "xyzPQR",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "XYZPQR",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "xyzpqr",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "XyzPqr",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o RESULTADO em C7 com os novos valores.",
            "porquePorAlternativa": {
              "a": "Certa — MAIÚSCULA(\"xYz\") = \"XYZ\"; MINÚSCULA(\"PQr\") = \"pqr\"; CONCATENAR = \"XYZpqr\"",
              "b": "Errada — funções invertidas",
              "c": "Errada — MAIÚSCULA nas duas células",
              "d": "Errada — MINÚSCULA nas duas células",
              "e": "Errada — não aplica as funções (mantém as letras como estavam)."
            }
          },
          {
            "id": "Q8-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Na mesma planilha (B2=\"abC\", C3=\"ABC\"), com as fórmulas trocadas — C5 =MINÚSCULA(B2), C6 =MAIÚSCULA(C3) e C7 =CONCATENAR(C5;C6) — o resultado em C7 é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ABCabc",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "abcABC",
                "correta": true,
                "glosa": "MINÚSCULA(\"abC\") = \"abc\"; MAIÚSCULA(\"ABC\") = \"ABC\"."
              },
              {
                "letra": "c",
                "texto": "abcabc",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "ABCABC",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "AbcAbc",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o RESULTADO com as funções invertidas.",
            "porquePorAlternativa": {
              "a": "Errada — é o resultado com as funções na ordem original",
              "b": "Certa — MINÚSCULA(\"abC\") = \"abc\"; MAIÚSCULA(\"ABC\") = \"ABC\"; CONCATENAR = \"abcABC\"",
              "c": "Errada — MINÚSCULA nas duas células",
              "d": "Errada — MAIÚSCULA nas duas células",
              "e": "Errada — não aplica as funções."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "titulo": "Word: formatação de caracteres passo a passo",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Negrito, Itálico, Sublinhado e Tachado são botões de ALTERNÂNCIA (liga/desliga)",
        "texto": "Apertar o botão muda o estado da formatação para o texto que será digitado a seguir — ou para a seleção. Apertar de novo desliga. O espaço digitado herda a formatação, mas não conta como palavra."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Ctrl+Z desfaz UMA ação por vez, da última para a primeira",
        "texto": "Aplicou Sublinhado, depois Tachado, depois Ctrl+Z: o Ctrl+Z desfaz SÓ o Tachado (a última ação). Para desfazer o Sublinhado também, é preciso outro Ctrl+Z."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Botão com seleção mista",
        "texto": "Quando a seleção tem palavras com e sem a formatação, o botão segue a formatação da {{negrito|PRIMEIRA palavra da seleção}}: se a primeira palavra TEM a formatação, o clique DESLIGA em toda a seleção; se NÃO TEM, o clique LIGA em toda a seleção.\nExemplo trabalhado (Q9): \"maçã\" com estilo Normal → Sublinhado (liga) → Tachado (liga) → Ctrl+Z desfaz só o Tachado → fica {{negrito|Sublinhado, sem Tachado}}.\nExemplo trabalhado (Q10) — passos 1 a 15, digitando \"TRIBUNAL DE JUSTIÇA DO ESTADO\": passo 1 liga Sublinhado → TRIBUNAL (S); DE (S); passo 5 liga Negrito; passo 7 liga Itálico → JUSTIÇA (S+N+I); passo 9 desliga Negrito; DO (S+I); passo 13 desliga Sublinhado; passo 14 desliga Itálico; ESTADO (nada). Antes do passo 17: Negrito = 1 (JUSTIÇA), Itálico = 2 (JUSTIÇA, DO), Sublinhado = 4 (TRIBUNAL, DE, JUSTIÇA, DO). Passo 17: seleciona tudo e pressiona Sublinhado — a primeira palavra, TRIBUNAL, ESTÁ sublinhada → o botão DESLIGA o sublinhado de todas → Sublinhado = {{negrito|0}}. Final: {{negrito|1, 2 e 0}}.",
        "chaves": "botão é liga/desliga; Ctrl+Z desfaz uma ação por vez, da última para a primeira; com seleção mista, o botão segue a primeira palavra; espaço herda a formatação mas não é palavra."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O botão é liga e desliga, Ctrl+Z desfaz uma ação por vez da última para a primeira e com seleção mista o botão segue a primeira palavra."
      }
    ],
    "insight": "Se cobrou \"Ctrl+Z\" → pergunte: qual foi a ÚLTIMA ação? Só ela é desfeita. Na Q9, a pegadinha é achar que Ctrl+Z desfaz tudo: ele desfaz só o Tachado. Se cobrou \"selecionou tudo e apertou o botão\" → olhe a PRIMEIRA palavra: ela decide o que o botão faz. Na Q10, a pegadinha é o passo 17: quem acha que o botão LIGA o sublinhado em todas marca 5 — a primeira palavra já está sublinhada, então o botão DESLIGA.",
    "questoes": [
      {
        "id": "Q9",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q79 — Qconcursos Q3252547; gabarito oficial definitivo, Versão 4: E; ordem apresentada: Versão 4 do caderno, PDF oficial TJSP2401/004",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q9",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Um usuário do MS-Word, aplicativo presente no Microsoft 365, em português e em configuração padrão (tendo como base a versão 2016), selecionou a palavra \"maçã\" de um parágrafo de um documento que estava sendo editado, sendo que essa palavra estava com o estilo de fonte Normal. Em seguida, aplicou a essa palavra o estilo de fonte Sublinhado e, posteriormente, o efeito de fonte Tachado.\nCaso o atalho de teclado Ctrl+Z seja aplicado imediatamente após essa última ação, é correto afirmar que a palavra \"maçã\", inicialmente selecionada,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ficará com um tamanho de fonte maior.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permanecerá com o efeito Tachado e ficará sem o estilo de fonte Sublinhado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ficará sem o estilo de fonte Sublinhado e sem o efeito Tachado.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "ficará com um tamanho de fonte menor.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "permanecerá com o estilo de fonte Sublinhado e ficará sem o efeito Tachado.",
                "correta": true,
                "glosa": "o Ctrl+Z desfaz só o Tachado."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que acontece com \"maçã\" após o Ctrl+Z.",
            "porquePorAlternativa": {
              "a": "Errada — o tamanho da fonte não muda em nenhum passo",
              "b": "Errada — inverte: o Ctrl+Z desfaz o Tachado (última ação), não o Sublinhado",
              "c": "Errada — o Sublinhado foi aplicado ANTES do Tachado; um só Ctrl+Z não o desfaz",
              "d": "Errada — o tamanho da fonte não muda",
              "e": "Certa — ordem: Sublinhado, depois Tachado; o Ctrl+Z desfaz só a última ação (Tachado) — fica Sublinhado, sem Tachado."
            }
          },
          {
            "id": "Q9-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "O usuário aplicou à palavra \"maçã\" o estilo Sublinhado e, posteriormente, o efeito Tachado. Caso o atalho Ctrl+Z seja aplicado {{negrito|duas vezes}} imediatamente após essa última ação, é correto afirmar que a palavra \"maçã\"",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ficará com um tamanho de fonte maior.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "permanecerá com o efeito Tachado e ficará sem o estilo de fonte Sublinhado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "ficará sem o estilo de fonte Sublinhado e sem o efeito Tachado.",
                "correta": true,
                "glosa": "o 1º Ctrl+Z desfaz o Tachado; o 2º desfaz o Sublinhado."
              },
              {
                "letra": "d",
                "texto": "ficará com um tamanho de fonte menor.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "permanecerá com o estilo de fonte Sublinhado e ficará sem o efeito Tachado.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o que acontece após DOIS Ctrl+Z.",
            "porquePorAlternativa": {
              "a": "Errada — o tamanho da fonte não muda",
              "b": "Errada — o Tachado é desfeito pelo 1º Ctrl+Z",
              "c": "Certa — 1º Ctrl+Z desfaz o Tachado (última ação); 2º Ctrl+Z desfaz o Sublinhado (ação anterior) — fica sem os dois",
              "d": "Errada — o tamanho da fonte não muda",
              "e": "Errada — é o resultado com UM só Ctrl+Z (a questão original)."
            }
          },
          {
            "id": "Q9-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "O usuário selecionou a palavra \"maçã\" (estilo Normal), aplicou o estilo de fonte {{negrito|Negrito}} e, posteriormente, o estilo de fonte {{negrito|Itálico}}. Caso o atalho Ctrl+Z seja aplicado imediatamente após essa última ação, é correto afirmar que a palavra \"maçã\"",
            "alternativas": [
              {
                "letra": "a",
                "texto": "permanecerá com o estilo de fonte Negrito e ficará sem o estilo de fonte Itálico.",
                "correta": true,
                "glosa": "o Ctrl+Z desfaz só o Itálico."
              },
              {
                "letra": "b",
                "texto": "ficará sem o estilo de fonte Negrito e sem o estilo de fonte Itálico.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "permanecerá com o estilo de fonte Itálico e ficará sem o estilo de fonte Negrito.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "ficará com um tamanho de fonte maior.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ficará com um tamanho de fonte menor.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que acontece após o Ctrl+Z — mesma regra, outros formatos.",
            "porquePorAlternativa": {
              "a": "Certa — ordem: Negrito, depois Itálico; o Ctrl+Z desfaz só a última ação (Itálico) — fica Negrito, sem Itálico",
              "b": "Errada — o Negrito foi aplicado antes; um só Ctrl+Z não o desfaz",
              "c": "Errada — inverte: o desfeito é o Itálico, não o Negrito",
              "d": "Errada — o tamanho da fonte não muda",
              "e": "Errada — o tamanho da fonte não muda."
            }
          }
        ]
      },
      {
        "id": "Q10",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, 07/12/2025, Q57 — PDF oficial TJSP2503/001, Versão 1; gabarito oficial, Versão 1: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q10",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Um escrevente criou um novo documento vazio por meio do MS-Word 365, em sua configuração padrão, e executou as ações a seguir, nesta ordem:\n1. Pressionou o botão sublinhado.\n2. Digitou a palavra TRIBUNAL.\n3. Pressionou a barra de espaços.\n4. Digitou a palavra DE.\n5. Pressionou o botão negrito.\n6. Pressionou a barra de espaços.\n7. Pressionou o botão itálico.\n8. Digitou a palavra JUSTIÇA.\n9. Pressionou o botão negrito.\n10. Pressionou a barra de espaços.\n11. Digitou a palavra DO.\n12. Pressionou a barra de espaços.\n13. Pressionou o botão sublinhado.\n14. Pressionou o botão itálico.\n15. Digitou a palavra ESTADO.\n16. Selecionou todo o parágrafo.\n17. Pressionou o botão sublinhado.\nApós todas as ações descritas, os números de palavras com formatação negrito, formatação itálico e formatação sublinhado são, correta e respectivamente,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1, 2 e 5.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "2, 1 e 5.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "1, 2 e 0.",
                "correta": true,
                "glosa": "negrito: JUSTIÇA; itálico: JUSTIÇA e DO; sublinhado: nenhuma (o passo 17 desligou)."
              },
              {
                "letra": "d",
                "texto": "2, 2 e 5.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "2, 3 e 0.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede os números de palavras com negrito, itálico e sublinhado, NESTA ORDEM.",
            "porquePorAlternativa": {
              "a": "Errada — sublinhado 5: o passo 17 DESLIGA o sublinhado (a primeira palavra, TRIBUNAL, está sublinhada), não liga",
              "b": "Errada — negrito 2 e itálico 1 estão invertidos: negrito é 1 (só JUSTIÇA) e itálico é 2 (JUSTIÇA e DO)",
              "c": "Certa — passo a passo: TRIBUNAL (S), DE (S), JUSTIÇA (S+N+I), DO (S+I), ESTADO (nada); passo 17 desliga o sublinhado de todas → negrito 1, itálico 2, sublinhado 0",
              "d": "Errada — negrito 2 (só JUSTIÇA é negrito; DO não é) e sublinhado 5 (o passo 17 desliga)",
              "e": "Errada — negrito 2 e itálico 3 (itálico é 2: JUSTIÇA e DO; ESTADO não é itálico)."
            }
          },
          {
            "id": "Q10-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "As mesmas 17 ações, com uma única mudança: no passo 17 o usuário pressiona o botão {{negrito|negrito}} (em vez do sublinhado). Após todas as ações, os números de palavras com formatação negrito, itálico e sublinhado são, correta e respectivamente,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1, 2 e 5.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "5, 2 e 4.",
                "correta": true,
                "glosa": "negrito: todas (a 1ª palavra não era negrito, então o botão ligou); itálico: JUSTIÇA e DO; sublinhado: TRIBUNAL, DE, JUSTIÇA e DO."
              },
              {
                "letra": "c",
                "texto": "1, 2 e 0.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "5, 2 e 0.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "1, 2 e 4.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede os números com o passo 17 em Negrito.",
            "porquePorAlternativa": {
              "a": "Errada — é o resultado da questão original (passo 17 em Sublinhado) com o sublinhado errado",
              "b": "Certa — antes do passo 17: negrito 1 (JUSTIÇA), itálico 2, sublinhado 4; passo 17 em Negrito: a primeira palavra, TRIBUNAL, NÃO é negrito → o botão LIGA o negrito em todas (5); itálico e sublinhado não mudam (2 e 4)",
              "c": "Errada — é o resultado da questão original",
              "d": "Errada — sublinhado 0: o passo 17 não mexeu no sublinhado (continua 4)",
              "e": "Errada — negrito 1: o passo 17 ligou o negrito em todas (5)."
            }
          },
          {
            "id": "Q10-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "As mesmas 17 ações, com uma única mudança: no passo 13 o usuário pressiona o botão {{negrito|negrito}} (em vez do sublinhado). Após todas as ações, os números de palavras com formatação negrito, itálico e sublinhado são, correta e respectivamente,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1, 2 e 5.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "2, 1 e 5.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "1, 2 e 0.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "2, 2 e 0.",
                "correta": true,
                "glosa": "negrito: JUSTIÇA e ESTADO; itálico: JUSTIÇA e DO; sublinhado: nenhuma."
              },
              {
                "letra": "e",
                "texto": "2, 3 e 0.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede os números com o passo 13 em Negrito.",
            "porquePorAlternativa": {
              "a": "Errada — sublinhado 5: o passo 17 desliga o sublinhado",
              "b": "Errada — itálico 1: itálico é 2 (JUSTIÇA e DO)",
              "c": "Errada — negrito 1: com o passo 13 em Negrito, ESTADO também sai em negrito (são 2)",
              "d": "Certa — passos 1–12 iguais; passo 13 liga Negrito (estava desligado); passo 14 desliga Itálico; passo 15 digita ESTADO com Sublinhado e Negrito ligados; passo 17 (Sublinhado) desliga o sublinhado de todas (1ª palavra sublinhada) → negrito 2 (JUSTIÇA, ESTADO), itálico 2 (JUSTIÇA, DO), sublinhado 0",
              "e": "Errada — itálico 3: itálico é 2 (ESTADO não é itálico)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "titulo": "Word: ferramentas — Controle de Alterações e numeração de lista",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Controle de Alterações (revisão)",
        "texto": "Guia {{negrito|Revisão}} → ícone {{negrito|Controlar Alterações}} → opção {{negrito|Para Todas as Pessoas}}: registra TODAS as modificações feitas por diferentes colaboradores (quem fez, o quê), para depois aprová-las ou recusá-las. O mesmo botão liga e desliga o controle. Para aceitar tudo de uma vez: Revisão → {{negrito|Aceitar}} → {{negrito|Aceitar Todas as Alterações}}."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "O que NÃO é revisão",
        "texto": "Ctrl+Z só desfaz a última ação — não isola nem registra alterações. {{negrito|Proteger}} (guia Revisão) restringe a edição — não registra alterações. {{negrito|Verificar Acessibilidade}} checa a leitura do documento por tecnologias assistivas — não registra alterações. {{negrito|Modo de Leitura}} impede alterações — não serve para revisá-las."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Mudar o valor inicial de uma lista numerada",
        "texto": "Clique com o {{negrito|BOTÃO SECUNDÁRIO}} (direito) sobre o NÚMERO do {{negrito|PRIMEIRO}} item da lista (o 1) → menu de contexto → {{negrito|\"Definir Valor de Numeração...\"}} → digite o número inicial (20) → a lista 1–5 vira 20–25. Para CONTINUAR a numeração de uma lista anterior, a opção do mesmo menu é {{negrito|\"Continuar Numeração\"}}. O botão PRIMÁRIO não abre o menu de contexto. \"Iniciar Numeração em...\" não é o nome do comando.",
        "chaves": "revisão = {{negrito|Revisão → Controlar Alterações → Para Todas as Pessoas}}; aceitar tudo = Revisão → Aceitar → Aceitar Todas; numeração = {{negrito|botão secundário no número 1 → \"Definir Valor de Numeração...\"}}; continuar = \"Continuar Numeração\"."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Revisão, Controlar Alterações, Para Todas as Pessoas, e a numeração muda com o botão secundário no número um, Definir Valor de Numeração."
      }
    ],
    "insight": "Se cobrou \"revisão com aprovar/recusar\" → procure o CONTROLE DE ALTERAÇÕES na guia Revisão. Na Q11, a pegadinha é o Ctrl+Z e o Proteger — nenhum dos dois registra alterações. Se cobrou \"mudar a numeração\" → procure o BOTÃO SECUNDÁRIO no número 1 e o nome exato \"Definir Valor de Numeração...\". Na Q12, a pegadinha é o número 5 (o valor inicial se define no 1) e o nome \"Iniciar Numeração em...\" (não existe).",
    "questoes": [
      {
        "id": "Q11",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, 15/12/2024, Q95 — Qconcursos Q3253623; gabarito oficial, Versão 1: E — preliminar, DJE 17/12/2024; ordem apresentada: Versão 1 do caderno, PDF oficial TJSP2403/001",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q11",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Usando o Microsoft Word 365, em sua configuração padrão, um usuário está revisando uma certidão de intimação e precisa garantir que todas as alterações feitas por diferentes colaboradores sejam identificadas para serem aprovadas ou recusadas antes da versão final.\nAssinale a alternativa com a ferramenta no Microsoft Word que deve ser usada.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Executar o comando CTRL+Z para isolar as alterações feitas no documento.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Ativar a função Proteger, através do ícone Proteger, guia Revisão.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Ativar a Acessibilidade do documento, através do ícone Verificar Acessibilidade, opção Foco, do menu Acessibilidade, guia Revisão.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ativar o Modo de Leitura para revisar o documento sem fazer alterações.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Utilizar o Controle de Alterações, através do ícone Controlar Alterações, opção Para Todas as Pessoas, a partir da guia Revisão, para registrar todas as modificações feitas no documento e poder, posteriormente, aprová-las ou rejeitá-las.",
                "correta": true,
                "glosa": "é a ferramenta de revisão."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a FERRAMENTA para identificar as alterações e aprová-las ou recusá-las.",
            "porquePorAlternativa": {
              "a": "Errada — Ctrl+Z desfaz a última ação; não isola nem registra alterações",
              "b": "Errada — Proteger restringe a edição; não registra as alterações para aprovar/recusar",
              "c": "Errada — Verificar Acessibilidade (opção Foco) checa a leitura do documento, não registra alterações",
              "d": "Errada — o Modo de Leitura impede alterações; não serve para revisá-las",
              "e": "Certa — o Controle de Alterações (guia Revisão, Para Todas as Pessoas) registra todas as modificações, identificando quem as fez, para aprovar ou recusar depois."
            }
          },
          {
            "id": "Q11-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "O usuário revisou a certidão de intimação com o Controle de Alterações ligado e agora quer {{negrito|aceitar todas as alterações de uma vez}}. Assinale a alternativa com o comando correto.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Guia Revisão → Aceitar → Aceitar Todas as Alterações.",
                "correta": true,
                "glosa": "aceita tudo de uma vez."
              },
              {
                "letra": "b",
                "texto": "Guia Revisão → Controlar Alterações → Para Todas as Pessoas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Guia Inserir → Aceitar Alterações.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Guia Página Inicial → Aceitar Todas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Guia Exibir → Aceitar Alterações.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o comando para ACEITAR todas as alterações.",
            "porquePorAlternativa": {
              "a": "Certa — Revisão → Aceitar → Aceitar Todas as Alterações aceita tudo de uma vez",
              "b": "Errada — Controlar Alterações LIGA o registro das alterações, não as aceita",
              "c": "Errada — não há \"Aceitar Alterações\" na guia Inserir",
              "d": "Errada — não há esse comando na guia Página Inicial",
              "e": "Errada — a guia Exibir não tem o comando Aceitar."
            }
          },
          {
            "id": "Q11-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "O usuário terminou a revisão e quer {{negrito|desativar}} o Controle de Alterações. Assinale a alternativa com o comando correto.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Guia Revisão → Controlar Alterações (clicar novamente para desligar).",
                "correta": true,
                "glosa": "o mesmo botão liga e desliga."
              },
              {
                "letra": "b",
                "texto": "Guia Arquivo → Opções → Desativar Alterações.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Guia Inserir → Desativar Alterações.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Guia Página Inicial → Limpar Formatação.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Guia Exibir → Modo de Leitura.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o comando para DESATIVAR o controle.",
            "porquePorAlternativa": {
              "a": "Certa — o botão Controlar Alterações é de alternância: clicar de novo desliga o registro",
              "b": "Errada — não há essa opção em Arquivo → Opções",
              "c": "Errada — não existe esse comando na guia Inserir",
              "d": "Errada — Limpar Formatação tira a formatação do texto, não desliga o controle",
              "e": "Errada — o Modo de Leitura só muda o modo de exibição."
            }
          }
        ]
      },
      {
        "id": "Q12",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Escrevente Técnico Judiciário, 07/12/2025, Q56 — PDF oficial TJSP2503/001, Versão 1; gabarito oficial, Versão 1: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q12",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Um usuário do MS-Word 365, em sua configuração padrão, recebeu um documento de texto contendo uma lista numerada de 1 a 5. No entanto, essa lista deveria ser numerada de 20 a 25.\nPara alterar a lista numerada conforme a necessidade, o usuário deve",
            "alternativas": [
              {
                "letra": "a",
                "texto": "clicar com o botão primário do mouse no número 5 da lista numerada e, no menu de contexto aberto, escolher a opção \"Iniciar Numeração em...\", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "clicar com o botão secundário do mouse no número 5 da lista numerada e, no menu de contexto aberto, escolher a opção \"Iniciar Numeração em...\", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "clicar com o botão secundário do mouse no número 1 da lista numerada e, no menu de contexto aberto, escolher a opção \"Definir Valor de Numeração...\", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.",
                "correta": true,
                "glosa": "botão secundário no 1, \"Definir Valor de Numeração...\"."
              },
              {
                "letra": "d",
                "texto": "clicar com o botão primário do mouse no número 1 da lista numerada e, no menu de contexto aberto, escolher a opção \"Valor de Numeração...\", que abre a janela na qual pode ser colocado o número 20, para ajustar toda a lista.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "remover toda a lista item por item e iniciar uma nova lista escolhendo o botão Lista personalizada do grupo Lista da guia Inserir.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede COMO alterar a lista de 1–5 para 20–25.",
            "porquePorAlternativa": {
              "a": "Errada — botão PRIMÁRIO não abre o menu de contexto; e o número certo é o 1, não o 5; \"Iniciar Numeração em...\" não é o nome do comando",
              "b": "Errada — o botão secundário está certo, mas o número está errado (é o 1, não o 5) e o nome do comando está errado",
              "c": "Certa — botão secundário no número 1 → \"Definir Valor de Numeração...\" → digita 20 → a lista vira 20–25",
              "d": "Errada — botão primário não abre o menu de contexto; e \"Valor de Numeração...\" não é o nome exato do comando",
              "e": "Errada — não é preciso refazer a lista; e o botão citado (Lista personalizada, guia Inserir) não é o caminho para mudar o valor inicial."
            }
          },
          {
            "id": "Q12-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "A lista numerada é de 1 a 5 e deveria ser numerada de {{negrito|10 a 14}}. Para alterar a lista numerada conforme a necessidade, o usuário deve",
            "alternativas": [
              {
                "letra": "a",
                "texto": "clicar com o botão primário do mouse no número 5 da lista numerada e, no menu de contexto aberto, escolher a opção \"Iniciar Numeração em...\", que abre a janela na qual pode ser colocado o número 10, para ajustar toda a lista.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "clicar com o botão secundário do mouse no número 5 da lista numerada e, no menu de contexto aberto, escolher a opção \"Iniciar Numeração em...\", que abre a janela na qual pode ser colocado o número 10, para ajustar toda a lista.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "clicar com o botão secundário do mouse no número 1 da lista numerada e, no menu de contexto aberto, escolher a opção \"Definir Valor de Numeração...\", que abre a janela na qual pode ser colocado o número 10, para ajustar toda a lista.",
                "correta": true,
                "glosa": "mesmo caminho, valor 10."
              },
              {
                "letra": "d",
                "texto": "clicar com o botão primário do mouse no número 1 da lista numerada e, no menu de contexto aberto, escolher a opção \"Valor de Numeração...\", que abre a janela na qual pode ser colocado o número 10, para ajustar toda a lista.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "remover toda a lista item por item e iniciar uma nova lista escolhendo o botão Lista personalizada do grupo Lista da guia Inserir.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede COMO alterar a lista de 1–5 para 10–14 — mesmo método, outro valor.",
            "porquePorAlternativa": {
              "a": "Errada — botão primário não abre o menu; número errado (5) e nome do comando errado",
              "b": "Errada — número errado (5) e nome do comando errado",
              "c": "Certa — botão secundário no número 1 → \"Definir Valor de Numeração...\" → digita 10 → a lista vira 10–14",
              "d": "Errada — botão primário não abre o menu; nome do comando errado",
              "e": "Errada — não é preciso refazer a lista."
            }
          },
          {
            "id": "Q12-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "O usuário tem uma lista numerada que terminou no número 5 e quer iniciar uma NOVA lista que {{negrito|continue}} a numeração (começando no 6), em vez de reiniciar em 1. No menu de contexto do número da lista, a opção correta é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "\"Continuar Numeração\".",
                "correta": true,
                "glosa": "continua a lista anterior."
              },
              {
                "letra": "b",
                "texto": "\"Reiniciar Numeração em 1\".",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "\"Definir Valor de Numeração...\".",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "\"Iniciar Numeração em...\".",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "\"Remover Numeração\".",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a opção para CONTINUAR a numeração.",
            "porquePorAlternativa": {
              "a": "Certa — \"Continuar Numeração\" continua a lista anterior (começa no 6)",
              "b": "Errada — reinicia em 1, o contrário do pedido",
              "c": "Errada — define um valor inicial qualquer, não continua a lista anterior",
              "d": "Errada — não é o nome do comando",
              "e": "Errada — remove a numeração da lista."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "titulo": "Correio eletrônico: Para, Cc e Cco",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Para, Cc e Cco: quem recebe e quem vê quem",
        "texto": "{{negrito|Para:}} destinatários principais — todos veem quem está em Para e em Cc. {{negrito|Cc}} (cópia): todos veem quem está em Cc. {{negrito|Cco}} (cópia oculta, Bcc): cada destinatário em Cco {{negrito|RECEBE}} a mensagem e {{negrito|VÊ}} quem está em Para e em Cc — mas {{negrito|NINGUÉM}} (nem Para, nem Cc) vê quem está em Cco. Só o próprio Cco sabe que está em Cco (e o remetente)."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Anexo",
        "texto": "O anexo vai para {{negrito|TODOS}} os destinatários — Para, Cc e Cco. O campo não muda o recebimento do anexo: quem recebe a mensagem, recebe o anexo."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Responder a Todos",
        "texto": "Responde a quem enviou + todos em Para e Cc. Não inclui o Cco — o Cco não é revelado na resposta.\nExemplo trabalhado (Q13): Para a@a.com.br, Cc b@b.com.br, Cco c@c.com.br → c@c {{negrito|recebe}} e {{negrito|vê}} que b@b era destinatário (Cc é visível); b@b recebe e {{negrito|não vê}} que c@c era destinatário (Cco é oculto).\nExemplo trabalhado (Q14): De Karina, Para Paulo e Dante, Cc Julio, Cco Roberto, anexo Documento.txt → o anexo chega aos {{negrito|4}} (Paulo, Dante, Julio e Roberto); Paulo, Dante e Julio {{negrito|não sabem}} que Roberto recebeu.",
        "chaves": "{{negrito|Cco recebe tudo e vê Para e Cc; ninguém vê o Cco}}; anexo chega a todos os campos; Responder a Todos não revela o Cco."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O Cco recebe tudo e vê Para e Cc, ninguém vê o Cco, o anexo chega a todos e Responder a Todos não revela o Cco."
      }
    ],
    "insight": "Se cobrou \"Cco\" → pergunte: quem VÊ quem? O Cco vê todo mundo, mas ninguém vê o Cco. Na Q13, a pegadinha é achar que o Cco não vê os outros (ele vê Para e Cc) ou que Para/Cc veem o Cco (não veem). Se cobrou \"anexo\" → pergunte: o campo muda o recebimento? Não: o anexo chega a Para, Cc e Cco. Na Q14, a pegadinha é achar que o anexo não chega ao Cco (chega — o campo só esconde o endereço, não bloqueia o recebimento).",
    "questoes": [
      {
        "id": "Q13",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q83 — Qconcursos Q3252551; gabarito oficial definitivo, Versão 4: A; ordem apresentada: Versão 4 do caderno, PDF oficial TJSP2401/004",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q13",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Uma mensagem de e-mail teve seus destinatários especificados da seguinte maneira:\nPara: a@a.com.br\nCc: b@b.com.br\nCco: c@c.com.br\nSuponha que todos os destinatários sejam válidos e não tenham problemas para receber a mensagem, tais como filtros de antispam, caixa postal cheia, etc.\nCom base nessas informações, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "c@c.com.br recebe a mensagem e consegue visualizar que b@b.com.br também era um destinatário.",
                "correta": true,
                "glosa": "o Cco recebe e vê o Cc."
              },
              {
                "letra": "b",
                "texto": "c@c.com.br só recebe a mensagem após a@a.com.br e b@b.com.br excluí-la de suas caixas postais.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "c@c.com.br só recebe a mensagem após b@b.com.br excluí-la de sua caixa postal, mas a@a.com.br não precisa excluí-la.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a@a.com.br recebe a mensagem, mas não consegue visualizar que b@b.com.br e c@c.com.br também eram destinatários.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "b@b.com.br recebe a mensagem e consegue visualizar que c@c.com.br também era um destinatário.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que é CORRETO sobre Para/Cc/Cco.",
            "porquePorAlternativa": {
              "a": "Certa — o Cco recebe a mensagem e vê quem está em Cc (o Cc é visível para todos)",
              "b": "Errada — o Cco recebe junto com os demais; não precisa esperar ninguém excluir nada",
              "c": "Errada — idem: o recebimento não depende de exclusão por ninguém",
              "d": "Errada — a@a (Para) NÃO vê o Cco (c@c), mas VÊ o Cc (b@b) — a afirmação diz que não vê nenhum dos dois",
              "e": "Errada — inverte: b@b (Cc) NÃO vê c@c (Cco); é c@c quem vê b@b."
            }
          },
          {
            "id": "Q13-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Na mesma mensagem (Para: a@a.com.br, Cc: b@b.com.br, Cco: c@c.com.br), é correto afirmar que a@a.com.br",
            "alternativas": [
              {
                "letra": "a",
                "texto": "recebe a mensagem e consegue visualizar que b@b.com.br também era destinatário, mas não consegue visualizar c@c.com.br.",
                "correta": true,
                "glosa": "o Para vê o Cc, mas não vê o Cco."
              },
              {
                "letra": "b",
                "texto": "recebe a mensagem e consegue visualizar que c@c.com.br também era destinatário.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não recebe a mensagem.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "só recebe a mensagem após b@b.com.br excluí-la de sua caixa postal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "consegue visualizar c@c.com.br, mas não b@b.com.br.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que o PARA vê.",
            "porquePorAlternativa": {
              "a": "Certa — o Para vê o Cc (visível) e não vê o Cco (oculto)",
              "b": "Errada — o Para não vê o Cco",
              "c": "Errada — o Para é destinatário principal: recebe normalmente",
              "d": "Errada — o recebimento não depende de exclusão",
              "e": "Errada — inverte: o Para vê o Cc e não vê o Cco."
            }
          },
          {
            "id": "Q13-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Uma mensagem tem os destinatários: Para: a@a.com.br; Cco: c@c.com.br (sem Cc). Com base nessas informações, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "c@c.com.br recebe a mensagem e consegue visualizar que a@a.com.br era destinatário.",
                "correta": true,
                "glosa": "o Cco recebe e vê o Para."
              },
              {
                "letra": "b",
                "texto": "c@c.com.br recebe a mensagem, mas não consegue visualizar que a@a.com.br era destinatário.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "c@c.com.br não recebe a mensagem.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "c@c.com.br só recebe a mensagem após a@a.com.br excluí-la de sua caixa postal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "c@c.com.br recebe a mensagem e vê a si mesmo como destinatário em Para.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que o CCO vê quando só há Para e Cco.",
            "porquePorAlternativa": {
              "a": "Certa — o Cco recebe e vê o campo Para (que é visível para todos)",
              "b": "Errada — o Cco vê o Para",
              "c": "Errada — o Cco recebe normalmente",
              "d": "Errada — o recebimento não depende de exclusão",
              "e": "Errada — c@c está em Cco, não em Para."
            }
          }
        ]
      },
      {
        "id": "Q14",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, 15/12/2024, Q99 — Qconcursos Q3253627; gabarito oficial, Versão 1: E — preliminar, DJE 17/12/2024; ordem apresentada: Versão 1 do caderno, PDF oficial TJSP2403/001",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q14",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Tem-se a seguinte mensagem de correio eletrônico, enviada e recebida com sucesso, em que todos os usuários utilizam o Microsoft Outlook 365, em sua configuração original.\nDe: Karina\nPara: Paulo, Dante\nCc: Julio\nCco: Roberto\nAnexo: Documento.txt\nConsiderando que Roberto sabe que a mensagem foi enviada para Paulo, Dante e Julio, e que Paulo, Dante e Julio não sabem que Roberto recebeu a mensagem, assinale a alternativa que indica quais usuários receberam o anexo enviado por Karina.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Paulo, Dante e Julio, apenas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Paulo e Dante, apenas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Roberto, apenas.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nenhum dos usuários.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Paulo, Dante, Julio e Roberto.",
                "correta": true,
                "glosa": "o anexo chega a Para, Cc e Cco."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede QUAIS usuários receberam o ANEXO.",
            "porquePorAlternativa": {
              "a": "Errada — falta Roberto: o Cco também recebe o anexo",
              "b": "Errada — faltam Julio (Cc) e Roberto (Cco): os dois recebem o anexo",
              "c": "Errada — Roberto não é o único: Para e Cc também recebem",
              "d": "Errada — todos recebem",
              "e": "Certa — o anexo vai para todos os destinatários, qualquer que seja o campo (Para, Cc ou Cco)."
            }
          },
          {
            "id": "Q14-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "A mesma mensagem, com uma mudança: Dante sai de Para e vai para Cco — De: Karina; Para: Paulo; Cc: Julio; Cco: Roberto e Dante; Anexo: Documento.txt. Assinale a alternativa que indica quais usuários receberam o anexo enviado por Karina.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Paulo e Julio, apenas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Paulo, Julio e Roberto, apenas.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Paulo, Julio, Roberto e Dante.",
                "correta": true,
                "glosa": "o anexo chega a Para, Cc e Cco."
              },
              {
                "letra": "d",
                "texto": "Roberto e Dante, apenas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Nenhum dos usuários.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede QUAIS usuários receberam o ANEXO com Dante em Cco.",
            "porquePorAlternativa": {
              "a": "Errada — faltam Roberto e Dante: o Cco também recebe o anexo",
              "b": "Errada — falta Dante: ele está em Cco e recebe o anexo",
              "c": "Certa — o anexo chega a todos os destinatários (Para, Cc e Cco)",
              "d": "Errada — Paulo (Para) e Julio (Cc) também recebem",
              "e": "Errada — todos recebem."
            }
          },
          {
            "id": "Q14-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Na mensagem original (De: Karina; Para: Paulo, Dante; Cc: Julio; Cco: Roberto), assinale a alternativa que indica quais usuários SABEM que Roberto recebeu a mensagem.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Paulo, Dante e Julio.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Apenas Roberto (e a remetente Karina).",
                "correta": true,
                "glosa": "só o próprio Cco (e quem enviou) sabe."
              },
              {
                "letra": "c",
                "texto": "Paulo e Dante.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Julio, apenas.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Nenhum dos usuários.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede quem SABE que o Cco recebeu — não quem recebeu.",
            "porquePorAlternativa": {
              "a": "Errada — Para e Cc não veem o Cco",
              "b": "Certa — só o próprio Roberto sabe que está em Cco (e Karina, que enviou)",
              "c": "Errada — Paulo e Dante não veem o Cco",
              "d": "Errada — Julio (Cc) não vê o Cco",
              "e": "Errada — Roberto sabe, e Karina sabe."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "titulo": "Internet: URL — conceito e partes",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Anatomia da URL",
        "texto": "URL = protocolo://domínio:porta/caminho/arquivo?consulta#fragmento. Exemplo: https://www.site.com:8080/pasta/arquivo.html?id=123#section1 → {{negrito|protocolo}} https (como o recurso deve ser acessado); {{negrito|domínio}} www.site.com (o endereço da MÁQUINA/servidor que disponibiliza o recurso); {{negrito|porta}} 8080 (a porta do servidor; a porta padrão do HTTP é {{negrito|80}}); {{negrito|caminho}} /pasta/ (o diretório); {{negrito|arquivo}} arquivo.html; {{negrito|consulta}} id=123 (depois do ? — os parâmetros); {{negrito|fragmento}} section1 (depois do # — o trecho da página)."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Não confundir as partes",
        "texto": "O domínio é o SERVIDOR — não é o diretório nem o nome do arquivo (isso é o caminho). O caminho é o diretório + arquivo — não é o servidor. A consulta vem depois do ?; o fragmento vem depois do #. Protocolos como HTTP, HTTPS, FTP, Telnet e Mailto podem aparecer no URL. O nome de um arquivo no URL pode ser seguido por ? e dados no formato ASCII (a consulta).",
        "chaves": "{{negrito|domínio = servidor; caminho = diretório + arquivo; ? = consulta; # = fragmento; porta padrão do HTTP = 80}}; protocolo = como acessar."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Domínio é o servidor, caminho é diretório mais arquivo, ? é consulta, # é fragmento e a porta padrão do HTTP é 80."
      }
    ],
    "insight": "Se cobrou \"URL\" → separe as partes e pergunte: isso é domínio, caminho, consulta ou fragmento? Na Q15, a pegadinha é o domínio: o distrator diz que domínio é \"o lugar onde o recurso está situado (diretório e arquivo)\" — isso é o CAMINHO. Na Q16, a pegadinha é o id=123 (consulta) e o section1 (fragmento, não \"número da sessão\").",
    "questoes": [
      {
        "id": "Q15",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q85 — Qconcursos Q3174097; gabarito oficial definitivo, Versão 3: D — na Versão 1 do caderno, letra A; ordem apresentada: Versão 1, PDF oficial TJSP2401/001",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q15",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "O URL (Uniform Resource Locator) é o formato para designar um endereço na Internet. Sobre o URL, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o nome de um arquivo no URL pode ser seguido por um ponto de interrogação e dados no formato ASCII.",
                "correta": true,
                "glosa": "depois do arquivo vem ? + a consulta."
              },
              {
                "letra": "b",
                "texto": "um dos campos do URL é o domínio, que é o lugar onde o recurso está situado (o diretório e o nome do arquivo solicitado).",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "protocolos como o HTTP e o FTP podem ser utilizados no URL. Já o Telnet e Mailto não são aceitos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "um dos campos do URL é o caminho, que é o endereço da máquina que designa o servidor que disponibiliza o documento ou o recurso solicitado.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a porta associada por padrão ao protocolo é a porta número 800.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a afirmação CORRETA sobre o URL.",
            "porquePorAlternativa": {
              "a": "Certa — o nome do arquivo pode ser seguido por ? e dados em ASCII (a consulta, ex.: ?id=123)",
              "b": "Errada — isso é o CAMINHO, não o domínio: o domínio é o endereço da máquina/servidor",
              "c": "Errada — Telnet e Mailto TAMBÉM são aceitos no URL (telnet: e mailto: são esquemas válidos)",
              "d": "Errada — isso é o DOMÍNIO, não o caminho: o caminho é o diretório e o nome do arquivo",
              "e": "Errada — a porta padrão do HTTP é {{negrito|80}}, não 800."
            }
          },
          {
            "id": "Q15-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Sobre o URL, é correto afirmar que o protocolo",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é o endereço da máquina servidora.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "indica como o recurso deve ser acessado (ex.: http, https, ftp).",
                "correta": true,
                "glosa": "o protocolo diz como acessar."
              },
              {
                "letra": "c",
                "texto": "é o nome do arquivo solicitado.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "é o número da porta.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "é o fragmento da página.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que é o PROTOCOLO no URL.",
            "porquePorAlternativa": {
              "a": "Errada — o endereço da máquina é o DOMÍNIO",
              "b": "Certa — o protocolo (http, https, ftp) indica como o recurso deve ser acessado",
              "c": "Errada — o nome do arquivo faz parte do caminho",
              "d": "Errada — o número da porta é a porta, não o protocolo",
              "e": "Errada — o fragmento é o trecho após o #."
            }
          },
          {
            "id": "Q15-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Sobre o URL, é correto afirmar que o domínio",
            "alternativas": [
              {
                "letra": "a",
                "texto": "é o lugar onde o recurso está situado (o diretório e o nome do arquivo).",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "é o endereço da máquina que disponibiliza o recurso (o servidor).",
                "correta": true,
                "glosa": "domínio = servidor."
              },
              {
                "letra": "c",
                "texto": "é o protocolo de acesso.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "é o número da porta padrão.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "é o fragmento após o #.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que é o DOMÍNIO no URL.",
            "porquePorAlternativa": {
              "a": "Errada — isso é o CAMINHO (diretório + arquivo)",
              "b": "Certa — o domínio é o endereço da máquina/servidor que disponibiliza o recurso",
              "c": "Errada — o protocolo é outra parte (http, https, ftp)",
              "d": "Errada — o número da porta é outra parte (ex.: 8080)",
              "e": "Errada — o fragmento é o trecho após o #."
            }
          }
        ]
      },
      {
        "id": "Q16",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q85 — Qconcursos Q3252553; gabarito oficial definitivo, Versão 4: D; ordem apresentada: Versão 4 do caderno, PDF oficial TJSP2401/004",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q16",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Analise a seguinte URL (Uniform Resource Locator): https://www.site.com:8080/pasta/arquivo.html?id=123#section1\nSobre as partes que a compõem:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "id=123 é o parâmetro de consulta, e section1 é o número da sessão solicitada.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "https é o programa, e /pasta/arquivo.html é o arquivo.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "www.site.com.br é o caminho, e https é o protocolo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "section1 é o fragmento, e www.site.com é o nome do domínio.",
                "correta": true,
                "glosa": "# = fragmento; domínio = servidor."
              },
              {
                "letra": "e",
                "texto": "8080 é a porta no servidor na qual o navegador deve se conectar, e id=123 é a palavra passe.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede as partes CORRETAS da URL.",
            "porquePorAlternativa": {
              "a": "Errada — id=123 é consulta (certo), mas section1 é o FRAGMENTO, não \"número da sessão\"",
              "b": "Errada — https é o PROTOCOLO, não \"o programa\"; e /pasta/arquivo.html é caminho + arquivo",
              "c": "Errada — www.site.com é o DOMÍNIO (e sem \".br\" — a URL não tem .br), não o caminho; https é o protocolo (certo), mas a primeira parte está errada",
              "d": "Certa — section1 (após o #) é o fragmento, e www.site.com é o domínio",
              "e": "Errada — 8080 é a porta (certo), mas id=123 é um PARÂMETRO de consulta, não \"palavra passe\"."
            }
          },
          {
            "id": "Q16-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Na mesma URL (https://www.site.com:8080/pasta/arquivo.html?id=123#section1), é correto afirmar que 8080 é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o número da porta.",
                "correta": true,
                "glosa": "8080 é a porta do servidor."
              },
              {
                "letra": "b",
                "texto": "o número da sessão.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "o código do arquivo.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o protocolo.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o fragmento.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que é o 8080 na URL.",
            "porquePorAlternativa": {
              "a": "Certa — 8080 (após os : do domínio) é o número da porta do servidor",
              "b": "Errada — não existe \"número da sessão\" na URL",
              "c": "Errada — o arquivo é arquivo.html",
              "d": "Errada — o protocolo é https",
              "e": "Errada — o fragmento é section1 (após o #)."
            }
          },
          {
            "id": "Q16-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Analise a URL: http://www.exemplo.com.br/pagina?busca=teste\nSobre as partes que a compõem, é correto afirmar que o trecho ?busca=teste é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o fragmento.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "a consulta (query string), com o parâmetro busca=teste.",
                "correta": true,
                "glosa": "depois do ? vem a consulta."
              },
              {
                "letra": "c",
                "texto": "o caminho.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "o domínio.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "o protocolo.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que é o trecho ?busca=teste.",
            "porquePorAlternativa": {
              "a": "Errada — o fragmento vem depois do #, não do ?",
              "b": "Certa — depois do ? vem a consulta, com o parâmetro busca=teste",
              "c": "Errada — o caminho é /pagina",
              "d": "Errada — o domínio é www.exemplo.com.br",
              "e": "Errada — o protocolo é http."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "titulo": "Teams: canais (padrão, privado e compartilhado)",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Os três tipos de canal",
        "texto": "{{negrito|Padrão:}} todos os membros da equipe têm acesso automaticamente. {{negrito|Privado:}} só um subconjunto da equipe — é preciso ser convidado para ingressar e vê-lo dentro da equipe; a associação ao canal pode ser limitada a um subconjunto da equipe. {{negrito|Compartilhado:}} serve para colaborar com pessoas {{negrito|dentro e fora}} de uma equipe ou organização; só os proprietários da equipe podem criá-lo, e só proprietários ou membros do canal podem acessá-lo (é preciso ser convidado)."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Conversão: NUNCA",
        "texto": "Um canal {{negrito|não pode}} ser convertido em outro tipo: um canal padrão não pode virar privado (nem vice-versa); um canal compartilhado não pode virar padrão nem privado (nem vice-versa).",
        "chaves": "{{negrito|padrão = todos; privado = subconjunto + convite; compartilhado = dentro e fora}}; conversão = nunca; quem cria o compartilhado é o proprietário da equipe."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Padrão é todos, privado é subconjunto com convite, compartilhado é dentro e fora da equipe e canal nenhum se converte em outro."
      }
    ],
    "insight": "Se cobrou \"canal\" → pergunte: QUEM tem acesso? Padrão: todos. Privado: um subconjunto. Compartilhado: dentro e fora da equipe. Na Q17, a pegadinha é o \"compartilhado diretamente com outras equipes\" — isso é do COMPARTILHADO, não do privado. Se cobrou \"converter\" → a resposta é sempre NÃO PODE. Na Q18, a pegadinha é o \"aberto\": não existe canal \"aberto\" — e nenhum canal pode ser convertido em outro.",
    "questoes": [
      {
        "id": "Q17",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q87 — Qconcursos Q3174099; gabarito oficial definitivo, Versão 3: A — na Versão 1 do caderno, letra B; ordem apresentada: Versão 1, PDF oficial TJSP2401/001",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q17",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que apresenta um recurso existente para canais privados na ferramenta Microsoft Teams.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Reuniões agendadas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "A associação ao canal pode ser limitada a um subconjunto da equipe.",
                "correta": true,
                "glosa": "é o que define o canal privado."
              },
              {
                "letra": "c",
                "texto": "Bots, conectores e extensões de mensagens.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O canal pode ser compartilhado diretamente com outras equipes.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Participantes externos podem participar do canal.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede um recurso existente para canais PRIVADOS.",
            "porquePorAlternativa": {
              "a": "Errada — reuniões agendadas existem no Teams, mas não são recurso específico de canal privado",
              "b": "Certa — no canal privado, a associação pode ser limitada a um subconjunto da equipe (só quem é convidado vê o canal)",
              "c": "Errada — bots, conectores e extensões existem no Teams, mas não são o recurso que define o canal privado",
              "d": "Errada — compartilhar diretamente com outras equipes é do canal COMPARTILHADO, não do privado",
              "e": "Errada — participantes externos participam do canal COMPARTILHADO (ou como convidados), não é recurso do canal privado."
            }
          },
          {
            "id": "Q17-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que apresenta um recurso existente para canais {{negrito|compartilhados}} na ferramenta Microsoft Teams.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Colaborar com pessoas dentro e fora de uma equipe ou organização.",
                "correta": true,
                "glosa": "é o que define o canal compartilhado."
              },
              {
                "letra": "b",
                "texto": "A associação ao canal pode ser limitada a um subconjunto da equipe.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Reuniões agendadas.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Bots, conectores e extensões de mensagens.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Participantes externos podem participar do canal privado.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede um recurso existente para canais COMPARTILHADOS.",
            "porquePorAlternativa": {
              "a": "Certa — o canal compartilhado serve para colaborar com pessoas dentro e fora da equipe ou organização",
              "b": "Errada — limitar a associação a um subconjunto é do canal PRIVADO",
              "c": "Errada — reuniões agendadas não são recurso específico de canal compartilhado",
              "d": "Errada — bots e conectores não definem o canal compartilhado",
              "e": "Errada — fala do canal privado, não do compartilhado."
            }
          },
          {
            "id": "Q17-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que apresenta um recurso existente para canais {{negrito|padrão}} na ferramenta Microsoft Teams.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Todos os membros da equipe têm acesso automaticamente.",
                "correta": true,
                "glosa": "é o que define o canal padrão."
              },
              {
                "letra": "b",
                "texto": "A associação ao canal pode ser limitada a um subconjunto da equipe.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Colaborar com pessoas fora da organização.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Participantes externos podem participar.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pode ser convertido em canal privado.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede um recurso existente para canais PADRÃO.",
            "porquePorAlternativa": {
              "a": "Certa — no canal padrão, todos os membros da equipe têm acesso automaticamente",
              "b": "Errada — limitar a associação é do canal PRIVADO",
              "c": "Errada — colaborar com pessoas fora da organização é do canal COMPARTILHADO",
              "d": "Errada — participantes externos são do canal COMPARTILHADO",
              "e": "Errada — um canal padrão NÃO pode ser convertido em canal privado."
            }
          }
        ]
      },
      {
        "id": "Q18",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, 15/12/2024, Q96 — Qconcursos Q3253624; gabarito oficial, Versão 1: C — preliminar, DJE 17/12/2024; ordem apresentada: Versão 1 do caderno, PDF oficial TJSP2403/001",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q18",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A respeito do Microsoft Teams, em sua configuração padrão, um canal __________ serve para colaborar com pessoas dentro e fora de uma equipe ou organização. Canais privados são para discussões que não devem ser abertas a todos os membros da equipe, portanto, um usuário deve ser convidado a ingressar em um para vê-lo dentro de uma equipe. Um canal padrão __________ ser convertido em um canal privado. Um canal privado __________ ser convertido em um canal padrão.\nAssinale a alternativa que preenche, correta e respectivamente, as lacunas do texto.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "padrão … não pode … não pode",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "padrão … pode … não pode",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "compartilhado … não pode … não pode",
                "correta": true,
                "glosa": "compartilhado colabora dentro e fora; nenhum canal pode ser convertido."
              },
              {
                "letra": "d",
                "texto": "compartilhado … pode … pode",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "aberto … não pode … pode",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o preenchimento CORRETO das três lacunas, nesta ordem.",
            "porquePorAlternativa": {
              "a": "Errada — a 1ª lacuna é \"compartilhado\" (colaborar dentro e fora), não \"padrão\"",
              "b": "Errada — 1ª lacuna errada e 2ª errada (o canal padrão NÃO pode virar privado)",
              "c": "Certa — compartilhado (dentro e fora); padrão não pode virar privado; privado não pode virar padrão",
              "d": "Errada — nenhum canal pode ser convertido em outro (as duas últimas lacunas são \"não pode\")",
              "e": "Errada — não existe canal \"aberto\", e a 3ª lacuna está errada (o privado NÃO pode virar padrão)."
            }
          },
          {
            "id": "Q18-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "A respeito do Microsoft Teams, em sua configuração padrão, um canal __________ serve para discussões que não devem ser abertas a todos os membros da equipe, portanto, um usuário deve ser convidado a ingressar em um para vê-lo dentro de uma equipe. Um canal padrão __________ ser convertido em um canal privado. Um canal privado __________ ser convertido em um canal padrão.\nAssinale a alternativa que preenche, correta e respectivamente, as lacunas do texto.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "privado … não pode … não pode",
                "correta": true,
                "glosa": "privado é para discussões fechadas; nenhum canal pode ser convertido."
              },
              {
                "letra": "b",
                "texto": "padrão … não pode … não pode",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "compartilhado … não pode … não pode",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "privado … pode … pode",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "aberto … não pode … pode",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o preenchimento CORRETO com a 1ª lacuna sobre discussões fechadas.",
            "porquePorAlternativa": {
              "a": "Certa — privado (discussões que não devem ser abertas a todos); padrão não pode virar privado; privado não pode virar padrão",
              "b": "Errada — a 1ª lacuna é \"privado\", não \"padrão\"",
              "c": "Errada — a 1ª lacuna é \"privado\", não \"compartilhado\"",
              "d": "Errada — nenhum canal pode ser convertido em outro",
              "e": "Errada — não existe canal \"aberto\", e a 3ª lacuna está errada."
            }
          },
          {
            "id": "Q18-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "A respeito do Microsoft Teams, em sua configuração padrão, um canal padrão __________ ser convertido em um canal compartilhado.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "pode",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "não pode",
                "correta": true,
                "glosa": "nenhum canal pode ser convertido em outro tipo."
              },
              {
                "letra": "c",
                "texto": "pode, só pelo proprietário da equipe",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "pode, só pelo proprietário do canal",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "pode, após 30 dias",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede se o canal padrão pode virar compartilhado.",
            "porquePorAlternativa": {
              "a": "Errada — a conversão não é permitida",
              "b": "Certa — nenhum canal pode ser convertido em outro tipo (padrão, privado e compartilhado não se convertem entre si)",
              "c": "Errada — nem o proprietário da equipe pode converter",
              "d": "Errada — nem o proprietário do canal pode converter",
              "e": "Errada — não há prazo que libere a conversão."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "titulo": "OneDrive: Cofre Pessoal",
    "marca": "AMBOS",
    "bloco": "Bloco 1",
    "materia": "Noções de Informática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Cofre Pessoal (Personal Vault)",
        "texto": "É uma pasta do OneDrive com {{negrito|CAMADA EXTRA de proteção para o acesso}}: para abrir o cofre é preciso verificar a identidade (senha, código ou biometria); ele se bloqueia sozinho após um período sem uso. O Cofre {{negrito|NÃO permite o compartilhamento direto}} dos arquivos nela inseridos. O Cofre aceita {{negrito|qualquer tipo de arquivo}} — não é só para arquivos do Office, nem só para mídia (mp4). Não é exclusivo do Windows (funciona em outros dispositivos). Não há limite de 5 arquivos no modo gratuito. E o desbloqueio {{negrito|não é automático após 2 horas}} — exige verificação de identidade.",
        "chaves": "Cofre = {{negrito|proteção extra no acesso + sem compartilhamento direto}}; aceita qualquer arquivo; desbloqueio por verificação de identidade, nunca automático."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "O Cofre tem proteção extra no acesso, não compartilha direto, aceita qualquer arquivo e só abre com verificação de identidade, nunca automático."
      }
    ],
    "insight": "Se cobrou \"Cofre Pessoal\" → procure a PROTEÇÃO EXTRA e o NÃO COMPARTILHA. Na Q19, a pegadinha é o \"modo gratuito até 5 arquivos\" e o \"desbloqueio automático após 2 horas\" — nenhum dos dois existe. Na Q20, a pegadinha é o \"exclusivamente mídia mp4\" e o \"maiores que 1 MB\" — o Cofre aceita qualquer tipo e qualquer tamanho de arquivo.",
    "questoes": [
      {
        "id": "Q19",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q90 — Qconcursos Q3174102; gabarito oficial definitivo, Versão 3: C — na Versão 1 do caderno, letra B; ordem apresentada: Versão 1, PDF oficial TJSP2401/001",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q19",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Considerando a pasta denominada Cofre Pessoal, disponibilizada por meio do OneDrive, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ela funciona exclusivamente na plataforma Windows.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "ela não permite o compartilhamento direto de arquivos nela inseridos.",
                "correta": true,
                "glosa": "o Cofre não compartilha direto."
              },
              {
                "letra": "c",
                "texto": "ela comporta somente arquivos editados e salvos por meio do Windows Office.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "considerando o modo gratuito do OneDrive, podem ser adicionados até 5 arquivos em Cofre Pessoal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "uma vez bloqueada, ela é desbloqueada automaticamente após um intervalo de 2 horas.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a afirmação CORRETA sobre o Cofre Pessoal.",
            "porquePorAlternativa": {
              "a": "Errada — o Cofre funciona em outros dispositivos e plataformas, não só no Windows",
              "b": "Certa — o Cofre Pessoal não permite o compartilhamento direto dos arquivos nela inseridos",
              "c": "Errada — o Cofre aceita qualquer tipo de arquivo, não só do Office",
              "d": "Errada — não há limite de 5 arquivos no modo gratuito",
              "e": "Errada — o desbloqueio NÃO é automático após 2 horas: exige verificação de identidade."
            }
          },
          {
            "id": "Q19-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "Considerando a pasta denominada Cofre Pessoal, disponibilizada por meio do OneDrive, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "ela funciona exclusivamente na plataforma Windows.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "ela possui uma camada extra de proteção para seu acesso.",
                "correta": true,
                "glosa": "é a proteção extra do Cofre."
              },
              {
                "letra": "c",
                "texto": "ela comporta somente arquivos editados e salvos por meio do Windows Office.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "considerando o modo gratuito do OneDrive, podem ser adicionados até 5 arquivos em Cofre Pessoal.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "uma vez bloqueada, ela é desbloqueada automaticamente após um intervalo de 2 horas.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a afirmação CORRETA sobre o Cofre Pessoal — agora a proteção extra.",
            "porquePorAlternativa": {
              "a": "Errada — o Cofre não é exclusivo do Windows",
              "b": "Certa — o Cofre Pessoal possui uma camada extra de proteção para seu acesso (verificação de identidade)",
              "c": "Errada — aceita qualquer tipo de arquivo",
              "d": "Errada — não há limite de 5 arquivos",
              "e": "Errada — o desbloqueio não é automático."
            }
          },
          {
            "id": "Q19-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Uma vez bloqueado, o Cofre Pessoal do OneDrive é desbloqueado",
            "alternativas": [
              {
                "letra": "a",
                "texto": "automaticamente após um intervalo de 2 horas.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "somente com verificação de identidade (senha, código ou biometria).",
                "correta": true,
                "glosa": "o desbloqueio exige verificar quem você é."
              },
              {
                "letra": "c",
                "texto": "automaticamente após 30 minutos.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "somente pelo administrador do OneDrive.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "nunca — é preciso criar outro cofre.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede COMO se desbloqueia o Cofre.",
            "porquePorAlternativa": {
              "a": "Errada — o desbloqueio não é automático após 2 horas",
              "b": "Certa — para abrir o cofre bloqueado é preciso verificar a identidade",
              "c": "Errada — não há desbloqueio automático após 30 minutos",
              "d": "Errada — o desbloqueio é feito pelo próprio usuário, com verificação de identidade, não pelo administrador",
              "e": "Errada — o cofre pode ser desbloqueado; não é preciso criar outro."
            }
          }
        ]
      },
      {
        "id": "Q20",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q90 — Qconcursos Q3252558; gabarito oficial definitivo, Versão 4: A; ordem apresentada: Versão 4 do caderno, PDF oficial TJSP2401/004",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q20",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "O Microsoft OneDrive conta com uma pasta denominada Cofre Pessoal, que tem como uma de suas propriedades:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "possuir uma camada extra de proteção para seu acesso.",
                "correta": true,
                "glosa": "é a proteção extra do Cofre."
              },
              {
                "letra": "b",
                "texto": "armazenar, exclusivamente, arquivos de mídia, como mp4.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "não permitir armazenamento de arquivos maiores do que 1 Megabyte.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "ser acessível, exclusivamente, a partir de tablets e celulares.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "armazenar, exclusivamente, arquivos com camada dupla de criptografia.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede uma PROPRIEDADE do Cofre Pessoal.",
            "porquePorAlternativa": {
              "a": "Certa — o Cofre Pessoal possui uma camada extra de proteção para seu acesso",
              "b": "Errada — o Cofre aceita qualquer tipo de arquivo, não só mídia (mp4)",
              "c": "Errada — não há limite de 1 Megabyte",
              "d": "Errada — o Cofre é acessível também pelo computador (Windows)",
              "e": "Errada — \"camada dupla de criptografia\" não é a propriedade: é a camada extra de proteção no ACESSO (verificação de identidade)."
            }
          },
          {
            "id": "Q20-1",
            "rotulo": "Variante 1",
            "tipo": "variante",
            "enunciado": "O Microsoft OneDrive conta com uma pasta denominada Cofre Pessoal. Sobre ela, é correto afirmar que ela NÃO permite",
            "alternativas": [
              {
                "letra": "a",
                "texto": "o compartilhamento direto de arquivos nela inseridos.",
                "correta": true,
                "glosa": "o Cofre não compartilha direto."
              },
              {
                "letra": "b",
                "texto": "o armazenamento de fotos.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "o acesso pelo celular.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "a sincronização com o Windows.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "a proteção por senha.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que o Cofre NÃO permite.",
            "porquePorAlternativa": {
              "a": "Certa — o Cofre Pessoal não permite o compartilhamento direto dos arquivos nela inseridos",
              "b": "Errada — o Cofre armazena fotos normalmente",
              "c": "Errada — o Cofre é acessível pelo celular",
              "d": "Errada — o Cofre sincroniza com o Windows normalmente",
              "e": "Errada — a proteção por senha (verificação de identidade) é justamente o que o Cofre tem."
            }
          },
          {
            "id": "Q20-2",
            "rotulo": "Variante 2",
            "tipo": "variante",
            "enunciado": "Sobre o que o Cofre Pessoal do OneDrive armazena, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "armazena, exclusivamente, arquivos de mídia, como mp4.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "não permite arquivos maiores do que 1 Megabyte.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "armazena arquivos de qualquer tipo, com proteção extra no acesso.",
                "correta": true,
                "glosa": "qualquer arquivo, com camada extra de proteção."
              },
              {
                "letra": "d",
                "texto": "armazena, exclusivamente, arquivos com camada dupla de criptografia.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "armazena, exclusivamente, arquivos editados e salvos por meio do Windows Office.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o que o Cofre ARMAZENA.",
            "porquePorAlternativa": {
              "a": "Errada — não é só mídia: aceita qualquer tipo de arquivo",
              "b": "Errada — não há limite de 1 Megabyte",
              "c": "Certa — o Cofre armazena arquivos de qualquer tipo, com uma camada extra de proteção no acesso",
              "d": "Errada — \"camada dupla de criptografia\" não é a propriedade do Cofre",
              "e": "Errada — não é só arquivo do Office."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "titulo": "Associação e dedução (problemas lógicos)",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Monte a tabela pessoa × atributo e elimine; comece pela pista que fixa alguém",
        "texto": "Em questão de associação (quem vai para onde, quem é o quê, quem mora onde), faça uma tabela com as pessoas de um lado e os atributos do outro. Cada pista risca uma combinação. Comece pela pista que {{negrito|fixa}} alguém num atributo — em geral a que usa \"só\", \"apenas\", \"todos... estavam incorretos\" ou uma negação total — e só afirme no fim, com a tabela completa."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "os palpites todos incorretos",
        "texto": "Cinco pessoas dão palpites sobre um sorteio e {{negrito|todos os palpites estavam incorretos}}. O palpite \"Juliana vai para Natal ou Maceió\" é falso — e \"ou\" falso exige os {{negrito|dois}} lados falsos: Juliana {{negrito|não}} vai para Natal {{negrito|e não}} vai para Maceió. O palpite \"Rafaela vai para Fortaleza ou Recife\" é falso: Rafaela {{negrito|não}} vai para Fortaleza {{negrito|e não}} vai para Recife. O palpite \"acho que vou para Natal\", de Rafaela, é falso: Rafaela {{negrito|não}} vai para Natal. Juntando: Rafaela não vai para Fortaleza, Recife, Natal nem Maceió — só sobra {{negrito|Salvador}}: Rafaela vai para Salvador. É assim que se resolve: cada palpite falso vira uma negação, e a negação risca linhas da tabela até sobrar um só lugar por pessoa."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Na associação de professoras, cruze os dois dados antes de concluir",
        "texto": "\"Luana mora em Perdizes\" e \"a professora de francês mora no Tatuapé\" — cruzando os dois: Luana {{negrito|não}} é a professora de francês (ela mora em Perdizes, a de francês no Tatuapé). \"Fernanda é professora de inglês\" — então a professora de francês é a terceira, {{negrito|Rafaela}}. E o bairro de Fernanda: não é Perdizes (Luana) nem Tatuapé (a de francês, Rafaela) — sobra {{negrito|Moema}}.",
        "chaves": "palpite falso com \"ou\" nega os {{negrito|dois}} lados (\"ou\" só é falso quando os dois lados são falsos); \"acho que vou para X\" falso significa {{negrito|não}} vai para X; quem só tem um atributo possível fica com ele; numa tabela de associação, cada pessoa tem um só atributo de cada tipo e cada atributo tem uma só pessoa; só afirme depois de fixar {{negrito|todos}} — uma alternativa pode parecer certa com a tabela pela metade."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Monte a tabela, comece pela pista que fixa alguém, palpite falso com ou nega os dois lados e só afirme depois de fixar todos."
      }
    ],
    "insight": "Se cobrou \"é correto afirmar que\" numa associação → monte a TABELA antes de julgar. Como descobrir: leia o comando, transforme cada pista em negação ou fixação (\"todos incorretos\" = negue tudo; \"mora em X\" = fixe), risque a tabela e só então teste cada alternativa contra a tabela cheia. {{negrito|A pegadinha da Q21:}} a (A) parece certa (\"Rafaela não vai para Salvador\") — mas Rafaela {{negrito|vai}} para Salvador; o erro é julgar antes de fechar a tabela. {{negrito|A pegadinha da Q22:}} a (D) usa o \"ou\" exclusivo (\"Ou Fernanda é professora de inglês ou Luana mora em Perdizes\") — os {{negrito|dois}} lados são verdadeiros (Fernanda é professora de inglês {{negrito|e}} Luana mora em Perdizes), e o \"ou... ou...\" exclusivo é falso quando os dois lados são verdadeiros.",
    "questoes": [
      {
        "id": "Q21",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Q91 — Qconcursos Q3252559; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q21",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Uma empresa presenteou os cinco atendentes mais bem avaliados com uma viagem de fim de semana com tudo pago. Os cinco destinos (Salvador, Maceió, Recife, Natal e Fortaleza) foram sorteados entre os vencedores (Felipe, Juliana, Pedro, Rafaela e Manuela). No dia da divulgação do resultado do sorteio, cada um dos vencedores escreveu um palpite sobre qual teria sido o resultado. Felipe achava que Juliana iria para Natal ou Maceió. Pedro disse que Rafaela viajaria para Fortaleza ou Recife. Rafaela, confiante, disse: \"acho que vou para Natal\". Manuela falou que para Maceió iria o Felipe ou ela mesma; e, por fim, Juliana prognosticou: \"acho que para Salvador vai o Felipe, ou que Rafaela vai para Maceió, ou que Manuela vai para Natal, ou que eu vou para Fortaleza\". Os organizadores disseram que todos os palpites dados estavam incorretos.\nCiente dessa informação, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rafaela não vai para Salvador.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Juliana vai para Salvador.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Felipe não vai para Natal.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Manuela vai para Recife.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pedro vai para Maceió.",
                "correta": true,
                "glosa": "Pedro vai para Maceió."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que decorre de {{negrito|todos os palpites estarem incorretos}} — cada palpite falso vira uma negação.",
            "porquePorAlternativa": {
              "a": "Errada — Rafaela {{negrito|vai}} para Salvador: ela não vai para Fortaleza nem Recife (palpite de Pedro falso), não vai para Natal (o próprio palpite dela falso) nem para Maceió (palpite de Juliana falso) — só sobra Salvador",
              "b": "Errada — Juliana vai para {{negrito|Recife}}: ela não vai para Natal nem Maceió (palpite de Felipe falso) nem Fortaleza (palpite de Juliana falso) — e Salvador já é de Rafaela",
              "c": "Errada — Felipe {{negrito|vai}} para Natal: ele não vai para Maceió (palpite de Manuela falso) nem Salvador (palpite de Juliana falso), e Recife é de Juliana e Fortaleza é de Manuela",
              "d": "Errada — Manuela vai para {{negrito|Fortaleza}}: ela não vai para Maceió (o próprio palpite dela falso) nem Natal (palpite de Juliana falso), e Recife é de Juliana;",
              "e": "Certa — Pedro vai para Maceió: é o único destino que sobra depois de fixar Rafaela em Salvador, Juliana em Recife, Felipe em Natal e Manuela em Fortaleza."
            }
          },
          {
            "id": "Q21-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Cinco atendentes (Felipe, Juliana, Pedro, Rafaela e Manuela) foram sorteados para cinco destinos (Salvador, Maceió, Recife, Natal e Fortaleza). Todos os palpites estavam incorretos. Felipe achava que Juliana iria para {{negrito|Natal ou Recife}}. Pedro disse que Rafaela viajaria para Fortaleza ou Recife. Rafaela disse: \"acho que vou para Natal\". Manuela falou que para {{negrito|Fortaleza}} iria o Felipe ou ela mesma; e Juliana prognosticou: \"acho que para Salvador vai o Felipe, ou que Rafaela vai para Maceió, ou que Manuela vai para Natal, ou que eu vou para Fortaleza\".\nCiente dessa informação, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rafaela não vai para Salvador.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Juliana vai para Salvador.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Felipe não vai para Natal.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Manuela vai para Recife.",
                "correta": true,
                "glosa": "Manuela vai para Recife."
              },
              {
                "letra": "e",
                "texto": "Pedro vai para Maceió.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o que decorre de todos os palpites estarem incorretos — e nesta variante dois palpites mudaram.",
            "porquePorAlternativa": {
              "a": "Errada — Rafaela {{negrito|vai}} para Salvador: ela não vai para Fortaleza nem Recife (palpite de Pedro falso), não vai para Natal (o próprio palpite falso) nem para Maceió (palpite de Juliana falso)",
              "b": "Errada — Juliana vai para {{negrito|Maceió}}: ela não vai para Natal nem Recife (palpite de Felipe falso) nem Fortaleza (palpite de Juliana falso), e Salvador é de Rafaela",
              "c": "Errada — Felipe {{negrito|vai}} para Natal: ele não vai para Fortaleza (palpite de Manuela falso) nem Salvador (palpite de Juliana falso), e Maceió é de Juliana e Recife é de Manuela;",
              "d": "Certa — Manuela vai para Recife: ela não vai para Fortaleza (o próprio palpite falso) nem Natal (palpite de Juliana falso), e Salvador é de Rafaela e Maceió é de Juliana — só sobra Recife;",
              "e": "Errada — Pedro vai para {{negrito|Fortaleza}}: é o destino que sobra depois de fixar os outros quatro."
            }
          },
          {
            "id": "Q21-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Cinco atendentes (Felipe, Juliana, Pedro, Rafaela e Manuela) foram sorteados para cinco destinos (Salvador, Maceió, Recife, Natal e Fortaleza). Todos os palpites estavam incorretos. Felipe achava que Juliana iria para {{negrito|Natal ou Recife}}. Pedro disse que Rafaela viajaria para Fortaleza ou Recife. Rafaela disse: \"acho que vou para Natal\". Manuela falou que para {{negrito|Natal}} iria o Felipe ou ela mesma; e Juliana prognosticou: \"acho que para Salvador vai o Felipe, ou que Rafaela vai para Maceió, ou que Manuela vai para Natal, ou que eu vou para Fortaleza\".\nCiente dessa informação, é correto afirmar que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rafaela não vai para Salvador.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Juliana vai para Salvador.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Felipe não vai para Natal.",
                "correta": true,
                "glosa": "Felipe não vai para Natal."
              },
              {
                "letra": "d",
                "texto": "Manuela vai para Recife.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Pedro vai para Maceió.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o que decorre de todos os palpites estarem incorretos — e nesta variante dois palpites mudaram.",
            "porquePorAlternativa": {
              "a": "Errada — Rafaela {{negrito|vai}} para Salvador: ela não vai para Fortaleza nem Recife (palpite de Pedro falso), não vai para Natal (o próprio palpite falso) nem para Maceió (palpite de Juliana falso)",
              "b": "Errada — Juliana vai para {{negrito|Maceió}}: ela não vai para Natal nem Recife (palpite de Felipe falso) nem Fortaleza (palpite de Juliana falso), e Salvador é de Rafaela;",
              "c": "Certa — Felipe não vai para Natal: ele não vai para Natal (palpite de Manuela falso) nem Salvador (palpite de Juliana falso) nem Maceió (de Juliana) — ele vai para Recife ou Fortaleza, e Pedro fica com Natal;",
              "d": "Errada — Manuela vai para Recife {{negrito|ou}} Fortaleza: ela não vai para Natal (palpite de Manuela falso), mas o destino dela não fica fixado — não dá para afirmar que é Recife",
              "e": "Errada — Pedro vai para {{negrito|Natal}}: é o destino que sobra quando Felipe e Manuela ficam com Recife e Fortaleza."
            }
          }
        ]
      },
      {
        "id": "Q22",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q100 — Qconcursos Q3174112; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q22",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Fernanda, Luana e Rafaela são três professoras que se apresentam para o primeiro dia de trabalho. Elas lecionam, não necessariamente nesta ordem: espanhol, francês e inglês. Cada uma mora em um bairro diferente da outra e que são, não necessariamente nesta ordem: Perdizes, Moema e Tatuapé. Sabendo que Luana mora em Perdizes, que a professora de francês mora no Tatuapé e que Fernanda é professora de inglês, é logicamente verdadeiro afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rafaela é professora de francês ou Fernanda não mora em Moema.",
                "correta": true,
                "glosa": "Rafaela é professora de francês."
              },
              {
                "letra": "b",
                "texto": "Fernanda mora em Moema e Luana é professora de francês.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Luana não mora em Perdizes e Rafaela mora em Moema.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ou Fernanda é professora de inglês ou Luana mora em Perdizes.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Se Rafaela é professora de francês, então Luana não mora em Perdizes.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o que é logicamente verdadeiro com a tabela completa — cruze os dados antes de julgar. Luana mora em Perdizes e a professora de francês mora no Tatuapé, logo Luana {{negrito|não}} é a de francês; Fernanda é professora de inglês, logo a de francês é {{negrito|Rafaela}} (Tatuapé); Luana é professora de espanhol (Perdizes) e Fernanda mora em {{negrito|Moema}}.",
            "porquePorAlternativa": {
              "a": "Certa — Rafaela {{negrito|é}} professora de francês, então a disjunção é verdadeira pelo primeiro lado (basta um lado verdadeiro)",
              "b": "Errada — Fernanda mora em Moema, mas Luana {{negrito|não}} é professora de francês (é Rafaela) — a conjunção exige os dois lados verdadeiros",
              "c": "Errada — Luana {{negrito|mora}} em Perdizes (é dado) e Rafaela mora no Tatuapé, não em Moema — os dois lados são falsos",
              "d": "Errada — o \"ou... ou...\" é {{negrito|exclusivo}} e os dois lados são verdadeiros (Fernanda é professora de inglês {{negrito|e}} Luana mora em Perdizes) — exclusivo com os dois lados verdadeiros é falso",
              "e": "Errada — Rafaela é professora de francês (antecedente verdadeiro) e Luana {{negrito|mora}} em Perdizes (o consequente \"Luana não mora em Perdizes\" é falso) — condicional com antecedente verdadeiro e consequente falso é falsa."
            }
          },
          {
            "id": "Q22-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Fernanda, Luana e Rafaela são três professoras (espanhol, francês e inglês, não necessariamente nesta ordem). Cada uma mora em um bairro diferente (Perdizes, Moema e Tatuapé, não necessariamente nesta ordem). Sabendo que Luana mora em {{negrito|Tatuapé}}, que a professora de francês mora em {{negrito|Moema}} e que Fernanda é professora de {{negrito|francês}}, é logicamente verdadeiro afirmar:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Rafaela é professora de francês ou Fernanda não mora em Moema.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Fernanda mora em Moema e Luana é professora de francês.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Luana não mora em Perdizes e Rafaela mora em Moema.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Ou Fernanda é professora de inglês ou Luana mora em Perdizes.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Se Rafaela é professora de francês, então Luana não mora em Perdizes.",
                "correta": true,
                "glosa": "Rafaela não é professora de francês."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o que é logicamente verdadeiro — e nesta variante os três dados mudaram. Fernanda é professora de francês e mora em Moema; Luana mora em Tatuapé (espanhol ou inglês); Rafaela mora em Perdizes (a outra disciplina).",
            "porquePorAlternativa": {
              "a": "Errada — Rafaela {{negrito|não}} é professora de francês (é Fernanda) e Fernanda {{negrito|mora}} em Moema — os dois lados da disjunção são falsos",
              "b": "Errada — Fernanda mora em Moema, mas Luana {{negrito|não}} é professora de francês (é Fernanda) — a conjunção exige os dois lados",
              "c": "Errada — Luana {{negrito|não}} mora em Perdizes (mora em Tatuapé), mas Rafaela mora em {{negrito|Perdizes}}, não em Moema — o segundo lado é falso",
              "d": "Errada — o \"ou... ou...\" é exclusivo e os dois lados são {{negrito|falsos}} (Fernanda não é professora de inglês, é de francês; Luana não mora em Perdizes, mora em Tatuapé) — exclusivo com os dois lados falsos é falso;",
              "e": "Certa — Rafaela não é professora de francês, então o antecedente é falso e a condicional é verdadeira (condicional com antecedente falso é sempre verdadeira)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "titulo": "Dedução por cadeia de implicações",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Comece pelo FATO dado e encadeie com a contrapositiva",
        "texto": "Quando as afirmações são uma cadeia de \"se... então...\", comece pelo {{negrito|fato dado}} — a afirmação que não é condicional (\"Solange não está\", \"Enzo não está interessado\", \"Eliane é orientadora\"). Depois aplique, passo a passo: {{negrito|\"se P, então Q\" com Q falso → P é falso}} (é a contrapositiva: negue o consequente para negar o antecedente); {{negrito|\"P ou Q\" com P falso → Q é verdadeiro}}; {{negrito|\"P se, e somente se, Q\" transfere o valor}} (os dois lados têm sempre o mesmo valor); {{negrito|\"ou P ou Q\" (exclusivo) com P verdadeiro → Q é falso}}."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "quem está apto",
        "texto": "Afirmações: I. Maria está ou Nelson está. II. Se Paulo está, então Nelson está. III. Rute está ou Paulo está. IV. Se Osvaldo está, então Solange está. V. Nelson está se, e somente se, Solange está. VI. Solange não está. Comece pelo fato, VI: {{negrito|Solange não está}}. Por V (bicondicional), {{negrito|Nelson não está}}. Por II (contrapositiva: Nelson não está → Paulo não está), {{negrito|Paulo não está}}. Por I (\"ou\" com Nelson falso), {{negrito|Maria está}}. Por III (\"ou\" com Paulo falso), {{negrito|Rute está}}. Por IV (contrapositiva: Solange não está → Osvaldo não está), {{negrito|Osvaldo não está}}. Estão aptos: Maria e Rute (2). Não estão: Nelson, Paulo, Osvaldo e Solange (4). A diferença é {{negrito|4 − 2 = 2}}."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "quem está interessado nas férias",
        "texto": "Afirmações com valor lógico: I. Bianca ou Enzo — VERDADE. II. Fernando ou Aline — VERDADE. III. Carolina se, e somente se, Davi — VERDADE. IV. Aline e Bianca — FALSIDADE. V. Ou Carolina ou Bianca — VERDADE. VI. Enzo — FALSIDADE. Comece pelo fato, VI: {{negrito|Enzo não está interessado}}. Por I (\"ou\" verdadeiro com Enzo falso), {{negrito|Bianca está interessada}}. Por IV (\"e\" falso com Bianca verdadeira), {{negrito|Aline não está interessada}}. Por II (\"ou\" verdadeiro com Aline falsa), {{negrito|Fernando está interessado}}. Por V (exclusivo verdadeiro com Bianca verdadeira), {{negrito|Carolina não está interessada}}. Por III (bicondicional verdadeiro com Carolina falsa), {{negrito|Davi não está interessado}}. Interessados: Bianca e Fernando — {{negrito|2}}.",
        "chaves": "a contrapositiva de \"se P, então Q\" é \"se não Q, então não P\" — ela preserva a verdade; {{negrito|afirmar o consequente não afirma o antecedente}} (\"Nelson está\" não prova que \"Paulo está\"); {{negrito|negar o antecedente não nega o consequente}}; \"ou\" com um lado falso fixa o outro lado como verdadeiro; \"e\" falso com um lado verdadeiro fixa o outro lado como falso; bicondicional: os dois lados têm o {{negrito|mesmo}} valor — se um é falso, o outro é falso; \"ou... ou...\" exclusivo: os dois lados têm valores {{negrito|diferentes}}."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Comece pelo fato dado, encadeie pela contrapositiva, afirmar o consequente não afirma o antecedente e ou com um lado falso fixa o outro como verdadeiro."
      }
    ],
    "insight": "Se cobrou \"é logicamente verdadeiro afirmar\" numa cadeia → ache o FATO (a afirmação sem \"se\") e encadeie. Como descobrir: leia o comando, localize a afirmação que já diz quem é ou não é (VI nas duas questões), e vá passando o valor adiante pela contrapositiva — nunca comece pelo meio da cadeia. {{negrito|A pegadinha da Q23:}} a (B) \"4\" é a diferença se você contar só quem não está (4) e esquecer de subtrair quem está (2). {{negrito|A pegadinha da Q24:}} a (E) \"3\" é o número se você contar Bianca, Fernando e Enzo — mas Enzo {{negrito|não}} está interessado (VI é FALSIDADE).",
    "questoes": [
      {
        "id": "Q23",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q95 — Qconcursos Q3174107; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q23",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Em relação a estar ou não estar APTO para exercer determinada função, seguem algumas afirmações:\nI. Maria está ou Nelson está.\nII. Se Paulo está, então Nelson está.\nIII. Rute está ou Paulo está.\nIV. Se Osvaldo está, então Solange está.\nV. Nelson está se, e somente se, Solange está.\nVI. Solange não está.\nCom essas informações, é logicamente verdadeiro afirmar que a diferença entre o número daqueles que não estão aptos e o número dos que estão é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "4.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "6.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "2.",
                "correta": true,
                "glosa": "4 não aptos menos 2 aptos."
              },
              {
                "letra": "e",
                "texto": "0.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a {{negrito|diferença}} entre não aptos e aptos — primeiro fixe quem está e quem não está, pelo fato dado. Solange não está (VI); por V, Nelson não está; por II, Paulo não está; por I, Maria está; por III, Rute está; por IV, Osvaldo não está. Aptos: Maria e Rute (2). Não aptos: Nelson, Paulo, Osvaldo e Solange (4). Diferença: 4 − 2 = 2.",
            "porquePorAlternativa": {
              "a": "Errada — 1 seria a diferença se os aptos fossem 3 (são 2)",
              "b": "Errada — 4 é só o número dos {{negrito|não aptos}}, sem subtrair os 2 aptos — é a troca do comando (\"diferença\" por \"número dos não aptos\")",
              "c": "Errada — 6 é o total de pessoas (4 + 2), não a diferença;",
              "d": "Certa — 4 não aptos menos 2 aptos = 2;",
              "e": "Errada — 0 seria a diferença se aptos e não aptos fossem iguais (são 2 e 4)."
            }
          },
          {
            "id": "Q23-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Em relação a estar ou não estar APTO para exercer determinada função, seguem algumas afirmações:\nI. Se Nelson está, então Maria está.\nII. Se Paulo está, então Nelson não está.\nIII. Se Maria está, então Rute está.\nIV. Se Rute está, então Osvaldo está.\nV. Nelson está se, e somente se, Solange está.\nVI. {{negrito|Solange está.}}\nCom essas informações, é logicamente verdadeiro afirmar que a diferença entre o número daqueles que não estão aptos e o número dos que estão é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "4.",
                "correta": true,
                "glosa": "5 aptos menos 1 não apto."
              },
              {
                "letra": "c",
                "texto": "6.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "2.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "0.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a diferença — e nesta variante as afirmações mudaram (só a VI foi mantida como fato, agora positivo). Solange está (VI); por V, {{negrito|Nelson está}}; por II (Nelson está → Paulo não está), {{negrito|Paulo não está}}; por I (Nelson está → Maria está), {{negrito|Maria está}}; por III (Maria está → Rute está), {{negrito|Rute está}}; por IV (Rute está → Osvaldo está), {{negrito|Osvaldo está}}. Aptos: Maria, Nelson, Rute, Solange e Osvaldo (5). Não aptos: Paulo (1). Diferença: 5 − 1 = 4.",
            "porquePorAlternativa": {
              "a": "Errada — 1 é só o número dos não aptos, não a diferença;",
              "b": "Certa — 5 aptos menos 1 não apto = 4;",
              "c": "Errada — 6 é o total de pessoas, não a diferença",
              "d": "Errada — 2 seria a diferença se os aptos fossem 4 e os não aptos 2 (são 5 e 1)",
              "e": "Errada — 0 seria a diferença se aptos e não aptos fossem iguais."
            }
          },
          {
            "id": "Q23-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Em relação a estar ou não estar APTO para exercer determinada função, seguem algumas afirmações:\nI. Maria não está ou Nelson não está.\nII. Se Nelson está, então Paulo está.\nIII. Rute está se, e somente se, Paulo não está.\nIV. Se Solange está, então Osvaldo não está.\nV. Nelson está se, e somente se, Solange está.\nVI. {{negrito|Solange está.}}\nCom essas informações, é logicamente verdadeiro afirmar que a diferença entre o número daqueles que não estão aptos e o número dos que estão é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "4.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "6.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "2.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "0.",
                "correta": true,
                "glosa": "3 aptos menos 3 não aptos."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a diferença — e nesta variante as afirmações mudaram. Solange está (VI); por V, {{negrito|Nelson está}}; por II (Nelson está → Paulo está), {{negrito|Paulo está}}; por I (\"ou\" com \"Nelson não está\" falso), {{negrito|Maria não está}}; por III (bicondicional: Paulo está → Rute não está), {{negrito|Rute não está}}; por IV (Solange está → Osvaldo não está), {{negrito|Osvaldo não está}}. Aptos: Solange, Nelson e Paulo (3). Não aptos: Maria, Rute e Osvaldo (3). Diferença: 3 − 3 = 0.",
            "porquePorAlternativa": {
              "a": "Errada — 1 seria a diferença se os grupos fossem 4 e 3 (são 3 e 3)",
              "b": "Errada — 4 não é a diferença nem o tamanho de nenhum grupo (são 3 e 3)",
              "c": "Errada — 6 é o total de pessoas, não a diferença",
              "d": "Errada — 2 seria a diferença se os grupos fossem 4 e 2;",
              "e": "Certa — 3 aptos menos 3 não aptos = 0."
            }
          }
        ]
      },
      {
        "id": "Q24",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Q97 — Qconcursos Q3252565; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q24",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A gerência de uma loja quer planejar a distribuição das férias de seis de seus funcionários. Questionou-os sobre o interesse de tirar férias em dezembro do ano vigente. Os funcionários responderam de forma enigmática com as seguintes afirmações seguidas do respectivo valor lógico:\nI. Bianca está interessada ou Enzo está interessado. VERDADE.\nII. Fernando está interessado ou Aline está interessada. VERDADE.\nIII. Carolina está interessada se, e somente se, Davi está interessado. VERDADE.\nIV. Aline está interessada e Bianca está interessada. FALSIDADE.\nV. Ou Carolina está interessada ou Bianca está interessada. VERDADE.\nVI. Enzo está interessado. FALSIDADE.\nA partir dessas afirmações, é logicamente verdadeiro que o número desses funcionários que estão interessados em tirar férias em dezembro é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "2.",
                "correta": true,
                "glosa": "Bianca e Fernando."
              },
              {
                "letra": "c",
                "texto": "5.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "4.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "3.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede {{negrito|quantos}} estão interessados — fixe um por vez, a partir do fato dado. Enzo não está interessado (VI, FALSIDADE); por I (\"ou\" verdadeiro com Enzo falso), {{negrito|Bianca está interessada}}; por IV (\"e\" falso com Bianca verdadeira), {{negrito|Aline não está interessada}}; por II (\"ou\" verdadeiro com Aline falsa), {{negrito|Fernando está interessado}}; por V (exclusivo verdadeiro com Bianca verdadeira), {{negrito|Carolina não está interessada}}; por III (bicondicional verdadeiro com Carolina falsa), {{negrito|Davi não está interessado}}. Interessados: Bianca e Fernando (2).",
            "porquePorAlternativa": {
              "a": "Errada — 1 seria se só Bianca estivesse interessada (Fernando também está);",
              "b": "Certa — Bianca e Fernando, 2 interessados;",
              "c": "Errada — 5 seria se só um não estivesse interessado (são 4 que não estão: Aline, Carolina, Davi e Enzo)",
              "d": "Errada — 4 é o número dos {{negrito|não}} interessados, não dos interessados — é a troca do comando",
              "e": "Errada — 3 seria se Bianca, Fernando e mais um estivessem interessados (Carolina, Davi, Aline e Enzo não estão)."
            }
          },
          {
            "id": "Q24-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "A gerência de uma loja quer planejar as férias de seis funcionários (Bianca, Enzo, Fernando, Aline, Carolina e Davi), com as seguintes afirmações e valores lógicos:\nI. Bianca está interessada ou Enzo está interessado. VERDADE.\nII. Fernando está interessado ou Aline está interessada. {{negrito|FALSIDADE.}}\nIII. Carolina está interessada se, e somente se, Davi está interessado. VERDADE.\nIV. Aline está interessada e Bianca está interessada. FALSIDADE.\nV. Ou Carolina está interessada ou Bianca está interessada. VERDADE.\nVI. Enzo está interessado. FALSIDADE.\nA partir dessas afirmações, é logicamente verdadeiro que o número desses funcionários que estão interessados em tirar férias em dezembro é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1.",
                "correta": true,
                "glosa": "só Bianca."
              },
              {
                "letra": "b",
                "texto": "2.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "5.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "4.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "3.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede quantos estão interessados — e nesta variante só a afirmação II mudou (de VERDADE para FALSIDADE). Enzo não está interessado (VI); por I, {{negrito|Bianca está interessada}}; por II (\"ou\" {{negrito|falso}}), {{negrito|Fernando não está interessado e Aline não está interessada}} (os dois lados são falsos); por IV (\"e\" falso, coerente com Aline falsa); por V (exclusivo verdadeiro com Bianca verdadeira), {{negrito|Carolina não está interessada}}; por III (bicondicional verdadeiro com Carolina falsa), {{negrito|Davi não está interessado}}. Interessados: só Bianca (1).",
            "porquePorAlternativa": {
              "a": "Certa — só Bianca está interessada, 1;",
              "b": "Errada — 2 seria se Fernando também estivesse interessado (II falsa tira Fernando)",
              "c": "Errada — 5 seria se só um não estivesse interessado (são 5 que não estão)",
              "d": "Errada — 4 é o número dos não interessados sem contar Enzo — não é o pedido",
              "e": "Errada — 3 seria se Bianca, Fernando e mais um estivessem interessados."
            }
          },
          {
            "id": "Q24-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A gerência de uma loja quer planejar as férias de seis funcionários (Bianca, Enzo, Fernando, Aline, Carolina e Davi), com as seguintes afirmações e valores lógicos:\nI. {{negrito|Bianca está interessada. VERDADE.}}\nII. Fernando está interessado ou Aline está interessada. VERDADE.\nIII. Carolina está interessada se, e somente se, Davi está interessado. VERDADE.\nIV. Aline está interessada e Bianca está interessada. FALSIDADE.\nV. Ou Carolina está interessada ou Bianca está interessada. {{negrito|FALSIDADE.}}\nVI. Enzo está interessado. {{negrito|VERDADE.}}\nA partir dessas afirmações, é logicamente verdadeiro que o número desses funcionários que estão interessados em tirar férias em dezembro é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "1.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "2.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "5.",
                "correta": true,
                "glosa": "Bianca, Fernando, Carolina, Davi e Enzo."
              },
              {
                "letra": "d",
                "texto": "4.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "3.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede quantos estão interessados — e nesta variante três afirmações mudaram (I virou fato, V virou FALSIDADE, VI virou VERDADE). {{negrito|Bianca está interessada}} (I); por IV (\"e\" falso com Bianca verdadeira), {{negrito|Aline não está interessada}}; por II (\"ou\" verdadeiro com Aline falsa), {{negrito|Fernando está interessado}}; por V (exclusivo {{negrito|falso}} com Bianca verdadeira), {{negrito|Carolina está interessada}} (o exclusivo falso exige os dois lados iguais); por III (bicondicional verdadeiro com Carolina verdadeira), {{negrito|Davi está interessado}}; {{negrito|Enzo está interessado}} (VI). Interessados: Bianca, Fernando, Carolina, Davi e Enzo (5).",
            "porquePorAlternativa": {
              "a": "Errada — 1 seria se só Bianca estivesse interessada",
              "b": "Errada — 2 seria se só Bianca e Fernando estivessem interessados (Carolina, Davi e Enzo também estão);",
              "c": "Certa — Bianca, Fernando, Carolina, Davi e Enzo, 5 interessados;",
              "d": "Errada — 4 seria se um dos cinco não estivesse interessado",
              "e": "Errada — 3 seria se só Bianca, Fernando e Enzo estivessem interessados (Carolina e Davi também estão)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "titulo": "Negação e equivalência (conectivos)",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Equivalência: contrapositiva ou \"ou\"; negação: troque o conectivo e negue os lados",
        "texto": "Para a condicional \"se P, então Q\", guarde as duas equivalências: a {{negrito|contrapositiva}} (\"se não Q, então não P\" — negue os dois lados {{negrito|e inverta a ordem}}) e o {{negrito|\"ou\"}} (\"não P ou Q\" — negue o antecedente e troque o \"se... então...\" por \"ou\"). Para a {{negrito|negação}}, use De Morgan: a negação de \"P e Q\" é \"{{negrito|não P ou não Q}}\"; a negação de \"P ou Q\" é \"{{negrito|não P e não Q}}\"; e a negação de \"se P, então Q\" é \"{{negrito|P e não Q}}\" (a condicional só é falsa com antecedente verdadeiro e consequente falso — a negação afirma exatamente esse caso)."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "a equivalência do esforço",
        "texto": "\"Se o esforço é recompensado, então desistir não é a escolha\" (P → Q). Contrapositiva: negue Q (\"desistir {{negrito|é}} a escolha\") e negue P (\"o esforço {{negrito|não}} é recompensado\"), invertendo a ordem: \"{{negrito|Se desistir é a escolha, então o esforço não é recompensado}}\". Pelo \"ou\": \"{{negrito|O esforço não é recompensado ou desistir não é a escolha}}\" (negue P, mantenha Q, troque por \"ou\"). As duas formas dizem a mesma coisa que a original."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "a negação de \"corro e jogo bola\"",
        "texto": "\"Corro todos os dias e, se jogo bola, então não tenho disposição\" (P e (Q → não R)). Negue o \"e\": vira \"ou\", e negue cada lado. Negar \"corro todos os dias\" é \"{{negrito|não corro todos os dias}}\". Negar \"se jogo bola, então não tenho disposição\" é \"{{negrito|jogo bola e tenho disposição}}\" (antecedente verdadeiro e consequente negado). Resultado: \"{{negrito|Não corro todos os dias ou jogo bola e tenho disposição}}\".",
        "chaves": "negar uma condicional {{negrito|não}} é outra condicional — é \"antecedente {{negrito|e}} negação do consequente\"; a contrapositiva {{negrito|inverte a ordem}} (quem nega sem inverter cai na inversa, que é falsa); De Morgan: negue os dois lados {{negrito|e}} troque o conectivo (\"e\" vira \"ou\", \"ou\" vira \"e\"); \"ou\" só é falso com os dois lados falsos; \"e\" só é falso com pelo menos um lado falso; \"se... então...\" só é falso com antecedente verdadeiro e consequente falso."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Equivalência é contrapositiva ou não P ou Q, negação troca o conectivo e nega os lados, e negar a condicional é antecedente e negação do consequente."
      }
    ],
    "insight": "Se cobrou \"logicamente equivalente\" → procure a CONTRAPOSITIVA (negue os dois lados e inverta) ou o \"ou\" (negue o antecedente). Se cobrou \"negação lógica\" → aplique De Morgan e negue a condicional como \"e\". Como descobrir: leia o comando primeiro — \"equivalente\" e \"negação\" pedem operações opostas, e a banca troca uma pela outra nos distratores. {{negrito|A pegadinha da Q25:}} a (E) \"O esforço não é recompensado ou desistir {{negrito|é}} a escolha\" parece o \"ou\" da equivalência, mas o \"ou\" certo é \"não P {{negrito|ou Q}}\" — aqui o Q foi negado junto (\"desistir é a escolha\" em vez de \"desistir não é a escolha\"). {{negrito|A pegadinha da Q26:}} a (B) nega como se a afirmação fosse \"corro, jogo bola e tenho disposição\" — mas a afirmação tem uma {{negrito|condicional}} dentro, e a negação da condicional é \"jogo bola {{negrito|e}} tenho disposição\", não \"não jogo bola ou não tenho disposição\".",
    "questoes": [
      {
        "id": "Q25",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q94 — Qconcursos Q3174106; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q25",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que seja logicamente equivalente à afirmação:\nSe o esforço é recompensado, então desistir não é a escolha.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Desistir não é a escolha ou o esforço é recompensado.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Se desistir é a escolha, então o esforço não é recompensado.",
                "correta": true,
                "glosa": "contrapositiva."
              },
              {
                "letra": "c",
                "texto": "Se desistir não é a escolha, então o esforço é recompensado.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O esforço não é recompensado e desistir é a escolha.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O esforço não é recompensado ou desistir é a escolha.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede uma afirmação {{negrito|logicamente equivalente}} a \"se P, então Q\" (P = o esforço é recompensado; Q = desistir não é a escolha).",
            "porquePorAlternativa": {
              "a": "Errada — \"não Q ou P\" é a recíproca disfarçada (\"se Q, então P\"): ela afirma que, se desistir não é a escolha, o esforço é recompensado — o que a original não diz;",
              "b": "Certa — é a contrapositiva: negue Q (\"desistir é a escolha\"), negue P (\"o esforço não é recompensado\") e inverta a ordem — \"se não Q, então não P\";",
              "c": "Errada — \"se não Q, então P\" nega só o antecedente da contrapositiva: mantém a ordem errada (é a inversa da contrapositiva)",
              "d": "Errada — \"não P e Q\" é uma conjunção, não uma equivalência: ela afirma os dois fatos juntos, o que a condicional não faz",
              "e": "Errada — \"não P ou {{negrito|não Q}}\" nega o Q junto: o \"ou\" da equivalência é \"não P ou {{negrito|Q}}\" (\"o esforço não é recompensado ou desistir {{negrito|não}} é a escolha\") — aqui o segundo lado foi trocado."
            }
          },
          {
            "id": "Q25-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que seja logicamente equivalente à afirmação:\n{{negrito|Se o esforço é recompensado, então desistir é a escolha.}}",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Desistir não é a escolha ou o esforço é recompensado.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Se desistir é a escolha, então o esforço não é recompensado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Se desistir não é a escolha, então o esforço é recompensado.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O esforço não é recompensado e desistir é a escolha.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O esforço não é recompensado ou desistir é a escolha.",
                "correta": true,
                "glosa": "\"não P ou Q\"."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede uma afirmação logicamente equivalente — e nesta variante a afirmação mudou (o consequente perdeu o \"não\"). Agora P = o esforço é recompensado, Q = desistir é a escolha.",
            "porquePorAlternativa": {
              "a": "Errada — \"não Q ou P\" é a recíproca (\"se Q, então P\"), não a original",
              "b": "Errada — \"se Q, então não P\" é a inversa da contrapositiva: a contrapositiva certa seria \"se desistir {{negrito|não}} é a escolha, então o esforço não é recompensado\"",
              "c": "Errada — \"se não Q, então P\" nega o antecedente sem inverter direito",
              "d": "Errada — \"não P e Q\" é uma conjunção, não uma equivalência;",
              "e": "Certa — é o \"ou\" da equivalência: \"não P ou Q\" — \"o esforço não é recompensado ou desistir é a escolha\"."
            }
          },
          {
            "id": "Q25-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que seja logicamente equivalente à afirmação:\n{{negrito|Se desistir é a escolha, então o esforço é recompensado.}}",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Desistir não é a escolha ou o esforço é recompensado.",
                "correta": true,
                "glosa": "\"não P ou Q\"."
              },
              {
                "letra": "b",
                "texto": "Se desistir é a escolha, então o esforço não é recompensado.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Se desistir não é a escolha, então o esforço é recompensado.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "O esforço não é recompensado e desistir é a escolha.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "O esforço não é recompensado ou desistir é a escolha.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede uma afirmação logicamente equivalente — e nesta variante a afirmação inverteu os lados (antecedente e consequente trocaram de lugar). Agora P = desistir é a escolha, Q = o esforço é recompensado.",
            "porquePorAlternativa": {
              "a": "Certa — é o \"ou\" da equivalência: \"não P ou Q\" — \"desistir não é a escolha ou o esforço é recompensado\";",
              "b": "Errada — \"se P, então não Q\" nega o consequente sem trocar por \"ou\": a contrapositiva certa seria \"se o esforço {{negrito|não}} é recompensado, então desistir {{negrito|não}} é a escolha\"",
              "c": "Errada — \"se não P, então Q\" é a inversa (nega o antecedente e mantém o consequente)",
              "d": "Errada — \"não Q e P\" é uma conjunção, não uma equivalência",
              "e": "Errada — \"não Q ou P\" é a recíproca (\"se Q, então P\")."
            }
          }
        ]
      },
      {
        "id": "Q26",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q96 — Qconcursos Q3174108; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q26",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Assinale a alternativa que corresponde à negação lógica da afirmação:\nCorro todos os dias e, se jogo bola, então não tenho disposição.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Não corro todos os dias ou jogo bola e tenho disposição.",
                "correta": true,
                "glosa": "negue o \"e\" e negue a condicional."
              },
              {
                "letra": "b",
                "texto": "Não tenho disposição ou não jogo bola ou não corro todos os dias.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Se tenho disposição, então jogo bola e corro todos os dias.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se não corro todos os dias, então tenho disposição e jogo bola.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não corro todos os dias e, se não jogo bola, então tenho disposição.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a {{negrito|negação}} de \"P e (Q → não R)\" (P = corro todos os dias; Q = jogo bola; R = tenho disposição). Negar o \"e\" vira \"ou\" e nega cada lado; negar a condicional \"se Q, então não R\" é \"Q e R\".",
            "porquePorAlternativa": {
              "a": "Certa — \"não P ou (Q e R)\": \"Não corro todos os dias ou jogo bola e tenho disposição\";",
              "b": "Errada — \"não R ou não Q ou não P\" é a negação de \"P e Q e R\" (três fatos juntos) — mas a afirmação não é essa: ela tem uma {{negrito|condicional}} dentro, e a negação da condicional não é \"não Q ou não R\"",
              "c": "Errada — \"se R, então Q e P\" é uma condicional nova, não uma negação: negação de \"e\" não vira \"se... então...\"",
              "d": "Errada — \"se não P, então R e Q\" também é uma condicional nova: ela usa o \"não corro\" como antecedente, o que a negação não faz",
              "e": "Errada — \"não P {{negrito|e}}, se não Q, então R\" mantém o \"e\" (a negação troca \"e\" por \"ou\") e mantém uma condicional (a negação da condicional é \"e\", não outra condicional)."
            }
          },
          {
            "id": "Q26-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que corresponde à negação lógica da afirmação:\n{{negrito|Corro todos os dias, jogo bola e tenho disposição.}}",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Não corro todos os dias ou jogo bola e tenho disposição.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Não tenho disposição ou não jogo bola ou não corro todos os dias.",
                "correta": true,
                "glosa": "De Morgan nos três."
              },
              {
                "letra": "c",
                "texto": "Se tenho disposição, então jogo bola e corro todos os dias.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se não corro todos os dias, então tenho disposição e jogo bola.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não corro todos os dias e, se não jogo bola, então tenho disposição.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a negação — e nesta variante a afirmação virou três fatos ligados por \"e\" (P e Q e R). Negar \"e\" vira \"ou\" e nega os três lados.",
            "porquePorAlternativa": {
              "a": "Errada — \"não P ou (Q e R)\" nega só o primeiro fato e mantém os outros dois juntos com \"e\": a negação certa nega os {{negrito|três}};",
              "b": "Certa — \"não R ou não Q ou não P\": \"Não tenho disposição ou não jogo bola ou não corro todos os dias\";",
              "c": "Errada — \"se R, então Q e P\" é uma condicional nova, não uma negação",
              "d": "Errada — \"se não P, então R e Q\" também é uma condicional nova",
              "e": "Errada — \"não P e, se não Q, então R\" mantém o \"e\" e uma condicional — a negação não tem nem \"e\" nem condicional."
            }
          },
          {
            "id": "Q26-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Assinale a alternativa que corresponde à negação lógica da afirmação:\n{{negrito|Corro todos os dias ou não jogo bola e não tenho disposição.}}",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Não corro todos os dias ou jogo bola e tenho disposição.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Não tenho disposição ou não jogo bola ou não corro todos os dias.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Se tenho disposição, então jogo bola e corro todos os dias.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Se não corro todos os dias, então tenho disposição e jogo bola.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Não corro todos os dias e, se não jogo bola, então tenho disposição.",
                "correta": true,
                "glosa": "negue o \"ou\" e negue o segundo lado."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a negação — e nesta variante a afirmação virou \"P ou (não Q e não R)\". Negar o \"ou\" vira \"e\" e nega cada lado: negar \"corro todos os dias\" é \"não corro todos os dias\"; negar \"não jogo bola e não tenho disposição\" é \"jogo bola ou tenho disposição\" — que é o mesmo que \"se não jogo bola, então tenho disposição\".",
            "porquePorAlternativa": {
              "a": "Errada — \"não P ou (Q e R)\" mantém o \"ou\": a negação do \"ou\" é \"e\", não \"ou\"",
              "b": "Errada — \"não R ou não Q ou não P\" é a negação de \"P e Q e R\", não desta afirmação",
              "c": "Errada — \"se R, então Q e P\" é uma condicional nova",
              "d": "Errada — \"se não P, então R e Q\" é uma condicional nova com o \"não corro\" como antecedente;",
              "e": "Certa — \"não P e (se não Q, então R)\": \"Não corro todos os dias e, se não jogo bola, então tenho disposição\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "titulo": "Negação de proposição com quantificador e conectivo",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Negue o quantificador E o conectivo, ao mesmo tempo",
        "texto": "Quando a afirmação tem quantificador (\"todo\", \"existe\", \"nenhum\") {{negrito|e}} conectivo (\"e\", \"ou\", \"se... então...\", \"se, e somente se\", \"ou... ou...\"), a negação troca os {{negrito|dois}} ao mesmo tempo: \"todo\" vira \"{{negrito|existe... não}}\"; \"existe\" vira \"{{negrito|todo... não}}\"; \"e\" vira \"ou\" (e vice-versa); \"{{negrito|ou... ou...}}\" (exclusivo) vira \"{{negrito|se, e somente se}}\"; \"{{negrito|se, e somente se}}\" vira \"{{negrito|ou... ou...}}\" (exclusivo)."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "\"todas\" com \"ou... ou...\"",
        "texto": "\"Todas as empresas têm filiais ou no Brasil ou no exterior\" (todo + exclusivo). Troque o quantificador: \"todo\" → \"{{negrito|existe}} empresa que {{negrito|não}}...\". Troque o conectivo: negar o exclusivo (\"ou num lugar ou no outro\") é afirmar a equivalência (\"num lugar {{negrito|se, e somente se}}, no outro\" — ou tem nos dois, ou não tem em nenhum). Resultado: \"{{negrito|Existe empresa que tem filial no exterior se, e somente se, tem filial no Brasil}}\"."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "\"existe\" com \"se, e somente se\"",
        "texto": "\"Existe servidor que estudou na instituição M se, e somente se, estudou na instituição N\" (existe + equivalência). Troque o quantificador: \"existe\" → \"{{negrito|todos}} os servidores {{negrito|não}}...\". Troque o conectivo: negar a equivalência é afirmar o exclusivo (\"numa instituição {{negrito|ou}} na outra\"). Resultado: \"{{negrito|Todos os servidores ou estudaram na instituição M ou estudaram na instituição N}}\".",
        "chaves": "\"todo\" negado pede {{negrito|um}} contraexemplo (\"existe\") — não basta dizer \"nenhum\"; \"existe\" negado pede \"{{negrito|todos}}\" — não basta trocar o conectivo; trocar {{negrito|só}} o quantificador ou {{negrito|só}} o conectivo não é a negação — é outra afirmação; \"ou... ou...\" (com o \"ou\" repetido) é {{negrito|exclusivo}}: exatamente um dos lados é verdadeiro; \"se, e somente se\" é verdadeiro quando os dois lados têm o {{negrito|mesmo}} valor (os dois verdadeiros ou os dois falsos)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Negue o quantificador e o conectivo ao mesmo tempo, todo negado pede existe um contraexemplo e existe negado pede todos."
      }
    ],
    "insight": "Se cobrou \"negação lógica\" com quantificador → troque os DOIS (quantificador + conectivo). Como descobrir: leia o comando, sublinhe o quantificador (\"todas\", \"existe\") e o conectivo (\"ou... ou...\", \"se, e somente se\") {{negrito|antes}} de ler as alternativas; elimine primeiro as alternativas que mantêm \"existe\" quando a original diz \"todas\" (ou vice-versa), e as que trocam só um dos dois. {{negrito|A pegadinha da Q27:}} a (B) \"Nenhuma empresa tem filial no Brasil e no exterior\" parece negar — mas ela é {{negrito|compatível}} com a original (se toda empresa tem filial num lugar ou no outro, nenhuma tem nos dois); negar não é dizer algo compatível, é dizer algo que {{negrito|não pode}} valer junto. {{negrito|A pegadinha da Q28:}} a (D) \"existe servidor que estudou em M e não estudou em N\" é só {{negrito|metade}} da negação: a negação da equivalência exige também o caso inverso (não M e N), e para {{negrito|todos}} os servidores.",
    "questoes": [
      {
        "id": "Q27",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Contador Judiciário, Q14 — Qconcursos Q3777331; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q27",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Considere a seguinte afirmação:\nTodas as empresas têm filiais ou no Brasil ou no exterior.\nAssinale a alternativa que contém uma negação lógica para a afirmação apresentada.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Existe empresa que, se tem filial no Brasil, então tem filial no exterior.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Nenhuma empresa tem filial no Brasil e no exterior.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Existe empresa que tem filial no exterior se, e somente se, tem filial no Brasil.",
                "correta": true,
                "glosa": "existe empresa em que vale a equivalência."
              },
              {
                "letra": "d",
                "texto": "Nenhuma empresa tem filial no Brasil ou no exterior.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Todas as empresas têm filial no Brasil se, e somente se, tem filial no exterior.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a {{negrito|negação}} de \"todo + ou... ou... (exclusivo)\" — troque o quantificador e o conectivo ao mesmo tempo.",
            "porquePorAlternativa": {
              "a": "Errada — \"existe empresa que, se tem filial no Brasil, então tem filial no exterior\" é a condicional \"se B, então E\": ela é verdadeira também quando a empresa {{negrito|não}} tem filial no Brasil — e nesse caso o exclusivo original pode ser verdadeiro; a condicional não nega o exclusivo",
              "b": "Errada — \"nenhuma empresa tem filial no Brasil {{negrito|e}} no exterior\" é {{negrito|compatível}} com a original: se toda empresa tem filial num lugar ou no outro (exclusivo), nenhuma tem nos dois — as duas podem valer juntas, e negação não pode valer junto com a original;",
              "c": "Certa — \"existe\" (troca de \"todas\") + \"se, e somente se\" (negação do exclusivo): basta uma empresa em que a equivalência valha (tem nos dois lugares ou não tem em nenhum) para a afirmação original ser falsa;",
              "d": "Errada — \"nenhuma empresa tem filial no Brasil ou no exterior\" troca o quantificador (\"todas\" → \"nenhuma\") mas usa a negação errada: ela diz que {{negrito|todas}} não têm em lugar nenhum — a negação só pede {{negrito|uma}} empresa fora do exclusivo, não todas",
              "e": "Errada — \"todas as empresas têm filial no Brasil se, e somente se, tem filial no exterior\" troca o conectivo mas {{negrito|mantém}} \"todas\": a negação de \"todas\" exige \"existe\"."
            }
          },
          {
            "id": "Q27-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Considere a seguinte afirmação:\n{{negrito|Todas as empresas têm filial no Brasil e não têm filial no exterior.}}\nAssinale a alternativa que contém uma negação lógica para a afirmação apresentada.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Existe empresa que, se tem filial no Brasil, então tem filial no exterior.",
                "correta": true,
                "glosa": "existe empresa em que vale a condicional."
              },
              {
                "letra": "b",
                "texto": "Nenhuma empresa tem filial no Brasil e no exterior.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Existe empresa que tem filial no exterior se, e somente se, tem filial no Brasil.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nenhuma empresa tem filial no Brasil ou no exterior.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "Todas as empresas têm filial no Brasil se, e somente se, tem filial no exterior.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a negação — e nesta variante a afirmação virou \"todas + e\" (todo B e não E). Troque o quantificador (\"todas\" → \"existe\") e o conectivo (negar \"B e não E\" é \"não B ou E\", que é \"se B, então E\").",
            "porquePorAlternativa": {
              "a": "Certa — \"existe empresa que, se tem filial no Brasil, então tem filial no exterior\": basta uma empresa que não tenha filial no Brasil, ou que tenha também no exterior, para a afirmação original ser falsa;",
              "b": "Errada — \"nenhuma empresa tem filial no Brasil e no exterior\" não é a negação: se uma empresa não tem filial no Brasil, a original já é falsa e a (B) pode ser verdadeira junto com ela — mas a (B) também pode ser falsa com a original falsa (empresa com filial nos dois lugares)",
              "c": "Errada — \"existe empresa que tem filial no exterior se, e somente se, tem filial no Brasil\" é a negação do {{negrito|exclusivo}}, não de \"B e não E\"",
              "d": "Errada — \"nenhuma empresa tem filial no Brasil ou no exterior\" é forte demais: a negação só pede {{negrito|uma}} empresa fora de \"B e não E\"",
              "e": "Errada — \"todas as empresas...\" mantém \"todas\": a negação de \"todas\" exige \"existe\"."
            }
          },
          {
            "id": "Q27-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Considere a seguinte afirmação:\n{{negrito|Existe empresa que tem filial no Brasil ou no exterior.}}\nAssinale a alternativa que contém uma negação lógica para a afirmação apresentada.",
            "alternativas": [
              {
                "letra": "a",
                "texto": "Existe empresa que, se tem filial no Brasil, então tem filial no exterior.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "Nenhuma empresa tem filial no Brasil e no exterior.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Existe empresa que tem filial no exterior se, e somente se, tem filial no Brasil.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "Nenhuma empresa tem filial no Brasil ou no exterior.",
                "correta": true,
                "glosa": "nenhuma empresa tem filial em lugar nenhum."
              },
              {
                "letra": "e",
                "texto": "Todas as empresas têm filial no Brasil se, e somente se, tem filial no exterior.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a negação — e nesta variante a afirmação virou \"existe + ou\" (existe empresa com B ou E). Troque o quantificador (\"existe\" → \"{{negrito|nenhuma}}\") e o conectivo (negar \"B ou E\" é \"não B e não E\").",
            "porquePorAlternativa": {
              "a": "Errada — \"existe empresa que, se tem filial no Brasil, então tem filial no exterior\" mantém \"existe\": a negação de \"existe\" exige \"nenhuma/todas... não\"",
              "b": "Errada — \"nenhuma empresa tem filial no Brasil {{negrito|e}} no exterior\" nega o \"e\", não o \"ou\": ela admite empresa com filial só no Brasil, o que manteria a original verdadeira",
              "c": "Errada — \"existe empresa que tem filial no exterior se, e somente se, tem filial no Brasil\" mantém \"existe\" e troca o conectivo errado;",
              "d": "Certa — \"nenhuma empresa tem filial no Brasil ou no exterior\": nenhuma tem em lugar nenhum — é exatamente a negação de \"existe empresa com filial num lugar ou no outro\";",
              "e": "Errada — \"todas as empresas...\" troca o quantificador errado (\"existe\" → \"todas\" não nega) e o conectivo errado."
            }
          }
        ]
      },
      {
        "id": "Q28",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Analista de Sistemas Judiciário, Q62 — Qconcursos Q3350288; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q28",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Considere a seguinte afirmação:\nEm determinada autarquia, existe servidor que estudou na instituição M se, e somente se, estudou na instituição N.\nUma negação lógica para a afirmação apresentada é:\nEm determinada autarquia,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todos os servidores ou estudaram na instituição M ou estudaram na instituição N.",
                "correta": true,
                "glosa": "todos em exatamente uma das duas."
              },
              {
                "letra": "b",
                "texto": "existe servidor que não estudou na instituição M ou não estudou na instituição N.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "todos os servidores não estudaram na instituição M e não estudaram na instituição N.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "existe servidor que estudou na instituição M e não estudou na instituição N.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "todos os servidores estudaram na instituição M e estudaram na instituição N.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a {{negrito|negação}} de \"existe + se, e somente se\" — troque o quantificador e o conectivo ao mesmo tempo.",
            "porquePorAlternativa": {
              "a": "Certa — \"todos\" (troca de \"existe\") + \"ou... ou...\" exclusivo (negação da equivalência): todo servidor estudou em exatamente uma das instituições — em nenhum servidor vale a equivalência;",
              "b": "Errada — \"existe servidor que não estudou em M ou não estudou em N\" {{negrito|mantém}} \"existe\": a negação de \"existe\" exige \"todos\"; além disso, ela admite o servidor que não estudou em nenhuma das duas — e nesse caso a equivalência original seria verdadeira (falso se, e somente se, falso)",
              "c": "Errada — \"todos os servidores não estudaram em M e não estudaram em N\": se nenhum estudou em nenhuma das duas, a equivalência original seria {{negrito|verdadeira}} para esse servidor — não é a negação",
              "d": "Errada — \"existe servidor que estudou em M e não estudou em N\" é só {{negrito|metade}} da negação (só M e não N): a negação da equivalência exige também o caso inverso, e para {{negrito|todos}} os servidores — além de manter \"existe\"",
              "e": "Errada — \"todos os servidores estudaram em M e estudaram em N\": se todos estudaram nas duas, a equivalência original seria {{negrito|verdadeira}} — não é a negação."
            }
          },
          {
            "id": "Q28-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Considere a seguinte afirmação:\nEm determinada autarquia, {{negrito|existe servidor que estudou na instituição M ou estudou na instituição N}}.\nUma negação lógica para a afirmação apresentada é:\nEm determinada autarquia,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todos os servidores ou estudaram na instituição M ou estudaram na instituição N.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "existe servidor que não estudou na instituição M ou não estudou na instituição N.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "todos os servidores não estudaram na instituição M e não estudaram na instituição N.",
                "correta": true,
                "glosa": "todos em nenhuma das duas."
              },
              {
                "letra": "d",
                "texto": "existe servidor que estudou na instituição M e não estudou na instituição N.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "todos os servidores estudaram na instituição M e estudaram na instituição N.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a negação — e nesta variante a afirmação virou \"existe + ou\". Troque o quantificador (\"existe\" → \"todos\") e o conectivo (negar \"ou\" é \"e\" com os dois negados).",
            "porquePorAlternativa": {
              "a": "Errada — \"todos os servidores ou estudaram em M ou estudaram em N\" é a negação da {{negrito|equivalência}}, não do \"ou\"",
              "b": "Errada — \"existe servidor que não estudou em M ou não estudou em N\" {{negrito|mantém}} \"existe\": a negação de \"existe\" exige \"todos\";",
              "c": "Certa — \"todos os servidores não estudaram na instituição M e não estudaram na instituição N\": nenhum servidor estudou em nenhuma das duas — é exatamente a negação de \"existe servidor que estudou numa ou na outra\";",
              "d": "Errada — \"existe servidor que estudou em M e não estudou em N\" mantém \"existe\" e só cobre um caso",
              "e": "Errada — \"todos os servidores estudaram em M e estudaram em N\" é o contrário da negação: se todos estudaram nas duas, a original seria verdadeira."
            }
          },
          {
            "id": "Q28-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Considere a seguinte afirmação:\nEm determinada autarquia, {{negrito|existe servidor que não estudou na instituição M ou não estudou na instituição N}}.\nUma negação lógica para a afirmação apresentada é:\nEm determinada autarquia,",
            "alternativas": [
              {
                "letra": "a",
                "texto": "todos os servidores ou estudaram na instituição M ou estudaram na instituição N.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "existe servidor que não estudou na instituição M ou não estudou na instituição N.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "todos os servidores não estudaram na instituição M e não estudaram na instituição N.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "existe servidor que estudou na instituição M e não estudou na instituição N.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "todos os servidores estudaram na instituição M e estudaram na instituição N.",
                "correta": true,
                "glosa": "todos nas duas."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a negação — e nesta variante a afirmação virou \"existe + (não M ou não N)\". Troque o quantificador (\"existe\" → \"todos\") e o conectivo (negar \"não M ou não N\" é \"M e N\").",
            "porquePorAlternativa": {
              "a": "Errada — \"todos os servidores ou estudaram em M ou estudaram em N\" é a negação da equivalência, não desta afirmação",
              "b": "Errada — \"existe servidor que não estudou em M ou não estudou em N\" é a {{negrito|própria afirmação original}}, não a negação dela",
              "c": "Errada — \"todos os servidores não estudaram em M e não estudaram em N\": se ninguém estudou em nenhuma, a original (\"existe servidor que não estudou em M ou não estudou em N\") seria {{negrito|verdadeira}} — não é a negação",
              "d": "Errada — \"existe servidor que estudou em M e não estudou em N\" mantém \"existe\": a negação de \"existe\" exige \"todos\";",
              "e": "Certa — \"todos os servidores estudaram na instituição M e estudaram na instituição N\": todo servidor estudou nas duas — é exatamente a negação de \"existe servidor que deixou de estudar numa ou na outra\"."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "titulo": "Diagramas de Venn — contagem",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Desenhe os três círculos e preencha de dentro para fora",
        "texto": "Com três conjuntos (A, B, C), o diagrama tem 7 regiões: a interseção dos três, as três interseções de dois (\"somente dois\") e os três \"somente um\". Preencha {{negrito|de dentro para fora}}: primeiro a {{negrito|tripla}} (os três juntos); depois cada interseção de dois, {{negrito|descontando a tripla}}; depois cada \"somente um\", descontando tudo o que já foi contado; some as 7 regiões e confira com o total."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "as três cidades",
        "texto": "Enquete: 7 pessoas visitaram as três cidades (tripla = 7) — e esse é o mesmo número das que visitaram {{negrito|apenas}} Cabo Frio (só CF = 7). Cabo Frio foi visitada por 20: 20 = só CF (7) + só OP e CF + só VV e CF + tripla (7) — logo, só OP e CF + só VV e CF = 6. Ouro Preto foi visitada por 13, e só 1 visitou apenas Ouro Preto: 13 = só OP (1) + só OP e CF + só OP e VV + tripla (7) — logo, só OP e CF + só OP e VV = 5. Vila Velha foi visitada por 18, e só VV = só VV e CF: 18 = só VV + só OP e VV + só VV e CF + tripla (7) — logo, só OP e VV + 2 × só VV e CF = 11. Resolvendo: só OP e CF = 2, só OP e VV = 3, só VV e CF = 4. Quem visitou {{negrito|duas, e apenas duas}}: 2 + 3 + 4 = {{negrito|9}}."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "os três blogs",
        "texto": "39 leitores de A ou B ou C. Tripla (A e B e C) = 4. Só A = 15. Só A e B = 8. Só B e C = 7. \"Não há outros leitores do blog A\": só A e C = 0 — logo, A tem 15 + 8 + 0 + 4 = {{negrito|27}} leitores. O resto: 39 − (15 + 8 + 7 + 0 + 4) = 5 pessoas divididas entre só B e só C. Então B tem (só B) + 8 + 7 + 4 e C tem (só C) + 7 + 0 + 4, com só B + só C = 5. Se C tem 17, só C = 6, só B = −1 — impossível: o antecedente é falso, e a condicional \"se C são 17, então B são 25\" é {{negrito|verdadeira}} (condicional com antecedente falso é sempre verdadeira).",
        "chaves": "\"{{negrito|somente}} A e B\" {{negrito|não}} inclui a tripla; \"A e B\" (sem \"somente\") {{negrito|inclui}} a tripla; o total é a soma das {{negrito|7 regiões}} — some tudo e confira; \"pelo menos dois\" = (só dois) + tripla; \"não há outros leitores de A\" significa que as regiões de A fora das citadas são {{negrito|zero}}; condicional com antecedente impossível é verdadeira — a banca cobra isso (\"se os leitores do blog C são 17...\")."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Preencha de dentro para fora, somente A e B não inclui a tripla, pelo menos dois é só dois mais a tripla e o total é a soma das sete regiões."
      }
    ],
    "insight": "Se cobrou contagem em três conjuntos → preencha de DENTRO para fora (tripla, depois os pares, depois os \"somente um\"). Como descobrir: leia o comando, sublinhe \"somente\" (ele exclui a tripla) e \"não há outros\" (ele zera uma região); monte as equações região por região e confira a soma com o total — se a soma não fechar, você contou a tripla duas vezes. {{negrito|A pegadinha da Q29:}} somar as interseções duas a duas (6 + 7 + 10 não — aqui: só OP e CF + só OP e VV + só VV e CF) sem descontar a tripla dá 16 em vez de 9. {{negrito|A pegadinha da Q30:}} a (E) \"ou C são 13 ou B são 22\" parece certa — mas C = 13 {{negrito|equivale}} a B = 22 (só B + só C = 5): os dois lados são verdadeiros juntos, e o \"ou... ou...\" exclusivo é falso quando os dois lados são verdadeiros.",
    "questoes": [
      {
        "id": "Q29",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q97 — Qconcursos Q3174109; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q29",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Uma enquete foi realizada com um grupo de pessoas. Perguntou-se se elas já haviam visitado as cidades: Ouro Preto, Cabo Frio e Vila Velha. Alguns resultados são apresentados a seguir:\n• 7 pessoas já haviam visitado as três cidades, mesmo número de pessoas que visitaram apenas Cabo Frio, cidade visitada por 20 dessas pessoas.\n• Das 13 pessoas que visitaram Ouro Preto, apenas uma delas havia visitado apenas Ouro Preto.\n• Dentre as 18 pessoas que já haviam visitado Vila Velha, o número daquelas que haviam visitado apenas Vila Velha e daquelas que haviam visitado apenas Vila Velha e Cabo Frio é exatamente igual.\nCom essas informações, é correto afirmar que o número de pessoas que visitaram duas, e apenas duas, dessas cidades é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "10.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "15.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "12.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "16.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "9.",
                "correta": true,
                "glosa": "só OP e CF (2) + só OP e VV (3) + só VV e CF (4)."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede quem visitou {{negrito|duas, e apenas duas}} — preencha de dentro para fora. Tripla = 7; só CF = 7. Cabo Frio (20) = 7 (só CF) + só OP e CF + só VV e CF + 7 (tripla) → só OP e CF + só VV e CF = 6. Ouro Preto (13) = 1 (só OP) + só OP e CF + só OP e VV + 7 → só OP e CF + só OP e VV = 5. Vila Velha (18) = só VV + só OP e VV + só VV e CF + 7, com só VV = só VV e CF → só OP e VV + 2 × só VV e CF = 11. Resolvendo: só OP e CF = 2, só OP e VV = 3, só VV e CF = 4. Duas, e apenas duas: 2 + 3 + 4 = 9.",
            "porquePorAlternativa": {
              "a": "Errada — 10 seria se só VV e CF fosse 5 (é 4)",
              "b": "Errada — 15 seria somando a tripla duas vezes (9 + 6, contando a interseção de dois com a tripla dentro)",
              "c": "Errada — 12 seria se só OP e VV fosse 6 (é 3)",
              "d": "Errada — 16 seria somando só CF (7) junto com os pares (9 + 7);",
              "e": "Certa — 2 + 3 + 4 = 9."
            }
          },
          {
            "id": "Q29-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Uma enquete perguntou se as pessoas já haviam visitado Ouro Preto, Cabo Frio e Vila Velha:\n• 7 pessoas já haviam visitado as três cidades, mesmo número de pessoas que visitaram apenas Cabo Frio, cidade visitada por {{negrito|23}} dessas pessoas.\n• Das 13 pessoas que visitaram Ouro Preto, apenas uma delas havia visitado apenas Ouro Preto.\n• Dentre as 18 pessoas que já haviam visitado Vila Velha, o número daquelas que haviam visitado apenas Vila Velha e daquelas que haviam visitado apenas Vila Velha e Cabo Frio é exatamente igual.\nCom essas informações, é correto afirmar que o número de pessoas que visitaram duas, e apenas duas, dessas cidades é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "10.",
                "correta": true,
                "glosa": "só OP e CF (4) + só OP e VV (1) + só VV e CF (5)."
              },
              {
                "letra": "b",
                "texto": "15.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "12.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "16.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "9.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede quem visitou duas, e apenas duas — e nesta variante só o total de Cabo Frio mudou (20 → {{negrito|23}}). Tripla = 7; só CF = 7. Cabo Frio (23) = 7 + só OP e CF + só VV e CF + 7 → só OP e CF + só VV e CF = 9. Ouro Preto (13) = 1 + só OP e CF + só OP e VV + 7 → só OP e CF + só OP e VV = 5. Vila Velha (18) = só VV + só OP e VV + só VV e CF + 7, com só VV = só VV e CF → só OP e VV + 2 × só VV e CF = 11. Resolvendo: só OP e CF = 4, só OP e VV = 1, só VV e CF = 5. Duas, e apenas duas: 4 + 1 + 5 = 10.",
            "porquePorAlternativa": {
              "a": "Certa — 4 + 1 + 5 = 10;",
              "b": "Errada — 15 seria somando a tripla junto com os pares",
              "c": "Errada — 12 seria se só VV e CF fosse 7 (é 5)",
              "d": "Errada — 16 seria somando só CF (7) junto com os pares (10 + 7 = 17, nem 16 — é a soma errada)",
              "e": "Errada — 9 é a resposta da questão original, com Cabo Frio em 20 (aqui é 23)."
            }
          },
          {
            "id": "Q29-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Uma enquete perguntou se as pessoas já haviam visitado Ouro Preto, Cabo Frio e Vila Velha:\n• {{negrito|4}} pessoas já haviam visitado as três cidades, mesmo número de pessoas que visitaram apenas Cabo Frio, cidade visitada por {{negrito|16}} dessas pessoas.\n• Das 13 pessoas que visitaram Ouro Preto, apenas uma delas havia visitado apenas Ouro Preto.\n• Dentre as {{negrito|16}} pessoas que já haviam visitado Vila Velha, o número daquelas que haviam visitado apenas Vila Velha e daquelas que haviam visitado apenas Vila Velha e Cabo Frio é exatamente igual.\nCom essas informações, é correto afirmar que o número de pessoas que visitaram duas, e apenas duas, dessas cidades é",
            "alternativas": [
              {
                "letra": "a",
                "texto": "10.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "15.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "12.",
                "correta": true,
                "glosa": "só OP e CF (4) + só OP e VV (4) + só VV e CF (4)."
              },
              {
                "letra": "d",
                "texto": "16.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "9.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede quem visitou duas, e apenas duas — e nesta variante três números mudaram (tripla 7 → {{negrito|4}}, Cabo Frio 20 → {{negrito|16}}, Vila Velha 18 → {{negrito|16}}). Tripla = 4; só CF = 4. Cabo Frio (16) = 4 + só OP e CF + só VV e CF + 4 → só OP e CF + só VV e CF = 8. Ouro Preto (13) = 1 + só OP e CF + só OP e VV + 4 → só OP e CF + só OP e VV = 8. Vila Velha (16) = só VV + só OP e VV + só VV e CF + 4, com só VV = só VV e CF → só OP e VV + 2 × só VV e CF = 12. Resolvendo: só OP e CF = 4, só OP e VV = 4, só VV e CF = 4. Duas, e apenas duas: 4 + 4 + 4 = 12.",
            "porquePorAlternativa": {
              "a": "Errada — 10 seria se um dos pares fosse 2 (são todos 4)",
              "b": "Errada — 15 seria somando a tripla junto com os pares;",
              "c": "Certa — 4 + 4 + 4 = 12;",
              "d": "Errada — 16 é o total de visitantes de Vila Velha (e de Cabo Frio), não o número de quem visitou duas cidades",
              "e": "Errada — 9 é a resposta da questão original, com tripla 7 (aqui é 4)."
            }
          }
        ]
      },
      {
        "id": "Q30",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Q99 — Qconcursos Q3252567; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q30",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Uma enquete realizada com 39 pessoas, todas leitoras dos blogs A ou B ou C, mostrou os seguintes dados:\n• Há 4 pessoas que leem os blogs A e B e C.\n• São 15 as pessoas que leem apenas o blog A.\n• Leem apenas dois desses blogs: 8 os blogs A e B e 7 os blogs B e C.\n• Não há outros leitores do blog A.\nA partir dessas informações, é logicamente verdadeiro que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "são 24 os leitores do blog B e são 12 os leitores do blog C.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o número de leitores do blog A supera o número de leitores dos blogs B e C em 4 unidades.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "se os leitores do blog C são 17, então os leitores do blog B são 25.",
                "correta": true,
                "glosa": "antecedente impossível."
              },
              {
                "letra": "d",
                "texto": "os leitores do blog A são 28 e os leitores do blog B são 19.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ou os leitores do blog C são 13 ou os leitores do blog B são 22.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o que é {{negrito|logicamente verdadeiro}} — primeiro ache os totais. \"Não há outros leitores do blog A\": só A e C = 0. A tem 15 (só A) + 8 (só A e B) + 0 (só A e C) + 4 (tripla) = {{negrito|27}}. O resto: 39 − (15 + 8 + 7 + 0 + 4) = 5 pessoas entre só B e só C. B tem (só B) + 8 + 7 + 4 = (só B) + 19; C tem (só C) + 7 + 0 + 4 = (só C) + 11; só B + só C = 5.",
            "porquePorAlternativa": {
              "a": "Errada — B = 24 exigiria só B = 5 (e só C = 0), e então C seria 11, não 12",
              "b": "Errada — A tem 27 e B + C tem 35 (19 + 11 + 5): A {{negrito|não}} supera B e C — fica 8 abaixo, não 4 acima;",
              "c": "Certa — \"se C são 17, então B são 25\": C = 17 exigiria só C = 6, e então só B = −1 — impossível: o antecedente é falso, e a condicional com antecedente falso é sempre verdadeira;",
              "d": "Errada — A tem {{negrito|27}}, não 28 (15 + 8 + 0 + 4)",
              "e": "Errada — o \"ou... ou...\" é {{negrito|exclusivo}} e os dois lados valem juntos: C = 13 equivale a só C = 2, que equivale a só B = 3, que equivale a B = 22 — os dois lados são verdadeiros ao mesmo tempo, e o exclusivo é falso."
            }
          },
          {
            "id": "Q30-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Uma enquete realizada com {{negrito|41}} pessoas, todas leitoras dos blogs A ou B ou C, mostrou os seguintes dados:\n• Há 4 pessoas que leem os blogs A e B e C.\n• São {{negrito|16}} as pessoas que leem apenas o blog A.\n• Leem apenas dois desses blogs: 8 os blogs A e B e 7 os blogs B e C.\n• Não há outros leitores do blog A, {{negrito|e não há leitores que leiam apenas o blog B}}.\nA partir dessas informações, é logicamente verdadeiro que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "são 24 os leitores do blog B e são 12 os leitores do blog C.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o número de leitores do blog A supera o número de leitores dos blogs B e C em 4 unidades.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "se os leitores do blog C são 17, então os leitores do blog B são 25.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "os leitores do blog A são 28 e os leitores do blog B são 19.",
                "correta": true,
                "glosa": "A = 28, B = 19."
              },
              {
                "letra": "e",
                "texto": "ou os leitores do blog C são 13 ou os leitores do blog B são 22.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o que é logicamente verdadeiro — e nesta variante três dados mudaram (total 39 → {{negrito|41}}, só A 15 → {{negrito|16}}, e o último item passou a zerar também só B). A tem 16 + 8 + 0 + 4 = {{negrito|28}}. Só B = 0 (dado novo). O resto: 41 − (16 + 0 + 8 + 7 + 0 + 4) = 6 pessoas que leem só C. B tem 0 + 8 + 7 + 4 = {{negrito|19}}; C tem 6 + 7 + 0 + 4 = {{negrito|17}}.",
            "porquePorAlternativa": {
              "a": "Errada — B é 19, não 24, e C é 17, não 12",
              "b": "Errada — A tem 28 e B + C tem 36: A não supera B e C",
              "c": "Errada — \"se C são 17, então B são 25\": o antecedente é {{negrito|verdadeiro}} (C = 17) e o consequente é {{negrito|falso}} (B = 19, não 25) — condicional com antecedente verdadeiro e consequente falso é falsa;",
              "d": "Certa — A tem 28 e B tem 19;",
              "e": "Errada — C é 17 (não 13) e B é 19 (não 22): os dois lados são falsos, e o \"ou... ou...\" é falso."
            }
          },
          {
            "id": "Q30-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Uma enquete realizada com {{negrito|63}} pessoas, todas leitoras dos blogs A ou B ou C, mostrou os seguintes dados:\n• Há 4 pessoas que leem os blogs A e B e C.\n• São {{negrito|33}} as pessoas que leem apenas o blog A.\n• Leem apenas dois desses blogs: 8 os blogs A e B e 7 os blogs B e C.\n• Não há outros leitores do blog A.\nA partir dessas informações, é logicamente verdadeiro que",
            "alternativas": [
              {
                "letra": "a",
                "texto": "são 24 os leitores do blog B e são 12 os leitores do blog C.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "o número de leitores do blog A supera o número de leitores dos blogs B e C em 4 unidades.",
                "correta": true,
                "glosa": "A = 45, B + C = 41."
              },
              {
                "letra": "c",
                "texto": "se os leitores do blog C são 17, então os leitores do blog B são 25.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "os leitores do blog A são 28 e os leitores do blog B são 19.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "ou os leitores do blog C são 13 ou os leitores do blog B são 22.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o que é logicamente verdadeiro — e nesta variante dois números mudaram (total 39 → {{negrito|63}}, só A 15 → {{negrito|33}}). A tem 33 + 8 + 0 + 4 = {{negrito|45}}. O resto: 63 − (33 + 8 + 7 + 0 + 4) = 11 pessoas entre só B e só C. B tem (só B) + 19; C tem (só C) + 11; B + C = 11 + 30 = {{negrito|41}}, qualquer que seja a divisão entre só B e só C.",
            "porquePorAlternativa": {
              "a": "Errada — B = 24 exigiria só B = 5 e C = 12 exigiria só C = 1, mas só B + só C = 11: os dois não podem valer juntos (5 + 1 ≠ 11);",
              "b": "Certa — A tem 45 e B + C tem 41: 45 supera 41 em 4 unidades;",
              "c": "Errada — \"se C são 17, então B são 25\": C = 17 exige só C = 6 (e só B = 5, B = 24): o antecedente pode ser verdadeiro, mas então o consequente é falso (B = 24, não 25) — e como a divisão não é fixada, a condicional não é logicamente verdadeira em todos os casos; na divisão que torna C = 17, ela é falsa",
              "d": "Errada — A tem {{negrito|45}}, não 28",
              "e": "Errada — C = 13 exigiria só C = 2 e B = 22 exigiria só B = 3: cada lado vale numa divisão diferente (só C = 2 dá C = 13 e B = 28; só B = 3 dá B = 22 e C = 19), e na maioria das divisões os dois lados são falsos — a alternativa não é logicamente verdadeira, porque não vale em todos os casos."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "titulo": "Diagramas de Venn — inclusão-exclusão e razões",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Inclusão-exclusão: some os três, desconte os pares, some a tripla",
        "texto": "Para três conjuntos, o total é: {{negrito|total = (soma dos três) − (soma das interseções dois a dois) + (tripla)}}. Se o total e os outros números são dados, a fórmula {{negrito|acha a tripla}}. Depois, \"quem tem {{negrito|pelo menos dois}} problemas\" é: {{negrito|(soma das interseções dois a dois) − 2 × tripla}} — porque cada interseção de dois inclui a tripla, e quem tem os três problemas conta uma só vez no \"pelo menos dois\"."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "os impostos com problemas",
        "texto": "Lote de 40: valores incorretos 28, rendimentos omitidos 17, informações cadastrais ausentes 13; valores e rendimentos 6, rendimentos e cadastrais 7, valores e cadastrais 10. Total = 28 + 17 + 13 − (6 + 7 + 10) + tripla → 40 = 58 − 23 + tripla → {{negrito|tripla = 5}}. Pelo menos dois: (6 − 5) + (7 − 5) + (10 − 5) + 5 = 1 + 2 + 5 + 5 = {{negrito|13}}."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "os internautas e as redes",
        "texto": "Grupo de 990; tripla (P, Q e R) = 150; somente duas: P e Q = 200, P e R = 270, Q e R = 250. Chame de x quem usou {{negrito|somente P}}: somente Q = x − 20 (P excede Q em 20) e somente R = x − 40 (R é 40 a menos que P). Total: 150 + 200 + 270 + 250 + x + (x − 20) + (x − 40) = 990 → 870 + 3x − 60 = 990 → 3x = 180 → {{negrito|x = 60}}. Somente P = 60, somente Q = 40, somente R = 20. Razões: P é o {{negrito|triplo}} de R (60 = 3 × 20).",
        "chaves": "some as interseções duas a duas {{negrito|sem}} descontar a tripla e você conta a tripla {{negrito|três}} vezes; \"pelo menos dois\" soma quem tem exatamente dois {{negrito|mais}} quem tem os três; \"somente P\" é diferente de \"P\" (o total de P inclui os pares e a tripla); quando o enunciado dá diferenças (\"excede em 20\", \"menor em 40\"), chame de x o maior e escreva os outros em função de x; monte a equação do {{negrito|total}} antes de testar as razões."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Some os três, desconte os pares, some a tripla, pelo menos dois é exatamente dois mais os três e com diferenças chame de x e monte a equação do total."
      }
    ],
    "insight": "Se cobrou \"pelo menos dois\" ou razões entre os \"somente\" → ache a TRIPLA primeiro (inclusão-exclusão) ou o x (equação do total). Como descobrir: leia o comando, sublinhe os três totais e as três interseções; se o total fecha sem a tripla, a tripla sai pela fórmula; se o enunciado dá diferenças, chame de x e monte a equação. {{negrito|A pegadinha da Q31:}} a (D) \"23\" é a soma das interseções duas a duas (6 + 7 + 10) — sem descontar a tripla duas vezes. {{negrito|A pegadinha da Q32:}} a (A) \"P corresponde ao dobro de Q\" troca a razão: P (60) é o dobro de 30, não de Q (40) — a razão certa é com R (20), o triplo.",
    "questoes": [
      {
        "id": "Q31",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Contador Judiciário, Q15 — Qconcursos Q3777332; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q31",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Um setor de finanças tem um lote com 40 impostos de renda com problemas que são do tipo: valores incorretos, rendimentos omitidos ou informações cadastrais ausentes. Nesse lote de impostos de renda, 28 têm valores incorretos, 17 têm rendimentos omitidos, 13 têm informações cadastrais ausentes, 6 têm valores incorretos e rendimentos omitidos, 7 têm rendimentos omitidos e informações cadastrais ausentes, e 10 têm valores incorretos e informações cadastrais ausentes.\nO número de impostos de renda, desse lote, com pelo menos dois tipos de problemas é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13.",
                "correta": true,
                "glosa": "(6 − 5) + (7 − 5) + (10 − 5) + 5."
              },
              {
                "letra": "b",
                "texto": "18.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "14.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "23.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "10.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede quem tem {{negrito|pelo menos dois}} tipos de problemas — primeiro ache a tripla por inclusão-exclusão. Total = 28 + 17 + 13 − (6 + 7 + 10) + tripla → 40 = 35 + tripla → {{negrito|tripla = 5}}. Pelo menos dois = (6 − 5) + (7 − 5) + (10 − 5) + 5 = 1 + 2 + 5 + 5 = 13.",
            "porquePorAlternativa": {
              "a": "Certa — 13 impostos têm pelo menos dois problemas;",
              "b": "Errada — 18 seria somando as interseções duas a duas sem descontar nada duas vezes (6 + 7 + 10 = 23, menos 5 = 18 — descontou a tripla só uma vez)",
              "c": "Errada — 14 seria se a tripla fosse 4 (é 5)",
              "d": "Errada — 23 é a {{negrito|soma}} das interseções duas a duas (6 + 7 + 10), sem descontar a tripla — é a troca do comando (\"pelo menos dois\" por \"soma das interseções\")",
              "e": "Errada — 10 é só a maior interseção de dois (valores e cadastrais), sem os outros pares nem a tripla."
            }
          },
          {
            "id": "Q31-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Um setor de finanças tem um lote com 40 impostos de renda com problemas: valores incorretos, rendimentos omitidos ou informações cadastrais ausentes. Nesse lote, 28 têm valores incorretos, 17 têm rendimentos omitidos, 13 têm informações cadastrais ausentes, {{negrito|5}} têm valores incorretos e rendimentos omitidos, 7 têm rendimentos omitidos e informações cadastrais ausentes, e 10 têm valores incorretos e informações cadastrais ausentes.\nO número de impostos de renda, desse lote, com pelo menos dois tipos de problemas é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "18.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "14.",
                "correta": true,
                "glosa": "(5 − 4) + (7 − 4) + (10 − 4) + 4."
              },
              {
                "letra": "d",
                "texto": "23.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "10.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede quem tem pelo menos dois tipos de problemas — e nesta variante só uma interseção mudou (valores e rendimentos 6 → {{negrito|5}}). Total = 28 + 17 + 13 − (5 + 7 + 10) + tripla → 40 = 36 + tripla → {{negrito|tripla = 4}}. Pelo menos dois = (5 − 4) + (7 − 4) + (10 − 4) + 4 = 1 + 3 + 6 + 4 = 14.",
            "porquePorAlternativa": {
              "a": "Errada — 13 é a resposta da questão original, com a interseção em 6 (aqui é 5)",
              "b": "Errada — 18 seria descontando a tripla só uma vez (22 − 4);",
              "c": "Certa — 14 impostos têm pelo menos dois problemas;",
              "d": "Errada — 23 seria a soma das interseções com a tripla errada (5 + 7 + 10 = 22, não 23)",
              "e": "Errada — 10 é só a maior interseção de dois."
            }
          },
          {
            "id": "Q31-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um setor de finanças tem um lote com 40 impostos de renda com problemas: valores incorretos, rendimentos omitidos ou informações cadastrais ausentes. Nesse lote, 28 têm valores incorretos, 17 têm rendimentos omitidos, 13 têm informações cadastrais ausentes, 6 têm valores incorretos e rendimentos omitidos, {{negrito|6}} têm rendimentos omitidos e informações cadastrais ausentes, e {{negrito|6}} têm valores incorretos e informações cadastrais ausentes.\nO número de impostos de renda, desse lote, com pelo menos dois tipos de problemas é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "18.",
                "correta": true,
                "glosa": "6 + 6 + 6 (tripla zero)."
              },
              {
                "letra": "c",
                "texto": "14.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "23.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "10.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede quem tem pelo menos dois tipos de problemas — e nesta variante duas interseções mudaram (7 → {{negrito|6}} e 10 → {{negrito|6}}). Total = 28 + 17 + 13 − (6 + 6 + 6) + tripla → 40 = 40 + tripla → {{negrito|tripla = 0}}. Pelo menos dois = (6 − 0) + (6 − 0) + (6 − 0) + 0 = 18.",
            "porquePorAlternativa": {
              "a": "Errada — 13 é a resposta da questão original, com tripla 5 (aqui é 0);",
              "b": "Certa — 18 impostos têm pelo menos dois problemas (6 em cada par, nenhum nos três);",
              "c": "Errada — 14 seria se a tripla fosse 4 (é 0)",
              "d": "Errada — 23 é a soma das interseções da questão original (6 + 7 + 10), não desta (6 + 6 + 6 = 18)",
              "e": "Errada — 10 é a maior interseção da questão original, não desta."
            }
          }
        ]
      },
      {
        "id": "Q32",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Analista de Sistemas Judiciário, Q64 — Qconcursos Q3350290; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q32",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Em um grupo de 990 internautas, sabe-se que 150 já utilizaram três redes sociais, P, Q e R. Sobre os que já utilizaram somente duas dessas redes sociais, sabe-se que 200 utilizaram as redes P e Q, 270, as redes P e R, e 250 utilizaram as redes sociais Q e R. Sabe-se, também, sobre esse grupo, que o número de internautas que já utilizaram somente a rede social P excede em 20 o número de internautas que já utilizaram somente a rede Q, e que o número de internautas que já utilizaram somente a rede R é menor em 40 do que o número de internautas que já utilizaram somente a rede social P.\nSe nesse grupo de internautas não há rede social já utilizada, além das três citadas, e que cada um deles já utilizou, pelo menos, uma das redes citadas, então é verdade que o número de internautas que já utilizaram somente a rede social",
            "alternativas": [
              {
                "letra": "a",
                "texto": "P corresponde ao dobro do número de internautas que já utilizaram somente a rede social Q.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "P corresponde ao triplo do número de internautas que já utilizaram somente a rede social R.",
                "correta": true,
                "glosa": "somente P = 60, somente R = 20."
              },
              {
                "letra": "c",
                "texto": "Q corresponde à quinta parte do número de internautas que já utilizaram somente a rede social P.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "R corresponde à terça parte do número de internautas que já utilizaram somente a rede social Q.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "R corresponde à metade do número de internautas que já utilizaram somente a rede social P.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a razão verdadeira entre os \"somente\" — primeiro ache os três valores pela equação do total. Chame de x somente P: somente Q = x − 20, somente R = x − 40. Total: 150 + 200 + 270 + 250 + x + (x − 20) + (x − 40) = 990 → 870 + 3x − 60 = 990 → 3x = 180 → {{negrito|x = 60}}. Somente P = 60, somente Q = 40, somente R = 20.",
            "porquePorAlternativa": {
              "a": "Errada — P (60) é o dobro de 30, não de Q (40): o dobro de Q seria 80;",
              "b": "Certa — P (60) é o triplo de R (20): 3 × 20 = 60;",
              "c": "Errada — Q (40) não é a quinta parte de P (60): a quinta parte de 60 é 12",
              "d": "Errada — R (20) não é a terça parte de Q (40): a terça parte de 40 é cerca de 13,3",
              "e": "Errada — R (20) não é a metade de P (60): a metade de 60 é 30."
            }
          },
          {
            "id": "Q32-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Em um grupo de {{negrito|930}} internautas, sabe-se que 150 já utilizaram três redes sociais, P, Q e R. Sobre os que já utilizaram somente duas dessas redes sociais, sabe-se que 200 utilizaram as redes P e Q, 270, as redes P e R, e 250 utilizaram as redes sociais Q e R. Sabe-se, também, sobre esse grupo, que o número de internautas que já utilizaram somente a rede social P excede em 20 o número de internautas que já utilizaram somente a rede Q, e que o número de internautas que já utilizaram somente a rede R é menor em 40 do que o número de internautas que já utilizaram somente a rede social P.\nSe nesse grupo de internautas não há rede social já utilizada, além das três citadas, e que cada um deles já utilizou, pelo menos, uma das redes citadas, então é verdade que o número de internautas que já utilizaram somente a rede social",
            "alternativas": [
              {
                "letra": "a",
                "texto": "P corresponde ao dobro do número de internautas que já utilizaram somente a rede social Q.",
                "correta": true,
                "glosa": "somente P = 40, somente Q = 20."
              },
              {
                "letra": "b",
                "texto": "P corresponde ao triplo do número de internautas que já utilizaram somente a rede social R.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Q corresponde à quinta parte do número de internautas que já utilizaram somente a rede social P.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "R corresponde à terça parte do número de internautas que já utilizaram somente a rede social Q.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "R corresponde à metade do número de internautas que já utilizaram somente a rede social P.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a razão verdadeira — e nesta variante só o total mudou (990 → {{negrito|930}}). Chame de x somente P: somente Q = x − 20, somente R = x − 40. Total: 150 + 200 + 270 + 250 + x + (x − 20) + (x − 40) = 930 → 870 + 3x − 60 = 930 → 3x = 120 → {{negrito|x = 40}}. Somente P = 40, somente Q = 20, somente R = 0.",
            "porquePorAlternativa": {
              "a": "Certa — P (40) é o dobro de Q (20): 2 × 20 = 40;",
              "b": "Errada — P (40) não é o triplo de R (0): o triplo de 0 é 0",
              "c": "Errada — Q (20) não é a quinta parte de P (40): a quinta parte de 40 é 8",
              "d": "Errada — R (0) não é a terça parte de Q (20)",
              "e": "Errada — R (0) não é a metade de P (40): a metade de 40 é 20."
            }
          },
          {
            "id": "Q32-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Em um grupo de {{negrito|1.050}} internautas, sabe-se que 150 já utilizaram três redes sociais, P, Q e R. Sobre os que já utilizaram somente duas dessas redes sociais, sabe-se que 200 utilizaram as redes P e Q, 270, as redes P e R, e 250 utilizaram as redes sociais Q e R. Sabe-se, também, sobre esse grupo, que o número de internautas que já utilizaram somente a rede social P excede em 20 o número de internautas que já utilizaram somente a rede Q, e que o número de internautas que já utilizaram somente a rede R é menor em 40 do que o número de internautas que já utilizaram somente a rede social P.\nSe nesse grupo de internautas não há rede social já utilizada, além das três citadas, e que cada um deles já utilizou, pelo menos, uma das redes citadas, então é verdade que o número de internautas que já utilizaram somente a rede social",
            "alternativas": [
              {
                "letra": "a",
                "texto": "P corresponde ao dobro do número de internautas que já utilizaram somente a rede social Q.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "P corresponde ao triplo do número de internautas que já utilizaram somente a rede social R.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "Q corresponde à quinta parte do número de internautas que já utilizaram somente a rede social P.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "R corresponde à terça parte do número de internautas que já utilizaram somente a rede social Q.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "R corresponde à metade do número de internautas que já utilizaram somente a rede social P.",
                "correta": true,
                "glosa": "somente R = 40, somente P = 80."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a razão verdadeira — e nesta variante só o total mudou (990 → {{negrito|1.050}}). Chame de x somente P: somente Q = x − 20, somente R = x − 40. Total: 150 + 200 + 270 + 250 + x + (x − 20) + (x − 40) = 1.050 → 870 + 3x − 60 = 1.050 → 3x = 240 → {{negrito|x = 80}}. Somente P = 80, somente Q = 60, somente R = 40.",
            "porquePorAlternativa": {
              "a": "Errada — P (80) não é o dobro de Q (60): o dobro de 60 é 120",
              "b": "Errada — P (80) não é o triplo de R (40): o triplo de 40 é 120",
              "c": "Errada — Q (60) não é a quinta parte de P (80): a quinta parte de 80 é 16",
              "d": "Errada — R (40) não é a terça parte de Q (60): a terça parte de 60 é 20;",
              "e": "Certa — R (40) é a metade de P (80): 80 ÷ 2 = 40."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "titulo": "Sequências numéricas — lei de formação",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Descubra a lei, depois calcule o termo pedido",
        "texto": "Toda sequência tem uma lei de formação — uma regra que gera cada termo a partir do anterior (ou da posição). Para descobri-la: calcule as {{negrito|diferenças}} entre termos vizinhos; se os termos pares e ímpares seguem leis diferentes, {{negrito|separe as duas subsequências}}; se a regra depende do próprio termo (\"se é divisível por 6, divide; senão, subtrai 1\"), teste-a nos primeiros termos. Só depois de confirmar a lei nos termos dados, calcule o termo pedido — e confira a {{negrito|posição}} (o 19º termo não é o 19 da lista que você vê: conte a partir do 1º)."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "os quadrados",
        "texto": "400, 420, 361, 380, 324, 342, 289, …, 9, 12, 4, 6, 1, 2, 0, 0. Separe pares e ímpares: nas posições ímpares, 400, 361, 324, 289, … = {{negrito|20², 19², 18², 17²}}, …; nas posições pares, 420, 380, 342, … = {{negrito|20 × 21, 19 × 20, 18 × 19}}, …. A posição ímpar 2k − 1 é (21 − k)²; a posição par 2k é (21 − k) × (22 − k). O 19º termo: 2k − 1 = 19 → k = 10 → 11² = {{negrito|121}}. O 24º termo: 2k = 24 → k = 12 → 9 × 10 = {{negrito|90}}. Diferença: 121 − 90 = {{negrito|31}}."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "divisível por 6, divide; senão, subtrai 1",
        "texto": "400002, 66667, 66666, 11111, 11110, 11109, 11108, 11107, 11106, 1851, 1850, … A regra: se o termo é divisível por 6, divida por 6; senão, subtraia 1. Confira: 400002 ÷ 6 = 66667; 66667 não é divisível por 6 → 66666; 66666 ÷ 6 = 11111; 11111 → 11110 → 11109 → 11108 → 11107 → 11106 (subtraindo 1); 11106 ÷ 6 = 1851; 1851 → 1850. Continuando: 1850 → 1849 → 1848 → 308 (1848 ÷ 6) → 307 → 306 → 51 (306 ÷ 6) → 50 → 49 → 48 → 8 (48 ÷ 6). A sequência tem 21 termos: o antepenúltimo é o 19º ({{negrito|49}}) e o último é o 21º ({{negrito|8}}). Diferença: 49 − 8 = {{negrito|41}}.",
        "chaves": "separe pares e ímpares quando as diferenças alternarem; o termo da posição ímpar 2k − 1 usa o k da {{negrito|metade}} (19º → k = 10, não 19); \"antepenúltimo\" de 21 termos é o {{negrito|19º}}; divisível por 6 = par {{negrito|e}} soma dos algarismos divisível por 3 (66667 é ímpar — não divide; 11106 é par e 1 + 1 + 1 + 0 + 6 = 9 — divide); confirme a lei em {{negrito|três}} termos seguidos antes de calcular o pedido; a cauda da sequência (9, 12, 4, 6, 1, 2, 0, 0) confirma a lei dos quadrados: 3² = 9, 3 × 4 = 12, 2² = 4, 2 × 3 = 6, 1² = 1, 1 × 2 = 2, 0² = 0, 0 × 1 = 0."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Descubra a lei primeiro, separe pares e ímpares, confirme a lei em três termos seguidos e antepenúltimo de vinte e um é o décimo nono."
      }
    ],
    "insight": "Se cobrou o termo de uma posição distante → descubra a LEI primeiro (diferenças, pares/ímpares, regra do termo) e só então calcule. Como descobrir: escreva os primeiros termos numerados (1º, 2º, 3º...), calcule as diferenças, e teste a lei que você achou nos termos seguintes — se ela gerar os termos dados, é a lei. {{negrito|A pegadinha da Q33:}} a (D) \"37\" é a diferença 169 − 132 (15º menos 20º) — os termos errados: o comando pede o {{negrito|19º}} menos o {{negrito|24º}}. {{negrito|A pegadinha da Q34:}} a (E) \"40\" é a diferença 48 − 8 (20º menos 21º) — o comando pede o {{negrito|antepenúltimo}} (19º), não o penúltimo (20º).",
    "questoes": [
      {
        "id": "Q33",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q99 — Qconcursos Q3174111; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q33",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Considere a sequência de números a seguir:\n400, 420, 361, 380, 324, 342, 289, …, 9, 12, 4, 6, 1, 2, 0, 0.\nSeguindo o mesmo padrão lógico de formação, o décimo nono termo menos o vigésimo quarto termo é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "34.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "31.",
                "correta": true,
                "glosa": "121 − 90."
              },
              {
                "letra": "c",
                "texto": "25.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "37.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "28.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o {{negrito|19º termo menos o 24º}} — primeiro ache a lei, separando pares e ímpares. Posições ímpares: 400, 361, 324, 289, … = 20², 19², 18², 17², … (a posição 2k − 1 é (21 − k)²). Posições pares: 420, 380, 342, … = 20 × 21, 19 × 20, 18 × 19, … (a posição 2k é (21 − k) × (22 − k)). 19º termo: 2k − 1 = 19 → k = 10 → 11² = {{negrito|121}}. 24º termo: 2k = 24 → k = 12 → 9 × 10 = {{negrito|90}}. Diferença: 121 − 90 = 31.",
            "porquePorAlternativa": {
              "a": "Errada — 34 é a diferença 144 − 110 (17º menos 22º): os termos errados;",
              "b": "Certa — 121 − 90 = 31;",
              "c": "Errada — 25 é a diferença 81 − 56 (23º menos 28º)",
              "d": "Errada — 37 é a diferença 169 − 132 (15º menos 20º)",
              "e": "Errada — 28 é a diferença 100 − 72 (21º menos 26º)."
            }
          },
          {
            "id": "Q33-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Considere a sequência de números a seguir:\n400, 420, 361, 380, 324, 342, 289, …, 9, 12, 4, 6, 1, 2, 0, 0.\nSeguindo o mesmo padrão lógico de formação, o {{negrito|décimo sétimo}} termo menos o {{negrito|vigésimo segundo}} termo é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "34.",
                "correta": true,
                "glosa": "144 − 110."
              },
              {
                "letra": "b",
                "texto": "31.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "25.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "37.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "28.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o 17º menos o 22º — e nesta variante só as posições pedidas mudaram. A lei é a mesma: posição ímpar 2k − 1 = (21 − k)²; posição par 2k = (21 − k) × (22 − k). 17º termo: 2k − 1 = 17 → k = 9 → 12² = {{negrito|144}}. 22º termo: 2k = 22 → k = 11 → 10 × 11 = {{negrito|110}}. Diferença: 144 − 110 = 34.",
            "porquePorAlternativa": {
              "a": "Certa — 144 − 110 = 34;",
              "b": "Errada — 31 é a diferença 121 − 90 (19º menos 24º), da questão original",
              "c": "Errada — 25 é a diferença 81 − 56 (23º menos 28º)",
              "d": "Errada — 37 é a diferença 169 − 132 (15º menos 20º)",
              "e": "Errada — 28 é a diferença 100 − 72 (21º menos 26º)."
            }
          },
          {
            "id": "Q33-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Considere a sequência de números a seguir:\n400, 420, 361, 380, 324, 342, 289, …, 9, 12, 4, 6, 1, 2, 0, 0.\nSeguindo o mesmo padrão lógico de formação, o {{negrito|vigésimo primeiro}} termo menos o {{negrito|vigésimo sexto}} termo é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "34.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "31.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "25.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "37.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "28.",
                "correta": true,
                "glosa": "100 − 72."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o 21º menos o 26º — e nesta variante só as posições pedidas mudaram. A lei é a mesma: posição ímpar 2k − 1 = (21 − k)²; posição par 2k = (21 − k) × (22 − k). 21º termo: 2k − 1 = 21 → k = 11 → 10² = {{negrito|100}}. 26º termo: 2k = 26 → k = 13 → 8 × 9 = {{negrito|72}}. Diferença: 100 − 72 = 28.",
            "porquePorAlternativa": {
              "a": "Errada — 34 é a diferença 144 − 110 (17º menos 22º)",
              "b": "Errada — 31 é a diferença 121 − 90 (19º menos 24º), da questão original",
              "c": "Errada — 25 é a diferença 81 − 56 (23º menos 28º)",
              "d": "Errada — 37 é a diferença 169 − 132 (15º menos 20º);",
              "e": "Certa — 100 − 72 = 28."
            }
          }
        ]
      },
      {
        "id": "Q34",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Q92 — Qconcursos Q3252560; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q34",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "O padrão lógico de formação de uma sequência de números inteiros, cujo primeiro elemento é um inteiro aleatório, é definido por uma regra específica, aplicada a todos os seus termos, para a determinação do termo seguinte. Essa regra estabelece, conforme sua satisfação ou violação, qual operação deve ser realizada no termo atual para determinar o termo seguinte.\nOs primeiros 11 termos de uma sequência, que possui 21 termos e que segue esse padrão, são:\n400002, 66667, 66666, 11111, 11110, 11109, 11108, 11107, 11106, 1851, 1850, …\nNessa sequência, a diferença entre o antepenúltimo e o último termos é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "39.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "42.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "38.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "41.",
                "correta": true,
                "glosa": "49 − 8."
              },
              {
                "letra": "e",
                "texto": "40.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a diferença entre o {{negrito|antepenúltimo}} (19º) e o {{negrito|último}} (21º) — primeiro descubra a regra testando os termos dados. 400002 ÷ 6 = 66667; 66667 não é divisível por 6 → 66666; 66666 ÷ 6 = 11111; 11111 → 11110 → 11109 → 11108 → 11107 → 11106 (subtraindo 1); 11106 ÷ 6 = 1851; 1851 → 1850. A regra é: {{negrito|se o termo é divisível por 6, divida por 6; senão, subtraia 1}}. Continuando: 1850 → 1849 → 1848 → 308 → 307 → 306 → 51 → 50 → 49 → 48 → 8. Confira a contagem: 1º 400002, 2º 66667, 3º 66666, 4º 11111, 5º 11110, 6º 11109, 7º 11108, 8º 11107, 9º 11106, 10º 1851, 11º 1850, 12º 1849, 13º 1848, 14º 308, 15º 307, 16º 306, 17º 51, 18º 50, 19º 49, 20º 48, 21º 8. Antepenúltimo (19º) = {{negrito|49}}; último (21º) = {{negrito|8}}. Diferença: 49 − 8 = 41.",
            "porquePorAlternativa": {
              "a": "Errada — 39 seria se o último termo fosse 10 (é 8)",
              "b": "Errada — 42 seria se o antepenúltimo fosse 50 (é 49: o 50 é o {{negrito|18º}}, não o 19º)",
              "c": "Errada — 38 seria se o último termo fosse 11 (é 8);",
              "d": "Certa — 49 − 8 = 41;",
              "e": "Errada — 40 é a diferença 48 − 8 (20º menos 21º): o penúltimo, não o antepenúltimo."
            }
          },
          {
            "id": "Q34-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "O padrão lógico de formação de uma sequência de números inteiros é definido por uma regra específica, aplicada a todos os seus termos, para a determinação do termo seguinte. Os primeiros 11 termos de uma sequência, que possui 21 termos e que segue esse padrão, são:\n400002, 66667, 66666, 11111, 11110, 11109, 11108, 11107, 11106, 1851, 1850, …\nNessa sequência, a diferença entre o {{negrito|vigésimo}} e o último termos é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "39.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "42.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "38.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "41.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "40.",
                "correta": true,
                "glosa": "48 − 8."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a diferença entre o 20º e o último (21º) — e nesta variante só a posição pedida mudou. A regra é a mesma: se divisível por 6, divida por 6; senão, subtraia 1. Os termos: 17º 51, 18º 50, 19º 49, 20º {{negrito|48}}, 21º {{negrito|8}} (48 ÷ 6). Diferença: 48 − 8 = 40.",
            "porquePorAlternativa": {
              "a": "Errada — 39 seria se o último termo fosse 9 (é 8)",
              "b": "Errada — 42 seria se o 20º termo fosse 50 (é 48: o 50 é o {{negrito|18º}})",
              "c": "Errada — 38 seria se o último termo fosse 10 (é 8)",
              "d": "Errada — 41 é a diferença 49 − 8 (19º menos 21º), da questão original;",
              "e": "Certa — 48 − 8 = 40."
            }
          },
          {
            "id": "Q34-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O padrão lógico de formação de uma sequência de números inteiros é definido por uma regra específica, aplicada a todos os seus termos, para a determinação do termo seguinte. Os primeiros 11 termos de uma sequência, que possui {{negrito|22}} termos e que segue esse padrão, são:\n400002, 66667, 66666, 11111, 11110, 11109, 11108, 11107, 11106, 1851, 1850, …\nNessa sequência, a diferença entre o {{negrito|décimo nono}} e o último termos é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "39.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "42.",
                "correta": true,
                "glosa": "49 − 7."
              },
              {
                "letra": "c",
                "texto": "38.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "41.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "40.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a diferença entre o 19º e o último — e nesta variante a sequência passou a ter {{negrito|22}} termos (o último mudou). A regra é a mesma: se divisível por 6, divida por 6; senão, subtraia 1. Os termos: 19º {{negrito|49}}, 20º 48, 21º 8 (48 ÷ 6), 22º {{negrito|7}} (8 não é divisível por 6 → 8 − 1). Diferença: 49 − 7 = 42.",
            "porquePorAlternativa": {
              "a": "Errada — 39 seria se o último termo fosse 10 (é 7);",
              "b": "Certa — 49 − 7 = 42;",
              "c": "Errada — 38 seria se o último termo fosse 11 (é 7)",
              "d": "Errada — 41 é a diferença 49 − 8 (19º menos 21º), da questão original com 21 termos",
              "e": "Errada — 40 é a diferença 48 − 8 (20º menos 21º)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "titulo": "Sequências — letras e blocos",
    "marca": "AMBOS",
    "bloco": "Bloco 2",
    "materia": "Raciocínio Lógico",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Ache o bloco (ou o período) e localize a posição dentro dele",
        "texto": "Quando a sequência se repete em blocos, descubra primeiro o {{negrito|tamanho do bloco}} (ou do período): escreva os primeiros termos numerados e procure onde o padrão recomeça. Depois localize a posição pedida {{negrito|dentro}} do bloco: divida a posição pelo tamanho do bloco — o resto diz em que lugar do bloco ela cai (resto 0 = último lugar do bloco). O termo é, então, o valor daquele lugar do bloco."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "as letras com período 15",
        "texto": "JKLNJKMNJLMNKLMJKLNJKMNJLMNKLMJKLN... Escreva numerado: 1 J, 2 K, 3 L, 4 N, 5 J, 6 K, 7 M, 8 N, 9 J, 10 L, 11 M, 12 N, 13 K, 14 L, 15 M — e a partir da 16ª a sequência recomeça igual (16 J, 17 K, 18 L, 19 N, ...). O {{negrito|período é 15}} letras: {{negrito|JKLNJKMNJLMNKLM}}, com {{negrito|3 letras M}} por período (posições 7, 11 e 15). Da 99ª até a 158ª são 158 − 99 + 1 = {{negrito|60}} letras — exatamente 4 períodos (4 × 15) — logo, 4 × 3 = {{negrito|12}} letras M."
      },
      {
        "lei": "Exemplo trabalhado",
        "artigo": "",
        "titulo": "os blocos da tabuada",
        "texto": "1, 2, 3, 4, 5, 6, 7, 2, 4, 6, 8, 10, 12, 14, 3, 6, 9, 12, 15, 18, 21, 4, 8, 12, 16, 20, 24, 28, 5, … Separe em blocos de 7: o bloco 1 é a tabuada do 1 (1 a 7); o bloco 2 é a tabuada do 2 (2 a 14); o bloco 3 é a tabuada do 3; o bloco 4 é a tabuada do 4. O {{negrito|bloco k}} é k, 2k, 3k, 4k, 5k, 6k, 7k. A posição 125 cai no bloco 18 (posições 120–126), 6º termo: 6 × 18 = {{negrito|108}}. A posição 165 cai no bloco 24 (posições 162–168), 4º termo: 4 × 24 = {{negrito|96}}. A razão é 108/96 = {{negrito|9/8}}.",
        "chaves": "conte a partir da posição {{negrito|1}}, não da 0; o bloco da posição p (blocos de 7) é o menor inteiro maior ou igual a p/7 — a posição 125 está no bloco 18 (7 × 17 = 119; 125 − 119 = 6º termo); de 99ª até 158ª são {{negrito|60}} letras (158 − 99 + 1), não 59; um intervalo que começa no meio do período não tem o mesmo número de M que um período inteiro — conte o pedaço inicial separado; simplifique a razão no fim (108/96 = 9/8)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Ache o bloco e a posição dentro dele, conte a partir da posição um, de noventa e nove até cento e cinquenta e oito são sessenta letras e o resto é o lugar dentro do bloco."
      }
    ],
    "insight": "Se cobrou o termo de uma posição distante numa sequência em blocos → ache o TAMANHO do bloco e a posição dentro dele. Como descobrir: numere os primeiros termos, ache onde o padrão recomeça (o período) ou como os blocos crescem (a tabuada do bloco), e divida a posição pedida pelo tamanho do bloco — o resto é o lugar dentro do bloco. {{negrito|A pegadinha da Q35:}} a (C) \"9\" é o número de M em {{negrito|45}} letras (3 períodos) — mas o intervalo pedido tem {{negrito|60}} letras (4 períodos). {{negrito|A pegadinha da Q36:}} a (E) \"8/7\" é a razão invertida (G/F em vez de F/G) — leia qual é o numerador: F (125º) sobre G (165º).",
    "questoes": [
      {
        "id": "Q35",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação 24/11/2024, Q100 — Qconcursos Q3252568; gabarito original: B",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q35",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Considere a sequência de letras, criada com cinco letras e um único padrão lógico:\nJKLNJKMNJLMNKLMJKLNJKMNJLMNKLMJKLN...\nConsiderando da 99ª letra da sequência até a 158ª, a quantidade de vezes que aparece a letra M é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "12.",
                "correta": true,
                "glosa": "60 letras = 4 períodos de 15, com 3 M cada."
              },
              {
                "letra": "c",
                "texto": "9.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "11.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "10.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede quantas vezes a letra {{negrito|M}} aparece da 99ª até a 158ª — primeiro ache o período. Numerando: 1 J, 2 K, 3 L, 4 N, 5 J, 6 K, 7 M, 8 N, 9 J, 10 L, 11 M, 12 N, 13 K, 14 L, 15 M — e a 16ª é J de novo: o {{negrito|período é 15}} (JKLNJKMNJLMNKLM), com {{negrito|3 letras M}} por período (posições 7, 11 e 15). Da 99ª até a 158ª são 158 − 99 + 1 = {{negrito|60}} letras = 4 períodos exatos (a 99ª é a 9ª letra de um período, e 60 é múltiplo de 15). M: 4 × 3 = 12.",
            "porquePorAlternativa": {
              "a": "Errada — 13 seria se houvesse um M a mais no intervalo (são 3 por período, 4 períodos = 12);",
              "b": "Certa — 12 letras M;",
              "c": "Errada — 9 é o número de M em {{negrito|45}} letras (3 períodos) — o intervalo tem 60, não 45",
              "d": "Errada — 11 seria se o intervalo tivesse 55 letras com 2 M no pedaço inicial (tem 60)",
              "e": "Errada — 10 seria se o intervalo tivesse 50 letras (são 60)."
            }
          },
          {
            "id": "Q35-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Considere a sequência de letras, criada com cinco letras e um único padrão lógico:\nJKLNJKMNJLMNKLMJKLNJKMNJLMNKLMJKLN...\nConsiderando da 99ª letra da sequência até a {{negrito|143ª}}, a quantidade de vezes que aparece a letra M é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "12.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9.",
                "correta": true,
                "glosa": "45 letras = 3 períodos de 15, com 3 M cada."
              },
              {
                "letra": "d",
                "texto": "11.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "10.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede quantas vezes a letra M aparece da 99ª até a 143ª — e nesta variante só o fim do intervalo mudou (158ª → {{negrito|143ª}}). O período continua 15, com 3 M por período. Da 99ª até a 143ª são 143 − 99 + 1 = {{negrito|45}} letras = 3 períodos exatos. M: 3 × 3 = 9.",
            "porquePorAlternativa": {
              "a": "Errada — 13 seria se houvesse M demais no intervalo",
              "b": "Errada — 12 é o número de M em 60 letras (4 períodos), da questão original;",
              "c": "Certa — 9 letras M;",
              "d": "Errada — 11 seria se o intervalo tivesse 55 letras",
              "e": "Errada — 10 seria se o intervalo tivesse 50 letras."
            }
          },
          {
            "id": "Q35-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Considere a sequência de letras, criada com cinco letras e um único padrão lógico:\nJKLNJKMNJLMNKLMJKLNJKMNJLMNKLMJKLN...\nConsiderando da 99ª letra da sequência até a {{negrito|153ª}}, a quantidade de vezes que aparece a letra M é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "12.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "11.",
                "correta": true,
                "glosa": "55 letras: 2 M no pedaço inicial + 3 períodos."
              },
              {
                "letra": "e",
                "texto": "10.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede quantas vezes a letra M aparece da 99ª até a 153ª — e nesta variante só o fim do intervalo mudou (158ª → {{negrito|153ª}}). O período continua 15, com 3 M por período (posições 7, 11 e 15). Da 99ª até a 153ª são 153 − 99 + 1 = {{negrito|55}} letras. A 99ª é a 9ª letra de um período (91ª = 1ª): da 99ª até a 105ª (fim do período) são 7 letras — posições 9 a 15 — com {{negrito|2 M}} (posições 11 e 15). Depois, da 106ª até a 150ª são 3 períodos inteiros: 3 × 3 = {{negrito|9 M}}. Da 151ª até a 153ª são as posições 1 a 3 do período (J, K, L): {{negrito|0 M}}. Total: 2 + 9 + 0 = 11.",
            "porquePorAlternativa": {
              "a": "Errada — 13 seria se houvesse 2 M a mais",
              "b": "Errada — 12 é o número de M em 60 letras (4 períodos), da questão original",
              "c": "Errada — 9 é o número de M em 45 letras (3 períodos);",
              "d": "Certa — 11 letras M;",
              "e": "Errada — 10 seria se o pedaço inicial tivesse só 1 M (tem 2)."
            }
          }
        ]
      },
      {
        "id": "Q36",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP, Analista de Suporte à Regulação, Q13 — Qconcursos Q3787241; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q36",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "A sequência a seguir foi criada com um padrão lógico-matemático: 1, 2, 3, 4, 5, 6, 7, 2, 4, 6, 8, 10, 12, 14, 3, 6, 9, 12, 15, 18, 21, 4, 8, 12, 16, 20, 24, 28, 5, …\nConsiderando esse padrão, é possível determinar os elementos em qualquer posição da sequência. Sejam F o 125º e G o 165º elementos dessa sequência, a razão F/G em seu formato irredutível é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9/8.",
                "correta": true,
                "glosa": "F = 108, G = 96."
              },
              {
                "letra": "b",
                "texto": "2/3.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3/4.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "10/9.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "8/7.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a razão {{negrito|F/G}} (125º sobre 165º) — primeiro ache os blocos. A sequência é formada por blocos de 7 termos: o bloco k é k, 2k, 3k, 4k, 5k, 6k, 7k (a tabuada de k). A posição 125 cai no bloco 18 (posições 120–126), 6º termo: F = 6 × 18 = {{negrito|108}}. A posição 165 cai no bloco 24 (posições 162–168), 4º termo: G = 4 × 24 = {{negrito|96}}. Razão: 108/96 = 9/8.",
            "porquePorAlternativa": {
              "a": "Certa — 108/96 = 9/8;",
              "b": "Errada — 2/3 seria se F fosse 64 (é 108)",
              "c": "Errada — 3/4 seria se G fosse 144 (é 96)",
              "d": "Errada — 10/9 seria se F fosse 70 e G fosse 63 (são os termos das posições 70 e 63, não 125 e 165)",
              "e": "Errada — 8/7 é a razão {{negrito|invertida}} com os números errados (G/F daria 96/108 = 8/9, não 8/7) — é a troca do numerador com o denominador."
            }
          },
          {
            "id": "Q36-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "A sequência a seguir foi criada com um padrão lógico-matemático: 1, 2, 3, 4, 5, 6, 7, 2, 4, 6, 8, 10, 12, 14, 3, 6, 9, 12, 15, 18, 21, 4, 8, 12, 16, 20, 24, 28, 5, …\nConsiderando esse padrão, é possível determinar os elementos em qualquer posição da sequência. Sejam F o {{negrito|70º}} e G o {{negrito|63º}} elementos dessa sequência, a razão F/G em seu formato irredutível é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9/8.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "2/3.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3/4.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "10/9.",
                "correta": true,
                "glosa": "F = 70, G = 63."
              },
              {
                "letra": "e",
                "texto": "8/7.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a razão F/G — e nesta variante só as posições pedidas mudaram (125º e 165º → {{negrito|70º}} e {{negrito|63º}}). Os blocos têm 7 termos: o bloco k é k, 2k, …, 7k. A posição 70 cai no bloco 10 (posições 64–70), 7º termo: F = 7 × 10 = {{negrito|70}}. A posição 63 cai no bloco 9 (posições 57–63), 7º termo: G = 7 × 9 = {{negrito|63}}. Razão: 70/63 = 10/9.",
            "porquePorAlternativa": {
              "a": "Errada — 9/8 é a razão 108/96 (125º sobre 165º), da questão original",
              "b": "Errada — 2/3 seria se F fosse 42 (é 70)",
              "c": "Errada — 3/4 é a razão 108/144 (125º sobre 167º), não 70/63;",
              "d": "Certa — 70/63 = 10/9;",
              "e": "Errada — 8/7 seria se F fosse 72 e G fosse 63 (F é 70)."
            }
          },
          {
            "id": "Q36-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A sequência a seguir foi criada com um padrão lógico-matemático: 1, 2, 3, 4, 5, 6, 7, 2, 4, 6, 8, 10, 12, 14, 3, 6, 9, 12, 15, 18, 21, 4, 8, 12, 16, 20, 24, 28, 5, …\nConsiderando esse padrão, é possível determinar os elementos em qualquer posição da sequência. Sejam F o 125º e G o {{negrito|167º}} elementos dessa sequência, a razão F/G em seu formato irredutível é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9/8.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "2/3.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3/4.",
                "correta": true,
                "glosa": "F = 108, G = 144."
              },
              {
                "letra": "d",
                "texto": "10/9.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "8/7.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a razão F/G — e nesta variante só a segunda posição mudou (165º → {{negrito|167º}}). Os blocos têm 7 termos: o bloco k é k, 2k, …, 7k. A posição 125 cai no bloco 18 (posições 120–126), 6º termo: F = 6 × 18 = {{negrito|108}}. A posição 167 cai no bloco 24 (posições 162–168), 6º termo: G = 6 × 24 = {{negrito|144}}. Razão: 108/144 = 3/4.",
            "porquePorAlternativa": {
              "a": "Errada — 9/8 é a razão 108/96 (com G = 165º), da questão original",
              "b": "Errada — 2/3 seria se F fosse 96 (é 108);",
              "c": "Certa — 108/144 = 3/4;",
              "d": "Errada — 10/9 seria se F fosse 70 e G fosse 63",
              "e": "Errada — 8/7 seria se F fosse 112 e G fosse 98 (F é 108 e G é 144)."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "titulo": "Matemática — Porcentagem",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Porcentagem é fator: aumento de p% multiplica por (1 + p/100); desconto de p% multiplica por (1 − p/100). Para achar o valor antes do desconto, divida o desconto pela taxa",
        "texto": "Exemplo trabalhado (o da Q37): desconto de 15% equivale a R$ 18,00. O preço antes do desconto é {{negrito|18 ÷ 0,15 = R$ 120,00}}. Desconto de 20% equivale a R$ 30,00: preço antes é {{negrito|30 ÷ 0,20 = R$ 150,00}}. O aumento que leva o menor preço (R$ 120,00) até o maior (R$ 150,00) é {{negrito|(150 − 120) ÷ 120 = 30 ÷ 120 = 0,25 = 25%}} — o aumento se calcula {{negrito|sobre o preço menor}}, não sobre o maior."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Porcentagem sucessiva nunca soma os percentuais: multiplique os fatores, um sobre o valor corrente",
        "texto": "Exemplo trabalhado (o da Q38): reajustes de 3% e de 40% seguidos não somam 43%: o fator é {{negrito|1,03 × 1,40 = 1,442}}, ou seja, {{negrito|44,2%}} de aumento. Com quatro reajustes de 3% e três de 40%: fator total = {{negrito|1,03⁴ × 1,4³ = 1,12550881 × 2,744 ≈ 3,088}}, ou seja, aumento total de {{negrito|208,8% ≈ 209%}}. O reajuste total é {{negrito|o fator menos 1}} — e \"mais próximo de\" se julga pelo fator, não pela soma.",
        "chaves": "{{negrito|desconto de p% → preço = desconto ÷ (p/100)}}; {{negrito|aumento sobre o menor → (maior − menor) ÷ menor}}; {{negrito|reajustes sucessivos → multiplicar os fatores (1 ± p/100)}}; {{negrito|somar percentuais só vale se forem sobre o mesmo valor inicial}} — sobre valores correntes, somar é o erro clássico da banca; distrator: a taxa de desconto (15%, 20%) não é o aumento pedido."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Porcentagem é fator, o preço de antes é o desconto dividido pela taxa e reajustes sucessivos multiplicam os fatores, nunca somam os percentuais."
      }
    ],
    "insight": "Se cobrou \"o desconto equivale a R$ X\" → {{negrito|divida X pela taxa}} para achar o preço antes do desconto. Se cobrou \"reajustes sucessivos\" → {{negrito|multiplique os fatores}} e desconfie de qualquer alternativa que seja a {{negrito|soma dos percentuais}} (na Q38, 4 × 3% + 3 × 40% = 132% é a soma ingênua — e está entre as alternativas). Como descobrir: leia o comando primeiro; se ele fala em \"antes da incidência dos descontos\", o preço é o de antes; se fala em \"após esses reajustes\", o fator é o produto. {{negrito|A pegadinha da Q37:}} a (a) 20% é a taxa de desconto do produto B — não o aumento. {{negrito|A pegadinha da Q38:}} a (c) 132% é a soma dos percentuais.",
    "questoes": [
      {
        "id": "Q37",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q73 — Qconcursos Q3174085; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q37",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Um lojista oferece desconto de 15% no produto A, e esse desconto equivale a uma redução de R$ 18,00 do preço desse produto A. O lojista oferece também o produto B com desconto de 20%, e esse desconto equivale a uma redução de R$ 30,00 do preço do produto B. Considerando os preços desses dois produtos, antes da incidência dos descontos, o aumento que deve ser aplicado sobre o produto de menor preço, de modo que esse passe a custar o mesmo que o produto de maior preço, é de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "20%",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "15%",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "10%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "25%",
                "correta": true,
                "glosa": "aumento de 25% sobre o menor preço (R$ 120,00 → R$ 150,00)."
              },
              {
                "letra": "e",
                "texto": "5%",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o AUMENTO sobre o produto de MENOR preço, calculado sobre os preços ANTES dos descontos. Preço de A: 18 ÷ 0,15 = R$ 120,00. Preço de B: 30 ÷ 0,20 = R$ 150,00. Aumento: (150 − 120) ÷ 120 = 0,25 = 25%.",
            "porquePorAlternativa": {
              "a": "Errada — 20% é a taxa de desconto do produto B, não o aumento; o aumento é 30 ÷ 120 = 25%",
              "b": "Errada — 15% é a taxa de desconto do produto A, não o aumento",
              "c": "Errada — 10% sairia se a diferença entre os preços fosse R$ 12,00 (10% de 120), mas a diferença é R$ 30,00",
              "d": "Certa — (150 − 120) ÷ 120 = 25%",
              "e": "Errada — 5% sairia se a diferença fosse R$ 6,00 (5% de 120), mas a diferença é R$ 30,00."
            }
          },
          {
            "id": "Q37-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Um lojista oferece desconto de 15% no produto A, e esse desconto equivale a uma redução de R$ 18,00 do preço desse produto A. O lojista oferece também o produto B com desconto de 20%, e esse desconto equivale a uma redução de {{negrito|R$ 28,80}} do preço do produto B. Considerando os preços desses dois produtos, antes da incidência dos descontos, o aumento que deve ser aplicado sobre o produto de menor preço, de modo que esse passe a custar o mesmo que o produto de maior preço, é de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "20%",
                "correta": true,
                "glosa": "aumento de 20% sobre o menor preço (R$ 120,00 → R$ 144,00)."
              },
              {
                "letra": "b",
                "texto": "15%",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "10%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "25%",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "5%",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o AUMENTO sobre o produto de MENOR preço, calculado sobre os preços ANTES dos descontos. Preço de A: 18 ÷ 0,15 = R$ 120,00. Preço de B: 28,80 ÷ 0,20 = R$ 144,00. Aumento: (144 − 120) ÷ 120 = 0,20 = 20%.",
            "porquePorAlternativa": {
              "a": "Certa — (144 − 120) ÷ 120 = 20%",
              "b": "Errada — 15% é a taxa de desconto do produto A, não o aumento",
              "c": "Errada — 10% sairia se a diferença entre os preços fosse R$ 12,00, mas a diferença é R$ 24,00",
              "d": "Errada — 25% sairia se o produto B custasse R$ 150,00 (desconto de R$ 30,00), mas nesta variante ele custa R$ 144,00",
              "e": "Errada — 5% sairia se a diferença fosse R$ 6,00, mas a diferença é R$ 24,00."
            }
          },
          {
            "id": "Q37-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Um lojista oferece desconto de 15% no produto A, e esse desconto equivale a uma redução de R$ 18,00 do preço desse produto A. O lojista oferece também o produto B com desconto de 20%, e esse desconto equivale a uma redução de {{negrito|R$ 27,60}} do preço do produto B. Considerando os preços desses dois produtos, antes da incidência dos descontos, o aumento que deve ser aplicado sobre o produto de menor preço, de modo que esse passe a custar o mesmo que o produto de maior preço, é de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "20%",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "15%",
                "correta": true,
                "glosa": "aumento de 15% sobre o menor preço (R$ 120,00 → R$ 138,00)."
              },
              {
                "letra": "c",
                "texto": "10%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "25%",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "5%",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o AUMENTO sobre o produto de MENOR preço, calculado sobre os preços ANTES dos descontos. Preço de A: 18 ÷ 0,15 = R$ 120,00. Preço de B: 27,60 ÷ 0,20 = R$ 138,00. Aumento: (138 − 120) ÷ 120 = 0,15 = 15%.",
            "porquePorAlternativa": {
              "a": "Errada — 20% sairia se o produto B custasse R$ 144,00 (desconto de R$ 28,80), mas nesta variante ele custa R$ 138,00",
              "b": "Certa — (138 − 120) ÷ 120 = 15%",
              "c": "Errada — 10% sairia se a diferença entre os preços fosse R$ 12,00, mas a diferença é R$ 18,00",
              "d": "Errada — 25% sairia se o produto B custasse R$ 150,00 (desconto de R$ 30,00), mas nesta variante ele custa R$ 138,00",
              "e": "Errada — 5% sairia se a diferença fosse R$ 6,00, mas a diferença é R$ 18,00."
            }
          }
        ]
      },
      {
        "id": "Q38",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, ARSESP, Analista de Suporte à Regulação, Q08 — Qconcursos Q3787236; gabarito original: B — Mesma banca, outros cargos",
        "gabaritoOriginal": "B",
        "versoes": [
          {
            "id": "Q38",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Curiosamente, a cotação anual de um ativo sofreu reajustes positivos e sucessivos de, respectivamente, 3%, 40%, 3%, 40%, 3%, 40% e 3%.\nValores que podem auxiliar a resolução:\n0,03⁴ = 0,00000081; 0,04³ = 0,000064; 0,3⁴ = 0,0081; 0,4³ = 0,064; 1,03⁴ = 1,12550881; 1,04³ = 1,124864; 1,3⁴ = 2,8561; 1,4³ = 2,744\nApós esses sete reajustes na cotação, é correto afirmar que o reajuste total que essa cotação sofreu foi um valor mais próximo de:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "300%",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "209%",
                "correta": true,
                "glosa": "aumento total de ≈ 208,8% (fator 1,03⁴ × 1,4³ ≈ 3,088)."
              },
              {
                "letra": "c",
                "texto": "132%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "401%",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "600%",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o REAJUSTE TOTAL após sete reajustes SUCESSIVOS — os fatores se multiplicam, não se somam. Fator total: 1,03⁴ × 1,4³ = 1,12550881 × 2,744 ≈ 3,088. Reajuste total: 3,088 − 1 = 2,088 = 208,8% ≈ 209%.",
            "porquePorAlternativa": {
              "a": "Errada — 300% exigiria fator 4,00; o fator real é 3,088 — quem lê \"3,09\" como \"300%\" esquece de subtrair 1 antes de transformar em percentual",
              "b": "Certa — 1,03⁴ × 1,4³ ≈ 3,088, ou seja, +208,8% ≈ 209%",
              "c": "Errada — 132% é a SOMA ingênua dos percentuais (4 × 3% + 3 × 40% = 132%): somar só vale sobre o mesmo valor inicial, e aqui cada reajuste incide sobre o valor já reajustado",
              "d": "Errada — 401% exigiria fator 5,01; nenhuma composição de 1,03⁴ e 1,4³ chega a 5,01",
              "e": "Errada — 600% exigiria fator 7,00; nenhuma composição dos fatores chega a 7,00."
            }
          },
          {
            "id": "Q38-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Curiosamente, a cotação anual de um ativo sofreu reajustes positivos e sucessivos de, respectivamente, {{negrito|10%, 40%, 10%, 40%, 10%, 40% e 10%}}.\nValores que podem auxiliar a resolução:\n1,1⁴ = 1,4641; 1,4³ = 2,744\nApós esses sete reajustes na cotação, é correto afirmar que o reajuste total que essa cotação sofreu foi um valor mais próximo de:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "300%",
                "correta": true,
                "glosa": "aumento total de ≈ 301,7% (fator 1,1⁴ × 1,4³ ≈ 4,017)."
              },
              {
                "letra": "b",
                "texto": "209%",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "132%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "401%",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "600%",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede o REAJUSTE TOTAL após sete reajustes SUCESSIVOS — os fatores se multiplicam. Fator total: 1,1⁴ × 1,4³ = 1,4641 × 2,744 ≈ 4,017. Reajuste total: 4,017 − 1 = 3,017 = 301,7% ≈ 300%.",
            "porquePorAlternativa": {
              "a": "Certa — 1,1⁴ × 1,4³ ≈ 4,017, ou seja, +301,7% ≈ 300%",
              "b": "Errada — 209% era o total da questão original (reajustes de 3% e 40%); com reajustes de 10% o fator sobe para 4,017",
              "c": "Errada — 132% é a soma ingênua dos percentuais (4 × 10% + 3 × 40% = 160% — nem a soma dá 132% aqui; 132% é a soma da questão original)",
              "d": "Errada — 401% exigiria fator 5,01; o fator real é 4,017",
              "e": "Errada — 600% exigiria fator 7,00; o fator real é 4,017."
            }
          },
          {
            "id": "Q38-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Curiosamente, a cotação anual de um ativo sofreu reajustes positivos e sucessivos de, respectivamente, {{negrito|3%, 27%, 3%, 27%, 3%, 27% e 3%}}.\nValores que podem auxiliar a resolução:\n1,03⁴ = 1,12550881; 1,27³ = 2,048383\nApós esses sete reajustes na cotação, é correto afirmar que o reajuste total que essa cotação sofreu foi um valor mais próximo de:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "300%",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "209%",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "132%",
                "correta": true,
                "glosa": "aumento total de ≈ 130,5% (fator 1,03⁴ × 1,27³ ≈ 2,305)."
              },
              {
                "letra": "d",
                "texto": "401%",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "600%",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o REAJUSTE TOTAL após sete reajustes SUCESSIVOS — os fatores se multiplicam. Fator total: 1,03⁴ × 1,27³ = 1,12550881 × 2,048383 ≈ 2,305. Reajuste total: 2,305 − 1 = 1,305 = 130,5% ≈ 132% (a alternativa mais próxima; a seguinte, 209%, está a 78,5 pontos de distância).",
            "porquePorAlternativa": {
              "a": "Errada — 300% exigiria fator 4,00; o fator real é 2,305",
              "b": "Errada — 209% era o total da questão original (reajustes de 3% e 40%); com reajustes de 27% o fator cai para 2,305",
              "c": "Certa — 1,03⁴ × 1,27³ ≈ 2,305, ou seja, +130,5% ≈ 132%",
              "d": "Errada — 401% exigiria fator 5,01; o fator real é 2,305",
              "e": "Errada — 600% exigiria fator 7,00; o fator real é 2,305."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "titulo": "Matemática — Razão e proporção",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Razão é divisão; proporção é igualdade de razões. Para achar os valores, escreva cada grupo em função de uma mesma letra (k) e use a diferença ou o total dado",
        "texto": "Exemplo trabalhado (o da Q39): 2.º ano / 1.º ano = 4/7 e 3.º ano / 2.º ano = 5/8. Escreva o 2.º ano como {{negrito|8k}} (para casar com o 8 do 5/8): 3.º ano = {{negrito|5k}} e 1.º ano = {{negrito|8k × 7/4 = 14k}}. A diferença 2.º − 3.º é 27: {{negrito|8k − 5k = 3k = 27, logo k = 9}}. Então 1.º ano = 14 × 9 = {{negrito|126}}, 2.º ano = {{negrito|72}}, 3.º ano = {{negrito|45}}. O 1.º ano supera a soma dos outros dois em {{negrito|126 − (72 + 45) = 126 − 117 = 9}}."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Quando a razão muda mês a mês pelo mesmo número, ache esse número pela situação final e volte no tempo",
        "texto": "Exemplo trabalhado (o da Q40): homens/mulheres = 7/3 em 1.250 funcionários: homens = {{negrito|1.250 × 7/10 = 875}}, mulheres = {{negrito|375}}. Todo mês saem d homens e entram d mulheres. Após 5 meses a razão é 1/4: {{negrito|(875 − 5d) / (375 + 5d) = 1/4 → 4 × (875 − 5d) = 375 + 5d → 3.500 − 20d = 375 + 5d → 3.125 = 25d → d = 125}}. Após o 3.º mês: homens = 875 − 375 = {{negrito|500}}, mulheres = 375 + 375 = {{negrito|750}}, razão = {{negrito|500/750 = 2/3}}.",
        "chaves": "{{negrito|razão a/b = a ÷ b}}; {{negrito|numa razão a/b, o grupo \"a\" é a/(a+b) do total}}; {{negrito|diferença entre grupos → escreva tudo em função de k}}; {{negrito|razão que muda com o tempo → ache a variação mensal (d) pela situação final}}; distrator: inverter a razão (mulheres/homens no lugar de homens/mulheres) ou somar os termos da razão como se fossem os valores."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Razão é divisão, escreva os grupos em função de k e, se a razão muda mês a mês, ache d pela situação final e volte no tempo."
      }
    ],
    "insight": "Se cobrou razão com diferença ou total → {{negrito|escreva os grupos em função de k}} (escolha o k que casa com os denominadores). Se cobrou razão que muda mês a mês → {{negrito|ache d pela situação final}} e só depois volte ao mês pedido. Como descobrir: leia o comando primeiro — ele pergunta a razão {{negrito|num momento}} (Q40: após o 3.º mês) ou a {{negrito|diferença}} (Q39: o 1.º ano supera a soma em quanto). {{negrito|A pegadinha da Q39:}} a (b) 12 é a diferença se o 2.º ano fosse 96 — quem usa a diferença 27 como se fosse o valor de k erra. {{negrito|A pegadinha da Q40:}} a (d) 11/5 e a (e) 13/7 são razões \"grandes\" que ignoram que os homens {{negrito|diminuem}} todo mês — a razão cai, não sobe.",
    "questoes": [
      {
        "id": "Q39",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q72 — Qconcursos Q3174084; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q39",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Em uma escola de ensino médio, a razão entre o número de alunos do 2º ano e o número de alunos do 1º ano é 4/7. Já a razão entre o número de alunos do 3º ano e o número de alunos do 2º ano é 5/8. Sabendo que a diferença entre o número de alunos do 2º ano e o número de alunos do 3º ano é 27, é correto afirmar que o número de alunos do 1º ano supera a soma do número de alunos do 2º e 3º anos em",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9.",
                "correta": true,
                "glosa": "1.º ano 126 alunos; 2.º + 3.º = 117; 126 − 117 = 9."
              },
              {
                "letra": "b",
                "texto": "12.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "6.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "5.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede QUANTO o 1.º ano supera a soma do 2.º e do 3.º — primeiro ache os três números. 2.º ano = 8k, 3.º ano = 5k, 1.º ano = 14k; 8k − 5k = 3k = 27 → k = 9; 1.º = 126, 2.º = 72, 3.º = 45; 126 − 117 = 9.",
            "porquePorAlternativa": {
              "a": "Certa — 126 − (72 + 45) = 9",
              "b": "Errada — 12 sairia se a diferença 2.º − 3.º fosse 36 (k = 12; 1.º = 168, soma = 156); a diferença dada é 27, não 36",
              "c": "Errada — 6 sairia se a diferença fosse 18 (k = 6; 1.º = 84, soma = 78); a diferença dada é 27",
              "d": "Errada — 5 não sai de nenhuma conta com os dados: com k = 9, a superação é 9",
              "e": "Errada — 11 não sai de nenhuma conta com os dados: a superação é 126 − 117 = 9."
            }
          },
          {
            "id": "Q39-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Em uma escola de ensino médio, a razão entre o número de alunos do 2º ano e o número de alunos do 1º ano é 4/7. Já a razão entre o número de alunos do 3º ano e o número de alunos do 2º ano é 5/8. Sabendo que a diferença entre o número de alunos do 2º ano e o número de alunos do 3º ano é {{negrito|18}}, é correto afirmar que o número de alunos do 1º ano supera a soma do número de alunos do 2º e 3º anos em",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "12.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "6.",
                "correta": true,
                "glosa": "1.º ano 84 alunos; 2.º + 3.º = 78; 84 − 78 = 6."
              },
              {
                "letra": "d",
                "texto": "5.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede QUANTO o 1.º ano supera a soma do 2.º e do 3.º. 2.º ano = 8k, 3.º ano = 5k, 1.º ano = 14k; 8k − 5k = 3k = 18 → k = 6; 1.º = 84, 2.º = 48, 3.º = 30; 84 − 78 = 6.",
            "porquePorAlternativa": {
              "a": "Errada — 9 sairia se a diferença fosse 27 (k = 9), mas nesta variante ela é 18",
              "b": "Errada — 12 sairia se a diferença fosse 36 (k = 12), mas nesta variante ela é 18",
              "c": "Certa — 84 − (48 + 30) = 6",
              "d": "Errada — 5 não sai de nenhuma conta com os dados",
              "e": "Errada — 11 não sai de nenhuma conta com os dados."
            }
          },
          {
            "id": "Q39-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Em uma escola de ensino médio, a razão entre o número de alunos do 2º ano e o número de alunos do 1º ano é 4/7. Já a razão entre o número de alunos do 3º ano e o número de alunos do 2º ano é 5/8. Sabendo que a diferença entre o número de alunos do 2º ano e o número de alunos do 3º ano é {{negrito|36}}, é correto afirmar que o número de alunos do 1º ano supera a soma do número de alunos do 2º e 3º anos em",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "12.",
                "correta": true,
                "glosa": "1.º ano 168 alunos; 2.º + 3.º = 156; 168 − 156 = 12."
              },
              {
                "letra": "c",
                "texto": "6.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "5.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede QUANTO o 1.º ano supera a soma do 2.º e do 3.º. 2.º ano = 8k, 3.º ano = 5k, 1.º ano = 14k; 8k − 5k = 3k = 36 → k = 12; 1.º = 168, 2.º = 96, 3.º = 60; 168 − 156 = 12.",
            "porquePorAlternativa": {
              "a": "Errada — 9 sairia se a diferença fosse 27 (k = 9), mas nesta variante ela é 36",
              "b": "Certa — 168 − (96 + 60) = 12",
              "c": "Errada — 6 sairia se a diferença fosse 18 (k = 6), mas nesta variante ela é 36",
              "d": "Errada — 5 não sai de nenhuma conta com os dados",
              "e": "Errada — 11 não sai de nenhuma conta com os dados."
            }
          }
        ]
      },
      {
        "id": "Q40",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q72 — Qconcursos Q3252540; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q40",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Trabalhavam em uma empresa 1 250 funcionários, sendo que a razão entre o número de homens e o número de mulheres era igual a 7/3. Durante alguns meses, a empresa resolveu demitir, mês a mês, o mesmo número de homens. Ao mesmo tempo, também mês a mês, a empresa admitiu o mesmo número de mulheres, de modo a manter sempre os 1 250 funcionários. A empresa executou essa política durante cinco meses e conseguiu que a razão entre o número de homens funcionários e o número de mulheres funcionárias se tornasse 1/4. Após as demissões e contratações do terceiro mês no qual essa política foi executada, essa razão, entre número de homens e número de mulheres era igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2/3",
                "correta": true,
                "glosa": "após o 3.º mês: 500 homens e 750 mulheres; 500/750 = 2/3."
              },
              {
                "letra": "b",
                "texto": "6/7",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3/4",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "11/5",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "13/7",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a razão homens/mulheres APÓS O 3.º MÊS — primeiro ache quantos saem/entram por mês (d). Início: homens = 1.250 × 7/10 = 875, mulheres = 375. Após 5 meses: (875 − 5d)/(375 + 5d) = 1/4 → 3.500 − 20d = 375 + 5d → d = 125. Após 3 meses: homens = 875 − 375 = 500, mulheres = 375 + 375 = 750; 500/750 = 2/3.",
            "porquePorAlternativa": {
              "a": "Certa — 500/750 = 2/3",
              "b": "Errada — 6/7 sairia se, após 3 meses, fossem 600 homens e 700 mulheres (d = 100 com total 1.300 e razão inicial 9/4); com os dados, são 500 e 750",
              "c": "Errada — 3/4 é a razão que haveria se, após 3 meses, fossem 600 homens e 800 mulheres — mas são 500 e 750",
              "d": "Errada — 11/5 é maior que a razão inicial (7/3 ≈ 2,33) e a razão só diminui, pois os homens saem todo mês",
              "e": "Errada — 13/7 também é maior que a razão inicial; a razão cai mês a mês, de 7/3 até 1/4."
            }
          },
          {
            "id": "Q40-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Trabalhavam em uma empresa {{negrito|1 400}} funcionários, sendo que a razão entre o número de homens e o número de mulheres era igual a {{negrito|9/5}}. Durante alguns meses, a empresa resolveu demitir, mês a mês, o mesmo número de homens. Ao mesmo tempo, também mês a mês, a empresa admitiu o mesmo número de mulheres, de modo a manter sempre os 1 400 funcionários. A empresa executou essa política durante cinco meses e conseguiu que a razão entre o número de homens funcionários e o número de mulheres funcionárias se tornasse {{negrito|2/5}}. Após as demissões e contratações do terceiro mês no qual essa política foi executada, essa razão, entre número de homens e número de mulheres era igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2/3",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "6/7",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3/4",
                "correta": true,
                "glosa": "após o 3.º mês: 600 homens e 800 mulheres; 600/800 = 3/4."
              },
              {
                "letra": "d",
                "texto": "11/5",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "13/7",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a razão homens/mulheres APÓS O 3.º MÊS. Início: homens = 1.400 × 9/14 = 900, mulheres = 500. Após 5 meses: (900 − 5d)/(500 + 5d) = 2/5 → 4.500 − 25d = 1.000 + 10d → 3.500 = 35d → d = 100. Após 3 meses: homens = 900 − 300 = 600, mulheres = 500 + 300 = 800; 600/800 = 3/4.",
            "porquePorAlternativa": {
              "a": "Errada — 2/3 era a razão da questão original (total 1.250, razão inicial 7/3); com os dados desta variante, após 3 meses são 600 homens e 800 mulheres",
              "b": "Errada — 6/7 sairia se, após 3 meses, fossem 600 homens e 700 mulheres; aqui são 600 e 800",
              "c": "Certa — 600/800 = 3/4",
              "d": "Errada — 11/5 é maior que a razão inicial (9/5 = 1,8) e a razão só diminui",
              "e": "Errada — 13/7 também é maior que a razão inicial; a razão cai mês a mês."
            }
          },
          {
            "id": "Q40-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Trabalhavam em uma empresa {{negrito|1 300}} funcionários, sendo que a razão entre o número de homens e o número de mulheres era igual a {{negrito|9/4}}. Durante alguns meses, a empresa resolveu demitir, mês a mês, o mesmo número de homens. Ao mesmo tempo, também mês a mês, a empresa admitiu o mesmo número de mulheres, de modo a manter sempre os 1 300 funcionários. A empresa executou essa política durante cinco meses e conseguiu que a razão entre o número de homens funcionários e o número de mulheres funcionárias se tornasse {{negrito|4/9}}. Após as demissões e contratações do terceiro mês no qual essa política foi executada, essa razão, entre número de homens e número de mulheres era igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2/3",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "6/7",
                "correta": true,
                "glosa": "após o 3.º mês: 600 homens e 700 mulheres; 600/700 = 6/7."
              },
              {
                "letra": "c",
                "texto": "3/4",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "11/5",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "13/7",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a razão homens/mulheres APÓS O 3.º MÊS. Início: homens = 1.300 × 9/13 = 900, mulheres = 400. Após 5 meses: (900 − 5d)/(400 + 5d) = 4/9 → 8.100 − 45d = 1.600 + 20d → 6.500 = 65d → d = 100. Após 3 meses: homens = 900 − 300 = 600, mulheres = 400 + 300 = 700; 600/700 = 6/7.",
            "porquePorAlternativa": {
              "a": "Errada — 2/3 era a razão da questão original; com os dados desta variante, após 3 meses são 600 homens e 700 mulheres",
              "b": "Certa — 600/700 = 6/7",
              "c": "Errada — 3/4 sairia se, após 3 meses, fossem 600 homens e 800 mulheres; aqui são 600 e 700",
              "d": "Errada — 11/5 é maior que a razão inicial (9/4 = 2,25) e a razão só diminui",
              "e": "Errada — 13/7 também é maior que a razão inicial; a razão cai mês a mês."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 21,
    "titulo": "Matemática — Média aritmética (simples e ponderada)",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Média é soma dividida pela quantidade. Para achar o que falta, multiplique a média pela quantidade e ache o total — nunca tire a média das médias",
        "texto": "Exemplo trabalhado (o da Q41): há 3 anos, 25 jogadores, média 25,6 anos: soma das idades = {{negrito|25 × 25,6 = 640 anos}}. Hoje cada um tem 3 anos a mais: soma = 640 + 25 × 3 = {{negrito|715 anos}}. Saem os 3 mais velhos, que tinham 30 anos há 3 anos (hoje 33): saem {{negrito|3 × 33 = 99 anos}}. Entram 3 com 18, 20 e 21 anos: entram {{negrito|59 anos}}. Nova soma = 715 − 99 + 59 = {{negrito|675 anos}}. Nova média = {{negrito|675 ÷ 25 = 27,0 anos}}."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Média ponderada: multiplique cada nota pelo seu peso, some e divida pela soma dos pesos. A diferença entre ponderada e simples revela a nota desconhecida",
        "texto": "Exemplo trabalhado (o da Q42): peso da 2.ª fase é o dobro do peso da 1.ª (pesos 1 e 2). Notas: 1.ª fase 45, 2.ª fase x. Média ponderada = {{negrito|(45 × 1 + x × 2) ÷ 3}}. Média simples = {{negrito|(45 + x) ÷ 2}}. A ponderada é 3 pontos maior que a simples: {{negrito|(45 + 2x)/3 − (45 + x)/2 = 3 → (90 + 4x − 135 − 3x)/6 = 3 → (x − 45)/6 = 3 → x = 63}}. A nota da 2.ª fase é 63, que está entre {{negrito|60,9 e 64,8}}.",
        "chaves": "{{negrito|média = soma ÷ quantidade}}; {{negrito|soma = média × quantidade}}; {{negrito|quando o tempo passa, some o tempo a CADA elemento}} (25 jogadores × 3 anos); {{negrito|quem sai, sai com a idade de HOJE, não a de 3 anos atrás}}; {{negrito|média ponderada = Σ(peso × valor) ÷ Σ pesos}}; distrator: tirar a média das médias, ou esquecer de envelhecer quem ficou."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Média é soma dividida pela quantidade, ache a soma e some ou subtraia quem entra e sai com a idade de hoje, e nunca tire a média das médias."
      }
    ],
    "insight": "Se cobrou média com troca de elementos → {{negrito|ache a soma (média × quantidade)}} e some/subtraia os que entram e saem — com a idade de hoje. Se cobrou ponderada × simples → {{negrito|monte as duas médias com a incógnita x}} e iguale a diferença dada. Como descobrir: leia o comando primeiro — ele pergunta a {{negrito|nova média}} (Q41) ou a {{negrito|nota desconhecida}} (Q42). {{negrito|A pegadinha da Q41:}} a (e) 28,14 é a média se os 3 mais velhos saíssem com 30 anos (a idade de 3 anos atrás) em vez de 33. {{negrito|A pegadinha da Q42:}} a (b) 64,9–68,8 é o intervalo da nota se a 1.ª fase fosse 50 em vez de 45.",
    "questoes": [
      {
        "id": "Q41",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q76 — Qconcursos Q3174088; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q41",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "O elenco de um time de futebol é composto por 25 jogadores. Há 3 anos, a média aritmética simples da idade dos jogadores desse elenco, em anos, era igual a 25,6. Naquela ocasião, a idade dos três jogadores mais velhos do elenco era 30 anos. Hoje, a direção do time dispensará esses três jogadores mais velhos e contratará outros três jogadores, respectivamente, com 18, 20 e 21 anos. Desse modo, hoje, após as dispensas e as contratações, a média aritmética simples da idade dos jogadores do elenco, em anos, é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "26,75.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "24,3.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "27,0.",
                "correta": true,
                "glosa": "soma das idades 675 anos ÷ 25 jogadores."
              },
              {
                "letra": "d",
                "texto": "25,8.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "28,14.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a média de HOJE, após dispensas e contratações. Soma há 3 anos: 25 × 25,6 = 640. Hoje: 640 + 75 = 715. Saem os 3 mais velhos com 33 anos hoje: 715 − 99 = 616. Entram 18 + 20 + 21 = 59: 616 + 59 = 675. Média: 675 ÷ 25 = 27,0.",
            "porquePorAlternativa": {
              "a": "Errada — 26,75 sairia se a soma fosse 668,75, o que exigiria média inicial 25,35; a média inicial é 25,6",
              "b": "Errada — 24,3 sairia se a média inicial fosse 22,9 (soma 607,5); a média inicial é 25,6",
              "c": "Certa — 675 ÷ 25 = 27,0",
              "d": "Errada — 25,8 sairia se os 3 mais velhos tivessem 40 anos há 3 anos (43 hoje, 129 no total); eles tinham 30 anos",
              "e": "Errada — 28,14 não sai de nenhuma conta com os dados: a soma correta é 675 (média 27,0) e 28,14 exigiria soma 703,5, que não corresponde a nenhuma combinação de entradas e saídas (é o distrator que mistura envelhecer o elenco com tirar os velhos pela idade antiga)."
            }
          },
          {
            "id": "Q41-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "O elenco de um time de futebol é composto por 25 jogadores. Há 3 anos, a média aritmética simples da idade dos jogadores desse elenco, em anos, era igual a 25,6. Naquela ocasião, a idade dos três jogadores mais velhos do elenco era {{negrito|40 anos}}. Hoje, a direção do time dispensará esses três jogadores mais velhos e contratará outros três jogadores, respectivamente, com 18, 20 e 21 anos. Desse modo, hoje, após as dispensas e as contratações, a média aritmética simples da idade dos jogadores do elenco, em anos, é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "26,75.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "24,3.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "27,0.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "25,8.",
                "correta": true,
                "glosa": "soma das idades 645 anos ÷ 25 jogadores."
              },
              {
                "letra": "e",
                "texto": "28,14.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a média de HOJE, após dispensas e contratações. Soma há 3 anos: 25 × 25,6 = 640. Hoje: 640 + 75 = 715. Saem os 3 mais velhos com 43 anos hoje: 715 − 129 = 586. Entram 18 + 20 + 21 = 59: 586 + 59 = 645. Média: 645 ÷ 25 = 25,8.",
            "porquePorAlternativa": {
              "a": "Errada — 26,75 sairia se a soma fosse 668,75; a soma é 645",
              "b": "Errada — 24,3 sairia se a soma fosse 607,5; a soma é 645",
              "c": "Errada — 27,0 era a média da questão original (velhos com 30 anos há 3 anos); aqui eles tinham 40 anos",
              "d": "Certa — 645 ÷ 25 = 25,8",
              "e": "Errada — 28,14 não sai de nenhuma conta com os dados desta variante."
            }
          },
          {
            "id": "Q41-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "O elenco de um time de futebol é composto por 25 jogadores. Há 3 anos, a média aritmética simples da idade dos jogadores desse elenco, em anos, era igual a {{negrito|22,9}}. Naquela ocasião, a idade dos três jogadores mais velhos do elenco era 30 anos. Hoje, a direção do time dispensará esses três jogadores mais velhos e contratará outros três jogadores, respectivamente, com 18, 20 e 21 anos. Desse modo, hoje, após as dispensas e as contratações, a média aritmética simples da idade dos jogadores do elenco, em anos, é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "26,75.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "24,3.",
                "correta": true,
                "glosa": "soma das idades 607,5 anos ÷ 25 jogadores."
              },
              {
                "letra": "c",
                "texto": "27,0.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "25,8.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "28,14.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede a média de HOJE, após dispensas e contratações. Soma há 3 anos: 25 × 22,9 = 572,5. Hoje: 572,5 + 75 = 647,5. Saem os 3 mais velhos com 33 anos hoje: 647,5 − 99 = 548,5. Entram 18 + 20 + 21 = 59: 548,5 + 59 = 607,5. Média: 607,5 ÷ 25 = 24,3.",
            "porquePorAlternativa": {
              "a": "Errada — 26,75 sairia se a soma fosse 668,75; a soma é 607,5",
              "b": "Certa — 607,5 ÷ 25 = 24,3",
              "c": "Errada — 27,0 era a média da questão original (média inicial 25,6); aqui a média inicial é 22,9",
              "d": "Errada — 25,8 sairia se a soma fosse 645; a soma é 607,5",
              "e": "Errada — 28,14 não sai de nenhuma conta com os dados desta variante."
            }
          }
        ]
      },
      {
        "id": "Q42",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, 15/12/2024, Q85 — Qconcursos Q3253613; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q42",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Em um concurso público com duas fases, o peso da nota correspondente à avaliação na segunda fase é o dobro do peso da nota correspondente à avaliação na primeira fase. Em cada uma dessas fases, a nota da avaliação pode variar de zero a 100 pontos, e a pontuação final é a média aritmética ponderada das notas dessas fases. Um candidato tirou 45 pontos na avaliação da primeira fase e, se a pontuação final fosse calculada pela média aritmética simples, a média aritmética simples teria sido 3 pontos menor do que a que foi calculada, efetivamente, pela média aritmética ponderada. A nota que esse candidato tirou na avaliação na segunda fase está compreendida entre",
            "alternativas": [
              {
                "letra": "a",
                "texto": "52,9 e 56,8.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "64,9 e 68,8.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "56,9 e 60,8.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "60,9 e 64,8.",
                "correta": true,
                "glosa": "a nota da 2.ª fase é 63 pontos."
              },
              {
                "letra": "e",
                "texto": "68,9 e 72,8.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o INTERVALO da nota da 2.ª fase — ache a nota exata (x) e veja em qual intervalo ela cai. Ponderada = (45 + 2x)/3; simples = (45 + x)/2; ponderada − simples = 3 → (x − 45)/6 = 3 → x = 63.",
            "porquePorAlternativa": {
              "a": "Errada — 52,9 a 56,8 exigiria x entre 52,9 e 56,8; x = 63",
              "b": "Errada — 64,9 a 68,8 exigiria x ≥ 64,9; x = 63",
              "c": "Errada — 56,9 a 60,8 exigiria x ≤ 60,8; x = 63",
              "d": "Certa — x = 63 está entre 60,9 e 64,8",
              "e": "Errada — 68,9 a 72,8 exigiria x ≥ 68,9; x = 63."
            }
          },
          {
            "id": "Q42-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Em um concurso público com duas fases, o peso da nota correspondente à avaliação na segunda fase é o dobro do peso da nota correspondente à avaliação na primeira fase. Em cada uma dessas fases, a nota da avaliação pode variar de zero a 100 pontos, e a pontuação final é a média aritmética ponderada das notas dessas fases. Um candidato tirou 45 pontos na avaliação da primeira fase e, se a pontuação final fosse calculada pela média aritmética simples, a média aritmética simples teria sido {{negrito|2 pontos}} menor do que a que foi calculada, efetivamente, pela média aritmética ponderada. A nota que esse candidato tirou na avaliação na segunda fase está compreendida entre",
            "alternativas": [
              {
                "letra": "a",
                "texto": "52,9 e 56,8.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "64,9 e 68,8.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "56,9 e 60,8.",
                "correta": true,
                "glosa": "a nota da 2.ª fase é 57 pontos."
              },
              {
                "letra": "d",
                "texto": "60,9 e 64,8.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "68,9 e 72,8.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o INTERVALO da nota da 2.ª fase. Ponderada = (45 + 2x)/3; simples = (45 + x)/2; ponderada − simples = 2 → (x − 45)/6 = 2 → x = 57.",
            "porquePorAlternativa": {
              "a": "Errada — 52,9 a 56,8 exigiria x ≤ 56,8; x = 57",
              "b": "Errada — 64,9 a 68,8 exigiria x ≥ 64,9; x = 57",
              "c": "Certa — x = 57 está entre 56,9 e 60,8",
              "d": "Errada — 60,9 a 64,8 era o intervalo da questão original (diferença de 3 pontos); aqui a diferença é de 2 pontos e x = 57",
              "e": "Errada — 68,9 a 72,8 exigiria x ≥ 68,9; x = 57."
            }
          },
          {
            "id": "Q42-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Em um concurso público com duas fases, o peso da nota correspondente à avaliação na segunda fase é o dobro do peso da nota correspondente à avaliação na primeira fase. Em cada uma dessas fases, a nota da avaliação pode variar de zero a 100 pontos, e a pontuação final é a média aritmética ponderada das notas dessas fases. Um candidato tirou {{negrito|50 pontos}} na avaliação da primeira fase e, se a pontuação final fosse calculada pela média aritmética simples, a média aritmética simples teria sido 3 pontos menor do que a que foi calculada, efetivamente, pela média aritmética ponderada. A nota que esse candidato tirou na avaliação na segunda fase está compreendida entre",
            "alternativas": [
              {
                "letra": "a",
                "texto": "52,9 e 56,8.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "64,9 e 68,8.",
                "correta": true,
                "glosa": "a nota da 2.ª fase é 68 pontos."
              },
              {
                "letra": "c",
                "texto": "56,9 e 60,8.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "60,9 e 64,8.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "68,9 e 72,8.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede o INTERVALO da nota da 2.ª fase. Ponderada = (50 + 2x)/3; simples = (50 + x)/2; ponderada − simples = 3 → (x − 50)/6 = 3 → x = 68.",
            "porquePorAlternativa": {
              "a": "Errada — 52,9 a 56,8 exigiria x ≤ 56,8; x = 68",
              "b": "Certa — x = 68 está entre 64,9 e 68,8",
              "c": "Errada — 56,9 a 60,8 exigiria x ≤ 60,8; x = 68",
              "d": "Errada — 60,9 a 64,8 era o intervalo da questão original (1.ª fase 45 pontos); aqui a 1.ª fase é 50 e x = 68",
              "e": "Errada — 68,9 a 72,8 exigiria x ≥ 68,9; x = 68."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 22,
    "titulo": "Matemática — Sistema de equações do 1.º grau",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Sistema de equações: subtraia as equações duas a duas para isolar um preço (ou uma quantidade) por vez; só então calcule o que foi pedido",
        "texto": "Exemplo trabalhado (o da Q44): molho = x, ovos (dúzia) = y, macarrão = z. Félix: {{negrito|5x + 3y + z = 76,60}}. Mateus: {{negrito|x + 5y + z = 79,00}}. Paulo: {{negrito|2x + y + 3z = 63,60}}. Subtraia Mateus − Félix: {{negrito|−4x + 2y = 2,40 → 2x − y = −1,20}}. De Félix: z = 76,60 − 5x − 3y. Em Paulo: 2x + y + 3(76,60 − 5x − 3y) = 63,60 → −13x − 8y = −166,20. Com y = 2x + 1,20: −13x − 8(2x + 1,20) = −166,20 → −29x = −156,60 → {{negrito|x = 5,40; y = 12,00; z = 13,60}}. Tiago (3x + 4y + z) = 3 × 5,40 + 4 × 12,00 + 13,60 = 16,20 + 48,00 + 13,60 = {{negrito|R$ 77,80}}. Atalho: Tiago = (Félix + Mateus) ÷ 2 = (76,60 + 79,00) ÷ 2 = {{negrito|77,80}} — porque 3x + 4y + z é a média das duas compras."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Quando as quantidades se relacionam (\"10 a mais do que a metade\", \"o dobro mais 15\"), chame a primeira de x e escreva as outras em função de x; o total fecha a equação",
        "texto": "Exemplo trabalhado (o da Q43): Igor = x. Pedro = {{negrito|x/2 + 10}}. Marcelo = {{negrito|2 × Pedro + 15 = x + 35}}. Total 170: {{negrito|x + (x/2 + 10) + (x + 35) = 170 → 2,5x + 45 = 170 → 2,5x = 125 → x = 50}}. Pedro = 35, Marcelo = 85. Marcelo − Pedro = {{negrito|85 − 35 = 50}}.",
        "chaves": "{{negrito|subtrair equações elimina uma incógnita por vez}}; {{negrito|\"a mais do que a metade\" é x/2 + 10, não x/2}}; {{negrito|\"o dobro mais 15\" é 2 × (o anterior) + 15}}; {{negrito|o pedido pode ser a diferença, não o valor de cada um}} (Q43 pede Marcelo − Pedro); distrator: somar as quantidades em vez de montar o sistema, ou trocar quem é o dobro de quem."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Subtraia as equações duas a duas para isolar um preço por vez, a mais do que a metade é x/2 + 10 e escreva todos em função de um só x."
      }
    ],
    "insight": "Se cobrou sistema com preços → {{negrito|subtraia as equações duas a duas}} até isolar um preço; se o pedido for uma combinação das compras, teste se ele é soma ou média das equações dadas. Se cobrou \"um vendeu tanto a mais do que o outro\" → {{negrito|escreva todos em função de um só x}} e use o total. Como descobrir: leia o comando primeiro — ele pergunta {{negrito|quanto um pagou}} (Q44) ou {{negrito|a diferença entre dois}} (Q43). {{negrito|A pegadinha da Q43:}} a (c) 55 é Marcelo − Pedro se o total fosse 195 (Igor 60) — com total 170, Igor é 50. {{negrito|A pegadinha da Q44:}} a (b) R$ 79,00 é o que Mateus pagou — não o que Tiago pagou.",
    "questoes": [
      {
        "id": "Q43",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário, 08/09/2024, Q75 — Qconcursos Q3174087; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q43",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Três vendedores de automóveis competiam entre si e fechavam a competição ao final de cada mês de vendas. Em um determinado mês, o total de vendas desses três vendedores foi de 170 automóveis. Pedro vendeu 10 automóveis a mais do que a metade do que Igor vendera. Já Marcelo vendeu 15 automóveis a mais do que o dobro da quantidade que Pedro vendera. O número de automóveis que Marcelo vendeu a mais do que Pedro foi",
            "alternativas": [
              {
                "letra": "a",
                "texto": "40.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "45.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "55.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "35.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "50.",
                "correta": true,
                "glosa": "Marcelo 85, Pedro 35; 85 − 35 = 50."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede MARCELO − PEDRO — primeiro ache as três vendas. Igor = x; Pedro = x/2 + 10; Marcelo = 2 × (x/2 + 10) + 15 = x + 35. Total: x + x/2 + 10 + x + 35 = 170 → 2,5x = 125 → x = 50. Pedro = 35, Marcelo = 85; 85 − 35 = 50.",
            "porquePorAlternativa": {
              "a": "Errada — 40 sairia se o total fosse 120 (Igor 30, Pedro 25, Marcelo 65); o total é 170",
              "b": "Errada — 45 sairia se Pedro vendesse 40 e Marcelo 85 — mas com total 170, Pedro vende 35",
              "c": "Errada — 55 sairia se o total fosse 195 (Igor 60, Pedro 40, Marcelo 95); o total é 170",
              "d": "Errada — 35 é o número de automóveis que {{negrito|Pedro}} vendeu, não a diferença Marcelo − Pedro",
              "e": "Certa — 85 − 35 = 50."
            }
          },
          {
            "id": "Q43-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Três vendedores de automóveis competiam entre si e fechavam a competição ao final de cada mês de vendas. Em um determinado mês, o total de vendas desses três vendedores foi de {{negrito|120}} automóveis. Pedro vendeu 10 automóveis a mais do que a metade do que Igor vendera. Já Marcelo vendeu 15 automóveis a mais do que o dobro da quantidade que Pedro vendera. O número de automóveis que Marcelo vendeu a mais do que Pedro foi",
            "alternativas": [
              {
                "letra": "a",
                "texto": "40.",
                "correta": true,
                "glosa": "Marcelo 65, Pedro 25; 65 − 25 = 40."
              },
              {
                "letra": "b",
                "texto": "45.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "55.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "35.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "50.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede MARCELO − PEDRO. Igor = x; Pedro = x/2 + 10; Marcelo = x + 35. Total: 2,5x + 45 = 120 → 2,5x = 75 → x = 30. Pedro = 25, Marcelo = 65; 65 − 25 = 40.",
            "porquePorAlternativa": {
              "a": "Certa — 65 − 25 = 40",
              "b": "Errada — 45 não sai de nenhuma conta com total 120",
              "c": "Errada — 55 sairia se o total fosse 195 (Igor 60); o total é 120",
              "d": "Errada — 35 não é a diferença: Pedro vendeu 25 e Marcelo 65",
              "e": "Errada — 50 era a diferença da questão original (total 170); aqui o total é 120."
            }
          },
          {
            "id": "Q43-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Três vendedores de automóveis competiam entre si e fechavam a competição ao final de cada mês de vendas. Em um determinado mês, o total de vendas desses três vendedores foi de {{negrito|195}} automóveis. Pedro vendeu 10 automóveis a mais do que a metade do que Igor vendera. Já Marcelo vendeu 15 automóveis a mais do que o dobro da quantidade que Pedro vendera. O número de automóveis que Marcelo vendeu a mais do que Pedro foi",
            "alternativas": [
              {
                "letra": "a",
                "texto": "40.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "45.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "55.",
                "correta": true,
                "glosa": "Marcelo 95, Pedro 40; 95 − 40 = 55."
              },
              {
                "letra": "d",
                "texto": "35.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "50.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede MARCELO − PEDRO. Igor = x; Pedro = x/2 + 10; Marcelo = x + 35. Total: 2,5x + 45 = 195 → 2,5x = 150 → x = 60. Pedro = 40, Marcelo = 95; 95 − 40 = 55.",
            "porquePorAlternativa": {
              "a": "Errada — 40 sairia se o total fosse 120 (Igor 30); o total é 195",
              "b": "Errada — 45 não sai de nenhuma conta com total 195",
              "c": "Certa — 95 − 40 = 55",
              "d": "Errada — 35 não é a diferença: Pedro vendeu 40 e Marcelo 95",
              "e": "Errada — 50 era a diferença da questão original (total 170); aqui o total é 195."
            }
          }
        ]
      },
      {
        "id": "Q44",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q75 — Qconcursos Q3252543; gabarito original: C",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q44",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Quatro amigos foram ao mesmo supermercado e compraram os mesmos itens, com os mesmos preços unitários, mas com alguma diferença na quantidade de cada item. Félix comprou 5 potes de molho de tomate, 3 dúzias de ovos e um pacote de macarrão e pagou por esses produtos a quantia de R$ 76,60. Mateus comprou um pote de molho de tomate, 5 dúzias de ovos e um pacote de macarrão e pagou a quantia de R$ 79,00. Paulo comprou dois potes de molho de tomate, uma dúzia de ovos e 3 pacotes de macarrão e pagou R$ 63,60.\nTiago comprou 3 potes de molho de tomate, 4 dúzias de ovos e um pacote de macarrão e pagou por esses produtos a quantia de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "R$ 80,80.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "R$ 79,00.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "R$ 77,80.",
                "correta": true,
                "glosa": "molho R$ 5,40; ovos R$ 12,00 a dúzia; macarrão R$ 13,60; 3 × 5,40 + 4 × 12,00 + 13,60 = 77,80."
              },
              {
                "letra": "d",
                "texto": "R$ 79,40.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "R$ 78,40.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede QUANTO TIAGO PAGOU — primeiro ache os três preços unitários. Molho = x, ovos = y, macarrão = z. Félix: 5x + 3y + z = 76,60. Mateus: x + 5y + z = 79,00. Paulo: 2x + y + 3z = 63,60. Mateus − Félix: −4x + 2y = 2,40 → y = 2x + 1,20. Substituindo em Paulo: x = 5,40, y = 12,00, z = 13,60. Tiago: 3 × 5,40 + 4 × 12,00 + 13,60 = 77,80.",
            "porquePorAlternativa": {
              "a": "Errada — R$ 80,80 sairia se Félix tivesse pago R$ 82,60; ele pagou R$ 76,60",
              "b": "Errada — R$ 79,00 é o que {{negrito|Mateus}} pagou, não Tiago",
              "c": "Certa — 16,20 + 48,00 + 13,60 = 77,80",
              "d": "Errada — R$ 79,40 não sai de nenhuma conta com os preços (5,40; 12,00; 13,60)",
              "e": "Errada — R$ 78,40 sairia se Félix tivesse pago R$ 77,80; ele pagou R$ 76,60."
            }
          },
          {
            "id": "Q44-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Quatro amigos foram ao mesmo supermercado e compraram os mesmos itens, com os mesmos preços unitários, mas com alguma diferença na quantidade de cada item. Félix comprou 5 potes de molho de tomate, 3 dúzias de ovos e um pacote de macarrão e pagou por esses produtos a quantia de {{negrito|R$ 82,60}}. Mateus comprou um pote de molho de tomate, 5 dúzias de ovos e um pacote de macarrão e pagou a quantia de R$ 79,00. Paulo comprou dois potes de molho de tomate, uma dúzia de ovos e 3 pacotes de macarrão e pagou R$ 63,60.\nTiago comprou 3 potes de molho de tomate, 4 dúzias de ovos e um pacote de macarrão e pagou por esses produtos a quantia de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "R$ 80,80.",
                "correta": true,
                "glosa": "molho R$ 6,85; ovos R$ 11,90 a dúzia; macarrão R$ 12,65; 3 × 6,85 + 4 × 11,90 + 12,65 = 80,80."
              },
              {
                "letra": "b",
                "texto": "R$ 79,00.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "R$ 77,80.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "R$ 79,40.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "R$ 78,40.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede QUANTO TIAGO PAGOU. Félix: 5x + 3y + z = 82,60. Mateus: x + 5y + z = 79,00. Paulo: 2x + y + 3z = 63,60. Mateus − Félix: −4x + 2y = −3,60 → y = 2x − 1,80. Substituindo em Paulo: x = 6,85, y = 11,90, z = 12,65. Tiago: 3 × 6,85 + 4 × 11,90 + 12,65 = 20,55 + 47,60 + 12,65 = 80,80.",
            "porquePorAlternativa": {
              "a": "Certa — 20,55 + 47,60 + 12,65 = 80,80",
              "b": "Errada — R$ 79,00 é o que Mateus pagou, não Tiago",
              "c": "Errada — R$ 77,80 era o valor da questão original (Félix R$ 76,60); aqui Félix pagou R$ 82,60",
              "d": "Errada — R$ 79,40 não sai de nenhuma conta com os preços (6,85; 11,90; 12,65)",
              "e": "Errada — R$ 78,40 sairia se Félix tivesse pago R$ 77,80; ele pagou R$ 82,60."
            }
          },
          {
            "id": "Q44-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Quatro amigos foram ao mesmo supermercado e compraram os mesmos itens, com os mesmos preços unitários, mas com alguma diferença na quantidade de cada item. Félix comprou 5 potes de molho de tomate, 3 dúzias de ovos e um pacote de macarrão e pagou por esses produtos a quantia de {{negrito|R$ 77,80}}. Mateus comprou um pote de molho de tomate, 5 dúzias de ovos e um pacote de macarrão e pagou a quantia de R$ 79,00. Paulo comprou dois potes de molho de tomate, uma dúzia de ovos e 3 pacotes de macarrão e pagou R$ 63,60.\nTiago comprou 3 potes de molho de tomate, 4 dúzias de ovos e um pacote de macarrão e pagou por esses produtos a quantia de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "R$ 80,80.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "R$ 79,00.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "R$ 77,80.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "R$ 79,40.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "R$ 78,40.",
                "correta": true,
                "glosa": "molho R$ 5,69; ovos R$ 11,98 a dúzia; macarrão R$ 13,41; 3 × 5,69 + 4 × 11,98 + 13,41 = 78,40."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede QUANTO TIAGO PAGOU. Félix: 5x + 3y + z = 77,80. Mateus: x + 5y + z = 79,00. Paulo: 2x + y + 3z = 63,60. Mateus − Félix: −4x + 2y = 1,20 → y = 2x + 0,60. Substituindo em Paulo: x = 5,69, y = 11,98, z = 13,41. Tiago: 3 × 5,69 + 4 × 11,98 + 13,41 = 17,07 + 47,92 + 13,41 = 78,40.",
            "porquePorAlternativa": {
              "a": "Errada — R$ 80,80 sairia se Félix tivesse pago R$ 82,60; ele pagou R$ 77,80",
              "b": "Errada — R$ 79,00 é o que Mateus pagou, não Tiago",
              "c": "Errada — R$ 77,80 é o que {{negrito|Félix}} pagou nesta variante, não Tiago",
              "d": "Errada — R$ 79,40 não sai de nenhuma conta com os preços (5,69; 11,98; 13,41)",
              "e": "Certa — 17,07 + 47,92 + 13,41 = 78,40."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 23,
    "titulo": "Matemática — Regra de três composta",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Regra de três composta: ache a produção de UMA unidade em UMA hora (a taxa unitária) e só depois multiplique pela nova quantidade de unidades, horas e dias",
        "texto": "Exemplo trabalhado (o da Q45): 13 máquinas, 5 h/dia, 7 dias → 22.295 parafusos. Taxa por máquina-hora: {{negrito|22.295 ÷ (13 × 5 × 7) = 22.295 ÷ 455 = 49 parafusos por máquina-hora}}. Restam 61.103 − 22.295 = {{negrito|38.808 parafusos}}. Com 9 máquinas, 8 h/dia: produção diária = {{negrito|49 × 9 × 8 = 3.528 parafusos/dia}}. Dias restantes: {{negrito|38.808 ÷ 3.528 = 11 dias}}."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "O mesmo caminho vale com dias e horas trocados: primeiro a taxa, depois o restante, depois os dias",
        "texto": "Exemplo trabalhado (o da Q46): 3 máquinas, 6 h/dia, 4 dias → 3.240 peças. Taxa: {{negrito|3.240 ÷ (3 × 6 × 4) = 3.240 ÷ 72 = 45 peças por máquina-hora}}. Restam 8.280 − 3.240 = {{negrito|5.040 peças}}. Com 2 máquinas, 8 h/dia: {{negrito|45 × 2 × 8 = 720 peças/dia}}. Dias restantes: {{negrito|5.040 ÷ 720 = 7 dias}}. Total: {{negrito|4 + 7 = 11 dias}}.",
        "chaves": "{{negrito|taxa unitária = produção ÷ (máquinas × horas × dias)}}; {{negrito|produção diária nova = taxa × máquinas novas × horas novas}}; {{negrito|dias restantes = restante ÷ produção diária}}; {{negrito|o total de dias é a soma das duas etapas}}; distrator: usar o total do pedido em vez do restante, ou esquecer de somar os dias da primeira etapa."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Ache a taxa de uma máquina em uma hora primeiro, dias restantes é o restante dividido pela produção diária e o total de dias soma as duas etapas."
      }
    ],
    "insight": "Se cobrou regra de três com máquinas, horas e dias → {{negrito|ache a taxa por máquina-hora primeiro}}; nunca monte a proporção com o total sem descontar o que já foi produzido. Como descobrir: leia o comando primeiro — ele pergunta {{negrito|os dias restantes}} ou {{negrito|o total de dias}} (Q46 pede o total: 4 + 7 = 11; Q45 pede só os dias a mais: 11). {{negrito|A pegadinha da Q45:}} a (a) 13 dias é o que sairia se o pedido fosse de 68.159 parafusos. {{negrito|A pegadinha da Q46:}} a (a) 7 é o número de dias da {{negrito|segunda}} etapa — o comando pede o total (4 + 7 = 11).",
    "questoes": [
      {
        "id": "Q45",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q74 — Qconcursos Q3252542; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q45",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Uma fábrica de elementos de fixação produz parafusos de alta qualidade. Essa fábrica recebeu um pedido de 61 103 parafusos iguais. A fábrica dispõe de 13 máquinas iguais para essa produção e utilizou-as na produção de 22 295 desses parafusos em 7 dias, trabalhando 5 horas por dia. Após essa etapa de produção, 4 dessas máquinas apresentaram defeito e foram utilizadas apenas as restantes para a finalização do pedido. Por conta da diminuição das máquinas disponíveis, o trabalho continuou com uma operação de 8 horas por dia.\nDessa maneira a produção desse pedido foi completada em mais",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13 dias.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "7 dias.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9 dias.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "10 dias.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11 dias.",
                "correta": true,
                "glosa": "restam 38.808 parafusos a 3.528 por dia."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede em quantos dias A MAIS o pedido foi completado — primeiro ache a taxa por máquina-hora. Taxa: 22.295 ÷ (13 × 5 × 7) = 22.295 ÷ 455 = 49 parafusos por máquina-hora. Restam 61.103 − 22.295 = 38.808. Com 9 máquinas, 8 h/dia: 49 × 9 × 8 = 3.528/dia. Dias: 38.808 ÷ 3.528 = 11.",
            "porquePorAlternativa": {
              "a": "Errada — 13 dias sairiam se o pedido fosse de 68.159 parafusos (restariam 45.864); o pedido é de 61.103",
              "b": "Errada — 7 dias é o número de dias da {{negrito|primeira}} etapa, não da segunda",
              "c": "Errada — 9 dias sairiam se o pedido fosse de 54.047 parafusos (restariam 31.752); o pedido é de 61.103",
              "d": "Errada — 10 dias exigiriam 35.280 parafusos restantes; restam 38.808",
              "e": "Certa — 38.808 ÷ 3.528 = 11."
            }
          },
          {
            "id": "Q45-a",
            "rotulo": "Variante a)",
            "tipo": "variante",
            "enunciado": "Uma fábrica de elementos de fixação produz parafusos de alta qualidade. Essa fábrica recebeu um pedido de {{negrito|68 159}} parafusos iguais. A fábrica dispõe de 13 máquinas iguais para essa produção e utilizou-as na produção de 22 295 desses parafusos em 7 dias, trabalhando 5 horas por dia. Após essa etapa de produção, 4 dessas máquinas apresentaram defeito e foram utilizadas apenas as restantes para a finalização do pedido. Por conta da diminuição das máquinas disponíveis, o trabalho continuou com uma operação de 8 horas por dia.\nDessa maneira a produção desse pedido foi completada em mais",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13 dias.",
                "correta": true,
                "glosa": "restam 45.864 parafusos a 3.528 por dia."
              },
              {
                "letra": "b",
                "texto": "7 dias.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9 dias.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "10 dias.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11 dias.",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede em quantos dias A MAIS o pedido foi completado. Taxa: 22.295 ÷ 455 = 49 parafusos por máquina-hora. Restam 68.159 − 22.295 = 45.864. Com 9 máquinas, 8 h/dia: 49 × 9 × 8 = 3.528/dia. Dias: 45.864 ÷ 3.528 = 13.",
            "porquePorAlternativa": {
              "a": "Certa — 45.864 ÷ 3.528 = 13",
              "b": "Errada — 7 dias é o número de dias da primeira etapa",
              "c": "Errada — 9 dias sairiam se o pedido fosse de 54.047 parafusos; o pedido é de 68.159",
              "d": "Errada — 10 dias exigiriam 35.280 parafusos restantes; restam 45.864",
              "e": "Errada — 11 dias era a resposta da questão original (pedido de 61.103); aqui o pedido é de 68.159."
            }
          },
          {
            "id": "Q45-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Uma fábrica de elementos de fixação produz parafusos de alta qualidade. Essa fábrica recebeu um pedido de {{negrito|54 047}} parafusos iguais. A fábrica dispõe de 13 máquinas iguais para essa produção e utilizou-as na produção de 22 295 desses parafusos em 7 dias, trabalhando 5 horas por dia. Após essa etapa de produção, 4 dessas máquinas apresentaram defeito e foram utilizadas apenas as restantes para a finalização do pedido. Por conta da diminuição das máquinas disponíveis, o trabalho continuou com uma operação de 8 horas por dia.\nDessa maneira a produção desse pedido foi completada em mais",
            "alternativas": [
              {
                "letra": "a",
                "texto": "13 dias.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "7 dias.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9 dias.",
                "correta": true,
                "glosa": "restam 31.752 parafusos a 3.528 por dia."
              },
              {
                "letra": "d",
                "texto": "10 dias.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11 dias.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede em quantos dias A MAIS o pedido foi completado. Taxa: 22.295 ÷ 455 = 49 parafusos por máquina-hora. Restam 54.047 − 22.295 = 31.752. Com 9 máquinas, 8 h/dia: 49 × 9 × 8 = 3.528/dia. Dias: 31.752 ÷ 3.528 = 9.",
            "porquePorAlternativa": {
              "a": "Errada — 13 dias sairiam se o pedido fosse de 68.159 parafusos; o pedido é de 54.047",
              "b": "Errada — 7 dias é o número de dias da primeira etapa",
              "c": "Certa — 31.752 ÷ 3.528 = 9",
              "d": "Errada — 10 dias exigiriam 35.280 parafusos restantes; restam 31.752",
              "e": "Errada — 11 dias era a resposta da questão original (pedido de 61.103); aqui o pedido é de 54.047."
            }
          }
        ]
      },
      {
        "id": "Q46",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Paulínia, Analista de Procuradoria, Q16 — Qconcursos Q3775141; gabarito original: E — Mesma banca, outros cargos",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q46",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Uma fábrica de peças automotivas aceitou um pedido para produzir 8.280 unidades de uma determinada peça. Durante 4 dias, 3 máquinas iguais, todas com a mesma produção por hora, funcionando 6 horas por dia, produziram 3.240 dessas peças. Para os dias seguintes, apenas 2 dessas máquinas, com a mesma produção por hora dos dias anteriores, estariam disponíveis e poderiam funcionar 8 horas por dia. No total, o pedido foi produzido com um número de dias trabalhados igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "7.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "8.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "10.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11.",
                "correta": true,
                "glosa": "4 dias da 1.ª etapa + 7 dias da 2.ª etapa."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o TOTAL de dias trabalhados — some as duas etapas. Taxa: 3.240 ÷ (3 × 6 × 4) = 3.240 ÷ 72 = 45 peças por máquina-hora. Restam 8.280 − 3.240 = 5.040. Com 2 máquinas, 8 h/dia: 45 × 2 × 8 = 720/dia. Dias restantes: 5.040 ÷ 720 = 7. Total: 4 + 7 = 11.",
            "porquePorAlternativa": {
              "a": "Errada — 7 é o número de dias da {{negrito|segunda}} etapa, não o total",
              "b": "Errada — 8 dias exigiriam 5 dias na segunda etapa (3.600 peças restantes); restam 5.040",
              "c": "Errada — 9 dias sairiam se o pedido fosse de 6.840 unidades (5 dias na segunda etapa); o pedido é de 8.280",
              "d": "Errada — 10 dias sairiam se o pedido fosse de 7.560 unidades (6 dias na segunda etapa); o pedido é de 8.280",
              "e": "Certa — 4 + 7 = 11."
            }
          },
          {
            "id": "Q46-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Uma fábrica de peças automotivas aceitou um pedido para produzir {{negrito|7.560}} unidades de uma determinada peça. Durante 4 dias, 3 máquinas iguais, todas com a mesma produção por hora, funcionando 6 horas por dia, produziram 3.240 dessas peças. Para os dias seguintes, apenas 2 dessas máquinas, com a mesma produção por hora dos dias anteriores, estariam disponíveis e poderiam funcionar 8 horas por dia. No total, o pedido foi produzido com um número de dias trabalhados igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "7.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "8.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "10.",
                "correta": true,
                "glosa": "4 dias da 1.ª etapa + 6 dias da 2.ª etapa."
              },
              {
                "letra": "e",
                "texto": "11.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede o TOTAL de dias trabalhados. Taxa: 3.240 ÷ 72 = 45 peças por máquina-hora. Restam 7.560 − 3.240 = 4.320. Com 2 máquinas, 8 h/dia: 45 × 2 × 8 = 720/dia. Dias restantes: 4.320 ÷ 720 = 6. Total: 4 + 6 = 10.",
            "porquePorAlternativa": {
              "a": "Errada — 7 é o número de dias da segunda etapa da questão original; aqui são 6",
              "b": "Errada — 8 dias exigiriam 4 dias na segunda etapa (2.880 peças restantes); restam 4.320",
              "c": "Errada — 9 dias sairiam se o pedido fosse de 6.840 unidades (5 dias na segunda etapa); o pedido é de 7.560",
              "d": "Certa — 4 + 6 = 10",
              "e": "Errada — 11 era o total da questão original (pedido de 8.280); aqui o pedido é de 7.560."
            }
          },
          {
            "id": "Q46-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Uma fábrica de peças automotivas aceitou um pedido para produzir {{negrito|6.840}} unidades de uma determinada peça. Durante 4 dias, 3 máquinas iguais, todas com a mesma produção por hora, funcionando 6 horas por dia, produziram 3.240 dessas peças. Para os dias seguintes, apenas 2 dessas máquinas, com a mesma produção por hora dos dias anteriores, estariam disponíveis e poderiam funcionar 8 horas por dia. No total, o pedido foi produzido com um número de dias trabalhados igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "7.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "8.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "9.",
                "correta": true,
                "glosa": "4 dias da 1.ª etapa + 5 dias da 2.ª etapa."
              },
              {
                "letra": "d",
                "texto": "10.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "11.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede o TOTAL de dias trabalhados. Taxa: 3.240 ÷ 72 = 45 peças por máquina-hora. Restam 6.840 − 3.240 = 3.600. Com 2 máquinas, 8 h/dia: 45 × 2 × 8 = 720/dia. Dias restantes: 3.600 ÷ 720 = 5. Total: 4 + 5 = 9.",
            "porquePorAlternativa": {
              "a": "Errada — 7 é o número de dias da segunda etapa da questão original; aqui são 5",
              "b": "Errada — 8 dias exigiriam 4 dias na segunda etapa (2.880 peças restantes); restam 3.600",
              "c": "Certa — 4 + 5 = 9",
              "d": "Errada — 10 dias sairiam se o pedido fosse de 7.560 unidades (6 dias na segunda etapa); o pedido é de 6.840",
              "e": "Errada — 11 era o total da questão original (pedido de 8.280); aqui o pedido é de 6.840."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 24,
    "titulo": "Matemática — MMC e múltiplos",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Coincidência é MMC: dois eventos que se repetem a cada a e b minutos coincidem a cada MMC(a, b) minutos. Para contar \"apenas\" um par, subtraia as vezes em que todos coincidem juntos",
        "texto": "Exemplo trabalhado (o da Q48): Jane volta a cada 4 min, Luciana a cada 5 min, Marcos a cada 2 min, Nelson a cada 3 min. Jane e Luciana coincidem a cada {{negrito|MMC(4, 5) = 20 min}}; Marcos e Nelson, a cada {{negrito|MMC(2, 3) = 6 min}}; os quatro juntos, a cada {{negrito|MMC(4, 5, 2, 3) = 60 min}}. Em 121 min: Jane e Luciana coincidem {{negrito|121 ÷ 20 = 6 vezes}} (20, 40, 60, 80, 100, 120); Marcos e Nelson, {{negrito|121 ÷ 6 = 20 vezes}}; os quatro juntos, {{negrito|121 ÷ 60 = 2 vezes}} (60 e 120). \"Apenas\" Jane e Luciana: {{negrito|6 − 2 = 4}}; \"apenas\" Marcos e Nelson: {{negrito|20 − 2 = 18}}. X + Y = {{negrito|4 + 18 = 22}}."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Quando a cor (ou o estado) muda nos múltiplos e persiste até a próxima mudança, o padrão se repete a cada MMC — conte por ciclo, não múltiplo por múltiplo",
        "texto": "Exemplo trabalhado (o da Q47): a cor muda nos múltiplos de 3 (amarela) e de 4 (vermelha); nos múltiplos de 3 {{negrito|e}} de 4 (azul), o padrão se repete a cada {{negrito|MMC(3, 4) = 12 minutos}}. Num ciclo de 12 minutos, a cor é: azul nos minutos 1, 2 e 3 (tempo decorrido 0, 1 e 2); amarela nos minutos 4, 7, 8, 10, 11 e 12 (tempo 3, 6, 7, 9, 10 e 11); vermelha nos minutos 5, 6 e 9 (tempo 4, 5 e 8). Por ciclo: {{negrito|azul 3 min, amarela 6 min, vermelha 3 min}}. Em 163 minutos: 13 ciclos (156 min) + 7 min (tempo 156 a 162: azul, azul, azul, amarela, vermelha, vermelha, amarela). Amarela: 13 × 6 + 2 = {{negrito|80 min}}. Vermelha: 13 × 3 + 2 = {{negrito|41 min}}. Diferença: {{negrito|80 − 41 = 39 min}}.",
        "chaves": "{{negrito|MMC(a, b) é o menor tempo em que os dois coincidem}}; {{negrito|\"apenas A e B\" = coincidências de A e B menos as coincidências de todos}}; {{negrito|contar múltiplos até T é T ÷ a (parte inteira)}}; {{negrito|cor que persiste → o ciclo é o MMC, e cada cor dura até a próxima mudança}}; distrator: contar os múltiplos sem descontar a interseção (Q48: 6 + 20 = 26), ou contar os múltiplos de 3 e de 4 sem a persistência (Q47: 41 − 27 = 14)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Coincidência é MMC, apenas o par é o par menos as vezes em que todos coincidem e cor que persiste se conta por ciclo, não múltiplo por múltiplo."
      }
    ],
    "insight": "Se cobrou coincidência → {{negrito|MMC do par}}; se cobrou \"apenas\" → {{negrito|subtraia as vezes em que todos coincidem}}. Se cobrou cor/estado que persiste → {{negrito|ache o ciclo (MMC) e conte por ciclo}}. Como descobrir: leia o comando primeiro — ele pergunta {{negrito|quantas vezes apenas o par}} (Q48) ou {{negrito|a diferença de minutos}} (Q47). {{negrito|A pegadinha da Q48:}} a (e) 26 é 6 + 20 — as coincidências sem descontar as 2 vezes em que os quatro estão juntos. {{negrito|A pegadinha da Q47:}} contar só os múltiplos (41 amarelos − 27 vermelhos = 14) ignora que a cor {{negrito|persiste}} entre as mudanças — o certo é contar por ciclo de 12 minutos.",
    "questoes": [
      {
        "id": "Q47",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q71 — Qconcursos Q3252539; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q47",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Uma sala possui uma lâmpada que, após ser ligada, alterna entre as cores azul, amarela e vermelha, emitindo ininterruptamente uma mesma cor até que mude para outra. Quando a lâmpada é ligada, a luz emitida é a azul e, a partir desse momento, a cor emitida muda desde o seu acionamento, em minutos, de acordo com o tempo decorrido desde o seu acionamento, respeitando os seguintes critérios:\n• caso o tempo decorrido seja múltiplo de 3 e de 4, a cor emitida é a azul;\n• caso o tempo decorrido seja múltiplo de 3, mas não de 4, a cor emitida é a amarela;\n• caso o tempo decorrido seja múltiplo de 4, mas não de 3, a cor emitida é a vermelha.\nA partir do momento em que a lâmpada é ligada até se completarem 2 horas e 43 minutos, o número de minutos a mais que a lâmpada emitiu a cor amarela em relação ao tempo em que emitiu a cor vermelha é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "38.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "36.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "37.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "40.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "39.",
                "correta": true,
                "glosa": "amarela 80 minutos; vermelha 41 minutos; 80 − 41 = 39."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede QUANTOS MINUTOS A MAIS de amarelo do que de vermelho — a cor persiste até a próxima mudança, então conte por ciclo de 12 minutos (MMC de 3 e 4). Por ciclo: azul 3, amarela 6, vermelha 3. Em 163 min: 13 ciclos + 7 min (amarela +2, vermelha +2). Amarela: 78 + 2 = 80. Vermelha: 39 + 2 = 41. Diferença: 39.",
            "porquePorAlternativa": {
              "a": "Errada — 38 sairia se o período fosse 2h35min (155 min) ou 2h42min (162 min); o período é 2h43min (163 min)",
              "b": "Errada — 36 sairia se o período fosse 2h31min (151 min) ou 2h33min (153 min); o período é 163 min",
              "c": "Errada — 37 sairia se o período fosse 2h32min (152 min); o período é 163 min",
              "d": "Errada — 40 sairia se o período fosse 2h44min (164 min), um minuto a mais; o período é 163 min",
              "e": "Certa — 80 − 41 = 39."
            }
          },
          {
            "id": "Q47-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Uma sala possui uma lâmpada que, após ser ligada, alterna entre as cores azul, amarela e vermelha, emitindo ininterruptamente uma mesma cor até que mude para outra. Quando a lâmpada é ligada, a luz emitida é a azul e, a partir desse momento, a cor emitida muda desde o seu acionamento, em minutos, de acordo com o tempo decorrido desde o seu acionamento, respeitando os seguintes critérios:\n• caso o tempo decorrido seja múltiplo de 3 e de 4, a cor emitida é a azul;\n• caso o tempo decorrido seja múltiplo de 3, mas não de 4, a cor emitida é a amarela;\n• caso o tempo decorrido seja múltiplo de 4, mas não de 3, a cor emitida é a vermelha.\nA partir do momento em que a lâmpada é ligada até se completarem {{negrito|2 horas e 44 minutos}}, o número de minutos a mais que a lâmpada emitiu a cor amarela em relação ao tempo em que emitiu a cor vermelha é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "38.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "36.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "37.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "40.",
                "correta": true,
                "glosa": "amarela 81 minutos; vermelha 41 minutos; 81 − 41 = 40."
              },
              {
                "letra": "e",
                "texto": "39.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede QUANTOS MINUTOS A MAIS de amarelo do que de vermelho. Por ciclo de 12 min: azul 3, amarela 6, vermelha 3. Em 164 min: 13 ciclos + 8 min (tempo 156 a 163: azul, azul, azul, amarela, vermelha, vermelha, amarela, amarela). Amarela: 78 + 3 = 81. Vermelha: 39 + 2 = 41. Diferença: 40.",
            "porquePorAlternativa": {
              "a": "Errada — 38 sairia se o período fosse 2h35min ou 2h42min; o período é 2h44min",
              "b": "Errada — 36 sairia se o período fosse 2h31min ou 2h33min; o período é 164 min",
              "c": "Errada — 37 sairia se o período fosse 2h32min; o período é 164 min",
              "d": "Certa — 81 − 41 = 40",
              "e": "Errada — 39 era a diferença da questão original (2h43min); aqui o período é 2h44min."
            }
          },
          {
            "id": "Q47-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "Uma sala possui uma lâmpada que, após ser ligada, alterna entre as cores azul, amarela e vermelha, emitindo ininterruptamente uma mesma cor até que mude para outra. Quando a lâmpada é ligada, a luz emitida é a azul e, a partir desse momento, a cor emitida muda desde o seu acionamento, em minutos, de acordo com o tempo decorrido desde o seu acionamento, respeitando os seguintes critérios:\n• caso o tempo decorrido seja múltiplo de 3 e de 4, a cor emitida é a azul;\n• caso o tempo decorrido seja múltiplo de 3, mas não de 4, a cor emitida é a amarela;\n• caso o tempo decorrido seja múltiplo de 4, mas não de 3, a cor emitida é a vermelha.\nA partir do momento em que a lâmpada é ligada até se completarem {{negrito|2 horas e 32 minutos}}, o número de minutos a mais que a lâmpada emitiu a cor amarela em relação ao tempo em que emitiu a cor vermelha é:",
            "alternativas": [
              {
                "letra": "a",
                "texto": "38.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "36.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "37.",
                "correta": true,
                "glosa": "amarela 75 minutos; vermelha 38 minutos; 75 − 38 = 37."
              },
              {
                "letra": "d",
                "texto": "40.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "39.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede QUANTOS MINUTOS A MAIS de amarelo do que de vermelho. Por ciclo de 12 min: azul 3, amarela 6, vermelha 3. Em 152 min: 12 ciclos + 8 min (tempo 144 a 151: azul, azul, azul, amarela, vermelha, vermelha, amarela, amarela). Amarela: 72 + 3 = 75. Vermelha: 36 + 2 = 38. Diferença: 37.",
            "porquePorAlternativa": {
              "a": "Errada — 38 sairia se o período fosse 2h35min ou 2h42min; o período é 2h32min",
              "b": "Errada — 36 sairia se o período fosse 2h31min ou 2h33min; o período é 152 min",
              "c": "Certa — 75 − 38 = 37",
              "d": "Errada — 40 sairia se o período fosse 2h44min; o período é 152 min",
              "e": "Errada — 39 era a diferença da questão original (2h43min); aqui o período é 2h32min."
            }
          }
        ]
      },
      {
        "id": "Q48",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, Paulínia, Analista de Procuradoria, Q17 — Qconcursos Q3775142; gabarito original: C — Mesma banca, outros cargos",
        "gabaritoOriginal": "C",
        "versoes": [
          {
            "id": "Q48",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Quatro atletas de corridas longas treinam na mesma pista. O tempo que cada um dos atletas gasta para dar uma volta é: Jane: 4 minutos; Luciana: 5 minutos; Marcos: 2 minutos e Nelson: 3 minutos. Em um certo dia, os quatro atletas partem ao mesmo tempo e do mesmo lugar e realizam um treinamento de 2 horas e 1 minuto. Após o início do treinamento, foram X vezes que apenas Jane e Luciana coincidiram e cruzaram a linha de partida ao mesmo tempo e foram Y vezes que apenas Marcos e Nelson coincidiram e cruzaram a linha de partida ao mesmo tempo. É correto afirmar que X + Y é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "18.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "20.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "22.",
                "correta": true,
                "glosa": "X = 4 (Jane e Luciana, sem os outros dois); Y = 18 (Marcos e Nelson, sem os outros dois); 4 + 18 = 22."
              },
              {
                "letra": "d",
                "texto": "24.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "26.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede X + Y, com X e Y contando {{negrito|apenas}} o par — desconte as vezes em que os quatro coincidem. Jane e Luciana: MMC(4, 5) = 20 min; em 121 min, 6 vezes; os quatro juntos: MMC(4, 5, 2, 3) = 60 min; em 121 min, 2 vezes (60 e 120); X = 6 − 2 = 4. Marcos e Nelson: MMC(2, 3) = 6 min; em 121 min, 20 vezes; Y = 20 − 2 = 18. X + Y = 22.",
            "porquePorAlternativa": {
              "a": "Errada — 18 é o valor de Y sozinho (Marcos e Nelson, apenas); o comando pede X + Y",
              "b": "Errada — 20 é o número de coincidências de Marcos e Nelson {{negrito|sem descontar}} os quatro juntos; o comando pede apenas o par (Y = 18)",
              "c": "Certa — 4 + 18 = 22",
              "d": "Errada — 24 sairia se o treino durasse 2h13min (133 min: X = 4, Y = 20); o treino dura 2h01min",
              "e": "Errada — 26 é 6 + 20, as coincidências dos pares {{negrito|sem descontar}} as 2 vezes em que os quatro estão juntos."
            }
          },
          {
            "id": "Q48-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Quatro atletas de corridas longas treinam na mesma pista. O tempo que cada um dos atletas gasta para dar uma volta é: Jane: 4 minutos; Luciana: 5 minutos; Marcos: 2 minutos e Nelson: 3 minutos. Em um certo dia, os quatro atletas partem ao mesmo tempo e do mesmo lugar e realizam um treinamento de {{negrito|2 horas e 13 minutos}}. Após o início do treinamento, foram X vezes que apenas Jane e Luciana coincidiram e cruzaram a linha de partida ao mesmo tempo e foram Y vezes que apenas Marcos e Nelson coincidiram e cruzaram a linha de partida ao mesmo tempo. É correto afirmar que X + Y é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "18.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "20.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "22.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "24.",
                "correta": true,
                "glosa": "X = 4; Y = 20; 4 + 20 = 24."
              },
              {
                "letra": "e",
                "texto": "26.",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede X + Y, com X e Y contando {{negrito|apenas}} o par. Jane e Luciana: MMC(4, 5) = 20 min; em 133 min, 6 vezes (20, 40, 60, 80, 100, 120); os quatro juntos: MMC = 60 min; em 133 min, 2 vezes (60 e 120); X = 6 − 2 = 4. Marcos e Nelson: MMC(2, 3) = 6 min; em 133 min, 22 vezes; Y = 22 − 2 = 20. X + Y = 24.",
            "porquePorAlternativa": {
              "a": "Errada — 18 não sai de nenhuma conta com treino de 133 min",
              "b": "Errada — 20 é o valor de Y sozinho; o comando pede X + Y",
              "c": "Errada — 22 era o total da questão original (treino de 2h01min); aqui o treino dura 2h13min",
              "d": "Certa — 4 + 20 = 24",
              "e": "Errada — 26 é 6 + 20 sem descontar os quatro juntos no par Jane–Luciana (6 em vez de 4)."
            }
          },
          {
            "id": "Q48-b",
            "rotulo": "Variante b)",
            "tipo": "variante",
            "enunciado": "Quatro atletas de corridas longas treinam na mesma pista. O tempo que cada um dos atletas gasta para dar uma volta é: Jane: 4 minutos; Luciana: 5 minutos; Marcos: 2 minutos e Nelson: 3 minutos. Em um certo dia, os quatro atletas partem ao mesmo tempo e do mesmo lugar e realizam um treinamento de {{negrito|1 hora e 43 minutos}}. Após o início do treinamento, foram X vezes que apenas Jane e Luciana coincidiram e cruzaram a linha de partida ao mesmo tempo e foram Y vezes que apenas Marcos e Nelson coincidiram e cruzaram a linha de partida ao mesmo tempo. É correto afirmar que X + Y é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "18.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "20.",
                "correta": true,
                "glosa": "X = 4; Y = 16; 4 + 16 = 20."
              },
              {
                "letra": "c",
                "texto": "22.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "24.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "26.",
                "correta": false
              }
            ],
            "gabarito": "B",
            "porque": "o comando pede X + Y, com X e Y contando {{negrito|apenas}} o par. Jane e Luciana: MMC(4, 5) = 20 min; em 103 min, 5 vezes (20, 40, 60, 80, 100); os quatro juntos: MMC = 60 min; em 103 min, 1 vez (60); X = 5 − 1 = 4. Marcos e Nelson: MMC(2, 3) = 6 min; em 103 min, 17 vezes; Y = 17 − 1 = 16. X + Y = 20.",
            "porquePorAlternativa": {
              "a": "Errada — 18 não sai de nenhuma conta com treino de 103 min",
              "b": "Certa — 4 + 16 = 20",
              "c": "Errada — 22 era o total da questão original (treino de 2h01min); aqui o treino dura 1h43min",
              "d": "Errada — 24 sairia se o treino durasse 2h13min; o treino dura 1h43min",
              "e": "Errada — 26 é 6 + 20 sem descontar os quatro juntos."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 25,
    "titulo": "Matemática — Geometria: área, perímetro e Pitágoras",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Área do quadrado é lado²; área do triângulo retângulo é (cateto × cateto) ÷ 2; para achar o lado que falta, monte a equação com a diferença dada",
        "texto": "Exemplo trabalhado (o da Q49): BCDE é um quadrado de 2.601 m²: lado = {{negrito|√2.601 = 51 m}}. O triângulo ABE é retângulo em A (AB vertical, AE horizontal), com AB = AE − 21. Área total = área do quadrado + área do triângulo: {{negrito|2.601 + (AB × AE) ÷ 2}}. Como AB × AE = (AE − 21) × AE e o total é 3.141: (AE − 21) × AE = 2 × (3.141 − 2.601) = 1.080. Resolvendo: {{negrito|AE = 45 m, AB = 24 m}} (45 × 24 = 1.080). Área do triângulo = 1.080 ÷ 2 = {{negrito|540 m²}}. Área total = 2.601 + 540 = {{negrito|3.141 m²}}."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Teorema de Pitágoras: hipotenusa² = cateto² + cateto². Se a hipotenusa é uma fração do menor lado, ache o outro cateto pela raiz e calcule a área",
        "texto": "Exemplo trabalhado (o da Q50): triângulo retângulo, maior lado (hipotenusa) = {{negrito|17/8 do menor lado}}. Menor lado = 4 cm: hipotenusa = 4 × 17/8 = {{negrito|8,5 cm}}. Outro cateto = {{negrito|√(8,5² − 4²) = √(72,25 − 16) = √56,25 = 7,5 cm}}. Área = {{negrito|4 × 7,5 ÷ 2 = 15 cm²}}. (Terno 8–15–17 disfarçado: 4, 7,5 e 8,5 são a metade de 8, 15 e 17.)",
        "chaves": "{{negrito|área do quadrado = lado²}}; {{negrito|área do triângulo = base × altura ÷ 2}}; {{negrito|Pitágoras: a² + b² = c²}}; {{negrito|lado do quadrado = √área}}; {{negrito|ternos pitagóricos que a banca usa: (3, 4, 5), (5, 12, 13), (8, 15, 17)}} — se os números fecharem num terno, a raiz é exata; distrator: confundir área com perímetro, ou usar a hipotenusa como se fosse cateto na área."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Quadrado é lado ao quadrado, triângulo é cateto vezes cateto dividido por dois e Pitágoras é hipotenusa ao quadrado igual à soma dos quadrados dos catetos."
      }
    ],
    "insight": "Se cobrou área com um lado faltando → {{negrito|ache o lado pela raiz (quadrado) ou por Pitágoras (triângulo)}} e só depois calcule a área. Se cobrou \"a hipotenusa é uma fração do menor lado\" → {{negrito|multiplique para achar a hipotenusa e use Pitágoras para o outro cateto}}. Como descobrir: leia o comando primeiro — ele pergunta a {{negrito|área total}} (Q49: quadrado + triângulo) ou a {{negrito|área do triângulo}} (Q50). {{negrito|A pegadinha da Q49:}} a (b) 3.638 m² é o total se o triângulo tivesse 1.037 m² — quem soma o produto AB × AE sem dividir por 2 erra. {{negrito|A pegadinha da Q50:}} a (c) 30 é a área se o menor lado fosse 5 cm (terno 5–12–13) — com 4 cm, a área é 15.",
    "questoes": [
      {
        "id": "Q49",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Escrevente Técnico Judiciário — reaplicação, 24/11/2024, Q76 — Qconcursos Q3252544; gabarito original: D",
        "gabaritoOriginal": "D",
        "versoes": [
          {
            "id": "Q49",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "A figura a seguir representa um terreno no qual será construído um depósito. Sabe-se que BCDE é um quadrado de 2 601 m² de área e que a medida de AB é 21 metros menor do que a medida de AE.\n(Figura: A no canto inferior esquerdo, B acima de A, C no canto superior esquerdo, D no canto superior direito, E no canto inferior direito; BCDE é o quadrado e ABE é o triângulo retângulo em A. Fora de escala.)\nDesse modo, é correto afirmar que a área total do terreno é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2 850 m²",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "3 638 m²",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3 257 m²",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "3 141 m²",
                "correta": true,
                "glosa": "quadrado 2.601 m² + triângulo 540 m²."
              },
              {
                "letra": "e",
                "texto": "3 423 m²",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a ÁREA TOTAL do terreno — some a área do quadrado com a do triângulo ABE. Lado do quadrado: √2.601 = 51 m. Triângulo retângulo em A, AB = AE − 21, AB × AE = 1.080 → AE = 45 m, AB = 24 m; área = 45 × 24 ÷ 2 = 540 m². Total: 2.601 + 540 = 3.141 m².",
            "porquePorAlternativa": {
              "a": "Errada — 2.850 m² sairia se o triângulo tivesse 249 m²; ele tem 540 m²",
              "b": "Errada — 3.638 m² exigiriam um triângulo de 1.037 m²; o triângulo tem 540 m² (AB × AE ÷ 2 — quem esquece de dividir por 2 erra)",
              "c": "Errada — 3.257 m² sairia se AB fosse 9 m menor que AE (AB = 32, AE = 41, triângulo 656 m²); a diferença é 21 m",
              "d": "Certa — 2.601 + 540 = 3.141",
              "e": "Errada — 3.423 m² sairia se o quadrado tivesse 2.916 m² de área e AB fosse 13 m menor que AE (triângulo 507 m²); o quadrado tem 2.601 m²."
            }
          },
          {
            "id": "Q49-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "A figura a seguir representa um terreno no qual será construído um depósito. Sabe-se que BCDE é um quadrado de 2 601 m² de área e que a medida de AB é {{negrito|9 metros}} menor do que a medida de AE.\n(Figura: idêntica à da questão original, com AB 9 m menor que AE.)\nDesse modo, é correto afirmar que a área total do terreno é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2 850 m²",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "3 638 m²",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3 257 m²",
                "correta": true,
                "glosa": "quadrado 2.601 m² + triângulo 656 m²."
              },
              {
                "letra": "d",
                "texto": "3 141 m²",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "3 423 m²",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a ÁREA TOTAL do terreno. Lado do quadrado: √2.601 = 51 m. Triângulo retângulo em A, AB = AE − 9, AB × AE = 2 × (3.257 − 2.601) = 1.312 → AE = 41 m, AB = 32 m (41 × 32 = 1.312); área = 1.312 ÷ 2 = 656 m². Total: 2.601 + 656 = 3.257 m².",
            "porquePorAlternativa": {
              "a": "Errada — 2.850 m² sairia se o triângulo tivesse 249 m²; ele tem 656 m²",
              "b": "Errada — 3.638 m² sairia se o triângulo tivesse 1.037 m²; ele tem 656 m²",
              "c": "Certa — 2.601 + 656 = 3.257",
              "d": "Errada — 3.141 m² era o total da questão original (AB 21 m menor que AE); aqui a diferença é 9 m",
              "e": "Errada — 3.423 m² sairia se o quadrado tivesse 2.916 m² e AB fosse 13 m menor que AE; o quadrado tem 2.601 m²."
            }
          },
          {
            "id": "Q49-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "A figura a seguir representa um terreno no qual será construído um depósito. Sabe-se que BCDE é um quadrado de {{negrito|2 916 m²}} de área e que a medida de AB é {{negrito|13 metros}} menor do que a medida de AE.\n(Figura: idêntica à da questão original, com o quadrado de 2.916 m² e AB 13 m menor que AE.)\nDesse modo, é correto afirmar que a área total do terreno é igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "2 850 m²",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "3 638 m²",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "3 257 m²",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "3 141 m²",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "3 423 m²",
                "correta": true,
                "glosa": "quadrado 2.916 m² + triângulo 507 m²."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a ÁREA TOTAL do terreno. Lado do quadrado: √2.916 = 54 m. Triângulo retângulo em A, AB = AE − 13, AB × AE = 2 × (3.423 − 2.916) = 1.014 → AE = 39 m, AB = 26 m (39 × 26 = 1.014); área = 1.014 ÷ 2 = 507 m². Total: 2.916 + 507 = 3.423 m².",
            "porquePorAlternativa": {
              "a": "Errada — 2.850 m² é menor que a área do quadrado sozinho (2.916 m²)",
              "b": "Errada — 3.638 m² sairia se o triângulo tivesse 722 m²; ele tem 507 m²",
              "c": "Errada — 3.257 m² sairia se o quadrado tivesse 2.601 m² e AB fosse 9 m menor que AE; aqui o quadrado tem 2.916 m²",
              "d": "Errada — 3.141 m² era o total da questão original (quadrado 2.601 m², diferença 21 m); aqui o quadrado tem 2.916 m² e a diferença é 13 m",
              "e": "Certa — 2.916 + 507 = 3.423."
            }
          }
        ]
      },
      {
        "id": "Q50",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2023, TJ-SP, Escrevente Técnico Judiciário, 28/05/2023, Q76 — PDF oficial, Versão 3; gabarito original: E",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q50",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "O logotipo de uma repartição pública tem o formato de triângulo retângulo e, para efeito de ampliação ou redução, sabe-se que o maior lado desse logotipo mede 17/8 da medida do menor lado. Em uma propaganda, esse logotipo foi impresso com o menor lado medindo 4 cm e, portanto, a área ocupada, somente com a impressão desse logotipo, em cm², foi de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "23.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "19.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "30.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "26.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "15.",
                "correta": true,
                "glosa": "catetos 4 cm e 7,5 cm; área 4 × 7,5 ÷ 2 = 15 cm²."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a ÁREA do triângulo retângulo — primeiro ache o outro cateto por Pitágoras. Maior lado (hipotenusa) = 4 × 17/8 = 8,5 cm. Outro cateto = √(8,5² − 4²) = √(72,25 − 16) = √56,25 = 7,5 cm. Área = 4 × 7,5 ÷ 2 = 15 cm².",
            "porquePorAlternativa": {
              "a": "Errada — 23 não sai de nenhuma conta com os dados: os catetos são 4 e 7,5",
              "b": "Errada — 19 não sai de nenhuma conta com os dados",
              "c": "Errada — 30 é a área se o menor lado medisse 5 cm (terno 5–12–13: hipotenusa 13, outro cateto 12, área 30); o menor lado mede 4 cm",
              "d": "Errada — 26 não sai de nenhuma conta com os dados: com o menor lado 4 cm, o outro cateto é 7,5 cm e a área é 15 cm²",
              "e": "Certa — 4 × 7,5 ÷ 2 = 15."
            }
          },
          {
            "id": "Q50-c",
            "rotulo": "Variante c)",
            "tipo": "variante",
            "enunciado": "O logotipo de uma repartição pública tem o formato de triângulo retângulo e, para efeito de ampliação ou redução, sabe-se que o maior lado desse logotipo mede {{negrito|13/5}} da medida do menor lado. Em uma propaganda, esse logotipo foi impresso com o menor lado medindo {{negrito|5 cm}} e, portanto, a área ocupada, somente com a impressão desse logotipo, em cm², foi de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "23.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "19.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "30.",
                "correta": true,
                "glosa": "catetos 5 cm e 12 cm; área 5 × 12 ÷ 2 = 30 cm²."
              },
              {
                "letra": "d",
                "texto": "26.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "15.",
                "correta": false
              }
            ],
            "gabarito": "C",
            "porque": "o comando pede a ÁREA do triângulo retângulo. Maior lado (hipotenusa) = 5 × 13/5 = 13 cm. Outro cateto = √(13² − 5²) = √(169 − 25) = √144 = 12 cm. Área = 5 × 12 ÷ 2 = 30 cm².",
            "porquePorAlternativa": {
              "a": "Errada — 23 não sai de nenhuma conta com os dados",
              "b": "Errada — 19 não sai de nenhuma conta com os dados",
              "c": "Certa — 5 × 12 ÷ 2 = 30",
              "d": "Errada — 26 não sai de nenhuma conta com os dados",
              "e": "Errada — 15 era a área da questão original (menor lado 4 cm, hipotenusa 17/8 do menor); aqui o menor lado é 5 cm e a razão é 13/5."
            }
          }
        ]
      }
    ]
  },
  {
    "id": 26,
    "titulo": "Matemática — Juros simples",
    "marca": "AMBOS",
    "bloco": "Bloco 3",
    "materia": "Matemática",
    "leitura": [
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Juros simples: J = C · i · t, sempre sobre o capital inicial; montante M = C + J. Para achar uma taxa desconhecida, isole-a depois de achar os capitais",
        "texto": "Exemplo trabalhado (o da Q51): capital R$ 35.000,00 dividido em duas partes: a maior (x) rende 7% ao ano, a menor (35.000 − x) rende 8% ao ano; em 1 ano, o rendimento total é R$ 2.580,00. Monte: {{negrito|0,07x + 0,08 × (35.000 − x) = 2.580 → 0,07x + 2.800 − 0,08x = 2.580 → −0,01x = −220 → x = 22.000}}. Maior parte: {{negrito|R$ 22.000,00}}; menor parte: {{negrito|R$ 13.000,00}}. Se a menor parte fosse para a aplicação C, o total seria R$ 2.801,00: {{negrito|0,07 × 22.000 + i × 13.000 = 2.801 → 1.540 + 13.000i = 2.801 → 13.000i = 1.261 → i = 0,097 = 9,7% ao ano}}."
      },
      {
        "lei": "Método",
        "artigo": "",
        "titulo": "Desconto simples é o mesmo J = C · i · t, com o desconto no lugar dos juros: D = N · i · n; valor líquido = N − D. Com vários títulos, some os prazos",
        "texto": "Exemplo trabalhado (o da Q52): 26 títulos de R$ 8.000,00, um por mês, vencendo em 30, 60, …, 780 dias (prazos 1 a 26 meses), taxa de desconto 2,5% ao mês. Desconto de cada título: {{negrito|8.000 × 0,025 × n = 200n}}. Desconto total: {{negrito|200 × (1 + 2 + … + 26) = 200 × 351 = R$ 70.200,00}} (soma de 1 a 26: 26 × 27 ÷ 2 = 351). Valor nominal total: {{negrito|26 × 8.000 = R$ 208.000,00}}. Valor líquido: {{negrito|208.000 − 70.200 = R$ 137.800,00}}.",
        "chaves": "{{negrito|juros simples incidem sempre sobre o capital inicial}} (o acréscimo mensal é sempre o mesmo); {{negrito|J = C · i · t}} com {{negrito|i e t na mesma unidade}} (ao ano com anos, ao mês com meses); {{negrito|desconto simples D = N · i · n}}; {{negrito|soma de 1 a n = n(n + 1) ÷ 2}}; distrator: aplicar a taxa sobre o montante (juros compostos), ou descontar sobre o total em vez de título por título (Q52: 2,5% sobre R$ 208.000,00 daria R$ 5.200,00 por mês — errado)."
      },
      {
        "lei": "Frase",
        "artigo": "",
        "titulo": "",
        "texto": "Juros simples é capital vezes taxa vezes tempo sempre sobre o capital inicial, com taxa e tempo na mesma unidade, e desconto simples se faz título por título, nunca sobre o total."
      }
    ],
    "insight": "Se cobrou juros com capital dividido → {{negrito|ache as partes pela equação do rendimento total}} e só depois isole a taxa pedida. Se cobrou desconto de vários títulos → {{negrito|desconte título por título (prazo de cada um)}} e some — nunca desconte o total de uma vez. Como descobrir: leia o comando primeiro — ele pergunta a {{negrito|taxa}} (Q51) ou o {{negrito|valor líquido}} (Q52). {{negrito|A pegadinha da Q51:}} a (b) 10,1% é a taxa se a menor parte fosse R$ 12.500,00 em vez de R$ 13.000,00. {{negrito|A pegadinha da Q52:}} a (d) R$ 138.000,00 é o líquido se o desconto total fosse R$ 70.000,00 (soma dos prazos 350 em vez de 351).",
    "questoes": [
      {
        "id": "Q51",
        "forma": "A",
        "treino": false,
        "fonte": "VUNESP 2024, TJ-SP, Oficial de Justiça, 15/12/2024, Q83 — Qconcursos Q3253611; gabarito original: A",
        "gabaritoOriginal": "A",
        "versoes": [
          {
            "id": "Q51",
            "rotulo": "Forma A",
            "tipo": "original",
            "enunciado": "Um capital de R$ 35.000,00 foi dividido em duas partes, sendo a maior parte investida na aplicação A, com taxa de juros de 7% ao ano, e a menor parte na aplicação B, com taxa de juros de 8% ao ano. Após um ano, o rendimento total dessas duas aplicações foi de R$ 2.580,00 e, se ao invés de ter sido aplicada a menor parte na aplicação B, tivesse sido optado pela aplicação C, cuja taxa de juros não era pré-fixada, o rendimento total das aplicações teria sido de R$ 2.801,00. Nesse período de um ano, a taxa de juros efetivamente paga pelos investidores que escolheram a aplicação C foi igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9,7%",
                "correta": true,
                "glosa": "menor parte R$ 13.000,00; (2.801 − 1.540) ÷ 13.000 = 9,7%."
              },
              {
                "letra": "b",
                "texto": "10,1%",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "10,3%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "9,9%",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "9,5%",
                "correta": false
              }
            ],
            "gabarito": "A",
            "porque": "o comando pede a TAXA da aplicação C — primeiro ache as duas partes do capital. Maior parte = x: 0,07x + 0,08(35.000 − x) = 2.580 → −0,01x = −220 → x = 22.000; menor parte = 13.000. Com C: 0,07 × 22.000 + i × 13.000 = 2.801 → 1.540 + 13.000i = 2.801 → i = 1.261 ÷ 13.000 = 0,097 = 9,7%.",
            "porquePorAlternativa": {
              "a": "Certa — (2.801 − 1.540) ÷ 13.000 = 9,7%",
              "b": "Errada — 10,1% sairia se a menor parte fosse R$ 12.500,00 ((2.801 − 1.540) ÷ 12.500 = 10,09%); a menor parte é R$ 13.000,00",
              "c": "Errada — 10,3% sairia se a menor parte fosse R$ 12.250,00; a menor parte é R$ 13.000,00",
              "d": "Errada — 9,9% sairia se o rendimento total com C fosse R$ 2.827,00 (1.540 + 0,099 × 13.000); o total é R$ 2.801,00",
              "e": "Errada — 9,5% sairia se o rendimento total com C fosse R$ 2.775,00 (1.540 + 0,095 × 13.000); o total é R$ 2.801,00."
            }
          },
          {
            "id": "Q51-d",
            "rotulo": "Variante d)",
            "tipo": "variante",
            "enunciado": "Um capital de R$ 35.000,00 foi dividido em duas partes, sendo a maior parte investida na aplicação A, com taxa de juros de 7% ao ano, e a menor parte na aplicação B, com taxa de juros de 8% ao ano. Após um ano, o rendimento total dessas duas aplicações foi de R$ 2.580,00 e, se ao invés de ter sido aplicada a menor parte na aplicação B, tivesse sido optado pela aplicação C, cuja taxa de juros não era pré-fixada, o rendimento total das aplicações teria sido de {{negrito|R$ 2.827,00}}. Nesse período de um ano, a taxa de juros efetivamente paga pelos investidores que escolheram a aplicação C foi igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9,7%",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "10,1%",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "10,3%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "9,9%",
                "correta": true,
                "glosa": "menor parte R$ 13.000,00; (2.827 − 1.540) ÷ 13.000 = 9,9%."
              },
              {
                "letra": "e",
                "texto": "9,5%",
                "correta": false
              }
            ],
            "gabarito": "D",
            "porque": "o comando pede a TAXA da aplicação C. Maior parte = x: 0,07x + 0,08(35.000 − x) = 2.580 → x = 22.000; menor parte = 13.000. Com C: 1.540 + 13.000i = 2.827 → i = 1.287 ÷ 13.000 = 0,099 = 9,9%.",
            "porquePorAlternativa": {
              "a": "Errada — 9,7% era a taxa da questão original (total com C de R$ 2.801,00); aqui o total é R$ 2.827,00",
              "b": "Errada — 10,1% sairia se a menor parte fosse R$ 12.750,00; a menor parte é R$ 13.000,00",
              "c": "Errada — 10,3% sairia se a menor parte fosse R$ 12.500,00; a menor parte é R$ 13.000,00",
              "d": "Certa — (2.827 − 1.540) ÷ 13.000 = 9,9%",
              "e": "Errada — 9,5% sairia se o rendimento total com C fosse R$ 2.775,00; o total é R$ 2.827,00."
            }
          },
          {
            "id": "Q51-e",
            "rotulo": "Variante e)",
            "tipo": "variante",
            "enunciado": "Um capital de R$ 35.000,00 foi dividido em duas partes, sendo a maior parte investida na aplicação A, com taxa de juros de 7% ao ano, e a menor parte na aplicação B, com taxa de juros de 8% ao ano. Após um ano, o rendimento total dessas duas aplicações foi de R$ 2.580,00 e, se ao invés de ter sido aplicada a menor parte na aplicação B, tivesse sido optado pela aplicação C, cuja taxa de juros não era pré-fixada, o rendimento total das aplicações teria sido de {{negrito|R$ 2.775,00}}. Nesse período de um ano, a taxa de juros efetivamente paga pelos investidores que escolheram a aplicação C foi igual a",
            "alternativas": [
              {
                "letra": "a",
                "texto": "9,7%",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "10,1%",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "10,3%",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "9,9%",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "9,5%",
                "correta": true,
                "glosa": "menor parte R$ 13.000,00; (2.775 − 1.540) ÷ 13.000 = 9,5%."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede a TAXA da aplicação C. Maior parte = x: 0,07x + 0,08(35.000 − x) = 2.580 → x = 22.000; menor parte = 13.000. Com C: 1.540 + 13.000i = 2.775 → i = 1.235 ÷ 13.000 = 0,095 = 9,5%.",
            "porquePorAlternativa": {
              "a": "Errada — 9,7% era a taxa da questão original (total com C de R$ 2.801,00); aqui o total é R$ 2.775,00",
              "b": "Errada — 10,1% sairia se a menor parte fosse R$ 12.228,00; a menor parte é R$ 13.000,00",
              "c": "Errada — 10,3% sairia se a menor parte fosse R$ 12.000,00; a menor parte é R$ 13.000,00",
              "d": "Errada — 9,9% sairia se o rendimento total com C fosse R$ 2.827,00; o total é R$ 2.775,00",
              "e": "Certa — (2.775 − 1.540) ÷ 13.000 = 9,5%."
            }
          }
        ]
      },
      {
        "id": "Q52",
        "forma": "B",
        "treino": false,
        "fonte": "VUNESP 2025, TJ-SP, Contador Judiciário, Q20 — Qconcursos Q3777337; gabarito original: E — Mesma banca, outros cargos",
        "gabaritoOriginal": "E",
        "versoes": [
          {
            "id": "Q52",
            "rotulo": "Forma B",
            "tipo": "original",
            "enunciado": "Uma empresa tem títulos mensais a receber, um a cada mês, no valor unitário de R$ 8.000,00, com o primeiro vencendo em 30 dias, e o último em 780 dias. Ela negociará todos esses títulos em um banco, mediante desconto comercial (desconto simples), com taxa mensal de desconto de 2,5%. O valor líquido que ela receberá na negociação será de",
            "alternativas": [
              {
                "letra": "a",
                "texto": "R$ 137.200,00.",
                "correta": false
              },
              {
                "letra": "b",
                "texto": "R$ 137.400,00.",
                "correta": false
              },
              {
                "letra": "c",
                "texto": "R$ 137.600,00.",
                "correta": false
              },
              {
                "letra": "d",
                "texto": "R$ 138.000,00.",
                "correta": false
              },
              {
                "letra": "e",
                "texto": "R$ 137.800,00.",
                "correta": true,
                "glosa": "nominal R$ 208.000,00 menos desconto total R$ 70.200,00."
              }
            ],
            "gabarito": "E",
            "porque": "o comando pede o VALOR LÍQUIDO — desconte cada título pelo seu prazo e some. São 26 títulos (de 30 a 780 dias, um por mês). Desconto do título de prazo n meses: 8.000 × 0,025 × n = 200n. Desconto total: 200 × (1 + 2 + … + 26) = 200 × 351 = 70.200. Valor nominal: 26 × 8.000 = 208.000. Líquido: 208.000 − 70.200 = 137.800.",
            "porquePorAlternativa": {
              "a": "Errada — R$ 137.200,00 sairia se o desconto total fosse R$ 70.800,00 (soma dos prazos 354); a soma de 1 a 26 é 351",
              "b": "Errada — R$ 137.400,00 sairia se o desconto total fosse R$ 70.600,00 (soma dos prazos 353); a soma é 351",
              "c": "Errada — R$ 137.600,00 sairia se o desconto total fosse R$ 70.400,00 (soma dos prazos 352); a soma é 351",
              "d": "Errada — R$ 138.000,00 sairia se o desconto total fosse R$ 70.000,00 (soma dos prazos 350); a soma é 351",
              "e": "Certa — 208.000 − 70.200 = 137.800."
            }
          }
        ]
      }
    ]
  }
];
