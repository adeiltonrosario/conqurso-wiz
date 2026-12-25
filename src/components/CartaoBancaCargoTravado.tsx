import { textoEstudoAtivoTravado } from "@/lib/estudo-ativo";

/**
 * Cartão travado de banca e cargo em Leis (item 3 da correção de
 * 25/12/2026): em Leis não há seletor trocável — a banca e o cargo
 * são os do estudo ativo, e a troca é só em Hoje > Meu objetivo.
 * Mesmo cartão e mesmo texto nas 3 bancas e nas outras telas
 * (FiltroConcurso travado usa o mesmo textoEstudoAtivoTravado).
 */
export function CartaoBancaCargoTravado({
  banca,
  cargo,
}: {
  banca: string;
  cargo?: string | undefined;
}) {
  return (
    <p className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm">
      {textoEstudoAtivoTravado(banca, cargo)}
    </p>
  );
}
