import { Check } from "lucide-react";
import { BotaoProximaParte } from "@/components/BotaoProximaParte";
import { Marcado } from "@/components/Marcado";
import type { AulaVunesp } from "@/lib/aulas-vunesp";
import {
  blocosLeituraSemFrase,
  fraseDeGravarDoPar,
  incisosQueDecidem,
  respostasCertasDoPar,
} from "@/lib/pares-estrategicos";
import {
  frasesDoDia,
  parDeRef,
  type BlocoPlano,
  type ConcluidosPlano,
  type DiaPlano,
} from "@/lib/plano-vunesp";
import { ESTUDO_REVISAO_TJ_SP, resumoRespostasDoDia, useRevisao } from "@/lib/revisao";
import { formatarData } from "@/lib/trilha";

/**
 * Resumo do dia — o Feedback do fluxo. Só mostra o que o app realmente
 * sabe: os blocos feitos do dia, as questões respondidas hoje (do
 * histórico da Revisão), as frases de gravar e os itens "Para ler e
 * gravar" dos pares do dia (artigo escrito, respostas certas, inciso
 * que decide) e o que ficou para amanhã. Nada é inventado: sem par no
 * dia, a seção de partes importantes some; sem resposta hoje, o
 * contador de questões diz isso.
 */
export function ResumoDoDia({
  dia,
  blocos,
  concluidos,
  aula,
  amanha,
}: {
  dia: DiaPlano;
  /** Blocos do dia já filtrados pelo cargo (os que aparecem na tela). */
  blocos: BlocoPlano[];
  concluidos: ConcluidosPlano;
  aula: AulaVunesp | undefined;
  amanha: DiaPlano | undefined;
}) {
  const { historico } = useRevisao();
  const feitos = concluidos[dia.data] ?? [];
  const blocosFeitos = blocos.filter((b) => feitos.includes(b.id));
  const blocosPendentes = blocos.filter((b) => !feitos.includes(b.id));
  // Resumo do dia do estudo ativo: este resumo é o do plano TJ SP,
  // então só contam respostas que pertencem ao TJ SP (regra única).
  const respostas = resumoRespostasDoDia(historico, dia.data, ESTUDO_REVISAO_TJ_SP);
  const frases = frasesDoDia(dia);
  const pares = (dia.pares ?? [])
    .map((ref) => parDeRef(ref))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);
  const temPartesImportantes = frases.length > 0 || pares.length > 0 || Boolean(aula);

  return (
    <div
      id="resumo-do-dia"
      className="scroll-mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4"
    >
      <h3 className="font-display text-base font-bold">Resumo do dia — {formatarData(dia.data)}</h3>
      <p className="mt-0.5 text-sm text-muted-foreground">{dia.titulo}</p>

      <div className="mt-3">
        <p className="text-xs font-semibold">O que foi feito</p>
        <p className="mt-1 text-sm">
          {blocosFeitos.length}/{blocos.length} blocos feitos hoje
        </p>
        <ul className="mt-1 space-y-1 text-sm">
          {blocos.map((bloco) => {
            const feito = feitos.includes(bloco.id);
            return (
              <li key={bloco.id} className="flex items-start gap-1.5">
                {feito ? (
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                ) : (
                  <span className="mt-0.5 size-4 shrink-0 rounded-full border border-border" />
                )}
                <span className={feito ? "" : "text-muted-foreground"}>{bloco.titulo}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-3">
        <p className="text-xs font-semibold">Questões de hoje</p>
        <p className="mt-1 text-sm">
          {respostas.revisadas === 0
            ? "Nenhuma questão respondida hoje ainda."
            : `${respostas.revisadas} ${respostas.revisadas === 1 ? "carta revisada" : "cartas revisadas"} hoje — ${respostas.certas} com acerto na última tentativa, ${respostas.erradas} com erro.`}
        </p>
      </div>

      {temPartesImportantes && (
        <div className="mt-3">
          <p className="text-xs font-semibold">Partes importantes — para ler e gravar</p>
          {frases.length > 0 && (
            <ul className="mt-1 space-y-1 text-sm">
              {frases.map(({ parId, frase }) => (
                <li key={parId}>
                  Par {parId}: {frase}
                </li>
              ))}
            </ul>
          )}
          {aula && (
            <p className="mt-2 text-sm">
              <span className="font-semibold">Pegadinha da aula: </span>
              {aula.pegadinha}
            </p>
          )}
          {pares.map((par) => {
            const decide = incisosQueDecidem(par);
            const certas = respostasCertasDoPar(par);
            const frase = fraseDeGravarDoPar(par);
            const blocosLeitura = blocosLeituraSemFrase(par);
            return (
              <div key={par.id} className="mt-3 rounded-lg border border-border bg-card p-3">
                <p className="text-sm font-bold">
                  Par {par.id} — {par.titulo}
                </p>
                {blocosLeitura.map((bloco, i) => (
                  <div key={i} className="mt-2">
                    <p className="text-sm font-semibold">
                      {[bloco.lei, bloco.artigo].filter(Boolean).join(", ")}
                      {bloco.titulo ? ` — ${bloco.titulo}` : ""}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-sm leading-relaxed">
                      <Marcado texto={bloco.texto} />
                    </p>
                  </div>
                ))}
                {decide.length > 0 && (
                  <p className="mt-2 rounded-lg bg-mark-yellow-soft/70 p-2 text-sm">
                    <span className="font-semibold">★ Inciso que decide: </span>
                    {decide
                      .filter((d) => d.incisos.length > 0)
                      .map((d) => `${d.lei}, ${d.artigo} — ${d.incisos.join(", ")}`)
                      .join(" · ")}
                    {decide.some((d) => d.treinadosVariante.length > 0) && (
                      <span className="block text-muted-foreground">
                        Treinado na variante — não caiu na original, sem estrela:{" "}
                        {decide
                          .filter((d) => d.treinadosVariante.length > 0)
                          .map(
                            (d) =>
                              `${d.lei}, ${d.artigo} — ${d.treinadosVariante.join(", ")}`,
                          )
                          .join(" · ")}
                      </span>
                    )}
                  </p>
                )}
                {certas.length > 0 && (
                  <div className="mt-2 space-y-1 text-sm">
                    <p className="font-bold">As respostas certas deste par:</p>
                    {certas.map((certa) => (
                      <p key={certa.questaoId}>
                        {certa.questaoId} — <span className="font-bold">{certa.letra})</span>{" "}
                        <Marcado texto={certa.texto} />
                      </p>
                    ))}
                  </div>
                )}
                {frase && (
                  <p className="mt-2 rounded-lg bg-secondary/60 p-2.5 text-sm">
                    <span className="font-bold">Frase de gravar:</span> <Marcado texto={frase} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-3">
        <p className="text-xs font-semibold">O que rever amanhã</p>
        {blocosPendentes.length > 0 ? (
          <ul className="mt-1 space-y-1 text-sm">
            {blocosPendentes.map((bloco) => (
              <li key={bloco.id}>{bloco.titulo}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-1 text-sm">Dia concluído — nada pendente.</p>
        )}
        {amanha && <p className="mt-1 text-sm text-muted-foreground">Amanhã: {amanha.titulo}.</p>}
      </div>

      <BotaoProximaParte
        rotulo="Terminei esta parte, ir para: Finalizar estudo de hoje →"
        destino={{ tipo: "rolar", id: "finalizar-estudo" }}
      />
    </div>
  );
}
