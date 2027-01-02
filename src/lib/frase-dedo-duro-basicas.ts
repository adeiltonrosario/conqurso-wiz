/**
 * Frase do dedo-duro + Dicas do assunto nas Áreas básicas (desenho
 * aprovado pelo dono em 02/01/2027, espelho das Leis): na lei, o
 * artigo tem incisos; na básica, o assunto tem dicas — a lista
 * completa das sub-regras que a banca troca, uma por linha.
 *
 * Só assuntos provados do Top 7 contado VUNESP Escrevente
 * (leis-resumidas.ts, ordenarPorCobranca). Outra banca: lacuna
 * nomeada editável, nada herdado da VUNESP. Padrão da frase dele:
 * nome das palavras do assunto + verbo + número como quantidade +
 * detalhe que decide; (n) onde há "não".
 */

export type DedoDuroAssunto = { frase: string; dicas: string[] };

const normalizar = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** Chave: matéria normalizada → assunto normalizado → frase + dicas. */
export const DEDO_DURO_BASICAS_VUNESP: Record<string, Record<string, DedoDuroAssunto>> = {
  "lingua portuguesa": {
    "interpretacao de textos": {
      frase: "TESEAUTOR defendeu 1 tese depois do mas, o resto é detalhe",
      dicas: [
        "Comando pede a tese: argumenta, concluiu, defende, posiciona, deixa claro — tudo pede a tese do autor",
        "A tese mora depois de mas, ao contrário, embora — conferir nas palavras dele",
        "Alternativa que generaliza o que o texto disse de um caso só: errada",
        "Sentido figurado não é sentido próprio: a troca de um pelo outro denuncia o erro",
        "Ponto de vista do autor primeiro; o número redondo é chute, não leitura",
      ],
    },
    "sintaxe (concordancia, regencia e colocacao)": {
      frase: "SINTAXECRC reescreveu 3 detalhes: concorda, rege, coloca",
      dicas: [
        "Concordância: o verbo concorda com o sujeito; o adjetivo, com o nome",
        "Regência: qual preposição o verbo ou o nome pede",
        "Colocação: onde fica o pronome — antes, no meio ou depois do verbo",
        "Na reescrita a VUNESP troca só 1 detalhe: um número, uma preposição ou a posição do pronome",
        "Frase certa reescrita tem de manter o mesmo sentido e a norma-padrão",
      ],
    },
    "significacao contextual de palavras e expressoes": {
      frase: "SINONIMO trocou 1 palavra pelo sentido do contexto, não do dicionário",
      dicas: [
        "Vale o sentido no contexto: sinônimo, antônimo ou figurado certo daquela frase",
        "A pegadinha troca por palavra parecida com outro sentido",
        "Substituição certa mantém o sentido; mudou o sentido, eliminou",
        "Antônimo é o contrário no texto, não o contrário solto da palavra",
      ],
    },
    "morfologia (classes de palavras)": {
      frase: "CLASSE nomeou 4 classes: pronome, advérbio, numeral e substantivo",
      dicas: [
        "A classe se decide pelo sentido que a palavra imprime na frase",
        "Pronome retoma um referente: ache quem ele retoma antes de julgar",
        "Advérbio modifica verbo, adjetivo ou outro advérbio — não nomeia coisa",
        "Numeral ordinal por extenso: quingentésima é a de número 500",
        "Preposição liga; conjunção liga orações ou termos de mesma função",
      ],
    },
    crase: {
      frase: "CRASEJUNTOU juntou 2 vogais iguais: preposição A com artigo A",
      dicas: [
        "Antes de verbo: nunca tem crase",
        "Antes de palavra masculina: nunca tem crase",
        "Às + hora certa: tem crase — às 14h",
        "A + distância: sem crase — a 10 km",
        "Troca por ao: se couber ao, tem crase; se não couber, não tem",
        "Crase na prova é regência disfarçada: quem pede o a é o verbo ou o nome",
      ],
    },
    "nocoes gerais de compreensao e interpretacao de texto": {
      frase: "IDEIAGERAL resumiu 1 texto inteiro sem prender em detalhe",
      dicas: [
        "Ideia geral é o que o texto afirma como um todo",
        "Alternativa presa a um detalhe do meio não é a ideia geral",
        "Título certo nomeia o assunto inteiro, não um pedaço",
        "Opinião do autor é a dele; a do personagem não vira a do autor",
      ],
    },
    "concordancia verbal e nominal": {
      frase: "CONCORDA concordou 2 vezes: verbo com sujeito, nome com nome",
      dicas: [
        "A pegadinha muda o sujeito de lugar: ache o sujeito antes de julgar o verbo",
        "Faz cinco anos — tempo decorrido, faz não vai ao plural",
        "Nome concorda com o termo a que se refere, não com o vizinho",
        "Voz passiva: o sujeito sofre a ação e o verbo concorda com ele",
      ],
    },
  },
  matematica: {
    "porcentagem e juros simples": {
      frase: "PORCENTODO dividiu 1 todo em 100 partes e cobrou juros simples",
      dicas: [
        "Porcentagem é parte do todo: ache o inteiro antes de calcular",
        "X% menor significa dividir por (1 − X), não subtrair X%",
        "Juros simples: J = C × i × t, sem juros sobre juros",
        "Aumento de X% multiplica por (1 + X); desconto, por (1 − X)",
        "Falar para simplificar: 1,4 = 7/5, e vírgula não é barra — 1,4 não é 1/4",
      ],
    },
    "media aritmetica simples e ponderada": {
      frase: "MEDIASOMA somou 2 notas e dividiu pela quantidade, peso multiplica antes",
      dicas: [
        "Média simples: some tudo e divida pela quantidade",
        "Média ponderada: multiplique cada valor pelo peso, some e divida pela soma dos pesos",
        "Falta para o inteiro: pense o que falta para chegar à média pedida",
        "Peso maior puxa a média para perto dele",
      ],
    },
    "razao e proporcao": {
      frase: "RAZAOCOMPARA comparou 2 grandezas parte com parte, fração é parte com inteiro",
      dicas: [
        "Razão compara parte com parte; fração compara parte com o inteiro",
        "Monte a proporção antes de calcular",
        "Proporção certa mantém a mesma razão dos dois lados",
        "Simplifique falando: divida os dois lados pelo mesmo número",
      ],
    },
    "geometria (pitagoras, area e volume)": {
      frase: "PITAGORAS mediu 3 lados: 3-4-5, 5-12-13 e 8-15-17",
      dicas: [
        "Ternos pitagóricos que a banca usa: 3-4-5, 5-12-13 e 8-15-17",
        "Hipotenusa é o maior lado, oposto ao ângulo reto",
        "Área é superfície (unidade ao quadrado); volume é espaço (ao cubo)",
        "Múltiplo do terno continua terno: 6-8-10 é o 3-4-5 dobrado",
      ],
    },
    "sistema de equacoes do 1º grau": {
      frase: "SISTEMA resolveu 2 incógnitas com 2 equações do enunciado",
      dicas: [
        "Duas incógnitas pedem duas equações",
        "Monte o sistema com os dados do enunciado, sem inventar dado",
        "Isole uma incógnita e substitua na outra, ou some as equações",
        "Confira o sinal ao passar termo de um lado para o outro",
      ],
    },
    "tabelas e graficos": {
      frase: "LEITURA leu 1 dado certo na fonte antes de fazer a conta",
      dicas: [
        "A pegadinha está na leitura, não na conta: leia o dado certo na fonte",
        "Confira linha, coluna, unidade e ano antes de calcular",
        "Total da tabela nem sempre é a soma que a alternativa afirma",
        "Gráfico: o eixo pode não começar do zero — leia a escala",
      ],
    },
    "regra de tres simples e composta": {
      frase: "REGRA3 montou 3 valores conhecidos para achar o quarto",
      dicas: [
        "Direta: uma grandeza sobe, a outra sobe junto",
        "Inversa: uma sobe, a outra desce — inverta a fração",
        "Composta: compare cada grandeza com a que tem a incógnita",
        "Monte a proporção com as grandezas antes de resolver",
      ],
    },
  },
  "nocoes de informatica": {
    "windows e explorador de arquivos": {
      frase: "EXPLORADOR abriu 5 lugares: pastas, área de trabalho, barra, Iniciar e pesquisa",
      dicas: [
        "Vale a configuração padrão do Windows, não a do seu aparelho",
        "Explorador de Arquivos organiza pastas e arquivos; biblioteca não é pasta",
        "Barra de tarefas fixa programa; área de trabalho guarda atalho",
        "Pesquisa do Iniciar acha programa pelo nome",
        "Excluir manda para a Lixeira; Shift+Delete apaga sem passar por ela",
      ],
    },
    "excel (formulas, funcoes e planilhas)": {
      frase: "EXCEL leu 1 função de dentro para fora: a interna decide primeiro",
      dicas: [
        "Fórmula começa com = e é avaliada de dentro para fora",
        "SE testa condição; E exige todas verdadeiras; OU exige uma",
        "SOMA soma intervalo; MÉDIA divide pela quantidade de números",
        "$ trava linha ou coluna ao copiar a fórmula",
        "Dois-pontos é intervalo (A1:A5); ponto e vírgula separa argumentos",
      ],
    },
    "word (edicao e formatacao de textos)": {
      frase: "WORD formatou 4 coisas: parágrafo, fonte, tabela e impressão",
      dicas: [
        "A questão mostra a tela e pergunta o botão: leia o grupo da faixa",
        "Fonte muda a letra; parágrafo muda alinhamento, recuo e espaçamento",
        "Tabela no Word se insere e se formata na guia própria dela",
        "Caixa de texto flutua sobre a página; não segue o fluxo do parágrafo",
        "Impressão: confira páginas, cópias e orientação antes de mandar",
      ],
    },
    "internet e url": {
      frase: "URL decompôs 3 partes: protocolo, domínio e caminho",
      dicas: [
        "URL se decompõe: protocolo, domínio e caminho",
        "https é o protocolo seguro; http, sem a camada de segurança",
        "Busca com aspas acha a frase exata",
        "Domínio é o endereço do site; o caminho vem depois da barra",
      ],
    },
    "correio eletronico (envio, anexos, cc/cco, spam)": {
      frase: "EMAIL copiou 2 cópias: Cc todos veem, Cco ninguém vê",
      dicas: [
        "Cc: todos os destinatários veem quem recebeu cópia",
        "Cco: ninguém vê quem recebeu cópia oculta",
        "Anexar é prender arquivo; retransmitir é mandar a mensagem adiante",
        "Spam é a caixa do lixo eletrônico; remetente desconhecido com anexo é risco",
        "Responder a todos inclui Cc; responder inclui só o remetente",
      ],
    },
    "ms teams (chats, reunioes e equipes)": {
      frase: "TEAMS reuniu 4 lugares: canais, equipes, chats e reuniões",
      dicas: [
        "Equipe guarda canais; canal guarda conversa do assunto",
        "Chat é conversa direta; reunião é encontro com hora marcada",
        "Versão gratuita: número de participantes cobrado é 100",
        "Arquivo da equipe fica na aba Arquivos do canal",
      ],
    },
    "onedrive (armazenamento e compartilhamento)": {
      frase: "ONEDRIVE guardou 1 arquivo na nuvem e compartilhou o link",
      dicas: [
        "OneDrive armazena na nuvem e sincroniza com o aparelho",
        "Compartilhar por link não é anexar: quem tem o link abre o arquivo",
        "Permissão de edição é diferente de só visualizar",
        "Arquivo excluído vai para a Lixeira do OneDrive antes de sumir",
      ],
    },
  },
  "raciocinio logico": {
    "deducao e estruturas logicas": {
      frase: "DEDUCAO concluiu só 1 coisa: a que segue com certeza das premissas",
      dicas: [
        "Só vale o que segue com certeza das premissas dadas",
        "A pegadinha conclui o que não foi dito",
        "Todo A é B não diz que todo B é A",
        "Se a conclusão pode falhar num caso possível, não é dedução",
      ],
    },
    "sequencias numericas e figurais": {
      frase: "SEQUENCIA repetiu blocos de 3: 1,2,3 depois 6,7,8",
      dicas: [
        "Procure o padrão em blocos: a VUNESP repete blocos de 3",
        "Exemplo da banca: 1,2,3 / 6,7,8 / 21,22,23 / 66,67,68",
        "Veja o salto entre blocos antes do salto dentro do bloco",
        "Sequência figural: conte lados, giros e o que entra e sai",
      ],
    },
    "negacao e equivalencia": {
      frase: "NEGATODO negou 1 todo e virou algum não",
      dicas: [
        "Todo → algum não",
        "Nenhum → algum",
        "E → vira ou, negando os dois lados",
        "Se... então: negação mantém o primeiro e nega o segundo — A e não B",
        "Equivalência do se... então é a contrapositiva: se não B, então não A",
      ],
    },
    "diagramas logicos e conjuntos": {
      frase: "DIAGRAMA desenhou 2 grupos e tirou a interseção da soma",
      dicas: [
        "Desenhe os grupos antes de contar",
        "Inclusão-exclusão: some os grupos e tire a interseção",
        "Quem está nos dois grupos conta uma vez só no total",
        "Todo A dentro de B não põe todo B dentro de A",
      ],
    },
    "orientacao espacial e temporal": {
      frase: "ORIENTACAO contou 2 coisas: posição relativa e sequência de datas",
      dicas: [
        "Posição relativa depende do ponto de vista de quem olha",
        "Esquerda e direita trocam quando a pessoa vira de frente",
        "Data: conte os dias incluindo ou excluindo o primeiro, como o comando pede",
        "Sequência de eventos: monte a linha do tempo antes de julgar",
      ],
    },
  },
  atualidades: {
    internacional: {
      frase: "INTERNACIONAL leu 1 tese do órgão, não a manchete do fato",
      dicas: [
        "Segundo a OMS, a Anvisa, o STF: cobra a tese do órgão citado",
        "A alternativa errada troca um detalhe: lugar, data, número ou órgão",
        "A resposta está no próprio texto da questão",
        "Fato internacional recente: confira país e ano no enunciado",
      ],
    },
    "politica nacional e judiciario": {
      frase: "POLITICA trocou 1 detalhe no fim da alternativa: lugar, data, número, órgão",
      dicas: [
        "A resposta está no próprio texto da questão",
        "A errada troca um detalhe: lugar, data, número ou órgão",
        "Espelho do erro: detalhe no começo, meio ou fim denuncia a troca",
        "Quem decidiu importa: STF, Congresso e Governo não são o mesmo órgão",
      ],
    },
    saude: {
      frase: "SAUDE decidiu por 3 detalhes: doença, data e órgão",
      dicas: [
        "Campanhas, epidemias e decisões de órgãos de saúde",
        "O detalhe decide a certa: doença, data e órgão",
        "Ministério da Saúde, Anvisa e OMS têm papéis diferentes",
        "Número da campanha no texto manda mais que a memória",
      ],
    },
    "ciencia e tecnologia": {
      frase: "CIENCIA lançou 1 fato novo do ano com o dado exato",
      dicas: [
        "O fato novo do ano: satélite, descoberta ou lançamento",
        "O dado exato do texto decide: nome, ano e número",
        "A errada troca o país, a agência ou o ano do fato",
        "Leia o enunciado inteiro antes das alternativas",
      ],
    },
  },
};

/**
 * Frase + dicas conferidas do assunto. Só VUNESP tem conteúdo
 * montado; outra banca devolve null (lacuna nomeada na tela, sem
 * herdar frase de outra banca).
 */
export function dedoDuroAssuntoConferido(
  banca: string,
  materia: string,
  assunto: string,
): DedoDuroAssunto | null {
  if (!normalizar(banca).includes("vunesp")) return null;
  return DEDO_DURO_BASICAS_VUNESP[normalizar(materia)]?.[normalizar(assunto)] ?? null;
}

/** Chave estável da alteração do dono, no mesmo mapa da nuvem. */
export function chaveDedoDuroAssunto(
  banca: string,
  materia: string,
  assunto: string,
  parte: "frase" | "dicas",
): string {
  return `basicas|${normalizar(banca)}|${normalizar(materia)}|${normalizar(assunto)}|${parte}`;
}

/** Contagem para relatório/teste: assuntos com frase e total de dicas. */
export function contagemDedoDuroBasicas(): { assuntos: number; dicas: number } {
  let assuntos = 0;
  let dicas = 0;
  for (const materia of Object.values(DEDO_DURO_BASICAS_VUNESP))
    for (const item of Object.values(materia)) {
      assuntos += 1;
      dicas += item.dicas.length;
    }
  return { assuntos, dicas };
}
