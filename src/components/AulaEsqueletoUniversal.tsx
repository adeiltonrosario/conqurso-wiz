import { ESQUELETO_UNIVERSAL } from "@/lib/guias-redacao";

/**
 * Aula do esqueleto universal: bem devagar, um comando por vez,
 * com o exemplo pronto logo abaixo de cada comando.
 * Fica no início da parte Redação e antes do treino.
 */
export function AulaEsqueletoUniversal() {
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <div>
        <h2 className="text-sm font-bold">Aula — como fazer a redação, bem devagar</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Este é o esqueleto para qualquer tema de dissertação argumentativa. Siga um comando por
          vez, na ordem. Embaixo de cada comando tem o exemplo pronto: troque só o tema e as
          causas, o resto fica igual.
        </p>
        <p className="mt-2 rounded-md bg-secondary px-3 py-2 text-sm font-semibold">
          Frase para gravar: {ESQUELETO_UNIVERSAL.frase}
        </p>
      </div>
      <ol className="space-y-3">
        {ESQUELETO_UNIVERSAL.passos.map((p, i) => (
          <li key={p.passo} className="rounded-lg border border-border px-3 py-3">
            <p className="text-sm font-bold">
              {i + 1}º — {p.passo}
            </p>
            <p className="mt-1 text-sm">
              <span className="font-semibold">Faça assim: </span>
              {p.texto}
            </p>
            {p.exemplo && (
              <p className="mt-2 rounded-md bg-secondary px-3 py-2 text-sm text-muted-foreground">
                {p.exemplo}
              </p>
            )}
          </li>
        ))}
      </ol>
      <p className="text-sm text-muted-foreground">
        Terminou os 7 comandos, a redação está montada: introdução com 4 partes, um parágrafo para
        cada “seja” e a conclusão propondo. Agora é só treinar no modelo “Esqueleto universal”.
      </p>
    </section>
  );
}
