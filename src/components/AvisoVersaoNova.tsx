import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { haVersaoNova } from "@/lib/versao-app";

/**
 * Aviso de versão nova — quando o servidor já serve outra build e o
 * aparelho ainda roda a velha (o caso do diagnóstico de 09/12/2026: o
 * conteúdo do dia mudou entre carregamentos porque a primeira carga
 * era o pacote velho em cache). Mostra "Nova versão disponível —
 * recarregar", com o botão que recarrega a página. Sem rede ou sem
 * build.json, não aparece nada. Checa ao abrir e quando a aba volta a
 * ficar visível (é quando uma aba aberta há dias percebe a versão nova).
 */
export function AvisoVersaoNova() {
  const [novaVersao, setNovaVersao] = useState(false);
  const verificar = useCallback(async () => {
    if (await haVersaoNova()) setNovaVersao(true);
  }, []);

  useEffect(() => {
    void verificar();
    const aoVoltar = () => {
      if (document.visibilityState === "visible") void verificar();
    };
    document.addEventListener("visibilitychange", aoVoltar);
    return () => document.removeEventListener("visibilitychange", aoVoltar);
  }, [verificar]);

  if (!novaVersao) return null;

  return (
    <div
      role="alert"
      className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-accent bg-accent/10 p-3"
    >
      <p className="text-sm font-semibold">Nova versão disponível — recarregar</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
      >
        <RefreshCw className="size-4" /> Recarregar
      </button>
    </div>
  );
}
