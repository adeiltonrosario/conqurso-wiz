import type { Questao } from "./ai.functions";

/**
 * Flash cards de artigo com imagem (pedido do senhor, 27/12/2026):
 * frente = imagem do personagem do artigo; verso = artigo, regra e pena.
 * Imagens em public/flashcards/. Top 7 de Direito Penal VUNESP aprovado
 * pelo senhor em 27/12/2026 (art. 346 fora: revogado).
 */
export type CardArtigo = {
  id: string;
  artigo: string;
  imagem: string;
  alt: string;
  pergunta: string;
  resposta: string;
  materia?: string;
};

// [número, nome do crime, regra do caput, pena]
const ARTIGOS: [string, string, string, string][] = [
  ["293", "Falsificação de papéis públicos", "Falsificar, fabricando-os ou alterando-os, selo de controle tributário, papel de crédito público, vale postal, cautela de penhor, documento de arrecadação ou bilhete de transporte público", "reclusão, de 2 a 8 anos, e multa"],
  ["294", "Petrechos de falsificação", "Fabricar, adquirir, fornecer, possuir ou guardar objeto especialmente destinado à falsificação de papéis públicos", "reclusão, de 1 a 3 anos, e multa"],
  ["295", "Aumento de pena — funcionário público", "Se o agente é funcionário público e comete o crime (arts. 293/294) prevalecendo-se do cargo", "aumenta-se a pena de sexta parte"],
  ["296", "Falsificação do selo ou sinal público", "Falsificar selo ou sinal público, ou usar selo/sinal falsificado; incisos I e II e § 1º, II cobrados", "reclusão, de 2 a 6 anos, e multa"],
  ["297", "Falsificação de documento público", "Falsificar, no todo ou em parte, documento público, ou alterar documento público verdadeiro", "reclusão, de 2 a 6 anos, e multa"],
  ["298", "Falsificação de documento particular", "Falsificar, no todo ou em parte, documento particular, ou alterar documento particular verdadeiro; cartão de crédito ou débito equipara-se a documento particular", "reclusão, de 1 a 5 anos, e multa"],
  ["299", "Falsidade ideológica", "Omitir declaração que devia constar, ou inserir declaração falsa ou diversa, com fim de prejudicar direito, criar obrigação ou alterar a verdade sobre fato juridicamente relevante", "documento público: reclusão, de 1 a 5 anos, e multa; documento particular: reclusão, de 1 a 3 anos, e multa"],
  ["300", "Falso reconhecimento de firma ou letra", "Reconhecer, como verdadeira, no exercício de função pública, firma ou letra que o não seja", "documento público: reclusão, de 1 a 5 anos, e multa; documento particular: reclusão, de 1 a 3 anos, e multa"],
  ["301", "Certidão ou atestado ideologicamente falso", "Atestar ou certificar falsamente, em razão de função pública, fato ou circunstância que habilite alguém a obter cargo público, isenção ou outra vantagem", "detenção, de 2 meses a 1 ano"],
  ["302", "Falsidade de atestado médico", "Dar o médico, no exercício da profissão, atestado falso", "detenção, de 1 mês a 1 ano; se dado com fim de lucro, aplica-se também multa"],
  ["303", "Reprodução ou adulteração de selo ou peça filatélica", "Reproduzir ou alterar selo ou peça filatélica com valor para coleção, ou usar peça assim obtida, salvo carimbo de 'fac-símile'", "detenção, de 1 a 3 anos, e multa"],
  ["304", "Uso de documento falso", "Fazer uso de qualquer dos papéis falsificados ou alterados dos arts. 297 a 302", "a cominada à falsificação ou à alteração"],
  ["305", "Supressão de documento", "Destruir, suprimir ou ocultar, em benefício próprio ou alheio ou em prejuízo alheio, documento público ou particular verdadeiro de que não podia dispor", "documento público: reclusão, de 2 a 6 anos, e multa; documento particular: detenção, de 6 meses a 2 anos, e multa"],
  ["307", "Falsa identidade", "Atribuir-se ou atribuir a terceiro falsa identidade para obter vantagem, em proveito próprio ou alheio, ou para causar dano a outrem", "detenção, de 3 meses a 1 ano, ou multa, se o fato não constitui elemento de crime mais grave"],
  ["308", "Uso de documento de identidade alheio", "Usar, como próprio, passaporte, título de eleitor, caderneta de reservista ou qualquer documento de identidade alheio, ou ceder a outrem para que dele se utilize", "detenção, de 4 meses a 2 anos, e multa, se o fato não constitui elemento de crime mais grave"],
  ["311-A", "Fraude em certames de interesse público", "Utilizar ou divulgar, indevidamente, com fim de beneficiar a si ou a outrem ou de comprometer a credibilidade do certame, conteúdo sigiloso de concurso público, avaliação ou exame público, processo seletivo para ingresso no ensino superior ou exame ou processo seletivo da OAB", "reclusão, de 1 a 4 anos, e multa"],
  ["312", "Peculato", "Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio", "reclusão, de 2 a 12 anos, e multa"],
  ["313", "Peculato mediante erro de outrem", "Apropriar-se de dinheiro ou de qualquer utilidade que, no exercício do cargo, recebeu por erro de outrem", "reclusão, de 1 a 4 anos, e multa"],
  ["314", "Extravio, sonegação ou inutilização de livro ou documento", "Extraviar livro oficial ou qualquer documento, de que tem a guarda em razão do cargo; sonegá-lo ou inutilizá-lo, total ou parcialmente", "reclusão, de 1 a 4 anos, e multa, se o fato não constitui crime mais grave"],
  ["315", "Emprego irregular de verbas ou rendas públicas", "Dar às verbas ou rendas públicas aplicação diversa da estabelecida em lei", "detenção, de 1 a 3 meses, ou multa"],
  ["316", "Concussão", "Exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida", "reclusão, de 2 a 12 anos, e multa"],
  ["317", "Corrupção passiva", "Solicitar ou receber, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, ou aceitar promessa de tal vantagem", "reclusão, de 2 a 12 anos, e multa"],
  ["328", "Usurpação de função pública", "Usurpar o exercício de função pública", "detenção, de 3 meses a 2 anos, e multa; se do fato o agente aufere vantagem, reclusão, de 2 a 5 anos, e multa"],
  ["329", "Resistência", "Opor-se à execução de ato legal, mediante violência ou ameaça a funcionário competente para executá-lo ou a quem lhe esteja prestando auxílio", "detenção, de 2 meses a 2 anos; se o ato, em razão da resistência, não se executa, reclusão, de 1 a 3 anos"],
  ["330", "Desobediência", "Desobedecer a ordem legal de funcionário público", "detenção, de 15 dias a 6 meses, e multa"],
  ["331", "Desacato", "Desacatar funcionário público no exercício da função ou em razão dela", "detenção, de 6 meses a 2 anos, ou multa"],
  ["332", "Tráfico de influência", "Solicitar, exigir, cobrar ou obter, para si ou para outrem, vantagem ou promessa de vantagem, a pretexto de influir em ato praticado por funcionário público no exercício da função", "reclusão, de 2 a 5 anos, e multa"],
  ["333", "Corrupção ativa", "Oferecer ou prometer vantagem indevida a funcionário público, para determiná-lo a praticar, omitir ou retardar ato de ofício", "reclusão, de 2 a 12 anos, e multa"],
  ["335", "Impedimento, perturbação ou fraude de concorrência", "Impedir, perturbar ou fraudar concorrência pública ou venda em hasta pública, ou afastar ou procurar afastar concorrente ou licitante, por violência, grave ameaça, fraude ou oferecimento de vantagem", "detenção, de 6 meses a 2 anos, ou multa, além da pena correspondente à violência"],
  ["336", "Inutilização de edital ou de sinal", "Rasgar ou, de qualquer forma, inutilizar ou conspurcar edital afixado por ordem de funcionário público; violar ou inutilizar selo ou sinal empregado para identificar ou cerrar qualquer objeto", "detenção, de 1 mês a 1 ano, ou multa"],
  ["337", "Subtração ou inutilização de livro ou documento", "Subtrair, ou inutilizar, total ou parcialmente, livro oficial, processo ou documento confiado à custódia de funcionário, em razão de ofício, ou de particular em serviço público", "reclusão, de 2 a 5 anos, se o fato não constitui crime mais grave"],
  ["339", "Denunciação caluniosa", "Dar causa à instauração de investigação policial, de processo judicial, instauração de investigação administrativa, inquérito civil ou ação de improbidade administrativa contra alguém, imputando-lhe crime de que o sabe inocente", "reclusão, de 2 a 8 anos, e multa"],
  ["340", "Comunicação falsa de crime ou de contravenção", "Provocar a ação de autoridade, comunicando-lhe a ocorrência de crime ou de contravenção que sabe não se ter verificado", "detenção, de 1 a 6 meses, ou multa"],
  ["341", "Autoacusação falsa", "Acusar-se, perante a autoridade, de crime inexistente ou praticado por outrem", "detenção, de 3 meses a 2 anos, ou multa"],
  ["342", "Falso testemunho ou falsa perícia", "Fazer afirmação falsa, ou negar ou calar a verdade como testemunha, perito, contador, tradutor ou intérprete em processo judicial, ou administrativo, inquérito policial, ou em juízo arbitral", "reclusão, de 2 a 4 anos, e multa"],
  ["343", "Corrupção ativa de testemunha ou perito", "Dar, oferecer ou prometer dinheiro ou qualquer outra vantagem a testemunha, perito, contador, tradutor ou intérprete, para fazer afirmação falsa, negar ou calar a verdade", "reclusão, de 3 a 4 anos, e multa"],
  ["344", "Coação no curso do processo", "Usar de violência ou grave ameaça, com o fim de favorecer interesse próprio ou alheio, contra autoridade, parte, ou qualquer outra pessoa que funciona ou é chamada a intervir em processo judicial, policial ou administrativo, ou em juízo arbitral", "reclusão, de 1 a 4 anos, e multa, além da pena correspondente à violência"],
  ["345", "Exercício arbitrário das próprias razões", "Fazer justiça pelas próprias mãos, para satisfazer pretensão, embora legítima, salvo quando a lei o permite", "detenção, de 15 dias a 1 mês, ou multa, além da pena correspondente à violência"],
  ["347", "Fraude processual", "Inovar artificiosamente, na pendência de processo civil ou administrativo, o estado de lugar, de coisa ou de pessoa, com o fim de induzir a erro o juiz ou o perito", "detenção, de 3 meses a 2 anos, e multa; se a inovação se destina a produzir efeito em processo penal, ainda que não iniciado, as penas aplicam-se em dobro"],
  ["357", "Exploração de prestígio", "Solicitar ou receber dinheiro ou qualquer outra utilidade, a pretexto de influir em juiz, jurado, órgão do Ministério Público, funcionário de justiça, perito, tradutor, intérprete ou testemunha", "reclusão, de 1 a 5 anos, e multa"],
];

export const CARDS_ARTIGOS: CardArtigo[] = ARTIGOS.map(([numero, nome, regra, pena]) => ({
  id: `artigo-${numero.toLowerCase()}-cp`,
  artigo: `Art. ${numero} do Código Penal`,
  imagem: `/flashcards/artigo-${numero.toLowerCase()}-cp.webp`,
  alt: `Personagem vilão ${numero} — ${nome}`,
  pergunta: "Que crime é este e qual é a pena?",
  resposta: `Art. ${numero} do Código Penal — ${nome}. ${regra}. Pena: ${pena}.`,
}));

CARDS_ARTIGOS.push({
  id: "artigo-144-cpc",
  artigo: "Art. 144 do CPC",
  imagem: "/flashcards/artigo-144-cpc.webp",
  alt: "Juiz impedido — Art. 144 do CPC",
  pergunta: "Quando há impedimento do juiz?",
  resposta: "Art. 144 do CPC — Impedimento do juiz: vedado exercer suas funções no processo. I: cônjuge/companheiro/parente até 3º grau da parte ou advogado; II: já atuou como mandatário, perito, MP ou testemunha, ou decidiu em outra instância; III: sócio/direção de pessoa jurídica parte; IV: herdeiro, legatário, donatário ou empregador da parte; V: credor/devedor da parte ou cônjuge; VI: promotor de ação contra parte/cônjuge; VII: sócio de escritório da parte; VIII: cliente do escritório do cônjuge/companheiro/parente; IX: direção de instituição de ensino parte.",
  materia: "Direito Processual Civil",
});

// Top 7 CPC/CPP/Administrativo/Constitucional/Legislação Interna/Atualidades aprovados pelo senhor em 27/12/2026 (127 imagens).
const CARDS_TOP7: CardArtigo[] = [
 {
  "id": "artigo-145-cpc",
  "artigo": "Art. 145 do CPC",
  "imagem": "/flashcards/artigo-145-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 145 do CPC: Suspeição do juiz",
  "pergunta": "Quando há suspeição do juiz, e ele pode declarar-se suspeito sem dizer o motivo?",
  "resposta": "Art. 145 do CPC — Suspeição do juiz: há suspeição quando o juiz é amigo íntimo ou inimigo de qualquer das partes ou de seus advogados (I); recebe presentes de quem tem interesse na causa, aconselha alguma parte sobre o objeto da causa ou subministra meios para as despesas do litígio (II); qualquer das partes é sua credora ou devedora, de seu cônjuge ou companheiro ou de parentes destes, em linha reta até o terceiro grau, inclusive (III); ou é interessado no julgamento em favor de qualquer das partes (IV). Pelo § 1º, o juiz pode declarar-se suspeito por motivo de foro íntimo, sem declarar suas razões. Pelo § 2º, é ilegítima a alegação de suspeição provocada por quem a alega ou quando a parte praticou ato de manifesta aceitação do arguido.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-148-cpc",
  "artigo": "Art. 148 do CPC",
  "imagem": "/flashcards/artigo-148-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 148 do CPC: Impedimento e suspeição de outros sujeitos",
  "pergunta": "Os motivos de impedimento e suspeição valem só para o juiz? Como e quando são arguidos contra os demais sujeitos?",
  "resposta": "Art. 148 do CPC — Impedimento e suspeição de outros sujeitos: os motivos de impedimento e de suspeição aplicam-se ao membro do Ministério Público (I), aos auxiliares da justiça (II) e aos demais sujeitos imparciais do processo (III). Pelo § 1º, a parte interessada argui em petição fundamentada e devidamente instruída, na primeira oportunidade em que lhe couber falar nos autos. Pelo § 2º, o juiz manda processar o incidente em separado e sem suspensão do processo, ouvindo o arguido em 15 dias e facultando prova, quando necessária. Pelo § 4º, os §§ 1º e 2º não se aplicam à arguição contra testemunha.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-152-cpc",
  "artigo": "Art. 152 do CPC",
  "imagem": "/flashcards/artigo-152-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 152 do CPC: Atribuições do escrivão ou chefe de secretaria",
  "pergunta": "O que incumbe ao escrivão ou ao chefe de secretaria, inclusive quanto à guarda dos autos e aos atos ordinatórios?",
  "resposta": "Art. 152 do CPC — Atribuições do escrivão ou chefe de secretaria: redigir, na forma legal, ofícios, mandados, cartas precatórias e demais atos do seu ofício (I); efetivar as ordens judiciais, realizar citações e intimações e praticar os demais atos atribuídos pelas normas de organização judiciária (II); comparecer às audiências ou designar servidor para substituí-lo (III); manter sob sua guarda e responsabilidade os autos, que só saem do cartório para conclusão do juiz, vista a procurador, Defensoria Pública, Ministério Público ou Fazenda Pública, remessa ao contabilista ou partidor, ou a outro juízo por modificação da competência (IV); fornecer certidão de qualquer ato ou termo do processo, independentemente de despacho, observando o segredo de justiça (V); e praticar, de ofício, os atos meramente ordinatórios (VI). Pelo § 1º, o juiz titular edita ato para regulamentar o inciso VI; pelo § 2º, no impedimento, o juiz convoca substituto ou, não havendo, nomeia pessoa idônea para o ato.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-155-cpc",
  "artigo": "Art. 155 do CPC",
  "imagem": "/flashcards/artigo-155-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 155 do CPC: Responsabilidade do escrivão, chefe de secretaria e oficial de justiça",
  "pergunta": "Quando o escrivão, o chefe de secretaria e o oficial de justiça respondem civil e regressivamente?",
  "resposta": "Art. 155 do CPC — Responsabilidade civil e regressiva: o escrivão, o chefe de secretaria e o oficial de justiça são responsáveis, civil e regressivamente, quando, sem justo motivo, se recusarem a cumprir no prazo os atos impostos pela lei ou pelo juiz a que estão subordinados (I) ou praticarem ato nulo com dolo ou culpa (II).",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-212-cpc",
  "artigo": "Art. 212 do CPC",
  "imagem": "/flashcards/artigo-212-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 212 do CPC: Tempo dos atos processuais",
  "pergunta": "Em que dias e horários se realizam os atos processuais, e o que pode ser feito fora desse horário sem autorização judicial?",
  "resposta": "Art. 212 do CPC — Tempo dos atos processuais: os atos processuais são realizados em dias úteis, das 6 às 20 horas. Pelo § 1º, os atos iniciados antes são concluídos após as 20 horas quando o adiamento prejudicar a diligência ou causar grave dano. Pelo § 2º, independentemente de autorização judicial, citações, intimações e penhoras podem realizar-se nas férias forenses, onde as houver, e nos feriados ou dias úteis fora do horário do artigo, observado o art. 5º, inciso XI, da Constituição Federal. Pelo § 3º, petição em autos não eletrônicos é protocolada no horário de funcionamento do fórum ou tribunal, conforme a lei de organização judiciária local.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-215-cpc",
  "artigo": "Art. 215 do CPC",
  "imagem": "/flashcards/artigo-215-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 215 do CPC: Processos que correm nas férias forenses",
  "pergunta": "Quais processos se processam durante as férias forenses e não se suspendem pela superveniência delas?",
  "resposta": "Art. 215 do CPC — Férias forenses: processam-se durante as férias forenses, onde as houver, e não se suspendem pela superveniência delas os procedimentos de jurisdição voluntária e os necessários à conservação de direitos, quando puderem ser prejudicados pelo adiamento (I); a ação de alimentos e os processos de nomeação ou remoção de tutor e curador (II); e os processos que a lei determinar (III).",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-231-cpc",
  "artigo": "Art. 231 do CPC",
  "imagem": "/flashcards/artigo-231-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 231 do CPC: Dia do começo do prazo",
  "pergunta": "Qual é o dia do começo do prazo conforme o modo de citação ou intimação, e como fica havendo mais de um réu ou intimado?",
  "resposta": "Art. 231 do CPC — Dia do começo do prazo: salvo disposição diversa, considera-se dia do começo a data de juntada do aviso de recebimento, na citação ou intimação pelo correio (I); a data de juntada do mandado cumprido, quando por oficial de justiça (II); a data da ocorrência, quando por ato do escrivão ou chefe de secretaria (III); o dia útil seguinte ao fim da dilação assinada pelo juiz, quando por edital (IV); o dia útil seguinte à consulta ao teor ou ao término do prazo para a consulta, quando eletrônica (V); a data de juntada do comunicado do art. 232 ou da carta cumprida, quando em cumprimento de carta (VI); a data de publicação, quando pelo Diário da Justiça impresso ou eletrônico (VII); o dia da carga, quando pela retirada dos autos (VIII); e o quinto dia útil seguinte à confirmação do recebimento da citação por meio eletrônico (IX). Pelo § 1º, havendo mais de um réu, o prazo para contestar começa na última das datas dos incisos I a VI; pelo § 2º, havendo mais de um intimado, o prazo de cada um é contado individualmente; pelo § 4º, o inciso II aplica-se à citação com hora certa.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-235-cpc",
  "artigo": "Art. 235 do CPC",
  "imagem": "/flashcards/artigo-235-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 235 do CPC: Representação contra juiz ou relator que excede prazos",
  "pergunta": "Quem pode representar contra juiz ou relator que excede prazos, para quem, e quais são os prazos do procedimento?",
  "resposta": "Art. 235 do CPC — Representação por excesso de prazo: qualquer parte, o Ministério Público ou a Defensoria Pública pode representar ao corregedor do tribunal ou ao Conselho Nacional de Justiça contra juiz ou relator que injustificadamente exceder os prazos previstos em lei, regulamento ou regimento interno. Pelo § 1º, ouvido previamente o juiz e não sendo caso de arquivamento liminar, instaura-se procedimento, com intimação do representado por meio eletrônico para apresentar justificativa em 15 dias. Pelo § 2º, em até 48 horas após a apresentação ou não da justificativa, se for o caso, o corregedor ou o relator no CNJ determina a intimação para que, em 10 dias, o representado pratique o ato. Pelo § 3º, mantida a inércia, os autos vão ao substituto legal para decisão em 10 dias.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-244-cpc",
  "artigo": "Art. 244 do CPC",
  "imagem": "/flashcards/artigo-244-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 244 do CPC: Quando não se faz a citação",
  "pergunta": "Em quais situações não se faz a citação, e qual é a exceção a essa proibição?",
  "resposta": "Art. 244 do CPC — Proibições de citação: não se faz a citação, salvo para evitar o perecimento do direito, de quem estiver participando de ato de culto religioso (I); de cônjuge, companheiro ou qualquer parente do morto, consanguíneo ou afim, em linha reta ou na linha colateral em segundo grau, no dia do falecimento e nos 7 dias seguintes (II); de noivos, nos 3 primeiros dias seguintes ao casamento (III); e de doente, enquanto grave o seu estado (IV).",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-272-cpc",
  "artigo": "Art. 272 do CPC",
  "imagem": "/flashcards/artigo-272-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 272 do CPC: Intimação pela publicação no órgão oficial",
  "pergunta": "Quando a intimação se considera feita pela publicação, o que deve constar sob pena de nulidade e o que vale como intimação na retirada dos autos?",
  "resposta": "Art. 272 do CPC — Intimação por publicação: quando não realizadas por meio eletrônico, consideram-se feitas as intimações pela publicação dos atos no órgão oficial. Pelo § 2º, sob pena de nulidade, é indispensável que da publicação constem os nomes das partes e de seus advogados, com o número de inscrição na OAB, ou, se requerido, da sociedade de advogados. Pelo § 5º, constando pedido expresso para que as comunicações sejam feitas em nome dos advogados indicados, o desatendimento implica nulidade. Pelo § 6º, a retirada dos autos em carga pelo advogado, pessoa credenciada, Advocacia Pública, Defensoria Pública ou Ministério Público implica intimação de qualquer decisão contida no processo retirado, ainda que pendente de publicação. Pelo § 8º, a nulidade da intimação é arguida em capítulo preliminar do próprio ato que caiba à parte praticar, tido por tempestivo se o vício for reconhecido.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-300-cpc",
  "artigo": "Art. 300 do CPC",
  "imagem": "/flashcards/artigo-300-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 300 do CPC: Tutela de urgência",
  "pergunta": "Quais são os requisitos da tutela de urgência, quando pode haver caução e qual é o limite da tutela antecipada?",
  "resposta": "Art. 300 do CPC — Tutela de urgência: é concedida quando houver elementos que evidenciem a probabilidade do direito e o perigo de dano ou o risco ao resultado útil do processo. Pelo § 1º, o juiz pode exigir caução real ou fidejussória idônea para ressarcir os danos que a outra parte possa sofrer, dispensável se a parte economicamente hipossuficiente não puder oferecê-la. Pelo § 2º, pode ser concedida liminarmente ou após justificação prévia. Pelo § 3º, a tutela de urgência de natureza antecipada não é concedida quando houver perigo de irreversibilidade dos efeitos da decisão.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-304-cpc",
  "artigo": "Art. 304 do CPC",
  "imagem": "/flashcards/artigo-304-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 304 do CPC: Estabilização da tutela antecipada antecedente",
  "pergunta": "Quando a tutela antecipada antecedente se torna estável, o que acontece com o processo e em que prazo pode ser revista?",
  "resposta": "Art. 304 do CPC — Estabilização da tutela antecipada: a tutela antecipada concedida nos termos do art. 303 torna-se estável se da decisão que a conceder não for interposto o respectivo recurso. Pelo § 1º, nesse caso o processo é extinto. Pelo § 2º, qualquer das partes pode demandar a outra para rever, reformar ou invalidar a tutela estabilizada, que conserva seus efeitos enquanto não revista, reformada ou invalidada por decisão de mérito nessa ação (§ 3º). Pelo § 5º, o direito de rever, reformar ou invalidar extingue-se após 2 anos, contados da ciência da decisão que extinguiu o processo. Pelo § 6º, a decisão que concede a tutela não faz coisa julgada, mas a estabilidade só é afastada por decisão que a revir, reformar ou invalidar.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-308-cpc",
  "artigo": "Art. 308 do CPC",
  "imagem": "/flashcards/artigo-308-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 308 do CPC: Pedido principal após a tutela cautelar antecedente",
  "pergunta": "Efetivada a tutela cautelar antecedente, em que prazo e onde se formula o pedido principal?",
  "resposta": "Art. 308 do CPC — Pedido principal na tutela cautelar antecedente: efetivada a tutela cautelar, o pedido principal tem de ser formulado pelo autor no prazo de 30 dias, nos mesmos autos em que deduzido o pedido de tutela cautelar, sem adiantamento de novas custas processuais. Pelo § 1º, o pedido principal pode ser formulado conjuntamente com o pedido de tutela cautelar; pelo § 2º, a causa de pedir pode ser aditada na formulação do pedido principal. Pelo § 3º, apresentado o pedido principal, as partes são intimadas para a audiência de conciliação ou de mediação do art. 334, sem necessidade de nova citação do réu.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-311-cpc",
  "artigo": "Art. 311 do CPC",
  "imagem": "/flashcards/artigo-311-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 311 do CPC: Tutela da evidência",
  "pergunta": "A tutela da evidência exige perigo de dano? Em quais hipóteses ela é concedida e quando pode ser liminar?",
  "resposta": "Art. 311 do CPC — Tutela da evidência: é concedida independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo quando ficar caracterizado abuso do direito de defesa ou manifesto propósito protelatório da parte (I); as alegações de fato puderem ser comprovadas apenas documentalmente e houver tese firmada em julgamento de casos repetitivos ou em súmula vinculante (II); tratar-se de pedido reipersecutório fundado em prova documental adequada do contrato de depósito, com ordem de entrega do objeto custodiado sob cominação de multa (III); ou a petição inicial for instruída com prova documental suficiente dos fatos constitutivos do direito do autor, a que o réu não oponha prova capaz de gerar dúvida razoável (IV). Pelo parágrafo único, nas hipóteses dos incisos II e III o juiz pode decidir liminarmente.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-325-cpc",
  "artigo": "Art. 325 do CPC",
  "imagem": "/flashcards/artigo-325-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 325 do CPC: Pedido alternativo",
  "pergunta": "Quando o pedido é alternativo e o que acontece se a escolha couber ao devedor sem pedido alternativo do autor?",
  "resposta": "Art. 325 do CPC — Pedido alternativo: o pedido é alternativo quando, pela natureza da obrigação, o devedor puder cumprir a prestação de mais de um modo. Pelo parágrafo único, quando, pela lei ou pelo contrato, a escolha couber ao devedor, o juiz lhe assegura o direito de cumprir a prestação de um ou de outro modo, ainda que o autor não tenha formulado pedido alternativo.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-332-cpc",
  "artigo": "Art. 332 do CPC",
  "imagem": "/flashcards/artigo-332-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 332 do CPC: Improcedência liminar do pedido",
  "pergunta": "Quando o juiz julga liminarmente improcedente o pedido sem citar o réu, e o que ocorre se houver apelação?",
  "resposta": "Art. 332 do CPC — Improcedência liminar do pedido: nas causas que dispensem a fase instrutória, o juiz, independentemente da citação do réu, julga liminarmente improcedente o pedido que contrariar enunciado de súmula do STF ou do STJ (I); acórdão do STF ou do STJ em julgamento de recursos repetitivos (II); entendimento firmado em incidente de resolução de demandas repetitivas ou de assunção de competência (III); ou enunciado de súmula de tribunal de justiça sobre direito local (IV). Pelo § 1º, também pode julgar liminarmente improcedente se verificar, desde logo, decadência ou prescrição. Pelo § 3º, interposta a apelação, o juiz pode retratar-se em 5 dias; pelo § 4º, havendo retratação, o processo prossegue com a citação do réu e, sem retratação, o réu é citado para apresentar contrarrazões em 15 dias.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-334-cpc",
  "artigo": "Art. 334 do CPC",
  "imagem": "/flashcards/artigo-334-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 334 do CPC: Audiência de conciliação ou de mediação",
  "pergunta": "Com que antecedências é designada a audiência de conciliação ou mediação e citado o réu, quando ela não se realiza e qual é a sanção pelo não comparecimento?",
  "resposta": "Art. 334 do CPC — Audiência de conciliação ou de mediação: se a petição inicial preencher os requisitos essenciais e não for caso de improcedência liminar, o juiz designa a audiência com antecedência mínima de 30 dias, devendo o réu ser citado com pelo menos 20 dias de antecedência. Pelo § 4º, a audiência não é realizada se ambas as partes manifestarem expressamente desinteresse na composição consensual (I) ou quando não se admitir a autocomposição (II); pelo § 5º, o autor indica o desinteresse na petição inicial e o réu, por petição com 10 dias de antecedência da audiência; pelo § 6º, havendo litisconsórcio, o desinteresse deve ser manifestado por todos os litisconsortes. Pelo § 8º, o não comparecimento injustificado do autor ou do réu é ato atentatório à dignidade da justiça, sancionado com multa de até 2% da vantagem econômica pretendida ou do valor da causa, revertida à União ou ao Estado. Pelo § 9º, as partes devem estar acompanhadas por advogados ou defensores públicos; pelo § 12, a pauta respeita intervalo mínimo de 20 minutos entre o início de uma audiência e o da seguinte.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-356-cpc",
  "artigo": "Art. 356 do CPC",
  "imagem": "/flashcards/artigo-356-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 356 do CPC: Julgamento antecipado parcial do mérito",
  "pergunta": "Quando o juiz decide parcialmente o mérito, a parte já pode executar essa decisão e qual é o recurso cabível?",
  "resposta": "Art. 356 do CPC — Julgamento antecipado parcial do mérito: o juiz decide parcialmente o mérito quando um ou mais pedidos formulados, ou parcela deles, mostrar-se incontroverso (I) ou estiver em condições de imediato julgamento, nos termos do art. 355 (II). Pelo § 1º, a decisão pode reconhecer obrigação líquida ou ilíquida. Pelo § 2º, a parte pode liquidar ou executar desde logo a obrigação reconhecida, independentemente de caução, ainda que haja recurso; pelo § 3º, se houver trânsito em julgado, a execução é definitiva. Pelo § 5º, a decisão é impugnável por agravo de instrumento.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-453-cpc",
  "artigo": "Art. 453 do CPC",
  "imagem": "/flashcards/artigo-453-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 453 do CPC: Depoimento das testemunhas",
  "pergunta": "Onde e perante quem as testemunhas depõem, quais são as exceções e como é ouvida a testemunha de outra comarca?",
  "resposta": "Art. 453 do CPC — Depoimento das testemunhas: as testemunhas depõem, na audiência de instrução e julgamento, perante o juiz da causa, exceto as que prestam depoimento antecipadamente (I) e as que são inquiridas por carta (II). Pelo § 1º, a oitiva de testemunha que residir em comarca, seção ou subseção judiciária diversa daquela onde tramita o processo pode ser realizada por videoconferência ou outro recurso tecnológico de transmissão e recepção de sons e imagens em tempo real, inclusive durante a audiência de instrução e julgamento.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-529-cpc",
  "artigo": "Art. 529 do CPC",
  "imagem": "/flashcards/artigo-529-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 529 do CPC: Desconto em folha da prestação alimentícia",
  "pergunta": "Quando o exequente pode pedir desconto em folha da prestação alimentícia e qual é o limite do desconto parcelado do débito?",
  "resposta": "Art. 529 do CPC — Desconto em folha de alimentos: quando o executado for funcionário público, militar, diretor ou gerente de empresa ou empregado sujeito à legislação do trabalho, o exequente pode requerer o desconto em folha de pagamento da importância da prestação alimentícia. Pelo § 1º, o juiz oficia à autoridade, empresa ou empregador determinando, sob pena de crime de desobediência, o desconto a partir da primeira remuneração posterior do executado, a contar do protocolo do ofício. Pelo § 3º, sem prejuízo dos alimentos vincendos, o débito pode ser descontado de forma parcelada, contanto que, somado à parcela devida, não ultrapasse 50% dos ganhos líquidos do executado.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-997-cpc",
  "artigo": "Art. 997 do CPC",
  "imagem": "/flashcards/artigo-997-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 997 do CPC: Recurso independente e recurso adesivo",
  "pergunta": "Como cada parte interpõe recurso, quando cabe recurso adesivo, em quais recursos ele é admissível e quando não é conhecido?",
  "resposta": "Art. 997 do CPC — Recurso independente e adesivo: cada parte interpõe o recurso independentemente, no prazo e com observância das exigências legais. Pelo § 1º, sendo vencidos autor e réu, ao recurso interposto por qualquer deles pode aderir o outro. Pelo § 2º, o recurso adesivo fica subordinado ao recurso independente e é dirigido ao órgão perante o qual o independente foi interposto, no prazo de que a parte dispõe para responder (I); é admissível na apelação, no recurso extraordinário e no recurso especial (II); e não é conhecido se houver desistência do recurso principal ou se ele for considerado inadmissível (III).",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-998-cpc",
  "artigo": "Art. 998 do CPC",
  "imagem": "/flashcards/artigo-998-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 998 do CPC: Desistência do recurso",
  "pergunta": "O recorrente pode desistir do recurso a qualquer tempo e sem anuência de quem? O que a desistência não impede?",
  "resposta": "Art. 998 do CPC — Desistência do recurso: o recorrente pode, a qualquer tempo, sem a anuência do recorrido ou dos litisconsortes, desistir do recurso. Pelo parágrafo único, a desistência não impede a análise de questão cuja repercussão geral ou cuja relevância da questão de direito federal infraconstitucional já tenha sido reconhecida e daquela objeto de julgamento de recursos extraordinários ou especiais repetitivos.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1004-cpc",
  "artigo": "Art. 1004 do CPC",
  "imagem": "/flashcards/artigo-1004-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 1004 do CPC: Restituição do prazo para recorrer",
  "pergunta": "Se, durante o prazo para recorrer, falecer a parte ou seu advogado ou ocorrer força maior, o que acontece com o prazo?",
  "resposta": "Art. 1004 do CPC — Restituição do prazo recursal: se, durante o prazo para a interposição do recurso, sobrevier o falecimento da parte ou de seu advogado ou ocorrer motivo de força maior que suspenda o curso do processo, o prazo é restituído em proveito da parte, do herdeiro ou do sucessor, contra quem começa a correr novamente depois da intimação.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1012-cpc",
  "artigo": "Art. 1012 do CPC",
  "imagem": "/flashcards/artigo-1012-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 1012 do CPC: Efeito suspensivo da apelação",
  "pergunta": "A apelação tem efeito suspensivo? Quais sentenças produzem efeitos imediatamente após a publicação?",
  "resposta": "Art. 1012 do CPC — Efeito suspensivo da apelação: a apelação tem efeito suspensivo. Pelo § 1º, além de outras hipóteses previstas em lei, começa a produzir efeitos imediatamente após a publicação a sentença que homologa divisão ou demarcação de terras (I); condena a pagar alimentos (II); extingue sem resolução do mérito ou julga improcedentes os embargos do executado (III); julga procedente o pedido de instituição de arbitragem (IV); confirma, concede ou revoga tutela provisória (V); ou decreta a interdição (VI). Pelo § 4º, nessas hipóteses a eficácia da sentença pode ser suspensa pelo relator se o apelante demonstrar a probabilidade de provimento do recurso ou se, sendo relevante a fundamentação, houver risco de dano grave ou de difícil reparação.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1021-cpc",
  "artigo": "Art. 1021 do CPC",
  "imagem": "/flashcards/artigo-1021-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 1021 do CPC: Agravo interno",
  "pergunta": "Contra decisão do relator cabe o quê, como o recorrente deve impugnar e qual é a multa do agravo manifestamente inadmissível ou improcedente?",
  "resposta": "Art. 1021 do CPC — Agravo interno: contra decisão proferida pelo relator cabe agravo interno para o respectivo órgão colegiado, observadas as regras do regimento interno do tribunal. Pelo § 1º, o recorrente impugna especificadamente os fundamentos da decisão agravada. Pelo § 2º, o agravo é dirigido ao relator, que intima o agravado para se manifestar em 15 dias, ao final dos quais, não havendo retratação, leva-o a julgamento pelo colegiado, com inclusão em pauta. Pelo § 3º, é vedado ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente o agravo interno. Pelo § 4º, quando o agravo interno for declarado manifestamente inadmissível ou improcedente em votação unânime, o colegiado, em decisão fundamentada, condena o agravante a pagar ao agravado multa entre 1% e 5% do valor atualizado da causa; pelo § 5º, outro recurso fica condicionado ao depósito prévio da multa, exceto para a Fazenda Pública e o beneficiário de gratuidade da justiça, que pagam ao final.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1026-cpc",
  "artigo": "Art. 1026 do CPC",
  "imagem": "/flashcards/artigo-1026-cpc.webp",
  "alt": "Juiz em cena do processo civil — Art. 1026 do CPC: Efeito dos embargos de declaração e multa por protelação",
  "pergunta": "Os embargos de declaração têm efeito suspensivo? Eles interrompem o prazo? Quais são as multas por embargos protelatórios?",
  "resposta": "Art. 1026 do CPC — Efeito dos embargos de declaração: os embargos de declaração não possuem efeito suspensivo e interrompem o prazo para a interposição de recurso. Pelo § 1º, a eficácia da decisão monocrática ou colegiada pode ser suspensa pelo juiz ou relator se demonstrada a probabilidade de provimento do recurso ou, sendo relevante a fundamentação, se houver risco de dano grave ou de difícil reparação. Pelo § 2º, quando manifestamente protelatórios, o juiz ou tribunal, em decisão fundamentada, condena o embargante a pagar ao embargado multa não excedente a 2% sobre o valor atualizado da causa. Pelo § 3º, na reiteração de embargos manifestamente protelatórios, a multa é elevada a até 10% e qualquer recurso fica condicionado ao depósito prévio, exceto para a Fazenda Pública e o beneficiário de gratuidade da justiça. Pelo § 4º, não são admitidos novos embargos de declaração se os 2 anteriores houverem sido considerados protelatórios.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-252-cpp",
  "artigo": "Art. 252 do CPP",
  "imagem": "/flashcards/artigo-252-cpp.webp",
  "alt": "Imagem de estudo do Art. 252 do CPP sobre impedimento do juiz",
  "pergunta": "Em quais hipóteses o juiz não pode exercer jurisdição no processo?",
  "resposta": "Impedimento do juiz. Não exerce jurisdição se: I - seu cônjuge ou parente consanguíneo ou afim, em linha reta ou colateral até o 3º grau inclusive, tiver funcionado como defensor ou advogado, órgão do Ministério Público, autoridade policial, auxiliar da justiça ou perito; II - ele próprio tiver desempenhado qualquer dessas funções ou servido como testemunha; III - tiver funcionado como juiz de outra instância, pronunciando-se, de fato ou de direito, sobre a questão; IV - ele próprio, seu cônjuge ou parente consanguíneo ou afim, em linha reta ou colateral até o 3º grau inclusive, for parte ou diretamente interessado no feito.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-253-cpp",
  "artigo": "Art. 253 do CPP",
  "imagem": "/flashcards/artigo-253-cpp.webp",
  "alt": "Imagem de estudo do Art. 253 do CPP sobre juízes parentes em juízos coletivos",
  "pergunta": "Juízes parentes podem servir no mesmo processo em juízo coletivo?",
  "resposta": "Não. Nos juízos coletivos, não podem servir no mesmo processo juízes que forem entre si parentes consanguíneos ou afins, em linha reta ou colateral até o 3º grau inclusive.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-254-cpp",
  "artigo": "Art. 254 do CPP",
  "imagem": "/flashcards/artigo-254-cpp.webp",
  "alt": "Imagem de estudo do Art. 254 do CPP sobre suspeição do juiz",
  "pergunta": "Quais são as hipóteses de suspeição do juiz?",
  "resposta": "O juiz dá-se por suspeito e, se não o fizer, pode ser recusado por qualquer das partes: I - se for amigo íntimo ou inimigo capital de qualquer delas; II - se ele, seu cônjuge, ascendente ou descendente estiver respondendo a processo por fato análogo, sobre cujo caráter criminoso haja controvérsia; III - se ele, seu cônjuge ou parente consanguíneo ou afim até o 3º grau inclusive sustentar demanda ou responder a processo que tenha de ser julgado por qualquer das partes; IV - se tiver aconselhado qualquer das partes; V - se for credor ou devedor, tutor ou curador de qualquer das partes; VI - se for sócio, acionista ou administrador de sociedade interessada no processo.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-255-cpp",
  "artigo": "Art. 255 do CPP",
  "imagem": "/flashcards/artigo-255-cpp.webp",
  "alt": "Imagem de estudo do Art. 255 do CPP sobre impedimento e suspeição por afinidade",
  "pergunta": "A dissolução do casamento faz cessar o impedimento ou a suspeição por afinidade?",
  "resposta": "Sim, em regra: o impedimento ou a suspeição decorrente de parentesco por afinidade cessa pela dissolução do casamento que lhe deu causa, salvo se sobrevierem descendentes. Mas, ainda que o casamento seja dissolvido sem descendentes, não funciona como juiz o sogro, o padrasto, o cunhado, o genro ou o enteado de quem for parte no processo.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-263-cpp",
  "artigo": "Art. 263 do CPP",
  "imagem": "/flashcards/artigo-263-cpp.webp",
  "alt": "Imagem de estudo do Art. 263 do CPP sobre nomeação de defensor ao acusado",
  "pergunta": "Se o acusado não tiver defensor, o que faz o juiz? E quem paga o defensor dativo?",
  "resposta": "Se o acusado não tiver defensor, o juiz nomeia um para ele, ressalvado o direito do acusado de, a todo tempo, nomear outro de sua confiança ou defender-se a si mesmo, caso tenha habilitação. Parágrafo único: o acusado que não for pobre é obrigado a pagar os honorários do defensor dativo, arbitrados pelo juiz.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-265-cpp",
  "artigo": "Art. 265 do CPP",
  "imagem": "/flashcards/artigo-265-cpp.webp",
  "alt": "Imagem de estudo do Art. 265 do CPP sobre abandono do processo pelo defensor",
  "pergunta": "O defensor pode abandonar o processo? O que acontece se faltar à audiência ou abandonar a causa?",
  "resposta": "O defensor não pode abandonar o processo sem justo motivo previamente comunicado ao juiz, sob pena de responder por infração disciplinar perante o órgão correicional competente. § 1º: a audiência pode ser adiada se, por motivo justificado, o defensor não puder comparecer. § 2º: incumbe ao defensor provar o impedimento até a abertura da audiência; não o fazendo, o juiz não adia ato algum e nomeia defensor substituto, ainda que provisoriamente ou só para o efeito do ato. § 3º: em caso de abandono, o acusado é intimado para constituir novo defensor, se quiser; se não for localizado, nomeia-se defensor público ou advogado dativo.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-266-cpp",
  "artigo": "Art. 266 do CPP",
  "imagem": "/flashcards/artigo-266-cpp.webp",
  "alt": "Imagem de estudo do Art. 266 do CPP sobre constituição de defensor sem mandato",
  "pergunta": "A constituição de defensor sempre exige instrumento de mandato?",
  "resposta": "Não. A constituição de defensor independe de instrumento de mandato se o acusado o indicar por ocasião do interrogatório.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-274-cpp",
  "artigo": "Art. 274 do CPP",
  "imagem": "/flashcards/artigo-274-cpp.webp",
  "alt": "Imagem de estudo do Art. 274 do CPP sobre suspeição de serventuários e funcionários da justiça",
  "pergunta": "As regras de suspeição dos juízes alcançam os serventuários e funcionários da justiça?",
  "resposta": "Sim. As prescrições sobre suspeição dos juízes estendem-se aos serventuários e funcionários da justiça, no que lhes for aplicável.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-351-cpp",
  "artigo": "Art. 351 do CPP",
  "imagem": "/flashcards/artigo-351-cpp.webp",
  "alt": "Imagem de estudo do Art. 351 do CPP sobre citação inicial por mandado",
  "pergunta": "Como é feita a citação inicial quando o réu está no território da jurisdição do juiz?",
  "resposta": "A citação inicial faz-se por mandado, quando o réu estiver no território sujeito à jurisdição do juiz que a houver ordenado.",
  "materia": "Direito Processual Penal"
 }, {
  "id": "artigo-351-caput-cpp",
  "artigo": "Art. 351, caput, do CPP",
  "imagem": "/flashcards/artigo-351-caput-cpp.webp",
  "alt": "Imagem de estudo do Art. 351, caput, do CPP sobre citação inicial por mandado",
  "pergunta": "Qual é a regra da citação inicial no território da jurisdição do juiz?",
  "resposta": "A citação inicial faz-se por mandado, quando o réu estiver no território sujeito à jurisdição do juiz que a houver ordenado.",
  "materia": "Direito Processual Penal"
 },

 {
  "id": "artigo-358-cpp",
  "artigo": "Art. 358 do CPP",
  "imagem": "/flashcards/artigo-358-cpp.webp",
  "alt": "Imagem de estudo do Art. 358 do CPP sobre citação do militar",
  "pergunta": "Como se faz a citação do militar?",
  "resposta": "A citação do militar faz-se por intermédio do chefe do respectivo serviço.",
  "materia": "Direito Processual Penal"
 }, {
  "id": "artigo-358-caput-cpp",
  "artigo": "Art. 358, caput, do CPP",
  "imagem": "/flashcards/artigo-358-caput-cpp.webp",
  "alt": "Imagem de estudo do Art. 358, caput, do CPP sobre citação do militar pelo chefe do serviço",
  "pergunta": "Por intermédio de quem é citado o militar?",
  "resposta": "A citação do militar far-se-á por intermédio do chefe do respectivo serviço.",
  "materia": "Direito Processual Penal"
 },

 {
  "id": "artigo-362-cpp",
  "artigo": "Art. 362 do CPP",
  "imagem": "/flashcards/artigo-362-cpp.webp",
  "alt": "Imagem de estudo do Art. 362 do CPP sobre citação com hora certa",
  "pergunta": "O que faz o oficial de justiça se o réu se oculta para não ser citado?",
  "resposta": "Verificando que o réu se oculta para não ser citado, o oficial de justiça certifica a ocorrência e procede à citação com hora certa, na forma estabelecida nos arts. 227 a 229 da Lei nº 5.869, de 11 de janeiro de 1973 - Código de Processo Civil, conforme a remissão do texto. Parágrafo único: completada a citação com hora certa, se o acusado não comparecer, ser-lhe-á nomeado defensor dativo.",
  "materia": "Direito Processual Penal"
 }, {
  "id": "artigo-362-paragrafo-unico-cpp",
  "artigo": "Art. 362, parágrafo único, do CPP",
  "imagem": "/flashcards/artigo-362-paragrafo-unico-cpp.webp",
  "alt": "Imagem de estudo do Art. 362, parágrafo único, do CPP sobre defensor dativo na citação com hora certa",
  "pergunta": "Completada a citação com hora certa, o que acontece se o acusado não comparecer?",
  "resposta": "Ser-lhe-á nomeado defensor dativo. A citação com hora certa não suspende o processo.",
  "materia": "Direito Processual Penal"
 },

 {
  "id": "artigo-367-cpp",
  "artigo": "Art. 367 do CPP",
  "imagem": "/flashcards/artigo-367-cpp.webp",
  "alt": "Imagem de estudo do Art. 367 do CPP sobre processo sem a presença do acusado",
  "pergunta": "Quando o processo segue sem a presença do acusado?",
  "resposta": "O processo segue sem a presença do acusado que, citado ou intimado pessoalmente para qualquer ato, deixar de comparecer sem motivo justificado, ou, no caso de mudança de residência, não comunicar o novo endereço ao juízo.",
  "materia": "Direito Processual Penal"
 }, {
  "id": "artigo-367-caput-cpp",
  "artigo": "Art. 367, caput, do CPP",
  "imagem": "/flashcards/artigo-367-caput-cpp.webp",
  "alt": "Imagem de estudo do Art. 367, caput, do CPP sobre processo sem a presença do acusado",
  "pergunta": "Quando o processo segue sem a presença do acusado?",
  "resposta": "O processo seguirá sem a presença do acusado que, citado ou intimado pessoalmente para qualquer ato, deixar de comparecer sem motivo justificado, ou, no caso de mudança de residência, não comunicar o novo endereço ao juízo.",
  "materia": "Direito Processual Penal"
 },

 {
  "id": "artigo-368-cpp",
  "artigo": "Art. 368 do CPP",
  "imagem": "/flashcards/artigo-368-cpp.webp",
  "alt": "Imagem de estudo do Art. 368 do CPP sobre citação do acusado no estrangeiro",
  "pergunta": "Como é citado o acusado que está no estrangeiro, em lugar sabido? E o prazo de prescrição?",
  "resposta": "Estando o acusado no estrangeiro, em lugar sabido, será citado mediante carta rogatória, suspendendo-se o curso do prazo de prescrição até o seu cumprimento.",
  "materia": "Direito Processual Penal"
 }, {
  "id": "artigo-368-caput-cpp",
  "artigo": "Art. 368, caput, do CPP",
  "imagem": "/flashcards/artigo-368-caput-cpp.webp",
  "alt": "Imagem de estudo do Art. 368, caput, do CPP sobre carta rogatória e prescrição suspensa",
  "pergunta": "Como é citado o acusado no estrangeiro, em lugar sabido, e o que ocorre com a prescrição?",
  "resposta": "Será citado mediante carta rogatória, suspendendo-se o curso do prazo de prescrição até o seu cumprimento.",
  "materia": "Direito Processual Penal"
 },

 {
  "id": "artigo-394-cpp",
  "artigo": "Art. 394 do CPP",
  "imagem": "/flashcards/artigo-394-cpp.webp",
  "alt": "Imagem de estudo do Art. 394 do CPP sobre procedimento comum e especial",
  "pergunta": "Quais são os procedimentos e quando cabe cada rito do procedimento comum?",
  "resposta": "O procedimento será comum ou especial. § 1º: o comum será ordinário, sumário ou sumaríssimo: I - ordinário, quando tiver por objeto crime cuja sanção máxima cominada for igual ou superior a 4 anos de pena privativa de liberdade; II - sumário, quando a sanção máxima cominada for inferior a 4 anos; III - sumaríssimo, para as infrações penais de menor potencial ofensivo, na forma da lei. § 2º: aplica-se a todos os processos o procedimento comum, salvo disposições em contrário do CPP ou de lei especial. § 3º: nos processos de competência do Tribunal do Júri, observam-se os arts. 406 a 497. § 4º: os arts. 395 a 398 aplicam-se a todos os procedimentos penais de primeiro grau, ainda que não regulados no CPP. § 5º: aplicam-se subsidiariamente aos procedimentos especial, sumário e sumaríssimo as disposições do procedimento ordinário.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-395-cpp",
  "artigo": "Art. 395 do CPP",
  "imagem": "/flashcards/artigo-395-cpp.webp",
  "alt": "Imagem de estudo do Art. 395 do CPP sobre rejeição da denúncia ou queixa",
  "pergunta": "Quando a denúncia ou queixa será rejeitada?",
  "resposta": "A denúncia ou queixa será rejeitada quando: I - for manifestamente inepta; II - faltar pressuposto processual ou condição para o exercício da ação penal; ou III - faltar justa causa para o exercício da ação penal.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-396-cpp",
  "artigo": "Art. 396 do CPP",
  "imagem": "/flashcards/artigo-396-cpp.webp",
  "alt": "Imagem de estudo do Art. 396 do CPP sobre citação para responder à acusação",
  "pergunta": "Nos procedimentos ordinário e sumário, recebida a denúncia ou queixa, qual é o prazo para responder à acusação?",
  "resposta": "Nos procedimentos ordinário e sumário, oferecida a denúncia ou queixa, o juiz, se não a rejeitar liminarmente, recebê-la-á e ordenará a citação do acusado para responder à acusação, por escrito, no prazo de 10 dias. Parágrafo único: no caso de citação por edital, o prazo para a defesa começa a fluir a partir do comparecimento pessoal do acusado ou do defensor constituído.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-397-cpp",
  "artigo": "Art. 397 do CPP",
  "imagem": "/flashcards/artigo-397-cpp.webp",
  "alt": "Imagem de estudo do Art. 397 do CPP sobre absolvição sumária",
  "pergunta": "Quando o juiz deve absolver sumariamente o acusado?",
  "resposta": "Após o cumprimento do art. 396-A e seus parágrafos, o juiz deverá absolver sumariamente o acusado quando verificar: I - a existência manifesta de causa excludente da ilicitude do fato; II - a existência manifesta de causa excludente da culpabilidade do agente, salvo inimputabilidade; III - que o fato narrado evidentemente não constitui crime; ou IV - extinta a punibilidade do agente.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-403-cpp",
  "artigo": "Art. 403 do CPP",
  "imagem": "/flashcards/artigo-403-cpp.webp",
  "alt": "Imagem de estudo do Art. 403 do CPP sobre alegações finais orais",
  "pergunta": "Qual é o tempo das alegações finais orais e quando cabem memoriais escritos?",
  "resposta": "Não havendo requerimento de diligências, ou sendo indeferido, serão oferecidas alegações finais orais por 20 minutos, respectivamente, pela acusação e pela defesa, prorrogáveis por mais 10, proferindo o juiz, a seguir, sentença. § 1º: havendo mais de um acusado, o tempo da defesa de cada um será individual. § 2º: ao assistente do Ministério Público, após a manifestação deste, serão concedidos 10 minutos, prorrogando-se por igual período o tempo da defesa. § 3º: considerada a complexidade do caso ou o número de acusados, o juiz poderá conceder às partes o prazo de 5 dias sucessivamente para apresentação de memoriais; nesse caso, terá 10 dias para proferir a sentença.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-414-cpp",
  "artigo": "Art. 414 do CPP",
  "imagem": "/flashcards/artigo-414-cpp.webp",
  "alt": "Imagem de estudo do Art. 414 do CPP sobre impronúncia no Tribunal do Júri",
  "pergunta": "Quando o juiz impronuncia o acusado? Cabe nova denúncia depois?",
  "resposta": "Não se convencendo da materialidade do fato ou da existência de indícios suficientes de autoria ou de participação, o juiz, fundamentadamente, impronunciará o acusado. Parágrafo único: enquanto não ocorrer a extinção da punibilidade, poderá ser formulada nova denúncia ou queixa se houver prova nova.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-421-cpp",
  "artigo": "Art. 421 do CPP",
  "imagem": "/flashcards/artigo-421-cpp.webp",
  "alt": "Imagem de estudo do Art. 421 do CPP sobre remessa dos autos após a pronúncia",
  "pergunta": "Preclusa a decisão de pronúncia, para onde vão os autos? E se surgir circunstância que altere a classificação do crime?",
  "resposta": "Preclusa a decisão de pronúncia, os autos serão encaminhados ao juiz presidente do Tribunal do Júri. § 1º: ainda que preclusa a pronúncia, havendo circunstância superveniente que altere a classificação do crime, o juiz ordenará a remessa dos autos ao Ministério Público. § 2º: em seguida, os autos serão conclusos ao juiz para decisão.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-447-cpp",
  "artigo": "Art. 447 do CPP",
  "imagem": "/flashcards/artigo-447-cpp.webp",
  "alt": "Imagem de estudo do Art. 447 do CPP sobre composição do Tribunal do Júri",
  "pergunta": "Como é composto o Tribunal do Júri e quantos jurados formam o Conselho de Sentença?",
  "resposta": "O Tribunal do Júri é composto por 1 juiz togado, seu presidente, e por 25 jurados sorteados dentre os alistados, 7 dos quais constituirão o Conselho de Sentença em cada sessão de julgamento.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-448-cpp",
  "artigo": "Art. 448 do CPP",
  "imagem": "/flashcards/artigo-448-cpp.webp",
  "alt": "Imagem de estudo do Art. 448 do CPP sobre impedidos de servir no mesmo Conselho de Sentença",
  "pergunta": "Quem está impedido de servir no mesmo Conselho de Sentença?",
  "resposta": "São impedidos de servir no mesmo Conselho: I - marido e mulher; II - ascendente e descendente; III - sogro e genro ou nora; IV - irmãos e cunhados, durante o cunhadio; V - tio e sobrinho; VI - padrasto, madrasta ou enteado. § 1º: o mesmo impedimento ocorre em relação às pessoas que mantenham união estável reconhecida como entidade familiar. § 2º: aplica-se aos jurados o disposto sobre os impedimentos, a suspeição e as incompatibilidades dos juízes togados.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-452-cpp",
  "artigo": "Art. 452 do CPP",
  "imagem": "/flashcards/artigo-452-cpp.webp",
  "alt": "Imagem de estudo do Art. 452 do CPP sobre o mesmo Conselho de Sentença em mais de um processo",
  "pergunta": "O mesmo Conselho de Sentença pode conhecer de mais de um processo no mesmo dia?",
  "resposta": "Sim, se as partes o aceitarem. Nessa hipótese, os integrantes do Conselho deverão prestar novo compromisso.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-581-cpp",
  "artigo": "Art. 581 do CPP",
  "imagem": "/flashcards/artigo-581-cpp.webp",
  "alt": "Imagem de estudo do Art. 581 do CPP sobre hipóteses de recurso em sentido estrito",
  "pergunta": "De quais decisões, despachos ou sentenças cabe recurso em sentido estrito?",
  "resposta": "Caberá recurso em sentido estrito da decisão, despacho ou sentença: I - que não receber a denúncia ou a queixa; II - que concluir pela incompetência do juízo; III - que julgar procedentes as exceções, salvo a de suspeição; IV - que pronunciar o réu; V - que conceder, negar, arbitrar, cassar ou julgar inidônea a fiança, indeferir requerimento de prisão preventiva ou revogá-la, conceder liberdade provisória ou relaxar a prisão em flagrante; VI - revogado; VII - que julgar quebrada a fiança ou perdido o seu valor; VIII - que decretar a prescrição ou julgar, por outro modo, extinta a punibilidade; IX - que indeferir o pedido de reconhecimento da prescrição ou de outra causa extintiva da punibilidade; X - que conceder ou negar a ordem de habeas corpus; XI - que conceder, negar ou revogar a suspensão condicional da pena; XII - que conceder, negar ou revogar livramento condicional; XIII - que anular o processo da instrução criminal, no todo ou em parte; XIV - que incluir jurado na lista geral ou desta o excluir; XV - que denegar a apelação ou a julgar deserta; XVI - que ordenar a suspensão do processo, em virtude de questão prejudicial; XVII - que decidir sobre a unificação de penas; XVIII - que decidir o incidente de falsidade; XIX - que decretar medida de segurança, depois de transitar a sentença em julgado; XX - que impuser medida de segurança por transgressão de outra; XXI - que mantiver ou substituir a medida de segurança, nos casos do art. 774; XXII - que revogar a medida de segurança; XXIII - que deixar de revogar a medida de segurança, nos casos em que a lei admita a revogação; XXIV - que converter a multa em detenção ou em prisão simples; XXV - que recusar homologação à proposta de acordo de não persecução penal, previsto no art. 28-A.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-600-cpp",
  "artigo": "Art. 600 do CPP",
  "imagem": "/flashcards/artigo-600-cpp.webp",
  "alt": "Imagem de estudo do Art. 600 do CPP sobre prazo das razões de apelação",
  "pergunta": "Qual é o prazo para oferecer razões de apelação e quais são as regras dos parágrafos?",
  "resposta": "Assinado o termo de apelação, o apelante e, depois dele, o apelado terão o prazo de 8 dias cada um para oferecer razões, salvo nos processos de contravenção, em que o prazo será de 3 dias. § 1º: se houver assistente, este arrazoará no prazo de 3 dias, após o Ministério Público. § 2º: se a ação penal for movida pela parte ofendida, o Ministério Público terá vista dos autos no prazo do § 1º. § 3º: quando forem dois ou mais os apelantes ou apelados, os prazos serão comuns. § 4º: se o apelante declarar, na petição ou no termo, ao interpor a apelação, que deseja arrazoar na superior instância, os autos serão remetidos ao tribunal ad quem, onde será aberta vista às partes, observados os prazos legais, notificadas as partes pela publicação oficial.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-621-cpp",
  "artigo": "Art. 621 do CPP",
  "imagem": "/flashcards/artigo-621-cpp.webp",
  "alt": "Imagem de estudo do Art. 621 do CPP sobre hipóteses de revisão criminal",
  "pergunta": "Quando será admitida a revisão dos processos findos?",
  "resposta": "A revisão dos processos findos será admitida: I - quando a sentença condenatória for contrária ao texto expresso da lei penal ou à evidência dos autos; II - quando a sentença condenatória se fundar em depoimentos, exames ou documentos comprovadamente falsos; III - quando, após a sentença, se descobrirem novas provas de inocência do condenado ou de circunstância que determine ou autorize diminuição especial da pena.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-630-cpp",
  "artigo": "Art. 630 do CPP",
  "imagem": "/flashcards/artigo-630-cpp.webp",
  "alt": "Imagem de estudo do Art. 630 do CPP sobre indenização na revisão criminal",
  "pergunta": "Na revisão criminal, cabe indenização pelos prejuízos sofridos? Quem paga e quando não é devida?",
  "resposta": "O tribunal, se o interessado o requerer, poderá reconhecer o direito a uma justa indenização pelos prejuízos sofridos. § 1º: por essa indenização, liquidada no juízo cível, responderá a União, se a condenação tiver sido proferida pela justiça do Distrito Federal ou de Território, ou o Estado, se o tiver sido pela respectiva justiça. § 2º: a indenização não será devida: a) se o erro ou a injustiça da condenação proceder de ato ou falta imputável ao próprio impetrante, como a confissão ou a ocultação de prova em seu poder; b) se a acusação houver sido meramente privada.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-654-cpp",
  "artigo": "Art. 654 do CPP",
  "imagem": "/flashcards/artigo-654-cpp.webp",
  "alt": "Imagem de estudo do Art. 654 do CPP sobre quem pode impetrar habeas corpus",
  "pergunta": "Quem pode impetrar habeas corpus, o que deve conter a petição e cabe concessão de ofício?",
  "resposta": "O habeas corpus poderá ser impetrado por qualquer pessoa, em seu favor ou de outrem, bem como pelo Ministério Público. § 1º: a petição conterá: a) o nome da pessoa que sofre ou está ameaçada de sofrer violência ou coação e o de quem exercer a violência, coação ou ameaça; b) a declaração da espécie de constrangimento ou, em caso de simples ameaça de coação, as razões em que funda o seu temor; c) a assinatura do impetrante, ou de alguém a seu rogo, quando não souber ou não puder escrever, e a designação das respectivas residências. § 2º: os juízes e os tribunais têm competência para expedir de ofício ordem de habeas corpus, quando no curso de processo verificarem que alguém sofre ou está na iminência de sofrer coação ilegal.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-252-i-cpp", "artigo": "Art. 252, I, do CPP", "imagem": "/flashcards/artigo-252-i-cpp.webp",
  "alt": "Personagens-chave — Art. 252, I, do CPP",
  "pergunta": "Parente do juiz atuou no caso: ele pode julgar?",
  "resposta": "Art. 252, I, do CPP — impedimento: juiz não exerce jurisdição se cônjuge ou parente até 3º grau tiver funcionado como defensor/advogado, MP, autoridade policial, auxiliar da justiça ou perito.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-252-iii-cpp", "artigo": "Art. 252, III, do CPP", "imagem": "/flashcards/artigo-252-iii-cpp.webp",
  "alt": "Personagens-chave — Art. 252, III, do CPP",
  "pergunta": "Juiz já se pronunciou em outra instância: pode julgar?",
  "resposta": "Art. 252, III, do CPP — impedimento: tiver funcionado como juiz de outra instância, pronunciando-se de fato ou de direito sobre a questão.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-254-i-cpp", "artigo": "Art. 254, I, do CPP", "imagem": "/flashcards/artigo-254-i-cpp.webp",
  "alt": "Personagens-chave — Art. 254, I, do CPP",
  "pergunta": "Juiz amigo íntimo ou inimigo capital: suspeito?",
  "resposta": "Art. 254, I, do CPP — suspeição: juiz amigo íntimo ou inimigo capital de qualquer das partes.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-254-iv-cpp", "artigo": "Art. 254, IV, do CPP", "imagem": "/flashcards/artigo-254-iv-cpp.webp",
  "alt": "Personagens-chave — Art. 254, IV, do CPP",
  "pergunta": "Juiz aconselhou uma parte: suspeito?",
  "resposta": "Art. 254, IV, do CPP — suspeição: juiz tiver aconselhado qualquer das partes.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-394-paragrafo-1-ii-cpp", "artigo": "Art. 394, § 1º, II, do CPP", "imagem": "/flashcards/artigo-394-paragrafo-1-ii-cpp.webp",
  "alt": "Personagens-chave — Art. 394, § 1º, II, do CPP",
  "pergunta": "Quando o procedimento é sumário?",
  "resposta": "Art. 394, § 1º, II, do CPP: procedimento sumário quando a sanção máxima cominada for inferior a 4 anos de pena privativa de liberdade.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-395-i-cpp", "artigo": "Art. 395, I, do CPP", "imagem": "/flashcards/artigo-395-i-cpp.webp",
  "alt": "Personagens-chave — Art. 395, I, do CPP",
  "pergunta": "Denúncia inepta: o que faz o juiz?",
  "resposta": "Art. 395, I, do CPP: a denúncia ou queixa será rejeitada quando for manifestamente inepta.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-397-iv-cpp", "artigo": "Art. 397, IV, do CPP", "imagem": "/flashcards/artigo-397-iv-cpp.webp",
  "alt": "Personagens-chave — Art. 397, IV, do CPP",
  "pergunta": "Fato não é infração penal: absolvição sumária?",
  "resposta": "Art. 397, IV, do CPP: juiz absolve sumariamente quando o fato narrado evidentemente não constitui infração penal.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-581-viii-cpp", "artigo": "Art. 581, VIII, do CPP", "imagem": "/flashcards/artigo-581-viii-cpp.webp",
  "alt": "Personagens-chave — Art. 581, VIII, do CPP",
  "pergunta": "Prescrição decretada: cabe recurso em sentido estrito?",
  "resposta": "Art. 581, VIII, do CPP: cabe recurso em sentido estrito da decisão que decretar a prescrição ou julgar, por outro modo, extinta a punibilidade.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-621-iii-cpp", "artigo": "Art. 621, III, do CPP", "imagem": "/flashcards/artigo-621-iii-cpp.webp",
  "alt": "Personagens-chave — Art. 621, III, do CPP",
  "pergunta": "Novas provas de inocência: revisão criminal?",
  "resposta": "Art. 621, III, do CPP: revisão criminal quando, após a sentença, se descobrirem novas provas de inocência do condenado ou de circunstância que determine ou autorize diminuição especial da pena.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-60-paragrafo-unico-lei-9099", "artigo": "Art. 60, parágrafo único, da Lei 9.099/1995", "imagem": "/flashcards/artigo-60-paragrafo-unico-lei-9099.webp",
  "alt": "Personagens-chave no Juizado Especial Criminal — Art. 60, parágrafo único, da Lei 9.099/1995",
  "pergunta": "Processos reunidos no juízo comum ou no júri: valem transação e composição?",
  "resposta": "Art. 60, parágrafo único, da Lei 9.099/1995 (dentro de Direito Processual Penal): na reunião de processos, perante o juízo comum ou o tribunal do júri, decorrentes da aplicação das regras de conexão e continência, observar-se-ão os institutos da transação penal e da composição dos danos civis. Caput: o Juizado Especial Criminal tem competência para conciliação, julgamento e execução das infrações penais de menor potencial ofensivo.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-66-paragrafo-unico-lei-9099", "artigo": "Art. 66, parágrafo único, da Lei 9.099/1995", "imagem": "/flashcards/artigo-66-paragrafo-unico-lei-9099.webp",
  "alt": "Personagens-chave no Juizado Especial Criminal — Art. 66, parágrafo único, da Lei 9.099/1995",
  "pergunta": "Acusado não encontrado para citação no JECrim: para onde vão as peças?",
  "resposta": "Art. 66, parágrafo único, da Lei 9.099/1995 (dentro de Direito Processual Penal): não encontrado o acusado para ser citado, o Juiz encaminhará as peças existentes ao Juízo comum para adoção do procedimento previsto em lei. Caput: a citação será pessoal e far-se-á no próprio Juizado, sempre que possível, ou por mandado.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-74-caput-lei-9099", "artigo": "Art. 74, caput, da Lei 9.099/1995", "imagem": "/flashcards/artigo-74-caput-lei-9099.webp",
  "alt": "Personagens-chave no Juizado Especial Criminal — Art. 74, caput, da Lei 9.099/1995",
  "pergunta": "Composição dos danos civis homologada: qual é a eficácia?",
  "resposta": "Art. 74, caput, da Lei 9.099/1995 (dentro de Direito Processual Penal): a composição dos danos civis será reduzida a escrito e, homologada pelo Juiz mediante sentença irrecorrível, terá eficácia de título a ser executado no juízo civil competente.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-74-paragrafo-unico-lei-9099", "artigo": "Art. 74, parágrafo único, da Lei 9.099/1995", "imagem": "/flashcards/artigo-74-paragrafo-unico-lei-9099.webp",
  "alt": "Personagens-chave no Juizado Especial Criminal — Art. 74, parágrafo único, da Lei 9.099/1995",
  "pergunta": "Acordo homologado na ação privada ou condicionada: o que acarreta?",
  "resposta": "Art. 74, parágrafo único, da Lei 9.099/1995 (dentro de Direito Processual Penal): tratando-se de ação penal de iniciativa privada ou de ação penal pública condicionada à representação, o acordo homologado acarreta a renúncia ao direito de queixa ou representação.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-82-paragrafo-2-lei-9099", "artigo": "Art. 82, § 2º, da Lei 9.099/1995", "imagem": "/flashcards/artigo-82-paragrafo-2-lei-9099.webp",
  "alt": "Personagens-chave no Juizado Especial Criminal — Art. 82, § 2º, da Lei 9.099/1995",
  "pergunta": "Apelação no JECrim: qual o prazo da resposta escrita do recorrido?",
  "resposta": "Art. 82, § 2º, da Lei 9.099/1995 (dentro de Direito Processual Penal): o recorrido será intimado para oferecer resposta escrita no prazo de dez dias. Caput: da decisão de rejeição da denúncia ou queixa e da sentença caberá apelação, julgada por turma de três Juízes em exercício no primeiro grau.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-89-paragrafo-2-lei-9099", "artigo": "Art. 89, § 2º, da Lei 9.099/1995", "imagem": "/flashcards/artigo-89-paragrafo-2-lei-9099.webp",
  "alt": "Personagens-chave no Juizado Especial Criminal — Art. 89, § 2º, da Lei 9.099/1995",
  "pergunta": "Suspensão condicional do processo: o juiz pode fixar outras condições?",
  "resposta": "Art. 89, § 2º, da Lei 9.099/1995 (dentro de Direito Processual Penal): o Juiz poderá especificar outras condições a que fica subordinada a suspensão, desde que adequadas ao fato e à situação pessoal do acusado. Caput: pena mínima igual ou inferior a um ano, o Ministério Público poderá propor a suspensão do processo por dois a quatro anos.",
  "materia": "Direito Processual Penal"
 },
 {
  "id": "artigo-1-lei-8429",
  "artigo": "Art. 1 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-1-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 1 da Lei 8.429/1992: Sistema de responsabilização e dolo",
  "pergunta": "O que tutela a Lei de Improbidade e o que é dolo para ela?",
  "resposta": "Art. 1º da Lei 8.429/1992 — Sistema de responsabilização: tutela a probidade na organização do Estado e no exercício de suas funções, assegurando a integridade do patrimônio público e social. Só há improbidade nas condutas dolosas dos arts. 9º, 10 e 11 (§ 1º). Dolo (§ 2º) é a vontade livre e consciente de alcançar o resultado ilícito — não basta a voluntariedade do agente. Sem ato doloso com fim ilícito, o mero exercício da função afasta a responsabilidade (§ 3º); divergência interpretativa da lei não configura improbidade (§ 8º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-2-lei-8429",
  "artigo": "Art. 2 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-2-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 2 da Lei 8.429/1992: Conceito de agente público",
  "pergunta": "Quem é agente público para a Lei de Improbidade?",
  "resposta": "Art. 2º da Lei 8.429/1992 — Agente público: o agente político, o servidor público e todo aquele que exerce, ainda que transitoriamente ou sem remuneração, por eleição, nomeação, designação, contratação ou qualquer outra forma de investidura ou vínculo, mandato, cargo, emprego ou função nas entidades do art. 1º. Parágrafo único: quanto a recursos de origem pública, sujeita-se às sanções o particular, pessoa física ou jurídica, que celebra convênio, contrato de repasse, contrato de gestão, termo de parceria, termo de cooperação ou ajuste equivalente com a administração.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-7-lei-8429",
  "artigo": "Art. 7 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-7-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 7 da Lei 8.429/1992: Representação ao Ministério Público",
  "pergunta": "Havendo indícios de improbidade, o que faz a autoridade que conhece os fatos?",
  "resposta": "Art. 7º da Lei 8.429/1992 — Representação ao Ministério Público: se houver indícios de ato de improbidade, a autoridade que conhecer dos fatos representará ao Ministério Público competente, para as providências necessárias.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-8-lei-8429",
  "artigo": "Art. 8 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-8-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 8 da Lei 8.429/1992: Sucessor e herdeiro",
  "pergunta": "Até onde responde o sucessor ou herdeiro de quem causou dano ao erário ou se enriqueceu ilicitamente?",
  "resposta": "Art. 8º da Lei 8.429/1992 — Sucessor ou herdeiro: estão sujeitos apenas à obrigação de reparar o dano até o limite do valor da herança ou do patrimônio transferido.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-lei-8429",
  "artigo": "Art. 9 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9 da Lei 8.429/1992: Enriquecimento ilícito",
  "pergunta": "O que é o ato de improbidade que importa enriquecimento ilícito?",
  "resposta": "Art. 9º da Lei 8.429/1992 — Enriquecimento ilícito: auferir, mediante ato doloso, qualquer tipo de vantagem patrimonial indevida em razão do exercício de cargo, mandato, função, emprego ou atividade nas entidades do art. 1º. Exemplos cobrados: I — receber dinheiro, bem ou vantagem a título de comissão, percentagem, gratificação ou presente de quem tenha interesse atingível por ação ou omissão do agente; II — perceber vantagem para facilitar aquisição, permuta ou locação de bem ou contratação de serviços por preço superior ao de mercado; VIII — aceitar emprego, comissão ou consultoria/assessoramento para pessoa física ou jurídica com interesse suscetível de ser atingido ou amparado por ação ou omissão do agente, durante a atividade.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-i-lei-8429",
  "artigo": "Art. 9º, I, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-i-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, I, da Lei 8.429/1992: Receber comissão, gratificação ou presente de interessado",
  "pergunta": "O que diz o Art. 9º, I, da Lei 8.429/1992?",
  "resposta": "Art. 9º, I, da Lei 8.429/1992 — Receber comissão, gratificação ou presente de interessado: receber, para si ou para outrem, dinheiro, bem móvel ou imóvel, ou qualquer outra vantagem econômica, direta ou indireta, a título de comissão, percentagem, gratificação ou presente de quem tenha interesse, direto ou indireto, que possa ser atingido ou amparado por ação ou omissão decorrente das atribuições do agente público. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-ii-lei-8429",
  "artigo": "Art. 9º, II, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-ii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, II, da Lei 8.429/1992: Vantagem para facilitar negócio acima do mercado",
  "pergunta": "O que diz o Art. 9º, II, da Lei 8.429/1992?",
  "resposta": "Art. 9º, II, da Lei 8.429/1992 — Vantagem para facilitar negócio acima do mercado: perceber vantagem econômica, direta ou indireta, para facilitar a aquisição, permuta ou locação de bem móvel ou imóvel, ou a contratação de serviços, por preço superior ao valor de mercado. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-viii-lei-8429",
  "artigo": "Art. 9º, VIII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-viii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, VIII, da Lei 8.429/1992: Aceitar emprego ou consultoria de interessado",
  "pergunta": "O que diz o Art. 9º, VIII, da Lei 8.429/1992?",
  "resposta": "Art. 9º, VIII, da Lei 8.429/1992 — Aceitar emprego ou consultoria de interessado: aceitar emprego, comissão ou exercer atividade de consultoria ou assessoramento para pessoa física ou jurídica que tenha interesse suscetível de ser atingido ou amparado por ação ou omissão decorrente das atribuições do agente público, durante a atividade. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-iii-lei-8429",
  "artigo": "Art. 9º, III, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-iii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, III, da Lei 8.429/1992: Vantagem para facilitar negócio público abaixo do mercado",
  "pergunta": "O que diz o Art. 9º, III, da Lei 8.429/1992?",
  "resposta": "Art. 9º, III, da Lei 8.429/1992 — Vantagem para facilitar negócio público abaixo do mercado: perceber vantagem econômica, direta ou indireta, para facilitar a alienação, permuta ou locação de bem público ou o fornecimento de serviço por parte de entidade referida no art. 1º, por preço inferior ao valor de mercado. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-iv-lei-8429",
  "artigo": "Art. 9º, IV, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-iv-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, IV, da Lei 8.429/1992: Usar bem/servidor público em obra ou serviço particular",
  "pergunta": "O que diz o Art. 9º, IV, da Lei 8.429/1992?",
  "resposta": "Art. 9º, IV, da Lei 8.429/1992 — Usar bem/servidor público em obra ou serviço particular: utilizar, em obra ou serviço particular, veículos, máquinas, equipamentos ou material de qualquer natureza, bem como o trabalho de servidores públicos, empregados ou terceiros contratados por entidades referidas no art. 1º. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-v-lei-8429",
  "artigo": "Art. 9º, V, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-v-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, V, da Lei 8.429/1992: Vantagem para tolerar atividade ilícita",
  "pergunta": "O que diz o Art. 9º, V, da Lei 8.429/1992?",
  "resposta": "Art. 9º, V, da Lei 8.429/1992 — Vantagem para tolerar atividade ilícita: receber vantagem econômica de qualquer natureza, direta ou indireta, para tolerar a exploração ou a prática de jogos de azar, de lenocínio, de narcotráfico, de contrabando, de usura ou de qualquer outra atividade ilícita, ou aceitar promessa de tal vantagem. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-vi-lei-8429",
  "artigo": "Art. 9º, VI, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-vi-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, VI, da Lei 8.429/1992: Vantagem para declaração falsa de medição/qualidade",
  "pergunta": "O que diz o Art. 9º, VI, da Lei 8.429/1992?",
  "resposta": "Art. 9º, VI, da Lei 8.429/1992 — Vantagem para declaração falsa de medição/qualidade: receber vantagem econômica de qualquer natureza, direta ou indireta, para fazer declaração falsa sobre medição ou avaliação em obras públicas ou qualquer outra, ou sobre quantidade, peso, medida, qualidade ou característica de mercadorias ou bens fornecidos a qualquer das entidades referidas no art. 1º. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-vii-lei-8429",
  "artigo": "Art. 9º, VII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-vii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, VII, da Lei 8.429/1992: Patrimônio desproporcional à renda",
  "pergunta": "O que diz o Art. 9º, VII, da Lei 8.429/1992?",
  "resposta": "Art. 9º, VII, da Lei 8.429/1992 — Patrimônio desproporcional à renda: adquirir, para si ou para outrem, no exercício de mandato, cargo, emprego ou função pública, bens de qualquer natureza cujo valor seja desproporcional à evolução do patrimônio ou à renda do agente público. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-ix-lei-8429",
  "artigo": "Art. 9º, IX, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-ix-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, IX, da Lei 8.429/1992: Vantagem para intermediar verba pública",
  "pergunta": "O que diz o Art. 9º, IX, da Lei 8.429/1992?",
  "resposta": "Art. 9º, IX, da Lei 8.429/1992 — Vantagem para intermediar verba pública: perceber vantagem econômica, direta ou indireta, para intermediar a liberação ou aplicação de verba pública de qualquer natureza. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-x-lei-8429",
  "artigo": "Art. 9º, X, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-x-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, X, da Lei 8.429/1992: Vantagem para omitir ato de ofício",
  "pergunta": "O que diz o Art. 9º, X, da Lei 8.429/1992?",
  "resposta": "Art. 9º, X, da Lei 8.429/1992 — Vantagem para omitir ato de ofício: receber vantagem econômica de qualquer natureza, direta ou indireta, para omitir ato de ofício, providência ou declaração a que esteja obrigado. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-xi-lei-8429",
  "artigo": "Art. 9º, XI, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-xi-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, XI, da Lei 8.429/1992: Incorporar bem/verba pública ao patrimônio",
  "pergunta": "O que diz o Art. 9º, XI, da Lei 8.429/1992?",
  "resposta": "Art. 9º, XI, da Lei 8.429/1992 — Incorporar bem/verba pública ao patrimônio: incorporar, por qualquer forma, ao seu patrimônio, bens, rendas, verbas ou valores integrantes do acervo patrimonial das entidades referidas no art. 1º. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-9-xii-lei-8429",
  "artigo": "Art. 9º, XII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-9-xii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 9º, XII, da Lei 8.429/1992: Usar bem/verba pública em proveito próprio",
  "pergunta": "O que diz o Art. 9º, XII, da Lei 8.429/1992?",
  "resposta": "Art. 9º, XII, da Lei 8.429/1992 — Usar bem/verba pública em proveito próprio: usar, em proveito próprio, bens, rendas, verbas ou valores integrantes do acervo patrimonial das entidades referidas no art. 1º. Sanção (art. 12, I): perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-lei-8429",
  "artigo": "Art. 10 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10 da Lei 8.429/1992: Dano ao erário (lesão ao erário)",
  "pergunta": "O que é o ato de improbidade que causa dano/lesão ao erário?",
  "resposta": "Art. 10 da Lei 8.429/1992 — Dano ao erário (lesão ao erário): qualquer ação ou omissão dolosa que enseje, efetiva e comprovadamente, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação dos bens ou haveres das entidades do art. 1º. Exige dolo e perda patrimonial efetiva e comprovada; sem perda efetiva pela inobservância de formalidades, não há ressarcimento (§ 1º); mera perda da atividade econômica não é improbidade, salvo dolo com essa finalidade (§ 2º). Inciso XXI revogado — fora. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-i-lei-8429",
  "artigo": "Art. 10, I, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-i-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, I, da Lei 8.429/1992: Dano ao erário — Incorporação indevida ao patrimônio particular",
  "pergunta": "O que diz o Art. 10, I, da Lei 8.429/1992?",
  "resposta": "Art. 10, I, da Lei 8.429/1992 — Dano ao erário: Incorporação indevida ao patrimônio particular: facilitar ou concorrer, por qualquer forma, para a indevida incorporação ao patrimônio particular, de pessoa física ou jurídica, de bens, de rendas, de verbas ou de valores integrantes do acervo patrimonial das entidades referidas no art. 1º desta Lei. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-ii-lei-8429",
  "artigo": "Art. 10, II, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-ii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, II, da Lei 8.429/1992: Dano ao erário — Privado utiliza bem/verba pública sem formalidades",
  "pergunta": "O que diz o Art. 10, II, da Lei 8.429/1992?",
  "resposta": "Art. 10, II, da Lei 8.429/1992 — Dano ao erário: Privado utiliza bem/verba pública sem formalidades: permitir ou concorrer para que pessoa física ou jurídica privada utilize bens, rendas, verbas ou valores integrantes do acervo patrimonial das entidades mencionadas no art. 1º desta lei, sem a observância das formalidades legais ou regulamentares aplicáveis à espécie. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-iii-lei-8429",
  "artigo": "Art. 10, III, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-iii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, III, da Lei 8.429/1992: Dano ao erário — Doar bem/verba pública sem formalidades",
  "pergunta": "O que diz o Art. 10, III, da Lei 8.429/1992?",
  "resposta": "Art. 10, III, da Lei 8.429/1992 — Dano ao erário: Doar bem/verba pública sem formalidades: doar à pessoa física ou jurídica bem como ao ente despersonalizado, ainda que de fins educativos ou assistências, bens, rendas, verbas ou valores do patrimônio de qualquer das entidades mencionadas no art. 1º desta lei, sem observância das formalidades legais e regulamentares aplicáveis à espécie. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-iv-lei-8429",
  "artigo": "Art. 10, IV, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-iv-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, IV, da Lei 8.429/1992: Dano ao erário — Alienar bem público abaixo do mercado",
  "pergunta": "O que diz o Art. 10, IV, da Lei 8.429/1992?",
  "resposta": "Art. 10, IV, da Lei 8.429/1992 — Dano ao erário: Alienar bem público abaixo do mercado: permitir ou facilitar a alienação, permuta ou locação de bem integrante do patrimônio de qualquer das entidades referidas no art. 1º desta lei, ou ainda a prestação de serviço por parte delas, por preço inferior ao de mercado. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-v-lei-8429",
  "artigo": "Art. 10, V, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-v-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, V, da Lei 8.429/1992: Dano ao erário — Comprar acima do mercado — superfaturamento",
  "pergunta": "O que diz o Art. 10, V, da Lei 8.429/1992?",
  "resposta": "Art. 10, V, da Lei 8.429/1992 — Dano ao erário: Comprar acima do mercado — superfaturamento: permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-vi-lei-8429",
  "artigo": "Art. 10, VI, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-vi-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, VI, da Lei 8.429/1992: Dano ao erário — Operação financeira sem normas ou garantia inidônea",
  "pergunta": "O que diz o Art. 10, VI, da Lei 8.429/1992?",
  "resposta": "Art. 10, VI, da Lei 8.429/1992 — Dano ao erário: Operação financeira sem normas ou garantia inidônea: realizar operação financeira sem observância das normas legais e regulamentares ou aceitar garantia insuficiente ou inidônea. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-vii-lei-8429",
  "artigo": "Art. 10, VII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-vii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, VII, da Lei 8.429/1992: Dano ao erário — Benefício administrativo/fiscal sem formalidades",
  "pergunta": "O que diz o Art. 10, VII, da Lei 8.429/1992?",
  "resposta": "Art. 10, VII, da Lei 8.429/1992 — Dano ao erário: Benefício administrativo/fiscal sem formalidades: conceder benefício administrativo ou fiscal sem a observância das formalidades legais ou regulamentares aplicáveis à espécie. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-viii-lei-8429",
  "artigo": "Art. 10, VIII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-viii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, VIII, da Lei 8.429/1992: Dano ao erário — Frustrar licitação ou dispensá-la indevidamente",
  "pergunta": "O que diz o Art. 10, VIII, da Lei 8.429/1992?",
  "resposta": "Art. 10, VIII, da Lei 8.429/1992 — Dano ao erário: Frustrar licitação ou dispensá-la indevidamente: frustrar a licitude de processo licitatório ou de processo seletivo para celebração de parcerias com entidades sem fins lucrativos, ou dispensá-los indevidamente, acarretando perda patrimonial efetiva. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-ix-lei-8429",
  "artigo": "Art. 10, IX, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-ix-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, IX, da Lei 8.429/1992: Dano ao erário — Despesa não autorizada",
  "pergunta": "O que diz o Art. 10, IX, da Lei 8.429/1992?",
  "resposta": "Art. 10, IX, da Lei 8.429/1992 — Dano ao erário: Despesa não autorizada: ordenar ou permitir a realização de despesas não autorizadas em lei ou regulamento. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-x-lei-8429",
  "artigo": "Art. 10, X, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-x-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, X, da Lei 8.429/1992: Dano ao erário — Arrecadação ilícita e conservação do patrimônio",
  "pergunta": "O que diz o Art. 10, X, da Lei 8.429/1992?",
  "resposta": "Art. 10, X, da Lei 8.429/1992 — Dano ao erário: Arrecadação ilícita e conservação do patrimônio: agir ilicitamente na arrecadação de tributo ou de renda, bem como no que diz respeito à conservação do patrimônio público. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xi-lei-8429",
  "artigo": "Art. 10, XI, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xi-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XI, da Lei 8.429/1992: Dano ao erário — Liberar verba pública irregular — direcionamento indevido",
  "pergunta": "O que diz o Art. 10, XI, da Lei 8.429/1992?",
  "resposta": "Art. 10, XI, da Lei 8.429/1992 — Dano ao erário: Liberar verba pública irregular — direcionamento indevido: liberar verba pública sem a estrita observância das normas pertinentes ou influir de qualquer forma para a sua aplicação irregular. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xii-lei-8429",
  "artigo": "Art. 10, XII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XII, da Lei 8.429/1992: Dano ao erário — Terceiro se enriquece ilicitamente",
  "pergunta": "O que diz o Art. 10, XII, da Lei 8.429/1992?",
  "resposta": "Art. 10, XII, da Lei 8.429/1992 — Dano ao erário: Terceiro se enriquece ilicitamente: permitir, facilitar ou concorrer para que terceiro se enriqueça ilicitamente. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xiii-lei-8429",
  "artigo": "Art. 10, XIII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xiii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XIII, da Lei 8.429/1992: Dano ao erário — Uso de bens/servidores em obra ou serviço particular",
  "pergunta": "O que diz o Art. 10, XIII, da Lei 8.429/1992?",
  "resposta": "Art. 10, XIII, da Lei 8.429/1992 — Dano ao erário: Uso de bens/servidores em obra ou serviço particular: permitir que se utilize, em obra ou serviço particular, veículos, máquinas, equipamentos ou material de qualquer natureza, de propriedade ou à disposição de qualquer das entidades mencionadas no art. 1º desta lei, bem como o trabalho de servidor público, empregados ou terceiros contratados por essas entidades. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xiv-lei-8429",
  "artigo": "Art. 10, XIV, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xiv-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XIV, da Lei 8.429/1992: Dano ao erário — Gestão associada sem formalidades",
  "pergunta": "O que diz o Art. 10, XIV, da Lei 8.429/1992?",
  "resposta": "Art. 10, XIV, da Lei 8.429/1992 — Dano ao erário: Gestão associada sem formalidades: celebrar contrato ou outro instrumento que tenha por objeto a prestação de serviços públicos por meio da gestão associada sem observar as formalidades previstas na lei. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xv-lei-8429",
  "artigo": "Art. 10, XV, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xv-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XV, da Lei 8.429/1992: Dano ao erário — Rateio de consórcio sem dotação ou formalidades",
  "pergunta": "O que diz o Art. 10, XV, da Lei 8.429/1992?",
  "resposta": "Art. 10, XV, da Lei 8.429/1992 — Dano ao erário: Rateio de consórcio sem dotação ou formalidades: celebrar contrato de rateio de consórcio público sem suficiente e prévia dotação orçamentária, ou sem observar as formalidades previstas na lei. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xvi-lei-8429",
  "artigo": "Art. 10, XVI, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xvi-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XVI, da Lei 8.429/1992: Dano ao erário — Verba de parceria incorporada ao patrimônio particular",
  "pergunta": "O que diz o Art. 10, XVI, da Lei 8.429/1992?",
  "resposta": "Art. 10, XVI, da Lei 8.429/1992 — Dano ao erário: Verba de parceria incorporada ao patrimônio particular: facilitar ou concorrer, por qualquer forma, para a incorporação, ao patrimônio particular de pessoa física ou jurídica, de bens, rendas, verbas ou valores públicos transferidos pela administração pública a entidades privadas mediante celebração de parcerias, sem a observância das formalidades legais ou regulamentares aplicáveis à espécie. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xvii-lei-8429",
  "artigo": "Art. 10, XVII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xvii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XVII, da Lei 8.429/1992: Dano ao erário — Privado utiliza verba de parceria sem formalidades",
  "pergunta": "O que diz o Art. 10, XVII, da Lei 8.429/1992?",
  "resposta": "Art. 10, XVII, da Lei 8.429/1992 — Dano ao erário: Privado utiliza verba de parceria sem formalidades: permitir ou concorrer para que pessoa física ou jurídica privada utilize bens, rendas, verbas ou valores públicos transferidos pela administração pública a entidade privada mediante celebração de parcerias, sem a observância das formalidades legais ou regulamentares aplicáveis à espécie. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xviii-lei-8429",
  "artigo": "Art. 10, XVIII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xviii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XVIII, da Lei 8.429/1992: Dano ao erário — Celebrar parceria sem formalidades",
  "pergunta": "O que diz o Art. 10, XVIII, da Lei 8.429/1992?",
  "resposta": "Art. 10, XVIII, da Lei 8.429/1992 — Dano ao erário: Celebrar parceria sem formalidades: celebrar parcerias da administração pública com entidades privadas sem a observância das formalidades legais ou regulamentares aplicáveis à espécie. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xix-lei-8429",
  "artigo": "Art. 10, XIX, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xix-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XIX, da Lei 8.429/1992: Dano ao erário — Ilícito em parceria: celebração, fiscalização e contas",
  "pergunta": "O que diz o Art. 10, XIX, da Lei 8.429/1992?",
  "resposta": "Art. 10, XIX, da Lei 8.429/1992 — Dano ao erário: Ilícito em parceria: celebração, fiscalização e contas: agir para a configuração de ilícito na celebração, na fiscalização e na análise das prestações de contas de parcerias firmadas pela administração pública com entidades privadas. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xx-lei-8429",
  "artigo": "Art. 10, XX, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xx-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XX, da Lei 8.429/1992: Dano ao erário — Liberar recurso de parceria irregular",
  "pergunta": "O que diz o Art. 10, XX, da Lei 8.429/1992?",
  "resposta": "Art. 10, XX, da Lei 8.429/1992 — Dano ao erário: Liberar recurso de parceria irregular: liberar recursos de parcerias firmadas pela administração pública com entidades privadas sem a estrita observância das normas pertinentes ou influir de qualquer forma para a sua aplicação irregular. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-10-xxii-lei-8429",
  "artigo": "Art. 10, XXII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-10-xxii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 10, XXII, da Lei 8.429/1992: Dano ao erário — Benefício tributário contrário à LC 116/2003 (ISS)",
  "pergunta": "O que diz o Art. 10, XXII, da Lei 8.429/1992?",
  "resposta": "Art. 10, XXII, da Lei 8.429/1992 — Dano ao erário: Benefício tributário contrário à LC 116/2003 (ISS): conceder, aplicar ou manter benefício financeiro ou tributário contrário ao que dispõem o caput e o § 1º do art. 8º-A da Lei Complementar nº 116, de 31 de julho de 2003. Sanção (art. 12, II): perda dos bens ou valores acrescidos ilicitamente, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-11-lei-8429",
  "artigo": "Art. 11 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-11-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 11 da Lei 8.429/1992: Atos contra os princípios da administração",
  "pergunta": "O que é o ato de improbidade que atenta contra os princípios da administração pública?",
  "resposta": "Art. 11 da Lei 8.429/1992 — Atos contra os princípios: ação ou omissão dolosa que viole os deveres de honestidade, imparcialidade e legalidade, caracterizada por uma das condutas dos incisos vigentes — III: revelar fato ou circunstância em segredo, propiciando beneficiamento por informação privilegiada ou risco à segurança da sociedade e do Estado; IV: negar publicidade aos atos oficiais, salvo imprescindibilidade para a segurança ou hipóteses legais; V: frustrar, em ofensa à imparcialidade, o caráter concorrencial de concurso, chamamento ou licitação para benefício próprio ou de terceiros; VI: deixar de prestar contas, podendo fazê-lo, para ocultar irregularidades; XI: nomear cônjuge, companheiro ou parente até o 3º grau para cargo em comissão, de confiança ou função gratificada (nepotismo); XII: publicidade com recursos do erário para enaltecimento e personalização do agente. Exige lesividade relevante (§ 4º) e independe de dano ao erário e de enriquecimento ilícito. Atenção: os incisos I, II, VII, VIII, IX e X foram revogados pela Lei 14.230/2021.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-11-iii-lei-8429",
  "artigo": "Art. 11, III, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-11-iii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 11, III, da Lei 8.429/1992: Revelar segredo: informação privilegiada",
  "pergunta": "O que diz o Art. 11, III, da Lei 8.429/1992?",
  "resposta": "Art. 11, III, da Lei 8.429/1992 — Revelar segredo: informação privilegiada: revelar fato ou circunstância de que tem ciência em razão das atribuições e que deva permanecer em segredo, propiciando beneficiamento por informação privilegiada ou colocando em risco a segurança da sociedade e do Estado. Sanção (art. 12, III): multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 4 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-11-iv-lei-8429",
  "artigo": "Art. 11, IV, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-11-iv-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 11, IV, da Lei 8.429/1992: Negar publicidade aos atos oficiais",
  "pergunta": "O que diz o Art. 11, IV, da Lei 8.429/1992?",
  "resposta": "Art. 11, IV, da Lei 8.429/1992 — Negar publicidade aos atos oficiais: negar publicidade aos atos oficiais, salvo em razão de sua imprescindibilidade para a segurança da sociedade e do Estado ou de outras hipóteses instituídas em lei. Sanção (art. 12, III): multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 4 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-11-v-lei-8429",
  "artigo": "Art. 11, V, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-11-v-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 11, V, da Lei 8.429/1992: Frustrar concorrência de concurso/licitação",
  "pergunta": "O que diz o Art. 11, V, da Lei 8.429/1992?",
  "resposta": "Art. 11, V, da Lei 8.429/1992 — Frustrar concorrência de concurso/licitação: frustrar, em ofensa à imparcialidade, o caráter concorrencial de concurso público, de chamamento ou de procedimento licitatório, com vistas à obtenção de benefício próprio, direto ou indireto, ou de terceiros. Sanção (art. 12, III): multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 4 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-11-vi-lei-8429",
  "artigo": "Art. 11, VI, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-11-vi-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 11, VI, da Lei 8.429/1992: Deixar de prestar contas para ocultar irregularidades",
  "pergunta": "O que diz o Art. 11, VI, da Lei 8.429/1992?",
  "resposta": "Art. 11, VI, da Lei 8.429/1992 — Deixar de prestar contas para ocultar irregularidades: deixar de prestar contas quando esteja obrigado a fazê-lo, desde que disponha das condições para isso, com vistas a ocultar irregularidades. Sanção (art. 12, III): multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 4 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-11-xi-lei-8429",
  "artigo": "Art. 11, XI, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-11-xi-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 11, XI, da Lei 8.429/1992: Nepotismo",
  "pergunta": "O que diz o Art. 11, XI, da Lei 8.429/1992?",
  "resposta": "Art. 11, XI, da Lei 8.429/1992 — Nepotismo: nomear cônjuge, companheiro ou parente em linha reta, colateral ou por afinidade, até o terceiro grau, inclusive, da autoridade nomeante ou de servidor da mesma pessoa jurídica investido em cargo de direção, chefia ou assessoramento, para o exercício de cargo em comissão ou de confiança ou, ainda, de função gratificada na administração pública direta e indireta em qualquer dos poderes da União, dos Estados, do Distrito Federal e dos Municípios, incluído o ajuste mediante designações recíprocas. Sanção (art. 12, III): multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 4 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-11-xii-lei-8429",
  "artigo": "Art. 11, XII, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-11-xii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 11, XII, da Lei 8.429/1992: Publicidade oficial para promoção pessoal",
  "pergunta": "O que diz o Art. 11, XII, da Lei 8.429/1992?",
  "resposta": "Art. 11, XII, da Lei 8.429/1992 — Publicidade oficial para promoção pessoal: praticar, no âmbito da administração pública e com recursos do erário, ato de publicidade que contrarie o disposto no § 1º do art. 37 da Constituição Federal, de forma a promover inequívoco enaltecimento do agente público e personalização de atos, programas, obras, serviços ou campanhas dos órgãos públicos. Sanção (art. 12, III): multa civil de até 24 vezes a remuneração do agente e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 4 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-12-lei-8429",
  "artigo": "Art. 12 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-12-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 12 da Lei 8.429/1992: Sanções da improbidade",
  "pergunta": "Quais são as sanções da improbidade em cada hipótese?",
  "resposta": "Art. 12 da Lei 8.429/1992 — Sanções, aplicáveis isolada ou cumulativamente conforme a gravidade, além do ressarcimento integral do dano e das sanções penais, civis e administrativas: I (art. 9º, enriquecimento ilícito) — perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios/incentivos fiscais ou creditícios por até 14 anos; II (art. 10, lesão ao erário) — perda dos bens acrescidos ilicitamente, se houver, perda da função, suspensão dos direitos políticos até 12 anos, multa equivalente ao dano e proibição de contratar/receber benefícios por até 12 anos; III (art. 11, princípios) — multa civil de até 24 vezes a remuneração do agente e proibição de contratar/receber benefícios por até 4 anos. Na responsabilização da pessoa jurídica, consideram-se os efeitos econômicos e sociais das sanções (§ 3º). As sanções só se executam após o trânsito em julgado (§ 9º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-12-i-lei-8429",
  "artigo": "Art. 12, I, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-12-i-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 12, I, da Lei 8.429/1992: Sanções do enriquecimento ilícito (art. 9º)",
  "pergunta": "O que diz o Art. 12, I, da Lei 8.429/1992?",
  "resposta": "Art. 12, I, da Lei 8.429/1992 — Sanções do enriquecimento ilícito (art. 9º): perda dos bens ou valores acrescidos ilicitamente ao patrimônio, perda da função pública, suspensão dos direitos políticos até 14 anos, pagamento de multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o poder público ou receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente, ainda que por intermédio de pessoa jurídica da qual seja sócio majoritário, pelo prazo não superior a 14 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-12-ii-lei-8429",
  "artigo": "Art. 12, II, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-12-ii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 12, II, da Lei 8.429/1992: Sanções do dano ao erário (art. 10)",
  "pergunta": "O que diz o Art. 12, II, da Lei 8.429/1992?",
  "resposta": "Art. 12, II, da Lei 8.429/1992 — Sanções do dano ao erário (art. 10): perda dos bens ou valores acrescidos ilicitamente ao patrimônio, se concorrer esta circunstância, perda da função pública, suspensão dos direitos políticos até 12 anos, pagamento de multa civil equivalente ao valor do dano e proibição de contratar com o poder público ou receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente, ainda que por intermédio de pessoa jurídica da qual seja sócio majoritário, pelo prazo não superior a 12 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-12-iii-lei-8429",
  "artigo": "Art. 12, III, da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-12-iii-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 12, III, da Lei 8.429/1992: Sanções dos atos contra princípios (art. 11)",
  "pergunta": "O que diz o Art. 12, III, da Lei 8.429/1992?",
  "resposta": "Art. 12, III, da Lei 8.429/1992 — Sanções dos atos contra princípios (art. 11): pagamento de multa civil de até 24 vezes o valor da remuneração percebida pelo agente e proibição de contratar com o poder público ou receber benefícios ou incentivos fiscais ou creditícios, direta ou indiretamente, ainda que por intermédio de pessoa jurídica da qual seja sócio majoritário, pelo prazo não superior a 4 anos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-13-lei-8429",
  "artigo": "Art. 13 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-13-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 13 da Lei 8.429/1992: Declaração de imposto de renda",
  "pergunta": "O que condiciona a posse e o exercício do agente público?",
  "resposta": "Art. 13 da Lei 8.429/1992 — Declaração de imposto de renda: a posse e o exercício do agente público ficam condicionados à apresentação da declaração de imposto de renda e proventos de qualquer natureza apresentada à Secretaria Especial da Receita Federal, arquivada no serviço de pessoal competente. A declaração é atualizada anualmente e na data em que o agente deixar o mandato, cargo, emprego ou função (§ 2º). Recusar-se a prestá-la no prazo ou prestá-la falsa: pena de demissão, sem prejuízo de outras sanções (§ 3º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-15-lei-8429",
  "artigo": "Art. 15 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-15-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 15 da Lei 8.429/1992: Ciência ao MP e ao Tribunal de Contas",
  "pergunta": "A quem a comissão processante dá conhecimento do procedimento de improbidade?",
  "resposta": "Art. 15 da Lei 8.429/1992 — Ciência do procedimento: a comissão processante dará conhecimento ao Ministério Público e ao Tribunal ou Conselho de Contas da existência de procedimento administrativo para apurar ato de improbidade. Parágrafo único: o Ministério Público ou o Tribunal/Conselho de Contas poderá, a requerimento, designar representante para acompanhar o procedimento administrativo.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-16-lei-8429",
  "artigo": "Art. 16 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-16-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 16 da Lei 8.429/1992: Indisponibilidade de bens",
  "pergunta": "Como funciona a indisponibilidade de bens na ação de improbidade?",
  "resposta": "Art. 16 da Lei 8.429/1992 — Indisponibilidade de bens: na ação por improbidade pode ser formulado, em caráter antecedente ou incidente, pedido de indisponibilidade de bens dos réus, para garantir a integral recomposição do erário ou do acréscimo patrimonial do enriquecimento ilícito. O valor considera a estimativa de dano da petição inicial e pode ser substituído por caução idônea, fiança bancária ou seguro-garantia judicial, a requerimento do réu (§ 6º). Da decisão que deferir ou indeferir a medida cabe agravo de instrumento (§ 9º). Recai só sobre bens que assegurem o ressarcimento do dano ao erário, sem incidir sobre multa civil ou acréscimo de atividade lícita (§ 10); é vedada sobre até 40 salários mínimos em poupança, aplicações ou conta-corrente (§ 13) e sobre o bem de família, salvo se fruto de vantagem indevida do art. 9º (§ 14).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-17-lei-8429",
  "artigo": "Art. 17 da Lei 8.429/1992",
  "imagem": "/flashcards/artigo-17-lei-8429.webp",
  "alt": "Servidor na repartição — Art. 17 da Lei 8.429/1992: Ação de improbidade",
  "pergunta": "Quem propõe a ação de improbidade e qual é o procedimento?",
  "resposta": "Art. 17 da Lei 8.429/1992 — Ação de improbidade: será proposta pelo Ministério Público e seguirá o procedimento comum do CPC, salvo o disposto na própria lei. Foro do local do dano ou da pessoa jurídica prejudicada (§ 4º-A). A inicial individualiza a conduta e aponta os elementos probatórios mínimos (§ 6º); citada, a parte contesta em prazo comum de 30 dias (§ 7º). Da decisão que rejeitar questões preliminares da contestação cabe agravo de instrumento (§ 9º-A), como das decisões interlocutórias em geral (§ 21). A pessoa jurídica interessada é intimada para, querendo, intervir (§ 14).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-30-lei-10261",
  "artigo": "Art. 30 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-30-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 30 da Lei 10.261/1968: Reintegração",
  "pergunta": "O que é a reintegração do funcionário?",
  "resposta": "Art. 30 da Lei 10.261/1968 — Reintegração: é o reingresso no serviço público, decorrente de decisão judicial passada em julgado, com ressarcimento de prejuízos resultantes do afastamento.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-31-lei-10261",
  "artigo": "Art. 31 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-31-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 31 da Lei 10.261/1968: Cargo da reintegração",
  "pergunta": "Em que cargo se faz a reintegração?",
  "resposta": "Art. 31 da Lei 10.261/1968 — Cargo da reintegração: será feita no cargo anteriormente ocupado e, se transformado, no cargo resultante. Se o cargo estiver preenchido, o ocupante será exonerado ou reconduzido ao cargo que ocupava, sem direito a indenização (§ 1º). Se extinto, a reintegração se faz em cargo equivalente, respeitada a habilitação profissional, ou, não sendo possível, o reintegrado fica em disponibilidade no cargo que exercia (§ 2º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-57-lei-10261",
  "artigo": "Art. 57 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-57-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 57 da Lei 10.261/1968: Exercício",
  "pergunta": "O que é o exercício do cargo?",
  "resposta": "Art. 57 da Lei 10.261/1968 — Exercício: é o ato pelo qual o funcionário assume as atribuições e responsabilidades do cargo. O início, a interrupção e o reinício do exercício são registrados no assentamento individual (§ 1º) e comunicados ao órgão competente pelo chefe da repartição ou serviço da lotação (§ 2º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-60-lei-10261",
  "artigo": "Art. 60 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-60-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 60 da Lei 10.261/1968: Prazo para entrar em exercício",
  "pergunta": "Qual é o prazo para entrar em exercício e o que acontece se não entrar?",
  "resposta": "Art. 60 da Lei 10.261/1968 — Prazo do exercício: o exercício do cargo terá início dentro de 30 dias, contados da data da posse (I) ou da publicação oficial do ato, no caso de remoção (II). Os prazos podem ser prorrogados por 30 dias, a requerimento do interessado e a juízo da autoridade competente (§ 1º). O funcionário que não entrar em exercício dentro do prazo será exonerado (§ 4º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-75-lei-10261",
  "artigo": "Art. 75 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-75-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 75 da Lei 10.261/1968: Afastamento para competição desportiva",
  "pergunta": "Como é o afastamento para competições desportivas?",
  "resposta": "Art. 75 da Lei 10.261/1968 — Afastamento desportivo: o funcionário, devidamente autorizado pelo Governador, poderá afastar-se do cargo para participar de provas de competições desportivas, dentro ou fora do Estado, precedido de requisição justificada do órgão competente (§ 1º). Afastamento por prazo certo (§ 2º): I — sem prejuízo do vencimento ou remuneração, quando representar o Brasil ou o Estado em competições desportivas oficiais; II — com prejuízo do vencimento ou remuneração, nos demais casos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-245-lei-10261",
  "artigo": "Art. 245 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-245-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 245 da Lei 10.261/1968: Responsabilidade por prejuízos à Fazenda",
  "pergunta": "Por quais prejuízos o funcionário responde perante a Fazenda Estadual?",
  "resposta": "Art. 245 da Lei 10.261/1968 — Responsabilidade: o funcionário é responsável por todos os prejuízos que, nessa qualidade, causar à Fazenda Estadual, por dolo ou culpa, devidamente apurados. Caracteriza-se especialmente (parágrafo único): I — sonegação de valores e objetos confiados à sua guarda ou responsabilidade, ou não prestar contas, ou não as tomar, na forma e prazo legais; II — faltas, danos, avarias e prejuízos dos bens e materiais sob sua guarda, exame ou fiscalização; III — falta ou inexatidão das averbações nas notas de despacho, guias e documentos da receita; IV — qualquer erro de cálculo ou redução contra a Fazenda Estadual.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-248-lei-10261",
  "artigo": "Art. 248 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-248-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 248 da Lei 10.261/1968: Desconto da indenização",
  "pergunta": "Como pode ser descontada a indenização devida pelo funcionário?",
  "resposta": "Art. 248 da Lei 10.261/1968 — Desconto da indenização: fora dos casos do artigo anterior (reposição de uma só vez por alcance, desfalque, remissão ou omissão em recolher nos prazos legais), a importância da indenização poderá ser descontada do vencimento ou remuneração, não excedendo o desconto à 10ª parte do valor destes. Parágrafo único: no erro de cálculo do art. 245, parágrafo único, IV, sem má-fé, aplica-se repreensão e, na reincidência, suspensão.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-256-lei-10261",
  "artigo": "Art. 256 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-256-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 256 da Lei 10.261/1968: Pena de demissão",
  "pergunta": "Em que casos se aplica a pena de demissão?",
  "resposta": "Art. 256 da Lei 10.261/1968 — Demissão: será aplicada nos casos de II — procedimento irregular, de natureza grave; III — ineficiência no serviço; IV — aplicação indevida de dinheiros públicos; V — inassiduidade. Inassiduidade (§ 1º) é a ausência ao serviço, sem causa justificável, por mais de 15 dias consecutivos ou por mais de 20 dias úteis intercalados durante 1 ano. A demissão por ineficiência só se aplica quando verificada a impossibilidade de readaptação (§ 2º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-257-lei-10261",
  "artigo": "Art. 257 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-257-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 257 da Lei 10.261/1968: Demissão a bem do serviço público",
  "pergunta": "Em que casos se aplica a demissão a bem do serviço público?",
  "resposta": "Art. 257 da Lei 10.261/1968 — Demissão a bem do serviço público: ao funcionário que I — for convencido de incontinência pública e escandalosa e de vício de jogos proibidos; II — praticar ato definido como crime contra a administração pública, a fé pública e a Fazenda Estadual, ou previsto nas leis de segurança e defesa nacional; III — revelar segredos do cargo, dolosamente e com prejuízo para o Estado ou particulares; IV — praticar insubordinação grave; V — praticar, em serviço, ofensas físicas contra funcionários ou particulares, salvo legítima defesa; VI — lesar o patrimônio ou os cofres públicos; VII — receber ou solicitar propinas, comissões, presentes ou vantagens, ainda que fora das funções mas em razão delas; VIII — pedir empréstimo a quem trata de interesses na repartição ou está sujeito à sua fiscalização; IX — exercer advocacia administrativa; X — apresentar com dolo declaração falsa em matéria de salário-família; XI — praticar crime hediondo, tortura, tráfico ilícito de entorpecentes e drogas afins e terrorismo; XII — praticar crime contra o Sistema Financeiro ou de lavagem de bens, direitos ou valores; XIII — praticar ato definido em lei como de improbidade.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-259-lei-10261",
  "artigo": "Art. 259 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-259-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 259 da Lei 10.261/1968: Cassação de aposentadoria ou disponibilidade",
  "pergunta": "Quando se cassa a aposentadoria ou a disponibilidade?",
  "resposta": "Art. 259 da Lei 10.261/1968 — Cassação de aposentadoria ou disponibilidade: se ficar provado que o inativo I — praticou, quando em atividade, falta grave cominada com demissão ou demissão a bem do serviço público; II — aceitou ilegalmente cargo ou função pública; III — aceitou representação de Estado estrangeiro sem prévia autorização do Presidente da República; IV — praticou a usura em qualquer de suas formas.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-261-lei-10261",
  "artigo": "Art. 261 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-261-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 261 da Lei 10.261/1968: Prescrição da punibilidade",
  "pergunta": "Em quanto tempo prescreve a punibilidade disciplinar?",
  "resposta": "Art. 261 da Lei 10.261/1968 — Prescrição: extingue-se a punibilidade pela prescrição I — em 2 anos, da falta sujeita a repreensão, suspensão ou multa; II — em 5 anos, da falta sujeita a demissão, demissão a bem do serviço público e cassação de aposentadoria ou disponibilidade; III — da falta prevista como infração penal, no prazo de prescrição em abstrato da pena criminal, se superior a 5 anos. Começa a correr do dia da falta ou do dia em que cessou a continuação ou permanência (§ 1º) e é interrompida pela portaria que instaura sindicância ou processo administrativo (§ 2º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-266-lei-10261",
  "artigo": "Art. 266 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-266-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 266 da Lei 10.261/1968: Providências preventivas na sindicância ou processo",
  "pergunta": "Que providências preventivas cabem na sindicância ou no processo administrativo?",
  "resposta": "Art. 266 da Lei 10.261/1968 — Providências preventivas: determinada a instauração de sindicância ou processo administrativo, ou no seu curso, havendo conveniência para a instrução ou para o serviço, o Chefe de Gabinete pode, por despacho fundamentado, ordenar: I — afastamento preventivo do servidor, quando o recomendar a moralidade administrativa ou a apuração do fato, sem prejuízo de vencimentos ou vantagens, até 180 dias, prorrogáveis uma única vez por igual período; II — designação para atividades exclusivamente burocráticas até a decisão final; III — recolhimento de carteira funcional, distintivo, armas e algemas; IV — proibição do porte de armas; V — comparecimento obrigatório, em periodicidade estabelecida, para tomar ciência dos atos.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-267b-lei-10261",
  "artigo": "Art. 267-B da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-267b-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 267-B da Lei 10.261/1968: Práticas autocompositivas",
  "pergunta": "Como funcionam as práticas autocompositivas?",
  "resposta": "Art. 267-B da Lei 10.261/1968 — Práticas autocompositivas: orientadas por voluntariedade, corresponsabilidade, reparação do dano, confidencialidade, informalidade, consensualidade e celeridade. Sessões conduzidas por facilitador de justiça restaurativa ou mediador capacitado, em ambiente que resguarde privacidade e confidencialidade (I); participação voluntária, e a recusa não pode ser considerada em desfavor do funcionário (II). São práticas autocompositivas a mediação, a conciliação, os processos circulares e outras técnicas de justiça restaurativa (§ 1º). É necessário que as partes reconheçam os fatos essenciais, sem que isso implique admissão de culpa em eventual sindicância ou processo administrativo (§ 2º). O conteúdo das sessões é sigiloso e não pode ser usado como prova em processo administrativo ou judicial (§ 3º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-282-lei-10261",
  "artigo": "Art. 282 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-282-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 282 da Lei 10.261/1968: Advogado do acusado",
  "pergunta": "Como é a defesa por advogado no processo disciplinar?",
  "resposta": "Art. 282 da Lei 10.261/1968 — Advogado: o acusado poderá constituir advogado, que o representará em todos os atos e termos do processo. É faculdade do acusado tomar ciência ou assistir aos atos, sem notificação obrigatória (§ 1º); o advogado é intimado por publicação no Diário Oficial, com nome, número da OAB e dados do procedimento (§ 2º). Não tendo o acusado recursos financeiros ou negando-se a constituir advogado, o presidente nomeará advogado dativo (§ 3º). A qualquer tempo o acusado pode constituir advogado para prosseguir na defesa (§ 4º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-283-lei-10261",
  "artigo": "Art. 283 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-283-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 283 da Lei 10.261/1968: Provas e testemunhas",
  "pergunta": "Qual é o prazo para requerer provas e quantas testemunhas cabem?",
  "resposta": "Art. 283 da Lei 10.261/1968 — Provas: comparecendo ou não o acusado ao interrogatório, inicia-se o prazo de 3 dias para requerer a produção de provas ou apresentá-las. O presidente e cada acusado poderão arrolar até 5 testemunhas (§ 1º). A prova de antecedentes é feita exclusivamente por documentos, até as alegações finais (§ 2º). Até a data do interrogatório, será designada a audiência de instrução (§ 3º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-287-lei-10261",
  "artigo": "Art. 287 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-287-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 287 da Lei 10.261/1968: Testemunhas do acusado",
  "pergunta": "Como comparecem as testemunhas arroladas pelo acusado?",
  "resposta": "Art. 287 da Lei 10.261/1968 — Testemunhas da defesa: as testemunhas arroladas pelo acusado comparecerão à audiência designada independentemente de notificação. Será notificada a testemunha cujo depoimento for relevante e que não comparecer espontaneamente (§ 1º). Se a testemunha não for localizada, a defesa poderá substituí-la, levando na mesma data outra testemunha, independentemente de notificação (§ 2º).",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-311-lei-10261",
  "artigo": "Art. 311 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-311-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 311 da Lei 10.261/1968: Defesa no processo por inassiduidade",
  "pergunta": "Sobre o que pode versar a defesa no processo por inassiduidade?",
  "resposta": "Art. 311 da Lei 10.261/1968 — Defesa na inassiduidade: a defesa somente poderá versar sobre força maior, coação ilegal ou motivo legalmente justificável que impeça o comparecimento ao trabalho.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-314-lei-10261",
  "artigo": "Art. 314 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-314-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 314 da Lei 10.261/1968: Recursos sem efeito suspensivo",
  "pergunta": "Os recursos disciplinares têm efeito suspensivo?",
  "resposta": "Art. 314 da Lei 10.261/1968 — Recursos: não têm efeito suspensivo; os que forem providos darão lugar às retificações necessárias, retroagindo seus efeitos à data do ato punitivo.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-321-lei-10261",
  "artigo": "Art. 321 da Lei 10.261/1968",
  "imagem": "/flashcards/artigo-321-lei-10261.webp",
  "alt": "Servidor na repartição — Art. 321 da Lei 10.261/1968: Revisão procedente",
  "pergunta": "O que pode decidir a revisão julgada procedente?",
  "resposta": "Art. 321 da Lei 10.261/1968 — Revisão procedente: a decisão poderá alterar a classificação da infração, absolver o punido, modificar a pena ou anular o processo, restabelecendo os direitos atingidos pela decisão reformada.",
  "materia": "Direito Administrativo"
 },
 {
  "id": "artigo-5-cf",
  "artigo": "Art. 5º da Constituição Federal",
  "imagem": "/flashcards/artigo-5-cf.webp",
  "alt": "Art. 5º da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 5º da Constituição Federal?",
  "resposta": "Direitos e garantias fundamentais: todos são iguais perante a lei, sem distinção de qualquer natureza, garantidas a inviolabilidade do direito à vida, à liberdade, à igualdade, à segurança e à propriedade. Incisos cobrados: XI — a casa é asilo inviolável; ninguém nela pode penetrar sem consentimento do morador, salvo em flagrante delito, desastre, para prestar socorro, ou, durante o dia, por determinação judicial. XII — sigilo da correspondência, das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma da lei, para investigação criminal ou instrução processual penal. XXV — no iminente perigo público, a autoridade competente pode usar a propriedade particular, assegurada indenização ulterior se houver dano. XLIII — a lei considera crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos, respondendo por eles os mandantes, os executores e os que, podendo evitá-los, se omitirem. XLVI — a lei regula a individualização da pena e adota, entre outras: privação ou restrição da liberdade; perda de bens; multa; prestação social alternativa; suspensão ou interdição de direitos. XLVII, a — não haverá pena de morte, salvo em caso de guerra declarada. LXIV — o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial. LXX — o mandado de segurança coletivo pode ser impetrado por partido político com representação no Congresso Nacional e por organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos 1 ano, em defesa dos interesses de seus membros ou associados. LXXIII — qualquer cidadão é parte legítima para propor ação popular que vise anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência. LXXVI — são gratuitos para os reconhecidamente pobres, na forma da lei: o registro civil de nascimento e a certidão de óbito. LXXVII — são gratuitas as ações de habeas corpus e habeas data e, na forma da lei, os atos necessários ao exercício da cidadania.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-xi-cf",
  "artigo": "Art. 5º, XI, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-xi-cf.webp",
  "alt": "Cidadãos — Art. 5º, XI, CF: Casa: asilo inviolável",
  "pergunta": "O que diz o art. 5º, XI, da Constituição Federal?",
  "resposta": "Art. 5º, XI, da Constituição Federal — Casa: asilo inviolável: a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-xii-cf",
  "artigo": "Art. 5º, XII, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-xii-cf.webp",
  "alt": "Cidadãos — Art. 5º, XII, CF: Sigilo das comunicações",
  "pergunta": "O que diz o art. 5º, XII, da Constituição Federal?",
  "resposta": "Art. 5º, XII, da Constituição Federal — Sigilo das comunicações: é inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-xxv-cf",
  "artigo": "Art. 5º, XXV, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-xxv-cf.webp",
  "alt": "Cidadãos — Art. 5º, XXV, CF: Perigo público: uso da propriedade",
  "pergunta": "O que diz o art. 5º, XXV, da Constituição Federal?",
  "resposta": "Art. 5º, XXV, da Constituição Federal — Perigo público: uso da propriedade: no caso de iminente perigo público, a autoridade competente poderá usar de propriedade particular, assegurada ao proprietário indenização ulterior, se houver dano.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-xlii-cf",
  "artigo": "Art. 5º, XLII, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-xlii-cf.webp",
  "alt": "Cidadãos — Art. 5º, XLII, CF: Racismo: crime inafiançável e imprescritível",
  "pergunta": "O que diz o art. 5º, XLII, da Constituição Federal?",
  "resposta": "Art. 5º, XLII, da Constituição Federal — Racismo: crime inafiançável e imprescritível: a prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão, nos termos da lei.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-xliii-cf",
  "artigo": "Art. 5º, XLIII, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-xliii-cf.webp",
  "alt": "Cidadãos — Art. 5º, XLIII, CF: Tortura, tráfico, terrorismo e hediondos",
  "pergunta": "O que diz o art. 5º, XLIII, da Constituição Federal?",
  "resposta": "Art. 5º, XLIII, da Constituição Federal — Tortura, tráfico, terrorismo e hediondos: a lei considerará crimes inafiançáveis e insuscetíveis de graça ou anistia a prática da tortura, o tráfico ilícito de entorpecentes e drogas afins, o terrorismo e os definidos como crimes hediondos, por eles respondendo os mandantes, os executores e os que, podendo evitá-los, se omitirem.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-xlvi-cf",
  "artigo": "Art. 5º, XLVI, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-xlvi-cf.webp",
  "alt": "Cidadãos — Art. 5º, XLVI, CF: Individualização da pena",
  "pergunta": "O que diz o art. 5º, XLVI, da Constituição Federal?",
  "resposta": "Art. 5º, XLVI, da Constituição Federal — Individualização da pena: a lei regulará a individualização da pena e adotará, entre outras: privação ou restrição da liberdade; perda de bens; multa; prestação social alternativa; suspensão ou interdição de direitos.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-xlvii-a-cf",
  "artigo": "Art. 5º, XLVII, a, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-xlvii-a-cf.webp",
  "alt": "Cidadãos — Art. 5º, XLVII, a, CF: Sem pena de morte",
  "pergunta": "O que diz o art. 5º, XLVII, a, da Constituição Federal?",
  "resposta": "Art. 5º, XLVII, a, da Constituição Federal — Sem pena de morte: não haverá pena de morte, salvo em caso de guerra declarada.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-lxiv-cf",
  "artigo": "Art. 5º, LXIV, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-lxiv-cf.webp",
  "alt": "Cidadãos — Art. 5º, LXIV, CF: Preso: identificação dos responsáveis",
  "pergunta": "O que diz o art. 5º, LXIV, da Constituição Federal?",
  "resposta": "Art. 5º, LXIV, da Constituição Federal — Preso: identificação dos responsáveis: o preso tem direito à identificação dos responsáveis por sua prisão ou por seu interrogatório policial.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-lxx-cf",
  "artigo": "Art. 5º, LXX, a e b, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-lxx-cf.webp",
  "alt": "Cidadãos — Art. 5º, LXX, a e b, CF: Mandado de segurança coletivo",
  "pergunta": "O que diz o art. 5º, LXX, a e b, da Constituição Federal?",
  "resposta": "Art. 5º, LXX, a e b, da Constituição Federal — Mandado de segurança coletivo: o mandado de segurança coletivo pode ser impetrado por partido político com representação no Congresso Nacional e por organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos 1 ano, em defesa dos interesses de seus membros ou associados.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-lxxiii-cf",
  "artigo": "Art. 5º, LXXIII, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-lxxiii-cf.webp",
  "alt": "Cidadãos — Art. 5º, LXXIII, CF: Ação popular",
  "pergunta": "O que diz o art. 5º, LXXIII, da Constituição Federal?",
  "resposta": "Art. 5º, LXXIII, da Constituição Federal — Ação popular: qualquer cidadão é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público ou de entidade de que o Estado participe, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural, ficando o autor, salvo comprovada má-fé, isento de custas judiciais e do ônus da sucumbência.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-lxxvi-cf",
  "artigo": "Art. 5º, LXXVI, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-lxxvi-cf.webp",
  "alt": "Cidadãos — Art. 5º, LXXVI, CF: Certidões gratuitas aos pobres",
  "pergunta": "O que diz o art. 5º, LXXVI, da Constituição Federal?",
  "resposta": "Art. 5º, LXXVI, da Constituição Federal — Certidões gratuitas aos pobres: são gratuitos para os reconhecidamente pobres, na forma da lei: o registro civil de nascimento e a certidão de óbito.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-5-lxxvii-cf",
  "artigo": "Art. 5º, LXXVII, da Constituição Federal",
  "imagem": "/flashcards/artigo-5-lxxvii-cf.webp",
  "alt": "Cidadãos — Art. 5º, LXXVII, CF: Habeas corpus e habeas data gratuitos",
  "pergunta": "O que diz o art. 5º, LXXVII, da Constituição Federal?",
  "resposta": "Art. 5º, LXXVII, da Constituição Federal — Habeas corpus e habeas data gratuitos: são gratuitas as ações de habeas corpus e habeas data, e, na forma da lei, os atos necessários ao exercício da cidadania.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-7-cf",
  "artigo": "Art. 7º da Constituição Federal",
  "imagem": "/flashcards/artigo-7-cf.webp",
  "alt": "Art. 7º da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 7º da Constituição Federal?",
  "resposta": "Direitos dos trabalhadores urbanos e rurais, além de outros que visem à melhoria de sua condição social: relação de emprego protegida contra despedida arbitrária ou sem justa causa; seguro-desemprego; FGTS; salário mínimo; piso salarial proporcional à extensão e à complexidade do trabalho; irredutibilidade do salário, salvo convenção ou acordo coletivo; garantia de salário nunca inferior ao mínimo para quem recebe remuneração variável; décimo terceiro salário; remuneração do trabalho noturno superior à do diurno; proteção do salário na forma da lei, crime sua retenção dolosa; salário-família; jornada normal não superior a 8 horas diárias e 44 semanais; jornada de 6 horas para o trabalho em turnos ininterruptos de revezamento, salvo negociação coletiva; repouso semanal remunerado, preferencialmente aos domingos; horas extras com remuneração pelo menos 50% superior à do normal; férias anuais remuneradas com pelo menos 1/3 a mais que o salário normal; licença à gestante de 120 dias, sem prejuízo do emprego e do salário; licença-paternidade; proteção do mercado de trabalho da mulher; aviso prévio proporcional ao tempo de serviço, no mínimo de 30 dias; adicional para atividades penosas, insalubres ou perigosas; aposentadoria; seguro contra acidentes de trabalho; assistência gratuita aos filhos e dependentes desde o nascimento até 5 anos de idade em creches e pré-escolas; reconhecimento das convenções e acordos coletivos; proteção em face da automação; igualdade de direitos entre o trabalhador com vínculo empregatício permanente e o avulso; proibição de diferença de salários, de exercício de funções e de critério de admissão por motivo de sexo, idade, cor ou estado civil; proibição de discriminação no tocante a salário e critérios de admissão do trabalhador portador de deficiência; proibição de trabalho noturno, perigoso ou insalubre a menores de 18 anos e de qualquer trabalho a menores de 16 anos, salvo na condição de aprendiz, a partir de 14 anos. O parágrafo único estende aos empregados domésticos os direitos nele listados e sua integração à previdência social.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-8-cf",
  "artigo": "Art. 8º da Constituição Federal",
  "imagem": "/flashcards/artigo-8-cf.webp",
  "alt": "Art. 8º da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 8º da Constituição Federal?",
  "resposta": "É livre a associação profissional ou sindical: a lei não pode exigir autorização do Estado para a fundação de sindicato, ressalvado o registro no órgão competente, vedadas ao Poder Público a interferência e a intervenção na organização sindical; é vedada a criação de mais de uma organização sindical, em qualquer grau, representativa de categoria profissional ou econômica, na mesma base territorial, definida pelos trabalhadores ou empregadores interessados, não podendo ser inferior à área de um Município; ao sindicato cabe a defesa dos direitos e interesses coletivos ou individuais da categoria, inclusive em questões judiciais ou administrativas; a assembleia geral fixa a contribuição da categoria para custeio do sistema confederativo, descontada em folha, independentemente da contribuição prevista em lei; ninguém é obrigado a filiar-se ou a manter-se filiado a sindicato; é obrigatória a participação dos sindicatos nas negociações coletivas de trabalho; o aposentado filiado tem direito a votar e ser votado nas organizações sindicais; é vedada a dispensa do empregado sindicalizado a partir do registro da candidatura a cargo de direção ou representação sindical e, se eleito, ainda que suplente, até 1 ano após o final do mandato, salvo se cometer falta grave nos termos da lei.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-12-cf",
  "artigo": "Art. 12 da Constituição Federal",
  "imagem": "/flashcards/artigo-12-cf.webp",
  "alt": "Art. 12 da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 12 da Constituição Federal?",
  "resposta": "Nacionalidade. Brasileiros natos: os nascidos no Brasil, ainda que de pais estrangeiros, desde que estes não estejam a serviço de seu país; os nascidos no estrangeiro, de pai ou mãe brasileira, desde que qualquer deles esteja a serviço da República Federativa do Brasil; e os nascidos no estrangeiro, de pai ou mãe brasileira, desde que sejam registrados em repartição brasileira competente ou venham a residir na República Federativa do Brasil e optem, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira. Brasileiros naturalizados: os que, na forma da lei, adquiram a nacionalidade brasileira, exigidas aos originários de países de língua portuguesa apenas residência por 1 ano ininterrupto e idoneidade moral; e os estrangeiros de qualquer nacionalidade residentes na República Federativa do Brasil há mais de 15 anos ininterruptos e sem condenação penal, desde que requeiram a nacionalidade brasileira. Aos portugueses com residência permanente no País, se houver reciprocidade em favor de brasileiros, são atribuídos os direitos inerentes ao brasileiro, salvo os casos previstos na Constituição. A lei não pode estabelecer distinção entre brasileiros natos e naturalizados, salvo nos casos previstos na Constituição. São privativos de brasileiro nato os cargos de Presidente e Vice-Presidente da República, Presidente da Câmara dos Deputados, Presidente do Senado Federal, Ministro do Supremo Tribunal Federal, da carreira diplomática, de oficial das Forças Armadas e de Ministro de Estado da Defesa. Será declarada a perda da nacionalidade do brasileiro que tiver cancelada sua naturalização por sentença judicial, em virtude de atividade nociva ao interesse nacional, ou que adquirir outra nacionalidade, salvo nos casos de reconhecimento de nacionalidade originária pela lei estrangeira e de imposição de naturalização pela norma estrangeira ao brasileiro residente em Estado estrangeiro, como condição para permanência em seu território ou para o exercício de direitos civis.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-37-cf",
  "artigo": "Art. 37 da Constituição Federal",
  "imagem": "/flashcards/artigo-37-cf.webp",
  "alt": "Art. 37 da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 37 da Constituição Federal?",
  "resposta": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedece aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência. Incisos cobrados: XI — a remuneração e o subsídio dos ocupantes de cargos, funções e empregos públicos da administração direta, autárquica e fundacional, dos membros de qualquer dos Poderes, dos detentores de mandato eletivo e dos demais agentes políticos, os proventos, as pensões ou outra espécie remuneratória, percebidos cumulativamente ou não, incluídas as vantagens pessoais ou de qualquer outra natureza, não podem exceder o subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, aplicando-se como limite, nos Municípios, o subsídio do Prefeito e, nos Estados e no Distrito Federal, o subsídio do Governador no âmbito do Poder Executivo, o subsídio dos Deputados Estaduais e Distritais no âmbito do Poder Legislativo e o subsídio dos Desembargadores do Tribunal de Justiça, limitado a 90,25% do subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal, no âmbito do Poder Judiciário, limite aplicável aos membros do Ministério Público, aos Procuradores e aos Defensores Públicos. XIII — é vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público. XVI — é vedada a acumulação remunerada de cargos públicos, exceto, quando houver compatibilidade de horários e observado o teto do inciso XI: dois cargos de professor; um cargo de professor com outro técnico ou científico; ou dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-38-cf",
  "artigo": "Art. 38 da Constituição Federal",
  "imagem": "/flashcards/artigo-38-cf.webp",
  "alt": "Art. 38 da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 38 da Constituição Federal?",
  "resposta": "Ao servidor público da administração direta, autárquica e fundacional, no exercício de mandato eletivo, aplicam-se estas regras: tratando-se de mandato eletivo federal, estadual ou distrital, fica afastado de seu cargo, emprego ou função; investido no mandato de Prefeito, é afastado do cargo, emprego ou função, sendo-lhe facultado optar pela sua remuneração; investido no mandato de Vereador, havendo compatibilidade de horários, percebe as vantagens de seu cargo, emprego ou função, sem prejuízo da remuneração do cargo eletivo, e, não havendo compatibilidade, aplica-se o afastamento; em qualquer caso que exija o afastamento para o exercício de mandato eletivo, seu tempo de serviço é contado para todos os efeitos legais, exceto para promoção por merecimento; e, para efeito de benefício previdenciário, no caso de afastamento, os valores são determinados como se no exercício estivesse.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-39-cf",
  "artigo": "Art. 39 da Constituição Federal",
  "imagem": "/flashcards/artigo-39-cf.webp",
  "alt": "Art. 39 da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 39 da Constituição Federal?",
  "resposta": "A União, os Estados, o Distrito Federal e os Municípios instituirão, no âmbito de sua competência, regime jurídico único e planos de carreira para os servidores da administração pública direta, das autarquias e das fundações públicas. A lei fixa os padrões de vencimento e os demais componentes do sistema remuneratório observando a natureza, o grau de responsabilidade e a complexidade dos cargos componentes de cada carreira, os requisitos para a investidura e as peculiaridades dos cargos. Aplicam-se aos servidores ocupantes de cargo público os direitos sociais do art. 7º indicados no § 3º, podendo a lei estabelecer requisitos diferenciados de admissão quando a natureza do cargo o exigir. O membro de Poder, o detentor de mandato eletivo, os Ministros de Estado e os Secretários Estaduais e Municipais são remunerados exclusivamente por subsídio fixado em parcela única, vedado o acréscimo de qualquer gratificação, adicional, abono, prêmio, verba de representação ou outra espécie remuneratória. A lei da União, dos Estados, do Distrito Federal e dos Municípios pode estabelecer a relação entre a maior e a menor remuneração dos servidores públicos, obedecido o teto do art. 37, XI. Os Poderes Executivo, Legislativo e Judiciário publicam anualmente os valores do subsídio e da remuneração dos cargos e empregos públicos. A remuneração dos servidores públicos organizados em carreira pode ser fixada por subsídio em parcela única, nos termos do § 4º.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-40-cf",
  "artigo": "Art. 40 da Constituição Federal",
  "imagem": "/flashcards/artigo-40-cf.webp",
  "alt": "Art. 40 da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 40 da Constituição Federal?",
  "resposta": "Aos servidores titulares de cargos efetivos da União, dos Estados, do Distrito Federal e dos Municípios, incluídas suas autarquias e fundações, é assegurado regime próprio de previdência social, de caráter contributivo e solidário, mediante contribuição do respectivo ente público, dos servidores ativos, dos aposentados e dos pensionistas, observados critérios que preservem o equilíbrio financeiro e atuarial. O servidor abrangido por esse regime é aposentado: por incapacidade permanente para o trabalho no cargo em que estiver investido, quando insuscetível de readaptação, com proventos correspondentes ao tempo de contribuição, exceto se a incapacidade decorrer de acidente de trabalho, de doenças profissionais e do trabalho ou de doenças graves, contagiosas ou incuráveis, na forma da lei, hipótese de proventos integrais; compulsoriamente, aos 75 anos de idade, na forma de lei complementar; ou voluntariamente, desde que cumprido o tempo mínimo de contribuição e atendidas, entre outras, as condições de 62 anos de idade, se mulher, e 65 anos de idade, se homem, e 25 anos de contribuição, desde que cumpridos 10 anos de efetivo exercício no serviço público e 5 anos no cargo efetivo em que se dará a aposentadoria, observados os demais requisitos estabelecidos em lei complementar do respectivo ente federativo. Os proventos de aposentadoria não podem ser superiores à remuneração do respectivo servidor no cargo efetivo em que se deu a aposentadoria.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-41-cf",
  "artigo": "Art. 41 da Constituição Federal",
  "imagem": "/flashcards/artigo-41-cf.webp",
  "alt": "Art. 41 da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 41 da Constituição Federal?",
  "resposta": "São estáveis após 3 anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público. O servidor público estável só perde o cargo: em virtude de sentença judicial transitada em julgado; mediante processo administrativo em que lhe seja assegurada ampla defesa; ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa. Invalidada por sentença judicial a demissão do servidor estável, ele é reintegrado, e o eventual ocupante da vaga, se estável, é reconduzido ao cargo de origem, sem direito a indenização, aproveitado em outro cargo ou posto em disponibilidade com remuneração proporcional ao tempo de serviço. Extinto o cargo ou declarada sua desnecessidade, o servidor estável fica em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo. Como condição para a aquisição da estabilidade, é obrigatória a avaliação especial de desempenho por comissão instituída para essa finalidade.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-92-cf",
  "artigo": "Art. 92 da Constituição Federal",
  "imagem": "/flashcards/artigo-92-cf.webp",
  "alt": "Art. 92 da Constituição Federal — Direito Constitucional",
  "pergunta": "O que diz Art. 92 da Constituição Federal?",
  "resposta": "São órgãos do Poder Judiciário: o Supremo Tribunal Federal; o Conselho Nacional de Justiça; o Superior Tribunal de Justiça; o Tribunal Superior do Trabalho; os Tribunais Regionais Federais e Juízes Federais; os Tribunais e Juízes do Trabalho; os Tribunais e Juízes Eleitorais; os Tribunais e Juízes Militares; e os Tribunais e Juízes dos Estados e do Distrito Federal e Territórios. O Supremo Tribunal Federal, o Conselho Nacional de Justiça e os Tribunais Superiores têm sede na Capital Federal e jurisdição em todo o território nacional.",
  "materia": "Direito Constitucional"
 },
 {
  "id": "artigo-6-normas-corregedoria",
  "artigo": "Art. 6 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-6-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 6 das Normas da Corregedoria: Correições",
  "pergunta": "Nas correições, em que prazo as atas são encaminhadas?",
  "resposta": "Art. 6º das Normas da Corregedoria (TJSP) — Correições: pelo § 4º, as atas vão em até 60 dias na correição ordinária e em até 15 dias na extraordinária (Escrevente 2024-09-08 Q60). O § 1º também foi cobrado (Escrevente 2017 Q60), sem regra registrada no repositório. Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-8-normas-corregedoria",
  "artigo": "Art. 8 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-8-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 8 das Normas da Corregedoria: Correições",
  "pergunta": "Quantas correições ordinárias por ano e em que mês, de preferência?",
  "resposta": "Art. 8º, caput, das Normas da Corregedoria (TJSP) — Correições: 1 correição ordinária por ano, de preferência em dezembro (Escrevente 2023-05-28 Q63). Pegadinha da banca: trocar dezembro por janeiro ou fevereiro.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-9-normas-corregedoria",
  "artigo": "Art. 9 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-9-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 9 das Normas da Corregedoria: Correições",
  "pergunta": "Em que prazo o juiz faz a visita correcional ao assumir a corregedoria permanente?",
  "resposta": "Art. 9º das Normas da Corregedoria (TJSP) — Correições: visita correcional em até 30 dias após assumir a corregedoria permanente (Escrevente 2021 Q60).",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-13-normas-corregedoria",
  "artigo": "Art. 13 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-13-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 13 das Normas da Corregedoria: Correições",
  "pergunta": "Com que frequência são as visitas às unidades de recolhimento de pessoas?",
  "resposta": "Art. 13, caput, das Normas da Corregedoria (TJSP) — Correições: visitas mensais a unidades de recolhimento de pessoas (Escrevente reaplicação Q60).",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-15-normas-corregedoria",
  "artigo": "Art. 15 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-15-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 15 das Normas da Corregedoria: Apuração preliminar e sindicância",
  "pergunta": "Apuração preliminar, sindicância e processo administrativo: como cada um começa e que pena pode resultar?",
  "resposta": "Art. 15 das Normas da Corregedoria (TJSP) — Apuração preliminar e sindicância: a apuração preliminar é instaurada por portaria (inciso I e § 1º — Escrevente 2024-09-08 Q61); sindicância para suspensão (inciso II) e processo administrativo para demissão (inciso III — Escrevente 2021 Q61). Ressalva registrada: a sindicância, como tal, só aparece em alternativa; só a apuração preliminar está verificada como tema.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-49-normas-corregedoria",
  "artigo": "Art. 49 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-49-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 49 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 49 das Normas da Corregedoria?",
  "resposta": "Art. 49 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo § 1º, junto com o art. 53, caput (Escrevente reaplicação Q64). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-53-normas-corregedoria",
  "artigo": "Art. 53 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-53-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 53 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 53 das Normas da Corregedoria?",
  "resposta": "Art. 53 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo caput, junto com o art. 49, § 1º (Escrevente reaplicação Q64). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-54-normas-corregedoria",
  "artigo": "Art. 54 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-54-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 54 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 54 das Normas da Corregedoria?",
  "resposta": "Art. 54 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo § 2º (Escrevente 2018 Q60). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-55-normas-corregedoria",
  "artigo": "Art. 55 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-55-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 55 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 55 das Normas da Corregedoria?",
  "resposta": "Art. 55 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo § 3º (Escrevente 2024-09-08 Q62). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-82-normas-corregedoria",
  "artigo": "Art. 82 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-82-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 82 das Normas da Corregedoria: Escrituração e ordem dos serviços",
  "pergunta": "Qual é o assunto Top 7 do art. 82 das Normas da Corregedoria?",
  "resposta": "Art. 82 das Normas da Corregedoria (TJSP) — Escrituração e ordem dos serviços: cobrado pelo inciso IV na contagem (Escrevente reaplicação Q61). Ressalva registrada em 27/12/2026: na leitura do texto, o art. 82 apareceu sem inciso IV — divergência aberta. Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-84-normas-corregedoria",
  "artigo": "Art. 84 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-84-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 84 das Normas da Corregedoria: Escrituração e ordem dos serviços",
  "pergunta": "Qual é o assunto Top 7 do art. 84 das Normas da Corregedoria?",
  "resposta": "Art. 84 das Normas da Corregedoria (TJSP) — Escrituração e ordem dos serviços: cobrado pelo § 1º (Escrevente 2018 Q61). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-85-normas-corregedoria",
  "artigo": "Art. 85 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-85-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 85 das Normas da Corregedoria: Escrituração e ordem dos serviços",
  "pergunta": "Qual é o assunto Top 7 do art. 85 das Normas da Corregedoria?",
  "resposta": "Art. 85 das Normas da Corregedoria (TJSP) — Escrituração e ordem dos serviços: cobrado pelo § 1º, inciso II (Escrevente 2023-05-28 Q64). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-91-normas-corregedoria",
  "artigo": "Art. 91 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-91-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 91 das Normas da Corregedoria: Escrituração e ordem dos serviços",
  "pergunta": "Qual é o assunto Top 7 do art. 91 das Normas da Corregedoria?",
  "resposta": "Art. 91 das Normas da Corregedoria (TJSP) — Escrituração e ordem dos serviços: cobrado pelo caput e pelo § 2º (Escrevente 2018 Q62). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-92-normas-corregedoria",
  "artigo": "Art. 92 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-92-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 92 das Normas da Corregedoria: Escrituração e ordem dos serviços",
  "pergunta": "Qual é o assunto Top 7 do art. 92 das Normas da Corregedoria?",
  "resposta": "Art. 92 das Normas da Corregedoria (TJSP) — Escrituração e ordem dos serviços: cobrado no Escrevente 2017 Q62 (ampliação do acervo em 27/12/2026). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-97-normas-corregedoria",
  "artigo": "Art. 97 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-97-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 97 das Normas da Corregedoria: Consulta e carga dos autos; movimentação e conclusão",
  "pergunta": "Qual é o assunto Top 7 do art. 97 das Normas da Corregedoria?",
  "resposta": "Art. 97 das Normas da Corregedoria (TJSP) — Consulta e carga dos autos; movimentação e conclusão: cobrado no Escrevente 2021 Q62. Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-164-normas-corregedoria",
  "artigo": "Art. 164 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-164-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 164 das Normas da Corregedoria: Consulta e carga dos autos; movimentação e conclusão",
  "pergunta": "Qual é o assunto Top 7 do art. 164 das Normas da Corregedoria?",
  "resposta": "Art. 164 das Normas da Corregedoria (TJSP) — Consulta e carga dos autos; movimentação e conclusão: cobrado pelo § 2º (Escrevente 2023-05-28 Q62). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-167-normas-corregedoria",
  "artigo": "Art. 167 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-167-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 167 das Normas da Corregedoria: Consulta e carga dos autos; movimentação e conclusão",
  "pergunta": "Qual é o assunto Top 7 do art. 167 das Normas da Corregedoria?",
  "resposta": "Art. 167 das Normas da Corregedoria (TJSP) — Consulta e carga dos autos; movimentação e conclusão: cobrado pelo caput (Escrevente 2018 Q63). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-310-normas-corregedoria",
  "artigo": "Art. 310 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-310-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 310 das Normas da Corregedoria: Mandados judiciais",
  "pergunta": "Nos mandados, como é a carga ao oficial de justiça?",
  "resposta": "Art. 310, § 4º, das Normas da Corregedoria (TJSP) — Mandados judiciais: carga única mensal, salvo os mandados urgentes (Oficial de Justiça 2024 Q75; ângulo do Oficial, não do capítulo geral de mandados do Escrevente).",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-315-normas-corregedoria",
  "artigo": "Art. 315 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-315-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 315 das Normas da Corregedoria: Mandados judiciais",
  "pergunta": "Nos mandados, quando se dispensa o desentranhamento?",
  "resposta": "Art. 315, § 2º, das Normas da Corregedoria (TJSP) — Mandados judiciais: dispensa de desentranhamento, fornecendo a parte as peças (Oficial de Justiça 2024 Q76; ângulo do Oficial, não do capítulo geral de mandados do Escrevente).",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-420-normas-corregedoria",
  "artigo": "Art. 420 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-420-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 420 das Normas da Corregedoria: Mandados judiciais",
  "pergunta": "Para onde vão os mandados de prisão?",
  "resposta": "Art. 420 das Normas da Corregedoria (TJSP) — Mandados judiciais: os mandados de prisão vão ao IIRGD (Escrevente 2021 Q63, art. 108, parágrafo único, c/c art. 420).",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1193-normas-corregedoria",
  "artigo": "Art. 1.193 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1193-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.193 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.193 das Normas da Corregedoria?",
  "resposta": "Art. 1.193 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado no Escrevente 2018 Q64. Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1197b-normas-corregedoria",
  "artigo": "Art. 1.197-B das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1197b-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.197-B das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.197-B das Normas da Corregedoria?",
  "resposta": "Art. 1.197-B das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado no Escrevente 2024-09-08 Q64. Atenção: é o 1.197-B; o art. 1.197 puro não herda a cobrança. Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1220-normas-corregedoria",
  "artigo": "Art. 1.220 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1220-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.220 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.220 das Normas da Corregedoria?",
  "resposta": "Art. 1.220 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo parágrafo único (Escrevente reaplicação Q62). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1221-normas-corregedoria",
  "artigo": "Art. 1.221 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1221-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.221 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.221 das Normas da Corregedoria?",
  "resposta": "Art. 1.221 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo § 1º (Escrevente 2023-05-28 Q60). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1224-normas-corregedoria",
  "artigo": "Art. 1.224 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1224-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.224 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.224 das Normas da Corregedoria?",
  "resposta": "Art. 1.224 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo § 2º (Escrevente 2017 Q64, ampliação do acervo em 27/12/2026). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1225-normas-corregedoria",
  "artigo": "Art. 1.225 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1225-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.225 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.225 das Normas da Corregedoria?",
  "resposta": "Art. 1.225 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo caput (Escrevente 2021 Q64). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1237-normas-corregedoria",
  "artigo": "Art. 1.237 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1237-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.237 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.237 das Normas da Corregedoria?",
  "resposta": "Art. 1.237 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado no Escrevente 2017 Q64 (ampliação do acervo em 27/12/2026). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-1238-normas-corregedoria",
  "artigo": "Art. 1.238 das Normas da Corregedoria Geral da Justiça (TJSP)",
  "imagem": "/flashcards/artigo-1238-normas-corregedoria.webp",
  "alt": "Escrevente e oficial no cartório do TJSP — Art. 1.238 das Normas da Corregedoria: Sistema Informatizado Oficial e processo eletrônico",
  "pergunta": "Qual é o assunto Top 7 do art. 1.238 das Normas da Corregedoria?",
  "resposta": "Art. 1.238 das Normas da Corregedoria (TJSP) — Sistema Informatizado Oficial e processo eletrônico: cobrado pelo § 3º (Escrevente 2023-05-28 Q61; também 2017 Q64). Lacuna: o texto integral das Normas da Corregedoria não está embutido no repositório (só o endereço oficial do TJSP em leis-estudo.ts); a regra literal deste artigo não foi localizada nos textos embutidos — confira no texto oficial antes de decorar.",
  "materia": "Legislação Interna"
 },
 {
  "id": "artigo-11-resolucao-963-2025",
  "artigo": "Art. 11 da Resolução TJSP nº 963/2025 (eproc)",
  "imagem": "/flashcards/artigo-11-resolucao-963-2025.webp",
  "alt": "Escrevente no cartório do TJSP entre o sistema legado e o eproc — Art. 11 da Resolução TJSP nº 963/2025",
  "pergunta": "Processo ajuizado antes do eproc tramita onde?",
  "resposta": "Art. 11 da Resolução TJSP nº 963/2025 (eproc) — caput: os processos ajuizados antes da implantação do sistema eproc, bem como os recursos, incidentes e processos dependentes ou conexos, continuarão tramitando no sistema legado até o seu encerramento, ressalvada a hipótese de migração (Escrevente 2025 Q42). § 1º: no sistema legado só cabem petições intermediárias, incidentes e recursos pelo próprio sistema, salvo disposição em contrário regulamentada pela Presidência. § 2º: o cumprimento definitivo de sentença de processo do sistema legado é iniciado nesse mesmo sistema, até a funcionalidade específica estar disponível no eproc, conforme regulamentação própria.",
  "materia": "Legislação Interna"
 },
 {
  "id": "atualidades-1-internacional",
  "artigo": "Internacional",
  "imagem": "/flashcards/atualidades-1-internacional.webp",
  "alt": "Internacional — Atualidades",
  "pergunta": "O que cai em Atualidades — Internacional?",
  "resposta": "Tema mais cobrado de Atualidades no acervo contado: 13 questões em 7 provas. Cai fato de repercussão internacional e seus reflexos — revisar os acontecimentos mundiais relevantes do período e quem são os países, organismos e personagens envolvidos, sem decorar fato isolado fora do contexto.",
  "materia": "Atualidades"
 },
 {
  "id": "atualidades-2-politica-nacional-judiciario",
  "artigo": "Política nacional e Judiciário",
  "imagem": "/flashcards/atualidades-2-politica-nacional-judiciario.webp",
  "alt": "Política nacional e Judiciário — Atualidades",
  "pergunta": "O que cai em Atualidades — Política nacional e Judiciário?",
  "resposta": "Segundo tema de Atualidades no acervo contado: 9 questões em 6 provas. Cai política nacional e Judiciário — revisar os fatos políticos e as decisões e acontecimentos do Judiciário de repercussão nacional no período, ligando o fato ao órgão, ao cargo e ao personagem envolvido.",
  "materia": "Atualidades"
 },
 {
  "id": "atualidades-3-saude",
  "artigo": "Saúde",
  "imagem": "/flashcards/atualidades-3-saude.webp",
  "alt": "Saúde — Atualidades",
  "pergunta": "O que cai em Atualidades — Saúde?",
  "resposta": "Tema de Atualidades no acervo contado: 3 questões em 2 provas. Cai saúde pública — revisar os fatos de saúde de repercussão nacional e internacional no período, ligando o fato ao órgão responsável e às medidas anunciadas.",
  "materia": "Atualidades"
 },
 {
  "id": "atualidades-4-ciencia-tecnologia",
  "artigo": "Ciência e Tecnologia",
  "imagem": "/flashcards/atualidades-4-ciencia-tecnologia.webp",
  "alt": "Ciência e Tecnologia — Atualidades",
  "pergunta": "O que cai em Atualidades — Ciência e Tecnologia?",
  "resposta": "Tema de Atualidades no acervo contado: 3 questões em 2 provas. Cai ciência e tecnologia — revisar os fatos científicos e tecnológicos de repercussão no período, ligando o fato à instituição, à descoberta ou à inovação anunciada.",
  "materia": "Atualidades"
 },
 // Estatuto da Pessoa com Deficiência (Lei 13.146/2015) — Bloco III do edital, ao lado de Atualidades; faltava nos cards (senhor, 27/12/2026). Artigos cobrados nas provas contadas.
 {
  "id": "artigo-4-lei-13146", "artigo": "Art. 4º da Lei 13.146/2015", "imagem": "/flashcards/artigo-4-lei-13146.webp",
  "alt": "Pessoa com deficiência — Art. 4º Lei 13.146: igualdade de oportunidades",
  "pergunta": "A pessoa com deficiência é obrigada a fruir benefícios de ação afirmativa?",
  "resposta": "Art. 4º, § 2º, da Lei 13.146/2015: a pessoa com deficiência não é obrigada à fruição de benefícios decorrentes de ação afirmativa. Caput: toda pessoa com deficiência tem direito à igualdade de oportunidades com as demais pessoas e não sofrerá nenhuma espécie de discriminação.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-5-lei-13146", "artigo": "Art. 5º da Lei 13.146/2015", "imagem": "/flashcards/artigo-5-lei-13146.webp",
  "alt": "Criança e adolescente com deficiência — Art. 5º Lei 13.146: especialmente vulneráveis",
  "pergunta": "Quem é especialmente vulnerável no Estatuto?",
  "resposta": "Art. 5º, parágrafo único, da Lei 13.146/2015: para fins da proteção contra negligência, discriminação, exploração, violência, tortura, crueldade, opressão e tratamento desumano ou degradante, são considerados especialmente vulneráveis a criança, o adolescente, a mulher e o idoso com deficiência.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-6-lei-13146", "artigo": "Art. 6º da Lei 13.146/2015", "imagem": "/flashcards/artigo-6-lei-13146.webp",
  "alt": "Pessoa com deficiência decidindo — Art. 6º Lei 13.146: capacidade civil plena",
  "pergunta": "A deficiência afeta a plena capacidade civil da pessoa?",
  "resposta": "Art. 6º da Lei 13.146/2015: a deficiência não afeta a plena capacidade civil da pessoa, inclusive para casar e constituir união estável, exercer direitos sexuais e reprodutivos, decidir sobre o número de filhos, conservar sua fertilidade, exercer o direito à guarda e à adoção, entre outros.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-lei-13146", "artigo": "Art. 9º da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-lei-13146.webp",
  "alt": "Atendimento prioritário — Art. 9º Lei 13.146",
  "pergunta": "O atendimento prioritário e a prioridade processual se estendem ao acompanhante?",
  "resposta": "Art. 9º da Lei 13.146/2015: atendimento prioritário, sobretudo proteção e socorro (I), atendimento ao público (II), recursos humanos/tecnológicos (III), transporte acessível (IV), informação/comunicação acessível (V), restituição do imposto de renda (VI) e tramitação processual (VII). § 1º: direitos extensivos ao acompanhante/atendente pessoal, EXCETO incisos VI e VII.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-11-lei-13146", "artigo": "Art. 11 da Lei 13.146/2015", "imagem": "/flashcards/artigo-11-lei-13146.webp",
  "alt": "Pesquisa científica — Art. 11 Lei 13.146: consentimento prévio, livre e esclarecido",
  "pergunta": "Pessoa com deficiência pode ser submetida a pesquisa científica sem consentimento?",
  "resposta": "Art. 11 da Lei 13.146/2015: a pessoa com deficiência não poderá ser obrigada a se submeter a intervenção clínica ou cirúrgica, a tratamento ou a institucionalização forçada. Parágrafo único: o consentimento da pessoa com deficiência em situação de curatela poderá ser suprido, na forma da lei. O consentimento prévio, livre e esclarecido é o art. 12.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-35-lei-13146", "artigo": "Art. 35 da Lei 13.146/2015", "imagem": "/flashcards/artigo-35-lei-13146.webp",
  "alt": "Trabalho e cooperativismo — Art. 35 Lei 13.146",
  "pergunta": "Como o poder público implementa o direito ao trabalho da pessoa com deficiência?",
  "resposta": "Art. 35 da Lei 13.146/2015: é finalidade primordial das políticas públicas de trabalho e emprego promover e garantir condições de acesso e de permanência da pessoa com deficiência no campo de trabalho. Parágrafo único: os programas de estímulo ao empreendedorismo e ao trabalho autônomo, inclusive o cooperativismo e o associativismo, devem prever a participação da pessoa com deficiência e a disponibilização de linhas de crédito, quando necessárias.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-lei-13146", "artigo": "Art. 37 da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-lei-13146.webp",
  "alt": "Colocação competitiva — Art. 37 Lei 13.146: perfil vocacional",
  "pergunta": "O que deve ser respeitado na colocação competitiva da pessoa com deficiência?",
  "resposta": "Art. 37 da Lei 13.146/2015: constitui modo de inclusão da pessoa com deficiência no trabalho a colocação competitiva, em igualdade de oportunidades com as demais pessoas. Parágrafo único, III: deve haver respeito ao perfil vocacional e ao interesse da pessoa com deficiência.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-6-i-lei-13146", "artigo": "Art. 6º, I, da Lei 13.146/2015", "imagem": "/flashcards/artigo-6-i-lei-13146.webp",
  "alt": "Casar e constituir união estável — Art. 6º, I, da Lei 13.146/2015",
  "pergunta": "A deficiência afeta casar e constituir união estável?",
  "resposta": "Art. 6º, I, da Lei 13.146/2015: a deficiência não afeta a plena capacidade civil, inclusive para casar-se e constituir união estável.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-6-ii-lei-13146", "artigo": "Art. 6º, II, da Lei 13.146/2015", "imagem": "/flashcards/artigo-6-ii-lei-13146.webp",
  "alt": "Direitos sexuais e reprodutivos — Art. 6º, II, da Lei 13.146/2015",
  "pergunta": "A deficiência afeta direitos sexuais e reprodutivos?",
  "resposta": "Art. 6º, II, da Lei 13.146/2015: a deficiência não afeta a plena capacidade civil, inclusive para exercer direitos sexuais e reprodutivos.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-6-iii-lei-13146", "artigo": "Art. 6º, III, da Lei 13.146/2015", "imagem": "/flashcards/artigo-6-iii-lei-13146.webp",
  "alt": "Decidir número de filhos — Art. 6º, III, da Lei 13.146/2015",
  "pergunta": "Quem decide o número de filhos?",
  "resposta": "Art. 6º, III, da Lei 13.146/2015: exercer o direito de decidir sobre o número de filhos e ter acesso a informações sobre reprodução e planejamento familiar.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-6-iv-lei-13146", "artigo": "Art. 6º, IV, da Lei 13.146/2015", "imagem": "/flashcards/artigo-6-iv-lei-13146.webp",
  "alt": "Conservar fertilidade — Art. 6º, IV, da Lei 13.146/2015",
  "pergunta": "Esterilização compulsória é permitida?",
  "resposta": "Art. 6º, IV, da Lei 13.146/2015: conservar sua fertilidade, sendo vedada a esterilização compulsória.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-6-v-lei-13146", "artigo": "Art. 6º, V, da Lei 13.146/2015", "imagem": "/flashcards/artigo-6-v-lei-13146.webp",
  "alt": "Família e convivência — Art. 6º, V, da Lei 13.146/2015",
  "pergunta": "A deficiência afeta família e convivência?",
  "resposta": "Art. 6º, V, da Lei 13.146/2015: exercer o direito à família e à convivência familiar e comunitária.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-6-vi-lei-13146", "artigo": "Art. 6º, VI, da Lei 13.146/2015", "imagem": "/flashcards/artigo-6-vi-lei-13146.webp",
  "alt": "Guarda, tutela, curatela e adoção — Art. 6º, VI, da Lei 13.146/2015",
  "pergunta": "A deficiência impede guarda e adoção?",
  "resposta": "Art. 6º, VI, da Lei 13.146/2015: exercer guarda, tutela, curatela e adoção, como adotante ou adotando, em igualdade de oportunidades.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-i-lei-13146", "artigo": "Art. 9º, I, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-i-lei-13146.webp",
  "alt": "Proteção e socorro — Art. 9º, I, da Lei 13.146/2015",
  "pergunta": "Qual é o inciso I do atendimento prioritário?",
  "resposta": "Art. 9º, I, da Lei 13.146/2015: atendimento prioritário sobretudo para proteção e socorro em quaisquer circunstâncias.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-ii-lei-13146", "artigo": "Art. 9º, II, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-ii-lei-13146.webp",
  "alt": "Atendimento ao público — Art. 9º, II, da Lei 13.146/2015",
  "pergunta": "Onde há atendimento prioritário?",
  "resposta": "Art. 9º, II, da Lei 13.146/2015: atendimento em todas as instituições e serviços de atendimento ao público.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-iii-lei-13146", "artigo": "Art. 9º, III, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-iii-lei-13146.webp",
  "alt": "Recursos humanos e tecnológicos — Art. 9º, III, da Lei 13.146/2015",
  "pergunta": "O que garante atendimento em igualdade?",
  "resposta": "Art. 9º, III, da Lei 13.146/2015: disponibilização de recursos humanos e tecnológicos que garantam atendimento em igualdade de condições.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-iv-lei-13146", "artigo": "Art. 9º, IV, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-iv-lei-13146.webp",
  "alt": "Transporte acessível — Art. 9º, IV, da Lei 13.146/2015",
  "pergunta": "O que o inciso IV exige no transporte?",
  "resposta": "Art. 9º, IV, da Lei 13.146/2015: pontos de parada, estações e terminais acessíveis de transporte coletivo e segurança no embarque e desembarque.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-v-lei-13146", "artigo": "Art. 9º, V, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-v-lei-13146.webp",
  "alt": "Informação e comunicação acessível — Art. 9º, V, da Lei 13.146/2015",
  "pergunta": "Qual é o inciso V do art. 9º?",
  "resposta": "Art. 9º, V, da Lei 13.146/2015: acesso a informações e disponibilização de recursos de comunicação acessíveis.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-vi-lei-13146", "artigo": "Art. 9º, VI, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-vi-lei-13146.webp",
  "alt": "Restituição do imposto de renda — Art. 9º, VI, da Lei 13.146/2015",
  "pergunta": "Restituição do IR tem prioridade?",
  "resposta": "Art. 9º, VI, da Lei 13.146/2015: atendimento prioritário no recebimento de restituição de imposto de renda. Não se estende ao acompanhante (§ 1º).",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-vii-lei-13146", "artigo": "Art. 9º, VII, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-vii-lei-13146.webp",
  "alt": "Tramitação processual prioritária — Art. 9º, VII, da Lei 13.146/2015",
  "pergunta": "Processo da pessoa com deficiência tem prioridade?",
  "resposta": "Art. 9º, VII, da Lei 13.146/2015: tramitação processual e procedimentos judiciais e administrativos em que for parte ou interessada, em todos os atos e diligências. Não se estende ao acompanhante (§ 1º).",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-9-paragrafo-1-lei-13146", "artigo": "Art. 9º, § 1º, da Lei 13.146/2015", "imagem": "/flashcards/artigo-9-paragrafo-1-lei-13146.webp",
  "alt": "Acompanhante: exceção VI e VII — Art. 9º, § 1º, da Lei 13.146/2015",
  "pergunta": "Prioridade se estende ao acompanhante?",
  "resposta": "Art. 9º, § 1º, da Lei 13.146/2015: direitos extensivos ao acompanhante ou atendente pessoal, EXCETO incisos VI (restituição IR) e VII (tramitação processual).",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-12-lei-13146", "artigo": "Art. 12 da Lei 13.146/2015", "imagem": "/flashcards/artigo-12-lei-13146.webp",
  "alt": "Consentimento prévio, livre e esclarecido — Art. 12 da Lei 13.146/2015",
  "pergunta": "Consentimento é indispensável para pesquisa?",
  "resposta": "Art. 12 da Lei 13.146/2015: o consentimento prévio, livre e esclarecido é indispensável para tratamento, procedimento, hospitalização e pesquisa científica.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-i-lei-13146", "artigo": "Art. 37, parágrafo único, I, da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-i-lei-13146.webp",
  "alt": "Prioridade maior dificuldade — Art. 37, parágrafo único, I, da Lei 13.146/2015",
  "pergunta": "Quem tem prioridade no trabalho com apoio?",
  "resposta": "Art. 37, parágrafo único, I, da Lei 13.146/2015: prioridade à pessoa com deficiência com maior dificuldade de inserção no campo de trabalho.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-ii-lei-13146", "artigo": "Art. 37, parágrafo único, II, da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-ii-lei-13146.webp",
  "alt": "Suportes individualizados — Art. 37, parágrafo único, II, da Lei 13.146/2015",
  "pergunta": "O que são suportes no trabalho com apoio?",
  "resposta": "Art. 37, parágrafo único, II, da Lei 13.146/2015: suportes individualizados, tecnologia assistiva, agente facilitador e apoio no ambiente de trabalho.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-iii-lei-13146", "artigo": "Art. 37, parágrafo único, III, da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-iii-lei-13146.webp",
  "alt": "Perfil vocacional — Art. 37, parágrafo único, III, da Lei 13.146/2015",
  "pergunta": "O que respeitar na colocação apoiada?",
  "resposta": "Art. 37, parágrafo único, III, da Lei 13.146/2015: respeito ao perfil vocacional e ao interesse da pessoa com deficiência apoiada.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-iv-lei-13146", "artigo": "Art. 37, parágrafo único, IV, da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-iv-lei-13146.webp",
  "alt": "Apoio aos empregadores — Art. 37, parágrafo único, IV, da Lei 13.146/2015",
  "pergunta": "Empregador recebe apoio?",
  "resposta": "Art. 37, parágrafo único, IV, da Lei 13.146/2015: aconselhamento e apoio aos empregadores para inclusão e superação de barreiras, inclusive atitudinais.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-v-lei-13146", "artigo": "Art. 37, parágrafo único, V, da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-v-lei-13146.webp",
  "alt": "Avaliações periódicas — Art. 37, parágrafo único, V, da Lei 13.146/2015",
  "pergunta": "Trabalho com apoio é avaliado?",
  "resposta": "Art. 37, parágrafo único, V, da Lei 13.146/2015: realização de avaliações periódicas.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-vi-lei-13146", "artigo": "Art. 37, parágrafo único, VI, da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-vi-lei-13146.webp",
  "alt": "Articulação intersetorial — Art. 37, parágrafo único, VI, da Lei 13.146/2015",
  "pergunta": "Políticas públicas se articulam?",
  "resposta": "Art. 37, parágrafo único, VI, da Lei 13.146/2015: articulação intersetorial das políticas públicas.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-37-vii-lei-13146", "artigo": "Art. 37, parágrafo único, VII, da Lei 13.146/2015", "imagem": "/flashcards/artigo-37-vii-lei-13146.webp",
  "alt": "Sociedade civil — Art. 37, parágrafo único, VII, da Lei 13.146/2015",
  "pergunta": "Sociedade civil pode participar?",
  "resposta": "Art. 37, parágrafo único, VII, da Lei 13.146/2015: possibilidade de participação de organizações da sociedade civil.",
  "materia": "Estatuto da Pessoa com Deficiência"
 },
 {
  "id": "artigo-332-iv-cpc", "artigo": "Art. 332, IV, do CPC", "imagem": "/flashcards/artigo-332-iv-cpc.webp",
  "alt": "Juiz no tribunal — Art. 332, IV, do CPC",
  "pergunta": "Improcedência liminar por súmula de TJ?",
  "resposta": "Art. 332, IV, do CPC: improcedência liminar quando o pedido contrariar súmula de tribunal de justiça sobre direito local.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-325-paragrafo-unico-cpc", "artigo": "Art. 325, parágrafo único, do CPC", "imagem": "/flashcards/artigo-325-paragrafo-unico-cpc.webp",
  "alt": "Juiz no tribunal — Art. 325, parágrafo único, do CPC",
  "pergunta": "Pedido alternativo: como se formula?",
  "resposta": "Art. 325, parágrafo único, do CPC: é lícito formular mais de um pedido em ordem subsidiária, para que o juiz conheça do posterior, se não acolher o anterior.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-334-paragrafo-10-cpc", "artigo": "Art. 334, § 10, do CPC", "imagem": "/flashcards/artigo-334-paragrafo-10-cpc.webp",
  "alt": "Juiz no tribunal — Art. 334, § 10, do CPC",
  "pergunta": "Representante na audiência de conciliação?",
  "resposta": "Art. 334, § 10, do CPC: a parte pode constituir representante, por meio de procuração específica, com poderes para negociar e transigir.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-356-paragrafo-5-cpc", "artigo": "Art. 356, § 5º, do CPC", "imagem": "/flashcards/artigo-356-paragrafo-5-cpc.webp",
  "alt": "Juiz no tribunal — Art. 356, § 5º, do CPC",
  "pergunta": "Julgamento antecipado parcial: qual recurso?",
  "resposta": "Art. 356, § 5º, do CPC: a decisão de julgamento antecipado parcial do mérito é impugnável por agravo de instrumento.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-453-paragrafo-1-cpc", "artigo": "Art. 453, § 1º, do CPC", "imagem": "/flashcards/artigo-453-paragrafo-1-cpc.webp",
  "alt": "Juiz no tribunal — Art. 453, § 1º, do CPC",
  "pergunta": "Testemunha por videoconferência?",
  "resposta": "Art. 453, § 1º, do CPC: é facultada a inquirição de testemunhas por videoconferência ou outro recurso tecnológico de transmissão de sons e imagens em tempo real.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-529-paragrafo-3-cpc", "artigo": "Art. 529, § 3º, do CPC", "imagem": "/flashcards/artigo-529-paragrafo-3-cpc.webp",
  "alt": "Juiz no tribunal — Art. 529, § 3º, do CPC",
  "pergunta": "Alimentos descontados em folha: limite?",
  "resposta": "Art. 529, § 3º, do CPC: no cumprimento de sentença de alimentos, parcela vencida + mensal não pode ultrapassar 50% dos ganhos líquidos.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-998-paragrafo-unico-cpc", "artigo": "Art. 998, parágrafo único, do CPC", "imagem": "/flashcards/artigo-998-paragrafo-unico-cpc.webp",
  "alt": "Juiz no tribunal — Art. 998, parágrafo único, do CPC",
  "pergunta": "Desistência impede repercussão geral?",
  "resposta": "Art. 998, parágrafo único, do CPC: a desistência do recurso não impede a análise de questão cuja repercussão geral já tenha sido reconhecida.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1026-paragrafo-2-cpc", "artigo": "Art. 1.026, § 2º, do CPC", "imagem": "/flashcards/artigo-1026-paragrafo-2-cpc.webp",
  "alt": "Juiz no tribunal — Art. 1.026, § 2º, do CPC",
  "pergunta": "Embargos protelatórios: multa?",
  "resposta": "Art. 1.026, § 2º, do CPC: embargos de declaração manifestamente protelatórios, multa não excedente a 2% sobre o valor atualizado da causa.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-997-paragrafo-2-iii-cpc", "artigo": "Art. 997, § 2º, III, do CPC", "imagem": "/flashcards/artigo-997-paragrafo-2-iii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 997, § 2º, III, do CPC",
  "pergunta": "Recurso adesivo e desistência do principal?",
  "resposta": "Art. 997, § 2º, III, do CPC: o recurso adesivo não será conhecido se houver desistência do recurso principal.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1012-paragrafo-1-v-cpc", "artigo": "Art. 1.012, § 1º, V, do CPC", "imagem": "/flashcards/artigo-1012-paragrafo-1-v-cpc.webp",
  "alt": "Juiz no tribunal — Art. 1.012, § 1º, V, do CPC",
  "pergunta": "Apelação contra confirmação de tutela?",
  "resposta": "Art. 1.012, § 1º, V, do CPC: apelação sem efeito suspensivo contra sentença que confirma, concede ou revoga tutela provisória.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1021-paragrafo-5-cpc", "artigo": "Art. 1.021, § 5º, do CPC", "imagem": "/flashcards/artigo-1021-paragrafo-5-cpc.webp",
  "alt": "Juiz no tribunal — Art. 1.021, § 5º, do CPC",
  "pergunta": "Agravo interno improcedente: outro recurso?",
  "resposta": "Art. 1.021, § 5º, do CPC: outro recurso fica condicionado ao depósito prévio da multa do agravo interno manifestamente inadmissível ou improcedente.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-215-i-cpc", "artigo": "Art. 215, I, do CPC", "imagem": "/flashcards/artigo-215-i-cpc.webp",
  "alt": "Juiz no tribunal — Art. 215, I, do CPC",
  "pergunta": "Férias forenses: o que processa?",
  "resposta": "Art. 215, I, do CPC: nas férias forenses e feriados processam-se os procedimentos de jurisdição voluntária.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-244-iv-cpc", "artigo": "Art. 244, IV, do CPC", "imagem": "/flashcards/artigo-244-iv-cpc.webp",
  "alt": "Juiz no tribunal — Art. 244, IV, do CPC",
  "pergunta": "Citação de doente grave?",
  "resposta": "Art. 244, IV, do CPC: não se fará a citação de doente, enquanto grave o seu estado.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-231-ix-cpc", "artigo": "Art. 231, IX, do CPC", "imagem": "/flashcards/artigo-231-ix-cpc.webp",
  "alt": "Juiz no tribunal — Art. 231, IX, do CPC",
  "pergunta": "Citação eletrônica: quando começa o prazo?",
  "resposta": "Art. 231, IX, do CPC: na citação eletrônica, o dia do começo do prazo é o quinto dia útil seguinte à confirmação.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-272-paragrafo-2-cpc", "artigo": "Art. 272, § 2º, do CPC", "imagem": "/flashcards/artigo-272-paragrafo-2-cpc.webp",
  "alt": "Juiz no tribunal — Art. 272, § 2º, do CPC",
  "pergunta": "Publicação da intimação: o que deve conter?",
  "resposta": "Art. 272, § 2º, do CPC: sob pena de nulidade, a publicação conterá os nomes das partes e de seus advogados.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-272-paragrafo-1-cpc", "artigo": "Art. 272, § 1º, do CPC", "imagem": "/flashcards/artigo-272-paragrafo-1-cpc.webp",
  "alt": "Juiz no tribunal — Art. 272, § 1º, do CPC",
  "pergunta": "Intimação pelo Diário eletrônico?",
  "resposta": "Art. 272, § 1º, do CPC: os advogados serão intimados pelo Diário de Justiça eletrônico.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-212-paragrafo-2-cpc", "artigo": "Art. 212, § 2º, do CPC", "imagem": "/flashcards/artigo-212-paragrafo-2-cpc.webp",
  "alt": "Juiz no tribunal — Art. 212, § 2º, do CPC",
  "pergunta": "Penhora fora do horário sem autorização?",
  "resposta": "Art. 212, § 2º, do CPC: independentemente de autorização judicial, as citações, intimações e penhoras podem realizar-se fora do horário e em dias sem expediente forense.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-235-paragrafo-3-cpc", "artigo": "Art. 235, § 3º, do CPC", "imagem": "/flashcards/artigo-235-paragrafo-3-cpc.webp",
  "alt": "Juiz no tribunal — Art. 235, § 3º, do CPC",
  "pergunta": "Juiz inerte: autos para quem?",
  "resposta": "Art. 235, § 3º, do CPC: reconhecido o excesso de prazo, os autos são remetidos ao substituto legal do juiz, com designação de outro juiz em 10 dias.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-304-paragrafo-1-cpc", "artigo": "Art. 304, § 1º, do CPC", "imagem": "/flashcards/artigo-304-paragrafo-1-cpc.webp",
  "alt": "Juiz no tribunal — Art. 304, § 1º, do CPC",
  "pergunta": "Tutela estabilizada: processo?",
  "resposta": "Art. 304, § 1º, do CPC: concedida a tutela antecipada antecedente e não interposto recurso, o processo será extinto.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-308-paragrafo-2-cpc", "artigo": "Art. 308, § 2º, do CPC", "imagem": "/flashcards/artigo-308-paragrafo-2-cpc.webp",
  "alt": "Juiz no tribunal — Art. 308, § 2º, do CPC",
  "pergunta": "Tutela cautelar antecedente e pedido principal?",
  "resposta": "Art. 308, § 2º, do CPC: a causa de pedir pode ser aditada no momento de formulação do pedido principal.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-300-paragrafo-1-cpc", "artigo": "Art. 300, § 1º, do CPC", "imagem": "/flashcards/artigo-300-paragrafo-1-cpc.webp",
  "alt": "Juiz no tribunal — Art. 300, § 1º, do CPC",
  "pergunta": "Tutela de urgência exige caução?",
  "resposta": "Art. 300, § 1º, do CPC: para concessão da tutela de urgência, o juiz pode exigir caução real ou fidejussória idônea.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-304-paragrafo-3-cpc", "artigo": "Art. 304, § 3º, do CPC", "imagem": "/flashcards/artigo-304-paragrafo-3-cpc.webp",
  "alt": "Juiz no tribunal — Art. 304, § 3º, do CPC",
  "pergunta": "Tutela estabilizada conserva efeitos?",
  "resposta": "Art. 304, § 3º, do CPC: a tutela antecipada estabilizada conservará seus efeitos enquanto não revista, reformada ou invalidada.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-311-iv-cpc", "artigo": "Art. 311, IV, do CPC", "imagem": "/flashcards/artigo-311-iv-cpc.webp",
  "alt": "Juiz no tribunal — Art. 311, IV, do CPC",
  "pergunta": "Tutela da evidência com prova documental?",
  "resposta": "Art. 311, IV, do CPC: tutela da evidência quando a inicial for instruída com prova documental suficiente e o réu não opuser prova capaz de gerar dúvida razoável.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-311-ii-cpc", "artigo": "Art. 311, II, do CPC", "imagem": "/flashcards/artigo-311-ii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 311, II, do CPC",
  "pergunta": "Tutela da evidência por tese firmada?",
  "resposta": "Art. 311, II, do CPC: tutela da evidência quando as alegações puderem ser comprovadas documentalmente e houver tese firmada em casos repetitivos ou súmula vinculante.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-152-iii-cpc", "artigo": "Art. 152, III, do CPC", "imagem": "/flashcards/artigo-152-iii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 152, III, do CPC",
  "pergunta": "Escrivão comparece às audiências?",
  "resposta": "Art. 152, III, do CPC: incumbe ao escrivão ou chefe de secretaria comparecer às audiências.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-148-ii-cpc", "artigo": "Art. 148, II, do CPC", "imagem": "/flashcards/artigo-148-ii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 148, II, do CPC",
  "pergunta": "Impedimento/suspeição do chefe de secretaria?",
  "resposta": "Art. 148, II, do CPC: aplicam-se os motivos de impedimento e suspeição ao chefe de secretaria.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-145-i-cpc", "artigo": "Art. 145, I, do CPC", "imagem": "/flashcards/artigo-145-i-cpc.webp",
  "alt": "Juiz no tribunal — Art. 145, I, do CPC",
  "pergunta": "Juiz amigo íntimo: suspeito?",
  "resposta": "Art. 145, I, do CPC: há suspeição do juiz amigo íntimo ou inimigo de qualquer das partes ou de seus advogados.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-144-iii-cpc", "artigo": "Art. 144, III, do CPC", "imagem": "/flashcards/artigo-144-iii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 144, III, do CPC",
  "pergunta": "Primo do juiz é parte: impedido?",
  "resposta": "Art. 144, III, do CPC: impedimento quando cônjuge, companheiro ou parente até o terceiro grau for parte; primo é quarto grau.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-155-ii-cpc", "artigo": "Art. 155, II, do CPC", "imagem": "/flashcards/artigo-155-ii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 155, II, do CPC",
  "pergunta": "Chefe de secretaria responde por intimação errada?",
  "resposta": "Art. 155, II, do CPC: o escrivão, chefe de secretaria e oficial de justiça respondem civil e regressivamente quando praticarem ato nulo com dolo ou culpa.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-154-iv-cpc", "artigo": "Art. 154, IV, do CPC", "imagem": "/flashcards/artigo-154-iv-cpc.webp",
  "alt": "Juiz no tribunal — Art. 154, IV, do CPC",
  "pergunta": "Oficial de justiça pode avaliar?",
  "resposta": "Art. 154, IV, do CPC: incumbe ao oficial de justiça efetuar avaliações.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-219-caput-cpc", "artigo": "Art. 219 do CPC", "imagem": "/flashcards/artigo-219-caput-cpc.webp",
  "alt": "Juiz no tribunal — Art. 219 do CPC",
  "pergunta": "Prazos contam dias úteis?",
  "resposta": "Art. 219 do CPC: na contagem de prazo em dias, computar-se-ão somente os dias úteis.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-255-caput-cpc", "artigo": "Art. 255 do CPC", "imagem": "/flashcards/artigo-255-caput-cpc.webp",
  "alt": "Juiz no tribunal — Art. 255 do CPC",
  "pergunta": "Citação por edital: requisitos?",
  "resposta": "Art. 255 do CPC: são requisitos da citação por edital a afirmação do autor ou certidão do oficial, publicação na rede mundial e prazo de 20 a 60 dias.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-1001-caput-cpc", "artigo": "Art. 1.001 do CPC", "imagem": "/flashcards/artigo-1001-caput-cpc.webp",
  "alt": "Juiz no tribunal — Art. 1.001 do CPC",
  "pergunta": "Despacho admite recurso?",
  "resposta": "Art. 1.001 do CPC: dos despachos não cabe recurso.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-3-iii-lei-9099", "artigo": "Art. 3º, III, da Lei 9.099/1995", "imagem": "/flashcards/artigo-3-iii-lei-9099.webp",
  "alt": "Juiz no tribunal — Art. 3º, III, da Lei 9.099/1995",
  "pergunta": "Despejo para uso próprio no JECível?",
  "resposta": "Art. 3º, III, da Lei 9.099/1995 (dentro de Direito Processual Civil): Juizado Especial Cível competente para ação de despejo para uso próprio.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-3-iv-lei-9099", "artigo": "Art. 3º, IV, da Lei 9.099/1995", "imagem": "/flashcards/artigo-3-iv-lei-9099.webp",
  "alt": "Juiz no tribunal — Art. 3º, IV, da Lei 9.099/1995",
  "pergunta": "Possessórias no JECível até quanto?",
  "resposta": "Art. 3º, IV, da Lei 9.099/1995 (dentro de Direito Processual Civil): ações possessórias sobre bens imóveis de valor não excedente a 40 salários mínimos.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-8-paragrafo-1-iii-lei-9099", "artigo": "Art. 8º, § 1º, III, da Lei 9.099/1995", "imagem": "/flashcards/artigo-8-paragrafo-1-iii-lei-9099.webp",
  "alt": "Juiz no tribunal — Art. 8º, § 1º, III, da Lei 9.099/1995",
  "pergunta": "OSCIP pode propor ação no Juizado?",
  "resposta": "Art. 8º, § 1º, III, da Lei 9.099/1995 (dentro de Direito Processual Civil): organizações da sociedade civil de interesse público podem propor ação perante o Juizado Especial.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-13-paragrafo-2-lei-9099", "artigo": "Art. 13, § 2º, da Lei 9.099/1995", "imagem": "/flashcards/artigo-13-paragrafo-2-lei-9099.webp",
  "alt": "Juiz no tribunal — Art. 13, § 2º, da Lei 9.099/1995",
  "pergunta": "Atos noturnos ou em outra comarca?",
  "resposta": "Art. 13, § 2º, da Lei 9.099/1995 (dentro de Direito Processual Civil): atos processuais podem realizar-se em horário noturno e em qualquer dia da semana; em outra comarca, por meio idôneo de comunicação.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-16-caput-lei-9099", "artigo": "Art. 16 da Lei 9.099/1995", "imagem": "/flashcards/artigo-16-caput-lei-9099.webp",
  "alt": "Juiz no tribunal — Art. 16 da Lei 9.099/1995",
  "pergunta": "Sessão de conciliação em quantos dias?",
  "resposta": "Art. 16 da Lei 9.099/1995 (dentro de Direito Processual Civil): registrado o pedido, a Secretaria designará sessão de conciliação em 15 dias.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-9-paragrafo-3-lei-9099", "artigo": "Art. 9º, § 3º, da Lei 9.099/1995", "imagem": "/flashcards/artigo-9-paragrafo-3-lei-9099.webp",
  "alt": "Juiz no tribunal — Art. 9º, § 3º, da Lei 9.099/1995",
  "pergunta": "Mandato verbal ao advogado?",
  "resposta": "Art. 9º, § 3º, da Lei 9.099/1995 (dentro de Direito Processual Civil): o mandato ao advogado pode ser verbal, salvo quanto aos poderes especiais.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-19-caput-lei-9099", "artigo": "Art. 19 da Lei 9.099/1995", "imagem": "/flashcards/artigo-19-caput-lei-9099.webp",
  "alt": "Juiz no tribunal — Art. 19 da Lei 9.099/1995",
  "pergunta": "Comunicação dos atos nos Juizados?",
  "resposta": "Art. 19 da Lei 9.099/1995 (dentro de Direito Processual Civil): as intimações serão feitas na forma prevista para citação ou por qualquer outro meio idôneo.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-2-paragrafo-1-i-lei-12153", "artigo": "Art. 2º, § 1º, I, da Lei 12.153/2009", "imagem": "/flashcards/artigo-2-paragrafo-1-i-lei-12153.webp",
  "alt": "Juiz no tribunal — Art. 2º, § 1º, I, da Lei 12.153/2009",
  "pergunta": "Demarcação no Juizado da Fazenda?",
  "resposta": "Art. 2º, § 1º, I, da Lei 12.153/2009 (dentro de Direito Processual Civil): não se incluem na competência do Juizado Especial da Fazenda Pública as ações de demarcação.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-3-caput-lei-12153", "artigo": "Art. 3º da Lei 12.153/2009", "imagem": "/flashcards/artigo-3-caput-lei-12153.webp",
  "alt": "Juiz no tribunal — Art. 3º da Lei 12.153/2009",
  "pergunta": "Cautelares de ofício no JEFP?",
  "resposta": "Art. 3º da Lei 12.153/2009 (dentro de Direito Processual Civil): o juiz pode, de ofício, deferir providências cautelares e antecipatórias.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-7-caput-lei-12153", "artigo": "Art. 7º da Lei 12.153/2009", "imagem": "/flashcards/artigo-7-caput-lei-12153.webp",
  "alt": "Juiz no tribunal — Art. 7º da Lei 12.153/2009",
  "pergunta": "Prazo em dobro para a Fazenda?",
  "resposta": "Art. 7º da Lei 12.153/2009 (dentro de Direito Processual Civil): não haverá prazo diferenciado para a prática de qualquer ato processual pelas pessoas jurídicas de direito público.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-8-caput-lei-12153", "artigo": "Art. 8º da Lei 12.153/2009", "imagem": "/flashcards/artigo-8-caput-lei-12153.webp",
  "alt": "Juiz no tribunal — Art. 8º da Lei 12.153/2009",
  "pergunta": "Representantes podem transigir?",
  "resposta": "Art. 8º da Lei 12.153/2009 (dentro de Direito Processual Civil): os representantes judiciais das pessoas jurídicas de direito público podem conciliar, transigir ou desistir.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-18-paragrafo-1-lei-12153", "artigo": "Art. 18, § 1º, da Lei 12.153/2009", "imagem": "/flashcards/artigo-18-paragrafo-1-lei-12153.webp",
  "alt": "Juiz no tribunal — Art. 18, § 1º, da Lei 12.153/2009",
  "pergunta": "Uniformização entre Turmas do mesmo Estado?",
  "resposta": "Art. 18, § 1º, da Lei 12.153/2009 (dentro de Direito Processual Civil): divergência entre Turmas do mesmo Estado, reunião conjunta das Turmas em conflito.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-13-paragrafo-6-lei-12153", "artigo": "Art. 13, § 6º, da Lei 12.153/2009", "imagem": "/flashcards/artigo-13-paragrafo-6-lei-12153.webp",
  "alt": "Juiz no tribunal — Art. 13, § 6º, da Lei 12.153/2009",
  "pergunta": "Saque de pequeno valor sem alvará?",
  "resposta": "Art. 13, § 6º, da Lei 12.153/2009 (dentro de Direito Processual Civil): o levantamento pode ser feito pessoalmente pelo beneficiário, independentemente de alvará.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-237-i-cpc",
  "artigo": "Art. 237, I, do CPC",
  "imagem": "/flashcards/artigo-237-i-cpc.webp",
  "alt": "Juiz no tribunal — Art. 237, I, do CPC: Carta de ordem",
  "pergunta": "O que diz o art. 237, I, do CPC? Quando se expede carta de ordem, e de quem para quem?",
  "resposta": "Art. 237, I, do CPC — Carta de ordem: expede-se carta de ordem para que órgão jurisdicional subordinado pratique ato de comunicação ou de execução. É o tribunal que ordena ao juízo a ele vinculado (subordinado). Ressalva honesta: na contagem VUNESP, só o art. 368 do CPP (carta rogatória) está provado (Escrevente 2021, Q32, gabarito A); este card do art. 237 do CPC é de estudo, a pedido do senhor, sem estrela nem contagem inventada.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-237-ii-cpc",
  "artigo": "Art. 237, II, do CPC",
  "imagem": "/flashcards/artigo-237-ii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 237, II, do CPC: Carta precatória",
  "pergunta": "O que diz o art. 237, II, do CPC? Quando se expede carta precatória, e de quem para quem?",
  "resposta": "Art. 237, II, do CPC — Carta precatória: expede-se carta precatória para que órgão jurisdicional brasileiro pratique ou determine o cumprimento, na área de sua competência territorial, de ato relacionado a pedido de cooperação judiciária formulado por órgão jurisdicional nacional. É de um juízo nacional para outro juízo nacional. Ressalva honesta: na contagem VUNESP, só o art. 368 do CPP (carta rogatória) está provado (Escrevente 2021, Q32, gabarito A); este card do art. 237 do CPC é de estudo, a pedido do senhor, sem estrela nem contagem inventada.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-237-iii-cpc",
  "artigo": "Art. 237, III, do CPC",
  "imagem": "/flashcards/artigo-237-iii-cpc.webp",
  "alt": "Juiz no tribunal — Art. 237, III, do CPC: Carta rogatória",
  "pergunta": "O que diz o art. 237, III, do CPC? Quando se expede carta rogatória, e de quem para quem?",
  "resposta": "Art. 237, III, do CPC — Carta rogatória: expede-se carta rogatória para que órgão jurisdicional estrangeiro pratique ou determine o cumprimento, na área de sua competência territorial, de ato relacionado a pedido de cooperação judiciária formulado por órgão jurisdicional brasileiro. É do órgão brasileiro para o órgão estrangeiro. Ressalva honesta: na contagem VUNESP, só o art. 368 do CPP (carta rogatória) está provado (Escrevente 2021, Q32, gabarito A); este card do art. 237 do CPC é de estudo, a pedido do senhor, sem estrela nem contagem inventada.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-237-iv-cpc",
  "artigo": "Art. 237, IV, do CPC",
  "imagem": "/flashcards/artigo-237-iv-cpc.webp",
  "alt": "Juiz no tribunal — Art. 237, IV, do CPC: Carta arbitral",
  "pergunta": "O que diz o art. 237, IV, do CPC? Quando se expede carta arbitral, e de quem para quem?",
  "resposta": "Art. 237, IV, do CPC — Carta arbitral: expede-se carta arbitral para que órgão jurisdicional brasileiro pratique ou determine o cumprimento, na área de sua competência territorial, de ato objeto de pedido de cooperação judiciária formulado por árbitro. É do árbitro para o órgão jurisdicional. Ressalva honesta: na contagem VUNESP, só o art. 368 do CPP (carta rogatória) está provado (Escrevente 2021, Q32, gabarito A); este card do art. 237 do CPC é de estudo, a pedido do senhor, sem estrela nem contagem inventada.",
  "materia": "Direito Processual Civil"
 },
 {
  "id": "artigo-353-caput-cpp",
  "artigo": "Art. 353, caput, do CPP",
  "imagem": "/flashcards/artigo-353-caput-cpp.webp",
  "alt": "Juiz e acusado — Art. 353, caput, do CPP: Citação por precatória",
  "pergunta": "O que diz o art. 353, caput, do CPP? Como é citado o acusado fora da jurisdição do juiz processante?",
  "resposta": "Art. 353, caput, do CPP — Citação por precatória: quando o acusado estiver fora da jurisdição do juiz processante, será citado mediante precatória. Ressalva honesta: na contagem VUNESP, só o art. 368 do CPP (carta rogatória) está provado (Escrevente 2021, Q32, gabarito A); este card do art. 353 do CPP é de estudo, a pedido do senhor, sem estrela nem contagem inventada.",
  "materia": "Direito Processual Penal"
 }
];
CARDS_ARTIGOS.push(...CARDS_TOP7);

export function cardArtigoParaQuestao(card: CardArtigo): Questao {
  return {
    id: `artigo:${card.id}`,
    banca: "",
    grupo: "Conhecimento Específico",
    materia: card.materia ?? "Direito Penal",
    assunto: card.artigo,
    titulo: `${card.materia ?? "Direito Penal"} · ${card.artigo}`,
    origem: "Flash card de artigo",
    enunciado: card.pergunta,
    alternativas: [{ letra: "A", texto: card.resposta, correta: true, explicacao: "" }],
    explicacao: "",
  } as Questao;
}

export function imagemDoCardArtigo(id: string): CardArtigo | undefined {
  return CARDS_ARTIGOS.find((c) => `artigo:${c.id}` === id);
}
