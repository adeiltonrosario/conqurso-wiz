/**
 * Questões FCC para o Assistente de Procuradoria PGE-BA (E05),
 * incluídas 23/12/2026 a pedido dele: "procure as questões nas
 * provas da FCC que tem esses tipos de assunto e inclua no
 * aplicativo para estudar".
 *
 * Fonte: banco FCC real já no acervo (questoes-trt.json, 1.792
 * questões com gabarito). Só entra questão de matéria do edital
 * do Assistente, renomeada para o nome da matéria no edital dele;
 * assunto conhecido fora do edital (nacionalidade, direitos
 * políticos, Justiça do Trabalho...) fica fora — nada de assunto
 * de Analista/Trabalho misturado neste estudo. Questão sem assunto
 * classificado vale pela matéria do edital, como na conformidade.
 */

export type QuestaoFccAcervo = {
  id: string;
  prova: string;
  ano: number;
  cargo: string;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
  trocaBanca?: string | null;
};

/** Matéria do acervo FCC -> matéria do edital do Assistente. */
export const MATERIA_ACERVO_PARA_PGE_BA: Record<string, string> = {
  "Língua Portuguesa": "Língua Portuguesa",
  "Matemática e Raciocínio Lógico": "Raciocínio Lógico-Matemático",
  "Matemática e Raciocínio-Lógico": "Raciocínio Lógico-Matemático",
  "Raciocínio Lógico-Matemático": "Raciocínio Lógico-Matemático",
  "Direitos Humanos": "Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero",
  "Noções de Direitos Humanos":
    "Noções de Relações Étnico-Raciais, Igualdade Racial e de Gênero",
  "Direito Constitucional": "Direito Constitucional",
  "Noções de Direito Constitucional": "Direito Constitucional",
  "Direito Administrativo": "Direito Administrativo",
  "Noções de Direito Administrativo": "Direito Administrativo",
  "Noções de Administração Pública": "Noções de Administração e Gestão Documental",
  "Noções de Administração Geral e Pública": "Noções de Administração e Gestão Documental",
  "Noções de Administração Pública e Legislação":
    "Noções de Administração e Gestão Documental",
  "Noções de Gestão de Pessoas": "Noções de Administração e Gestão Documental",
  "Noções de Administração e Gestão": "Noções de Administração e Gestão Documental",
  "Gestão / Administração Pública": "Noções de Administração e Gestão Documental",
  Informática: "Noções de Tecnologia e Inteligência Artificial",
  "Noções de Informática": "Noções de Tecnologia e Inteligência Artificial",
  "Noções de Google Workspace": "Noções de Tecnologia e Inteligência Artificial",
};

/** Assunto classificado fora do edital do Assistente: não entra. */
const ASSUNTO_FORA_DO_EDITAL = [
  "nacionalidade",
  "direitos políticos",
  "processo legislativo",
  "justiça do trabalho",
  "competência legislativa",
  "trabalhador",
  "previdenci",
  "tributár",
  "civil",
  "regimento interno",
  "estatuto de roma",
  "tribunal penal internacional",
];

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function questoesPgeBaAssistente<T extends QuestaoFccAcervo>(todas: T[]): T[] {
  const vistas = new Set<string>();
  const saida: T[] = [];
  for (const q of todas) {
    const materia = MATERIA_ACERVO_PARA_PGE_BA[q.materia];
    if (!materia) continue;
    if (q.assunto && ASSUNTO_FORA_DO_EDITAL.some((f) => norm(q.assunto!).includes(norm(f))))
      continue;
    if (vistas.has(q.id)) continue;
    vistas.add(q.id);
    saida.push({ ...q, materia });
  }
  return saida;
}
