import { describe, expect, it } from "vitest";
import { apagarTopico, cartaoIdentidade, juntarTopico, lerEdital, materiasDoCargo, moverTopico } from "./leitor-edital";
import { alternarFeito, criarEstudo, montarPlano } from "./plano-edital";

const PENAL = `
EDITAL Nº 1 – SAD-SEAP/PE. Concurso público para o provimento de vagas no cargo de
Policial Penal do Estado, 700 vagas, executado pelo Cebraspe.
As provas objetivas e a prova discursiva terão a duração de 4 horas e 30 minutos e serão
aplicadas no turno da tarde. 60 questões, cinco opções (A, B, C, D e E).
Inscrições até 04/01/2027. Taxa de inscrição de R$ 250,00.
20 DOS OBJETOS DE AVALIAÇÃO
20.2.3 CONHECIMENTOS GERAIS
LÍNGUA PORTUGUESA: 1 Compreensão e interpretação de textos. 2 Reconhecimento de tipos
textuais. 3 Domínio da ortografia oficial. 4 Coesão textual. 5 Estrutura morfossintática.
6 Reescritura de frases.
ÉTICA NO SERVIÇO PÚBLICO: 1 Ética e moral. 2 Ética, princípios e valores. 3 Ética e
democracia. 4 Ética e função pública. 5 Ética no setor público. 6 Código de Ética estadual.
20.2.4 CONHECIMENTOS ESPECÍFICOS
EXECUÇÃO PENAL: 1 Lei nº 7.210/1984 (Lei de Execução Penal). 2 Lei nº 11.671/2008
(Sistema Penitenciário Federal). 3 Saúde das pessoas privadas de liberdade. 4 Educação no
sistema prisional. 5 Resoluções do Conselho Nacional de Política Criminal.
5.1 Resolução nº 1/2014. 5.2 Resolução nº 3/2009. 6 Mulheres em privação de liberdade.
ATUALIDADES (SOMENTE PARA A PROVA DISCURSIVA): 1 Tópicos relevantes e atuais de
segurança prisional nacional e direitos humanos.
A prova será aplicada em 21/03/2027, conforme cronograma.
`;

const TRT = `
TRIBUNAL REGIONAL DO TRABALHO DA 23ª REGIÃO. EDITAL Nº 01/2026 DE ABERTURA DE
INSCRIÇÕES. Concurso público, cadastro de reserva, Fundação Carlos Chagas.
01 – Analista Judiciário – Área Judiciária. 02 – Analista Judiciário – Especialidade
Oficial de Justiça Avaliador Federal. 08 – Técnico Judiciário – Área Administrativa.
09 – Técnico Judiciário – Especialidade Tecnologia da Informação.
Prova Objetiva: Conhecimentos Básicos 20, Conhecimentos Específicos 40, 60 questões,
cinco alternativas. Para o Cargo 01 – Analista Judiciário – Área Judiciária, a Prova
Discursiva – Estudo de Caso. Para os demais cargos, a Prova Discursiva – Redação.
As Provas serão realizadas na cidade de Cuiabá/MT no dia 16/05/2027, nos seguintes
períodos: a) no período da MANHÃ: para os cargos de Técnico Judiciário; b) no período
da TARDE: para os cargos de Analista Judiciário. Duração de 4h30min.
ANEXO II CONTEÚDO PROGRAMÁTICO
Conhecimentos Básicos para os Cargos:
Língua Portuguesa: Redação Oficial. Ortografia e acentuação. Emprego do sinal indicativo
de crase. Compreensão e interpretação de textos de gêneros variados.
Matemática e Raciocínio lógico: Estrutura lógica de relações. Números inteiros e
racionais. Razões e proporções. Regra de três.
Noções de Informática: Noções de sistema operacional Windows. Redes de computadores.
Segurança da informação.
`;

describe("leitor de edital", () => {
  it("rejeita boleto de 1 página: não parece edital, nada salvo", () => {
    const boleto = "Beneficiário SECRETARIA DE ADMINISTRACAO CPF/CNPJ Vencimento Valor do documento ".repeat(12);
    const r = lerEdital(boleto, 1);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.motivo).toBe("nao-parece-edital");
  });

  it("PDF escaneado sem texto avisa leitura por imagem", () => {
    const r = lerEdital("", 63);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.motivo).toBe("sem-texto");
  });

  it("lê o Policial Penal PE: banca, vagas, prova, gavetas e árvore", () => {
    const r = lerEdital(PENAL, 78);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const e = r.edital;
    expect(e.banca).toBe("Cebraspe");
    expect(e.vagas).toBe("700 vagas");
    expect(e.dataProva).toBe("21/03/2027");
    expect(e.turno).toBe("tarde");
    expect(e.duracao).toBe("4h30");
    expect(e.questoes).toBe(60);
    expect(e.alternativas).toBe(5);
    expect(e.inscricoesAte).toBe("04/01/2027");
    const execucao = e.materias.find((m) => m.nome === "Execução Penal");
    expect(execucao?.grupo).toBe("Conhecimentos Específicos");
    expect(execucao?.topicos.some((t) => t.numero === "5.1" && t.nivel === 2)).toBe(true);
    expect(e.materias.find((m) => m.nome === "Língua Portuguesa")?.topicos.length).toBeGreaterThanOrEqual(6);
    expect(cartaoIdentidade(e)[0]).toContain("Cebraspe");
    expect(cartaoIdentidade(e).join(" ")).toContain("21/03/2027");
  });

  it("lê o TRT: cargos, estudo de caso só no 01, turnos por cargo", () => {
    const r = lerEdital(TRT, 63);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const e = r.edital;
    expect(e.banca).toBe("FCC");
    expect(e.vagas).toBe("Cadastro de reserva");
    expect(e.dataProva).toBe("16/05/2027");
    const analista = e.cargos.find((c) => c.codigo === "01");
    const tecnico = e.cargos.find((c) => c.codigo === "08");
    expect(analista?.discursiva).toBe("estudo-de-caso");
    expect(tecnico?.discursiva).toBe("redacao");
    expect(tecnico?.turno).toBe("manhã");
    expect(analista?.turno).toBe("tarde");
    expect(e.materias.length).toBeGreaterThanOrEqual(3);
  });

  it("Mover, Juntar e Apagar não mutam as gavetas", () => {
    const r = lerEdital(PENAL, 78);
    if (!r.ok) throw new Error("leitura falhou");
    const materias = r.edital.materias;
    const origem = materias[0]!;
    const destino = materias[1]!;
    const topico = origem.topicos[0]!;
    const movido = moverTopico(materias, [], topico.id, destino.id);
    expect(movido.materias.find((m) => m.id === destino.id)?.topicos.at(-1)?.id).toBe(topico.id);
    expect(materias[0]!.topicos[0]!.id).toBe(topico.id);
    const segundo = origem.topicos[1]!;
    const junto = juntarTopico(materias, segundo.id);
    expect(junto[0]!.topicos.length).toBe(origem.topicos.length - 1);
    const apagado = apagarTopico(materias, [], topico.id);
    expect(apagado.materias[0]!.topicos.some((t) => t.id === topico.id)).toBe(false);
  });
});

describe("crie seu plano", () => {
  it("2h=4 blocos, 3h=6, 4h=8 com 2 matérias; domingo revisão curta", () => {
    const r = lerEdital(PENAL, 78);
    if (!r.ok) throw new Error("leitura falhou");
    const materias = r.edital.materias;
    const seg = "2026-12-21"; // segunda
    expect(montarPlano(materias, 2, "21/03/2027", seg)[0]!.blocos).toHaveLength(4);
    expect(montarPlano(materias, 3, "21/03/2027", seg)[0]!.blocos).toHaveLength(6);
    const quatro = montarPlano(materias, 4, "21/03/2027", seg)[0]!;
    expect(quatro.blocos).toHaveLength(8);
    expect(new Set(quatro.blocos.map((b) => b.materia)).size).toBe(2);
    const domingo = montarPlano(materias, 2, "21/03/2027", "2026-12-20")[0]!;
    expect(domingo.revisaoCurta).toBe(true);
    expect(domingo.blocos).toHaveLength(2);
  });

  it("progresso é de cada estudo e não mistura", () => {
    const r = lerEdital(PENAL, 78);
    if (!r.ok) throw new Error("leitura falhou");
    const cargo = r.edital.cargos[0] ?? { id: "c1", codigo: "", nome: "Policial Penal", discursiva: null, turno: null };
    const a = criarEstudo(r.edital, cargo, r.edital.materias, 2, "2026-12-21");
    const b = criarEstudo(r.edital, cargo, r.edital.materias, 2, "2026-12-21");
    const aFeito = alternarFeito(a, a.plano[0]!.data, 0);
    expect(Object.values(aFeito.feitos)).toEqual([true]);
    expect(b.feitos).toEqual({});
  });
});

describe("trechos reais do edital Policial Penal PE (cronograma Anexo I)", () => {
  // Trechos literais do PDF, na ordem em que o pdf.js do app entrega
  // (linha a linha: rótulo, depois a data). O defeito era "locais de
  // provas 5/3/2027" casar antes de "Aplicação das provas ... 21/3/2027".
  const REAL = `
EDITAL Nº 1 – SAD-SEAP/PE, DE 3 DE NOVEMBRO DE 2026. Concurso público para o
provimento de vagas no cargo de Policial Penal do Estado, 700 vagas, Cebraspe.
6.1 TAXA: R$ 250,00.
7.1 As etapas: ( P 1 ) Objetiva Conhecimentos gerais 20 ETAPA PROVA / TIPO ÁREA DE
CONHECIMENTO NÚMERO DE QUESTÕES CARÁTER Primeira etapa ( P 2 ) Objetiva
Conhecimentos específicos 40 Eliminatório e classificatório ( P 3 ) Discursiva.
7.2 As provas objetivas e a prova discursiva terão a duração de 4 horas e 30
minutos e serão aplicadas na data provável estabelecida no cronograma
constante do Anexo I deste edital, no turno da tarde.
8.2 As questões das provas objetivas serão do tipo múltipla escolha, com cinco
opções (A, B, C, D e E), sendo uma única resposta correta.
20 DOS OBJETOS DE AVALIAÇÃO
20.2.3 CONHECIMENTOS GERAIS
LÍNGUA PORTUGUESA: 1 Compreensão e interpretação de textos. 2 Reconhecimento de
tipos textuais. 3 Domínio da ortografia oficial.
20.2.4 CONHECIMENTOS ESPECÍFICOS
EXECUÇÃO PENAL: 1 Lei nº 7.210/1984. 2 Lei nº 11.671/2008. 3 Saúde das pessoas
privadas de liberdade.
ANEXO I CRONOGRAMA PREVISTO Atividade Datas previstas
Período de solicitação de inscrição com isenção de taxa de inscrição
12 a 22/11/2026 Das 10 horas do primeiro dia às 18 horas do último dia
Período de solicitação de inscrições 12/11/2026 a 4/1/2027 Das 10 horas do
primeiro dia às 18 horas do último dia (horário oficial de Brasília/DF)
Data final para o pagamento da taxa de inscrição 6/1/2027
Relação provisória dos candidatos inscritos 26/1/2027
Divulgação do edital que informará a disponibilização da consulta aos
locais de provas 5/3/2027
Aplicação das provas objetivas e discursiva 21/3/2027
Consulta individual aos gabaritos oficiais preliminares das provas
objetivas 23 a 25/3/2027
`;
  it("cartão certo: 21/03/2027, 60 questões, inscrições até 04/01/2027, taxa até 06/01/2027", () => {
    const r = lerEdital(REAL, 78);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const e = r.edital;
    expect(e.dataProva).toBe("21/03/2027");
    expect(e.questoes).toBe(60);
    expect(e.alternativas).toBe(5);
    expect(e.inscricoesAte).toBe("04/01/2027");
    expect(e.taxa).toBe("R$ 250,00");
    expect(e.taxaAte).toBe("06/01/2027");
    const cartao = cartaoIdentidade(e).join("\n");
    expect(cartao).toContain("21/03/2027");
    expect(cartao).toContain("60 questões");
    expect(cartao).toContain("Inscrições até 04/01/2027");
    expect(cartao).not.toContain("5/3/2027");
  });
});

describe("vários cargos: PC PE (Cebraspe) e TRT 23ª (FCC), trechos reais", () => {
  // Trechos literais dos PDFs na ordem do pdf.js do app. Defeito: PC PE só
  // oferecia Delegado (45 vagas); TRT não oferecia cargo nenhum, duração
  // "23h59" das inscrições e questões a confirmar.
  const PCPE = `
EDITAL Nº 1 – PCPE. Concurso público para o provimento de 45 vagas no cargo de
Delegado de Polícia, de 1.200 vagas no cargo de Agente de Polícia e de 70 vagas
no cargo de Escrivão de Polícia, executado pelo Cebraspe.
2.1 CARGO 1: AGENTE DE POLÍCIA REQUISITOS: diploma de nível superior.
2.2 CARGO 2: DELEGADO DE POLÍCIA REQUISITOS: bacharelado em Direito.
2.3 CARGO 3: ESCRIVÃO DE POLÍCIA REQUISITOS: diploma de nível superior.
6.1 TAXAS: a) Agente de Polícia: R$ 250,00; b) Delegado de Polícia: R$ 350,00;
c) Escrivão de Polícia: R$ 250,00.
7.2 As provas objetivas e a prova discursiva para o cargo de Agente de Polícia
terão a duração de 4 horas e serão aplicadas na data provável do cronograma,
no turno da tarde.
7.3 As provas objetivas para o cargo de Delegado de Polícia terão a duração de
5 horas e serão aplicadas no turno da manhã.
7.5 As provas objetivas e a prova discursiva para o cargo de Escrivão de
Polícia terão a duração de 4 horas e serão aplicadas no turno da manhã.
(P1) Objetiva Noções de Direito 20 (P2) Objetiva Conhecimentos Específicos 40
(P3) Discursiva Redação 1. Cinco opções (A, B, C, D e E).
22 DOS OBJETOS DE AVALIAÇÃO CONHECIMENTOS GERAIS
LÍNGUA PORTUGUESA: 1 Compreensão de textos. 2 Ortografia oficial. 3 Coesão.
CRONOGRAMA PREVISTO Período de solicitação de inscrição com isenção de taxa
15/10 a 12/11/2026 Período de solicitação de inscrições 15/10 a 16/12/2026
Data final para o pagamento da taxa de inscrição 18/12/2026
Aplicação das provas objetivas e discursiva (para o cargo de Agente de
Polícia) 7/3/2027 (tarde)
`;
  it("PC PE lista Agente, Delegado e Escrivão com vagas próprias; cartão do Agente", () => {
    const r = lerEdital(PCPE, 96);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const e = r.edital;
    expect(e.cargos.map((c) => c.nome)).toEqual([
      "Agente de Polícia",
      "Delegado de Polícia",
      "Escrivão de Polícia",
    ]);
    const agente = e.cargos[0]!;
    expect(agente.vagas).toBe("1.200 vagas");
    expect(e.cargos[1]!.vagas).toBe("45 vagas");
    expect(e.cargos[2]!.vagas).toBe("70 vagas");
    expect(agente.turno).toBe("tarde");
    expect(agente.duracao).toBe("4h");
    expect(agente.taxa).toBe("R$ 250,00");
    expect(e.cargos[1]!.taxa).toBe("R$ 350,00");
    const cartao = cartaoIdentidade(e, agente).join("\n");
    expect(cartao).toContain("Agente de Polícia · Cebraspe · 1.200 vagas");
    expect(cartao).toContain("Prova: 07/03/2027, à tarde, 4h de duração");
    expect(cartao).toContain("60 questões + discursiva (redação)");
    expect(cartao).toContain("Inscrições até 16/12/2026");
  });

  const TRT_REAL = `
TRIBUNAL REGIONAL DO TRABALHO DA 23ª REGIÃO. EDITAL Nº 01/2026. Concurso
público, cadastro de reserva, Fundação Carlos Chagas.
4.3 As inscrições ficarão abertas no período de 10h do dia 11/01/2027 às
23h59min do dia 12/02/2027 (horário de Brasília).
Código de Opção | Cargo/Área/Especialidade | Total de vagas
01 | Analista Judiciário – Área Judiciária | Cadastro de Reserva1 | - | -
02 | Analista Judiciário – Área Judiciária – Especialidade Oficial de Justiça Avaliador Federal | Cadastro de Reserva1 | - | -
08 | Técnico Judiciário – Área Administrativa | Cadastro de Reserva1 | - | -
09 | Técnico Judiciário – Área Apoio Especializado – Especialidade Tecnologia da Informação | Cadastro de Reserva1 | - | -
01 | Analista Judiciário – Área Judiciária | Prova Objetiva / Conhecimentos
Básicos / Conhecimentos Específicos / Prova Discursiva-Estudo de Caso |
20 / 40 / 1 | 1 / 3 | 4h30min
08 | Técnico Judiciário – Área Administrativa | Prova Objetiva / Conhecimentos
Básicos / Conhecimentos Específicos / Prova Discursiva-Redação |
20 / 40 / 1 | 1 / 3 | 4h30min
9.2 questões objetivas de múltipla escolha (com cinco alternativas cada questão).
10.1 As Provas serão realizadas na cidade de Cuiabá/MT no dia 16/05/2027, nos
seguintes períodos: a) no período da MANHÃ: para os cargos de Técnico
Judiciário; b) no período da TARDE: para os cargos de Analista Judiciário.
ANEXO II CONTEÚDO PROGRAMÁTICO Conhecimentos Básicos para os Cargos:
Língua Portuguesa: Redação Oficial. Ortografia e acentuação. Crase.
Noções de Informática: Windows. Redes de computadores. Segurança.
`;
  it("TRT lista cargos 01-09 da tabela, 60 questões, 4h30, Cuiabá; 08 manhã/redação, 01 estudo de caso", () => {
    const r = lerEdital(TRT_REAL, 51);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const e = r.edital;
    expect(e.cargos.map((c) => c.codigo)).toEqual(["01", "02", "08", "09"]);
    expect(e.questoes).toBe(60);
    expect(e.duracao).toBe("4h30");
    expect(e.cidadeProva).toBe("Cuiabá/MT");
    expect(e.dataProva).toBe("16/05/2027");
    const tecnico = e.cargos.find((c) => c.codigo === "08")!;
    expect(tecnico.nome).toBe("Técnico Judiciário – Área Administrativa");
    expect(tecnico.turno).toBe("manhã");
    expect(tecnico.discursiva).toBe("redacao");
    expect(e.cargos.find((c) => c.codigo === "01")!.discursiva).toBe("estudo-de-caso");
    const cartao = cartaoIdentidade(e, tecnico).join("\n");
    expect(cartao).toContain("16/05/2027");
    expect(cartao).toContain("Cuiabá/MT");
    expect(cartao).toContain("4h30 de duração");
    expect(cartao).not.toContain("23h59");
  });
});

describe("limpeza das gavetas por cargo (trechos reais)", () => {
  it("PC PE: Agente só com matérias do Cargo 1, sem Arquivologia/Medicina Legal", () => {
    const texto = `EDITAL concurso público Cebraspe. 45 vagas no cargo de Delegado de Polícia, de 1.200 vagas no cargo de Agente de Polícia e de 70 vagas no cargo de Escrivão de Polícia.
    22 DOS OBJETOS DE AVALIAÇÃO 22.2.3 CARGO 1: AGENTE DE POLÍCIA 22.2.3.1 NOÇÕES DE DIREITO
    LEGISLAÇÃO ESTADUAL: 1 Constituição do Estado. 2 Estatuto do Policial Civil.
    NOÇÕES DE DIREITO PENAL: 1 Princípios básicos. 2 Crime e contravenção penal.
    22.2.3.2 CONHECIMENTOS ESPECÍFICOS
    LÍNGUA PORTUGUESA: 1 Compreensão de textos. 2 Ortografia oficial.
    CONTABILIDADE GERAL: 1 Conceitos de contabilidade. 2 Patrimônio.
    ESTATÍSTICA: 1 Estatística descritiva. 2 Probabilidade.
    22.2.4 CARGO 2: DELEGADO DE POLÍCIA
    DIREITO PENAL: 1 Teoria do crime. 2 Penas. MEDICINA LEGAL: 1 Tanatologia. 2 Traumatologia.
    22.2.5 CARGO 3: ESCRIVÃO DE POLÍCIA
    ARQUIVOLOGIA: 1 Gestão de documentos. 2 Arquivos correntes.`;
    const r = lerEdital(texto, 96);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const agente = r.edital.cargos.find((c) => /Agente/.test(c.nome))!;
    const nomes = materiasDoCargo(r.edital.materias, agente).map((m) => m.nome);
    expect(nomes).toEqual([
      "Legislação Estadual",
      "Noções de Direito Penal",
      "Língua Portuguesa",
      "Contabilidade Geral",
      "Estatística",
    ]);
  });

  it("TRT: cargo 08 só com Básicos dele e Específicos do Técnico, não do Analista", () => {
    const texto = `EDITAL Nº 01/2026 concurso público cadastro de reserva Fundação Carlos Chagas.
    01 | Analista Judiciário – Área Judiciária | Cadastro de Reserva1 | - | -
    08 | Técnico Judiciário – Área Administrativa | Cadastro de Reserva1 | - | -
    ANEXO II CONTEÚDO PROGRAMÁTICO
    Conhecimentos Básicos para os Cargos: 01 – Analista Judiciário – Área Judiciária.
    Língua Portuguesa: Redação Oficial. Ortografia e acentuação. Crase.
    Conhecimentos Básicos para o Cargo: 08 – Técnico Judiciário – Área Administrativa.
    Língua Portuguesa: Redação Oficial. Ortografia e acentuação. Crase.
    Noções de Informática: Windows. Redes de computadores. Segurança.
    Conhecimentos Específicos 01 – Analista Judiciário – Área Judiciária
    Direito do Trabalho: Dos princípios e fontes. Da relação de trabalho.
    Direito Civil: Da Pessoa Natural. Dos Bens.
    Conhecimentos Específicos 08 – Técnico Judiciário – Área Administrativa
    Noções de Direito Constitucional: Da aplicabilidade das normas. Princípios fundamentais.
    Noções de Direito do Trabalho: Dos princípios e fontes. Da relação de trabalho.`;
    const r = lerEdital(texto, 51);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const tecnico = r.edital.cargos.find((c) => c.codigo === "08")!;
    const nomes = materiasDoCargo(r.edital.materias, tecnico).map((m) => `${m.grupo} :: ${m.nome}`);
    expect(nomes).toEqual([
      "Conhecimentos Básicos :: Língua Portuguesa",
      "Conhecimentos Básicos :: Noções de Informática",
      "Conhecimentos Específicos :: Noções de Direito Constitucional",
      "Conhecimentos Específicos :: Noções de Direito do Trabalho",
    ]);
  });
});

describe("TRT: travessão vira ? na extração pdf.js", () => {
  it("cargo 08 limpo com cabeçalhos ?", () => {
    const texto = `EDITAL Nº 01/2026 concurso público cadastro de reserva Fundação Carlos Chagas.
    01 | Analista Judiciário ? Área Judiciária | Cadastro de Reserva1 | - | -
    08 | Técnico Judiciário ? Área Administrativa | Cadastro de Reserva1 | - | -
    ANEXO II CONTEÚDO PROGRAMÁTICO
    Conhecimentos Básicos para os Cargos: 01 ? Analista Judiciário ? Área Judiciária.
    Língua Portuguesa: Redação Oficial. Ortografia e acentuação. Crase.
    Conhecimentos Básicos para o Cargo: 08 ? Técnico Judiciário ? Área Administrativa.
    Língua Portuguesa: Redação Oficial. Ortografia e acentuação. Crase.
    Noções de Informática: Windows. Redes de computadores. Segurança.
    Conhecimentos Específicos 01 ? Analista Judiciário ? Área Judiciária
    Direito Civil: Da Pessoa Natural. Dos Bens.
    Conhecimentos Específicos 08 ? Técnico Judiciário ? Área Administrativa
    Noções de Direito Constitucional: Da aplicabilidade das normas. Princípios fundamentais.`;
    const r = lerEdital(texto, 51);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const tecnico = r.edital.cargos.find((c) => c.codigo === "08")!;
    const nomes = materiasDoCargo(r.edital.materias, tecnico).map((m) => m.nome);
    expect(nomes).toEqual(["Língua Portuguesa", "Noções de Informática", "Noções de Direito Constitucional"]);
  });
});

describe("PGE-BA SAEB 06/2026 (FCC): códigos B02-E05 e Cargo: no anexo", () => {
  it("Assistente E05 só com as 7 matérias dele, cartão certo", () => {
    const texto = `EDITAL DE ABERTURA DE INSCRIÇÕES – SAEB Nº 06/2026. Concurso Público
    para provimento de cargos de Analista de Procuradoria e de Assistente de
    Procuradoria, execução da Fundação Carlos Chagas. 1ª Etapa: Prova Objetiva.
    2ª Etapa: Prova Discursiva - Redação.
    Analista de Procuradoria – B02 Área de Apoio Administrativo qualquer curso
    superior 06 04 - 02 completo. Analista de Procuradoria – Área de Apoio
    Calculista C03 26 17 01 08 Ciências Contábeis. Analista de Procuradoria –
    Área de Apoio Jurídico D04 33 21 02 10 bacharel em Direito.
    E05 Assistente de Procuradoria 50 33 02 15 ensino médio.
    As inscrições ficarão abertas, exclusivamente via internet, no período das
    10h do dia 11/01/2027 às 23h59min do dia 19/02/2027 (horário de Brasília).
    R$ 120,00 (cento e vinte reais) para o cargo de Ensino Médio;
    R$ 190,00 (cento e noventa reais) para o cargo de Ensino Superior.
    O candidato poderá gerar o boleto bancário até às 22h do dia 22/02/2027.
    Duração das Provas 1ª ETAPA PROVA OBJETIVA Eliminatório e 4 horas
    Conhecimentos Gerais 40 Classificatório manhã Conhecimentos Específicos 60
    2ª ETAPA PROVA DISCURSIVA 1 4 horas tarde.
    Prova Objetiva constará de questões objetivas de múltipla escolha (com cinco
    alternativas cada questão).
    As provas serão realizadas na cidade de Salvador/BA no dia 25/04/2027, nos
    seguintes períodos: a) no período da MANHÃ - 1ª Etapa: Prova Objetiva para
    todos os cargos; b) no período da TARDE - 2ª Etapa: Prova Discursiva.
    ANEXO I CONTEÚDO PROGRAMÁTICO
    CONHECIMENTOS GERAIS PARA TODOS OS CARGOS
    Língua Portuguesa: Domínio da ortografia oficial. Emprego da crase.
    Compreensão e interpretação de textos. Redação oficial: adequação da linguagem.
    Raciocínio Lógico-Matemático: Raciocínio Lógico: estrutura lógica de relações.
    Lógica proposicional: proposições e conectivos. Noções de Estatística:
    medidas de tendência central. Frações e operações com frações.
    Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero: Relações
    étnico-raciais no Brasil e na Bahia. Ações afirmativas. Lei Maria da Penha.
    CONHECIMENTOS ESPECÍFICOS
    Cargo: Analista de Procuradoria – Área de Apoio Administrativo
    Administração: Noções de Administração. Direito Constitucional: Princípios.
    Cargo: Analista de Procuradoria – Área de Apoio Calculista
    Matemática Financeira e Estatística: Juros simples. Probabilidades.
    Cargo: Analista de Procuradoria – Área de Apoio Jurídico
    Direito Constitucional: Princípios fundamentais. Direito Civil: Pessoas
    naturais. Direito Tributário: Sistema Tributário Nacional.
    Cargo: Assistente de Procuradoria
    Direito Constitucional: Constituição: conceito e conteúdo. Direitos e
    garantias fundamentais. Funções essenciais à Justiça. Administração Pública:
    estruturas básicas e servidores públicos. Constituição do Estado da Bahia.
    Direito Administrativo: Conceito e objeto. Organização da Administração
    Pública: administração direta e indireta. Atos administrativos: conceito.
    Licitação: conceito e modalidades. Improbidade administrativa.
    Noções de Administração e Gestão Documental: Funções administrativas:
    planejamento e controle. Gestão documental: classificação e arquivamento.
    Noções de Tecnologia e Inteligência Artificial: Editores de texto e
    planilhas eletrônicas. Segurança da informação e sigilo.`;
    const r = lerEdital(texto, 33);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    const e = r.edital;
    expect(e.banca).toBe("FCC");
    expect(e.dataProva).toBe("25/04/2027");
    expect(e.turno).toBe("manhã");
    expect(e.duracao).toBe("4h");
    expect(e.cidadeProva).toBe("Salvador/BA");
    expect(e.questoes).toBe(100);
    expect(e.inscricoesAte).toBe("19/02/2027");
    expect(e.taxaAte).toBe("22/02/2027");
    expect(e.cargos.map((c) => `${c.codigo} ${c.nome} ${c.vagas} ${c.taxa}`)).toEqual([
      "B02 Analista de Procuradoria – Área de Apoio Administrativo 06 vagas R$ 190,00",
      "C03 Analista de Procuradoria – Área de Apoio Calculista 26 vagas R$ 190,00",
      "D04 Analista de Procuradoria – Área de Apoio Jurídico 33 vagas R$ 190,00",
      "E05 Assistente de Procuradoria 50 vagas R$ 120,00",
    ]);
    const assistente = e.cargos.find((c) => c.codigo === "E05")!;
    const nomes = materiasDoCargo(e.materias, assistente).map((m) => `${m.grupo} :: ${m.nome}`);
    expect(nomes).toEqual([
      "Conhecimentos Gerais :: Língua Portuguesa",
      "Conhecimentos Gerais :: Raciocínio Lógico-Matemático",
      "Conhecimentos Gerais :: Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero",
      "Conhecimentos Específicos :: Direito Constitucional",
      "Conhecimentos Específicos :: Direito Administrativo",
      "Conhecimentos Específicos :: Noções de Administração e Gestão Documental",
      "Conhecimentos Específicos :: Noções de Tecnologia e Inteligência Artificial",
    ]);
  });
});
