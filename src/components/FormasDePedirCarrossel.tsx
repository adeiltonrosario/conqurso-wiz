import { useMemo, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  cartoesFormasDePedir,
  formasContadas,
  type QuestaoFormaPedir,
} from "@/lib/formas-de-pedir";

/**
 * Formas de pedir em todo o aplicativo, independente da banca
 * (23/12/2026): o primeiro cartão é o da tese — VUNESP com as 6
 * formas, Cebraspe/FCC com as contadas da banca — e a seta passa
 * para as outras matérias e assuntos do estudo ativo, cada cartão
 * com até 6 formas contadas dos comandos reais daquela banca.
 * Mesmo esboço em todas as bancas; só o conteúdo muda.
 */
export function FormasDePedirCarrossel({
  banca,
  questoes,
  materias,
  cartaoTese,
}: {
  banca: string;
  questoes: QuestaoFormaPedir[];
  materias: string[];
  /** Cartão das formas de pedir a tese desta banca (primeiro cartão). */
  cartaoTese: ReactNode;
}) {
  const cartoes = useMemo(
    () => cartoesFormasDePedir(questoes, materias),
    [questoes, materias],
  );
  const total = 1 + cartoes.length;
  const [indice, setIndice] = useState(0);
  const [assunto, setAssunto] = useState<string | null>(null);
  const atual = Math.min(indice, total - 1);
  const cartao = atual === 0 ? null : cartoes[atual - 1];

  function passar(delta: number) {
    setIndice((i) => (Math.min(i, total - 1) + delta + total) % total);
    setAssunto(null);
  }

  const formasDoCartao = useMemo(() => {
    if (!cartao) return [];
    if (!assunto) return cartao.formas;
    return formasContadas(cartao.questoes.filter((q) => q.assunto?.trim() === assunto));
  }, [cartao, assunto]);

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-label="Formas de pedir anteriores"
          onClick={() => passar(-1)}
        >
          <ArrowLeft className="size-4" />
        </Button>
        <p className="flex-1 text-center text-sm font-bold">
          Formas de pedir — {atual + 1} de {total}
          <span className="block text-xs font-semibold text-muted-foreground">
            {atual === 0
              ? `Interpretação · tese (${banca})`
              : `${cartao?.materia} (${banca})`}
          </span>
        </p>
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-label="Próximas formas de pedir"
          onClick={() => passar(1)}
        >
          <ArrowRight className="size-4" />
        </Button>
      </div>

      {atual === 0 ? (
        cartaoTese
      ) : cartao ? (
        <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
          <h2 className="font-display text-base font-bold">
            Formas de pedir — {cartao.materia} ({banca})
          </h2>
          {cartao.total === 0 ? (
            <p className="text-sm text-muted-foreground">
              Sem questões contadas desta matéria neste acervo ainda — nada inventado. Quando as
              questões reais entrarem, as formas de pedir aparecem aqui contadas.
            </p>
          ) : (
            <>
              <p className="text-sm">
                São as <strong>{formasDoCartao.length} formas mais pedidas</strong>
                {assunto ? (
                  <>
                    {" "}
                    em <strong>{assunto}</strong>
                  </>
                ) : (
                  ""
                )}
                , contadas dos comandos das {cartao.total} questões reais desta matéria no
                acervo ({banca}).
              </p>
              {cartao.assuntos.length > 0 && (
                <div className="flex flex-wrap gap-1.5" aria-label="Assuntos desta matéria">
                  <button
                    type="button"
                    aria-pressed={assunto === null}
                    onClick={() => setAssunto(null)}
                    className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                      assunto === null
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-secondary/60"
                    }`}
                  >
                    Todos os assuntos
                  </button>
                  {cartao.assuntos.map((a) => (
                    <button
                      key={a.assunto}
                      type="button"
                      aria-pressed={assunto === a.assunto}
                      onClick={() => setAssunto(a.assunto)}
                      className={`rounded-full border px-2.5 py-1 text-xs font-bold ${
                        assunto === a.assunto
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-secondary/60"
                      }`}
                    >
                      {a.assunto} · {a.questoes}
                    </button>
                  ))}
                </div>
              )}
              <ol className="list-decimal space-y-2 pl-5 text-sm">
                {formasDoCartao.map((f) => (
                  <li key={f.rotulo}>
                    <strong
                      className="rounded px-1"
                      style={{ backgroundColor: "#dcfce7", color: "#14532d" }}
                    >
                      {f.rotulo}
                    </strong>{" "}
                    — apareceu {f.vezes}× nos comandos contados.
                    <span className="block text-muted-foreground">
                      Exemplo real: “{f.exemploComando}”
                      {f.exemploOrigem ? ` (${f.exemploOrigem})` : ""}
                    </span>
                  </li>
                ))}
              </ol>
              <p
                className="rounded-lg p-3 text-sm font-bold"
                style={{ backgroundColor: "#dcfce7", color: "#14532d" }}
              >
                Falou isso no comando, lembre disso, procure isso na alternativa — em{" "}
                {cartao.materia}, a {banca} pede assim.
              </p>
            </>
          )}
        </section>
      ) : null}
    </div>
  );
}
