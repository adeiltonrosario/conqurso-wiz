import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BotaoAbrirRecurso } from "@/components/BotaoAbrirRecurso";
import { aulaPrimeiro } from "@/lib/aulas-vunesp";
import { passosDoFluxo, rotuloProximaParte, type DestinoFluxo } from "@/lib/fluxo-do-dia";
import { blocosDoDia, planoDia } from "@/lib/plano-vunesp";
import { hojeIso } from "@/lib/trilha";

/**
 * Renderiza um destino do fluxo do dia como botão/link: rolar na
 * mesma tela, abrir o recurso do plano (ancorado na seção certa) ou
 * ir para a área "Respostas da IA para estudar". Um só lugar, para
 * o botão do fluxo e o "Terminei esta parte" nunca divergirem.
 */
export function BotaoDestinoFluxo({
  destino,
  onAbrirDetalhamento,
  className,
  children,
}: {
  destino: DestinoFluxo;
  onAbrirDetalhamento?: (() => void) | undefined;
  className?: string;
  children: ReactNode;
}) {
  if (destino.tipo === "texto") {
    return <div className={className}>{children}</div>;
  }
  if (destino.tipo === "rolar") {
    return (
      <button
        type="button"
        onClick={() =>
          document
            .getElementById(destino.id)
            ?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        className={className}
      >
        {children}
      </button>
    );
  }
  if (destino.tipo === "respostas-ia") {
    return (
      <Link to="/analise-padroes" hash="respostas-ia" className={className}>
        {children}
      </Link>
    );
  }
  if (destino.tipo === "feedback") {
    return (
      <Link to="/trilha" hash="resumo-do-dia" className={className}>
        {children}
      </Link>
    );
  }
  return (
    <BotaoAbrirRecurso
      recurso={destino.recurso}
      secao={destino.secao}
      onAbrirDetalhamento={onAbrirDetalhamento}
      className={className}
    >
      {children}
    </BotaoAbrirRecurso>
  );
}

/**
 * "Terminei esta parte, ir para a próxima →" — o botão no fim de
 * cada seção de destino do fluxo (pedido do dono, 13/12/2026).
 * Verde do coach: letra escura sobre fundo claro.
 */
export function BotaoProximaParte({
  rotulo,
  destino,
  onAbrirDetalhamento,
}: {
  rotulo: string;
  destino: DestinoFluxo;
  onAbrirDetalhamento?: (() => void) | undefined;
}) {
  return (
    <BotaoDestinoFluxo
      destino={destino}
      onAbrirDetalhamento={onAbrirDetalhamento}
      className="mt-3 block w-full rounded-lg border border-[#14532d]/30 bg-[#dcfce7] p-3 text-left text-sm font-bold text-[#14532d]"
    >
      {rotulo}
    </BotaoDestinoFluxo>
  );
}

/**
 * O "Terminei esta parte" das telas de destino (Questões, Leis,
 * Respostas da IA): calcula o fluxo de HOJE e aponta o passo
 * seguinte ao `passoAtual`. Sem dia de estudo hoje, não mostra
 * nada — nunca aponta para um passo inventado. No passo 7 (lei),
 * o próximo é o Feedback na tela Hoje.
 */
export function ProximaParteDoFluxoHoje({ passoAtual }: { passoAtual: number }) {
  const dia = planoDia(hojeIso());
  if (!dia || dia.tipo === "descanso" || dia.blocos.length === 0) return null;
  const passos = passosDoFluxo(dia, blocosDoDia(dia), aulaPrimeiro(dia));
  const rotulo = rotuloProximaParte(passos, passoAtual);
  const proximo = passos.find((p) => p.numero === passoAtual + 1);
  if (!rotulo || !proximo) return null;
  const destino: DestinoFluxo =
    proximo.numero === 8 ? { tipo: "feedback" } : proximo.destino;
  return <BotaoProximaParte rotulo={rotulo} destino={destino} />;
}
