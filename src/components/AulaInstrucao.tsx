import { useState } from "react";
import { ChevronDown, ChevronRight, Volume2 } from "lucide-react";
import type { AulaVunesp, LinhaTabelaDecisao } from "@/lib/aulas-vunesp";

function TabelaDecisao({ tabela }: { tabela: LinhaTabelaDecisao[] }) {
  return (
    <div className="mt-2 overflow-x-auto">
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr>
            <th className="border border-border bg-secondary px-2 py-1.5 text-left">
              O comando pede...
            </th>
            <th className="border border-border bg-secondary px-2 py-1.5 text-left">
              Procure...
            </th>
            <th className="border border-border bg-secondary px-2 py-1.5 text-left">
              A certa...
            </th>
            <th className="border border-border bg-secondary px-2 py-1.5 text-left">
              Elimine...
            </th>
          </tr>
        </thead>
        <tbody>
          {tabela.map((linha) => (
            <tr key={linha.comando}>
              <td className="border border-border px-2 py-1.5 align-top">{linha.comando}</td>
              <td className="border border-border px-2 py-1.5 align-top">{linha.procure}</td>
              <td className="border border-border px-2 py-1.5 align-top">{linha.certa}</td>
              <td className="border border-border px-2 py-1.5 align-top">{linha.elimine}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Aula de instrução do Plano VUNESP — áudio de explicação + texto.
 *
 * Aparece na tela Hoje, na seção do plano, no dia do assunto — antes
 * dos blocos do dia (a aula explica o assunto; as questões vêm depois).
 * Não muda nada do que já existe: é uma seção nova, só no dia que tem
 * aula. Por enquanto só há a aula de amostra (Fase 1, Par 1).
 */
export function AulaInstrucao({ aula }: { aula: AulaVunesp }) {
  const [aberta, setAberta] = useState(false);
  const [respostaVisivel, setRespostaVisivel] = useState(false);
  // Voz escolhida pelo dono; guardada no navegador para valer nas próximas aulas.
  const [vozId, setVozId] = useState<"palhaco" | "aria">(() => {
    try {
      const salva = window.localStorage.getItem("voz-aula-vunesp");
      return salva === "aria" ? "aria" : "palhaco";
    } catch {
      return "palhaco";
    }
  });
  const vozAtual =
    aula.vozes.find((v) => v.id === vozId) ?? aula.vozes[0] ?? null;
  // Aula só com texto (a de gramática): sem áudio ainda — o áudio fica
  // para depois da aprovação dele. O cartão mostra o texto e avisa.
  const temAudio = aula.vozes.length > 0 && vozAtual !== null;

  function trocarVoz(id: "palhaco" | "aria") {
    setVozId(id);
    try {
      window.localStorage.setItem("voz-aula-vunesp", id);
    } catch {
      // Sem armazenamento: a troca vale só nesta aula.
    }
  }

  return (
    <div className="rounded-xl border border-accent/40 bg-accent/10 p-4">
      <button
        type="button"
        onClick={() => setAberta(!aberta)}
        aria-expanded={aberta}
        className="flex w-full items-center gap-2 text-left"
      >
        {aberta ? (
          <ChevronDown className="size-4 shrink-0 text-accent" />
        ) : (
          <ChevronRight className="size-4 shrink-0 text-accent" />
        )}
        <Volume2 className="size-4 shrink-0 text-accent" />
        <span className="min-w-0 flex-1 font-display text-base font-bold">
          Aula de instrução — {aula.assunto}{" "}
          {temAudio
            ? `(áudio ${vozAtual?.duracaoAudio ?? aula.duracaoAudio})`
            : "(texto — áudio em breve)"}
        </span>
      </button>

      {aberta && (
        <div className="mt-3 space-y-3 text-sm">
          {temAudio && vozAtual && (
            <>
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Trocar a voz da aula"
              >
                <span className="text-xs font-semibold">Voz:</span>
                {aula.vozes.map((voz) => (
                  <button
                    key={voz.id}
                    type="button"
                    onClick={() => trocarVoz(voz.id)}
                    aria-pressed={voz.id === vozAtual.id}
                    className={
                      voz.id === vozAtual.id
                        ? "rounded-full border border-accent bg-accent px-3 py-1 text-xs font-bold text-accent-foreground"
                        : "rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold"
                    }
                  >
                    {voz.id === "palhaco" ? "🤡 " : "🎙️ "}
                    {voz.rotulo} ({voz.duracaoAudio})
                  </button>
                ))}
              </div>
              <audio
                key={vozAtual.audio}
                controls
                preload="none"
                src={vozAtual.audio}
                className="w-full"
              >
                Seu navegador não reproduz áudio.
              </audio>
            </>
          )}
          {!temAudio && (
            <p className="text-xs text-muted-foreground">
              O áudio desta aula ainda não foi gravado — o texto já está pronto para estudar.
            </p>
          )}
          <p className="text-xs text-muted-foreground">
            Ouça antes de começar os blocos do dia — a aula explica o assunto; as questões
            vêm depois.
          </p>

          {aula.leituraTexto && (
            <div className="rounded-lg border border-border bg-card p-3">
              <h3 className="font-display text-sm font-bold">Leitura real do texto</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Leia o texto inteiro antes da explicação — é o texto real da questão.
              </p>
              {aula.leituraTexto.audio && (
                <>
                  <p className="mt-2 text-xs font-semibold">
                    Ouvir a leitura — {aula.leituraTexto.voz ?? "Aria"} (
                    {aula.leituraTexto.duracaoAudio})
                  </p>
                  <audio
                    controls
                    preload="none"
                    src={aula.leituraTexto.audio}
                    className="mt-1 w-full"
                  >
                    Seu navegador não reproduz áudio.
                  </audio>
                </>
              )}
              <div className="mt-2 space-y-2">
                {aula.leituraTexto.texto.split(/\n/).map((paragrafo, i) => (
                  <p key={i} className={i === 0 ? "font-semibold" : undefined}>
                    {paragrafo}
                  </p>
                ))}
              </div>
              <p className="mt-2 text-xs italic text-muted-foreground">
                {aula.leituraTexto.fonte}
              </p>
            </div>
          )}

          {aula.comoCheguei && (
            <div className="rounded-lg border border-border bg-card p-3">
              <h3 className="font-display text-sm font-bold">
                Como cheguei à resposta — {aula.comoCheguei.questao}
              </h3>
              {aula.comoCheguei.audio && (
                <>
                  <p className="mt-2 text-xs font-semibold">
                    Ouvir a explicação — {aula.comoCheguei.voz ?? "Palhaço"} (
                    {aula.comoCheguei.duracaoAudio})
                  </p>
                  <audio
                    controls
                    preload="none"
                    src={aula.comoCheguei.audio}
                    className="mt-1 w-full"
                  >
                    Seu navegador não reproduz áudio.
                  </audio>
                </>
              )}
              <ol className="mt-2 list-decimal space-y-2 pl-5">
                {aula.comoCheguei.passos.map((passo) => (
                  <li key={passo.titulo}>
                    <span className="font-semibold">{passo.titulo}: </span>
                    {passo.texto}
                  </li>
                ))}
              </ol>
              <p className="mt-2 rounded-lg bg-secondary p-2 text-xs font-semibold">
                {aula.comoCheguei.fechamento}
              </p>
            </div>
          )}

          {aula.temas ? (
            aula.temas.map((tema) => (
              <div key={tema.titulo} className="space-y-3 border-t border-border pt-3">
                <h3 className="font-display text-sm font-bold">{tema.titulo}</h3>
                <div>
                  <h4 className="font-display text-sm font-bold">Conceito Essencial</h4>
                  <p className="mt-1">{tema.conceito}</p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold">Na Rota do Dia a Dia</h4>
                  <p className="mt-1">{tema.diaADia}</p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold">Tabela de Decisão</h4>
                  <TabelaDecisao tabela={tema.tabela} />
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold">Alerta de Pegadinha</h4>
                  <p className="mt-1">{tema.pegadinha}</p>
                </div>
              </div>
            ))
          ) : (
            <>
          <div>
            <h3 className="font-display text-sm font-bold">1. Conceito Essencial</h3>
            <p className="mt-1">{aula.conceito}</p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold">2. Na Rota do Dia a Dia</h3>
            <p className="mt-1">{aula.diaADia}</p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold">3. Tabela de Decisão</h3>
            <TabelaDecisao tabela={aula.tabela} />
          </div>

          <div>
            <h3 className="font-display text-sm font-bold">4. Alerta de Pegadinha</h3>
            <p className="mt-1">{aula.pegadinha}</p>
          </div>
            </>
          )}

          <div className="rounded-lg border border-border bg-card p-3">
            <p className="font-semibold">Pergunta de verificação</p>
            <p className="mt-1">{aula.verificacao}</p>
            {respostaVisivel ? (
              <p className="mt-2">
                <span className="font-semibold">Resposta: </span>
                {aula.respostaVerificacao}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => setRespostaVisivel(true)}
                className="mt-2 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold"
              >
                Ver resposta
              </button>
            )}
          </div>

          <p className="rounded-lg bg-secondary p-3 text-xs">
            <span className="font-semibold">Frase para gravar: </span>
            {aula.fraseGravar}
          </p>

          {aula.fonte && <p className="text-xs italic text-muted-foreground">{aula.fonte}</p>}

          {aula.base.length > 0 && (
            <details>
              <summary className="cursor-pointer text-xs font-semibold">
                Base da banca — questões reais que sustentam esta aula
              </summary>
              <ul className="mt-2 space-y-2 text-xs">
                {aula.base.map((item) => (
                  <li key={item.questao} className="rounded-lg border border-border p-2">
                    <p className="font-semibold">
                      {item.questao} — {item.prova} — gabarito {item.gabarito}
                    </p>
                    <p className="mt-1 text-muted-foreground">Troca da banca: {item.troca}</p>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
