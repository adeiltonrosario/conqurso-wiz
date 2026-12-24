/**
 * Análise PGE-BA Assistente de Procuradoria (E05) / FCC — incluída no aplicativo
 * 23/12/2026 a pedido dele, com as questões FCC filtradas pelo edital.
 * Contagem só de provas oficiais reais FCC já contadas no acervo
 * (análise TRT/FCC 19/12/2026): matéria comum junta sem duplicar,
 * específica por cargo, edital filtra. Sem contagem = sem estrela,
 * nada inventado. Mesmo padrão de analise-trt.ts.
 */
import type { MateriaAnaliseTrt } from "./analise-trt";

export const ANALISE_PGE_BA_ASSISTENTE: MateriaAnaliseTrt[] = [
  {
    materia: "Língua Portuguesa",
    total: "247 questões · 21 cadernos",
    nota: "Crase, ortografia/acentuação e redação oficial estão no edital sem contagem separada.",
    assuntos: [
      { assunto: "Interpretação/compreensão de texto", questoes: 75, provas: 20 },
      { assunto: "Reescrita, coesão e conectivos", questoes: 44 },
      { assunto: "Significação/semântica e paráfrase", questoes: 28, provas: 18 },
      { assunto: "Concordância, pronomes e regência", questoes: 26 },
      { assunto: "Discurso direto/indireto e voz verbal", questoes: 20, provas: 16 },
      { assunto: "Pontuação", questoes: 14 },
      { assunto: "Tempos/modos verbais e verbo", questoes: 11 },
    ],
  },
  {
    materia: "Raciocínio Lógico-Matemático",
    total: "90 questões · 17 cadernos",
    assuntos: [
      { assunto: "Frações, razão, proporção e porcentagem", questoes: 30 },
      { assunto: "Lógica: associação, ordenação, dedução, conjuntos", questoes: 17 },
      { assunto: "Equações e sistemas de 1º grau", questoes: 12, provas: 9 },
      { assunto: "Média, estatística e gráficos", questoes: 10, provas: 9 },
      { assunto: "Problemas aritméticos", questoes: 5, provas: 3 },
      { assunto: "Números, múltiplos e divisibilidade", questoes: 5 },
      { assunto: "Expressões e potências", questoes: 4, provas: 4 },
    ],
  },
  {
    materia: "Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero",
    total: "sem contagem FCC no acervo",
    nota: "Top 7 ainda não contado — núcleos do edital sem estrela, nada inventado.",
    assuntos: [],
  },
  {
    materia: "Direito Constitucional",
    total: "65 questões · 9 provas (filtrado pelo edital)",
    nota: "Direitos políticos, nacionalidade e processo legislativo são contados na FCC mas não estão no edital do Assistente: fora. Constituição da Bahia sem contagem.",
    assuntos: [
      { assunto: "Poder Judiciário: organização, órgãos e competência", questoes: 12, provas: 9 },
      { assunto: "Direitos e garantias fundamentais", questoes: 10, provas: 8 },
      { assunto: "Direitos sociais", questoes: 6, provas: 6 },
      { assunto: "Poder Executivo e Presidente da República", questoes: 5, provas: 5 },
    ],
  },
  {
    materia: "Direito Administrativo",
    total: "67 questões · 9 provas",
    nota: "Servidores/processo contados na lei federal; aqui valem Lei estadual 6.677/1994 e 12.209/2011. PGE-BA LC 59/2025, acesso à informação e LGPD sem contagem.",
    assuntos: [
      { assunto: "Licitações e contratos administrativos", questoes: 13, provas: 9 },
      { assunto: "Organização administrativa", questoes: 13, provas: 8 },
      { assunto: "Servidores públicos", questoes: 8, provas: 8 },
      { assunto: "Princípios e outras leis", questoes: 7, provas: 5 },
      { assunto: "Atos administrativos", questoes: 6, provas: 6 },
      { assunto: "Processo administrativo", questoes: 6, provas: 6 },
      { assunto: "Improbidade administrativa", questoes: 5, provas: 5 },
    ],
  },
  {
    materia: "Noções de Administração e Gestão Documental",
    total: "56 questões · 8 provas (Administração Pública)",
    nota: "Gestão documental, protocolo, rotinas e atendimento: coração do cargo, sem contagem no acervo.",
    assuntos: [
      { assunto: "Estrutura organizacional e coordenação", questoes: 8, provas: 5 },
      { assunto: "Avaliação de desempenho", questoes: 7, provas: 5 },
      { assunto: "Gestão de projetos", questoes: 6, provas: 6 },
      { assunto: "Planejamento estratégico", questoes: 5, provas: 5 },
      { assunto: "Liderança", questoes: 5, provas: 5 },
      { assunto: "Motivação", questoes: 5, provas: 5 },
      { assunto: "Processo decisório", questoes: 4, provas: 4 },
    ],
  },
  {
    materia: "Noções de Tecnologia e Inteligência Artificial",
    total: "26 questões · 7 cadernos (Informática)",
    nota: "IA generativa e validação de resultados: matéria nova no edital, sem contagem.",
    assuntos: [
      { assunto: "Google Workspace", questoes: 11, provas: 6 },
      { assunto: "Windows", questoes: 7, provas: 5 },
      { assunto: "Segurança digital e navegadores", questoes: 4 },
      { assunto: "Redes/internet", questoes: 2, provas: 2 },
      { assunto: "Microsoft 365/Word", questoes: 2, provas: 2 },
    ],
  },
];

/** Análise PGE-BA só aparece no estudo E05 Assistente de Procuradoria FCC. */
export function ehEstudoPgeBaAssistente(estudo: {
  banca: string | null;
  cargo: { codigo?: string | null; nome: string };
}): boolean {
  const nome = estudo.cargo.nome.toLowerCase();
  return (
    (estudo.banca ?? "").toUpperCase().includes("FCC") &&
    nome.includes("assistente de procuradoria")
  );
}

export const COMO_BANCA_COBRA_PGE_BA = {
  titulo: "Como a banca cobra — FCC nos assuntos do edital do Assistente",
  regra:
    "Questões FCC reais de provas anteriores, só das matérias e assuntos do edital do Assistente de Procuradoria: matéria comum conta junta sem duplicar; assunto de Analista ou de Trabalho não entra neste estudo.",
  exemplo: {
    assunto: "Interpretação de texto — Língua Portuguesa (75 questões contadas)",
    linhas: [
      "A FCC pede a tese do texto e troca um elemento nas erradas: agente, número ou a ideia que o autor derruba.",
      "Olhe primeiro o comando da questão; depois procure a conclusão do texto, não o detalhe.",
    ],
    frase: "PGE em casa, FCC no domingo: 100 de manhã, redação à tarde, 70 para passar.",
  },
  lacuna:
    "Relações Étnico-Raciais, IA generativa, gestão documental e leis baianas ainda sem contagem FCC no acervo — estudar do edital, sem estrela inventada.",
};
