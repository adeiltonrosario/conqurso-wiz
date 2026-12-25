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
  ANALISE_TRT_ESPECIFICOS_09,
  cargoFccDoAcervo,
  COMO_BANCA_COBRA_TRT,
} from "@/lib/analise-trt";
import {
  ANALISE_PGE_BA_ASSISTENTE,
  COMO_BANCA_COBRA_PGE_BA,
  ehEstudoPgeBaAssistente,
} from "@/lib/analise-pge-ba";
import { questoesPgeBaAssistente } from "@/lib/questoes-pge-ba";
import type { EstudoEdital } from "@/lib/plano-edital";
import type { Tela } from "@/lib/navegacao";
import type { AbaTreinarEstudo, ParteEstudo } from "@/lib/estrutura-estudo";

const ABA_DA_ROTA: Record<string, AbaTreinarEstudo> = {
  "/questoes": "Questões",
  "/prova-interativa": "Prova",
  "/analise-padroes": "Padrões",
  "/direto-ao-ponto": "Direto ao ponto",
};

/**
 * Conteúdo do estudo ativo fora da tela Hoje (19/12/2026): Leis,
 * Áreas básicas, Redação, Treinar, Revisar, insides/padrões, Por
 * prova e Direto ao ponto são os DESTE cargo e DESTA banca — o
 * conteúdo VUNESP do TJ SP nunca aparece com outro estudo ativo,
 * para não estudar a forma que uma banca cobra como outra cobra.
 */
export function ConteudoEstudoAtivo({ estudo, tela, pathname }: { estudo: EstudoEdital; tela: Tela | null; pathname: string }) {
  // Mesma estrutura do TJ SP: a tela aberta no menu mostra só a parte
  // dela (Leis, Áreas básicas, Redação, Treinar, Revisar), sem menu
  // duplicado dentro da página. Só o conteúdo da banca muda.
  const parteFixa = (tela ?? "hoje") as ParteEstudo;
  const abaFixa = ABA_DA_ROTA[pathname];
  const hoje = (
    <PlanoEstudoAtivo estudo={estudo} dataSelecionada={new Date().toISOString().slice(0, 10)} />
  );
  if (ehEstudoPgeBaAssistente(estudo)) {
    // PGE-BA Assistente (23/12/2026): mesma estrutura, questões FCC
    // reais só dos assuntos do edital dele, Top 7 contado filtrado.
    return (
      <EstudoComoTjSp
        tituloAnalise="Análise contada FCC — Assistente de Procuradoria PGE-BA"
        comuns={ANALISE_PGE_BA_ASSISTENTE.slice(0, 3)}
        especificos={ANALISE_PGE_BA_ASSISTENTE.slice(3)}
        comoBancaCobra={COMO_BANCA_COBRA_PGE_BA}
        discursiva={estudo.cargo.discursiva ?? estudo.discursiva}
        carregarQuestoes={async () => {
          const [anterior, acervo] = await Promise.all([
            import("@/lib/questoes-pge-ba-2013.json"),
            import("@/lib/questoes-trt.json"),
          ]);
          return [
            ...(anterior.default as never[]),
            ...questoesPgeBaAssistente(acervo.default as never),
          ] as never;
        }}
        carregarQuestoesContagem={async () => {
          const [anterior, acervo] = await Promise.all([
            import("@/lib/questoes-pge-ba-2013.json"),
            import("@/lib/questoes-trt.json"),
          ]);
          return [
            ...(anterior.default as never[]),
            ...questoesPgeBaAssistente(acervo.default as never),
          ] as never;
        }}
        treino={
          <QuestoesTrt
            estudoId={estudo.id}
            filtrar={(qs) => questoesPgeBaAssistente(qs)}
            carregarExtras={async () =>
              (await import("@/lib/questoes-pge-ba-2013.json")).default as never
            }
            rotulo="Prova anterior PGE-BA 2013 + questões FCC dos assuntos do edital — Assistente de Procuradoria"
          />
        }
        hoje={hoje}
        banca={estudo.banca ?? "FCC"}
        cargoNome={estudo.cargo.nome}
        estudoEdital={estudo}
        estudoId={estudo.id}
        editalMaterias={estudo.materias.map((m) => ({ nome: m.nome, topicos: m.topicos.map((t) => t.titulo) }))}
        parteFixa={parteFixa}
        abaFixa={abaFixa}
      />
    );
  }
  const cargoFcc = cargoFccDoAcervo(estudo);
  if (cargoFcc) {
    return (
      <EstudoComoTjSp
        tituloAnalise="Análise contada TRT/FCC — assuntos mais cobrados"
        comuns={ANALISE_TRT_COMUNS}
        especificos={cargoFcc === "01" ? ANALISE_TRT_ESPECIFICOS_01 : cargoFcc === "09" ? ANALISE_TRT_ESPECIFICOS_09 : ANALISE_TRT_ESPECIFICOS_08}
        comoBancaCobra={COMO_BANCA_COBRA_TRT}
        discursiva={estudo.cargo.discursiva ?? estudo.discursiva}
        carregarQuestoes={async () => {
          const todas = (await import("@/lib/questoes-trt.json")).default as { cargo: string }[];
          const cargoAcervo = cargoFcc === "01" ? "Analista Judiciário" : cargoFcc === "09" ? "Técnico TI" : "Técnico Administrativo";
          return todas.filter((q) => q.cargo === cargoAcervo) as never;
        }}
        carregarQuestoesContagem={async () =>
          (await import("@/lib/questoes-trt.json")).default as never
        }
        treino={<QuestoesTrt estudoId={estudo.id} cargoInicial={cargoFcc === "01" ? "Analista Judiciário" : cargoFcc === "09" ? "Técnico TI" : "Técnico Administrativo"} />}
        hoje={hoje}
        banca={estudo.banca ?? "FCC"}
        cargoNome={estudo.cargo.nome}
        estudoEdital={estudo}
        estudoId={estudo.id}
        editalMaterias={estudo.materias.map((m) => ({ nome: m.nome, topicos: m.topicos.map((t) => t.titulo) }))}
        parteFixa={parteFixa}
        abaFixa={abaFixa}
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
        carregarQuestoesContagem={async () => {
          const [agente, penal] = await Promise.all([
            import("@/lib/questoes-cebraspe-agente.json"),
            import("@/lib/questoes-cebraspe-penal.json"),
          ]);
          // Dedupe pela identidade completa, nunca só pelo id: 200
          // questões Cebraspe não têm id e sumiam da contagem
          // (433 → 234; o certo é 358 únicas). Questão comum aos dois
          // cargos conta uma vez; sem id não some (seção 19).
          const vistas = new Set<string>();
          type Q = { prova: string; ano: number; cargo: string; numero: number; materia: string };
          return [...(agente.default as Q[]), ...(penal.default as Q[])].filter((q) => {
            const chave = [q.prova, q.ano, q.cargo, q.numero, q.materia].join("|");
            return vistas.has(chave) ? false : (vistas.add(chave), true);
          }) as never;
        }}
        treino={<QuestoesCebraspe tipo={ehEstudoPcPeAgente(estudo) ? "agente" : "penal"} estudoId={estudo.id} />}
        hoje={hoje}
        banca={estudo.banca ?? "Cebraspe"}
        cargoNome={estudo.cargo.nome}
        estudoEdital={estudo}
        estudoId={estudo.id}
        editalMaterias={estudo.materias.map((m) => ({ nome: m.nome, topicos: m.topicos.map((t) => t.titulo) }))}
        parteFixa={parteFixa}
        abaFixa={abaFixa}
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
