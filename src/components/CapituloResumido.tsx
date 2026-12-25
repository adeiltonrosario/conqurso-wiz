import { ExternalLink, Star } from "lucide-react";
import {
  AVISO_LEI_SEM_TEXTO_CONFERIDO,
  LACUNA_SEM_ARTIGO_CAPITULO,
  LACUNA_SEM_FRASE_MEMORIZAR,
  LACUNA_SEM_QUESTAO_CAPITULO,
  type CapituloResumido as CapituloResumidoDados,
} from "@/lib/capitulo-resumido";

/**
 * Cartão único do "Ler capítulo resumido" nas 3 bancas (item 1 da
 * correção de 25/12/2026): mesmas seções, na mesma ordem, só o
 * conteúdo da banca muda. O dado vem montado de
 * `src/lib/capitulo-resumido.ts` — tocar nunca chama IA.
 *
 * Os checkboxes de foco (quando a tela passa `selecionados`) servem
 * ao reforço com questões reais da banca, sem promessa de gerar.
 */
export function CapituloResumido({
  resumo,
  selecionados,
  onAlternarSelecionado,
}: {
  resumo: CapituloResumidoDados;
  selecionados?: string[] | undefined;
  onAlternarSelecionado?: ((trecho: string) => void) | undefined;
}) {
  const comFoco = !!selecionados && !!onAlternarSelecionado;
  const algumTextoTranscrito = resumo.artigos.some((a) => a.textoTranscrito);

  return (
    <article className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-card">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">
          {resumo.materia} · {resumo.capitulo}
        </p>
        <h2 className="font-display text-lg font-bold">{resumo.capitulo}</h2>
        <p className="text-xs text-muted-foreground">
          {resumo.banca}
          {resumo.cargo ? ` · ${resumo.cargo}` : ""}
        </p>
      </header>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Base legal</h3>
        {resumo.baseLegal.length === 0 ? (
          <p className="text-sm text-muted-foreground">{AVISO_LEI_SEM_TEXTO_CONFERIDO}</p>
        ) : (
          <ul className="space-y-1.5 text-sm">
            {resumo.baseLegal.map((lei) => (
              <li key={lei.titulo}>
                {lei.url ? (
                  <a
                    className="inline-flex items-center gap-1 font-medium text-primary underline"
                    href={lei.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink className="size-3.5" /> {lei.titulo}
                  </a>
                ) : (
                  <>
                    <span className="font-medium">{lei.titulo}</span>
                    <span className="block text-xs text-muted-foreground">
                      {AVISO_LEI_SEM_TEXTO_CONFERIDO}
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Síntese para leitura rápida</h3>
        {comFoco && resumo.sintese.length > 0 && (
          <p className="text-xs text-muted-foreground">
            Marque o que quer reforçar: o reforço usa questões reais desta banca.
          </p>
        )}
        {resumo.sintese.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Sem síntese contada deste capítulo nesta banca ainda.
          </p>
        ) : (
          <ul className="space-y-1.5 text-sm leading-relaxed">
            {resumo.sintese.map((linha, i) => (
              <li key={i}>
                {comFoco ? (
                  <label className="flex cursor-pointer gap-2">
                    <input
                      type="checkbox"
                      checked={selecionados!.includes(linha)}
                      onChange={() => onAlternarSelecionado!(linha)}
                      className="mt-1 size-4 shrink-0 accent-primary"
                    />
                    <span>{linha}</span>
                  </label>
                ) : (
                  linha
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Artigos essenciais</h3>
        {resumo.artigos.length === 0 ? (
          <p className="text-sm text-muted-foreground">{LACUNA_SEM_ARTIGO_CAPITULO}</p>
        ) : (
          <div className="space-y-2">
            {resumo.artigos.map((artigo, i) => {
              const trecho = `${artigo.referencia} — ${artigo.textoTranscrito ?? artigo.comentario}`;
              const marcado = comFoco && selecionados!.includes(trecho);
              return (
                <div
                  key={`${artigo.referencia}-${i}`}
                  className={`rounded-lg border p-3 ${
                    marcado ? "border-primary bg-primary/5" : "border-border/70"
                  }`}
                >
                  {comFoco ? (
                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={marcado}
                        onChange={() => onAlternarSelecionado!(trecho)}
                        className="size-4 accent-primary"
                      />
                      <span className="text-xs font-bold text-primary">
                        {artigo.referencia}
                      </span>
                    </label>
                  ) : (
                    <p className="text-xs font-bold text-primary">{artigo.referencia}</p>
                  )}
                  {artigo.textoTranscrito && (
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">
                      {artigo.textoTranscrito}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-muted-foreground">{artigo.comentario}</p>
                  {artigo.incisosCobrados.length > 0 && (
                    <p className="mt-1 text-xs">
                      <Star
                        className="mr-1 inline size-3.5 fill-amber-400 text-amber-400"
                        aria-label="Inciso cobrado em prova"
                      />
                      Inciso cobrado: {artigo.incisosCobrados.join(", ")}
                    </p>
                  )}
                  {(artigo.incisosTreinadosVariante?.length ?? 0) > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Treinado na variante — não caiu na original, sem estrela:{" "}
                      {artigo.incisosTreinadosVariante!.join(", ")}
                    </p>
                  )}
                </div>
              );
            })}
            {!algumTextoTranscrito && (
              <p className="text-xs text-muted-foreground">
                Texto transcrito do artigo ainda não guardado no acervo — leia o artigo no
                Texto integral abaixo.
              </p>
            )}
          </div>
        )}
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Pegadinhas da banca</h3>
        {resumo.pegadinhas.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Sem pegadinha registrada de questão real deste capítulo nesta banca ainda.
          </p>
        ) : (
          <ul className="space-y-1.5 text-sm leading-relaxed">
            {resumo.pegadinhas.map((pegadinha, i) => (
              <li key={i}>{pegadinha}</li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Para memorizar</h3>
        {resumo.memorizar ? (
          <p className="text-sm leading-relaxed">{resumo.memorizar}</p>
        ) : (
          <p className="text-sm text-muted-foreground">{LACUNA_SEM_FRASE_MEMORIZAR}</p>
        )}
      </section>

      <section className="space-y-2">
        <h3 className="text-sm font-semibold">Questões reais deste capítulo</h3>
        {resumo.questoes.length === 0 ? (
          <p className="text-sm text-muted-foreground">{LACUNA_SEM_QUESTAO_CAPITULO}</p>
        ) : (
          <div className="grid gap-2">
            {resumo.questoes.map((q, i) => (
              <p
                key={i}
                className="rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm leading-relaxed"
              >
                {[q.prova, q.ano, q.numero ? `Q${q.numero}` : null]
                  .filter(Boolean)
                  .join(" ")}
                {q.prova || q.ano || q.numero ? " · " : ""}gabarito {q.gabarito} —{" "}
                {q.fundamento}
              </p>
            ))}
          </div>
        )}
      </section>
    </article>
  );
}
