import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ChevronDown, FileUp, Loader2, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useEdital } from "@/lib/edital";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { extrairTextoPdf } from "@/lib/pdf";
import {
  apagarTopico,
  cartaoIdentidade,
  juntarTopico,
  lerEdital,
  materiasDoCargo,
  moverTopico,
  type EditalLido,
  type MateriaEdital,
  type TopicoEdital,
} from "@/lib/leitor-edital";
import {
  alternarFeito,
  chaveBloco,
  criarEstudo,
  lerEstudos,
  remontarPlano,
  salvarEstudos,
  useEstudos,
  type EstudoEdital,
  type HorasLiquidas,
} from "@/lib/plano-edital";

export const Route = createFileRoute("/_authenticated/editais")({
  head: () => ({
    meta: [
      { title: "Meus editais — Concurseiro Inteligente" },
      {
        name: "description",
        content:
          "Anexe o edital por inteiro, confira cada matéria na sua gaveta, escolha um cargo e crie seu plano com 2h, 3h ou 4h líquidas.",
      },
    ],
  }),
  component: Pagina,
});

function Cartao({ linhas }: { linhas: string[] }) {
  return (
    <div className="rounded-xl border border-[#14532d] bg-[#dcfce7] px-4 py-3 text-[#14532d]">
      {linhas.map((linha, i) => (
        <p key={i} className={i === 0 ? "font-bold" : "text-sm"}>
          {linha}
        </p>
      ))}
    </div>
  );
}

function Pagina() {
  const estudos = useEstudos();
  const { definirFiltro } = useEdital();
  const [lendo, setLendo] = useState(false);
  const [aviso, setAviso] = useState<string | null>(null);
  const [textoColado, setTextoColado] = useState("");
  const [edital, setEdital] = useState<EditalLido | null>(null);
  const [materias, setMaterias] = useState<MateriaEdital[]>([]);
  const [semGaveta, setSemGaveta] = useState<TopicoEdital[]>([]);
  const [cargoId, setCargoId] = useState<string>("");
  const [horas, setHoras] = useState<HorasLiquidas>(2);
  const [aberta, setAberta] = useState<string | null>(null);
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const arquivoRef = useRef<HTMLInputElement>(null);

  const receberTexto = (texto: string, paginas: number | null) => {
    const resultado = lerEdital(texto, paginas);
    if (!resultado.ok) {
      setEdital(null);
      setAviso(
        resultado.motivo === "sem-texto"
          ? `Este PDF${paginas ? ` de ${paginas} páginas` : ""} parece escaneado como imagem, sem texto para ler. A leitura seria por imagem e pede conferência com atenção redobrada. Cole o texto do edital abaixo como alternativa. Nada foi salvo.`
          : "Este arquivo não parece um edital: cargo não encontrado, banca não encontrada, matérias nenhuma. Nada foi salvo.",
      );
      return;
    }
    setAviso(null);
    setEdital(resultado.edital);
    setMaterias(resultado.edital.materias);
    setSemGaveta(resultado.edital.semGaveta);
    setCargoId(resultado.edital.cargos[0]?.id ?? "");
  };

  const anexar = async (file: File) => {
    setLendo(true);
    try {
      const { texto, paginas } = await extrairTextoPdf(file);
      receberTexto(texto, paginas);
    } catch {
      setAviso("Não consegui ler este arquivo. Cole o texto do edital abaixo. Nada foi salvo.");
    } finally {
      setLendo(false);
    }
  };

  const salvar = () => {
    if (!edital || semGaveta.length > 0) return;
    const cargo = edital.cargos.find((c) => c.id === cargoId) ?? edital.cargos[0];
    if (!cargo) {
      toast.error("Escolha o cargo que você vai estudar.");
      return;
    }
    const estudo = criarEstudo(edital, cargo, materias, horas);
    if (!salvarEstudos([...lerEstudos(), estudo])) {
      toast.error(
        "Não salvou: o armazenamento do aparelho está cheio. Nada foi criado — libere espaço e toque em Salvar de novo.",
      );
      return;
    }
    setSelecionado(estudo.id);
    setEdital(null);
    // Salvar já inicia: ativa banca/cargo deste estudo no aplicativo.
    definirFiltro({ banca: estudo.banca ?? "", cargo: estudo.cargo.nome });
    toast.success(`Plano criado e iniciado: ${cargo.nome}. Só esse cargo entrou.`);
  };

  const atualizarEstudo = (novo: EstudoEdital) => {
    if (!salvarEstudos(lerEstudos().map((e) => (e.id === novo.id ? novo : e)))) {
      toast.error("Não salvou: o armazenamento do aparelho está cheio.");
    }
  };

  // Conferência mostra só as gavetas do cargo escolhido.
  const cargoEscolhido = edital?.cargos.find((c) => c.id === cargoId) ?? edital?.cargos[0] ?? null;
  const materiasVisiveis = materiasDoCargo(materias, cargoEscolhido);
  const estudoAberto = estudos.find((e) => e.id === selecionado) ?? null;
  const hoje = new Date().toISOString().slice(0, 10);
  const diaDeHoje = estudoAberto?.plano.find((d) => d.data >= hoje) ?? estudoAberto?.plano[0];

  return (
    <AppShell
      titulo="Meus editais"
      descricao="Edital entra inteiro, gaveta confere, plano monta. Cada cargo é um estudo separado; o TJ SP continua como está."
    >
      <div className="grid gap-6">
        <section className="grid gap-3">
          <h2 className="text-lg font-bold">Meus estudos</h2>
          <Link
            to="/trilha"
            className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-left"
          >
            <strong>TJ SP — Escrevente</strong>
            <span className="block text-sm text-muted-foreground">
              Plano atual, sem mudança. Toque para abrir a tela Hoje.
            </span>
          </Link>
          {estudos.map((estudo) => (
            <div key={estudo.id} className="grid gap-2">
              <button
                type="button"
                onClick={() => {
                  const abrindo = selecionado !== estudo.id;
                  setSelecionado(abrindo ? estudo.id : null);
                  // Um menu só (19/12/2026): abrir o estudo ativa a
                  // banca/cargo dele e o menu superior (Hoje, Leis,
                  // Áreas básicas, Redação, Treinar, Revisar) navega
                  // o conteúdo dele — sem menu duplicado aqui dentro.
                  if (abrindo) definirFiltro({ banca: estudo.banca ?? "", cargo: estudo.cargo.nome });
                }}
                className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-left"
              >
                <strong>
                  {estudo.cargo.codigo ? `${estudo.cargo.codigo} · ` : ""}
                  {estudo.cargo.nome}
                </strong>
                <span className="block text-sm text-muted-foreground">
                  {estudo.banca ?? "banca a confirmar"} · {estudo.horasLiquidas}h líquidas/dia
                </span>
              </button>
              {estudoAberto?.id === estudo.id && (
                <div className="grid gap-3 rounded-xl border border-border p-4">
                  <Cartao linhas={cartaoIdentidade(estudo, estudo.cargo)} />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold">Crie seu plano:</span>
                    {([2, 3, 4] as HorasLiquidas[]).map((h) => (
                      <Button
                        key={h}
                        size="sm"
                        variant={estudo.horasLiquidas === h ? "default" : "outline"}
                        onClick={() => atualizarEstudo(remontarPlano(estudo, h))}
                      >
                        {h}h líquidas
                      </Button>
                    ))}
                    <Button
                      size="sm"
                      className="bg-[#14532d] font-bold text-white hover:bg-[#14532d]/90"
                      onClick={() => {
                        // Salvar e iniciar aqui no cartão do cargo:
                        // grava o plano e ativa banca/cargo no aplicativo.
                        if (
                          !salvarEstudos(
                            lerEstudos().map((e) =>
                              e.id === estudo.id ? remontarPlano(e, estudo.horasLiquidas) : e,
                            ),
                          )
                        ) {
                          toast.error(
                            "Não salvou: o armazenamento do aparelho está cheio.",
                          );
                          return;
                        }
                        definirFiltro({
                          banca: estudo.banca ?? "",
                          cargo: estudo.cargo.nome,
                        });
                        toast.success(`Plano salvo e iniciado: ${estudo.cargo.nome}.`);
                      }}
                    >
                      Salvar e iniciar plano
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        if (
                          salvarEstudos(lerEstudos().filter((e) => e.id !== estudo.id))
                        ) {
                          setSelecionado(null);
                        } else {
                          toast.error("Não apagou: o armazenamento do aparelho está cheio.");
                        }
                      }}
                    >
                      <Trash2 className="mr-1 h-4 w-4" /> Apagar este estudo
                    </Button>
                  </div>
                  {diaDeHoje ? (
                    <div className="grid gap-2">
                      <p className="font-bold">
                        Blocos de {diaDeHoje.data.split("-").reverse().join("/")}
                        {diaDeHoje.revisaoCurta ? " — revisão curta" : ""}
                      </p>
                      {diaDeHoje.blocos.map((bloco, i) => {
                        const feito = !!estudo.feitos[chaveBloco(diaDeHoje.data, i)];
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => atualizarEstudo(alternarFeito(estudo, diaDeHoje.data, i))}
                            className={
                              feito
                                ? "rounded-lg border border-[#14532d] bg-[#dcfce7] px-3 py-2 text-left text-[#14532d]"
                                : "rounded-lg border border-border px-3 py-2 text-left"
                            }
                          >
                            {feito ? "✓ " : ""}
                            <strong>{bloco.tipo}</strong> — {bloco.materia} · {bloco.minutos} min
                          </button>
                        );
                      })}
                      <p className="text-sm text-muted-foreground">
                        Plano com {estudo.plano.length} dias, até a véspera da prova. Progresso só
                        deste estudo.
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm">Sem dias de plano: confira a data da prova.</p>
                  )}
                  <div className="grid gap-1">
                    <p className="font-bold">Matérias deste cargo</p>
                    {estudo.materias.map((m) => (
                      <p key={m.id} className="text-sm">
                        ▸ {m.nome} — {m.topicos.length} tópicos
                        {m.grupo ? ` (${m.grupo})` : ""}
                      </p>
                    ))}
                  </div>
                  <p className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm">
                    Este estudo está ativo: use o menu acima — Hoje, Leis, Áreas básicas,
                    Redação, Treinar e Revisar mostram só o conteúdo deste cargo e desta banca.
                  </p>
                </div>
              )}
            </div>
          ))}
        </section>

        <section className="grid gap-3 rounded-xl border border-border p-4">
          <h2 className="text-lg font-bold">Criar plano de estudo — anexar edital</h2>
          <ol className="grid gap-1 text-sm font-bold"><li>1. Anexar o edital</li><li>2. Conferir as gavetas</li><li>3. Escolher cargo e horas líquidas</li><li>4. Salvar e iniciar o plano</li></ol>
          <p className="text-sm text-muted-foreground">
            Anexe o edital por inteiro (PDF) ou cole o texto. Nada é salvo na leitura: primeiro
            você confere matéria por matéria.
          </p>
          <input
            ref={arquivoRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void anexar(file);
              e.target.value = "";
            }}
          />
          <Button onClick={() => arquivoRef.current?.click()} disabled={lendo}>
            {lendo ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileUp className="mr-2 h-4 w-4" />}
            Anexar edital (PDF inteiro)
          </Button>
          <Textarea
            value={textoColado}
            onChange={(e) => setTextoColado(e.target.value)}
            placeholder="Ou cole aqui o texto do edital inteiro…"
            rows={5}
          />
          <Button variant="outline" onClick={() => receberTexto(textoColado, null)}>
            Ler texto colado
          </Button>
          {aviso && (
            <p className="rounded-lg border border-[#713f12] bg-[#fef9c3] px-3 py-2 text-[#713f12]">
              ⚠ {aviso}
            </p>
          )}
        </section>

        {edital && (
          <section className="grid gap-3 rounded-xl border-2 border-[#14532d] p-4">
            <h2 className="text-lg font-bold">Plano selecionado: {(edital.cargos.find((c) => c.id === cargoId) ?? edital.cargos[0])?.nome ?? "cargo a escolher"}{edital.banca ? ` — ${edital.banca}` : ""}</h2><p className="text-sm font-bold">2. Confira as gavetas · 3. Cargo e horas · 4. Salvar e iniciar</p>
            <Cartao
              linhas={cartaoIdentidade(
                edital,
                edital.cargos.find((c) => c.id === cargoId) ?? edital.cargos[0],
              )}
            />
            <div className="grid gap-2">
              <p className="font-bold">Qual cargo você vai estudar? Só esse entra.</p>
              {edital.cargos.length === 0 && (
                <p className="text-sm">Cargo não encontrado no texto — cole o trecho dos cargos.</p>
              )}
              {edital.cargos.map((cargo) => (
                <button
                  key={cargo.id}
                  type="button"
                  onClick={() => setCargoId(cargo.id)}
                  className={
                    cargoId === cargo.id
                      ? "rounded-lg border border-[#14532d] bg-[#dcfce7] px-3 py-2 text-left font-bold text-[#14532d]"
                      : "rounded-lg border border-border px-3 py-2 text-left"
                  }
                >
                  {cargo.codigo ? `${cargo.codigo} · ` : ""}
                  {cargo.nome}
                  {cargo.discursiva === "estudo-de-caso"
                    ? " — discursiva: estudo de caso"
                    : cargo.discursiva === "redacao"
                      ? " — discursiva: redação"
                      : ""}
                  {cargo.vagas ? ` · ${cargo.vagas}` : ""}
                  {cargo.turno ? ` · ${cargo.turno}` : ""}
                </button>
              ))}
            </div>

            {/* Depois de selecionar o cargo, a ação fica aqui, visível:
                salvar e iniciar o plano — sem precisar rolar até o fim. */}
            <div className="grid gap-2 rounded-xl border border-[#14532d] bg-[#dcfce7] p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-[#14532d]">Crie seu plano:</span>
                {([2, 3, 4] as HorasLiquidas[]).map((h) => (
                  <Button
                    key={h}
                    size="sm"
                    variant={horas === h ? "default" : "outline"}
                    onClick={() => setHoras(h)}
                  >
                    {h}h líquidas
                  </Button>
                ))}
              </div>
              <Button
                className="w-full bg-[#14532d] py-6 text-base font-bold text-white hover:bg-[#14532d]/90"
                onClick={salvar}
                disabled={semGaveta.length > 0 || edital.cargos.length === 0}
              >
                Salvar e iniciar meu plano
                {cargoEscolhido ? ` — ${cargoEscolhido.nome}` : ""}
              </Button>
              {semGaveta.length > 0 && (
                <p className="text-sm font-bold text-[#713f12]">
                  Antes de salvar: decida os {semGaveta.length} tópico(s) sem gaveta abaixo.
                </p>
              )}
            </div>

            {[...new Set(materiasVisiveis.map((m) => m.grupo))].map((grupo) => (
              <div key={grupo || "sem-grupo"} className="grid gap-2">
                {grupo && <p className="text-sm font-bold uppercase tracking-wide">{grupo}</p>}
                {materiasVisiveis
                  .filter((m) => m.grupo === grupo)
                  .map((materia) => (
                    <div key={materia.id} className="rounded-lg border border-border">
                      <button
                        type="button"
                        onClick={() => setAberta(aberta === materia.id ? null : materia.id)}
                        className="flex w-full items-center justify-between px-3 py-2 text-left"
                      >
                        <span>▸ {materia.nome}</span>
                        <span className="flex items-center gap-1 text-sm text-muted-foreground">
                          {materia.topicos.length} tópicos <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                      {aberta === materia.id && (
                        <ol className="grid gap-2 px-4 pb-3">
                          {materia.topicos.map((topico) => (
                            <li
                              key={topico.id}
                              className={topico.nivel === 2 ? "ml-5 text-sm" : "text-sm"}
                            >
                              {topico.numero ? `${topico.numero} ` : ""}
                              {topico.titulo}
                              <span className="mt-1 flex flex-wrap gap-1">
                                <select
                                  aria-label="Mover tópico para outra matéria"
                                  className="rounded border border-border bg-background px-1 py-0.5 text-xs"
                                  value=""
                                  onChange={(e) => {
                                    if (!e.target.value) return;
                                    const r = moverTopico(materias, semGaveta, topico.id, e.target.value);
                                    setMaterias(r.materias);
                                    setSemGaveta(r.semGaveta);
                                  }}
                                >
                                  <option value="">Mover para…</option>
                                  {materias
                                    .filter((m) => m.id !== materia.id)
                                    .map((m) => (
                                      <option key={m.id} value={m.id}>
                                        {m.nome}
                                      </option>
                                    ))}
                                </select>
                                <button
                                  type="button"
                                  className="rounded border border-border px-2 py-0.5 text-xs"
                                  onClick={() => setMaterias(juntarTopico(materias, topico.id))}
                                >
                                  Juntar com o anterior
                                </button>
                                <button
                                  type="button"
                                  className="rounded border border-border px-2 py-0.5 text-xs"
                                  onClick={() => {
                                    const r = apagarTopico(materias, semGaveta, topico.id);
                                    setMaterias(r.materias);
                                    setSemGaveta(r.semGaveta);
                                  }}
                                >
                                  Apagar
                                </button>
                              </span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  ))}
              </div>
            ))}

            <p className="rounded-lg bg-muted/60 px-3 py-2 text-sm">
              ⚠ Sem gaveta:{" "}
              <strong>{semGaveta.length === 0 ? "nenhum tópico" : `${semGaveta.length} tópico(s)`}</strong>
              {semGaveta.length > 0 ? " — decida cada um antes de salvar." : ""}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold">Crie seu plano:</span>
              {([2, 3, 4] as HorasLiquidas[]).map((h) => (
                <Button
                  key={h}
                  size="sm"
                  variant={horas === h ? "default" : "outline"}
                  onClick={() => setHoras(h)}
                >
                  {h}h líquidas
                </Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setEdital(null)}>
                Corrigir
              </Button>
              <Button onClick={salvar} disabled={semGaveta.length > 0 || edital.cargos.length === 0}>
                Salvar e iniciar meu plano
              </Button>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
