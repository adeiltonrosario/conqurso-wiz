import { Link } from "@tanstack/react-router";
import { mensagemAudioBanca } from "@/lib/estudo-ativo";
import { AULA_CEBRASPE_1, ehBancaCebraspe } from "@/lib/aulas-cebraspe";
import { parteDaMateriaEstudo } from "@/lib/estrutura-estudo";
import {
  alternarFeito,
  chaveBloco,
  lerEstudos,
  salvarEstudos,
  type EstudoEdital,
} from "@/lib/plano-edital";

/**
 * Tela Hoje de um estudo salvo (Meus editais): cartão do concurso,
 * blocos do dia e matérias SÓ deste cargo — nada do plano VUNESP.
 * Trocar banca/cargo no "Meu objetivo" troca este conteúdo inteiro;
 * voltar para VUNESP restaura o TJ SP (19/12/2026).
 */
export function PlanoEstudoAtivo({
  estudo,
  dataSelecionada,
}: {
  estudo: EstudoEdital;
  dataSelecionada: string;
}) {
  const dia =
    estudo.plano.find((d) => d.data === dataSelecionada) ??
    estudo.plano.find((d) => d.data >= dataSelecionada) ??
    estudo.plano[0];
  const alternar = (indice: number) => {
    if (!dia) return;
    salvarEstudos(
      lerEstudos().map((e) => (e.id === estudo.id ? alternarFeito(e, dia.data, indice) : e)),
    );
  };
  return (
    <section className="grid gap-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="font-display text-base font-bold">
        Plano {estudo.banca ?? ""} · {estudo.cargo.codigo ? `${estudo.cargo.codigo} · ` : ""}
        {estudo.cargo.nome}
        {estudo.dataProva ? ` · prova ${estudo.dataProva}` : ""}
        {estudo.turno ? `, ${estudo.turno}` : ""}
      </h2>
      <p className="text-sm text-muted-foreground">
        {estudo.horasLiquidas}h líquidas/dia · plano com {estudo.plano.length} dias, até a véspera
        da prova. Progresso só deste estudo.
      </p>
      {dia ? (
        <div className="grid gap-2">
          <p className="font-bold">
            Blocos de {dia.data.split("-").reverse().join("/")}
            {dia.revisaoCurta ? " — revisão curta" : ""}
          </p>
          {dia.blocos.map((bloco, i) => {
            const feito = !!estudo.feitos[chaveBloco(dia.data, i)];
            return (
              <div key={i} className="grid gap-1">
              <button
                type="button"
                onClick={() => alternar(i)}
                className={
                  feito
                    ? "rounded-lg border border-[#14532d] bg-[#dcfce7] px-3 py-2 text-left text-[#14532d]"
                    : "rounded-lg border border-border px-3 py-2 text-left"
                }
              >
                {feito ? "✓ " : ""}
                <strong>{bloco.tipo}</strong> — {bloco.materia} · {bloco.minutos} min
              </button>
              <Link
                to="/leis"
                search={{ parte: parteDaMateriaEstudo(bloco.materia), materia: undefined }}
                className="text-sm font-semibold text-primary"
              >
                Abrir {bloco.materia} — {parteDaMateriaEstudo(bloco.materia) === "leis" ? "leis para ler e artigos cobrados" : "assuntos mais cobrados"}
              </Link>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm">Sem dias de plano: confira a data da prova em Meus editais.</p>
      )}
      <div className="grid gap-1">
        <p className="font-bold">Matérias deste cargo</p>
        {estudo.materias.map((m) => (
          <p key={m.id} className="text-sm">
            ▸ {m.nome} — {m.topicos.length} tópicos{m.grupo ? ` (${m.grupo})` : ""}
          </p>
        ))}
      </div>
      {ehBancaCebraspe(estudo.banca) ? (
        <div className="grid gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2">
          <p className="font-bold">Aulas volante — {AULA_CEBRASPE_1.assunto}</p>
          <p className="text-sm text-muted-foreground">Um toque e ouve no volante · {AULA_CEBRASPE_1.rotuloVoz} · {AULA_CEBRASPE_1.duracaoAudio}. {AULA_CEBRASPE_1.frase}</p>
          <audio controls preload="none" src={AULA_CEBRASPE_1.audio} className="w-full" />
        </div>
      ) : (
        <p className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
          {mensagemAudioBanca(estudo.banca)}
        </p>
      )}
      <Link to="/editais" className="text-sm font-semibold text-primary">
        Abrir este estudo em Meus editais — Leis, Áreas básicas, Redação, Treinar e Revisar
      </Link>
    </section>
  );
}
