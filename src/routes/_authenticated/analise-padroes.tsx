import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Image as ImageIcon,
  Loader2,
  Printer,
  Trash2,
  TriangleAlert,
  UploadCloud,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { AbasGrupo } from "@/components/AbasGrupo";
import { ABAS_TREINAR } from "@/lib/navegacao";
import { FiltroConcurso } from "@/components/FiltroConcurso";
import { Marcado, LegendaCores } from "@/components/Marcado";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ehDoEdital, todasAsMaterias, useEdital } from "@/lib/edital";
import { corrigirAssuntoMisturado } from "@/lib/assunto-canonico";
import type { PadraoAnalise } from "@/lib/ai.functions";
import { analisarPadroesLocal } from "@/lib/padroes-local";
import {
  PROMPT_AULA_APROFUNDADA,
  PROMPT_DIREITO_LINHA_POR_LINHA,
  PROMPT_IMAGEM_ARTIGO_SIMPLES,
  PROMPT_IMAGEM_ARTIGO_INCISOS,
  PROMPT_LEGISLACAO_INTERNA,
  PROMPT_LEITURA_RESUMIDA_CAPITULO,
  PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES,
  PROMPT_MATEMATICA_CONCEITO_PURO,
  PROMPT_MATEMATICA_TECELA,
  PROMPT_MENTOR,
  PRD_PADRAO_UNICO,
  montarTextoParaCopiar,
  opcoesAssunto,
  substituirAssunto,
  substituirBancaCargo,
  substituirMateria,
} from "@/lib/prompt-mentor";
import { PainelIncidencia } from "@/components/PainelIncidencia";
import { CartaoFormasTeseBanca } from "@/components/CartaoFormasTeseBanca";
import { FormasDePedirCarrossel } from "@/components/FormasDePedirCarrossel";
import { useAcervo } from "@/lib/acervo";
import {
  daCadernoMuse,
  daCadernoMuse2,
  daCadernoMuse3,
  daCadernoMuse4,
  daCadernoMuse5,
  daCadastrada,
  questoesDosPares,
  semEnunciadoRepetido,
} from "@/lib/prova-local";
import { questoesTreinaveis } from "@/lib/caderno-muse";
import { questoesTreinaveis2 } from "@/lib/caderno-muse-2";
import { questoesTreinaveis3 } from "@/lib/caderno-muse-3";
import { questoesTreinaveis4 } from "@/lib/caderno-muse-4";
import { questoesTreinaveis5 } from "@/lib/caderno-muse-5";
import type { Questao } from "@/lib/ai.functions";
import { RespostasIA } from "@/components/RespostasIA";
import { consolidarConteudo, lerArquivoRef, type ArquivoRef } from "@/lib/documentos";

export const Route = createFileRoute("/_authenticated/analise-padroes")({
  head: () => ({
    meta: [
      { title: "Análise de padrões de provas | Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Envie provas em PDF ou Word e veja os padrões de acertos e erros questão por questão, sem gastar créditos.",
      },
      { property: "og:title", content: "Análise de padrões de provas" },
      {
        property: "og:description",
        content: "Grifos coloridos e setas por frase, com os padrões da alternativa correta.",
      },
    ],
  }),
  component: AnalisePage,
});

/** Grifo verde na palavra que pede a tese (letra escura sobre fundo claro). */
function GrifoTese({ children }: { children: React.ReactNode }) {
  return (
    <strong
      className="rounded px-1"
      style={{ backgroundColor: "#dcfce7", color: "#14532d" }}
    >
      {children}
    </strong>
  );
}

/**
 * Cartão aprovado pelo dono em 16/12/2026: as 5 formas de a VUNESP pedir
 * a tese nas questões de interpretação do acervo dele.
 */
function CartaoFormasDePedirATese() {
  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <h2 className="font-display text-base font-bold">
        Formas de pedir a tese — Interpretação (VUNESP)
      </h2>
      <p className="text-sm">
        São <strong>6 formas de pedir a mesma coisa: a tese</strong> do autor.
      </p>
      <ol className="list-decimal space-y-2 pl-5 text-sm">
        <li>
          “o autor <GrifoTese>argumenta</GrifoTese> que” — no texto vira “
          <GrifoTese>concluiu</GrifoTese> que” (questão Michael França/Insper: a tese é que
          as <strong>condições de nascimento afetam mais</strong> a vida das pessoas; a ideia
          predominante derrubada é que a desigualdade vem da educação ruim).
        </li>
        <li>
          “<GrifoTese>defende-se</GrifoTese> que” — questão da Inteligência Artificial
          Generativa.
        </li>
        <li>
          “o editorial <GrifoTese>posiciona-se de</GrifoTese> forma” — questão das manobras
          da Rússia.
        </li>
        <li>
          “frase que traduz o <GrifoTese>ponto de vista</GrifoTese> expresso no texto”.
        </li>
        <li>
          “o texto <GrifoTese>deixa claro que</GrifoTese>” — questão da tributação de renda.
        </li>
        <li>
          “<GrifoTese>é correto afirmar que o narrador</GrifoTese>” — pede o que o narrador
          sustenta no texto: a tese dele.
        </li>
      </ol>
      <p className="text-sm">
        <strong>Onde a tese mora:</strong> depois do “<strong>mas</strong>”, do “
        <strong>ao contrário</strong>”, do “<strong>embora</strong>”.
      </p>
      <p className="text-sm">
        <strong>Armadilha da banca:</strong> a ideia predominante/derrubada aparece como
        alternativa para marcar errado, ou a tese vem com a causa invertida.
      </p>
      <div className="space-y-2">
        <h3 className="text-sm font-bold">Entendendo com a questão do Michael França</h3>
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          <li>
            <strong>O comando:</strong> “O autor <GrifoTese>argumenta</GrifoTese> que...” — é a
            banca perguntando: <em>“o que o autor defende?”</em>
          </li>
          <li>
            <strong>No texto, a mesma coisa com outra palavra:</strong> “Michael França{" "}
            <GrifoTese>concluiu</GrifoTese> que...” <GrifoTese>Argumenta = concluiu.</GrifoTese>{" "}
            A banca trocou a palavra para o senhor não achar a resposta copiando igual.
          </li>
          <li>
            <strong>A frase tem duas ideias brigando:</strong> “ao contrário da{" "}
            <GrifoTese>ideia predominante</GrifoTese> de que as desigualdades resultam de um
            sistema educacional de baixa qualidade” = ideia dos outros, a que ele{" "}
            <strong>derruba</strong>. “as{" "}
            <GrifoTese>condições de nascimento afetam mais</GrifoTese> a vida das pessoas” =
            ideia dele, <strong>a tese</strong>.
          </li>
          <li>
            <strong>Nas alternativas</strong>, a banca coloca as duas: desigualdade vem da
            educação ruim (a derrubada) × vem das condições de nascimento (a tese). Quem marca a
            primeira cai na armadilha.
          </li>
        </ol>
        <p className="text-sm">
          Quando o comando falar <GrifoTese>argumenta</GrifoTese>,{" "}
          <GrifoTese>concluiu</GrifoTese>, <GrifoTese>defende</GrifoTese>,{" "}
          <GrifoTese>posiciona</GrifoTese>, <GrifoTese>deixa claro</GrifoTese> ou{" "}
          <GrifoTese>narrador</GrifoTese>, ele pede a <strong>ideia do autor</strong> — a ideia
          predominante é a derrubada, <strong>nunca a resposta</strong>.
        </p>
      </div>
      <p
        className="rounded-lg p-3 text-sm font-bold"
        style={{ backgroundColor: "#dcfce7", color: "#14532d" }}
      >
        Argumenta, concluiu, defende, posiciona, deixa claro, narrador — tudo pede a tese. Ideia
        predominante é a derrubada.
      </p>
    </section>
  );
}

function AnalisePage() {
  const { edital } = useEdital();
  const { acervo } = useAcervo();
  const MATERIAS = ["Todas", ...todasAsMaterias(edital)];

  // Formas de pedir em todo o aplicativo (23/12/2026): tese primeiro
  // (VUNESP: as 6 formas; Cebraspe/FCC: as contadas da banca), seta
  // passa para as outras matérias e assuntos. Na VUNESP as formas
  // contam dos comandos reais do acervo + Cadernos Muse + pares,
  // mesma fonte do Direto ao ponto; nas outras bancas, o cartão com
  // as questões da banca vive em Padrões do estudo (EstudoComoTjSp).
  const bancaAtiva = (edital.bancaAtiva ?? "").trim();
  const bancaOutra = /cebraspe|cespe|fcc/i.test(bancaAtiva);
  const questoesFormas = useMemo(() => {
    if (bancaOutra) return [];
    const mapa = new Map<string, Questao>();
    for (const q of acervo.extraidas) mapa.set(q.id, q);
    for (const q of acervo.questoes) {
      const convertida = daCadastrada(edital, q);
      if (!mapa.has(convertida.id)) mapa.set(convertida.id, convertida);
    }
    const cadernos = [
      ...questoesTreinaveis().map((q) => daCadernoMuse(edital, q)),
      ...questoesTreinaveis2().map((q) => daCadernoMuse2(edital, q)),
      ...questoesTreinaveis3().map((q) => daCadernoMuse3(edital, q)),
      ...questoesTreinaveis4().map((q) => daCadernoMuse4(edital, q)),
      ...questoesTreinaveis5().map((q) => daCadernoMuse5(edital, q)),
    ];
    for (const convertida of cadernos) mapa.set(convertida.id, convertida);
    for (const q of questoesDosPares(edital)) {
      if (!mapa.has(q.id)) mapa.set(q.id, q);
    }
    // Lei/assunto de outra banca não aparece no estudo atual.
    return semEnunciadoRepetido(Array.from(mapa.values()).map(corrigirAssuntoMisturado)).filter(
      (q) => !q.banca?.trim() || /vunesp/i.test(q.banca),
    );
  }, [acervo.extraidas, acervo.questoes, edital, bancaOutra]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [arquivos, setArquivos] = useState<ArquivoRef[]>([]);
  const [lendo, setLendo] = useState(false);
  const [conteudo, setConteudo] = useState("");
  const [materia, setMateria] = useState("Todas");
  const [assuntoPrompt, setAssuntoPrompt] = useState("");
  const [modeloPrompt, setModeloPrompt] = useState<"mentor" | "aprofundada" | "legislacao-interna" | "matematica-tecela" | "matematica-conceito-puro" | "matematica-razao-proporcao" | "direito-linha-por-linha" | "leitura-resumida-capitulo" | "imagem-artigo-simples" | "imagem-artigo-incisos">("mentor");
  const [promptModelo, setPromptModelo] = useState(PROMPT_MENTOR);
  const [copiado, setCopiado] = useState(false);
  const [analise, setAnalise] = useState<PadraoAnalise | null>(null);
  const [indice, setIndice] = useState(0);
  const [mostrarImportacao, setMostrarImportacao] = useState(false);
  const [mostrarIncidencia, setMostrarIncidencia] = useState(false);

  const textoTotal = consolidarConteudo(conteudo, arquivos);
  const podeAnalisar = textoTotal.trim().length >= 10;

  // Prompt para a IA: só para copiar, nada é enviado para nenhuma IA.
  // Dois modelos: o do mentor e o da aula aprofundada (padrão do dono,
  // 11/12/2026 — 2 questões de provas diferentes, mapa alternativa por
  // alternativa). Trocar o modelo recarrega o texto do prompt.
  function trocarModeloPrompt(modelo: "mentor" | "aprofundada" | "legislacao-interna" | "matematica-tecela" | "matematica-conceito-puro" | "matematica-razao-proporcao" | "direito-linha-por-linha" | "leitura-resumida-capitulo" | "imagem-artigo-simples" | "imagem-artigo-incisos") {
    setModeloPrompt(modelo);
    setPromptModelo(
      modelo === "aprofundada"
        ? PROMPT_AULA_APROFUNDADA
        : modelo === "legislacao-interna"
          ? PROMPT_LEGISLACAO_INTERNA
          : modelo === "matematica-tecela"
            ? PROMPT_MATEMATICA_TECELA
            : modelo === "matematica-conceito-puro"
              ? PROMPT_MATEMATICA_CONCEITO_PURO
              : modelo === "matematica-razao-proporcao"
                ? PROMPT_MATEMATICA_RAZAO_PROPORCAO_PARTES
                : modelo === "direito-linha-por-linha"
                  ? PROMPT_DIREITO_LINHA_POR_LINHA
                  : modelo === "leitura-resumida-capitulo"
                    ? PROMPT_LEITURA_RESUMIDA_CAPITULO
                    : modelo === "imagem-artigo-simples"
                      ? PROMPT_IMAGEM_ARTIGO_SIMPLES
                      : modelo === "imagem-artigo-incisos"
                        ? PROMPT_IMAGEM_ARTIGO_INCISOS
                    : PROMPT_MENTOR,
    );
  }
  // Acesso direto por link (ex.: da aba Padrões da FCC/Cebraspe):
  // #prompt-direito / #prompt-matematica / #prompt-para-ia abre já no modelo.
  useEffect(() => {
    const hash = window.location.hash;
    const modelo =
      hash === "#prompt-direito"
        ? "direito-linha-por-linha"
        : hash === "#prompt-matematica"
          ? "matematica-razao-proporcao"
          : hash === "#prompt-tecela"
            ? "matematica-tecela"
            : hash === "#prompt-conceito-puro"
              ? "matematica-conceito-puro"
              : hash === "#prompt-leitura-resumida"
                ? "leitura-resumida-capitulo"
                : hash === "#prompt-imagem-artigo"
                  ? "imagem-artigo-simples"
                  : hash === "#prompt-imagem-artigo-incisos"
                    ? "imagem-artigo-incisos"
                : null;
    if (modelo) trocarModeloPrompt(modelo);
    if (hash.startsWith("#prompt")) {
      document.getElementById("prompt-para-ia")?.scrollIntoView({ behavior: "smooth" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const opcoes = opcoesAssunto(edital, materia);
  const assuntoTrim = assuntoPrompt.trim();
  const promptComMateria = substituirBancaCargo(
    substituirMateria(promptModelo, materia),
    edital.bancaAtiva ?? "",
    edital.cargoAtivo ?? "",
  );
  const promptFinal = substituirAssunto(promptComMateria, assuntoPrompt);

  async function copiarPrompt() {
    const texto = montarTextoParaCopiar(promptComMateria, assuntoPrompt, textoTotal);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(texto);
      } else {
        throw new Error("clipboard indisponível");
      }
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = texto;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        toast.error("Não foi possível copiar o prompt.");
        return;
      }
    }
    setCopiado(true);
    toast.success("Prompt copiado!");
    window.setTimeout(() => setCopiado(false), 2000);
  }

  async function receberArquivos(files: File[]) {
    if (!files.length) return;
    setLendo(true);
    for (const file of files) {
      const ref = await lerArquivoRef(file);
      setArquivos((a) => [...a, ref]);
      if (ref.status === "erro") toast.error(`${ref.nome}: ${ref.aviso ?? "não foi possível ler"}`);
    }
    setLendo(false);
  }

  const analiseMut = useMutation({
    // Só o modo local: sem IA, sem créditos.
    mutationFn: async () => analisarPadroesLocal(textoTotal, materia === "Todas" ? "" : materia),
    onSuccess: (r) => {
      setAnalise(r);
      setIndice(0);
      if (!r.questoes.length) {
        toast.warning("Nenhuma questão foi reconhecida no material enviado.");
      }
    },
    onError: (e: Error) => toast.error(e.message || "Não foi possível analisar a prova."),
  });

  const questoes = (analise?.questoes ?? []).filter(
    (q) => materia === "Todas" || q.materia?.toLowerCase().includes(materia.toLowerCase()),
  );
  const questao = questoes[Math.min(indice, Math.max(0, questoes.length - 1))];

  return (
    <AppShell
      titulo="Análise de padrões"
      descricao="Envie PDF ou Word da prova: o app grifa os padrões e gera o PDF respondido para impressão."
    >
      <AbasGrupo abas={ABAS_TREINAR} />
      <FiltroConcurso compacto travado />
      <FormasDePedirCarrossel
        banca={bancaOutra ? bancaAtiva : "VUNESP"}
        questoes={questoesFormas}
        materias={todasAsMaterias(edital)}
        cartaoTese={
          bancaOutra ? (
            <CartaoFormasTeseBanca banca={bancaAtiva} />
          ) : (
            <CartaoFormasDePedirATese />
          )
        }
      />
      <section className="space-y-2 rounded-xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-bold">
          Padrão único — o prompt/PRD da VUNESP em todas as bancas
        </h2>
        <p className="text-sm">{PRD_PADRAO_UNICO}</p>
        <p className="text-xs text-muted-foreground">
          Banca e cargo dos prompts abaixo vêm do estudo ativo
          {edital.bancaAtiva ? `: ${edital.bancaAtiva}` : ""}
          {edital.cargoAtivo ? ` · ${edital.cargoAtivo}` : ""}. Só o conteúdo da banca
          muda; o esboço e o método são os mesmos.
        </p>
      </section>
      <section id="prompt-para-ia" className="no-print scroll-mt-24 space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <div className="flex items-center gap-2">
          <h2 className="font-display text-base font-bold">Prompt para a IA</h2>
          <span className="rounded-full border border-border bg-secondary/60 px-2 py-0.5 text-xs text-muted-foreground">
            só para copiar
          </span>
        </div>

        <div className="space-y-2">
          <Label htmlFor="modelo-prompt-select">Modelo do prompt</Label>
          <select
            id="modelo-prompt-select"
            value={modeloPrompt}
            onChange={(e) =>
              trocarModeloPrompt(e.target.value as "mentor" | "aprofundada" | "legislacao-interna" | "matematica-tecela" | "matematica-conceito-puro" | "matematica-razao-proporcao" | "direito-linha-por-linha" | "leitura-resumida-capitulo" | "imagem-artigo-simples" | "imagem-artigo-incisos")
            }
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="mentor">Prompt do mentor</option>
            <option value="aprofundada">Prompt da aula aprofundada (2 questões)</option>
            <option value="legislacao-interna">
              Prompt de Legislação Interna — Normas da Corregedoria (Carga de AUTOS &amp; Lida)
            </option>
            <option value="matematica-tecela">
              Prompt de Matemática — a tecelã ensina (regra de três e frações)
            </option>
            <option value="matematica-conceito-puro">
              Prompt de Matemática — conceito puro: o inteiro em fração
            </option>
            <option value="matematica-razao-proporcao">
              Prompt de Matemática — linha por linha (razão/proporção e porcentagem reversa)
            </option>
            <option value="direito-linha-por-linha">
              Prompt de Direito — linha por linha (filtro das alternativas e regra de ouro)
            </option>
            <option value="leitura-resumida-capitulo">
              Prompt — Leitura resumida de capítulo
            </option>
            <option value="imagem-artigo-simples">
              Prompt — Imagem do artigo para flash card (simples, caput)
            </option>
            <option value="imagem-artigo-incisos">
              Prompt — Imagem do artigo com incisos e parágrafos
            </option>
          </select>
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Acesso direto aos prompts">
          <button type="button" onClick={() => trocarModeloPrompt("direito-linha-por-linha")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt de Direito — linha por linha
          </button>
          <button type="button" onClick={() => trocarModeloPrompt("matematica-razao-proporcao")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt de Matemática — linha por linha
          </button>
          <button type="button" onClick={() => trocarModeloPrompt("matematica-tecela")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt da tecelã
          </button>
          <button type="button" onClick={() => trocarModeloPrompt("matematica-conceito-puro")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt conceito puro — inteiro em fração
          </button>
          <button type="button" onClick={() => trocarModeloPrompt("mentor")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt do mentor
          </button>
          <button type="button" onClick={() => trocarModeloPrompt("leitura-resumida-capitulo")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt — Leitura resumida de capítulo
          </button>
          <button type="button" onClick={() => trocarModeloPrompt("imagem-artigo-simples")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt — Imagem do artigo (simples)
          </button>
          <button type="button" onClick={() => trocarModeloPrompt("imagem-artigo-incisos")} className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-bold">
            Prompt — Imagem do artigo com incisos
          </button>
        </div>

        <div className="space-y-2">
          <Label htmlFor="assunto-prompt-select">Assunto</Label>
          <select
            id="assunto-prompt-select"
            value={opcoes.includes(assuntoPrompt) ? assuntoPrompt : ""}
            onChange={(e) => {
              const v = e.target.value;
              if (v) setAssuntoPrompt(v);
            }}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Escolher um assunto do edital…</option>
            {opcoes.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <input
            id="assunto-prompt"
            type="text"
            value={assuntoPrompt}
            onChange={(e) => setAssuntoPrompt(e.target.value)}
            placeholder="Digite o assunto ou escolha acima"
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="prompt-modelo">Prompt</Label>
          <Textarea
            id="prompt-modelo"
            rows={10}
            value={promptModelo}
            onChange={(e) => setPromptModelo(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label>Como fica o prompt</Label>
          <div className="whitespace-pre-wrap rounded-lg border border-border bg-secondary/40 p-3 text-sm">
            {assuntoTrim ? (
              promptFinal
                .split(assuntoTrim)
                .map((parte, i, arr) => (
                  <span key={i}>
                    {parte}
                    {i < arr.length - 1 && <strong className="text-primary">{assuntoTrim}</strong>}
                  </span>
                ))
            ) : (
              promptFinal
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button className="flex-1" onClick={() => void copiarPrompt()}>
            Copiar prompt pronto
          </Button>
          {copiado && <span className="text-xs font-semibold text-mark-blue">Copiado!</span>}
        </div>

        <p className="text-xs text-muted-foreground">
          Só para copiar: nada é enviado para nenhuma IA. O prompt usa o assunto escrito no campo.
        </p>

        <div className="border-t border-border" />

        <Button
          type="button"
          variant="outline"
          className="w-full"
          aria-expanded={mostrarImportacao}
          onClick={() => setMostrarImportacao((v) => !v)}
        >
          {mostrarImportacao
            ? "Ocultar importação de prova"
            : "Bastidores — importar prova (arquivos e texto colado)"}
        </Button>
        {mostrarImportacao && (
          <>
        <Label>Arquivos de referência (PDF, Word, texto)</Label>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,application/pdf"
          className="hidden"
          onChange={(e) => {
            void receberArquivos(Array.from(e.target.files ?? []));
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-border bg-secondary/60 px-4 py-8 text-sm text-muted-foreground"
        >
          {lendo ? (
            <Loader2 className="size-6 animate-spin text-primary" />
          ) : (
            <UploadCloud className="size-6 text-primary" />
          )}
          {lendo ? "Lendo o conteúdo dos arquivos…" : "Toque para selecionar PDF, Word ou texto"}
        </button>

        {arquivos.length > 0 && (
          <ul className="space-y-1.5">
            {arquivos.map((a, i) => (
              <li
                key={`${a.nome}-${i}`}
                className="flex items-start gap-2 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs"
              >
                {a.status === "imagem" ? (
                  <ImageIcon className="mt-0.5 size-4 shrink-0 text-primary" />
                ) : a.status === "erro" ? (
                  <TriangleAlert className="mt-0.5 size-4 shrink-0 text-mark-red" />
                ) : (
                  <FileText className="mt-0.5 size-4 shrink-0 text-primary" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="whitespace-normal break-words font-medium">{a.nome}</p>
                  <p className="text-muted-foreground">
                    {a.status === "texto"
                      ? `${a.chars.toLocaleString("pt-BR")} caracteres lidos`
                      : a.status === "imagem"
                        ? "o modo local não lê imagens"
                        : (a.aviso ?? "não foi possível ler")}
                  </p>
                  {a.status === "imagem" && a.aviso && (
                    <p className="text-muted-foreground">{a.aviso}</p>
                  )}
                </div>
                <button
                  type="button"
                  aria-label={`Remover ${a.nome}`}
                  onClick={() => setArquivos((lista) => lista.filter((_, idx) => idx !== i))}
                  className="text-muted-foreground hover:text-mark-red"
                >
                  <Trash2 className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-2">
          <Label htmlFor="conteudo">Cole o texto da prova e do gabarito (opcional)</Label>
          <Textarea
            id="conteudo"
            rows={6}
            value={conteudo}
            onChange={(e) => setConteudo(e.target.value.slice(0, 40000))}
            placeholder="Cole aqui as questões e o gabarito (ex.: 1-A, 2-C, 3-B) para extrair os padrões…"
          />
        </div>
          </>
        )}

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
                {ehDoEdital(edital, m) ? " (edital)" : ""}
              </option>
            ))}
          </select>
        </div>

        <p className="text-xs text-muted-foreground">
          A análise é local: calcula os padrões no seu navegador, sem gastar créditos. Precisa do
          texto (PDF, Word ou colado) e do gabarito no formato 1-A, 2-C.
        </p>

        <Button className="w-full" disabled={!podeAnalisar || analiseMut.isPending} onClick={() => analiseMut.mutate()}>
          {analiseMut.isPending ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" /> Analisando padrões…
            </>
          ) : (
            "Analisar padrões da prova"
          )}
        </Button>
        {!podeAnalisar && (
          <p className="text-xs text-muted-foreground">
            Anexe um PDF/Word com texto ou cole o conteúdo da prova.
          </p>
        )}
        <LegendaCores />
      </section>

      <RespostasIA />

      <Button
        type="button"
        variant="outline"
        className="w-full"
        aria-expanded={mostrarIncidencia}
        onClick={() => setMostrarIncidencia((v) => !v)}
      >
        {mostrarIncidencia
          ? "Ocultar incidência de cobrança"
          : "Bastidores — incidência de cobrança"}
      </Button>
      {mostrarIncidencia && (
        <PainelIncidencia
          analise={analise}
          materia={materia}
          prova={arquivos.map((a) => a.nome).join(", ") || "Texto colado"}
          textoProva={textoTotal}
        />
      )}

      {analise && (
        <>
          <section className="rounded-xl border border-border bg-card p-4 shadow-card">
            <h2 className="font-display text-base font-bold">Padrões descobertos</h2>
            <ul className="mt-2 space-y-2 text-sm">
              {analise.resumo?.map((p, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-accent" />
                  <Marcado texto={p} />
                </li>
              ))}
            </ul>
          </section>

          {questao && (
            <section className="rounded-xl border border-border bg-card p-4 shadow-card">
              <div className="no-print mb-3 flex items-center justify-between">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={indice === 0}
                  onClick={() => setIndice((i) => Math.max(0, i - 1))}
                >
                  <ArrowLeft className="size-4" />
                </Button>
                <span className="text-xs font-semibold text-muted-foreground">
                  Questão {indice + 1} de {questoes.length}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={indice >= questoes.length - 1}
                  onClick={() => setIndice((i) => Math.min(questoes.length - 1, i + 1))}
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>

              <p className="text-[15px] leading-relaxed">
                <Marcado texto={questao.enunciado} />
              </p>

              {questao.frases?.length > 0 && (
                <ul className="mt-3 space-y-2 border-l-2 border-border pl-3">
                  {questao.frases.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      {f.sentido === "correta" ? (
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-mark-blue" />
                      ) : (
                        <ArrowDownRight className="mt-0.5 size-4 shrink-0 text-mark-red" />
                      )}
                      <Marcado texto={f.texto} />
                    </li>
                  ))}
                </ul>
              )}

              <ul className="mt-4 space-y-2">
                {questao.alternativas?.map((a) => (
                  <li
                    key={a.letra}
                    className={`rounded-lg border p-3 text-sm ${
                      a.correta ? "border-mark-blue bg-mark-blue-soft/40" : "border-border"
                    }`}
                  >
                    <span className="font-bold">{a.letra})</span> <Marcado texto={a.texto} />
                    {a.padrao && (
                      <p className="mt-1.5 text-xs text-muted-foreground">
                        <Marcado texto={a.padrao} />
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <Button className="no-print w-full" variant="outline" onClick={() => window.print()}>
            <Printer className="mr-2 size-4" /> Gerar PDF da prova respondida
          </Button>
        </>
      )}
    </AppShell>
  );
}
