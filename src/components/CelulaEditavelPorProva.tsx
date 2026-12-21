import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  apagarEdicaoPorProva,
  chaveEdicaoPorProva,
  salvarEdicaoPorProva,
  type CampoPorProva,
  type EdicaoPorProva,
} from "@/lib/edicoes-por-prova";

/**
 * Célula editável da tabela "Por prova" — pedido do dono,
 * 20/12/2026: alterar e salvar o conteúdo da coluna. O texto dele
 * tem prioridade sobre o automático e fica salvo na nuvem da conta
 * (qualquer aparelho); apagar volta o conteúdo original.
 */
export function CelulaEditavelPorProva({
  chaveLinha,
  campo,
  rotulo,
  textoOriginal,
  edicao,
  children,
}: {
  chaveLinha: string;
  campo: CampoPorProva;
  /** Nome da coluna, para o botão e o campo dizerem o que editam. */
  rotulo: string;
  /** Conteúdo automático em texto puro (pré-preenche a edição). */
  textoOriginal: string | null;
  edicao: EdicaoPorProva | undefined;
  /** Exibição rica do conteúdo automático (artigo com ★ etc.). */
  children?: ReactNode;
}) {
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState("");
  const chave = chaveEdicaoPorProva(chaveLinha, campo);

  function abrir() {
    setTexto(edicao?.texto ?? textoOriginal ?? "");
    setEditando(true);
  }

  function salvar() {
    const problema = salvarEdicaoPorProva(chave, texto);
    if (problema) {
      toast.error(problema);
      return;
    }
    setEditando(false);
    toast.success("Conteúdo salvo na nuvem — fica na sua conta, em qualquer aparelho.");
  }

  function apagar() {
    if (!window.confirm(`Apagar a sua alteração de "${rotulo}" e voltar o conteúdo original?`))
      return;
    if (!apagarEdicaoPorProva(chave)) {
      toast.error("Armazenamento do aparelho cheio — não apagou.");
      return;
    }
    setEditando(false);
    toast.success("Alteração apagada — voltou o conteúdo original.");
  }

  if (editando) {
    return (
      <span className="block space-y-1.5">
        <Textarea
          rows={4}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={`Escreva o conteúdo de ${rotulo}…`}
          aria-label={`Conteúdo de ${rotulo}`}
          className="text-xs"
        />
        <span className="flex flex-wrap gap-1.5">
          <Button size="sm" className="h-7 px-2 text-xs" onClick={salvar}>
            Salvar
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-7 px-2 text-xs"
            onClick={() => setEditando(false)}
          >
            Cancelar
          </Button>
          {edicao && (
            <Button size="sm" variant="outline" className="h-7 px-2 text-xs" onClick={apagar}>
              Apagar alteração
            </Button>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="block">
      {edicao ? (
        <>
          <span className="block whitespace-pre-wrap">{edicao.texto}</span>
          <span className="block text-[11px] text-muted-foreground">(alterado pelo senhor)</span>
        </>
      ) : children ? (
        children
      ) : textoOriginal ? (
        <span className="block whitespace-pre-wrap">{textoOriginal}</span>
      ) : (
        "—"
      )}
      <Button size="sm" variant="outline" className="mt-1 h-7 px-2 text-xs" onClick={abrir}>
        Editar
      </Button>
    </span>
  );
}
