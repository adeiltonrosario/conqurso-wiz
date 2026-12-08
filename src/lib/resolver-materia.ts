import { materiaEquivalente, todasAsMaterias, type EditalEstado } from "./edital";

/**
 * Resolve o nome de uma matéria vindo do endereço (?materia=...) para o nome
 * real da matéria no edital do candidato.
 *
 * O link "Ir para questões" dos macros passa o nome canônico da matéria
 * ("Noções de Informática"), mas o edital importado pode ter outro nome
 * ("Informática"). Sem esta resolução, a tela caía na primeira matéria do
 * grupo sem avisar — bug verificado no app publicado em 30/11/2026
 * (Bloco servidor → Direito Penal; Informática → Língua Portuguesa).
 *
 * Ordem: 1. igual exato; 2. igual ignorando maiúsculas/minúsculas e espaços;
 * 3. matéria equivalente (Legislação Interna ≡ Legislação Especial, decisão
 * do dono, 07/12/2026); 4. um nome contido no outro. Não achou → undefined
 * (quem chama decide o que mostrar — nunca cair na matéria errada em silêncio).
 */
const normaliza = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");

export function resolverMateria(
  edital: EditalEstado,
  nome: string | undefined | null,
): string | undefined {
  if (!nome?.trim()) return undefined;
  const lista = todasAsMaterias(edital);
  const alvo = nome.trim();
  const exata = lista.find((m) => m === alvo);
  if (exata) return exata;
  const alvoN = normaliza(alvo);
  const norm = lista.find((m) => normaliza(m) === alvoN);
  if (norm) return norm;
  const equivalente = lista.find((m) => materiaEquivalente(m, alvo));
  if (equivalente) return equivalente;
  return lista.find((m) => {
    const mN = normaliza(m);
    return mN.includes(alvoN) || alvoN.includes(mN);
  });
}
