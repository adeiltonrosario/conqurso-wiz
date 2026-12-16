/**
 * Grifos manuais das questões de lei do Direto ao ponto.
 *
 * Conferência questão a questão (16/12/2026), a pedido do dono: o
 * grifo automático só pega palavra igual à do artigo; o manual pega
 * também o sinônimo/paráfrase da banca. Cada entrada foi lida na
 * questão real: `trecho` existe literalmente no comando/caso e é a
 * linha que condiz com o artigo da resposta; `textoArtigo` só entra
 * com a redação conferida — sem certeza, null, nunca inventado.
 * Questão conferida e sem linha do artigo no comando entra com
 * trecho null (sem grifo), para não voltar a ser chutada.
 * Cobertura: 130 questões de lei dos Cadernos Muse 1–4 (76 com
 * grifo, 54 sem — comando genérico, jurisprudência ou caso sem
 * linha do artigo) + a Q32 de Penal 2024 do acervo do dono.
 */
export type GrifoLeiManual = {
  trecho: string | null;
  artigo: string | null;
  textoArtigo: string | null;
};

export const GRIFOS_LEI_MANUAIS: Record<string, GrifoLeiManual> = {
  Q3777375: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3777384: {
    "trecho": "sugere ao governador encaminhar mensagem à Assembleia Legislativa, com as necessárias correções do projeto",
    "artigo": "art. 166, § 5º, da Constituição Federal",
    "textoArtigo": "O Presidente da República poderá enviar mensagem ao Congresso Nacional para propor modificação nos projetos a que se refere este artigo, enquanto não iniciada a votação, na Comissão mista, da parte cuja alteração é proposta."
  },
  Q3787243: {
    "trecho": "concessionária, na execução do serviço concedido, venha a causar um prejuízo ao usuário",
    "artigo": "art. 25 da Lei nº 8.987/1995",
    "textoArtigo": "Incumbe à concessionária a execução do serviço concedido, cabendo-lhe responder por todos os prejuízos causados ao poder concedente, aos usuários ou a terceiros, sem que a fiscalização exercida pelo órgão competente exclua ou atenue essa responsabilidade."
  },
  Q3787248: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3350292: {
    "trecho": "ao perceber que a pessoa a ser solta é seu inimigo, posterga indevidamente a emissão do documento",
    "artigo": "art. 319 do Código Penal",
    "textoArtigo": "Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal"
  },
  Q3289425: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3775154: {
    "trecho": null,
    "artigo": "art. 71, III, da Constituição Federal",
    "textoArtigo": "apreciar, para fins de registro, a legalidade dos atos de admissão de pessoal, a qualquer título, na administração direta e indireta, bem como a das concessões de aposentadorias, reformas e pensões"
  },
  Q3775159: {
    "trecho": "encontra-se um bem dominical de propriedade do município de Paulínia, que concorda com o uso da sua propriedade",
    "artigo": "art. 2º, § 2º, do Decreto-Lei nº 3.365/1941",
    "textoArtigo": null
  },
  Q3775167: {
    "trecho": "fixando os alimentos definitivos em 03 (três) salários mínimos",
    "artigo": "arts. 502 e 505, I, do Código de Processo Civil",
    "textoArtigo": "se, tratando-se de relação jurídica de trato continuado, sobreveio modificação no estado de fato ou de direito"
  },
  Q3782840: {
    "trecho": "presta o serviço público de tratamento e fornecimento de água no Município ABC",
    "artigo": "art. 37, § 6º, da Constituição Federal",
    "textoArtigo": "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa."
  },
  Q3769020: {
    "trecho": "diretor-presidente da Organização da Sociedade Civil (OSC) denominada Esperança Viva, que mantém convênio com a Secretaria Municipal de Saúde e recebe recursos públicos",
    "artigo": "art. 1º, § 7º, da Lei nº 8.429/1992",
    "textoArtigo": null
  },
  Q3252527: {
    "trecho": null,
    "artigo": "art. 20 da Lei nº 8.429/1992",
    "textoArtigo": "A perda da função pública e a suspensão dos direitos políticos só se efetivam com o trânsito em julgado da sentença condenatória."
  },
  Q3109780: {
    "trecho": "é considerado ato de improbidade administrativa que causa lesão ao erário qualquer ação ou omissão, dolosa ou culposa",
    "artigo": "art. 10, caput, da Lei nº 8.429/1992 (redação anterior à Lei nº 14.230/2021)",
    "textoArtigo": null
  },
  Q2537613: {
    "trecho": "A respeito do dolo, conforme previsto na Lei nº 14.230/2021, é correto afirmar que",
    "artigo": "art. 1º, § 2º, da Lei nº 8.429/1992",
    "textoArtigo": "Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11 desta Lei, não bastando a voluntariedade do agente."
  },
  Q2176746: {
    "trecho": "promoveu o enriquecimento ilícito de Mévio, em detrimento do patrimônio do município",
    "artigo": "art. 9º da Lei nº 8.429/1992",
    "textoArtigo": null
  },
  Q3769014: {
    "trecho": "recebendo subsídios superiores ao subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal",
    "artigo": "art. 37, XI, da Constituição Federal",
    "textoArtigo": "não poderão exceder o subsídio mensal, em espécie, dos Ministros do Supremo Tribunal Federal"
  },
  Q3252518: {
    "trecho": "José Inocêncio, servidor público municipal, no exercício de suas funções, causou dano a terceiro, em razão de conduta culposa",
    "artigo": "art. 37, § 6º, da Constituição Federal",
    "textoArtigo": "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa."
  },
  Q2235416: {
    "trecho": "deverá ser investido em cargo de atribuições e responsabilidades compatíveis com a limitação que tenha sofrido",
    "artigo": "art. 37, § 13, da Constituição Federal",
    "textoArtigo": "O servidor público titular de cargo efetivo poderá ser readaptado para o exercício de cargo cujas atribuições e responsabilidades sejam compatíveis com a limitação que tenha sofrido em sua capacidade física ou mental"
  },
  Q1841099: {
    "trecho": "O servidor estável somente perderá o cargo em virtude de sentença judicial transitada em julgado",
    "artigo": "art. 41, § 1º, da Constituição Federal",
    "textoArtigo": "O servidor público estável só perderá o cargo: I - em virtude de sentença judicial transitada em julgado"
  },
  Q454368: {
    "trecho": "pretende acumular um cargo de professor com outro cargo técnico em uma empresa pública",
    "artigo": "art. 37, XVI, b, da Constituição Federal",
    "textoArtigo": "é vedada a acumulação remunerada de cargos públicos, exceto, quando houver compatibilidade de horários [...] b) a de um cargo de professor com outro técnico ou científico"
  },
  Q280644: {
    "trecho": "Os servidores nomeados para cargo de provimento efetivo, em virtude de concurso público, adquirem estabilidade após",
    "artigo": "art. 41, caput, da Constituição Federal",
    "textoArtigo": "São estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público."
  },
  Q85466: {
    "trecho": null,
    "artigo": "art. 41, § 3º, da Constituição Federal",
    "textoArtigo": "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo."
  },
  Q3616275: {
    "trecho": "competência para processo e julgamento dos crimes de ação penal privada",
    "artigo": "art. 73 do Código de Processo Penal",
    "textoArtigo": "Nos casos de exclusiva ação privada, o querelante poderá preferir o foro de domicílio ou da residência do réu, ainda quando conhecido o lugar da infração."
  },
  Q3616279: {
    "trecho": "ensejam a oposição de embargos de declaração em face de sentença apenas:",
    "artigo": "art. 382 do Código de Processo Penal",
    "textoArtigo": "Qualquer das partes poderá, no prazo de dois dias, pedir ao juiz que declare a sentença, sempre que nela houver obscuridade, ambiguidade, contradição ou omissão."
  },
  Q3759826: {
    "trecho": "A intervenção do assistente do Ministério Público em desfavor do paciente é admitida em sede de habeas corpus?",
    "artigo": "art. 271 do Código de Processo Penal",
    "textoArtigo": null
  },
  Q3759830: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759834: {
    "trecho": "Segundo a Lei nº 7.960/89, admite-se como hipótese de cabimento da prisão temporária",
    "artigo": "art. 1º, II, da Lei nº 7.960/1989",
    "textoArtigo": "quando não tiver residência fixa ou não fornecer elementos necessários ao esclarecimento de sua identidade"
  },
  Q3616295: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3616299: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759799: {
    "trecho": "Quanto ao cumprimento de sentença que reconheça a exigibilidade de obrigação de prestar alimentos",
    "artigo": "art. 528, § 6º, do Código de Processo Civil",
    "textoArtigo": "Paga a prestação alimentícia, o juiz suspenderá o cumprimento da ordem de prisão."
  },
  Q3759803: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3776966: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3776970: {
    "trecho": "juiz ficou na dúvida quanto à idoneidade da prova documental apresentada pela empresa ABC",
    "artigo": "art. 700, § 5º, do Código de Processo Civil",
    "textoArtigo": null
  },
  Q3777379: {
    "trecho": "deve ser imputado à ação do guarda, que o impediu de sair dirigindo",
    "artigo": "art. 37, § 6º, da Constituição Federal",
    "textoArtigo": "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa."
  },
  Q3777385: {
    "trecho": "se um conjunto de governadores decidir propor emenda constitucional",
    "artigo": "art. 60, III, da Constituição Federal",
    "textoArtigo": "de mais da metade das Assembleias Legislativas das unidades da Federação, manifestando-se, cada uma delas, pela maioria relativa de seus membros"
  },
  Q3787244: {
    "trecho": "no tocante às suas sanções administrativas",
    "artigo": "art. 52 da LGPD (Lei nº 13.709/2018)",
    "textoArtigo": "suspensão do exercício da atividade de tratamento dos dados pessoais a que se refere a infração pelo período máximo de 6 (seis) meses, prorrogável por igual período"
  },
  Q3787254: {
    "trecho": "um dos direitos constitucionais dos trabalhadores urbanos e rurais",
    "artigo": "art. 7º, XIII, da Constituição Federal",
    "textoArtigo": "duração do trabalho normal não superior a oito horas diárias e quarenta e quatro semanais, facultada a compensação de horários e a redução da jornada, mediante acordo ou convenção coletiva de trabalho"
  },
  Q3350293: {
    "trecho": "crime de coação no curso do processo, tem pena aumentada se a coação",
    "artigo": "art. 344, parágrafo único, do Código Penal",
    "textoArtigo": "A pena aumenta-se de um terço até a metade se o processo envolver crime contra a dignidade sexual ou crime hediondo."
  },
  Q3775151: {
    "trecho": "A respeito do controle difuso de constitucionalidade",
    "artigo": "art. 97 da Constituição Federal",
    "textoArtigo": "Somente pelo voto da maioria absoluta de seus membros ou dos membros do respectivo órgão especial poderão os tribunais declarar a inconstitucionalidade de lei ou ato normativo do Poder Público."
  },
  Q3775155: {
    "trecho": "cujas demais ações estão na propriedade de uma empresa estatal integrante da administração indireta do estado, bem como de uma fundação instituída pela União",
    "artigo": "art. 5º, II, do Decreto-Lei nº 200/1967",
    "textoArtigo": null
  },
  Q3775164: {
    "trecho": "interpõe embargos de declaração repetindo teses rejeitadas apenas para atrasar o cumprimento da sentença",
    "artigo": "art. 311, I, do Código de Processo Civil",
    "textoArtigo": "ficar caracterizado o abuso do direito de defesa ou o manifesto propósito protelatório da parte"
  },
  Q3775168: {
    "trecho": "Contra decisão proferida pelo relator, caberá agravo interno para o respectivo órgão colegiado",
    "artigo": "art. 1.021, § 3º, do Código de Processo Civil",
    "textoArtigo": "É vedado ao relator limitar-se à reprodução dos fundamentos da decisão agravada para julgar improcedente o agravo interno."
  },
  Q3782850: {
    "trecho": "suspensão do exercício da atividade de tratamento dos dados pessoais pelo período de 6 (seis) meses",
    "artigo": "art. 52 da LGPD (Lei nº 13.709/2018)",
    "textoArtigo": "suspensão do exercício da atividade de tratamento dos dados pessoais a que se refere a infração pelo período máximo de 6 (seis) meses, prorrogável por igual período"
  },
  Q3769021: {
    "trecho": "recebeu vantagem indevida de R$ 80.000,00 (oitenta mil reais)",
    "artigo": "art. 9º da Lei nº 8.429/1992 (Lei de Improbidade Administrativa)",
    "textoArtigo": null
  },
  Q3174069: {
    "trecho": "Narciso é ex-ocupante de cargo em comissão na Prefeitura Municipal de A, atualmente servidor efetivo no Município de B, e Cícero é particular",
    "artigo": "art. 23 da Lei nº 8.429/1992 (Lei de Improbidade Administrativa)",
    "textoArtigo": null
  },
  Q3109781: {
    "trecho": "Tício, particular que foi contratado por uma entidade privada que recebe incentivo fiscal do Estado, praticou ato de improbidade administrativa",
    "artigo": "art. 3º da Lei nº 8.429/1992 (Lei de Improbidade Administrativa)",
    "textoArtigo": "As disposições desta Lei são aplicáveis, no que couber, àquele que, mesmo não sendo agente público, induz ou concorre dolosamente para a prática do ato de improbidade."
  },
  Q2537614: {
    "trecho": null,
    "artigo": "art. 1º, § 8º, da Lei nº 8.429/1992 (Lei de Improbidade Administrativa)",
    "textoArtigo": "Não configurará improbidade a ação ou omissão decorrente de divergência interpretativa da lei, baseada em jurisprudência, ainda que não pacificada"
  },
  Q826546: {
    "trecho": "indicando-a para várias pessoas, que passam a contratar seus serviços de consultoria tributária",
    "artigo": "art. 9º, VIII, da Lei nº 8.429/1992, na redação original",
    "textoArtigo": null
  },
  Q3457994: {
    "trecho": null,
    "artigo": "art. 37, § 6º, da Constituição Federal",
    "textoArtigo": "As pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos responderão pelos danos que seus agentes, nessa qualidade, causarem a terceiros, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa."
  },
  Q3174062: {
    "trecho": null,
    "artigo": "art. 40, § 13, da Constituição Federal",
    "textoArtigo": "Ao servidor ocupante, exclusivamente, de cargo em comissão declarado em lei de livre nomeação e exoneração, bem como de outro cargo temporário ou de emprego público, aplica-se o regime geral de previdência social."
  },
  Q2263864: {
    "trecho": null,
    "artigo": "art. 37, II, da Constituição Federal",
    "textoArtigo": "a investidura em cargo ou emprego público depende de aprovação prévia em concurso público de provas ou de provas e títulos, de acordo com a natureza e a complexidade do cargo ou emprego, na forma prevista em lei"
  },
  Q826539: {
    "trecho": "a respeito da estabilidade do servidor público",
    "artigo": "art. 41, § 3º, da Constituição Federal",
    "textoArtigo": "Extinto o cargo ou declarada a sua desnecessidade, o servidor estável ficará em disponibilidade, com remuneração proporcional ao tempo de serviço, até seu adequado aproveitamento em outro cargo."
  },
  Q312996: {
    "trecho": null,
    "artigo": "art. 37, V, da Constituição Federal",
    "textoArtigo": null
  },
  Q85463: {
    "trecho": "um direito do servidor ocupante de cargo público garantido pela Constituição Federal",
    "artigo": "art. 39, § 3º, da Constituição Federal",
    "textoArtigo": null
  },
  Q3616272: {
    "trecho": "após recebida a denúncia, mas antes do início da instrução, sobrevenha alteração de legislação processual penal",
    "artigo": "art. 2º do Código de Processo Penal",
    "textoArtigo": "A lei processual penal aplicar-se-á desde logo, sem prejuízo da validade dos atos realizados sob a vigência da lei anterior."
  },
  Q3616276: {
    "trecho": "suspeição e impedimento das autoridades policiais que presidem inquéritos",
    "artigo": "art. 107 do Código de Processo Penal",
    "textoArtigo": "Não se poderá opor suspeição às autoridades policiais nos atos do inquérito, mas deverão elas declarar-se suspeitas, quando ocorrer motivo legal."
  },
  Q3616280: {
    "trecho": "Faz coisa em julgada no juízo cível ou impede a propositura da ação civil, a sentença penal que",
    "artigo": "art. 65 do Código de Processo Penal",
    "textoArtigo": "Faz coisa julgada no cível a sentença penal que reconhecer ter sido o ato praticado em estado de necessidade, em legítima defesa, em estrito cumprimento de dever legal ou no exercício regular de direito."
  },
  Q3759827: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759831: {
    "trecho": null,
    "artigo": "Súmula 156 do STF",
    "textoArtigo": "É absoluta a nulidade do julgamento, pelo Júri, por falta de quesito obrigatório."
  },
  Q3759835: {
    "trecho": null,
    "artigo": "art. 213 do Código de Processo Penal",
    "textoArtigo": "O juiz não permitirá que a testemunha manifeste suas apreciações pessoais, salvo quando inseparáveis da narrativa do fato."
  },
  Q3616296: {
    "trecho": "é correto afirmar que o juiz poderá autorizar a alienação de",
    "artigo": "art. 742 do Código de Processo Civil",
    "textoArtigo": "Havendo fundado receio de depreciação ou de extravio, serão alienados em leilão os bens móveis, semoventes e os títulos e papéis de crédito."
  },
  Q3616314: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759800: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759804: {
    "trecho": "foi proferida sentença acolhendo todos os pedidos formulados na ação civil pública",
    "artigo": "art. 16 da Lei nº 7.347/1985 (Lei da Ação Civil Pública)",
    "textoArtigo": "A sentença civil fará coisa julgada erga omnes, nos limites da competência territorial do órgão prolator"
  },
  Q3776967: {
    "trecho": "Acerca do preparo e do porte de remessa e de retorno dos recursos",
    "artigo": "art. 1.007, § 4º, do Código de Processo Civil",
    "textoArtigo": "O recorrente que não comprovar, no ato de interposição do recurso, o recolhimento do preparo, inclusive porte de remessa e de retorno, será intimado, na pessoa de seu advogado, para realizar o recolhimento em dobro, sob pena de deserção."
  },
  Q3759879: {
    "trecho": "(b) violência doméstica praticada contra sua ex-companheira",
    "artigo": "art. 4º do Provimento CSM nº 2.762/2024",
    "textoArtigo": null
  },
  Q3777382: {
    "trecho": "lock-out a greve dos empregadores",
    "artigo": "art. 9º da Constituição Federal",
    "textoArtigo": "É assegurado o direito de greve, competindo aos trabalhadores decidir sobre a oportunidade de exercê-lo e sobre os interesses que devam por meio dele defender."
  },
  Q3787231: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3787245: {
    "trecho": "competência para legislar sobre florestas, caça, pesca, fauna, conservação da natureza",
    "artigo": "art. 24, VI e § 1º, da Constituição Federal",
    "textoArtigo": "No âmbito da legislação concorrente, a competência da União limitar-se-á a estabelecer normas gerais."
  },
  Q3787268: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3289422: {
    "trecho": "só será admitida a renúncia à representação perante o juiz",
    "artigo": "art. 16 da Lei nº 11.340/2006",
    "textoArtigo": "Nas ações penais públicas condicionadas à representação da ofendida de que trata esta Lei, só será admitida a renúncia à representação perante o juiz, em audiência especialmente designada com tal finalidade, antes do recebimento da denúncia e ouvido o Ministério Público."
  },
  Q3775152: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3775156: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3775165: {
    "trecho": "esqueceu-se de declarar na petição inicial o seu número de inscrição na OAB",
    "artigo": "art. 106, parágrafo único, do Código de Processo Civil",
    "textoArtigo": "Se o advogado descumprir o disposto no caput, o juiz ordenará que se supra a omissão no prazo de 5 (cinco) dias, sob pena de indeferimento da petição inicial ou de a contestação ser tida como não apresentada."
  },
  Q3775173: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3782851: {
    "trecho": "atuar na profissão de educador físico, mesmo sem ter ensino superior",
    "artigo": "art. 47 do Decreto-Lei nº 3.688/1941 (Lei de Contravenções Penais)",
    "textoArtigo": "Exercer profissão ou atividade econômica ou anunciar que a exerce, sem preencher as condições a que por lei está subordinado o seu exercício"
  },
  Q3252525: {
    "trecho": "dolosamente se negado a prestar contas, quando estava obrigado a fazê-lo",
    "artigo": "art. 11, VI, da Lei nº 8.429/1992",
    "textoArtigo": null
  },
  Q3174070: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3109782: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q2235424: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q503188: {
    "trecho": "em troca de dinheiro, deixa de fiscalizar a sua execução",
    "artigo": "art. 9º da Lei nº 8.429/1992",
    "textoArtigo": null
  },
  Q3457999: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q2537602: {
    "trecho": "servidor público da administração direta, autárquica e fundacional, que exerce mandato eletivo",
    "artigo": "art. 38, IV, da Constituição Federal",
    "textoArtigo": "em qualquer caso que exija o afastamento para o exercício de mandato eletivo, seu tempo de serviço será contado para todos os efeitos legais, exceto para promoção por merecimento"
  },
  Q2176742: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q766389: {
    "trecho": "o servidor público estável só perderá o cargo",
    "artigo": "art. 41, § 1º, da Constituição Federal",
    "textoArtigo": null
  },
  Q312997: {
    "trecho": "princípios constitucionais expressos voltados à administração pública direta e indireta",
    "artigo": "art. 37, caput, da Constituição Federal",
    "textoArtigo": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência"
  },
  Q85464: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3616273: {
    "trecho": "início do inquérito policial no caso de crime cuja ação penal é pública condicionada",
    "artigo": "art. 5º, § 4º, do Código de Processo Penal",
    "textoArtigo": "O inquérito, nos crimes em que a ação pública depender de representação, não poderá sem ela ser iniciado."
  },
  Q3616277: {
    "trecho": "O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial",
    "artigo": "art. 155, caput, do Código de Processo Penal",
    "textoArtigo": "O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar sua decisão exclusivamente nos elementos informativos colhidos na investigação, ressalvadas as provas cautelares, não repetíveis e antecipadas."
  },
  Q3616281: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759828: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759832: {
    "trecho": "Só é lícito o uso de algemas em casos de resistência e de fundado receio de fuga",
    "artigo": "Súmula Vinculante nº 11 do STF",
    "textoArtigo": null
  },
  Q3616292: {
    "trecho": "ingressou no feito como assistente simples da ré, temendo futura ação regressiva",
    "artigo": "art. 121, parágrafo único, e art. 123, II, do Código de Processo Civil",
    "textoArtigo": "Se o assistido for revel ou, de qualquer outro modo, omisso, o assistente será considerado seu substituto processual."
  },
  Q3616297: {
    "trecho": "ele não comparece por incapacidade de deslocamento, então o magistrado ouve-o em sua residência",
    "artigo": "art. 751, § 1º, do Código de Processo Civil",
    "textoArtigo": "Caso o interditando não possa deslocar-se, o juiz o ouvirá no local onde estiver."
  },
  Q3759796: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759801: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3776963: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3776968: {
    "trecho": "cumprimento de sentença contra a Fazenda Pública",
    "artigo": "art. 85, § 7º, do Código de Processo Civil",
    "textoArtigo": "Não serão devidos honorários no cumprimento de sentença contra a Fazenda Pública que enseje expedição de precatório, desde que não tenha sido impugnada."
  },
  Q3777383: {
    "trecho": "o juiz profere a sentença em sessão privada, na qual apenas os advogados das partes estão presentes",
    "artigo": "art. 93, IX, da Constituição Federal",
    "textoArtigo": "todos os julgamentos dos órgãos do Poder Judiciário serão públicos, e fundamentadas todas as decisões, sob pena de nulidade, podendo a lei limitar a presença, em determinados atos, às próprias partes e a seus advogados"
  },
  Q3787242: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3787247: {
    "trecho": "decisões ou opiniões técnicas prolatadas por um agente público",
    "artigo": "art. 28 da LINDB",
    "textoArtigo": "O agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de dolo ou erro grosseiro."
  },
  Q3787272: {
    "trecho": "será reintegrado ao serviço público após ser absolvido em decisão judicial transitada em julgado",
    "artigo": "art. 41, § 2º, da Constituição Federal",
    "textoArtigo": "Invalidada por sentença judicial a demissão do servidor estável, será ele reintegrado, e o eventual ocupante da vaga, se estável, reconduzido ao cargo de origem, sem direito a indenização"
  },
  Q3289424: {
    "trecho": "a violência moral é entendida como qualquer conduta que configure calúnia, difamação ou",
    "artigo": "art. 7º, V, da Lei nº 11.340/2006",
    "textoArtigo": "a violência moral, entendida como qualquer conduta que configure calúnia, difamação ou injúria."
  },
  Q3775153: {
    "trecho": "após o acórdão ter denegado a segurança, a parte impetrante interpôs recurso especial",
    "artigo": "art. 105, II, \"b\", da Constituição Federal",
    "textoArtigo": "os mandados de segurança decididos em única instância pelos Tribunais Regionais Federais ou pelos tribunais dos Estados, do Distrito Federal e Territórios, quando denegatória a decisão"
  },
  Q3775158: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3775166: {
    "trecho": "apresenta como testemunha seu primo, Roberto, de 15 anos de idade, sendo o depoimento deste necessário",
    "artigo": "art. 447, § 4º, do Código de Processo Civil",
    "textoArtigo": null
  },
  Q3775175: {
    "trecho": null,
    "artigo": "art. 256 do Código Civil",
    "textoArtigo": "Se todas as prestações se tornarem impossíveis sem culpa do devedor, extinguir-se-á a obrigação."
  },
  Q3769019: {
    "trecho": "A empresa é a principal empregadora na região e a sua falência poderá ter efeitos sociais e econômicos negativos na localidade",
    "artigo": "art. 12, § 3º, da Lei nº 8.429/92",
    "textoArtigo": null
  },
  Q3252526: {
    "trecho": "recurso cabível contra a decisão que deferir o pedido de indisponibilidade de bens do requerido",
    "artigo": "art. 16, § 9º, da Lei nº 8.429/92",
    "textoArtigo": null
  },
  Q3174071: {
    "trecho": null,
    "artigo": "art. 17 da Lei nº 8.429/92",
    "textoArtigo": "A ação para a aplicação das sanções previstas nesta Lei será proposta pelo Ministério Público"
  },
  Q2537612: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q2263868: {
    "trecho": "que, também de forma dolosa, induziu os demais concorrentes a não participarem da licitação",
    "artigo": "art. 3º da Lei nº 8.429/92",
    "textoArtigo": "As disposições desta Lei são aplicáveis, no que couber, àquele que, mesmo não sendo agente público, induza ou concorra dolosamente para a prática do ato de improbidade."
  },
  Q313000: {
    "trecho": "É ato de Improbidade Administrativa (Lei n.º 8.429/92), que causa prejuízo ao erário:",
    "artigo": "art. 10, IV, da Lei nº 8.429/92",
    "textoArtigo": "permitir ou facilitar a aquisição, permuta ou locação de bem ou serviço por preço superior ao de mercado"
  },
  Q3252517: {
    "trecho": null,
    "artigo": "art. 37, XIII, da Constituição Federal",
    "textoArtigo": "é vedada a vinculação ou equiparação de quaisquer espécies remuneratórias para o efeito de remuneração de pessoal do serviço público"
  },
  Q2537605: {
    "trecho": null,
    "artigo": "art. 40, § 1º, I, da Constituição Federal",
    "textoArtigo": "por incapacidade permanente para o trabalho, no cargo em que estiver investido, quando insuscetível de readaptação, hipótese em que será obrigatória a realização de avaliações periódicas, na forma da lei"
  },
  Q2176743: {
    "trecho": null,
    "artigo": "art. 40, § 10, da Constituição Federal",
    "textoArtigo": "A lei não poderá estabelecer qualquer forma de contagem de tempo de contribuição fictício."
  },
  Q503182: {
    "trecho": "Acerca da administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios",
    "artigo": "art. 37, caput, da Constituição Federal",
    "textoArtigo": "A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência"
  },
  Q249926: {
    "trecho": "princípios que norteiam a Administração Pública e que estão expressos na Constituição Federal",
    "artigo": "art. 37, caput, da Constituição Federal",
    "textoArtigo": "obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência"
  },
  Q85465: {
    "trecho": "O servidor público, da administração direta, autárquica e fundacional, no exercício de mandato eletivo federal, estadual ou distrital,",
    "artigo": "art. 38, I, da Constituição Federal",
    "textoArtigo": "investido no mandato eletivo federal, estadual ou distrital, ficará afastado de seu cargo, emprego ou função"
  },
  Q3616274: {
    "trecho": "caso a vítima não concorde com seu arquivamento, poderá,",
    "artigo": "art. 28, § 1º, do Código de Processo Penal",
    "textoArtigo": null
  },
  Q3616278: {
    "trecho": null,
    "artigo": "art. 319, VII e VIII, do Código de Processo Penal",
    "textoArtigo": null
  },
  Q3616282: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3759829: {
    "trecho": null,
    "artigo": "art. 200 do Código de Processo Penal",
    "textoArtigo": "A confissão será divisível e retratável, sem prejuízo do livre convencimento do juiz, fundado no exame das provas em conjunto."
  },
  Q3759833: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3616293: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3616298: {
    "trecho": null,
    "artigo": "art. 1.026 do Código de Processo Civil",
    "textoArtigo": "Os embargos de declaração não têm efeito suspensivo e interrompem o prazo para interposição de recurso."
  },
  Q3759797: {
    "trecho": null,
    "artigo": "art. 612 do Código de Processo Civil",
    "textoArtigo": "O juiz decidirá todas as questões de direito e também as de fato, quando este se achar provado por documento, só remetendo para os meios ordinários as questões que demandarem outras provas."
  },
  Q3759802: {
    "trecho": null,
    "artigo": null,
    "textoArtigo": null
  },
  Q3776964: {
    "trecho": null,
    "artigo": "art. 63, § 3º, do Código de Processo Civil",
    "textoArtigo": "Antes da citação, a cláusula de eleição de foro, se abusiva, pode ser reputada ineficaz de ofício pelo juiz, que determinará a remessa dos autos ao juízo do foro de domicílio do réu."
  },
  Q3776969: {
    "trecho": "Após o julgamento do incidente, a parte autora interpôs Recurso Especial contra o acórdão que decidiu o mérito do IRDR",
    "artigo": "art. 982, § 5º, c/c art. 987, § 1º, do Código de Processo Civil",
    "textoArtigo": null
  },
  "Q32-PENAL-2024-ACERVO": {
    "trecho": "por indulgência, deixa de responsabilizar subordinado que cometeu infração no exercício do cargo",
    "artigo": "art. 320 do Código Penal",
    "textoArtigo": "Deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente"
  }
};
