/**
 * "Tempo por lei hoje" só das leis do estudo ativo (ordem do dono,
 * 02/01/2027): a lista mostrava as mesmas leis em todas as bancas,
 * inclusive lei fora daquele estudo. Lei comum dentro do edital fica;
 * fora do edital sai; mesma lei com nome/caixa diferente soma numa
 * linha só, com o nome do catálogo do edital.
 */
import { editalEfetivoCards } from "./cards-edital";
import { leisDaMateria, materiasAtivas, type EditalEstado } from "./edital";
import { leisDaMateriaEstudo, mesmaLeiSalva } from "./leis-estudo";
import type { EstudoEdital } from "./plano-edital";
import { LEITURA_GERAL, type DiaTempo } from "./tempo-estudo";

/** Títulos das leis do edital/cargo/banca ativo, sem duplicar. */
export function leisDoEstudoAtivo(edital: EditalEstado, estudos: EstudoEdital[]): string[] {
  const efetivo = editalEfetivoCards(edital, estudos);
  const banca = efetivo.bancaAtiva ?? "";
  const titulos: string[] = [];
  for (const materia of materiasAtivas(efetivo)) {
    for (const lei of leisDaMateriaEstudo(materia.nome, banca)) titulos.push(lei.titulo);
    for (const link of leisDaMateria(materia))
      titulos.push(link.titulo, ...(link.anexo ? [link.anexo] : []));
  }
  const unicos: string[] = [];
  for (const titulo of titulos) {
    if (!unicos.some((u) => mesmaLeiSalva(u, titulo))) unicos.push(titulo);
  }
  return unicos;
}

/**
 * Tempo por lei do dia filtrado pelo estudo ativo. "Leitura geral"
 * (leitura sem lei aberta) fica, nomeada. Sem lei do edital
 * identificada, nenhuma lei herdada aparece.
 */
export function leisDoDiaDoEstudo(
  dia: DiaTempo,
  edital: EditalEstado,
  estudos: EstudoEdital[],
): { lei: string; segundos: number }[] {
  const permitidas = leisDoEstudoAtivo(edital, estudos);
  const somas = new Map<string, number>();
  for (const [nome, segundos] of Object.entries(dia.porLei)) {
    if (segundos <= 0) continue;
    if (nome === LEITURA_GERAL) {
      somas.set(LEITURA_GERAL, (somas.get(LEITURA_GERAL) ?? 0) + segundos);
      continue;
    }
    const doEdital = permitidas.find((titulo) => mesmaLeiSalva(titulo, nome));
    if (!doEdital) continue;
    somas.set(doEdital, (somas.get(doEdital) ?? 0) + segundos);
  }
  return [...somas.entries()]
    .map(([lei, segundos]) => ({ lei, segundos }))
    .sort((a, b) => b.segundos - a.segundos);
}
