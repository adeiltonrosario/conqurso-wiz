/**
 * Alerta do erro — pedido do dono, 14/12/2026.
 *
 * Depois de responder a questão e dizer o motivo do erro, a informação
 * aparece ACIMA da questão como alerta para ele lembrar, quando a
 * questão reaparecer (variantes do par, fixação de 3 dias, revisão):
 * "⚠️ Da última vez: [peladinha]. Olhe aqui: [onde olhar]."
 * Letra escura sobre fundo claro (padrão coach dele: #713f12/#fef9c3).
 * Salvo na nuvem da conta (chave "alertas-erro"), editável e apagável.
 */
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  apagarAlertaErro,
  salvarAlertaErro,
  textoAlertaErro,
  useAlertasErro,
} from "@/lib/alertas-erro";

function FormularioAlerta({
  chave,
  peladinhaInicial,
  ondeOlharInicial,
  onFechar,
}: {
  chave: string;
  peladinhaInicial: string;
  ondeOlharInicial: string;
  onFechar: () => void;
}) {
  const [peladinha, setPeladinha] = useState(peladinhaInicial);
  const [ondeOlhar, setOndeOlhar] = useState(ondeOlharInicial);

  function salvar() {
    const problema = salvarAlertaErro(chave, peladinha, ondeOlhar);
    if (problema) {
      toast.error(problema);
      return;
    }
    onFechar();
    toast.success("Alerta salvo na nuvem — aparece acima da questão quando ela voltar.");
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">
        Qual foi a peladinha da questão que você errou? Onde você deveria ter olhado?
      </p>
      <label className="block text-xs font-semibold text-muted-foreground">
        Qual foi a peladinha?
        <Textarea
          rows={2}
          value={peladinha}
          maxLength={500}
          onChange={(e) => setPeladinha(e.target.value.slice(0, 500))}
          placeholder="Ex.: confundi a tese do autor com a ideia que ele derruba"
          className="mt-1 text-sm font-normal text-foreground"
        />
      </label>
      <label className="block text-xs font-semibold text-muted-foreground">
        Onde você deveria ter olhado?
        <Textarea
          rows={2}
          value={ondeOlhar}
          maxLength={500}
          onChange={(e) => setOndeOlhar(e.target.value.slice(0, 500))}
          placeholder="Ex.: na conclusão do texto, depois do 'mas'"
          className="mt-1 text-sm font-normal text-foreground"
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={salvar}>
          Salvar alerta
        </Button>
        <Button size="sm" variant="ghost" onClick={onFechar}>
          Cancelar
        </Button>
      </div>
    </div>
  );
}

/**
 * O alerta acima da questão. Só aparece quando já existe alerta salvo
 * para esta questão (ou outra versão do mesmo par). Editável/apagável.
 */
export function AlertaErroAcima({ chave }: { chave: string }) {
  const alertas = useAlertasErro();
  const alerta = alertas[chave];
  const texto = textoAlertaErro(alerta);
  const [editando, setEditando] = useState(false);

  if (!texto || !alerta) return null;

  return (
    <div className="mb-3 rounded-lg border border-[#713f12]/30 bg-[#fef9c3] p-3 text-sm leading-relaxed text-[#713f12]">
      {editando ? (
        <FormularioAlerta
          chave={chave}
          peladinhaInicial={alerta.peladinha}
          ondeOlharInicial={alerta.ondeOlhar}
          onFechar={() => setEditando(false)}
        />
      ) : (
        <>
          <p className="font-semibold">{texto}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              className="h-7 px-2 text-xs"
              onClick={() => setEditando(true)}
            >
              Editar alerta
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-7 px-2 text-xs"
              onClick={() => {
                if (!window.confirm("Apagar o alerta desta questão?")) return;
                apagarAlertaErro(chave);
                toast.success("Alerta apagado.");
              }}
            >
              Apagar alerta
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Campo curto depois de responder: ao errar, abre direto; ao acertar,
 * fica um botão para anotar se quiser. Com alerta já salvo, não repete
 * o formulário (editar é no alerta acima da questão).
 */
export function AnotarAlertaErro({
  chave,
  errou,
}: {
  chave: string;
  errou: boolean;
}) {
  const alertas = useAlertasErro();
  // Errou: o formulário já vem aberto. Acertou: abre só se ele tocar.
  const [aberto, setAberto] = useState(errou);

  if (alertas[chave]) return null;

  if (!aberto) {
    return (
      <Button
        size="sm"
        variant="outline"
        className="mt-3 h-7 px-2 text-xs"
        onClick={() => setAberto(true)}
      >
        Anotar a peladinha para lembrar
      </Button>
    );
  }

  return (
    <div className="mt-3 rounded-lg border border-dashed border-border p-3">
      <FormularioAlerta
        chave={chave}
        peladinhaInicial=""
        ondeOlharInicial=""
        onFechar={() => setAberto(false)}
      />
    </div>
  );
}
