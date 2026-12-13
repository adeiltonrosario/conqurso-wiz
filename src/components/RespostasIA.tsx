import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BookOpen, Plus, Trash2 } from "lucide-react";
import { ProximaParteDoFluxoHoje } from "@/components/BotaoProximaParte";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  MATERIAS_RESPOSTAS_IA,
  agruparRespostasPorMateria,
  apagarRespostaIA,
  guardarRespostaIA,
  useRespostasIA,
  type RespostaIA,
} from "@/lib/respostas-ia";

function formatarData(criadoEm: number) {
  return new Date(criadoEm).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

/**
 * Uma resposta guardada: título e data no cartão; tocando, abre o texto
 * completo para leitura aqui mesmo (sem tela nova). Apagar pede confirmação.
 */
export function CartaoRespostaIA({ resposta }: { resposta: RespostaIA }) {
  function apagar() {
    if (!window.confirm(`Apagar a resposta "${resposta.titulo}"?`)) return;
    apagarRespostaIA(resposta.id);
    toast.success("Resposta apagada.");
  }

  return (
    <details className="rounded-lg border border-border bg-secondary/40 px-3 py-2">
      <summary className="cursor-pointer list-none">
        <span className="flex items-baseline justify-between gap-2">
          <span className="min-w-0 flex-1 truncate text-sm font-semibold">{resposta.titulo}</span>
          <span className="shrink-0 text-xs text-muted-foreground">
            {formatarData(resposta.criadoEm)}
          </span>
        </span>
        <span className="text-xs text-muted-foreground">Toque para ler</span>
      </summary>
      <div className="mt-2 border-t border-border pt-2">
        <p className="whitespace-pre-wrap text-sm leading-relaxed">{resposta.texto}</p>
        <div className="mt-3 flex justify-end">
          <Button size="sm" variant="outline" onClick={apagar}>
            <Trash2 className="mr-2 size-4" /> Apagar resposta
          </Button>
        </div>
      </div>
    </details>
  );
}

/**
 * Área "Respostas da IA para estudar": guarda a resposta que a IA deu ao
 * prompt (colada pelo estudante) e lista por matéria para ler no app.
 * Fica logo abaixo da seção do prompt, na mesma tela Padrões.
 */
export function RespostasIA() {
  const respostas = useRespostasIA();

  // Vindo do passo 3 do fluxo do dia (#respostas-ia): rola até aqui.
  useEffect(() => {
    if (window.location.hash === "#respostas-ia") {
      document
        .getElementById("respostas-ia")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);
  const [formAberto, setFormAberto] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [materia, setMateria] = useState(MATERIAS_RESPOSTAS_IA[0] ?? "");
  const [texto, setTexto] = useState("");

  const grupos = agruparRespostasPorMateria(respostas);

  function guardar() {
    const resultado = guardarRespostaIA({ titulo, materia, texto });
    if (typeof resultado === "string") {
      toast.error(resultado);
      return;
    }
    setTitulo("");
    setTexto("");
    setFormAberto(false);
    toast.success("Resposta guardada! Ela fica aqui para o senhor ler e estudar.");
  }

  return (
    <section
      id="respostas-ia"
      className="no-print scroll-mt-4 space-y-3 rounded-xl border border-border bg-card p-4 shadow-card"
    >
      <div className="flex items-center gap-2">
        <BookOpen className="size-5 text-primary" />
        <h2 className="font-display text-base font-bold">Respostas da IA para estudar</h2>
      </div>
      <p className="text-xs text-muted-foreground">
        Copie o prompt acima, cole numa IA e traga a resposta de volta: guarde aqui e leia no
        aplicativo, por matéria, quando for estudar.
      </p>

      {!formAberto ? (
        <Button className="w-full" onClick={() => setFormAberto(true)}>
          <Plus className="mr-2 size-4" /> Guardar resposta da IA
        </Button>
      ) : (
        <div className="space-y-3 rounded-lg border border-border bg-secondary/40 p-3">
          <div className="space-y-2">
            <Label htmlFor="resposta-ia-titulo">Título</Label>
            <input
              id="resposta-ia-titulo"
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex.: Aula de crase — explicação da IA"
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resposta-ia-materia">Matéria</Label>
            <select
              id="resposta-ia-materia"
              value={materia}
              onChange={(e) => setMateria(e.target.value)}
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              {MATERIAS_RESPOSTAS_IA.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="resposta-ia-texto">Resposta da IA</Label>
            <Textarea
              id="resposta-ia-texto"
              rows={10}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Cole aqui a resposta completa que a IA deu…"
            />
          </div>

          <div className="flex gap-2">
            <Button className="flex-1" onClick={guardar}>
              Guardar resposta
            </Button>
            <Button variant="outline" onClick={() => setFormAberto(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      )}

      {respostas.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Nenhuma resposta guardada ainda. Quando a IA responder, toque em "Guardar resposta da IA"
          e cole o texto aqui.
        </p>
      ) : (
        <div className="space-y-4">
          {grupos.map((grupo) => (
            <div key={grupo.materia} className="space-y-2">
              <h3 className="text-sm font-bold">
                {grupo.materia}{" "}
                <span className="font-normal text-muted-foreground">
                  ({grupo.itens.length} {grupo.itens.length === 1 ? "resposta" : "respostas"})
                </span>
              </h3>
              <div className="space-y-2">
                {grupo.itens.map((resposta) => (
                  <CartaoRespostaIA key={resposta.id} resposta={resposta} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Fim das explicações da IA (passo 3 do fluxo): aponta a próxima parte. */}
      <ProximaParteDoFluxoHoje passoAtual={3} />
    </section>
  );
}
