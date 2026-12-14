import { Marcado } from "@/components/Marcado";
import {
  ESQUELETO_UNIVERSAL,
  MODELOS_ROUPA_DE_TRIBUNAL,
  TROCAS_DO_SEJA,
  destacarComandos,
  type PassoCaso,
} from "@/lib/guias-redacao";

/** Lista de comandos numerados: comando em negrito, preenchimento normal. */
function ListaComandos({ passos }: { passos: PassoCaso[] }) {
  return (
    <ol className="space-y-3">
      {passos.map((p, i) => (
        <li key={p.passo} className="rounded-lg border border-border px-3 py-3">
          <p className="text-sm font-bold">
            {i + 1}º — {p.passo}
          </p>
          <p className="mt-1 text-sm">
            <span className="font-semibold">Faça assim: </span>
            <Marcado texto={destacarComandos(p.texto)} />
          </p>
          {p.exemplo && (
            <p className="mt-2 rounded-md bg-secondary px-3 py-2 text-sm text-muted-foreground">
              <Marcado texto={destacarComandos(p.exemplo)} />
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}

/**
 * Aula do esqueleto universal: bem devagar, um comando por vez,
 * com o exemplo pronto logo abaixo de cada comando. Depois da versão
 * simples vêm os 3 modelos "Roupa de tribunal" e as trocas do "seja".
 * Os comandos ficam em NEGRITO, para saber onde são colocados.
 * Fica no início da parte Redação e antes do treino.
 */
export function AulaEsqueletoUniversal() {
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <div>
        <h2 className="text-sm font-bold">Aula — como fazer a redação, bem devagar</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Este é o esqueleto para qualquer tema de dissertação argumentativa. Siga um comando por
          vez, na ordem. Embaixo de cada comando tem o exemplo pronto: troque só o tema e as
          causas, o resto fica igual.{" "}
          <strong className="font-bold text-foreground">
            Os comandos estão em negrito, para o senhor saber onde são colocados
          </strong>{" "}
          — o tema, as causas e os exemplos ficam em texto normal.
        </p>
        <p className="mt-2 rounded-md bg-secondary px-3 py-2 text-sm font-semibold">
          Frase para gravar: {ESQUELETO_UNIVERSAL.frase}
        </p>
      </div>
      <ListaComandos passos={ESQUELETO_UNIVERSAL.passos} />
      <p className="text-sm text-muted-foreground">
        Terminou os 7 comandos, a redação está montada: introdução com 4 partes, um parágrafo para
        cada “seja” e a conclusão propondo. Agora é só treinar no modelo “Esqueleto universal”.
      </p>

      <div className="border-t border-border pt-3">
        <h3 className="text-sm font-bold">Roupa de tribunal — o mesmo esqueleto, termos jurídicos</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          São 3 modelos: tema-problema, tema-valor e tema-jurídico. Os comandos continuam em{" "}
          <strong className="font-bold text-foreground">negrito</strong>, nos mesmos lugares — só
          muda a roupa das palavras.
        </p>
        <p className="mt-2 rounded-md bg-secondary px-3 py-2 text-sm font-semibold">
          Frase para gravar: Mesmo esqueleto, roupa de tribunal.
        </p>
      </div>
      {MODELOS_ROUPA_DE_TRIBUNAL.map((modelo) => (
        <div key={modelo.titulo} className="space-y-3">
          <div>
            <h4 className="text-sm font-bold">{modelo.titulo}</h4>
            <p className="mt-1 text-sm text-muted-foreground">{modelo.quando}</p>
          </div>
          <ListaComandos passos={modelo.passos} />
        </div>
      ))}

      <div className="rounded-lg border border-border px-3 py-3">
        <p className="text-sm font-bold">Qual palavra troca o “seja”?</p>
        <ul className="mt-2 space-y-2">
          {TROCAS_DO_SEJA.map((troca) => (
            <li key={troca.forma} className="text-sm">
              <Marcado texto={destacarComandos(troca.forma)} />
              <span className="mt-1 block rounded-md bg-secondary px-3 py-2 text-muted-foreground">
                <Marcado texto={destacarComandos(troca.exemplo)} />
              </span>
              {troca.nota && <span className="mt-1 block text-muted-foreground">{troca.nota}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
