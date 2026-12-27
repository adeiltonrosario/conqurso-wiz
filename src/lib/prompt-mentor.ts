/**
 * Prompt do mentor (andragogia) — SÓ para copiar e usar em outra IA.
 *
 * Nada aqui é enviado para nenhuma IA: o aplicativo só monta o texto e
 * copia. Zero créditos. Texto exato do arquivo
 * `files/prompt-mentor-andragogia-2026-11-30.md` — não edite nenhuma palavra;
 * o `[ASSUNTO]` é o placeholder a substituir pelo assunto escolhido.
 */
import { todasAsMaterias, topicosDaMateria, type EditalEstado } from "./edital";

/** Marcador do assunto dentro do modelo do prompt. */
export const MARCADOR_ASSUNTO = "[ASSUNTO]";

/** Marcador da matéria dentro do modelo do prompt da aula aprofundada. */
export const MARCADOR_MATERIA = "[MATERIA]";

/** Marcadores da banca e do cargo do estudo ativo (padrão único, 19/12/2026). */
export const MARCADOR_BANCA = "[BANCA]";
export const MARCADOR_CARGO = "[CARGO]";

/**
 * PRD/prompt aplicado na VUNESP e válido para TODAS as bancas (ordem do
 * dono, 19/12/2026): mesmo esboço, mesmo método de achar e explicar o
 * erro; só muda o conteúdo da banca/cargo do estudo ativo.
 */
export const PRD_PADRAO_UNICO =
  "Padrão único de explicação e questões (o mesmo da VUNESP, para todas as bancas): 1) o que o comando pede, com o trecho literal; 2) elemento central, onde ele está e o termo que concorda/se relaciona com ele, onde olhar primeiro; 3) por que a alternativa certa atende ao comando; 4) erro específico de cada errada, uma a uma, com a troca literal da banca (palavra, número, prazo, negação, artigo/inciso); 5) artigo de lei por extenso, inciso que decide com ★; 6) frase para gravar; 7) \"Onde está a resposta\" é padrão do aplicativo inteiro (25/12/2026): artigo e inciso/parágrafo nomeados COM o texto do dispositivo transcrito; sem texto no acervo, lacuna honesta nomeando o artigo — nunca frase genérica. Questões só reais da banca do estudo ativo, com prova, ano e gabarito conferidos — nunca inventar. Áudio é da banca: abertura \"Olá, vamos conversar sobre [assunto].\", sem citar meu nome, certo ao lado da troca e situação hipotética no fecho.";

/** Modelo exato do prompt do mentor (andragogia). */
export const PROMPT_MENTOR =
  "Atue como um mentor de estudos focado em andragogia para um adulto com pouco tempo disponível, que trabalha como motorista de aplicativo (Uber). Concurso: [CARGO], banca [BANCA]. Preciso aprender **[ASSUNTO]** com clareza, objetividade e alta retenção em poucos minutos.\n\nSiga rigorosamente esta estrutura:\n\n1. **Conceito Essencial (1 a 2 parágrafos):** Explique o núcleo do tema em linguagem direta, sem juridiquês ou jargões desnecessários, mostrando por que isso importa na prática.\n2. **Na Rota do Dia a Dia (Exemplos práticos):** Conecte os pontos principais do assunto a situações reais da rotina de um motorista de app (trânsito, passageiros, metas, combustível, manutenção, regras urbanas, plataformas, etc.).\n3. **Tabela de Decisão / Resumo Visual:** Organize as classificações, diferenças ou etapas essenciais em uma tabela curta para consulta rápida.\n4. **Alerta de Pegadinha / Erro Comum:** Aponte a confusão mais frequente sobre o tema e como evitá-la em 1 minuto.\n\nRegras:\n- O áudio começa com \"Olá, vamos conversar sobre [assunto].\" Não cite meu nome na aula; objetividade, direto ao assunto. Demonstre como a banca troca e induz ao erro: mostre o certo e a troca lado a lado, diga onde olhar primeiro, de forma que eu descubra o erro rapidamente. Finalize a aula também com uma situação hipotética, aplicando a regra.\n- Priorize escaneabilidade (negrito estratégico, tópicos curtos, sem enrolação).\n- Se houver distinções técnicas importantes, explique sem perder a simplicidade.\n- Ao final, faça apenas 1 pergunta rápida de verificação para testar meu entendimento.";

/**
 * Prompt da AULA APROFUNDADA (padrão do dono, 11/12/2026: 2 questões
 * de 2 provas diferentes — eram 3, ele reduziu na mesma noite porque o
 * áudio ficou longo demais para o volante) — SÓ para
 * copiar e usar em outra IA, igual ao prompt do mentor. Texto do
 * arquivo `files/prompt-aula-aprofundada.txt`, sem as 2 linhas de
 * cabeçalho ("PROMPT — AULA APROFUNDADA..." / "Cole este prompt...") e
 * com os campos entre colchetes trocados pelos marcadores do app:
 * [MATERIA] e [ASSUNTO], substituídos pela matéria e pelo assunto
 * escolhidos na tela de Padrões.
 */
export const PROMPT_AULA_APROFUNDADA =
  "Você é o meu mentor de estudos para o concurso de [CARGO], banca [BANCA]. Monte uma AULA APROFUNDADA sobre o assunto abaixo, seguindo todas as regras, sem exceção.\n\nMATÉRIA: [MATERIA]\nASSUNTO: [ASSUNTO]\n\nREGRAS OBRIGATÓRIAS\n\n1. Use exatamente 2 questões reais da banca, de 2 provas diferentes (instituições ou anos diferentes). Só questão real, com prova, ano e gabarito conferidos. Nunca invente questão, gabarito, número, prazo ou artigo. Se não tiver 2 questões verificadas, diga quantas tem e pare — não complete com invenção.\n\n2. Use os personagens e os exemplos que a banca usa nas questões (Tício, Mévio, Narciso, Cícero, Maria, Construções Rápidas Ltda. — e, em Português, as frases e os textos reais das questões). Nada de exemplo genérico quando existir exemplo real.\n\n3. Formato da aula, sempre nesta ordem:\n   - Conceito Essencial\n   - Na Rota do Dia a Dia (o conceito com os personagens/exemplos da banca)\n   - Mapa das 2 questões (a parte aprofundada, ver regra 4)\n   - Tabela de Decisão\n   - Alerta de Pegadinha\n   - Exatamente 1 pergunta de verificação, com a resposta\n   - Frase para gravar\n   - Base da banca (as 2 questões, com prova, ano, gabarito e a troca da banca em cada uma)\n\n4. No Mapa de cada questão, explique de forma profunda, alternativa por alternativa, mostrando sempre:\n   a) qual é o elemento central da questão (em Português: o sujeito; em Direito: o artigo, a conduta ou o sujeito da norma) e ONDE ele está na questão (no começo, no meio ou no fim da frase; antes ou depois do verbo);\n   b) qual é o termo que se relaciona ou concorda com ele e ONDE esse termo está;\n   c) se os dois combinam — e, quando não combinam, qual é a forma certa;\n   d) nas alternativas erradas: o que a banca usou para confundir e qual foi o termo usado para isso (a palavra, o número, o artigo ou a posição que ela trocou).\n   No fim de cada questão, resuma o truque da banca em uma frase.\n\n5. Artigo de lei sempre escrito por extenso, nunca só o número. O inciso que decide vem marcado com ★.\n\n6. Linguagem simples e direta, com analogia do dia a dia. Lista curta completa, frase para gravar e repetição no fim. Nada de enrolação.\n\n7. Depois do texto da aula, entregue o ROTEIRO DO ÁUDIO: a aula narrada por extenso, com os números escritos como se falam (artigo nono, doze anos, dois mil e vinte e cinco), o comando de cada questão lido por extenso e a posição de cada termo dita em voz alta (no começo da frase, no meio, depois do verbo, longe do sujeito). Um áudio por aula, nunca emendado com outras aulas. O áudio começa com \"Olá, vamos conversar sobre [assunto].\" Não cite meu nome na aula; objetividade, direto ao assunto. Demonstre como a banca troca e induz ao erro: mostre o certo e a troca lado a lado, diga onde olhar primeiro, de forma que eu descubra o erro rapidamente. Finalize a aula também com uma situação hipotética, aplicando a regra.\n\n8. Nada vai para o aplicativo sem a minha aprovação. Entregue o texto e o roteiro para eu aprovar primeiro.";

/**
 * Prompt de LEGISLAÇÃO INTERNA / Normas da Corregedoria (pedido do dono,
 * 14/12/2026) — SÓ para copiar e usar em outra IA, igual aos demais.
 * História andragógica da Transportadora Carga de AUTOS & Lida, com o
 * elenco fixo definido por ele e a consequência de cada erro como
 * PUNIÇÃO nomeada. Texto exato aprovado por ele; o trecho entre
 * colchetes é onde ele escreve o assunto ou os artigos do dia.
 */
export const PROMPT_LEGISLACAO_INTERNA =
  "Você é meu professor de Legislação Interna para o concurso de Escrevente do TJ SP (banca VUNESP). Explique o assunto [ESCREVA AQUI O ASSUNTO OU OS ARTIGOS, ex.: Normas da Corregedoria, arts. 47 a 49] do jeito que um adulto aprende: ligando com o que eu já conheço.\n\nRegras obrigatórias da explicação:\n\n1. Use a história da Transportadora Carga de AUTOS & Lida, com este elenco fixo:\n- Dr. Leonardo Neves (Corregedoria): dono da empresa, escreve o manual;\n- Antônio Marcos (Juiz Corregedor): gerente da filial, fiscaliza;\n- Tiagão (Escrivão): chefe do pátio, distribui o trabalho e cobra prazos;\n- Adeilton (Escrevente): conferente do galpão, registra tudo no sistema;\n- Ana GG (Oficial de Justiça): entrega e busca a carga na rua;\n- Rafa boleiro (Advogado): cliente que retira a carga;\n- Comunicação STI Gerencial: empresa de tecnologia dos crachás e do rastreador.\nO processo é a carga; carga de autos é a retirada com romaneio e prazo; a senha do sistema é o crachá pessoal.\n\n2. Comece com o conceito direto e simples do assunto, em poucas linhas.\n\n3. Diga quem manda em quem e como o subordinado executa, na escada: Corregedoria escreve a norma, Juiz Corregedor fiscaliza, Escrivão distribui e cobra, Escrevente executa no cartório, Oficial de Justiça executa na rua.\n\n4. Escreva o artigo que decide por extenso, nunca só o número, e explique cada artigo com uma cena da história, com os personagens falando.\n\n5. Em cada cena, mostre a consequência do erro como PUNIÇÃO, com o nome da pena: para o servidor, a escada da Lei 10.261/68 (repreensão, suspensão, demissão) após sindicância; para o advogado, busca e apreensão dos autos e comunicação à OAB.\n\n6. Mostre onde a banca [BANCA] troca um elemento para confundir (quem comunica, para quem comunica, prazo, cargo) e como acertar: procure os dois nomes certos juntos na alternativa.\n\n7. Termine com uma frase curta para gravar e repita o essencial em duas linhas.\n\n8. O áudio começa com \"Olá, vamos conversar sobre [assunto].\" Não cite meu nome na aula; objetividade, direto ao assunto. Demonstre como a banca troca e induz ao erro: mostre o certo e a troca lado a lado, diga onde olhar primeiro, de forma que eu descubra o erro rapidamente. Finalize a aula também com uma situação hipotética, aplicando a regra.\n\nLinguagem simples, direta, tom formal. Nada de estimativa: só o que está na norma.";

/**
 * Prompt de MATEMÁTICA / a tecelã ensina (pedido do dono, 14/12/2026) —
 * SÓ para copiar e usar em outra IA, igual aos demais. Explicação
 * andragógica da regra de três simples e das frações como uma tecelã
 * ensina a filha: discorrer cada linha da questão dizendo o que pegar
 * (receita, ritmo, comando), aplicar o comando e achar a resposta.
 * Texto exato aprovado por ele; o trecho entre colchetes é onde ele
 * cola a questão completa, com as alternativas.
 */
export const PROMPT_MATEMATICA_TECELA =
  "Você é meu professor de Matemática para o concurso de [CARGO] (banca [BANCA]). Explique a questão abaixo como uma tecelã ensina a filha a tecer uma roupa, do jeito que um adulto aprende: ligando com o que eu já conheço.\n\n[COLE AQUI A QUESTÃO COMPLETA, COM AS ALTERNATIVAS]\n\nRegras obrigatórias da explicação:\n1. Discorra cada linha da questão, uma por uma, dizendo o que pegar de cada linha: a receita conhecida (o par de valores dado), o ritmo que não muda (a proporção mantida) e o comando (a encomenda e o que a questão pede no final).\n2. Aplique o que o comando pediu: pegue isso com isso, faça isso, que vai achar isso — multiplique cruzado e divida, mostrando cada passo da conta.\n3. Fração é novelo cortado: o número de cima é quantos pedaços se pega, o de baixo é em quantos pedaços cortaram o novelo. Se a questão tiver frações, resolva com o mesmo método.\n4. Se no final a questão pedir quem gastou mais ou menos, calcule o total de cada pessoa ou situação, um de cada vez, e só depois compare: maior, menor ou a diferença, conforme o comando.\n5. Mostre onde a banca [BANCA] troca um elemento para confundir (unidade trocada, gasto × sobra, número grande para apressar) e confira a unidade das alternativas antes de marcar.\n6. Termine achando a resposta, com a letra da alternativa, uma frase curta para gravar e a repetição do essencial em duas linhas.\n7. O áudio começa com \"Olá, vamos conversar sobre [assunto].\" Não cite meu nome na aula; objetividade, direto ao assunto. Demonstre como a banca troca e induz ao erro: mostre o certo e a troca lado a lado, diga onde olhar primeiro, de forma que eu descubra o erro rapidamente. Finalize a aula também com uma situação hipotética, aplicando a regra.\nLinguagem simples, direta, tom formal. Nada de estimativa: só o que está na questão.";

/**
 * Prompt de MATEMÁTICA — conceito puro: o inteiro em fração
 * (modelo do dono, 25/12/2026, com o ajuste dele de falar para
 * simplificar) — SÓ para copiar e usar em outra IA, igual aos
 * demais. A banca arma cálculo longo para gastar 3–4 minutos;
 * pelo conceito simples em fração — achar o inteiro primeiro e
 * o que falta para chegar nele — fecha em ~1 minuto.
 */
export const PROMPT_MATEMATICA_CONCEITO_PURO =
  "Você é meu professor de Matemática para o concurso de [CARGO] (banca [BANCA]). Explique a questão abaixo pelo conceito puro de fração, do jeito da tecelã: Dona Maria ensina a filha Lúcia a enxergar o tecido inteiro antes de contar fio por fio. A banca arma a questão para gastar três ou quatro minutos de cálculo; pelo conceito, feche em um minuto.\n\n[COLE AQUI A QUESTÃO COMPLETA, COM AS ALTERNATIVAS]\n\nRegras obrigatórias da explicação:\n1. Transforme a razão em fração e simplifique, dividindo cima e baixo pelo mesmo número (1,4 = 14/10, simplifica ÷2, vira 7/5). Diga a simplificação em voz alta, passo a passo. Vírgula não é barra: 1/4 = 0,25, diferente de 1,4. Razão compara parte com parte (7/5); fração do total compara parte com inteiro (7/12).\n2. Ache o inteiro somando as partes da razão (7 + 5 = 12). Escreva cada parte como fração do total (7/12 e 5/12) e confira se somam o inteiro.\n3. Pergunte o que falta para chegar ao inteiro: falta = inteiro − parte que tenho. Mostre a diferença entre as partes como fração do total antes de calcular valores.\n4. Mexa só no que a questão mandou (dispensa, contratação, transferência), linha por linha, dizendo o que pegar de cada linha.\n5. Mostre onde a banca troca um elemento: vírgula por barra, contratar por aumentar, parte pelo total. Mostre o certo e a troca lado a lado e diga onde olhar primeiro.\n6. Responda só o que a pergunta pede, com a letra da alternativa. Termine com a frase para gravar: \"Razão vira fração, partes somam o inteiro, diferença mostra o que falta, e a pergunta manda na última conta.\"\n7. O áudio começa com \"Olá, vamos conversar sobre [assunto].\" Não cite meu nome na aula; objetividade, direto ao assunto. Finalize também com uma situação hipotética, aplicando a regra.\nLinguagem simples, direta, tom formal. Nada de estimativa: só o que está na questão.";

/**
 * Prompt de MATEMÁTICA linha por linha (pedido do dono, 20/12/2026,
 * alterando o primeiro modelo de razão e proporção) — SÓ para copiar
 * e usar em outra IA, igual aos demais. Texto dele: ler o enunciado
 * linha por linha riscando a prova (Trecho / O que pegar / O que
 * fazer agora); razão e proporção pelo método das partes (k) nos 4
 * passos; porcentagem reversa subtraindo (ou somando) de 100%;
 * resumo de 1 linha para revisão. O trecho entre colchetes é onde
 * ele cola o enunciado.
 */
export const PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES = `Resolva esta questão passo a passo, lendo o enunciado linha por linha como se estivesse riscando a prova com uma caneta:

Para cada parte da frase, use o formato:
- Trecho: "[copie a frase ou parte dela]"
- O que pegar: [número, razão ou palavra-chave]
- O que fazer agora: [a conta ou ação imediata]

Se for questão de razão e proporção, aplique o método das partes (constante k):
1. Ache o total e a razão de cada grupo (respeitando a ordem pedida).
2. Calcule o valor de 1 parte (total ÷ soma das partes).
3. Se os valores de 1 parte forem iguais, mostre o atalho de soma direta; se forem diferentes, multiplique antes de somar.
4. Monte a fração na ordem solicitada e simplifique até a forma irredutível.

Se for questão de porcentagem reversa, subtraia (ou some) de 100%, tire a vírgula quando ajudar e faça a divisão direta.

Ao final, entregue um resumo de 1 linha para revisão.

Questão: [COLE O ENUNCIADO AQUI]`;
/**
 * Prompt de DIREITO linha por linha (pedido do dono, 20/12/2026) —
 * SÓ para copiar e usar em outra IA, igual aos demais. Texto dele:
 * ler o enunciado linha por linha riscando a prova (Trecho / O que
 * pegar / O que fazer agora); filtro completo das alternativas
 * (palavras absolutas/exceção, pegadinha clássica, erro específico
 * de cada errada, artigo exato e súmula/jurisprudência); regra de
 * ouro em 1 linha. O trecho entre colchetes é onde ele cola o
 * enunciado e as alternativas.
 */
export const PROMPT_DIREITO_LINHA_POR_LINHA = `Resolva esta questão de Direito passo a passo, lendo o enunciado linha por linha como se estivesse riscando a prova com uma caneta:

Para cada parte da frase, use exatamente o formato:
- Trecho: "[copie a frase ou parte dela]"
- O que pegar: [verbo de comando, sujeito/qualidade do agente, instituto jurídico, competência, prazo, requisito ou exceção]
- O que fazer agora: [regra legal aplicável, enquadramento na matéria e o que já dá para descartar ou confirmar]

Na análise das alternativas, aplique este filtro completo:
1. Destaque as palavras absolutas ou de exceção ("somente", "apenas", "sempre", "nunca", "salvo", "exceto", "em qualquer hipótese", "dispensa", "independe", "imprescindível").
2. Identifique a pegadinha clássica da banca (ex.: troca de prazos, competências, legitimidade, regra x exceção, requisitos cumulativos x alternativos, institutos parecidos).
3. Aponte o erro específico de cada alternativa incorreta e confirme o motivo da correta.
4. Cite o artigo exato da Constituição Federal, código ou lei aplicável e, quando relevante, a súmula ou jurisprudência dominante que fundamenta o gabarito.

Ao final, entregue uma regra de ouro em 1 linha para revisão rápida.

Questão: [COLE O ENUNCIADO E AS ALTERNATIVAS AQUI]`;


/**
 * Prompt de LEITURA RESUMIDA DE CAPÍTULO (modelo do dono, 25/12/2026)
 * — SÓ para copiar e usar em outra IA, igual aos demais. Vale para
 * todas as bancas (esboço único): só muda matéria, capítulo, banca e
 * cargo preenchidos. É só leitura, sem gerar questões, e não chama
 * nenhuma IA no aplicativo — zero créditos. Texto exato aprovado.
 */
export const PROMPT_LEITURA_RESUMIDA_CAPITULO = `Você é professor de legislação para concursos públicos brasileiros.
Sua tarefa é fazer a LEITURA RESUMIDA de um capítulo, para o candidato ler o essencial sem ler o capítulo inteiro.
É só leitura: NÃO gere questões, NÃO gere simulado e NÃO faça pergunta de verificação.

Você recebe:
Matéria: [MATÉRIA]
Capítulo / tópico do edital: [CAPÍTULO]
Banca: [BANCA]
Cargo: [CARGO]
Contexto do edital e do acervo: [CONTEXTO — tópicos do edital, artigos e assuntos contados em provas reais desta banca, questões reais do capítulo e texto da lei, quando houver]

REGRAS OBRIGATÓRIAS
1. Resuma APENAS o capítulo/tópico pedido. Não trate de outros capítulos da matéria.
2. Só entra o que estiver no contexto recebido ou no texto da lei. Não invente artigo, inciso, número de questões, prova, ano ou gabarito.
3. Contagem só de prova real contada. Nunca estime relevância. Sem contagem no contexto, escreva: "Contagem ainda não identificada nas questões reais desta banca — nada inventado."
4. Artigo citado vem com o número e o inciso ou parágrafo que decide, com o texto transcrito. Separe o que é texto da lei do que é comentário seu.
5. Pegadinha só a que aparecer nas questões reais do contexto, mostrando a troca da banca: o que a alternativa errada trocou e qual é o elemento certo. Sem questão real no contexto, escreva: "Pegadinha ainda não identificada nas questões reais deste capítulo."
6. Não misture banca nem cargo. A forma de cobrar é a da banca recebida, nunca a de outra banca.
7. Linguagem simples e direta, frase curta, sem citar o nome do candidato.
8. Destaque termos usando exatamente a marcação {{azul|texto}}, {{vermelho|texto}} ou {{amarelo|texto}}: azul para construção correta e conclusão, vermelho para oposição, ressalva e erro, amarelo para palavra-chave e termo idêntico ao gabarito. Grifo só na parte que decide, nunca no texto inteiro.

RESPONDA NESTA ESTRUTURA, SEM MUDAR A ORDEM NEM OS TÍTULOS

Matéria: [MATÉRIA]
Capítulo: [CAPÍTULO]
Banca: [BANCA] — Cargo: [CARGO]
Base legal: lei e artigos exatos do capítulo. Sem base identificada no contexto, escreva a lacuna, sem inventar.

1. Síntese para leitura rápida
- Tópicos curtos, um por linha, só o essencial do capítulo.
- Comece pelo que a banca mais cobra, quando houver contagem no contexto, dizendo quantas questões em quantas provas.
- Cada tópico diz a regra, não repete o nome da matéria.

2. Artigos essenciais
Para cada artigo, nesta ordem:
- Referência: artigo, inciso ou parágrafo que decide.
- Texto: transcrição enxuta e fiel do dispositivo.
- Comentário: o que a banca cobra deste artigo e onde olhar primeiro.
Sem artigo identificado, escreva a lacuna nomeada. Nunca frase genérica no lugar do artigo.

3. Pegadinhas da banca
- Uma por linha: a troca que a banca faz, o elemento errado e o elemento certo.
- Só pegadinha vista em questão real do contexto, com prova e ano quando houver.

4. Para memorizar
- Frase curta de gravar, com a regra do capítulo.
- Pontos que não podem ser trocados: número, prazo, quem faz, quem decide e exceção, quando houver.

5. Questões reais deste capítulo
- Só as do contexto recebido: prova, ano, número da questão, gabarito e o fundamento em uma linha.
- Sem questão no contexto, escreva: "Nenhuma questão contada deste capítulo no acervo desta banca ainda."

Feche com uma única linha:
"Regra de ouro: [a regra do capítulo em uma frase]."`;


/**
 * Substitui todas as ocorrências de [ASSUNTO] pelo assunto. Assunto vazio
 * (ou só espaços) → mantém o marcador, para o dono ver o que falta preencher.
 */
export function substituirAssunto(prompt: string, assunto: string): string {
  const a = (assunto ?? "").trim();
  if (!a) return prompt;
  return prompt.split(MARCADOR_ASSUNTO).join(a);
}

/**
 * Substitui todas as ocorrências de [MATERIA] pela matéria (prompt da
 * aula aprofundada). Matéria vazia ou "Todas" → mantém o marcador.
 */
export function substituirMateria(prompt: string, materia: string): string {
  const m = (materia ?? "").trim();
  if (!m || m.toLowerCase() === "todas") return prompt;
  return prompt.split(MARCADOR_MATERIA).join(m);
}

/** Substitui [BANCA] e [CARGO] pela banca/cargo do estudo ativo. */
export function substituirBancaCargo(prompt: string, banca: string, cargo: string): string {
  let saida = prompt;
  const b = (banca ?? "").trim();
  const c = (cargo ?? "").trim();
  if (b) saida = saida.split(MARCADOR_BANCA).join(b);
  if (c) saida = saida.split(MARCADOR_CARGO).join(c);
  return saida;
}

/**
 * Monta o texto único a copiar: prompt (com o assunto substituído) + texto
 * da prova (o mesmo texto consolidado da análise local: upload + colado) +
 * gabarito, quando houver. Seções vazias são omitidas; sem prova, só o prompt.
 */
export function montarTextoParaCopiar(
  prompt: string,
  assunto: string,
  textoProva?: string,
  gabarito?: string,
): string {
  const partes = [substituirAssunto(prompt, assunto)];
  const prova = (textoProva ?? "").trim();
  if (prova) partes.push(prova);
  const gab = (gabarito ?? "").trim();
  if (gab) partes.push(`Gabarito:\n${gab}`);
  return partes.join("\n\n");
}

/**
 * Assuntos do seletor: os tópicos da matéria escolhida. Com "Todas" (ou sem
 * matéria), a união dos tópicos de todas as matérias do edital, sem repetir.
 */
export function opcoesAssunto(edital: EditalEstado, materia: string): string[] {
  const nome = (materia ?? "").trim();
  if (nome && nome.toLowerCase() !== "todas") return topicosDaMateria(edital, nome);
  const vistos = new Set<string>();
  const saida: string[] = [];
  for (const m of todasAsMaterias(edital)) {
    for (const t of topicosDaMateria(edital, m)) {
      const chave = t.trim().toLowerCase();
      if (t.trim() && !vistos.has(chave)) {
        vistos.add(chave);
        saida.push(t);
      }
    }
  }
  return saida;
}

/**
 * Prompt de IMAGEM DO ARTIGO (modelo do senhor, 27/12/2026): infográfico
 * do artigo para flash card. Linha por linha, acesso direto em
 * Treinar → Padrões (#prompt-imagem-artigo). Só para copiar; nada é
 * enviado a IA no aplicativo — zero créditos.
 */
export const PROMPT_IMAGEM_ARTIGO_SIMPLES = `Crie um infográfico cinematográfico educativo do artigo [NÚMERO] do [CÓDIGO/LEI] ("[NOME DO CRIME/TEMA]"), em 16:9, para flash card de estudo.

Linha por linha:
1. No centro, personagem vilão antropomórfico formado pelos números do artigo: descreva como cada número forma o corpo (ex.: o primeiro número forma a cabeça angular, olhos estreitos e ameaçadores, sobrancelhas franzidas, sorriso malicioso e boné virado para trás; o número do meio forma o tronco azul robusto com rebites; o último forma as pernas angulares verdes). Luvas escuras sem dedos, sobretudo escuro rasgado com ferramentas nos bolsos, postura de vilão tramando, olhando para quem vê, sorriso maligno.
2. O personagem mostra e opera, na cena do crime, os objetos do núcleo do artigo, gesturando com uma mão e segurando o instrumento principal na outra.
3. Estações numeradas ao redor, cada uma com rótulo legível em português e caixa de chamada branca com seta explicando a função ilícita:
   1. "[ESTAÇÃO 1]": [objeto/cenário]. Rótulo: "[o que faz no crime]".
   2. "[ESTAÇÃO 2]": [objeto/cenário]. Rótulo: "[o que faz no crime]".
   3. "[ESTAÇÃO 3]": [objeto/cenário]. Rótulo: "[o que faz no crime]".
   4. Na bancada da frente: ferramentas e materiais com rótulo "[MATERIAIS] (ART. [NÚMERO])".
4. Cabeçalho no topo, letras claras e legíveis em português: "ARTIGO [NÚMERO] DO [CÓDIGO/LEI]", com subtítulo com o texto do artigo: "[TEXTO DO ARTIGO]".
5. Caixa de aviso: "CRIME: [NOME DO CRIME]" e "Pena: [PENA DO ARTIGO]".
6. Ambiente dramático da cena do crime: paredes de tijolos, desenhos/blueprints presos na parede, engrenagens, canos, luminárias industriais com luz amarela quente, pilhas de papel suspeito e ferramentas. Ilustração cinematográfica rica, texturas, clima noir, personagem expressivo.

Para adaptar a outro artigo:
- Número do personagem: substitua o número e descreva como os números formam o corpo (ex.: Art. 155 Furto, Art. 171 Estelionato, Art. 121 Homicídio).
- Título e subtítulo: troque pelo artigo desejado e pela descrição da lei.
- Máquinas/elementos ao redor: troque as estações numeradas pelos objetos, ferramentas, cenários ou esquemas do núcleo do crime (ex.: Art. 171, computadores de golpe, cartões falsificados, documentos falsos; Art. 155, ferramentas de arrombamento).`;

/** Prompt de imagem COM incisos/parágrafos, separado do simples (ordem dele). */
export const PROMPT_IMAGEM_ARTIGO_INCISOS = `Crie um infográfico cinematográfico educativo do artigo [NÚMERO] do [CÓDIGO/LEI] ("[NOME DO CRIME/TEMA]"), em 16:9, para flash card de estudo.

Linha por linha:
1. No centro, personagem vilão antropomórfico formado pelos números do artigo: descreva como cada número forma o corpo (ex.: o primeiro número forma a cabeça angular, olhos estreitos e ameaçadores, sobrancelhas franzidas, sorriso malicioso e boné virado para trás; o número do meio forma o tronco azul robusto com rebites; o último forma as pernas angulares verdes). Luvas escuras sem dedos, sobretudo escuro rasgado com ferramentas nos bolsos, postura de vilão tramando, olhando para quem vê, sorriso maligno.
2. O personagem mostra e opera, na cena do crime, os objetos do núcleo do artigo, gesturando com uma mão e segurando o instrumento principal na outra.
3. Detalhe o artigo inteiro, não só resuma o caput: caput, parágrafo único/parágrafos e incisos, cada um em estação/caixa própria, com rótulo legível em português e caixa de chamada branca com seta para a ação/máquina:
   - "CAPUT - [conduta do caput]": [objeto/cenário do núcleo do crime].
   - "PARÁGRAFO ÚNICO - [conduta do parágrafo]" (ou "§ 1º - ...", "§ 2º - ...", um por parágrafo): [objeto/cenário].
   - "INCISO I - [descrição do inciso]": [objeto/cenário]; "INCISO II - [descrição]": [objeto/cenário]; e assim por diante, um por inciso, sem juntar dois incisos na mesma caixa.
   Exemplo: art. 157, § 2º: INCISO I arma, INCISO II concurso de pessoas, INCISO III transporte de valores. Exemplo: art. 294, parágrafo único: possuir/guardar/fabricar/adquirir escrituras, papéis de crédito, selos, marcas ou sinal público falsificado para circulação — mesma pena.
   Na bancada da frente: ferramentas e materiais com rótulo "[MATERIAIS] (ART. [NÚMERO])".
4. Cabeçalho no topo, letras claras e legíveis em português: "ARTIGO [NÚMERO] DO [CÓDIGO/LEI]", com subtítulo com o texto do artigo: "[TEXTO DO ARTIGO]".
5. Caixa de aviso: "CRIME: [NOME DO CRIME]" e "Pena: [PENA DO ARTIGO]".
6. Ambiente dramático da cena do crime: paredes de tijolos, desenhos/blueprints presos na parede, engrenagens, canos, luminárias industriais com luz amarela quente, pilhas de papel suspeito e ferramentas. Ilustração cinematográfica rica, texturas, clima noir, personagem expressivo.

Para adaptar a outro artigo:
- Número do personagem: substitua o número e descreva como os números formam o corpo (ex.: Art. 155 Furto, Art. 171 Estelionato, Art. 121 Homicídio).
- Título e subtítulo: troque pelo artigo desejado e pela descrição da lei.
- Máquinas/elementos ao redor: troque as estações numeradas pelos objetos, ferramentas, cenários ou esquemas do núcleo do crime (ex.: Art. 171, computadores de golpe, cartões falsificados, documentos falsos; Art. 155, ferramentas de arrombamento).`;
