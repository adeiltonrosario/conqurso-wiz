/**
 * Área "Por prova" colapsada por padrão (pedido do dono, 02/01/2027):
 * a tabela poluía a visualização da frase do dedo-duro. Fechada mostra
 * só o título com a contagem e a seta; o usuário toca, abre no lugar,
 * toca de novo e fecha. Mesmo esboço em leis, áreas básicas e todas
 * as bancas/cargos. Conteúdo intacto (continua montado, só oculto),
 * editar/salvar dentro da tabela segue funcionando quando aberta e
 * tocar nunca chama IA.
 */
import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export function PorProvaColapsavel({
  total,
  children,
}: {
  /** Quantidade de questões/linhas da tabela, mostrada fechada. */
  total: number;
  children: ReactNode;
}) {
  const [aberta, setAberta] = useState(false);
  return (
    <span className="block">
      <button
        type="button"
        aria-expanded={aberta}
        aria-label={aberta ? "Fechar a área Por prova" : "Abrir a área Por prova"}
        onClick={() => setAberta((v) => !v)}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2 text-left font-bold text-foreground"
      >
        <span>
          Por prova{" "}
          <span className="text-sm font-semibold text-muted-foreground">
            ({total} {total === 1 ? "questão" : "questões"})
          </span>
        </span>
        <ChevronDown
          aria-hidden
          className={`size-5 shrink-0 transition-transform ${aberta ? "rotate-180" : ""}`}
        />
      </button>
      <span hidden={!aberta} className={aberta ? "mt-2 block" : "hidden"}>
        {children}
      </span>
    </span>
  );
}
