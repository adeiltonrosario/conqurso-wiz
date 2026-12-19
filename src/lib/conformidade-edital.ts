/**
 * Conformidade com o edital do cargo (ordem dele, 19/12/2026):
 * "filtro padrão conformidade cada edital — Top 7 só assuntos/artigos
 * edital cargo".
 *
 * O Top 7 de cada banca só mostra matéria, assunto e artigo que
 * estejam no edital DAQUELE cargo: matéria contada sem matéria
 * correspondente no edital sai; assunto sem tópico correspondente no
 * edital sai; artigo só entra se a questão que o cobrou for de
 * assunto do edital. A classificação continua sendo a contagem da
 * banca — o edital é o filtro, a banca é quem ordena.
 */

export type MateriaDoEditalCargo = { nome: string; topicos: string[] };

const PARADAS = new Set([
  "de", "da", "do", "das", "dos", "e", "em", "no", "na", "nos", "nas",
  "a", "o", "as", "os", "ao", "aos", "para", "por", "com", "sem",
  "nocoes", "noções", "gerais", "geral", "basicas", "básicas",
]);

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function tokensEdital(s: string): string[] {
  return norm(s)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 2 && !PARADAS.has(t));
}

function sobreposicao(a: string, b: string): number {
  const tb = new Set(tokensEdital(b));
  return tokensEdital(a).filter((t) => tb.has(t)).length;
}

/** Matéria do edital correspondente à matéria contada, se houver. */
export function materiaDoEditalCorrespondente(
  materiaContada: string,
  edital: MateriaDoEditalCargo[],
): MateriaDoEditalCargo | null {
  let melhor: MateriaDoEditalCargo | null = null;
  let melhorPontos = 0;
  for (const m of edital) {
    const pontos = sobreposicao(materiaContada, m.nome);
    if (pontos > melhorPontos) {
      melhorPontos = pontos;
      melhor = m;
    }
  }
  return melhorPontos > 0 ? melhor : null;
}

/**
 * Assunto conforme o edital: sem tópicos lidos, vale a matéria;
 * com tópicos, o assunto precisa casar com algum tópico do cargo
 * (palavra significativa em comum; assunto de uma palavra casa com uma).
 */
export function assuntoConformeEdital(assunto: string, topicos: string[]): boolean {
  if (topicos.length === 0) return true;
  const tokens = tokensEdital(assunto);
  if (tokens.length === 0) return false;
  const exigido = Math.min(2, tokens.length);
  return topicos.some((t) => sobreposicao(assunto, t) >= exigido);
}

export type MateriaContadaConforme = {
  materia: string;
  total: string;
  assuntos: { assunto: string; questoes: number; provas?: number }[];
  nota?: string;
};

/**
 * Filtra as matérias contadas pelo edital do cargo: fora do edital,
 * fora do Top 7. Sem edital lido (lista vazia), nada é inventado nem
 * escondido — devolve como está.
 */
export function materiasConformeEdital<T extends MateriaContadaConforme>(
  materias: T[],
  edital: MateriaDoEditalCargo[],
): T[] {
  if (edital.length === 0) return materias;
  const saida: T[] = [];
  for (const m of materias) {
    const correspondente = materiaDoEditalCorrespondente(m.materia, edital);
    if (!correspondente) continue;
    saida.push({
      ...m,
      assuntos: m.assuntos.filter((a) =>
        assuntoConformeEdital(a.assunto, correspondente.topicos),
      ),
    });
  }
  return saida;
}

/**
 * Questão conforme: matéria do edital e, quando o assunto foi
 * classificado, assunto do edital do cargo. Questão real sem assunto
 * classificado (lacuna da contagem — ex.: Técnico FCC, 528 de 530 sem
 * assunto) NÃO sai só por falta de classificação: vale a matéria do
 * edital, senão a tabela Por prova do cargo fica com 0 linhas.
 * Assunto conhecido e fora dos tópicos continua fora.
 */
export function questaoConformeEdital(
  q: { materia: string; assunto: string | null },
  edital: MateriaDoEditalCargo[],
): boolean {
  if (edital.length === 0) return true;
  const correspondente = materiaDoEditalCorrespondente(q.materia, edital);
  if (!correspondente) return false;
  if (!q.assunto) return true;
  return assuntoConformeEdital(q.assunto, correspondente.topicos);
}
