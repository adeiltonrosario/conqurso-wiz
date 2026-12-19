import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { MateriaEdital } from "@/lib/leitor-edital";

/**
 * Matérias deste cargo, expansíveis: tocar na matéria abre os tópicos
 * do edital dela (e fecha ao tocar de novo). Antes era só texto e
 * não abria (19/12/2026).
 */
export function MateriasCargo({ materias }: { materias: MateriaEdital[] }) {
  const [aberta, setAberta] = useState<string | null>(null);
  return (
    <div className="grid gap-1">
      <p className="font-bold">Matérias deste cargo</p>
      {materias.map((m) => {
        const expandida = aberta === m.id;
        return (
          <div key={m.id} className="rounded-lg border border-border">
            <button
              type="button"
              aria-expanded={expandida}
              onClick={() => setAberta(expandida ? null : m.id)}
              className="flex w-full items-center justify-between px-3 py-2 text-left text-sm"
            >
              <span>
                {expandida ? "▾" : "▸"} {m.nome} — {m.topicos.length} tópicos
                {m.grupo ? ` (${m.grupo})` : ""}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform ${expandida ? "rotate-180" : ""}`}
              />
            </button>
            {expandida &&
              (m.topicos.length > 0 ? (
                <ol className="grid gap-1 px-4 pb-3">
                  {m.topicos.map((topico) => (
                    <li
                      key={topico.id}
                      className={topico.nivel === 2 ? "ml-5 text-sm" : "text-sm"}
                    >
                      {topico.numero ? `${topico.numero} ` : ""}
                      {topico.titulo}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="px-4 pb-3 text-sm text-muted-foreground">
                  Sem tópicos lidos desta matéria no edital.
                </p>
              ))}
          </div>
        );
      })}
    </div>
  );
}
