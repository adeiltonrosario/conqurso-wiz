import { cartaoTeseDaBanca } from "@/lib/formas-tese-banca";

/** Grifo verde na palavra que pede a tese (letra escura sobre fundo claro). */
function Grifo({ children }: { children: React.ReactNode }) {
  return (
    <strong className="rounded px-1" style={{ backgroundColor: "#dcfce7", color: "#14532d" }}>
      {children}
    </strong>
  );
}

function ComandoGrifado({ comando, grifo }: { comando: string; grifo: string }) {
  const i = comando.toLowerCase().indexOf(grifo.toLowerCase());
  if (i < 0) return <>“{comando}”</>;
  return (
    <>
      “{comando.slice(0, i)}
      <Grifo>{comando.slice(i, i + grifo.length)}</Grifo>
      {comando.slice(i + grifo.length)}”
    </>
  );
}

/**
 * Mesmo esboço do cartão "Formas de pedir a tese" da VUNESP, com o
 * conteúdo contado das questões reais da banca do estudo ativo
 * (Cebraspe/FCC). Fora dessas bancas, não aparece.
 */
export function CartaoFormasTeseBanca({ banca }: { banca: string }) {
  const cartao = cartaoTeseDaBanca(banca);
  if (!cartao) return null;
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="font-display text-base font-bold">
        Formas de pedir a tese — Interpretação ({cartao.banca})
      </h2>
      <p className="text-sm">
        São <strong>{cartao.formas.length} formas de pedir a mesma coisa: a tese</strong> do
        autor. <span className="text-muted-foreground">{cartao.baseContagem}</span>
      </p>
      <ol className="list-decimal space-y-2 pl-5 text-sm">
        {cartao.formas.map((f) => (
          <li key={f.comando}>
            <ComandoGrifado comando={f.comando} grifo={f.grifo} /> — {f.pede}{" "}
            <span className="text-muted-foreground">
              ({f.exemplo} Apareceu {f.vezes}× nos comandos contados.)
            </span>
          </li>
        ))}
      </ol>
      <p className="text-sm">
        <strong>Onde a tese mora:</strong> {cartao.ondeMora}
      </p>
      <p className="text-sm">{cartao.armadilha}</p>
      <p
        className="rounded-lg p-3 text-sm font-bold"
        style={{ backgroundColor: "#dcfce7", color: "#14532d" }}
      >
        {cartao.frase}
      </p>
    </section>
  );
}
