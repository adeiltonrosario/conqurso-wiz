import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { buscaDoRecurso, rotuloRecurso, type RecursoPlano } from "@/lib/plano-vunesp";
import { parteDaMateria } from "@/lib/leis-resumidas";

/**
 * O Detalhamento do edital fica na mesma tela Hoje, abaixo do plano —
 * por isso o botão dos blocos que apontam para ele não pode ser um
 * Link para /trilha (recarregaria a mesma página sem mudar nada, e o
 * senhor perdia o foco). Em vez disso, rola a página até ele.
 */
function rolarParaDetalhamento() {
  document
    .getElementById("detalhamento-edital")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/**
 * O botão "Abrir" de um bloco do plano — o mesmo que já existia na
 * lista de blocos, agora num só lugar: a lista de blocos e os nós do
 * "Fluxo do dia" usam este componente, para o destino nunca divergir.
 *
 * Sem `children`, mostra "Abrir: <destino>". Com `children`, o botão
 * (ou o link) envolve o conteúdo passado — é assim que o nó do fluxo
 * vira o próprio botão. "fora-do-app" não tem destino dentro do app:
 * mostra só o rótulo, como antes.
 */
export function BotaoAbrirRecurso({
  recurso,
  secao,
  onAbrirDetalhamento,
  className,
  children,
}: {
  recurso: RecursoPlano;
  /**
   * Seção ancorada dentro do destino (fluxo do dia, 13/12/2026):
   * "leitura" | "insight" | "questoes" do Par, ou "soltas". Vai no
   * endereço e a tela de questões rola até ela.
   */
  secao?: string | undefined;
  /**
   * Quando a tela Hoje passa, o botão dos blocos da Fase 0 usa ele em
   * vez de só rolar: abre o Detalhamento (que nasce fechado) e rola
   * até ele. Sem ele, vale a rolagem direta de antes.
   */
  onAbrirDetalhamento?: (() => void) | undefined;
  className?: string | undefined;
  children?: ReactNode;
}) {
  const rotulo = rotuloRecurso(recurso);
  const padrao =
    "mt-2 inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground";
  const classe = className ?? padrao;
  const conteudo = children ?? <>Abrir: {rotulo}</>;

  if (recurso.tipo === "fora-do-app") {
    return children ? (
      <div className={classe}>
        {children}
        <p className="mt-1 text-xs font-semibold text-muted-foreground">{rotulo}</p>
      </div>
    ) : (
      <p className="mt-2 text-sm font-semibold">{rotulo}</p>
    );
  }
  if (recurso.tipo === "simulado") {
    return (
      <Link
        to="/prova-interativa"
        search={{ modo: "simulado", n: recurso.numero }}
        className={classe}
      >
        {conteudo}
      </Link>
    );
  }
  if (recurso.tipo === "trilha") {
    return (
      <button
        type="button"
        onClick={onAbrirDetalhamento ?? rolarParaDetalhamento}
        className={classe}
      >
        {conteudo}
      </button>
    );
  }
  if (recurso.tipo === "pares" || recurso.tipo === "existe" || recurso.tipo === "caderno") {
    return (
      <Link to="/questoes" search={{ ...buscaDoRecurso(recurso), secao }} className={classe}>
        {conteudo}
      </Link>
    );
  }
  if (recurso.tipo === "leis") {
    return (
      <Link
        to="/leis"
        search={{ materia: recurso.materia, parte: parteDaMateria(recurso.materia) }}
        className={classe}
      >
        {conteudo}
      </Link>
    );
  }
  return (
    <Link to={recurso.rota} className={classe}>
      {conteudo}
    </Link>
  );
}
