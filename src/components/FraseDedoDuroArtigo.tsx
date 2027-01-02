import { useState } from "react";
import { Pencil, RotateCcw, Save, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  apagarFraseDedoDuro,
  chaveFraseDedoDuro,
  fraseConferida,
  salvarFraseDedoDuro,
  useFraseDedoDuro,
} from "@/lib/frase-dedo-duro";

/**
 * Frase do dedo-duro no cabeçalho de cada artigo, em todas as leis
 * (desenho aprovado pelo dono em 01/01/2027): faixa amarela sempre
 * visível ao lado de "Art. N" e das estrelas. Onde há frase
 * montada, ela aparece; onde não há, espaço reservado editável com
 * lacuna nomeada — nada inventado. Editar salva na conta com selo
 * "(alterado pelo senhor)"; restaurar volta o padrão sem
 * ressuscitar. Tocar na faixa nunca dispara a classificação
 * pessoal Top 7 do cartão, não chama IA nem gasta crédito.
 */
export function FraseDedoDuroArtigo({
  materia,
  lei,
  referencia,
  revogado = false,
  variante = "cabecalho",
}: {
  materia: string;
  lei: string;
  referencia: string;
  revogado?: boolean;
  /** "topo": faixa larga sempre visível acima da imagem do flashcard. */
  variante?: "cabecalho" | "topo";
}) {
  return (
    <FraseDedoDuroFaixa
      conferida={fraseConferida(materia, lei, referencia, revogado)}
      chave={chaveFraseDedoDuro(materia, lei, referencia)}
      rotulo={referencia}
      variante={variante}
    />
  );
}

/**
 * Faixa viva da frase do dedo-duro, reusada no cabeçalho do artigo
 * e no topo do flashcard com imagem: mesma chave, mesma alteração
 * do dono nos dois lugares.
 */
export function FraseDedoDuroFaixa({
  conferida,
  chave,
  rotulo,
  variante = "cabecalho",
}: {
  conferida: string | null;
  chave: string;
  rotulo: string;
  variante?: "cabecalho" | "topo";
}) {
  const referencia = rotulo;
  const [editando, setEditando] = useState(false);
  const [rascunho, setRascunho] = useState("");
  const mapa = useFraseDedoDuro();

  const alteracao = mapa[chave];
  const frase = alteracao?.frase ?? conferida;

  const editar = () => {
    setRascunho(frase ?? "");
    setEditando(true);
  };
  const salvar = () => {
    const problema = salvarFraseDedoDuro(chave, rascunho);
    if (problema) {
      toast.error(problema);
      return;
    }
    setEditando(false);
    toast.success(`Frase do dedo-duro do ${referencia} salva na sua conta.`);
  };
  const restaurar = () => {
    if (!window.confirm(`Restaurar o padrão do ${referencia}? Sua alteração sai.`)) return;
    apagarFraseDedoDuro(chave);
    setEditando(false);
    toast.success(
      conferida
        ? `Padrão do ${referencia} restaurado.`
        : `Alteração do ${referencia} apagada — voltou a lacuna.`,
    );
  };

  if (editando) {
    return (
      <span
        className="flex min-w-64 flex-1 flex-wrap items-center gap-1.5"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <Input
          value={rascunho}
          onChange={(e) => setRascunho(e.target.value)}
          placeholder="Nome do artigo + verbo + número como quantidade + detalhe"
          aria-label={`Frase do dedo-duro do ${referencia}`}
          className="h-8 min-w-48 flex-1 text-sm"
          autoFocus
        />
        <Button size="sm" onClick={salvar}>
          <Save className="mr-1 size-3.5" /> Salvar frase
        </Button>
        <Button size="sm" variant="outline" onClick={() => setEditando(false)}>
          <X className="mr-1 size-3.5" /> Cancelar
        </Button>
        {alteracao && (
          <Button size="sm" variant="ghost" onClick={restaurar}>
            <RotateCcw className="mr-1 size-3.5" /> Restaurar padrão
          </Button>
        )}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        editar();
      }}
      title={
        frase
          ? "Frase do dedo-duro — tocar para alterar"
          : "Espaço reservado para a frase do dedo-duro desta lei"
      }
      className={
        variante === "topo"
          ? frase
            ? "block w-full rounded-t-2xl border-b border-yellow-400 px-3 py-2.5 text-center text-sm font-bold"
            : "block w-full rounded-t-2xl border-b border-dashed border-border px-3 py-2.5 text-center text-sm italic text-muted-foreground"
          : frase
            ? "inline-flex items-center gap-1 rounded-full border border-yellow-400 px-2.5 py-1 text-left text-xs font-bold"
            : "inline-flex items-center gap-1 rounded-full border border-dashed border-border px-2.5 py-1 text-left text-xs italic text-muted-foreground"
      }
      style={frase ? { backgroundColor: "#fef9c3", color: "#713f12" } : undefined}
    >
      <span>
        👉 {frase ?? "Frase do dedo-duro ainda não montada — tocar para escrever"}
        {alteracao && <span className="font-normal"> (alterado pelo senhor)</span>}
      </span>
      <Pencil className="size-3 shrink-0 opacity-60" aria-hidden />
    </button>
  );
}
