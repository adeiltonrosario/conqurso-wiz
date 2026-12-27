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
