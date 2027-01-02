import { useState } from "react";
import { Pencil, RotateCcw, Save, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  apagarFraseDedoDuro,
  salvarFraseDedoDuro,
  useFraseDedoDuro,
} from "@/lib/frase-dedo-duro";
import {
  chaveDedoDuroAssunto,
  dedoDuroAssuntoConferido,
} from "@/lib/frase-dedo-duro-basicas";

/**
 * Áreas básicas no espelho das Leis (desenho aprovado pelo dono em
 * 02/01/2027): na lei, o artigo tem incisos; na básica, o assunto
 * tem "Dicas do assunto" — a lista completa das sub-regras que a
 * banca troca, uma por linha, embaixo da faixa amarela sempre
 * visível com a frase do dedo-duro. Editável com selo "(alterado
 * pelo senhor)", restaurar padrão sem ressuscitar, lacuna nomeada
 * onde não há frase/dica montada. Tocar nunca chama IA, não gasta
 * crédito e não dispara a classificação pessoal Top 7 do cartão.
 */
export function FraseDedoDuroAssunto({
  banca,
  materia,
  assunto,
}: {
  banca: string;
  materia: string;
  assunto: string;
}) {
  const [editando, setEditando] = useState<"frase" | "dicas" | null>(null);
  const [rascunho, setRascunho] = useState("");
  const mapa = useFraseDedoDuro();

  const conferido = dedoDuroAssuntoConferido(banca, materia, assunto);
  const chaveFrase = chaveDedoDuroAssunto(banca, materia, assunto, "frase");
  const chaveDicas = chaveDedoDuroAssunto(banca, materia, assunto, "dicas");
  const altFrase = mapa[chaveFrase];
  const altDicas = mapa[chaveDicas];
  const frase = altFrase?.frase ?? conferido?.frase ?? null;
  const dicas = altDicas
    ? altDicas.frase.split("\n").map((d) => d.trim()).filter(Boolean)
    : (conferido?.dicas ?? null);

  const salvar = (parte: "frase" | "dicas") => {
    const problema = salvarFraseDedoDuro(parte === "frase" ? chaveFrase : chaveDicas, rascunho);
    if (problema) {
      toast.error(problema);
      return;
    }
    setEditando(null);
    toast.success(
      parte === "frase"
        ? `Frase do dedo-duro de ${assunto} salva na sua conta.`
        : `Dicas de ${assunto} salvas na sua conta.`,
    );
  };
  const restaurar = (parte: "frase" | "dicas") => {
    if (!window.confirm(`Restaurar o padrão de ${assunto}? Sua alteração sai.`)) return;
    apagarFraseDedoDuro(parte === "frase" ? chaveFrase : chaveDicas);
    setEditando(null);
    toast.success(`Padrão de ${assunto} restaurado.`);
  };
  const parar = (e: React.SyntheticEvent) => e.stopPropagation();

  return (
    <span className="mt-1.5 block space-y-1.5" onClick={parar} onKeyDown={parar}>
      {editando === "frase" ? (
        <span className="flex flex-wrap items-center gap-1.5">
          <Input
            value={rascunho}
            onChange={(e) => setRascunho(e.target.value)}
            placeholder="Nome do assunto + verbo + número como quantidade + detalhe"
            aria-label={`Frase do dedo-duro de ${assunto}`}
            className="h-8 min-w-48 flex-1 text-sm"
            autoFocus
          />
          <Button size="sm" onClick={() => salvar("frase")}>
            <Save className="mr-1 size-3.5" /> Salvar frase
          </Button>
          <Button size="sm" variant="outline" onClick={() => setEditando(null)}>
            <X className="mr-1 size-3.5" /> Cancelar
          </Button>
          {altFrase && (
            <Button size="sm" variant="ghost" onClick={() => restaurar("frase")}>
              <RotateCcw className="mr-1 size-3.5" /> Restaurar padrão
            </Button>
          )}
        </span>
      ) : (
        <button
          type="button"
          onClick={() => {
            setRascunho(frase ?? "");
            setEditando("frase");
          }}
          title="Frase do dedo-duro do assunto — tocar para alterar"
          className={
            frase
              ? "block w-full rounded-lg border border-yellow-400 px-2.5 py-1.5 text-left text-xs font-bold"
              : "block w-full rounded-lg border border-dashed border-border px-2.5 py-1.5 text-left text-xs italic text-muted-foreground"
          }
          style={frase ? { backgroundColor: "#fef9c3", color: "#713f12" } : undefined}
        >
          👉 {frase ?? "Frase do dedo-duro ainda não montada — tocar para escrever"}
          {altFrase && <span className="font-normal"> (alterado pelo senhor)</span>}
          <Pencil className="ml-1 inline size-3 opacity-60" aria-hidden />
        </button>
      )}

      <span className="block">
        <span className="flex flex-wrap items-center gap-1.5">
          <strong className="text-xs">Dicas do assunto</strong>
          {altDicas && <span className="text-xs text-muted-foreground">(alterado pelo senhor)</span>}
          {editando !== "dicas" && (
            <button
              type="button"
              onClick={() => {
                setRascunho((dicas ?? []).join("\n"));
                setEditando("dicas");
              }}
              className="text-xs text-muted-foreground underline"
            >
              <Pencil className="mr-0.5 inline size-3" aria-hidden />
              Editar dicas
            </button>
          )}
          {altDicas && editando !== "dicas" && (
            <button
              type="button"
              onClick={() => restaurar("dicas")}
              className="text-xs text-muted-foreground underline"
            >
              <RotateCcw className="mr-0.5 inline size-3" aria-hidden />
              Restaurar padrão
            </button>
          )}
        </span>
        {editando === "dicas" ? (
          <span className="mt-1 block space-y-1.5">
            <Textarea
              rows={5}
              value={rascunho}
              onChange={(e) => setRascunho(e.target.value)}
              placeholder={"Uma dica por linha"}
              aria-label={`Dicas do assunto ${assunto}`}
              className="text-sm"
              autoFocus
            />
            <span className="flex flex-wrap gap-1.5">
              <Button size="sm" onClick={() => salvar("dicas")}>
                <Save className="mr-1 size-3.5" /> Salvar dicas
              </Button>
              <Button size="sm" variant="outline" onClick={() => setEditando(null)}>
                <X className="mr-1 size-3.5" /> Cancelar
              </Button>
            </span>
          </span>
        ) : dicas && dicas.length > 0 ? (
          <span className="mt-0.5 block space-y-0.5 text-xs">
            {dicas.map((dica) => (
              <span key={dica} className="block">
                • {dica}
              </span>
            ))}
          </span>
        ) : (
          <span className="mt-0.5 block text-xs italic text-muted-foreground">
            Dicas do assunto ainda não montadas — tocar em Editar dicas para escrever.
          </span>
        )}
      </span>
    </span>
  );
}
