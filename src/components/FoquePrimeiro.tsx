import { Link } from "@tanstack/react-router";
import { LineChart } from "lucide-react";
import { macrosDoConcurso, type MacroEstudo } from "@/lib/relevancia-contada";

/**
 * Atalho do macro para as questões da matéria — o mesmo da VUNESP
 * (EditalRelevancia), em todas as bancas: o link leva a matéria e a
 * tela de questões do estudo ativo abre já filtrada nela.
 */
export function IrParaQuestoes({ materia, assunto }: { materia: string; assunto?: string }) {
  return (
    <Link
      to="/questoes"
      search={{ materia, assunto, par: undefined, rodada: undefined, secao: undefined }}
      className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
    >
      <LineChart className="size-3.5" /> Ir para questões
    </Link>
  );
}

/**
 * Caixa "Foque primeiro — macros contados das provas": UM esboço só,
 * o da VUNESP, para VUNESP, FCC e Cebraspe (20/12/2026 — os prints
 * mostraram a FCC diferente: sem botão e com texto repetido). Cada
 * macro: título, descrição curta, peso contado e "Ir para questões"
 * à direita. Só muda o conteúdo contado da banca/cargo.
 */
export function MacrosFoquePrimeiro({ macros }: { macros: MacroEstudo[] }) {
  if (macros.length === 0) return null;
  return (
    <div className="rounded-lg border border-border p-3">
      <p className="text-sm font-semibold">Foque primeiro — macros contados das provas</p>
      <p className="text-xs text-muted-foreground">
        O que estudar primeiro, direto ao ponto, só com contagem verificada de provas reais.
      </p>
      <ul className="mt-2 space-y-2">
        {macros.map((macro) => (
          <li
            key={macro.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/70 px-2 py-1.5 text-xs"
          >
            <span className="min-w-0 flex-1">
              <span className="font-semibold">{macro.titulo}</span>
              <span className="block text-muted-foreground">{macro.descricao}</span>
              <span className="block font-semibold">{macro.pesoTexto}</span>
              {macro.observacao && (
                <span className="block text-muted-foreground">{macro.observacao}</span>
              )}
            </span>
            <IrParaQuestoes materia={macro.materia} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * "Detalhamento do edital" do estudo ativo (FCC/Cebraspe), no mesmo
 * esboço da VUNESP: título, explicação curta e a caixa Foque primeiro.
 * Usado na tela Hoje (/trilha) e dentro do EstudoComoTjSp — um bloco
 * só, sem duplicar. Banca/cargo sem contagem no acervo não mostra
 * nada: nada inventado, nada de outra banca.
 */
export function FoquePrimeiro({ banca, cargoNome }: { banca: string; cargoNome: string }) {
  const macros = macrosDoConcurso(banca, cargoNome);
  if (macros.length === 0) return null;
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <p className="font-display text-base font-bold">Detalhamento do edital</p>
      <p className="text-xs text-muted-foreground">
        Relevância de cada matéria na prova e de cada assunto dentro da matéria, com atalho para
        praticar. A relevância vem da contagem de provas reais, sem IA e sem créditos — tópico sem
        contagem fica em branco e continua na lista, para estudar do zero.
      </p>
      <MacrosFoquePrimeiro macros={macros} />
    </section>
  );
}
