import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_REVISAR } from "@/lib/navegacao";
import { FraseDedoDuroFaixa } from "@/components/FraseDedoDuroArtigo";
import { useEdital, editalRestrito, materiaPermitida } from "@/lib/edital";
import { useEstudos } from "@/lib/plano-edital";
import { editalEfetivoCards, cardsRestritos } from "@/lib/cards-edital";
import { nomeBancaCanonico } from "@/lib/estudo-ativo";
import { gruposFrasesArea, totalFrasesMontadas } from "@/lib/frases-dedo-duro-area";

export const Route = createFileRoute("/_authenticated/frases-dedo-duro")({
  head: () => ({
    meta: [
      { title: "Frases do dedo-duro | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Só as frases do dedo-duro, uma por linha, por matéria e banca do estudo ativo — a mesma frase viva do artigo, do assunto e do card.",
      },
    ],
  }),
  component: FrasesDedoDuroPage,
});

/**
 * Área "Frases do dedo-duro" (Revisar, ao lado de Cards; desenho
 * aprovado pelo dono em 02/01/2027): banca pelo estudo ativo,
 * seletor de matéria, só as frases uma por linha na ordem do
 * Top 7. Lê da mesma fonte viva das faixas — frase criada ou
 * editada entra sozinha; editar aqui muda artigo/assunto/card.
 * Comum entra se o assunto está no edital do cargo; básica de
 * outra banca não herda frase da VUNESP (lacuna nomeada).
 * Tocar na frase edita; tocar no rótulo abre a matéria.
 * Nada aqui chama IA nem gasta crédito.
 */
function FrasesDedoDuroPage() {
  const { edital: editalBruto } = useEdital();
  const estudos = useEstudos();
  const edital = useMemo(
    () => editalEfetivoCards(editalBruto, estudos),
    [editalBruto, estudos],
  );
  const banca = nomeBancaCanonico(edital.bancaAtiva) || "VUNESP";
  const cargo = edital.cargoAtivo ?? "";
  const [materia, setMateria] = useState<string | null>(null);

  const grupos = useMemo(() => {
    const todos = gruposFrasesArea(banca);
    if (!editalRestrito(edital)) return cardsRestritos(edital) ? [] : todos;
    return todos.filter((g) => materiaPermitida(edital, g.materia));
  }, [banca, edital]);

  const materias = useMemo(
    () => [...new Set(grupos.map((g) => g.materia))],
    [grupos],
  );
  const visiveis = materia ? grupos.filter((g) => g.materia === materia) : grupos;
  const total = totalFrasesMontadas(grupos);
  const ehVunesp = banca.toLowerCase().includes("vunesp");

  return (
    <AppShell
      titulo="Frases do dedo-duro"
      descricao="Só as frases, uma por linha, na ordem do Top 7. É a mesma frase viva do artigo, do assunto e do card: editou aqui, muda em todo lugar."
    >
      <AbasGrupo abas={ABAS_REVISAR} />
      <section className="rounded-xl border border-border bg-card p-4 shadow-card">
        <p className="font-display text-base font-bold">
          👉 Frases do dedo-duro — {banca}
          {cargo ? ` · ${cargo}` : ""}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {total} frases montadas neste estudo. Para trocar de banca, vá em Hoje &gt; Meu
          objetivo. Tocar na frase edita; tocar no nome abre a matéria.
        </p>
        {!ehVunesp && (
          <p className="mt-2 rounded-lg border border-dashed border-border p-2 text-xs italic text-muted-foreground">
            Áreas básicas nesta banca: frase do dedo-duro ainda não montada — não herda a
            frase da VUNESP. As frases de lei comuns do edital aparecem abaixo.
          </p>
        )}
      </section>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Matéria">
        <button
          type="button"
          onClick={() => setMateria(null)}
          className={
            materia === null
              ? "rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground"
              : "rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold"
          }
        >
          Todas
        </button>
        {materias.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMateria(m)}
            className={
              materia === m
                ? "rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground"
                : "rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold"
            }
          >
            {m}
          </button>
        ))}
      </div>

      {visiveis.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          Nenhuma frase montada para as matérias deste edital ainda — lacuna nomeada, nada
          herdado de outra banca.
        </p>
      ) : (
        visiveis.map((grupo) => (
          <section
            key={grupo.id}
            className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card"
          >
            <p className="text-sm font-bold">
              {grupo.materia}
              {grupo.lei ? (
                <span className="font-semibold text-muted-foreground"> · {grupo.lei}</span>
              ) : null}{" "}
              <span className="text-xs font-semibold text-muted-foreground">
                ({grupo.itens.filter((i) => i.conferida).length} frases
                {grupo.itens.some((i) => !i.conferida)
                  ? `, ${grupo.itens.filter((i) => !i.conferida).length} lacunas`
                  : ""}
                )
              </span>
            </p>
            <ul className="space-y-2">
              {grupo.itens.map((item) => (
                <li key={item.id}>
                  <Link
                    to="/leis"
                    search={{ materia: item.materia, parte: item.parte }}
                    className="text-xs font-semibold text-primary underline"
                  >
                    {item.rotulo}
                  </Link>
                  <FraseDedoDuroFaixa
                    conferida={item.conferida}
                    chave={item.chave}
                    rotulo={item.rotulo}
                    variante="topo"
                  />
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </AppShell>
  );
}
