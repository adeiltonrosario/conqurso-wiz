import { Check, ChevronDown } from "lucide-react";
import { BotaoAbrirRecurso } from "@/components/BotaoAbrirRecurso";
import type { AulaVunesp } from "@/lib/aulas-vunesp";
import {
  progressoDia,
  type BlocoPlano,
  type CargoPlano,
  type ConcluidosPlano,
  type DiaPlano,
  type RecursoPlano,
} from "@/lib/plano-vunesp";

/**
 * Fluxo do dia — os botões em fluxograma da tela Hoje, um levando ao
 * outro, 100% direcionados ao assunto do dia (decisão do dono,
 * 09/12/2026). Cada nó abre o seu destino reutilizando a lógica do
 * botão "Abrir" que já existe; o nó da Aula e o de Explicações rolam
 * até o cartão da aula (a explicação no formato mentor vive dentro
 * dele), e o de Feedback rola até o resumo do dia.
 *
 * O estado feito de cada nó vem dos blocos marcados do dia
 * (`concluidos[dia.data]`) — nada de dado, loja ou rota nova. O
 * próximo nó não feito fica em destaque ("Próximo passo"), para o
 * senhor sempre saber por onde continuar.
 */
function rolarPara(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

type NoFluxo = {
  numero: number;
  titulo: string;
  descricao: string;
  /** O bloco que decide se o nó está feito. */
  blocoFeito?: BlocoPlano;
  /** Quando true, o nó está feito quando o dia todo está feito. */
  feitoQuandoDiaConcluido?: boolean;
  recurso?: RecursoPlano;
  /** "aula" rola até o cartão da aula; "resumo" rola até o resumo do dia. */
  rolarPara?: "aula" | "resumo";
};

export function FluxoDoDia({
  dia,
  cargo,
  blocos,
  concluidos,
  aula,
  onAbrirDetalhamento,
}: {
  dia: DiaPlano;
  cargo: CargoPlano | undefined;
  /** Blocos do dia já filtrados pelo cargo (os que aparecem na tela). */
  blocos: BlocoPlano[];
  concluidos: ConcluidosPlano;
  aula: AulaVunesp | undefined;
  onAbrirDetalhamento?: (() => void) | undefined;
}) {
  if (blocos.length === 0) return null;

  const porTipo = (tipo: BlocoPlano["tipo"], indice: number): BlocoPlano =>
    blocos.find((b) => b.tipo === tipo) ?? blocos[indice] ?? blocos[0]!;
  const aprender = porTipo("aprender", 0);
  const praticar = porTipo("praticar", 1);
  const fixar = porTipo("fixar", 2);
  const gravar = porTipo("gravar", blocos.length - 1);
  const recursoLeis: RecursoPlano = blocos.find((b) => b.recurso.tipo === "leis")?.recurso ?? {
    tipo: "leis",
    materia: dia.materia ?? "Todas as matérias",
    rota: "/leis",
  };

  const nos: NoFluxo[] = [
    {
      numero: 1,
      titulo: "Aula",
      descricao: aula ? `Ouça e leia a aula: ${aula.assunto}` : "Ouça e leia a aula do assunto",
      blocoFeito: aprender,
      rolarPara: "aula",
    },
    {
      numero: 2,
      titulo: "Leitura do assunto",
      descricao: aprender.titulo,
      blocoFeito: aprender,
      recurso: aprender.recurso,
    },
    {
      numero: 3,
      titulo: "Explicações",
      descricao: "Conceito, exemplo do dia a dia, tabela e pegadinha",
      blocoFeito: aprender,
      rolarPara: "aula",
    },
    {
      numero: 4,
      titulo: "Inside das questões",
      descricao: praticar.titulo,
      blocoFeito: praticar,
      recurso: praticar.recurso,
    },
    {
      numero: 5,
      titulo: "Resolução de questões",
      descricao: fixar.titulo,
      blocoFeito: fixar,
      recurso: fixar.recurso,
    },
    {
      numero: 6,
      titulo: "Leitura de lei",
      descricao: "Leia a lei com atenção aos mais cobrados",
      blocoFeito: gravar,
      recurso: recursoLeis,
    },
    {
      numero: 7,
      titulo: "Feedback — resumo do dia",
      descricao: "Veja o resumo do dia com as partes importantes",
      feitoQuandoDiaConcluido: true,
      rolarPara: "resumo",
    },
  ];

  const progresso = progressoDia(dia, concluidos, cargo);
  const diaConcluido = progresso.total > 0 && progresso.feitas === progresso.total;
  const feitosDoDia = concluidos[dia.data] ?? [];
  const noFeito = (no: NoFluxo) =>
    no.feitoQuandoDiaConcluido
      ? diaConcluido
      : no.blocoFeito
        ? feitosDoDia.includes(no.blocoFeito.id)
        : false;
  const proximo = nos.findIndex((no) => !noFeito(no));

  return (
    <div>
      <p className="text-xs font-semibold">Fluxo do dia — siga os passos</p>
      <div className="mt-2 space-y-0">
        {nos.map((no, i) => {
          const feito = noFeito(no);
          const ehProximo = i === proximo;
          const classeNo = `block w-full rounded-lg border p-3 text-left ${
            feito
              ? "border-border opacity-60"
              : ehProximo
                ? "border-accent bg-accent/10"
                : "border-border bg-card"
          }`;
          const conteudo = (
            <span className="flex items-start gap-2">
              <span
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                  feito
                    ? "border-accent bg-accent text-accent-foreground"
                    : ehProximo
                      ? "border-accent text-accent"
                      : "border-border text-muted-foreground"
                }`}
              >
                {feito ? <Check className="size-4" /> : no.numero}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">
                  {no.titulo}
                  {ehProximo && (
                    <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground">
                      Próximo passo
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{no.descricao}</span>
              </span>
            </span>
          );
          return (
            <div key={no.numero}>
              {no.recurso ? (
                <BotaoAbrirRecurso
                  recurso={no.recurso}
                  onAbrirDetalhamento={onAbrirDetalhamento}
                  className={classeNo}
                >
                  {conteudo}
                </BotaoAbrirRecurso>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    rolarPara(no.rolarPara === "resumo" ? "resumo-do-dia" : "aula-do-dia")
                  }
                  className={classeNo}
                >
                  {conteudo}
                </button>
              )}
              {i < nos.length - 1 && (
                <div className="flex justify-center py-0.5" aria-hidden="true">
                  <ChevronDown className="size-4 text-muted-foreground" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
