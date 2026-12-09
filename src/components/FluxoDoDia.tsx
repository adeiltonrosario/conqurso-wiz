import { Check, ChevronDown } from "lucide-react";
import { BotaoAbrirRecurso } from "@/components/BotaoAbrirRecurso";
import { paresDoFluxo } from "@/lib/direcao-plano";
import type { AulaVunesp } from "@/lib/aulas-vunesp";
import {
  progressoDia,
  tituloDoPar,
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
  titulo: string;
  descricao: string;
  /** O bloco que decide se o nó está feito. */
  blocoFeito?: BlocoPlano;
  /** Quando true, o nó está feito quando o dia todo está feito. */
  feitoQuandoDiaConcluido?: boolean;
  recurso?: RecursoPlano;
  /** "aula" rola até o cartão da aula; "resumo" rola até o resumo do dia. */
  rolarPara?: "aula" | "resumo";
  /** Quando true, o nó é só texto — não abre nada (ex.: dia sem Par). */
  apenasTexto?: boolean;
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
  /**
   * Pares do assunto de hoje — regra do dono (09/12/2026): o Fluxo
   * tem que dizer QUAL Par estudar, número e título, para ele não ir
   * para a matéria errada. Os Pares vêm PRIMEIRO na Resolução de
   * questões; só depois vêm as questões soltas. Os Pares são os do
   * dia do plano (`dia.pares`) — ou, na semana Decisão, o Par da aula
   * exibida naquele dia (09/12: a aula-amostra é a do Par 1, e o dia
   * não tem Pares no plano). Se o dia não tem Par, o fluxo diz isso
   * claramente e aponta as questões soltas daquele assunto, nunca um
   * Par de outra matéria.
   */
  const paresDoDia = paresDoFluxo(dia, aula);
  const recursoPares: RecursoPlano | undefined =
    paresDoDia.length > 0
      ? {
          tipo: "pares",
          deck: paresDoDia[0]!.deck,
          parId: paresDoDia[0]!.parId,
          rota: "/questoes",
        }
      : undefined;
  const descricaoPares =
    paresDoDia.length > 0
      ? `Hoje: ${paresDoDia.map((r) => tituloDoPar(r)).join(" + ")} — responda as 2 questões parecidas de cada Par e leia o "Para ler e gravar".`
      : "Hoje o plano não traz Par deste assunto — vá direto para as questões soltas abaixo.";
  /**
   * Questões soltas — o passo depois dos Pares. Quando o bloco Fixar
   * já é Caderno Muse, ele é o destino; quando é "Existe ou é
   * inventado?", as questões soltas são o Caderno Muse da matéria do
   * dia (o recurso existe no app, sem inventar nada).
   */
  const recursoSoltas: RecursoPlano =
    fixar.recurso.tipo === "caderno"
      ? fixar.recurso
      : {
          tipo: "caderno",
          materia: dia.materia ?? "Todas as matérias",
          rota: "/questoes",
        };
  const descricaoSoltas =
    fixar.recurso.tipo === "caderno"
      ? fixar.titulo
      : `Questões soltas — Caderno Muse: ${dia.materia ?? "o assunto de hoje"} (10 questões)`;

  const nos: NoFluxo[] = [
    {
      titulo: "Aula",
      descricao: aula ? `Ouça e leia a aula: ${aula.assunto}` : "Ouça e leia a aula do assunto",
      blocoFeito: aprender,
      rolarPara: "aula",
    },
    {
      titulo: "Leitura do assunto",
      descricao: aprender.titulo,
      blocoFeito: aprender,
      recurso: aprender.recurso,
    },
    {
      titulo: "Explicações",
      descricao: "Conceito, exemplo do dia a dia, tabela e pegadinha",
      blocoFeito: aprender,
      rolarPara: "aula",
    },
    {
      titulo: "Inside das questões",
      descricao: praticar.titulo,
      blocoFeito: praticar,
      recurso: praticar.recurso,
    },
    {
      titulo: "Pares do assunto de hoje",
      descricao: descricaoPares,
      blocoFeito: praticar,
      ...(recursoPares ? { recurso: recursoPares } : { apenasTexto: true }),
    },
    {
      titulo: "Questões soltas",
      descricao: descricaoSoltas,
      blocoFeito: fixar,
      recurso: recursoSoltas,
    },
    {
      titulo: "Leitura de lei",
      descricao: "Leia a lei com atenção aos mais cobrados",
      blocoFeito: gravar,
      recurso: recursoLeis,
    },
    {
      titulo: "Feedback — resumo do dia",
      descricao: "Veja o resumo do dia com as partes importantes",
      feitoQuandoDiaConcluido: true,
      rolarPara: "resumo",
    },
  ];
  /** Os números dos passos seguem a ordem da lista — nunca fixos. */
  const nosNumerados = nos.map((no, i) => ({ ...no, numero: i + 1 }));

  const progresso = progressoDia(dia, concluidos, cargo);
  const diaConcluido = progresso.total > 0 && progresso.feitas === progresso.total;
  const feitosDoDia = concluidos[dia.data] ?? [];
  const noFeito = (no: NoFluxo) =>
    no.feitoQuandoDiaConcluido
      ? diaConcluido
      : no.blocoFeito
        ? feitosDoDia.includes(no.blocoFeito.id)
        : false;
  const proximo = nosNumerados.findIndex((no) => !noFeito(no));

  return (
    <div>
      <p className="text-xs font-semibold">Fluxo do dia — siga os passos</p>
      <div className="mt-2 space-y-0">
        {nosNumerados.map((no, i) => {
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
              {no.apenasTexto ? (
                <div className={classeNo}>{conteudo}</div>
              ) : no.recurso ? (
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
              {i < nosNumerados.length - 1 && (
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
