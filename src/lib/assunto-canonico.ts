/**
 * Nome canônico do assunto — unifica rótulos sinônimos do mesmo assunto.
 *
 * Problema (print do dono, 13/12/2026): no filtro "Assunto do edital em
 * Raciocínio Lógico" o mesmo assunto aparecia em três botões, um por
 * etiqueta de origem: "Sequências Lógico-Matemáticas (1)",
 * "Sequências numéricas (1)" e "Sequências (1)". As questões vieram de
 * provas/cadernos diferentes e cada fonte etiquetou de um jeito; questões
 * já importadas para a nuvem guardam a etiqueta antiga, então renomear só
 * os dados locais não basta — a unificação é feita na exibição/filtro.
 *
 * Regra: só entram sinônimos evidentes do mesmo assunto, sempre dentro da
 * mesma matéria, e o nome que fica é o do Top 7 (leis-resumidas.ts).
 * Assunto realmente diferente (subtema com nome próprio, combinação de
 * dois assuntos, rótulo genérico de lei inteira) NÃO é fundido aqui.
 * Nada muda nas questões nem nas contagens do Top 7 — só o rótulo usado
 * para agrupar e filtrar.
 */

/** Chave de casamento: sem acento, minúscula, pontuação vira espaço. */
function chave(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Sinônimos por matéria: rótulo antigo (chave normalizada) → nome do Top 7.
 * Levantado dos rótulos reais dos Cadernos Muse 1/2/3 em 13/12/2026.
 */
const SINONIMOS: Record<string, Record<string, string>> = {
  "raciocinio logico": {
    sequencias: "Sequências numéricas e figurais",
    "sequencias logico matematicas": "Sequências numéricas e figurais",
    "sequencias numericas": "Sequências numéricas e figurais",
    "associacao deducao logica": "Dedução e estruturas lógicas",
    "deducao associacao": "Dedução e estruturas lógicas",
    "diagramas de venn": "Diagramas lógicos e conjuntos",
    "diagramas de venn conjuntos": "Diagramas lógicos e conjuntos",
    "negacao de proposicao": "Negação e equivalência",
    "negacao logica": "Negação e equivalência",
  },
  "lingua portuguesa": {
    "significacao das palavras": "Significação Contextual de Palavras e Expressões",
    "significacao das palavras sinonimos": "Significação Contextual de Palavras e Expressões",
    sintaxe: "Sintaxe (concordância, regência e colocação)",
    regencia: "Regência verbal e nominal",
    morfologia: "Morfologia (classes de palavras)",
    "pontuacao emprego da virgula": "Pontuação",
  },
  matematica: {
    "sistema linear": "Sistema de equações do 1º grau",
    "aumentos percentuais consecutivos": "Porcentagem e juros simples",
    "porcentagem sucessiva": "Porcentagem e juros simples",
    "porcentagem reajustes sucessivos": "Porcentagem e juros simples",
    "media aritmetica": "Média aritmética simples e ponderada",
    "regra de tres composta": "Regra de três simples e composta",
    "grafico de setores": "Tabelas e gráficos",
    "geometria area": "Geometria (Pitágoras, área e volume)",
    "geometria espacial volume": "Geometria (Pitágoras, área e volume)",
  },
  "nocoes de informatica": {
    "correio eletronico": "Correio eletrônico (envio, anexos, Cc/Cco, spam)",
    excel: "Excel (fórmulas, funções e planilhas)",
    "ms excel 2016 formulas": "Excel (fórmulas, funções e planilhas)",
    word: "Word (edição e formatação de textos)",
    "ms word 2016 impressao": "Word (edição e formatação de textos)",
    "microsoft teams": "MS Teams (chats, reuniões e equipes)",
    onedrive: "OneDrive (armazenamento e compartilhamento)",
    "ms windows 11": "Windows e Explorador de Arquivos",
  },
  "direito constitucional": {
    "administracao publica disposicoes gerais e servidores publicos":
      "Administração Pública e servidores (arts. 37 a 41)",
    "disposicoes gerais na administracao publica":
      "Administração Pública e servidores (arts. 37 a 41)",
    "principios da administracao publica": "Administração Pública e servidores (arts. 37 a 41)",
    "servidores publicos": "Administração Pública e servidores (arts. 37 a 41)",
    "direitos sociais dos trabalhadores": "Direitos Sociais — Direitos dos trabalhadores (art. 7º)",
  },
  // Sem item próprio no Top 7: fica um dos nomes já usados, para o filtro
  // mostrar um botão só em vez de dois para o mesmo assunto.
  "direito processual civil": {
    "coisa julgada no processo civil": "Coisa Julgada",
  },
  "direito digital lgpd": {
    "sancoes administrativas lgpd": "Sanções Administrativas da LGPD",
  },
};

/**
 * Nome único do assunto dentro da matéria. Rótulo sem sinônimo conhecido
 * volta como veio (só aparado); matéria ausente/desconhecida não funde nada.
 */
export function assuntoCanonico(
  materia: string | undefined,
  assunto: string | undefined,
): string | undefined {
  const rotulo = assunto?.trim();
  if (!rotulo) return undefined;
  if (!materia) return rotulo;
  return SINONIMOS[chave(materia)]?.[chave(rotulo)] ?? rotulo;
}
