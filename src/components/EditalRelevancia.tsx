import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  Calculator,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  LineChart,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  comLeiAdicionada,
  comLeiAlterada,
  comLeiRemovida,
  leisDaMateria,
  leiTemTextoSalvo,
  materiasAtivas,
  materiasPorRelevancia,
  relevanciaGeral,
  topicosPorRelevancia,
  useEdital,
  type LinkLei,
  type MateriaEdital,
} from "@/lib/edital";
import { calcularRelevanciaContada, macrosDoConcurso } from "@/lib/relevancia-contada";
import {
  LEITURA_RESUMIDA,
  NUNCA_COBRADOS,
  ehTop7,
  ordenarPorCobranca,
} from "@/lib/leis-resumidas";
import { chaveMateria } from "@/lib/incidencia-provas";
import { buscarLeiPorUrl } from "@/lib/leis-url.functions";
import { salvarLeiNoAcervo } from "@/lib/leis-salvar";
import type { RelatorioLei } from "@/lib/legislacao-consolidar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ehAnexoDeLei, nomeLimpo, useAcervo } from "@/lib/acervo";
import { useRevisao, type HistoricoRevisao } from "@/lib/revisao";
import { useTrilha } from "@/lib/trilha";
import { GuiaTop7 } from "@/components/GuiaTop7";

function pct(valor?: number) {
  if (valor == null) return "—";
  return `${valor.toFixed(2).replace(".", ",")} %`;
}

function cor(valor?: number) {
  if (valor == null) return "text-muted-foreground";
  if (valor >= 10) return "text-mark-red font-semibold";
  if (valor >= 5) return "text-foreground font-semibold";
  return "text-muted-foreground";
}

function normaliza(texto: string) {
  return texto.trim().toLowerCase();
}

/** Desempenho do usuário nas questões já respondidas de uma matéria/assunto. */
function desempenho(historico: HistoricoRevisao, materia: string, assunto?: string) {
  let acertos = 0;
  let total = 0;
  for (const card of Object.values(historico.cards)) {
    const q = card.questao;
    if (normaliza(card.materia || q.materia || "") !== normaliza(materia)) continue;
    if (assunto) {
      const alvo = normaliza(q.assunto || "");
      if (!alvo || !(alvo.includes(normaliza(assunto)) || normaliza(assunto).includes(alvo)))
        continue;
    }
    acertos += card.acertos;
    total += card.acertos + card.erros;
  }
  return { acertos, total, taxa: total ? Math.round((acertos / total) * 100) : 0 };
}

function IrParaQuestoes({ materia, assunto }: { materia: string; assunto?: string }) {
  return (
    <Link
      to="/questoes"
      search={{ materia, assunto, par: undefined, rodada: undefined }}
      className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
    >
      <LineChart className="size-3.5" /> Ir para questões
    </Link>
  );
}

/** Campo de % editável manualmente. */
function CampoPct({
  valor,
  onChange,
  titulo,
}: {
  valor?: number | undefined;
  onChange: (valor: number | undefined) => void;
  titulo: string;
}) {
  const [texto, setTexto] = useState<string | null>(null);
  const exibido = texto ?? (valor == null ? "" : String(valor).replace(".", ","));

  return (
    <span className="inline-flex items-center gap-0.5">
      <input
        type="text"
        inputMode="decimal"
        title={titulo}
        aria-label={titulo}
        placeholder="—"
        value={exibido}
        onChange={(e) => setTexto(e.target.value)}
        onBlur={() => {
          const bruto = (texto ?? "").trim().replace(",", ".");
          setTexto(null);
          if (texto === null) return;
          if (!bruto) {
            onChange(undefined);
            return;
          }
          const n = Number(bruto);
          onChange(Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : undefined);
        }}
        className={`w-14 rounded border border-border bg-background px-1 py-0.5 text-right text-xs outline-none focus:border-accent ${cor(valor)}`}
      />
      <span className="text-xs text-muted-foreground">%</span>
    </span>
  );
}

/** Links das leis de uma matéria: cadastrar, buscar o texto, editar e excluir. */
function LeisDaMateria({
  materia,
  onLeis,
}: {
  materia: MateriaEdital;
  onLeis: (leis: LinkLei[]) => void;
}) {
  const leis = leisDaMateria(materia);
  const { acervo } = useAcervo();
  const [titulo, setTitulo] = useState("");
  const [url, setUrl] = useState("");
  const [editando, setEditando] = useState<string | null>(null);
  const [rascunho, setRascunho] = useState<{ titulo: string; url: string }>({
    titulo: "",
    url: "",
  });
  const [buscando, setBuscando] = useState<string | null>(null);

  const salvasNoSistema = acervo.provas.filter(ehAnexoDeLei).map((a) => nomeLimpo(a).toLowerCase());
  /** Mesma regra da tela Leis: o texto salvo é o que realmente está no acervo. */
  const jaSalva = (l: LinkLei) => leiTemTextoSalvo(l, salvasNoSistema);

  const [previa, setPrevia] = useState<{
    lei: LinkLei;
    base: LinkLei[];
    titulo: string;
    texto: string;
    consultadoEm: string;
    relatorio: RelatorioLei;
  } | null>(null);

  const adicionar = () => {
    const endereco = url.trim();
    if (!/^https?:\/\//i.test(endereco)) {
      toast.error("Cole o endereço completo da lei, começando com https://");
      return;
    }
    const proximas = comLeiAdicionada(materia, titulo, endereco);
    if (proximas.length === leis.length) {
      toast.error("Esse endereço já está cadastrado nesta matéria.");
      return;
    }
    onLeis(proximas);
    setTitulo("");
    setUrl("");
    toast.success("Link salvo. Lendo a lei…");
    void buscar(proximas[proximas.length - 1]!, proximas);
  };

  const buscar = async (l: LinkLei, base: LinkLei[] = leis) => {
    setBuscando(l.id);
    try {
      const r = await buscarLeiPorUrl({ data: { url: l.url } });
      if (!r.ok) {
        toast.error(r.erro);
        return;
      }
      const titulo = l.titulo || r.titulo;
      if (!r.relatorio.duvidas.length) {
        const { artigos, titulo: nome, nome: anexo } = salvarLeiNoAcervo(r.texto, titulo);
        if (artigos) {
          onLeis(base.map((x) => (x.id === l.id ? { ...x, anexo } : x)));
          toast.success(`${nome} — ${artigos} artigo(s) salvos automaticamente no acervo.`);
          return;
        }
      }
      setPrevia({
        lei: l,
        base,
        titulo,
        texto: r.texto,
        consultadoEm: r.consultadoEm,
        relatorio: r.relatorio,
      });
    } catch {
      toast.error(
        "Não foi possível acessar o conteúdo da legislação. Verifique o endereço eletrônico ou tente novamente.",
      );
    } finally {
      setBuscando(null);
    }
  };

  const confirmar = () => {
    if (!previa) return;
    const { artigos, titulo: nome, nome: anexo } = salvarLeiNoAcervo(previa.texto, previa.titulo);
    if (!artigos) {
      toast.warning("Nenhum artigo reconhecido nessa página — confira o endereço da lei.");
      return;
    }
    onLeis(previa.base.map((x) => (x.id === previa.lei.id ? { ...x, anexo } : x)));
    toast.success(`${nome} — ${artigos} artigo(s) salvos para leitura em Leis.`);
    setPrevia(null);
  };

  return (
    <div className="mt-3 space-y-2 rounded-lg border border-border p-3">
      <p className="text-xs font-semibold">Leis desta matéria</p>
      <p className="text-xs text-muted-foreground">
        Cadastre o nome e o endereço da lei conforme o seu edital. O texto é lido e salvo em “Leis →
        Texto Integral”, sem gastar IA.
      </p>

      {leis.length > 0 && (
        <ul className="space-y-2">
          {leis.map((l) => (
            <li key={l.id} className="rounded-md border border-border/70 p-2">
              {editando === l.id ? (
                <div className="space-y-2">
                  <Input
                    className="h-8"
                    value={rascunho.titulo}
                    onChange={(e) =>
                      setRascunho((s) => ({ ...s, titulo: e.target.value.slice(0, 120) }))
                    }
                    placeholder="Nome da lei"
                  />
                  <Input
                    className="h-8"
                    inputMode="url"
                    value={rascunho.url}
                    onChange={(e) =>
                      setRascunho((s) => ({ ...s, url: e.target.value.slice(0, 2000) }))
                    }
                    placeholder="https://…"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        if (!/^https?:\/\//i.test(rascunho.url.trim())) {
                          toast.error("O endereço deve começar com https://");
                          return;
                        }
                        onLeis(
                          comLeiAlterada(materia, l.id, {
                            titulo: rascunho.titulo.trim() || rascunho.url.trim(),
                            url: rascunho.url.trim(),
                          }),
                        );
                        setEditando(null);
                      }}
                    >
                      <Check className="mr-1 size-3.5" /> Salvar
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setEditando(null)}>
                      <X className="mr-1 size-3.5" /> Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold">{l.titulo}</p>
                    <p className="truncate text-[11px] text-muted-foreground">{l.url}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {jaSalva(l) ? "já está no sistema" : "ainda falta buscar o texto"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={buscando === l.id}
                      onClick={() => void buscar(l)}
                    >
                      {buscando === l.id ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <>
                          <Download className="mr-1 size-3.5" /> Buscar texto
                        </>
                      )}
                    </Button>
                    <a
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Abrir ${l.titulo}`}
                      className="rounded p-1.5 text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink className="size-3.5" />
                    </a>
                    <button
                      type="button"
                      aria-label={`Editar ${l.titulo}`}
                      className="rounded p-1.5 text-muted-foreground hover:text-foreground"
                      onClick={() => {
                        setEditando(l.id);
                        setRascunho({ titulo: l.titulo, url: l.url });
                      }}
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Excluir ${l.titulo}`}
                      className="rounded p-1.5"
                      onClick={() => onLeis(comLeiRemovida(materia, l.id))}
                    >
                      <Trash2 className="size-3.5 text-destructive" />
                    </button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      <form
        className="grid gap-2 sm:grid-cols-[1fr_1.4fr_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          adicionar();
        }}
      >
        <Input
          className="h-8"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value.slice(0, 120))}
          placeholder="Nome da lei (ex.: Lei 13.869/2019)"
        />
        <Input
          className="h-8"
          inputMode="url"
          value={url}
          onChange={(e) => setUrl(e.target.value.slice(0, 2000))}
          placeholder="https://www.planalto.gov.br/…"
        />
        <Button type="submit" size="sm" variant="outline">
          <Plus className="mr-1 size-3.5" /> Salvar link
        </Button>
      </form>

      <Dialog open={!!previa} onOpenChange={(v) => !v && setPrevia(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-hidden">
          {previa && (
            <>
              <DialogHeader>
                <DialogTitle>Conferir antes de importar</DialogTitle>
                <DialogDescription>
                  {previa.titulo} · consultado em{" "}
                  {new Date(previa.consultadoEm).toLocaleString("pt-BR")}
                </DialogDescription>
              </DialogHeader>
              <p className="truncate text-[11px] text-muted-foreground">Fonte: {previa.lei.url}</p>
              <dl className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
                {[
                  ["Artigos identificados", previa.relatorio.artigosIdentificados],
                  ["Artigos importados", previa.relatorio.artigosImportados],
                  ["Revogados excluídos", previa.relatorio.revogados],
                  ["Tachados excluídos", previa.relatorio.tachados],
                  ["Duplicações eliminadas", previa.relatorio.duplicacoes],
                ].map(([r, v]) => (
                  <div key={r} className="rounded-md border border-border p-2">
                    <dt className="text-muted-foreground">{r}</dt>
                    <dd className="text-base font-semibold">{v}</dd>
                  </div>
                ))}
                <div className="rounded-md border border-border p-2">
                  <dt className="text-muted-foreground">Situação</dt>
                  <dd className="font-semibold">
                    {previa.relatorio.duvidas.length ? "Revisar" : "Pronto para importar"}
                  </dd>
                </div>
              </dl>
              {previa.relatorio.duvidas.length > 0 && (
                <p className="text-xs text-destructive">
                  Existem dispositivos cuja situação jurídica não pôde ser identificada com segurança.
                  Revise o conteúdo antes de confirmar a importação.
                </p>
              )}
              <pre className="max-h-[40vh] overflow-auto whitespace-pre-wrap rounded-md bg-muted p-3 font-sans text-xs leading-relaxed">
                {previa.texto.slice(0, 20000)}
              </pre>
              <DialogFooter className="gap-2">
                <Button variant="ghost" onClick={() => setPrevia(null)}>
                  Cancelar
                </Button>
                <Button
                  variant="outline"
                  disabled={buscando === previa.lei.id}
                  onClick={() => void buscar(previa.lei, previa.base)}
                >
                  Tentar novamente
                </Button>
                <Button onClick={confirmar}>Confirmar importação</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function LinhaMateria({
  materia,
  historico,
  onMateria,
  onTopico,
  onLeis,
}: {
  materia: MateriaEdital;
  historico: HistoricoRevisao;
  onMateria: (valor: number | undefined) => void;
  onTopico: (topico: string, valor: number | undefined) => void;
  onLeis: (leis: LinkLei[]) => void;
}) {
  const [aberta, setAberta] = useState(false);
  const geral = desempenho(historico, materia.nome);
  const topicos = topicosPorRelevancia(materia);
  /**
   * Só o artigo cobrado: número exato + relevância contada + onde caiu.
   * Comparação por chave normalizada porque o nome da matéria no edital
   * pode variar ("Português" = "Língua Portuguesa", "Informática" =
   * "Noções de Informática"). O que nunca caiu fica numa lista separada,
   * fora do fluxo principal de leitura.
   */
  const chave = chaveMateria(materia.nome);
  /** Todos os cobrados, ordenados do mais para o menos cobrado; Top 7 é destaque, não corte. */
  const artigosCobrados = ordenarPorCobranca(
    LEITURA_RESUMIDA.filter((i) => chaveMateria(i.materia) === chave),
  );
  const nuncaCobrados = NUNCA_COBRADOS.filter((i) => chaveMateria(i.materia) === chave);

  return (
    <li className="border-l-4 border-accent/70">
      <div className="flex w-full flex-wrap items-center gap-x-3 gap-y-1 bg-secondary/60 px-3 py-2.5 text-left">
        <button
          type="button"
          onClick={() => setAberta((v) => !v)}
          className="flex flex-1 items-center gap-x-3 text-left"
        >
          {aberta ? (
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          ) : (
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          )}
          <span className="flex-1 font-display text-sm font-bold">{materia.nome}</span>
        </button>
        <span className="flex items-center gap-1 text-xs">
          Relevância:
          <CampoPct
            valor={materia.relevancia}
            onChange={onMateria}
            titulo={`Relevância de ${materia.nome} na prova`}
          />
        </span>
        <span className="text-xs text-muted-foreground">
          Meu desempenho: {geral.total ? `${geral.taxa}%` : "—"}
        </span>
      </div>

      {aberta && (
        <div className="px-3 py-2">
          {artigosCobrados.length > 0 && (
            <div className="mt-3 rounded-lg border border-border p-3">
              <p className="text-xs font-semibold">Só o artigo cobrado — leia só isto</p>
              <p className="text-xs text-muted-foreground">
                Todos os cobrados, do mais para o menos cobrado. Os 7 primeiros são o Top 7 da
                matéria. Número exato do artigo, relevância contada e onde ele caiu.
              </p>
              <ul className="mt-2 space-y-2">
                {artigosCobrados.map((item, indice) => (
                  <li key={item.artigo} className="rounded-md border border-border/70 px-2 py-1.5 text-xs">
                    <span className="font-semibold">
                      {indice + 1}. {item.artigo}
                      {ehTop7(item) && (
                        <span className="ml-1 rounded bg-primary px-1 py-0.5 text-[10px] font-bold text-primary-foreground">
                          TOP 7
                        </span>
                      )}
                    </span>
                    {ehTop7(item) ? (
                      <GuiaTop7 item={item} />
                    ) : (
                      <>
                        <span className="block text-muted-foreground">{item.resumo}</span>
                        <span className="block font-semibold">
                          Relevância:{" "}
                          {item.questoes != null
                            ? `${item.questoes} questões em ${item.provas} provas`
                            : `em ${item.provas} provas`}
                        </span>
                        {item.exemplo && (
                          <span className="block text-muted-foreground">{item.exemplo}</span>
                        )}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {topicos.length === 0 ? (
            <p className="py-2 text-xs text-muted-foreground">
              Nenhum tópico cadastrado para esta matéria.
            </p>
          ) : (
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-2 text-left font-medium">Assunto analisado</th>
                  <th className="py-2 text-right font-medium">Relev. na disciplina</th>
                  <th className="py-2 text-right font-medium">Relev. geral</th>
                  <th className="py-2 text-right font-medium">Meu desempenho</th>
                  <th className="py-2 text-right font-medium">Praticar</th>
                </tr>
              </thead>
              <tbody>
                {topicos.map((t, i) => {
                  const disciplina = materia.relevanciaTopicos?.[t];
                  const desempenhoTopico = desempenho(historico, materia.nome, t);
                  return (
                    <tr key={t} className="border-b border-border/60 last:border-0">
                      <td className="py-2 pr-2 align-top [overflow-wrap:anywhere]">
                        <span className="text-muted-foreground">{i + 1}. </span>
                        {t}
                      </td>
                      <td className="py-2 text-right align-top">
                        <CampoPct
                          valor={disciplina}
                          onChange={(v) => onTopico(t, v)}
                          titulo={`Relevância de "${t}" dentro de ${materia.nome}`}
                        />
                      </td>
                      <td
                        className={`py-2 text-right align-top ${cor(relevanciaGeral(materia, t))}`}
                      >
                        {pct(relevanciaGeral(materia, t))}
                      </td>
                      <td className="py-2 text-right align-top text-muted-foreground">
                        {desempenhoTopico.total
                          ? `${desempenhoTopico.taxa} % em ${desempenhoTopico.total} questões`
                          : "0 % em 0 questões"}
                      </td>
                      <td className="py-2 pl-2 align-top">
                        <div className="flex justify-end">
                          <IrParaQuestoes materia={materia.nome} assunto={t} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
          {nuncaCobrados.length > 0 && (
            <p className="mt-2 text-xs text-muted-foreground">
              Estudar do zero — nunca caiu:{" "}
              {nuncaCobrados.map((i) => i.artigo).join("; ")}.
            </p>
          )}
          <LeisDaMateria materia={materia} onLeis={onLeis} />
        </div>
      )}
    </li>
  );
}

/** Detalhamento de relevância das matérias e assuntos do edital. */
export function EditalRelevancia({
  aberto = true,
  onAlternar = () => {},
}: {
  /**
   * Nasce aberto quando a tela Hoje não passa nada; a tela Hoje passa
   * fechado (só abre quando o senhor toca) e guarda a escolha no
   * aparelho. O botão é o mesmo do dropdown de cada matéria, com a seta.
   */
  aberto?: boolean;
  onAlternar?: () => void;
}) {
  const { edital, definirMaterias, atualizarMateria } = useEdital();
  const { historico } = useRevisao();
  const { trilha } = useTrilha();

  const definirRelevanciaMateria = (m: MateriaEdital, valor: number | undefined) =>
    atualizarMateria(m.id, valor == null ? { relevancia: undefined } : { relevancia: valor });

  const definirRelevanciaTopico = (m: MateriaEdital, topico: string, valor: number | undefined) => {
    const mapa = { ...(m.relevanciaTopicos ?? {}) };
    if (valor == null) delete mapa[topico];
    else mapa[topico] = valor;
    atualizarMateria(m.id, { relevanciaTopicos: mapa });
  };

  const banca = trilha.banca || edital.bancaAtiva || undefined;
  const cargo = trilha.cargo || edital.cargoAtivo || undefined;
  const macros = macrosDoConcurso(banca, cargo);

  /**
   * Relevância CONTADA de provas reais — sem IA e sem créditos. Preenche
   * os mesmos campos (`relevancia`, `relevanciaTopicos`) que a estimativa
   * da IA preenchia. Tópico sem contagem verificada fica em branco e
   * continua na lista, para estudar do zero. Valores manuais digitados
   * nos campos % são preservados onde não há contagem.
   */
  const calcularContada = () => {
    if (!banca || !cargo) {
      toast.error("Escolha banca e cargo na Trilha antes de calcular a relevância.");
      return;
    }
    const contada = calcularRelevanciaContada(banca, cargo, materiasAtivas(edital));
    const comContagem = contada.filter(
      (c) => c.relevancia != null || Object.keys(c.relevanciaTopicos).length > 0,
    );
    if (!comContagem.length) {
      toast.error("Sem provas contadas para essa banca e cargo — a relevância fica em branco.");
      return;
    }
    definirMaterias(
      edital.materias.map((m) => {
        const c = contada.find((x) => x.materia === m.nome);
        if (!c) return m;
        return {
          ...m,
          relevancia: c.relevancia ?? m.relevancia,
          relevanciaTopicos: { ...(m.relevanciaTopicos ?? {}), ...c.relevanciaTopicos },
        };
      }),
    );
    toast.success("Relevância contada das provas atualizada — sem IA e sem créditos.");
  };

  if (!materiasAtivas(edital).length) return null;

  return (
    <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onAlternar}
          aria-expanded={aberto}
          className="flex flex-1 items-center gap-2 text-left"
        >
          {aberto ? (
            <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
          ) : (
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          )}
          <span className="font-display text-base font-bold">Detalhamento do edital</span>
        </button>
        {aberto && (
          <Button type="button" size="sm" variant="outline" onClick={calcularContada}>
            <Calculator className="mr-2 size-4" /> Calcular relevância contada
          </Button>
        )}
      </div>

      {aberto && (
        <>
          <p className="text-xs text-muted-foreground">
            Relevância de cada matéria na prova e de cada assunto dentro da matéria, com o seu
            desempenho e atalho para praticar. A relevância vem da contagem de provas reais
            (Qconcursos + PDFs enviados), sem IA e sem créditos — tópico sem contagem fica em
            branco e continua na lista, para estudar do zero.
          </p>

      {macros.length > 0 && (
        <div className="rounded-lg border border-border p-3">
          <p className="text-sm font-semibold">Foque primeiro — macros contados das provas</p>
          <p className="text-xs text-muted-foreground">
            O que estudar primeiro, direto ao ponto, só com contagem verificada de provas reais.
          </p>
          <ul className="mt-2 space-y-2">
            {macros.map((macro) => (
              <li
                key={macro.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/70 px-2 py-1.5 text-xs"
              >
                <span className="min-w-0 flex-1">
                  <span className="font-semibold">{macro.titulo}</span>
                  <span className="block text-muted-foreground">{macro.descricao}</span>
                  <span className="block font-semibold">{macro.pesoTexto}</span>
                  {macro.observacao && (
                    <span className="block text-muted-foreground">{macro.observacao}</span>
                  )}
                </span>
                <IrParaQuestoes materia={macro.materia} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
        {materiasPorRelevancia(edital).map((m) => (
          <LinhaMateria
            key={m.id}
            materia={m}
            historico={historico}
            onMateria={(v) => definirRelevanciaMateria(m, v)}
            onTopico={(t, v) => definirRelevanciaTopico(m, t, v)}
            onLeis={(leis) => atualizarMateria(m.id, { leis })}
          />
        ))}
      </ul>
        </>
      )}
    </section>
  );
}
