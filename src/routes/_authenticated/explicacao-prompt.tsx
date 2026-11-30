import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_REVISAR } from "@/lib/navegacao";
import { BancaAtual } from "@/components/BancaAtual";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAcervo } from "@/lib/acervo";
import { todasAsMaterias, useEdital } from "@/lib/edital";
import { useBancaPrevista } from "@/lib/trilha";
import { PROMPT_MENTOR, opcoesAssunto, substituirAssunto } from "@/lib/prompt-mentor";
import {
  explicacaoDoAssunto,
  listarExplicacoes,
  salvarExplicacao,
} from "@/lib/explicacoes-prompt";

export const Route = createFileRoute("/_authenticated/explicacao-prompt")({
  head: () => ({
    meta: [
      { title: "Explicação prompt | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Você copiou o prompt em Padrões, a outra IA explicou o assunto, e cola a resposta aqui para guardar no acervo e ler depois.",
      },
      { property: "og:title", content: "Explicação prompt" },
      {
        property: "og:description",
        content:
          "Cole a resposta que a outra IA deu para o prompt do mentor e guarde no acervo, por assunto, para consultar depois.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExplicacaoPromptPage,
});

function formatarData(ts: number) {
  return new Date(ts).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function ExplicacaoPromptPage() {
  const { edital } = useEdital();
  const { acervo, atualizar } = useAcervo();
  const { banca, definida: bancaDefinida } = useBancaPrevista();
  const [materia, setMateria] = useState("Todas");
  const [assunto, setAssunto] = useState("");
  const [texto, setTexto] = useState("");
  const [expandido, setExpandido] = useState<string | null>(null);

  // Banca/cargo da chave: o concurso em estudo no edital.
  const bancaChave = edital.bancaAtiva ?? "";
  const cargoChave = edital.cargoAtivo ?? "";

  const MATERIAS = ["Todas", ...todasAsMaterias(edital)];
  const opcoes = useMemo(() => opcoesAssunto(edital, materia), [edital, materia]);
  const prompt = substituirAssunto(PROMPT_MENTOR, assunto);
  const salvas = useMemo(
    () => listarExplicacoes(acervo, bancaChave, cargoChave),
    [acervo, bancaChave, cargoChave],
  );

  const podeSalvar = assunto.trim().length > 0 && texto.trim().length > 0;

  function salvar() {
    if (!podeSalvar) return;
    const assuntoLimpo = assunto.trim();
    const jaExistia = explicacaoDoAssunto(acervo, assuntoLimpo, bancaChave, cargoChave);
    atualizar({
      explicacoesPrompt: salvarExplicacao(acervo, {
        assunto: assuntoLimpo,
        banca: bancaChave,
        cargo: cargoChave,
        texto,
      }).explicacoesPrompt,
    });
    toast.success(
      jaExistia
        ? `Explicação de ${assuntoLimpo} atualizada no acervo.`
        : `Explicação de ${assuntoLimpo} salva no acervo.`,
    );
    setTexto("");
  }

  return (
    <AppShell
      titulo="Explicação prompt"
      descricao="Você copiou o prompt em Padrões, a outra IA explicou o assunto, e cola a resposta aqui para guardar no acervo e ler depois."
    >
      <AbasGrupo abas={ABAS_REVISAR} />
      <BancaAtual banca={banca} definida={bancaDefinida} />

      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="space-y-2">
          <Label htmlFor="materia">Matéria do edital</Label>
          <select
            id="materia"
            value={materia}
            onChange={(e) => setMateria(e.target.value)}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {MATERIAS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="assunto-select">Assunto do edital</Label>
          <select
            id="assunto-select"
            value={opcoes.includes(assunto) ? assunto : ""}
            onChange={(e) => setAssunto(e.target.value)}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="" disabled>
              Escolher um assunto do edital…
            </option>
            {opcoes.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="assunto">Assunto</Label>
          <Input
            id="assunto"
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            placeholder="Escreva o assunto — ou escolha um acima"
          />
          <p className="text-xs text-muted-foreground">
            Escolher no seletor preenche este campo; você também pode escrever o assunto que
            quiser.
          </p>
        </div>

        <div className="space-y-2">
          <Label>Prompt (somente leitura)</Label>
          <div className="max-h-64 overflow-y-auto whitespace-pre-wrap rounded-lg border border-border bg-secondary/40 p-3 text-sm leading-relaxed">
            {prompt}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="resposta">Cole aqui a resposta que a IA deu</Label>
          <Textarea
            id="resposta"
            rows={8}
            value={texto}
            onChange={(e) => setTexto(e.target.value.slice(0, 40000))}
            placeholder="Cole aqui a explicação que a outra IA devolveu para o prompt acima…"
          />
        </div>

        <Button className="w-full" disabled={!podeSalvar} onClick={salvar}>
          Salvar no acervo
        </Button>
        <p className="text-xs text-muted-foreground">
          Sem chamadas de IA e sem créditos: a resposta fica guardada no seu aparelho, no acervo.
        </p>
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="size-4 text-primary" /> Explicações salvas
        </div>
        {salvas.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhuma explicação salva ainda. Cole a resposta da IA acima e salve.
          </p>
        ) : (
          <ul className="space-y-2">
            {salvas.map((e) => {
              const chave = `${e.assunto}|${e.banca}|${e.cargo}`;
              const aberto = expandido === chave;
              return (
                <li key={chave} className="rounded-lg border border-border/70 p-3">
                  <button
                    type="button"
                    onClick={() => setExpandido(aberto ? null : chave)}
                    className="flex w-full items-center justify-between gap-2 text-left"
                  >
                    <span>
                      <span className="block text-sm font-semibold">{e.assunto}</span>
                      <span className="text-xs text-muted-foreground">
                        {formatarData(e.atualizadaEm)}
                        {e.banca ? ` · ${e.banca}` : ""}
                        {e.cargo ? ` · ${e.cargo}` : ""}
                      </span>
                    </span>
                    {aberto ? (
                      <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                    )}
                  </button>
                  {aberto && (
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{e.texto}</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </AppShell>
  );
}
