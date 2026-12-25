import { useEffect, useMemo, useState } from "react";
import { CalendarClock, Check, Plus, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { todasAsMaterias, useEdital } from "@/lib/edital";
import type { EstudoEdital } from "@/lib/plano-edital";
import { hojeIso } from "@/lib/trilha";
import { usePoolEstudoAtivo } from "@/lib/use-pool-estudo-ativo";
import {
  EVENTO_EXPLICACAO_ESPACADA,
  assuntosAgendados,
  assuntosVencidos,
  avancarCiclo,
  criarAssuntoDificil,
  explicacaoCurta,
  lerExplicacaoEspacada,
  questaoDoAssuntoDificil,
  reiniciarCiclo,
  salvarExplicacaoEspacada,
  type AssuntoDificil,
  type EstadoExplicacaoEspacada,
} from "@/lib/explicacao-espacada";

const VERDE = "border-[#14532d] bg-[#dcfce7] text-[#14532d]";

function formatarDataIso(iso: string) {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}

/**
 * Explicação espaçada — assunto difícil (25/12/2026), dentro de
 * Revisar: marca matéria + assunto difícil e ele volta hoje, em
 * 3 dias e em 7 dias, com explicação curta do acervo e 1 questão
 * real da banca do estudo ativo. Mesmo esboço em todos os estudos.
 */
export function ExplicacaoEspacada({ estudo }: { estudo: EstudoEdital | null }) {
  const { edital } = useEdital();
  const pool = usePoolEstudoAtivo(estudo);
  const estudoId = estudo ? estudo.id : "tj-sp";
  const banca = estudo ? (estudo.banca ?? "") : "VUNESP";
  const hoje = hojeIso();
  const [estado, setEstado] = useState<EstadoExplicacaoEspacada>(() =>
    lerExplicacaoEspacada(),
  );
  const [materia, setMateria] = useState("");
  const [assunto, setAssunto] = useState("");
  const [gabaritoAberto, setGabaritoAberto] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const sync = () => setEstado(lerExplicacaoEspacada());
    window.addEventListener(EVENTO_EXPLICACAO_ESPACADA, sync);
    return () => window.removeEventListener(EVENTO_EXPLICACAO_ESPACADA, sync);
  }, []);

  const materias = useMemo(() => {
    const nomes = estudo ? estudo.materias.map((m) => m.nome) : todasAsMaterias(edital);
    return [...new Set(nomes.filter(Boolean))];
  }, [estudo, edital]);

  const assuntosDaMateria = useMemo(() => {
    if (!pool || !materia) return [];
    return [
      ...new Set(
        pool
          .filter((q) => q.materia === materia && q.assunto)
          .map((q) => q.assunto as string),
      ),
    ].slice(0, 60);
  }, [pool, materia]);

  const vencidos = assuntosVencidos(estado, estudoId, hoje);
  const agendados = assuntosAgendados(estado, estudoId, hoje);

  function atualizar(novo: EstadoExplicacaoEspacada) {
    setEstado(novo);
    salvarExplicacaoEspacada(novo);
  }

  function marcar() {
    if (!materia || !assunto.trim()) {
      toast.error("Escolha a matéria e escreva o assunto difícil.");
      return;
    }
    atualizar([...estado, criarAssuntoDificil(estudoId, materia, assunto, hoje)]);
    setAssunto("");
    toast.success("Assunto marcado: volta hoje, em 3 dias e em 7 dias.");
  }

  function substituir(atualizado: AssuntoDificil) {
    atualizar(estado.map((a) => (a.id === atualizado.id ? atualizado : a)));
  }

  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <CalendarClock className="size-4 text-primary" />
        Explicação espaçada — assunto difícil
      </div>
      <p className="text-xs text-muted-foreground">
        Marque o assunto em que está com dificuldade: ele volta hoje, em 3 dias e em 7
        dias, com a explicação curta e 1 questão real da banca deste estudo.
      </p>

      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <select
          aria-label="Matéria do assunto difícil"
          className="rounded-md border border-border bg-background px-2 py-2 text-sm"
          value={materia}
          onChange={(e) => setMateria(e.target.value)}
        >
          <option value="">Matéria…</option>
          {materias.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <input
          aria-label="Assunto difícil"
          className="rounded-md border border-border bg-background px-2 py-2 text-sm"
          placeholder="Assunto difícil (ex.: crase)"
          value={assunto}
          list="assuntos-dificeis"
          onChange={(e) => setAssunto(e.target.value)}
        />
        <datalist id="assuntos-dificeis">
          {assuntosDaMateria.map((a) => (
            <option key={a} value={a} />
          ))}
        </datalist>
        <Button onClick={marcar}>
          <Plus className="mr-2 size-4" /> Marcar assunto difícil
        </Button>
      </div>

      {vencidos.length === 0 && agendados.length === 0 && (
        <p className="text-xs text-muted-foreground">
          Nenhum assunto difícil marcado neste estudo ainda.
        </p>
      )}

      {vencidos.map((a) => {
        const achado = pool ? questaoDoAssuntoDificil(pool, banca, a.materia, a.assunto) : null;
        const explicacao = explicacaoCurta(achado?.questao ?? null);
        const aberto = gabaritoAberto[a.id] === true;
        return (
          <article key={a.id} className="space-y-2 rounded-lg border border-border/70 p-3">
            <p className="text-sm font-semibold">
              {a.materia} — {a.assunto}
              <span className="ml-2 text-xs font-normal text-muted-foreground">
                volta de hoje (etapa {a.etapa + 1} de 3)
              </span>
            </p>
            {pool === null ? (
              <p className="text-xs text-muted-foreground">Carregando o acervo da banca…</p>
            ) : achado ? (
              <>
                {explicacao ? (
                  <p className="rounded-md bg-muted/60 p-2 text-sm">
                    <span className="font-semibold">Explicação curta: </span>
                    {explicacao}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Sem explicação curta deste assunto no acervo ainda — lacuna honesta,
                    nada inventado. A questão real abaixo é o treino de hoje.
                  </p>
                )}
                {!achado.doAssunto && (
                  <p className="text-xs text-muted-foreground">
                    Sem questão real de “{a.assunto}” no acervo desta banca; a questão
                    abaixo é da mesma matéria, {a.materia}.
                  </p>
                )}
                <p className="whitespace-pre-line text-sm">{achado.questao.enunciado}</p>
                <ul className="space-y-1.5">
                  {achado.questao.alternativas.map((alt) => (
                    <li
                      key={alt.letra}
                      className={`rounded-md border px-2 py-1.5 text-sm ${
                        aberto && alt.correta ? VERDE : "border-border"
                      }`}
                    >
                      <span className="font-semibold">{alt.letra})</span> {alt.texto}
                      {aberto && alt.correta ? " ✓" : ""}
                    </li>
                  ))}
                </ul>
                {!aberto && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setGabaritoAberto((g) => ({ ...g, [a.id]: true }))}
                  >
                    Ver gabarito
                  </Button>
                )}
              </>
            ) : (
              <p className="text-xs text-muted-foreground">
                Sem questão real de {a.materia} no acervo desta banca ainda — lacuna
                honesta, nada inventado. O assunto continua voltando no espaçamento.
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                onClick={() => {
                  substituir({ ...a, aprendido: true });
                  toast.success("Assunto aprendido: ciclo encerrado.");
                }}
              >
                <Check className="mr-2 size-4" /> Aprendi
              </Button>
              {a.etapa < 2 && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    substituir(avancarCiclo(a, hoje));
                    toast.success(`Próxima volta em ${a.etapa === 0 ? "3" : "7"} dias.`);
                  }}
                >
                  <CalendarClock className="mr-2 size-4" /> Vi hoje, voltar em{" "}
                  {a.etapa === 0 ? "3" : "7"} dias
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  substituir(reiniciarCiclo(a, hoje));
                  toast.success("Espaçamento reiniciado: volta hoje, em 3 e em 7 dias.");
                }}
              >
                <RotateCcw className="mr-2 size-4" /> Ainda difícil
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => atualizar(estado.filter((x) => x.id !== a.id))}
              >
                <Trash2 className="mr-2 size-4" /> Retirar
              </Button>
            </div>
          </article>
        );
      })}

      {agendados.length > 0 && (
        <ul className="space-y-1 text-xs text-muted-foreground">
          {agendados.map((a) => (
            <li key={a.id}>
              {a.materia} — {a.assunto}: próxima volta em {formatarDataIso(a.proximaData)}{" "}
              (etapa {a.etapa + 1} de 3)
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
