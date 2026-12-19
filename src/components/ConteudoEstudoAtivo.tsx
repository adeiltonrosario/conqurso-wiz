import { EstudoComoTjSp } from "@/components/EstudoComoTjSp";
import { PlanoEstudoAtivo } from "@/components/PlanoEstudoAtivo";
import { QuestoesCebraspe } from "@/components/QuestoesCebraspe";
import { QuestoesTrt } from "@/components/QuestoesTrt";
import {
  ANALISE_CEBRASPE_COMUNS,
  ANALISE_CEBRASPE_ESPECIFICOS_AGENTE,
  ANALISE_CEBRASPE_ESPECIFICOS_PENAL,
  COMO_BANCA_COBRA_CEBRASPE,
  ehEstudoPcPeAgente,
  ehEstudoPolicialPenal,
} from "@/lib/analise-cebraspe";
import {
  ANALISE_TRT_COMUNS,
  ANALISE_TRT_ESPECIFICOS_01,
  ANALISE_TRT_ESPECIFICOS_08,
  COMO_BANCA_COBRA_TRT,
  ehEstudoTrt01,
  ehEstudoTrt08,
} from "@/lib/analise-trt";
import type { EstudoEdital } from "@/lib/plano-edital";

/**
 * Conteúdo do estudo ativo fora da tela Hoje (19/12/2026): Leis,
 * Áreas básicas, Redação, Treinar, Revisar, insides/padrões, Por
 * prova e Direto ao ponto são os DESTE cargo e DESTA banca — o
 * conteúdo VUNESP do TJ SP nunca aparece com outro estudo ativo,
 * para não estudar a forma que uma banca cobra como outra cobra.
 */
export function ConteudoEstudoAtivo({ estudo }: { estudo: EstudoEdital }) {
  const hoje = (
    <PlanoEstudoAtivo estudo={estudo} dataSelecionada={new Date().toISOString().slice(0, 10)} />
  );
  if (ehEstudoTrt08(estudo) || ehEstudoTrt01(estudo)) {
    return (
      <EstudoComoTjSp
        tituloAnalise="Análise contada TRT/FCC — assuntos mais cobrados"
        comuns={ANALISE_TRT_COMUNS}
        especificos={ehEstudoTrt01(estudo) ? ANALISE_TRT_ESPECIFICOS_01 : ANALISE_TRT_ESPECIFICOS_08}
        comoBancaCobra={COMO_BANCA_COBRA_TRT}
        discursiva={estudo.cargo.discursiva ?? estudo.discursiva}
        carregarQuestoes={async () => (await import("@/lib/questoes-trt.json")).default as never}
        treino={<QuestoesTrt />}
        hoje={hoje}
      />
    );
  }
  if (ehEstudoPcPeAgente(estudo) || ehEstudoPolicialPenal(estudo)) {
    return (
      <EstudoComoTjSp
        tituloAnalise="Análise contada Cebraspe — assuntos mais cobrados"
        comuns={ANALISE_CEBRASPE_COMUNS}
        especificos={
          ehEstudoPcPeAgente(estudo)
            ? ANALISE_CEBRASPE_ESPECIFICOS_AGENTE
            : ANALISE_CEBRASPE_ESPECIFICOS_PENAL
        }
        comoBancaCobra={COMO_BANCA_COBRA_CEBRASPE}
        discursiva={estudo.cargo.discursiva ?? estudo.discursiva}
        carregarQuestoes={async () =>
          (ehEstudoPcPeAgente(estudo)
            ? (await import("@/lib/questoes-cebraspe-agente.json")).default
            : (await import("@/lib/questoes-cebraspe-penal.json")).default) as never
        }
        treino={<QuestoesCebraspe tipo={ehEstudoPcPeAgente(estudo) ? "agente" : "penal"} />}
        hoje={hoje}
      />
    );
  }
  return (
    <div className="grid gap-3">
      {hoje}
      <p className="rounded-xl border border-border bg-card p-4 text-sm">
        Este estudo ainda não tem análise contada nem questões da banca {estudo.banca ?? ""} no
        acervo. O conteúdo de outra banca não aparece aqui.
      </p>
    </div>
  );
}
