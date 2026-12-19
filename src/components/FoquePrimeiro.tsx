import { macrosDoConcurso } from "@/lib/relevancia-contada";

/**
 * "Detalhamento do edital — Foque primeiro" (19/12/2026): macros
 * contados das provas reais da banca do estudo ativo, do maior para
 * o menor, no mesmo esboço da VUNESP. Usado na tela Hoje (/trilha)
 * do estudo ativo e dentro do EstudoComoTjSp — um bloco só, sem
 * duplicar. Banca/cargo sem contagem no acervo não mostra nada:
 * nada inventado, nada de outra banca.
 */
export function FoquePrimeiro({ banca, cargoNome }: { banca: string; cargoNome: string }) {
  const macros = macrosDoConcurso(banca, cargoNome);
  if (macros.length === 0) return null;
  return (
    <section className="rounded-xl border border-border bg-card p-4 shadow-card">
      <p className="font-display text-base font-bold">Detalhamento do edital — Foque primeiro</p>
      <p className="text-xs text-muted-foreground">
        Macros contados das provas reais da {banca}, do maior para o menor: assuntos mais
        cobrados do edital em todas as matérias deste cargo.
      </p>
      <ul className="mt-2 space-y-2">
        {macros.map((macro) => (
          <li key={macro.id} className="rounded-md border border-border/70 px-2 py-1.5 text-xs">
            <span className="font-semibold">{macro.titulo}</span>
            <span className="block text-muted-foreground">{macro.descricao}</span>
            <span className="block font-semibold">{macro.pesoTexto}</span>
            <span className="block text-muted-foreground">{macro.itens.join(" · ")}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
