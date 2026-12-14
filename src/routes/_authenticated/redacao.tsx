import { createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Check, ChevronDown, Loader2, Pencil, Scale } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AulaEsqueletoUniversal } from "@/components/AulaEsqueletoUniversal";
import { Marcado, LegendaCores } from "@/components/Marcado";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CampoFormatado } from "@/components/CampoFormatado";
import { Label } from "@/components/ui/label";
import {
  gerarEstudoDeCasoLocal,
  gerarRedacaoLocal,
  marcarConectivos,
  modelosDoTipo,
  type RedacaoLocal,
  type TipoTexto,
} from "@/lib/redacao-local";
import {
  CHECKLIST_ENTREGA,
  CONTEXTO_PROVAS,
  EXEMPLO_CASO,
  EXEMPLO_REDACAO,
  EXEMPLOS_ESQUELETO_UNIVERSAL,
  MODELOS_ROUPA_DE_TRIBUNAL,
  destacarComandos,
  type ExemploRedacao,
  GUIA_CONCLUSAO,
  GUIA_DESENVOLVIMENTO,
  GUIA_INTRODUCAO,
  METODO_ESTUDO_DE_CASO,
} from "@/lib/guias-redacao";

export const Route = createFileRoute("/_authenticated/redacao")({
  head: () => ({
    meta: [
      { title: "Criação de redação | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Monte uma redação dissertativa-argumentativa de até 35 linhas a partir de um tema ou estudo de caso, com guia de como fazer, exemplo resolvido e conectivos destacados por cores.",
      },
      { property: "og:title", content: "Criação de redação" },
      {
        property: "og:description",
        content:
          "Introdução, desenvolvimento e conclusão com conectivos grifados e contador de linhas.",
      },
    ],
  }),
  component: RedacaoPage,
});

function estimarLinhas(r: { introducao: string; desenvolvimento: string[]; conclusao: string }) {
  const texto = [r.introducao, ...r.desenvolvimento, r.conclusao]
    .join(" ")
    .replace(/\{\{(negrito|azul|vermelho|amarelo)\|([^}]*)\}\}/g, "$2");
  return Math.min(35, Math.max(1, Math.ceil(texto.length / 90)));
}

function BlocoEditavel({
  titulo,
  paragrafos,
  onChange,
}: {
  titulo: string;
  paragrafos: string[];
  onChange: (paragrafos: string[]) => void;
}) {
  return (
    <section className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{titulo}</h2>
      <div className="space-y-3">
        {paragrafos.map((p, i) => (
          <CampoFormatado
            key={i}
            value={p}
            maxLength={2000}
            onChange={(v) => {
              const proximo = [...paragrafos];
              proximo[i] = v.slice(0, 2000);
              onChange(proximo);
            }}
            rows={Math.max(3, Math.ceil(p.length / 80))}
            className="paper-sheet min-h-[80px] resize-y text-[15px] leading-relaxed"
          />
        ))}
      </div>
    </section>
  );
}

/** Cartão de guia que fica acima de cada bloco do esboço. */
function GuiaBloco({ titulo, itens }: { titulo: string; itens: string[] }) {
  return (
    <div className="rounded-lg border border-border bg-secondary px-3 py-2">
      <p className="text-xs font-bold text-primary">{titulo}</p>
      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-muted-foreground">
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Seção que abre e fecha, para os guias e exemplos não alongarem a tela. */
function SecaoDobravel({ titulo, children }: { titulo: string; children: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  return (
    <section className="rounded-xl border border-border bg-card p-4 shadow-card">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        className="flex w-full items-center justify-between gap-2 text-left"
      >
        <h2 className="text-sm font-bold">{titulo}</h2>
        <ChevronDown
          className={`size-4 shrink-0 transition-transform ${aberto ? "rotate-180" : ""}`}
        />
      </button>
      {aberto && <div className="mt-3 space-y-3">{children}</div>}
    </section>
  );
}

/** Checklist interativo antes de entregar a resposta. */
function ChecklistEntrega() {
  const [marcados, setMarcados] = useState<boolean[]>(() =>
    CHECKLIST_ENTREGA.itens.map(() => false),
  );
  return (
    <section className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {CHECKLIST_ENTREGA.titulo}
      </h2>
      <div className="space-y-2">
        {CHECKLIST_ENTREGA.itens.map((item, i) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              const proximo = [...marcados];
              proximo[i] = !proximo[i];
              setMarcados(proximo);
            }}
            className="flex w-full items-start gap-2 rounded-lg border border-border px-3 py-2 text-left text-sm"
          >
            <span
              className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded border ${
                marcados[i] ? "border-primary bg-primary text-primary-foreground" : "border-border"
              }`}
            >
              {marcados[i] && <Check className="size-3" />}
            </span>
            <span className={marcados[i] ? "text-muted-foreground line-through" : ""}>{item}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/** Exemplo resolvido de redação, com o comentário de cada parte. */
function ExemploRedacaoConteudo({ exemplo = EXEMPLO_REDACAO }: { exemplo?: ExemploRedacao }) {
  const partes: { parte: string; paragrafos: string[] }[] = [
    { parte: "Introdução", paragrafos: [exemplo.introducao] },
    { parte: "Desenvolvimento", paragrafos: exemplo.desenvolvimento },
    { parte: "Conclusão", paragrafos: [exemplo.conclusao] },
  ];
  return (
    <div className="space-y-3">
      <p className="text-sm">
        <span className="font-bold">Tema: </span>
        {exemplo.tema}
      </p>
      {partes.map(({ parte, paragrafos }) => {
        const comentario = exemplo.comentarios.find((c) => c.parte === parte);
        return (
          <div key={parte} className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {parte}
            </h3>
            {paragrafos.map((p, i) => (
              <p key={i} className="text-[15px] leading-relaxed">
                <Marcado texto={marcarConectivos(destacarComandos(p))} />
              </p>
            ))}
            {comentario && (
              <p className="rounded-md bg-secondary px-3 py-2 text-xs text-muted-foreground">
                <strong>Por que funciona:</strong>{" "}
                <Marcado texto={destacarComandos(comentario.texto)} />
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Seção do estudo de caso: como cada prova cobra, o método e o caso resolvido. */
function EstudoDeCasoConteudo() {
  return (
    <div className="space-y-3">
      {CONTEXTO_PROVAS.map((c) => (
        <p key={c.prova} className="text-sm">
          <span className="font-bold">{c.prova}: </span>
          {c.texto}
        </p>
      ))}
      <ol className="space-y-2">
        {METODO_ESTUDO_DE_CASO.map((p) => (
          <li key={p.passo} className="rounded-lg border border-border px-3 py-2">
            <p className="text-sm font-bold">{p.passo}</p>
            <p className="text-sm text-muted-foreground">{p.texto}</p>
          </li>
        ))}
      </ol>
      <div className="space-y-2 rounded-lg border border-border bg-secondary p-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Caso resolvido de exemplo
        </h3>
        <p className="text-sm">
          <span className="font-bold">Caso: </span>
          {EXEMPLO_CASO.caso}
        </p>
        <p className="text-sm">
          <span className="font-bold">Pergunta: </span>
          {EXEMPLO_CASO.pergunta}
        </p>
        <p className="text-sm">
          <span className="font-bold">Resposta: </span>
          {EXEMPLO_CASO.resposta}
        </p>
        <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
          {EXEMPLO_CASO.analise.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function RedacaoPage() {
  const [tipo, setTipo] = useState<TipoTexto>("redacao");
  const [tema, setTema] = useState("");
  const [modelo, setModelo] = useState(modelosDoTipo("redacao")[0]!);
  const [redacao, setRedacao] = useState<(RedacaoLocal & { linhas: number }) | null>(null);
  const ehCaso = tipo === "estudo-de-caso";
  const modelos = modelosDoTipo(tipo);

  function trocarTipo(novoTipo: TipoTexto) {
    setTipo(novoTipo);
    setModelo(modelosDoTipo(novoTipo)[0]!);
    setRedacao(null);
  }

  const mutation = useMutation({
    mutationFn: async () =>
      ehCaso ? gerarEstudoDeCasoLocal(tema) : gerarRedacaoLocal(tema, modelo),
    onSuccess: (r) => {
      setRedacao({ ...r, linhas: estimarLinhas(r) });
      toast.success(
        ehCaso
          ? "Estrutura do estudo de caso montada. Edite os parágrafos como quiser."
          : "Estrutura de redação montada. Edite os parágrafos como quiser.",
      );
    },
  });

  function atualizarBloco(campo: keyof RedacaoLocal, valor: string | string[]) {
    setRedacao((atual) => {
      if (!atual) return atual;
      const proximo = { ...atual, [campo]: valor };
      return { ...proximo, linhas: estimarLinhas(proximo) };
    });
  }

  return (
    <AppShell
      titulo="Criação de redação"
      descricao="Troque entre redação e estudo de caso: modelo de estrutura, guia de como fazer e até 35 linhas com conectivos grifados."
    >
      {!ehCaso && <AulaEsqueletoUniversal />}

      <section className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex gap-2 rounded-lg border border-border p-1">
          <button
            type="button"
            onClick={() => trocarTipo("redacao")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              !ehCaso
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary"
            }`}
          >
            <Pencil className="size-4" /> Redação
          </button>
          <button
            type="button"
            onClick={() => trocarTipo("estudo-de-caso")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              ehCaso
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary"
            }`}
          >
            <Scale className="size-4" /> Estudo de caso
          </button>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tema">{ehCaso ? "Estudo de caso" : "Tema da redação"}</Label>
          <Textarea
            id="tema"
            value={tema}
            onChange={(e) => setTema(e.target.value.slice(0, 2000))}
            rows={4}
            placeholder={
              ehCaso
                ? "Ex.: Servidor que se ausentou do serviço sem autorização prévia. Constitui falta disciplinar?"
                : "Ex.: O aumento do uso de drogas entre jovens."
            }
          />
        </div>

        <div className="space-y-2">
          <Label>{ehCaso ? "Modelo do estudo de caso" : "Modelo de redação"}</Label>
          <div className="grid gap-2">
            {modelos.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModelo(m)}
                className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                  modelo === m
                    ? "border-primary bg-secondary font-semibold text-primary"
                    : "border-border text-muted-foreground"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {ehCaso && (
          <ol className="space-y-2">
            {METODO_ESTUDO_DE_CASO.map((passo) => (
              <li key={passo.passo} className="rounded-lg border border-border px-3 py-2">
                <p className="text-sm font-bold">{passo.passo}</p>
                <p className="text-sm text-muted-foreground">{passo.texto}</p>
              </li>
            ))}
          </ol>
        )}

        <Button
          className="w-full"
          disabled={tema.trim().length < 5 || mutation.isPending}
          onClick={() => mutation.mutate()}
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" /> Montando…
            </>
          ) : (
            <>
              <Pencil className="mr-2 size-4" />{" "}
              {ehCaso ? "Montar estudo de caso" : "Montar redação"}
            </>
          )}
        </Button>
        <LegendaCores />
      </section>

      {!ehCaso && (
        <SecaoDobravel titulo="Esqueleto universal — os dois exemplos completos">
          <div className="space-y-3">
            {EXEMPLOS_ESQUELETO_UNIVERSAL.map((exemplo) => (
              <div
                key={exemplo.tema}
                className="rounded-lg border border-border bg-secondary/40 p-3"
              >
                <ExemploRedacaoConteudo exemplo={exemplo} />
              </div>
            ))}
          </div>
        </SecaoDobravel>
      )}

      {!ehCaso && (
        <SecaoDobravel titulo="Roupa de tribunal — os 3 exemplos completos">
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Mesmo esqueleto, roupa de tribunal: os comandos em negrito ficam nos mesmos lugares.
            </p>
            {MODELOS_ROUPA_DE_TRIBUNAL.map((modelo) => (
              <div
                key={modelo.titulo}
                className="rounded-lg border border-border bg-secondary/40 p-3"
              >
                <p className="mb-2 text-sm font-bold">{modelo.titulo}</p>
                <ExemploRedacaoConteudo exemplo={modelo.exemplo} />
              </div>
            ))}
          </div>
        </SecaoDobravel>
      )}

      {!ehCaso && (
        <SecaoDobravel titulo="Exemplo resolvido de redação">
          <ExemploRedacaoConteudo />
        </SecaoDobravel>
      )}

      {redacao && (
        <>
          <div className="flex items-center justify-between rounded-xl border border-border bg-secondary px-4 py-3">
            <h2 className="font-display text-sm font-bold">{redacao.titulo}</h2>
            <span className="text-xs font-semibold text-primary">{redacao.linhas}/35 linhas</span>
          </div>

          {!ehCaso && <GuiaBloco titulo={GUIA_INTRODUCAO.titulo} itens={GUIA_INTRODUCAO.itens} />}

          <BlocoEditavel
            titulo={ehCaso ? "Fatos e questão jurídica" : "Introdução"}
            paragrafos={[redacao.introducao]}
            onChange={(v) => atualizarBloco("introducao", v[0] ?? "")}
          />

          {!ehCaso && (
            <GuiaBloco titulo={GUIA_DESENVOLVIMENTO.titulo} itens={GUIA_DESENVOLVIMENTO.itens} />
          )}

          <BlocoEditavel
            titulo={ehCaso ? "Aplicação do artigo aos fatos" : "Desenvolvimento"}
            paragrafos={redacao.desenvolvimento}
            onChange={(v) => atualizarBloco("desenvolvimento", v)}
          />

          {!ehCaso && <GuiaBloco titulo={GUIA_CONCLUSAO.titulo} itens={GUIA_CONCLUSAO.itens} />}

          <BlocoEditavel
            titulo={ehCaso ? "Resposta direta" : "Conclusão"}
            paragrafos={[redacao.conclusao]}
            onChange={(v) => atualizarBloco("conclusao", v[0] ?? "")}
          />

          <p className="text-xs text-muted-foreground">
            Estrutura montada no aplicativo, sem IA. Os parágrafos acima são editáveis: selecione um
            trecho e use os botões de negrito e realce (amarelo, vermelho, azul).
          </p>

          <ChecklistEntrega />
        </>
      )}

      {ehCaso && (
        <SecaoDobravel titulo="Como fazer um estudo de caso">
          <EstudoDeCasoConteudo />
        </SecaoDobravel>
      )}
    </AppShell>
  );
}
