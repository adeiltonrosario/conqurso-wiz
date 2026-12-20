import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { questaoRealParaRevisao, registrarResposta } from "@/lib/revisao";
import { AlertaErroAcima, AnotarAlertaErro } from "@/components/AlertaErro";
import { chaveAlertaQuestao } from "@/lib/alertas-erro";
import { fundamentoQuestao } from "@/lib/fundamento-questao";
import { useSearch } from "@tanstack/react-router";
import { resolverNomeMateria } from "@/lib/resolver-materia";

export type QuestaoCebraspe = {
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
};

const LETRAS = ["A", "B", "C", "D", "E"];
const POR_PAGINA = 10;

/**
 * Treino com questões Cebraspe reais (gabarito definitivo conferido).
 * Verde/vermelha ao toque, letra escura sobre fundo claro.
 * Agente: 280 questões (base PC PE/PB/RO + ampliação Escrivão PC PE 2024, PM PA 2023, PC CE 2025).
 * Penal: 153 questões (SERES/PE 2022 + ampliação, sem Estatística/RL do Agente).
 */
export function QuestoesCebraspe({ tipo, estudoId }: { tipo: "agente" | "penal"; estudoId: string }) {
  const [questoes, setQuestoes] = useState<QuestaoCebraspe[] | null>(null);
  // "Ir para questões" do Foque primeiro chega com ?materia= — abre
  // já filtrado na matéria do macro (nome resolvido na lista real).
  const busca = useSearch({ strict: false }) as { materia?: string };
  const [materiaPedida, setMateriaPedida] = useState<string | undefined>(busca.materia);
  const [materia, setMateria] = useState("Todas");
  const [pagina, setPagina] = useState(0);
  const [respostas, setRespostas] = useState<Record<string, string>>({});

  useEffect(() => {
    let vivo = true;
    const carregar =
      tipo === "agente"
        ? import("@/lib/questoes-cebraspe-agente.json")
        : import("@/lib/questoes-cebraspe-penal.json");
    carregar.then((m) => {
      if (vivo) setQuestoes(m.default as QuestaoCebraspe[]);
    });
    return () => {
      vivo = false;
    };
  }, [tipo]);

  const materias = useMemo(
    () => ["Todas", ...new Set((questoes ?? []).map((q) => q.materia))],
    [questoes],
  );
  const materiaEfetiva =
    materia !== "Todas" ? materia : (resolverNomeMateria(materias, materiaPedida) ?? "Todas");
  const filtradas = useMemo(
    () =>
      (questoes ?? []).filter((q) => materiaEfetiva === "Todas" || q.materia === materiaEfetiva),
    [questoes, materiaEfetiva],
  );
  const visiveis = filtradas.slice(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA);

  if (!questoes) return <p className="text-sm">Carregando questões Cebraspe…</p>;

  return (
    <div className="grid gap-3 rounded-xl border-2 border-[#14532d] p-3">
      <div>
        <p className="font-bold">Questões Cebraspe reais — treino por matéria</p>
        <p className="text-sm text-muted-foreground">
          {questoes.length} questões com gabarito definitivo conferido
          {tipo === "agente"
            ? " (PC PE 2024, PC PB 2022 e PC RO 2022). Anuladas e questões fora do edital ficaram fora."
            : " (SERES/PE 2022). Anuladas 18, 19 e 41 e Raciocínio Lógico, fora do edital, ficaram fora."}{" "}
          Toque numa alternativa: verde se acertar, vermelha se errar.
        </p>
      </div>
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
              : ` (${questoes.filter((q) => q.materia === m).length})`}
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
                      if (!respostas[q.id]) registrarResposta(questaoRealParaRevisao(q, "Cebraspe", estudoId), letra === q.gabarito);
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
