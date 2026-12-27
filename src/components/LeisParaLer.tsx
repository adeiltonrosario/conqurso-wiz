import { useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, ChevronDown, ChevronRight, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { leisDaMateriaEstudo, type LeiParaLer } from "@/lib/leis-estudo";
import { buscarLeiPorUrl } from "@/lib/leis-url.functions";
import { lerVadeMecum } from "@/lib/vademecum";
import type { ArtigoIntegral } from "@/lib/ai.functions";

/**
 * Menu Leis das outras bancas no mesmo esboço do TJ SP (19/12/2026):
 * "Matérias com leis no edital" → tocar a matéria abre as leis dela →
 * tocar a lei abre os artigos para ler dentro do aplicativo, pelo
 * texto oficial. Sem lei catalogada, aviso honesto — nada inventado.
 */
export function LeisParaLer({ materias }: { materias: string[] }) {
  const buscar = useServerFn(buscarLeiPorUrl);
  const [materiaAberta, setMateriaAberta] = useState<string | null>(null);
  const [leiAberta, setLeiAberta] = useState<string | null>(null);
  const [artigos, setArtigos] = useState<ArtigoIntegral[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
  const [mostrar, setMostrar] = useState(50);

  const comLeis = useMemo(
    () =>
      materias
        .map((nome) => ({ nome, leis: leisDaMateriaEstudo(nome) }))
        .filter((m) => m.leis.length > 0),
    [materias],
  );

  async function abrirLei(lei: LeiParaLer) {
    if (leiAberta === lei.titulo) {
      setLeiAberta(null);
      return;
    }
    setLeiAberta(lei.titulo);
    setArtigos([]);
    setErro(null);
    setBusca("");
    setMostrar(50);
    if (!lei.url && !lei.texto) return;
    setCarregando(true);
    try {
      const r = lei.texto
        ? { ok: true as const, texto: lei.texto }
        : await buscar({ data: { url: lei.url ?? "" } });
      if (!r.ok) {
        setErro(r.erro);
        return;
      }
      const lidas = lerVadeMecum(r.texto);
      const todos = lidas.flatMap((l) => l.artigos);
      if (!todos.length) {
        setErro("Não consegui separar os artigos desta lei. Abra pelo link oficial ao lado.");
        return;
      }
      setArtigos(todos);
    } catch {
      setErro("Não foi possível abrir esta lei agora. Abra pelo link oficial ao lado.");
    } finally {
      setCarregando(false);
    }
  }

  const visiveis = artigos.filter(
    (a) =>
      !busca.trim() ||
      `${a.referencia} ${a.texto}`.toLowerCase().includes(busca.trim().toLowerCase()),
  );

  return (
    <details className="rounded-xl border border-border bg-card shadow-card">
      <summary className="cursor-pointer p-4 text-sm font-semibold">
        Bastidores — matérias com leis no edital (links das leis)
      </summary>
      <section className="grid gap-2 px-4 pb-4">
      <p className="font-display text-sm font-bold">
        <BookOpen className="mr-1 inline size-4" /> Matérias com leis no edital — leis para ler
      </p>
      <p className="text-xs text-muted-foreground">
        Toque a matéria, depois a lei: os artigos abrem aqui dentro, pelo texto oficial, igual ao
        TJ SP. Leia só o artigo cobrado.
      </p>
      {comLeis.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground">
          Nenhuma matéria deste estudo tem lei catalogada ainda.
        </p>
      ) : (
        <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
          {comLeis.map((m) => {
            const aberta = materiaAberta === m.nome;
            return (
              <li key={m.nome} className="border-l-4 border-accent/70">
                <button
                  type="button"
                  aria-expanded={aberta}
                  onClick={() => setMateriaAberta(aberta ? null : m.nome)}
                  className="flex w-full items-center gap-x-3 bg-secondary/40 px-3 py-2.5 text-left"
                >
                  {aberta ? (
                    <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                  )}
                  <span className="flex-1 font-display text-sm font-bold">{m.nome}</span>
                  <span className="text-xs text-muted-foreground">{m.leis.length} lei(s)</span>
                </button>
                {aberta && (
                  <ul className="grid gap-2 px-3 py-2">
                    {m.leis.map((lei) => {
                      const abertaLei = leiAberta === lei.titulo;
                      return (
                        <li
                          key={lei.titulo}
                          className={`rounded-md border p-2 text-xs ${
                            abertaLei ? "border-primary bg-primary/5" : "border-border/70"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-pressed={abertaLei}
                              onClick={() => void abrirLei(lei)}
                              className="flex-1 text-left [overflow-wrap:anywhere]"
                            >
                              {lei.titulo}
                            </button>
                            <span className="text-muted-foreground">
                              {lei.texto ? "texto oficial no aplicativo" : lei.url ? "lê do link oficial" : "sem link conferido"}
                            </span>
                            {lei.url && (
                              <a
                                href={lei.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Abrir ${lei.titulo} em outra aba`}
                                className="text-primary"
                              >
                                <ExternalLink className="size-4" />
                              </a>
                            )}
                          </div>
                          {abertaLei && (
                            <div className="mt-2 grid gap-2">
                              {lei.nota && <p className="text-muted-foreground">{lei.nota}</p>}
                              {carregando && (
                                <p className="flex items-center gap-2 text-muted-foreground">
                                  <Loader2 className="size-4 animate-spin" /> Abrindo os artigos…
                                </p>
                              )}
                              {erro && (
                                <p role="alert" className="text-destructive">
                                  {erro}
                                </p>
                              )}
                              {artigos.length > 0 && (
                                <>
                                  <Input
                                    value={busca}
                                    onChange={(e) => setBusca(e.target.value.slice(0, 80))}
                                    placeholder="Buscar artigo ou palavra — ex.: art. 5, prisão"
                                    aria-label="Buscar nos artigos desta lei"
                                  />
                                  <p className="text-muted-foreground">
                                    {visiveis.length} artigo(s)
                                    {busca ? " na busca" : ""} — mostrando{" "}
                                    {Math.min(mostrar, visiveis.length)}.
                                  </p>
                                  <ol className="grid gap-1.5">
                                    {visiveis.slice(0, mostrar).map((a, i) => (
                                      <li
                                        key={`${a.referencia}-${i}`}
                                        className="rounded-lg border border-border bg-card px-3 py-2 text-sm"
                                      >
                                        {a.rubrica && (
                                          <span className="block text-center font-bold">{a.rubrica}</span>
                                        )}
                                        <strong className="text-primary">{a.referencia}</strong>{" "}
                                        <span className="whitespace-pre-wrap">{a.texto}</span>
                                        {(a.paragrafos ?? []).map((p, j) => (
                                          <span key={j} className="block whitespace-pre-wrap">
                                            {p}
                                          </span>
                                        ))}
                                      </li>
                                    ))}
                                  </ol>
                                  {visiveis.length > mostrar && (
                                    <Button
                                      type="button"
                                      variant="outline"
                                      onClick={() => setMostrar((n) => n + 50)}
                                    >
                                      Mostrar mais artigos
                                    </Button>
                                  )}
                                </>
                              )}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      )}
      </section>
    </details>
  );
}
