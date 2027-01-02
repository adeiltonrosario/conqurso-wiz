/**
 * Cards pelo edital do cargo ativo (regra do dono, 02/01/2027):
 * card e lei comuns entram em qualquer banca se o assunto está no
 * edital daquele cargo; estrela/cobrado/contagem são da banca,
 * frase/imagem são do artigo. Vazamento é assunto fora do edital
 * (ex.: Legislação Interna do TJ SP em Cebraspe/FCC).
 */
import {
  chaveMateriaEdital,
  editalRestrito,
  materiaPermitida,
  materiasAtivas,
  type EditalEstado,
} from "./edital";
import type { CardArtigo } from "./flashcards-artigos";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/**
 * O card de artigo pertence ao edital ativo? Sem edital restrito,
 * tudo entra (estudo de referência). Com edital, a matéria do card
 * precisa estar nele — comum dentro fica, fora sai.
 *
 * Exceção nomeada: Legislação Interna (TJ SP) só casa com
 * Legislação Especial no TJ SP/VUNESP (Escrevente × Oficial, mesmo
 * conjunto). A "Legislação Especial" do Policial Penal PE é outra
 * matéria e não traz os cards das Normas da Corregedoria.
 */
export function cardArtigoPermitido(edital: EditalEstado, card: CardArtigo): boolean {
  const materia = card.materia ?? "Direito Penal";
  if (!editalRestrito(edital)) return true;
  if (chaveMateriaEdital(materia) === "legislacao interna") {
    const banca = norm(edital.bancaAtiva ?? "");
    const temInterna = materiasAtivas(edital).some((m) => norm(m.nome) === "legislacao interna");
    if (temInterna) return true;
    const temEspecialTjSp =
      banca.includes("vunesp") &&
      materiasAtivas(edital).some((m) => norm(m.nome) === "legislacao especial");
    return temEspecialTjSp;
  }
  return materiaPermitida(edital, materia);
}

export function cardsArtigosDoEdital(edital: EditalEstado, cards: CardArtigo[]): CardArtigo[] {
  return cards.filter((c) => cardArtigoPermitido(edital, c));
}

/**
 * Matérias do banco de cards sem duplicar por caixa/sinônimo
 * ("DIREITO PENAL" e "Direito Penal" são uma só): agrupa pela chave
 * canônica e mostra o nome do edital quando ele casa, senão a
 * grafia legível mais comum do grupo.
 */
export function materiasDoBanco(
  edital: EditalEstado,
  materias: string[],
): { nome: string; total: number; chave: string }[] {
  const doEdital = new Map<string, string>();
  for (const m of materiasAtivas(edital)) {
    const chave = chaveMateriaEdital(m.nome);
    if (!doEdital.has(chave)) doEdital.set(chave, m.nome.trim());
  }
  const grupos = new Map<string, { total: number; grafias: Map<string, number> }>();
  for (const materia of materias) {
    const nome = (materia ?? "").trim();
    if (!nome) continue;
    const chave = chaveMateriaEdital(nome);
    const grupo = grupos.get(chave) ?? { total: 0, grafias: new Map() };
    grupo.total += 1;
    grupo.grafias.set(nome, (grupo.grafias.get(nome) ?? 0) + 1);
    grupos.set(chave, grupo);
  }
  return [...grupos.entries()]
    .map(([chave, grupo]) => {
      const legivel = [...grupo.grafias.entries()].sort((a, b) => {
        const caixaA = a[0] === a[0].toUpperCase() ? 1 : 0;
        const caixaB = b[0] === b[0].toUpperCase() ? 1 : 0;
        return caixaA - caixaB || b[1] - a[1];
      })[0]?.[0];
      return { nome: doEdital.get(chave) ?? legivel ?? chave, total: grupo.total, chave };
    })
    .sort((a, b) => b.total - a.total);
}
