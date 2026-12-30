import { useState } from "react";
import { ChevronDown, ChevronRight, Eye, EyeOff, Pencil, RotateCcw, Save, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  apagarPerguntaMae,
  chavePerguntaMae,
  modeloDaMateria,
  salvarPerguntaMae,
  usePerguntaMae,
  valoresConferidos,
} from "@/lib/pergunta-mae";

/**
 * Pergunta-mãe — leitura guiada, embaixo de cada artigo em todas as
 * matérias de lei (desenho aprovado pelo dono em 30/12/2026).
 * Faixa fechada; tocando abre o modelo da matéria com as
 * palavras-chave em amarelo (letra escura sobre fundo claro).
 * Editar salva na conta com selo "(alterado pelo senhor)";
 * restaurar volta o padrão; resgate esconde as respostas.
 * Sem modelo conferido: lacuna nomeada, campos em branco editáveis.
 * Tocar não chama IA nem gasta crédito — o modelo vem dos dados.
 */
export function PerguntaMaeArtigo({
  materia,
  lei,
  referencia,
}: {
  materia: string;
  lei: string;
  referencia: string;
}) {
  const [aberto, setAberto] = useState(false);
  const [editando, setEditando] = useState(false);
  const [resgate, setResgate] = useState(false);
  const [rascunho, setRascunho] = useState<Record<string, string>>({});
  const mapa = usePerguntaMae();

  const modelo = modeloDaMateria(materia);
  const conferidos = valoresConferidos(materia, lei, referencia);
  const chave = chavePerguntaMae(materia, lei, referencia);
  const alteracao = mapa[chave];
  const valores = alteracao?.valores ?? conferidos ?? {};
  const lacuna = !conferidos && !alteracao;

  const editar = () => {
    setRascunho({ ...valores });
    setEditando(true);
    setResgate(false);
  };
  const salvar = () => {
    const problema = salvarPerguntaMae(chave, rascunho);
    if (problema) {
      toast.error(problema);
      return;
    }
    setEditando(false);
    toast.success(`Palavras-chave do ${referencia} salvas na sua conta.`);
  };
  const restaurar = () => {
    if (!window.confirm(`Restaurar o padrão do ${referencia}? Sua alteração sai.`)) return;
    apagarPerguntaMae(chave);
    setEditando(false);
    toast.success(
      conferidos
        ? `Padrão do ${referencia} restaurado.`
        : `Alteração do ${referencia} apagada — voltou a lacuna.`,
    );
  };

  return (
    <div
      className="mt-2"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        aria-expanded={aberto}
        onClick={() => setAberto((v) => !v)}
        className="flex w-full items-center gap-1 rounded-lg border border-border/70 bg-secondary/60 px-2 py-1.5 text-left text-xs font-semibold"
      >
        {aberto ? <ChevronDown className="size-3.5" /> : <ChevronRight className="size-3.5" />}
        Pergunta-mãe — leitura guiada
        {alteracao && (
          <span className="font-normal text-muted-foreground">(alterado pelo senhor)</span>
        )}
      </button>

      {aberto && (
        <div className="mt-1 space-y-2 rounded-lg border border-border/70 p-2">
          <p className="text-xs font-semibold">{modelo.pergunta}</p>
          {lacuna && !editando && (
            <p className="text-[11px] italic text-muted-foreground">
              Pergunta-mãe ainda não montada para este artigo — toque em Editar palavras-chave e
              preencha com as suas palavras.
            </p>
          )}
          <div className="space-y-1.5">
            {modelo.campos.map((campo) => (
              <div key={campo.id} className="flex items-center gap-2">
                <span className="w-32 shrink-0 text-[11px] font-semibold text-muted-foreground">
                  {campo.rotulo}
                </span>
                {editando ? (
                  <Input
                    value={rascunho[campo.id] ?? ""}
                    onChange={(e) => setRascunho((r) => ({ ...r, [campo.id]: e.target.value }))}
                    placeholder={campo.rotulo}
                    aria-label={`${campo.rotulo} do ${referencia}`}
                    className="h-8 text-sm"
                  />
                ) : (
                  <span
                    className="flex-1 rounded-md px-2 py-1 text-sm font-semibold"
                    style={{ backgroundColor: "#fef9c3", color: "#713f12" }}
                  >
                    {resgate ? "••••••••" : valores[campo.id] || "—"}
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {editando ? (
              <>
                <Button size="sm" onClick={salvar}>
                  <Save className="mr-1 size-3.5" /> Salvar palavras-chave
                </Button>
                <Button size="sm" variant="outline" onClick={() => setEditando(false)}>
                  <X className="mr-1 size-3.5" /> Cancelar
                </Button>
              </>
            ) : (
              <>
                <Button size="sm" variant="outline" onClick={editar}>
                  <Pencil className="mr-1 size-3.5" /> Editar palavras-chave
                </Button>
                <Button size="sm" variant="outline" onClick={() => setResgate((v) => !v)}>
                  {resgate ? (
                    <>
                      <Eye className="mr-1 size-3.5" /> Mostrar respostas
                    </>
                  ) : (
                    <>
                      <EyeOff className="mr-1 size-3.5" /> Resgate sem olhar
                    </>
                  )}
                </Button>
              </>
            )}
            {alteracao && (
              <Button size="sm" variant="ghost" onClick={restaurar}>
                <RotateCcw className="mr-1 size-3.5" /> Restaurar padrão
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
