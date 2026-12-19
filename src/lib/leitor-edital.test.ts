import { describe, expect, it } from "vitest";
import { apagarTopico, cartaoIdentidade, juntarTopico, lerEdital, moverTopico } from "./leitor-edital";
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
