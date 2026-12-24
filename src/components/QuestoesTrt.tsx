import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { questaoRealParaRevisao, registrarResposta } from "@/lib/revisao";
import { AlertaErroAcima, AnotarAlertaErro } from "@/components/AlertaErro";
import { chaveAlertaQuestao } from "@/lib/alertas-erro";
import { fundamentoQuestao } from "@/lib/fundamento-questao";
import { useSearch } from "@tanstack/react-router";
import { resolverNomeMateria } from "@/lib/resolver-materia";

export type QuestaoTrt = {
  id: string;
  prova: string;
  ano: number;
  cargo: string;
  numero: number;
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
  trocaBanca?: string | null;
};

const LETRAS = ["A", "B", "C", "D", "E"];
const POR_PAGINA = 10;

/**
 * Treino com questões FCC reais do TRT (gabarito conferido).
 * Verde/vermelha ao toque, letra escura sobre fundo claro.
 */
export function QuestoesTrt({
  estudoId,
  cargoInicial = "Técnico Administrativo",
  filtrar,
  carregarExtras,
  rotulo,
}: {
  estudoId: string;
  cargoInicial?: string;
  /** Outro estudo FCC (ex.: PGE-BA Assistente): mesmo treino, só as
   *  questões dos assuntos do edital dele, sem botões de cargo TRT. */
  filtrar?: (qs: QuestaoTrt[]) => QuestaoTrt[];
  /** Prova anterior do próprio cargo, somada ao treino filtrado. */
  carregarExtras?: () => Promise<QuestaoTrt[]>;
  rotulo?: string;
}) {
  const [questoes, setQuestoes] = useState<QuestaoTrt[] | null>(null);
  const [cargo, setCargo] = useState(cargoInicial);
  // "Ir para questões" do Foque primeiro chega com ?materia= — abre
  // já filtrado na matéria do macro (nome resolvido na lista real).
  const busca = useSearch({ strict: false }) as { materia?: string };
  const [materiaPedida, setMateriaPedida] = useState<string | undefined>(busca.materia);
  const [materia, setMateria] = useState("Todas");
  const [pagina, setPagina] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, string>>({});

  useEffect(() => {
    let vivo = true;
    Promise.all([
      import("@/lib/questoes-trt.json"),
      carregarExtras ? carregarExtras() : Promise.resolve([] as QuestaoTrt[]),
    ]).then(([m, extras]) => {
      if (vivo)
        setQuestoes([
          ...extras,
          ...(filtrar ? filtrar(m.default as QuestaoTrt[]) : (m.default as QuestaoTrt[])),
        ]);
    });
    return () => {
      vivo = false;
    };
  }, []);

  const cargos = useMemo(
    () => [...new Set((questoes ?? []).map((q) => q.cargo))],
    [questoes],
  );
  const materias = useMemo(
    () => [
      "Todas",
      ...new Set(
        (questoes ?? []).filter((q) => filtrar || q.cargo === cargo).map((q) => q.materia),
      ),
    ],
    [questoes, cargo],
  );
  const materiaEfetiva =
    materia !== "Todas" ? materia : (resolverNomeMateria(materias, materiaPedida) ?? "Todas");
  const filtradas = useMemo(
    () =>
      (questoes ?? []).filter(
        (q) =>
          (filtrar || q.cargo === cargo) &&
          (materiaEfetiva === "Todas" || q.materia === materiaEfetiva),
      ),
    [questoes, cargo, materiaEfetiva],
  );
  const visiveis = filtradas.slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);

  if (!questoes) return <p className="text-sm">Carregando questões FCC…</p>;

  return (
    <div className="grid gap-3 rounded-xl border-2 border-[#14532d] p-3">
      <div>
        <p className="font-bold">{rotulo ?? "Questões FCC reais — treino por matéria"}</p>
        <p className="text-sm text-muted-foreground">
          {questoes.length} questões com gabarito conferido. Toque numa alternativa: verde se
          acertar, vermelha se errar. Questão sem gabarito confirmado ou escaneada ficou fora.
        </p>
      </div>
      {!filtrar && (
      <div className="flex flex-wrap gap-2">
        {cargos.map((c) => (
          <Button
            key={c}
            size="sm"
            variant={cargo === c ? "default" : "outline"}
            onClick={() => {
              setCargo(c);
              setMateria("Todas");
              setMateriaPedida(undefined);
              setPagina(0);
            }}
          >
            {c} ({questoes.filter((q) => q.cargo === c).length})
          </Button>
        ))}
      </div>
      )}
      <select
        aria-label="Matéria das questões"
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
        value={materiaEfetiva}
        onChange={(e) => {
          setMateria(e.target.value);
          setMateriaPedida(undefined);
          setPagina(0);
        }}
      >
        {materias.map((m) => (
          <option key={m} value={m}>
            {m}
            {m === "Todas"
              ? ""
              : ` (${filtradas.length && materiaEfetiva === m ? filtradas.length : questoes.filter((q) => (filtrar || q.cargo === cargo) && q.materia === m).length})`}
          </option>
        ))}
      </select>
      <p className="text-sm font-bold">
        {filtradas.length} questões · página {pagina + 1} de{" "}
        {Math.max(1, Math.ceil(filtradas.length / POR_PAGINA))}
      </p>
      {visiveis.map((q) => {
        const escolhida = respostas[q.id];
        return (
          <div key={q.id} className="grid gap-2 rounded-lg border border-border p-3">
            <p className="text-sm font-bold">
              {q.prova} · {q.cargo} · Questão {q.numero} · {q.materia}
              {q.assunto ? ` · ${q.assunto}` : ""}
            </p>
            {q.trocaBanca && (
              <p className="rounded-lg border border-[#713f12] bg-[#fef9c3] px-3 py-2 text-sm text-[#713f12]">
                Troca da banca: {q.trocaBanca}
              </p>
            )}
            <AlertaErroAcima chave={chaveAlertaQuestao(`${estudoId}:${q.id}`)} />
            <p className="whitespace-pre-wrap text-sm">{q.enunciado}</p>
            <div className="grid gap-1">
              {q.alternativas.map((alt, i) => {
                const letra = LETRAS[i]!;
                const certa = escolhida && letra === q.gabarito;
                const errada = escolhida === letra && letra !== q.gabarito;
                return (
                  <button
                    key={letra}
                    type="button"
                    onClick={() => {
                      if (!respostas[q.id]) registrarResposta(questaoRealParaRevisao(q, "FCC", estudoId), letra === q.gabarito);
                      setRespostas({ ...respostas, [q.id]: letra });
                    }}
                    className={
                      certa
                        ? "rounded-lg border border-[#14532d] bg-[#dcfce7] px-3 py-2 text-left text-sm text-[#14532d]"
                        : errada
                          ? "rounded-lg border border-[#7f1d1d] bg-[#fee2e2] px-3 py-2 text-left text-sm text-[#7f1d1d]"
                          : "rounded-lg border border-border px-3 py-2 text-left text-sm"
                    }
                  >
                    <strong>{letra})</strong> {alt}
                    {certa ? " ✓" : errada ? " ✗" : ""}
                  </button>
                );
              })}
            </div>
            {escolhida && (
              <div className="grid gap-1 rounded-lg bg-muted/60 px-3 py-2">
                <p className="text-sm font-bold">
                  {escolhida === q.gabarito
                    ? `Certa. Gabarito ${q.gabarito}.`
                    : `Errada. Gabarito ${q.gabarito}.`}
                </p>
                <p className="text-sm">
                  <strong>Explicação completa:</strong> {fundamentoQuestao(q)}
                </p>
                <AnotarAlertaErro
                  chave={chaveAlertaQuestao(`${estudoId}:${q.id}`)}
                  errou={escolhida !== q.gabarito}
                />
              </div>
            )}
          </div>
        );
      })}
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={pagina === 0}
          onClick={() => setPagina(pagina - 1)}
        >
          Anterior
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={(pagina + 1) * POR_PAGINA >= filtradas.length}
          onClick={() => setPagina(pagina + 1)}
        >
          Próximas {POR_PAGINA}
        </Button>
      </div>
    </div>
  );
}
