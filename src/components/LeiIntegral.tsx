import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  List,
  Loader2,
  ScrollText,
  Search,
  Star,
} from "lucide-react";
import { alternarFavorito, chaveFavorito, useFavoritos } from "@/lib/favoritos";
import {
  alternarArtigoOculto,
  alternarParagrafoOculto,
  chaveArtigo,
  chaveLei,
  chaveParagrafo,
  normalizarTrecho,
  ocultarTrecho,
  reexibirTrecho,
  reexibirTudo,
  useOcultos,
} from "@/lib/ocultos";
import { corrigirCodificacao, limparRevogadosDaLeitura } from "@/lib/limpeza-lei";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type ArtigoIntegral, type LeiIntegral as LeiIntegralTipo } from "@/lib/ai.functions";
import { lerTextoAnexo } from "@/lib/anexos-store";
import { OrigemCobranca, SeloIncidencia, useIncidenciaDaNorma } from "@/components/SeloIncidencia";
import { AnotacaoArtigo } from "@/components/AnotacaoArtigo";
import { estrelasDoArtigo, salvarEstrelas, useAnotacoes } from "@/lib/anotacoes-lei";
import { definirLeiAtual } from "@/lib/tempo-estudo";
import { EVENTO_SUMARIO_FILTROS, useModeloTela } from "@/lib/modelo-tela";
import {
  artigosDoCapitulo,
  artigosDosAssuntos,
  completarArtigosAusentes,
  fatiarPorPaginas,
  lerFaixa,
  lerVadeMecum,
  montarArvoreLei,
  numeroArtigo,
  referenciaArtigo,
  type NoTituloLei,
  type LeiDoPdf,
} from "@/lib/vademecum";
import {
  faixaDaNorma,
  GRUPOS_VADE_MECUM,
  MAPA_VADE_MECUM,
  normaDoTopico,
  normasDoEdital,
} from "@/lib/mapa-vademecum";
import {
  leiDoConcurso,
  editalRestrito,
  ehLinkReal,
  leisDaMateria,
  materiasAtivas,
  topicosDaMateria,
  useEdital,
  type LinkLei,
} from "@/lib/edital";
import { buscarLeiOficial, buscarLeiPorUrl } from "@/lib/leis-url.functions";
import {
  leiDoCatalogoParaCompletar,
  leiSalvaCorrespondente,
  opcoesSeletorLei,
} from "@/lib/leis-estudo";
import {
  COR_ESTRELA,
  artigosCobradosDaMateriaNaLei,
  itensDaMateria,
  mesmaLei,
  artigosExatosDoItem,
  rotuloNivel,
  type NivelEstrela,
} from "@/lib/leis-resumidas";
import {
  evidenciasIncisosDoArtigo,
  incisosCobradosDoArtigo,
  incisosMarcadosPeloSenhorDoArtigo,
  marcacaoCobradosPorParagrafo,
  incisosTreinadosVarianteDoArtigo,
} from "@/lib/incisos-cobrados";
import { cliqueSelecionaTop7, idAlvoTop7 } from "@/lib/classificacao-top7";
import { SeloClassificacaoTop7 } from "@/components/ClassificacaoTop7";

/** Realça as ocorrências da palavra-chave dentro do texto legal. */
function Realce({ texto, termo }: { texto: string; termo: string }) {
  const t = termo.trim();
  if (t.length < 2) return <>{texto}</>;
  const partes = texto.split(new RegExp(`(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
  return (
    <>
      {partes.map((p, i) =>
        p.toLowerCase() === t.toLowerCase() ? (
          <mark key={i} className="rounded bg-mark-yellow/40 px-0.5 text-foreground">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

type Pedaco = { texto: string; oculto: boolean };

/** Quebra o texto nos trechos que o candidato escondeu. */
function partirOcultos(texto: string, trechos: string[]): Pedaco[] {
  let pedacos: Pedaco[] = [{ texto, oculto: false }];
  for (const trecho of [...trechos].sort((a, b) => b.length - a.length)) {
    const proximos: Pedaco[] = [];
    for (const p of pedacos) {
      if (p.oculto) {
        proximos.push(p);
        continue;
      }
      let resto = p.texto;
      let i = resto.indexOf(trecho);
      while (i >= 0) {
        if (i > 0) proximos.push({ texto: resto.slice(0, i), oculto: false });
        proximos.push({ texto: trecho, oculto: true });
        resto = resto.slice(i + trecho.length);
        i = resto.indexOf(trecho);
      }
      if (resto) proximos.push({ texto: resto, oculto: false });
    }
    pedacos = proximos;
  }
  return pedacos;
}

/**
 * Texto legal com realce da busca, trechos escondidos e ação "Ocultar" ao
 * selecionar um pedaço com o dedo ou com o mouse.
 */
function TextoOcultavel({
  texto,
  termo,
  lei,
  trechos,
  mostrarOcultos,
}: {
  texto: string;
  termo: string;
  /** Nome da lei: o trecho escondido vale para o arquivo inteiro. */
  lei: string;
  trechos: string[];
  mostrarOcultos: boolean;
}) {
  const [selecao, setSelecao] = useState<{ texto: string; x: number; y: number } | null>(null);

  const capturar = () => {
    const sel = typeof window !== "undefined" ? window.getSelection() : null;
    const bruto = normalizarTrecho(sel?.toString() ?? "");
    if (!sel || sel.isCollapsed || bruto.length < 2 || !texto.includes(bruto)) {
      setSelecao(null);
      return;
    }
    const r = sel.getRangeAt(0).getBoundingClientRect();
    setSelecao({ texto: bruto, x: r.left + r.width / 2, y: r.top });
  };

  const pedacos = partirOcultos(texto, trechos);

  return (
    <>
      <span onMouseUp={capturar} onTouchEnd={capturar}>
        {pedacos.map((p, i) =>
          p.oculto ? (
            <button
              key={i}
              type="button"
              title="Trecho oculto — toque para mostrar"
              aria-label="Mostrar trecho oculto"
              onClick={() => reexibirTrecho(lei, p.texto)}
              className="mx-0.5 rounded bg-muted px-1 text-xs align-middle text-muted-foreground"
            >
              {mostrarOcultos ? <span className="line-through opacity-70">{p.texto}</span> : "▪▪▪"}
            </button>
          ) : (
            <Realce key={i} texto={p.texto} termo={termo} />
          ),
        )}
      </span>
      {selecao && (
        <span
          className="fixed z-50 -translate-x-1/2 -translate-y-full"
          style={{ left: selecao.x, top: selecao.y - 6 }}
        >
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              ocultarTrecho(lei, selecao.texto);
              window.getSelection()?.removeAllRanges();
              setSelecao(null);
            }}
            className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground shadow-lg"
          >
            <EyeOff className="size-3" /> Ocultar
          </button>
        </span>
      )}
    </>
  );
}

function combina(a: ArtigoIntegral, termo: string) {
  const t = termo.trim().toLowerCase();
  if (t.length < 2) return true;
  return `${a.referencia} ${a.rubrica ?? ""} ${a.texto} ${(a.paragrafos ?? []).join(" ")}`.toLowerCase().includes(t);
}

const idArtigo = (a: ArtigoIntegral, i: number) =>
  `art-${i}-${a.referencia.replace(/[^\w]+/g, "-").toLowerCase()}`;

type Indexado = { artigo: ArtigoIntegral; indice: number };
type NoTitulo = NoTituloLei<Indexado>;

/** Agrupa só consecutivos, na ordem legal (montarArvoreLei). */
const montarArvore = montarArvoreLei;

function Sumario({
  arvore,
  marcados,
  onIr,
  top7,
  cobrados,
  niveis,
  lei,
  materia,
}: {
  arvore: NoTitulo[];
  marcados: string[];
  onIr: (id: string) => void;
  /** Artigos do Top 7 da matéria (contados) — ★ cheia no chip, na cor do nível. */
  top7: Set<string>;
  /** Todos os artigos cobrados da matéria — ★ azul clara no chip. */
  cobrados: Set<string>;
  /** Nível de estrelas por número de artigo (0 = nunca cobrado, sem estrela). */
  niveis: Map<string, NivelEstrela>;
  /** Lei aberta — para a estrela dourada de inciso cobrado no chip. */
  lei: string;
  /** Matéria aberta — inciso de lei em duas matérias (9.099) não vaza. */
  materia: string;
}) {
  const [abertos, setAbertos] = useState<string[]>([]);
  const alternar = (chave: string) =>
    setAbertos((atual) =>
      atual.includes(chave) ? atual.filter((c) => c !== chave) : [...atual, chave],
    );

  return (
    <nav
      aria-label="Sumário da lei"
      className="rounded-lg border border-border/70 bg-secondary/40 p-3"
    >
      <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
        <List className="size-3.5" /> Sumário
      </p>
      {(top7.size > 0 || cobrados.size > 0) && (
        <p className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Star className={`size-3 ${COR_ESTRELA[5]}`} fill="currentColor" aria-hidden /> Top 7 — 5★
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className={`size-3 ${COR_ESTRELA[4]}`} fill="currentColor" aria-hidden /> Top 7 — 4★
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className={`size-3 ${COR_ESTRELA[3]}`} fill="currentColor" aria-hidden /> Top 7 — 3★
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className={`size-3 ${COR_ESTRELA[2]}`} fill="currentColor" aria-hidden /> Cobrado fora do Top 7
          </span>
          <span className="inline-flex items-center gap-1">
            <Star className="size-3 fill-amber-400 text-amber-400" fill="currentColor" aria-hidden /> Inciso cobrado
          </span>
        </p>
      )}
      <ul className="space-y-1.5 text-sm">
        {arvore.map((titulo) => {
          const chaveT = `t:${titulo.nome}`;
          const abertoT = abertos.includes(chaveT);
          return (
            <li key={chaveT}>
              <button
                type="button"
                onClick={() => alternar(chaveT)}
                className="flex w-full items-start gap-1.5 text-left font-semibold"
              >
                {abertoT ? (
                  <ChevronDown className="mt-0.5 size-3.5 shrink-0" />
                ) : (
                  <ChevronRight className="mt-0.5 size-3.5 shrink-0" />
                )}
                <span className="text-xs">{titulo.nome}</span>
              </button>

              {abertoT && (
                <ul className="ml-4 mt-1 space-y-1">
                  {titulo.capitulos.map((capitulo) => {
                    const chaveC = `${chaveT}|c:${capitulo.nome}`;
                    const abertoC = abertos.includes(chaveC);
                    return (
                      <li key={chaveC}>
                        {capitulo.nome && (
                          <button
                            type="button"
                            onClick={() => alternar(chaveC)}
                            className="flex w-full items-start gap-1.5 text-left"
                          >
                            {abertoC ? (
                              <ChevronDown className="mt-0.5 size-3.5 shrink-0" />
                            ) : (
                              <ChevronRight className="mt-0.5 size-3.5 shrink-0" />
                            )}
                            <span className="text-xs text-muted-foreground">{capitulo.nome}</span>
                          </button>
                        )}

                        {(abertoC || !capitulo.nome) && (
                          <ul className={capitulo.nome ? "ml-5 mt-1 space-y-1" : "space-y-1"}>
                            {capitulo.secoes.map((secao) => (
                              <li key={`${chaveC}|s:${secao.nome}`}>
                                {secao.nome && (
                                  <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                                    {secao.nome}
                                  </p>
                                )}
                                <ul className="flex flex-wrap gap-1.5 py-1">
                                  {secao.artigos.map(({ artigo, indice }) => {
                                    const marcado = marcados.includes(
                                      `${artigo.referencia} — ${artigo.texto}`,
                                    );
                                    const n = referenciaArtigo(artigo);
                                    const nivel: NivelEstrela = niveis.get(n) ?? 0;
                                    const ehTop7 = nivel >= 3;
                                    const ehCobrado = cobrados.has(n);
                                    return (
                                      <li key={idArtigo(artigo, indice)}>
                                        <button
                                          type="button"
                                          onClick={() => onIr(idArtigo(artigo, indice))}
                                          title={
                                            nivel > 0
                                              ? rotuloNivel(nivel)
                                              : undefined
                                          }
                                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] ${
                                            marcado
                                              ? "border-primary bg-primary/10 font-semibold text-primary"
                                              : ehTop7
                                                ? "border-border bg-background font-semibold text-foreground"
                                                : ehCobrado
                                                  ? "border-border bg-background font-medium text-foreground"
                                                  : "border-border bg-background text-muted-foreground"
                                          }`}
                                        >
                                          {nivel > 0 ? (
                                            <Star
                                              className={`size-3 ${COR_ESTRELA[nivel as Exclude<NivelEstrela, 0>]}`}
                                              fill="currentColor"
                                              aria-hidden
                                            />
                                          ) : null}
                                          {incisosCobradosDoArtigo(lei, referenciaArtigo(artigo), "VUNESP", materia).length > 0 ? (
                                            <Star
                                              className="size-3 fill-amber-400 text-amber-400"
                                              fill="currentColor"
                                              aria-label="Inciso cobrado em prova"
                                            />
                                          ) : null}
                                          {artigo.referencia}
                                        </button>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function LeiIntegralPainel({
  materia,
  capitulo,
  marcados,
  pdfsLei = [],
  leiAberta,
  onAlternarMarcado,
  onCarregado,
}: {
  materia: string;
  capitulo: string;
  contexto: string | null;
  marcados: string[];
  /** PDFs de lei anexados (nome já sem o prefixo interno). */
  pdfsLei?: { nome: string; chars: number }[];
  /** Lei tocada na lista da tela Leis: abre-se primeiro pelo link dela. */
  leiAberta?: LinkLei | null;
  onAlternarMarcado: (trecho: string) => void;
  onCarregado?: (lei: LeiIntegralTipo) => void;
}) {
  const modeloTela = useModeloTela();
  const [sumarioAberto, setSumarioAberto] = useState(false);
  const sumarioRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // ☰ do topo em Leis: expande E rola a tela até o painel (ordem dele 25/12).
    const abrirERolar = () => {
      setSumarioAberto(true);
      requestAnimationFrame(() => {
        sumarioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    window.addEventListener(EVENTO_SUMARIO_FILTROS, abrirERolar);
    return () => window.removeEventListener(EVENTO_SUMARIO_FILTROS, abrirERolar);
  }, []);
  const [termo, setTermo] = useState("");
  const [faixa, setFaixa] = useState("");
  const [soMarcados, setSoMarcados] = useState(false);
  const [soFavoritos, setSoFavoritos] = useState(false);
  const [soTop7, setSoTop7] = useState(false);
  const [soAssuntos, setSoAssuntos] = useState(false);
  const [modoLeitura, setModoLeitura] = useState<"todos" | "alta" | "incidencia" | "anotados">("todos");
  const anotacoes = useAnotacoes();
  const [emFoco, setEmFoco] = useState<string | null>(null);
  const { favoritos } = useFavoritos();
  const [arquivo, setArquivo] = useState("");
  const [leisPdf, setLeisPdf] = useState<LeiDoPdf[]>([]);
  const [leiPdfSel, setLeiPdfSel] = useState("");
  const [soCapitulo, setSoCapitulo] = useState(true);
  const sugerido = useMemo(() => normaDoTopico(`${capitulo} ${materia}`), [capitulo, materia]);
  const [itemMapa, setItemMapa] = useState("");
  const { edital } = useEdital();
  const bancaAtiva = (edital.bancaAtiva ?? "").trim().toUpperCase();
  /**
   * Artigos cobrados desta lei a preservar mesmo revogados depois da
   * prova (art. 108 das Normas da Corregedoria, 27/12/2026): o texto
   * oficial tachado deles não sai na busca nem na limpeza da leitura.
   */
  const manterRevogadosDaLei = (tituloLei: string): string[] =>
    bancaAtiva && bancaAtiva !== "VUNESP"
      ? []
      : [...artigosCobradosDaMateriaNaLei(materia, tituloLei).cobrados];
  const [soDoEdital, setSoDoEdital] = useState(true);
  const [limparPdf, setLimparPdf] = useState(true);
  const [mostrarOcultos, setMostrarOcultos] = useState(false);
  /** De onde veio o texto exibido: do link da lei ou do PDF/texto salvo. */
  const [fonte, setFonte] = useState<"link" | "pdf" | null>(null);
  /** Aviso curto quando o link falha e a leitura cai para o PDF salvo. */
  const [avisoLink, setAvisoLink] = useState<string | null>(null);
  /** Lei do catálogo oficial escolhida no seletor (valor "catalogo:<url>"). */
  const [selecaoCatalogo, setSelecaoCatalogo] = useState("");
  /** Artigo ausente no texto salvo, completado pelo texto oficial. */
  const [avisoCompleta, setAvisoCompleta] = useState<string | null>(null);
  const { ocultos } = useOcultos();

  /** Normas do Vade Mecum cobradas pelo edital/banca/cargo em estudo. */
  const normasEdital = useMemo(() => normasDoEdital(materiasAtivas(edital)), [edital]);

  /** Entram as leis cujo assunto consta no Detalhamento do concurso em estudo. */
  const pdfsPermitidos = useMemo(() => {
    if (!editalRestrito(edital)) return pdfsLei;
    return pdfsLei.filter((p) => leiDoConcurso(edital, p.nome));
  }, [edital, pdfsLei]);


  const filtrando = soDoEdital && normasEdital.length > 0;
  const itensEdital = useMemo(() => new Set(normasEdital.map((n) => n.item)), [normasEdital]);
  const visiveis = filtrando ? normasEdital : MAPA_VADE_MECUM;

  const itemAtivo = useMemo(() => {
    const preferido = itemMapa || sugerido?.item || "";
    if (!filtrando) return preferido;
    if (preferido && itensEdital.has(preferido)) return preferido;
    return sugerido && itensEdital.has(sugerido.item)
      ? sugerido.item
      : (normasEdital[0]?.item ?? "");
  }, [itemMapa, sugerido, filtrando, itensEdital, normasEdital]);
  const normaAtiva = MAPA_VADE_MECUM.find((m) => m.item === itemAtivo) ?? null;
  const faixaAtiva = normaAtiva ? faixaDaNorma(normaAtiva.item) : null;

  /** Leis salvas que estão cadastradas nesta matéria (Detalhamento do edital). */
  const leisDaMinhaMateria = useMemo(() => {
    const alvo = materiasAtivas(edital).find(
      (m) => m.nome.trim().toLowerCase() === materia.trim().toLowerCase(),
    );
    const links = alvo ? leisDaMateria(alvo) : [];
    if (!links.length) return { nomes: [] as string[], links };
    const nomes = pdfsPermitidos
      .filter((p) => {
        const n = p.nome.trim().toLowerCase();
        return links.some((l) => {
          if ((l.anexo ?? "").trim().toLowerCase() === n) return true;
          const t = l.titulo.trim().toLowerCase();
          const numero = l.titulo.replace(/\D/g, "").slice(0, 6);
          return (t.length > 4 && n.includes(t)) || (numero.length >= 4 && n.includes(numero));
        });
      })
      .map((p) => p.nome);
    return { nomes, links };
  }, [edital, materia, pdfsPermitidos]);

  const daMateria = useMemo(() => new Set(leisDaMinhaMateria.nomes), [leisDaMinhaMateria.nomes]);

  /** Leis salvas com as desta matéria primeiro. */
  const pdfsOrdenados = useMemo(
    () =>
      [...pdfsPermitidos].sort(
        (a, b) => Number(daMateria.has(b.nome)) - Number(daMateria.has(a.nome)),
      ),
    [pdfsPermitidos, daMateria],
  );

  /** Seletor: leis da matéria primeiro (salva ou catálogo oficial), depois as demais salvas. */
  const opcoesLei = useMemo(
    () =>
      opcoesSeletorLei(
        materia,
        pdfsOrdenados.map((p) => ({ nome: p.nome, chars: p.chars, daMateria: daMateria.has(p.nome) })),
        bancaAtiva || "VUNESP",
      ),
    [materia, pdfsOrdenados, daMateria, bancaAtiva],
  );

  // Nunca abre automaticamente uma lei de outro concurso: só a escolhida ou a desta matéria.
  const escolhidoValido = arquivo && pdfsPermitidos.some((p) => p.nome === arquivo) ? arquivo : "";
  const arquivoAtivo =
    escolhidoValido ||
    leisDaMinhaMateria.nomes[0] ||
    (editalRestrito(edital) ? "" : pdfsOrdenados[0]?.nome || "");

  /**
   * Texto salvo que não abre (sem artigos localizados): cai para o
   * texto oficial da MESMA lei pelo catálogo — a Lei 10.261/1968 salva
   * não abria e nenhuma outra lei pode entrar no lugar (27/12/2026).
   */
  const oficialTentadoRef = useRef(new Set<string>());
  const abrirOficialDaMesmaLei = async (nome: string): Promise<boolean> => {
    const catalogo = leiDoCatalogoParaCompletar(materia, nome, bancaAtiva || "VUNESP");
    if (!catalogo || oficialTentadoRef.current.has(catalogo.url)) return false;
    oficialTentadoRef.current.add(catalogo.url);
    try {
      const r = await buscarLeiPorUrl({
        data: { url: catalogo.url, manterRevogados: manterRevogadosDaLei(catalogo.titulo) },
      });
      if (!r.ok) return false;
      const leis = lerVadeMecum(r.texto);
      if (!leis.some((l) => l.artigos.length > 0)) return false;
      setLeisPdf(leis);
      setLeiPdfSel(leis[0]?.nome ?? "");
      setFonte("link");
      const total = leis.reduce((s, l) => s + l.artigos.length, 0);
      toast.success(`${total} artigo(s) lidos do texto oficial de “${catalogo.titulo}”.`);
      onCarregado?.({
        materia,
        capitulo,
        base_legal: leis.map((l) => l.nome).join(" · "),
        artigos: leis.flatMap((l) => l.artigos),
      });
      return true;
    } catch {
      return false;
    }
  };

  const mutPdf = useMutation({
    mutationFn: async ({ nome, item }: { nome: string; item: string }) => {
      const texto = corrigirCodificacao(await lerTextoAnexo(nome));
      if (!texto)
        throw new Error("O texto deste PDF não está mais salvo. Reanexe o arquivo em Inclusão.");
      const faixaPaginas = item ? faixaDaNorma(item) : null;
      if (faixaPaginas) {
        const recorte = fatiarPorPaginas(texto, faixaPaginas[0], faixaPaginas[1]);
        if (recorte.trim().length > 200) return lerVadeMecum(recorte);
        toast.info("As páginas do mapa não foram localizadas neste PDF; lendo o arquivo inteiro.");
      }
      return lerVadeMecum(texto);
    },
    onSuccess: (leis, { nome }) => {
      setLeisPdf(leis);
      setLeiPdfSel(leis[0]?.nome ?? "");
      setFonte("pdf");

      if (!leis.length) {
        void abrirOficialDaMesmaLei(nome).then((abriu) => {
          if (!abriu) toast.error("Não foi possível localizar artigos neste PDF.");
        });
        return;
      }
      const total = leis.reduce((s, l) => s + l.artigos.length, 0);
      toast.success(`${total} artigo(s) extraídos de “${nome}”.`);
      onCarregado?.({
        materia,
        capitulo,
        base_legal: leis.map((l) => l.nome).join(" · "),
        artigos: leis.flatMap((l) => l.artigos),
      });
    },
    onError: (e: Error, { nome }) => {
      void abrirOficialDaMesmaLei(nome).then((abriu) => {
        if (!abriu) toast.error(e.message || "Falha ao ler o PDF anexado.");
      });
    },
  });

  /**
   * Selecionar a lei já abre os artigos e o texto abaixo, como antes:
   * a seleção é o start, sem precisar clicar em botão e sem IA.
   * O botão abaixo fica só como start/recarregar manual.
   * Só recarrega quando a lei selecionada muda — trocar de matéria
   * e voltar recarrega, digitar o capítulo não recarrega.
   */
  const lidoRef = useRef("");
  useEffect(() => {
    // Lei do catálogo aberta não é sobrescrita pela salva da matéria.
    if (selecaoCatalogo) return;
    const alvo = arquivoAtivo;
    if (!alvo) {
      lidoRef.current = "";
      setLeisPdf([]);
      setLeiPdfSel("");
      return;
    }
    if (lidoRef.current === alvo) return;
    if (mutPdf.isPending) return;
    lidoRef.current = alvo;
    mutPdf.mutate({ nome: alvo, item: itemAtivo });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arquivoAtivo, selecaoCatalogo]);

  /**
   * Abrir uma lei da lista lê primeiro o LINK dela; se o link não
   * funcionar (não abre, não responde ou não dá para extrair artigos),
   * cai para o PDF/texto salvo da matéria. O texto lido do link nunca é
   * salvo automaticamente — "Buscar texto" continua sendo o caminho que
   * salva. Os artigos do link passam pelo mesmo `leisPdf`, então o Top 7
   * selecionado ao abrir continua valendo para eles.
   */
  const leiAbertaId = leiAberta?.id ?? "";
  useEffect(() => {
    if (!leiAberta) return;
    const opcao = opcoesLei.find(
      (o) => o.tipo === "catalogo" && o.url && o.url === (leiAberta.url ?? ""),
    );
    setSelecaoCatalogo(opcao?.valor ?? "");
    let cancelado = false;
    setAvisoLink(null);
    void (async () => {
      const url = leiAberta.url ?? "";
      if (ehLinkReal(url)) {
        try {
          const r = await buscarLeiPorUrl({
            data: { url, manterRevogados: manterRevogadosDaLei(leiAberta.titulo) },
          });
          if (!cancelado && r.ok) {
            const leis = lerVadeMecum(r.texto);
            if (leis.some((l) => l.artigos.length > 0)) {
              setLeisPdf(leis);
              setLeiPdfSel(leis[0]?.nome ?? "");
              setFonte("link");
              const total = leis.reduce((s, l) => s + l.artigos.length, 0);
              toast.success(`${total} artigo(s) lidos do link.`);
              onCarregado?.({
                materia,
                capitulo,
                base_legal: leis.map((l) => l.nome).join(" · "),
                artigos: leis.flatMap((l) => l.artigos),
              });
              return;
            }
          }
        } catch {
          // cai para o PDF abaixo
        }
        if (!cancelado) setAvisoLink("O link não abriu — mostrando o PDF salvo.");
      }
      if (cancelado) return;
      // Fallback: só o PDF/texto salvo da MESMA lei. Cair na primeira
      // lei salva da matéria mostrava a Lei 9.099 ao abrir o CPC
      // (defeito 25/12/2026) — lei diferente nunca substitui a aberta.
      const nomePdf =
        leiSalvaCorrespondente(leiAberta, pdfsPermitidos) ?? "";
      setFonte("pdf");
      if (!nomePdf) {
        setLeisPdf([]);
        setLeiPdfSel("");
        setAvisoLink(
          `O link de “${leiAberta.titulo}” não abriu e não há texto salvo desta lei. Nenhuma outra lei foi mostrada no lugar.`,
        );
        toast.error("O link não abriu e esta lei não tem texto salvo.");
        return;
      }
      setSelecaoCatalogo("");
      // Marca como já lido para o efeito do arquivo não recarregar o mesmo PDF.
      lidoRef.current = nomePdf;
      setArquivo(nomePdf);
      try {
        await mutPdf.mutateAsync({ nome: nomePdf, item: itemAtivo });
      } catch {
        // o erro já é avisado pela leitura do arquivo
      }
    })();
    return () => {
      cancelado = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leiAbertaId]);

  /** Abre lei do catálogo oficial pelo link; se falhar, nenhuma outra lei entra no lugar. */
  const abrirLeiCatalogo = async (valor: string) => {
    const opcao = opcoesLei.find((o) => o.valor === valor);
    if (!opcao?.url && !opcao?.texto) return;
    setSelecaoCatalogo(valor);
    setAvisoLink(null);
    setAvisoCompleta(null);
    // Texto oficial embutido no aplicativo (Res. 850/2021, Res.
    // 963/2025 e Regimento Interno do TJSP, PDFs oficiais de
    // 27/12/2026): abre direto, sem depender do link.
    if (opcao.texto) {
      const leis = lerVadeMecum(opcao.texto).map((l) => ({ ...l, nome: opcao.titulo }));
      if (leis.some((l) => l.artigos.length > 0)) {
        setLeisPdf(leis);
        setLeiPdfSel(leis[0]?.nome ?? "");
        setFonte("link");
        const total = leis.reduce((soma, l) => soma + l.artigos.length, 0);
        toast.success(`${total} artigo(s) lidos do texto oficial.`);
        onCarregado?.({
          materia,
          capitulo,
          base_legal: leis.map((l) => l.nome).join(" · "),
          artigos: leis.flatMap((l) => l.artigos),
        });
        return;
      }
    }
    try {
      const r = await buscarLeiPorUrl({
        data: { url: opcao.url ?? "", manterRevogados: manterRevogadosDaLei(opcao.titulo) },
      });
      if (r.ok) {
        const leis = lerVadeMecum(r.texto);
        if (leis.some((l) => l.artigos.length > 0)) {
          setLeisPdf(leis);
          setLeiPdfSel(leis[0]?.nome ?? "");
          setFonte("link");
          const total = leis.reduce((soma, l) => soma + l.artigos.length, 0);
          toast.success(`${total} artigo(s) lidos do texto oficial.`);
          onCarregado?.({
            materia,
            capitulo,
            base_legal: leis.map((l) => l.nome).join(" · "),
            artigos: leis.flatMap((l) => l.artigos),
          });
          return;
        }
      }
    } catch {
      // erro honesto abaixo
    }
    setLeisPdf([]);
    setLeiPdfSel("");
    setAvisoLink(
      `O texto oficial de “${opcao.titulo}” não abriu agora. Nenhuma outra lei foi mostrada no lugar — toque em “Abrir lei” para tentar de novo.`,
    );
    toast.error("O texto oficial não abriu agora.");
  };

  const leiPdfAtiva = leisPdf.find((l) => l.nome === leiPdfSel) ?? leisPdf[0];
  const baseLegal = leiPdfAtiva?.nome ?? "";
  // Texto sem cabeçalho de lei vira "Legislação anexada" no parser: a
  // identidade para casar o Top 7 vem então da lei tocada na lista ou
  // do arquivo aberto — sem isto o conjunto vinha vazio e o filtro
  // "Ver só o Top 7" nem aparecia (defeito de 25/12/2026).
  const identidadeLei =
    baseLegal && baseLegal !== "Legislação anexada"
      ? baseLegal
      : (leiAberta?.titulo ?? arquivoAtivo ?? baseLegal);
  const incidencia = useIncidenciaDaNorma(baseLegal);

  /** Informa ao relógio automático qual lei está aberta (ou nenhuma). */
  useEffect(() => {
    definirLeiAtual(baseLegal || arquivoAtivo || null);
  }, [baseLegal, arquivoAtivo]);

  /**
   * Artigos cobrados (contados) da matéria — para marcar o sumário.
   * Fonte: a leitura resumida contada (leis-resumidas.ts), não a incidência
   * das questões importadas. Trocar a matéria recalcula os conjuntos.
   */
  const topsSumario = useMemo(
    () =>
      bancaAtiva && bancaAtiva !== "VUNESP"
        ? { top7: new Set<string>(), top5: new Set<string>(), cobrados: new Set<string>(), niveis: new Map<string, NivelEstrela>() }
        : artigosCobradosDaMateriaNaLei(materia, identidadeLei),
    [materia, identidadeLei, bancaAtiva],
  );

  const brutos = useMemo<ArtigoIntegral[]>(() => {
    const base =
      soCapitulo && capitulo.trim().length > 2
        ? artigosDoCapitulo(leiPdfAtiva?.artigos ?? [], capitulo)
        : (leiPdfAtiva?.artigos ?? []);
    if (!limparPdf) return base;
    // Sem revogados/vetados e sem lixo de rodapé do PDF — mas artigo
    // cobrado revogado depois da prova fica (art. 108 das Normas,
    // filtro 28/29 em 27/12/2026).
    return limparRevogadosDaLeitura(base, topsSumario.cobrados).filter(
      (a) => a.texto.trim().length > 2,
    );
  }, [leiPdfAtiva, capitulo, soCapitulo, limparPdf, topsSumario]);

  /**
   * Referências realmente visíveis na leitura (depois da limpeza).
   * Presença para completação/lacuna conta o visível, não o texto
   * bruto: artigo presente no bruto mas escondido pela limpeza
   * contava como presente e a lacuna nem era nomeada (art. 108).
   */
  const refsVisiveis = useMemo(
    () =>
      new Set(
        (limparPdf
          ? limparRevogadosDaLeitura(leiPdfAtiva?.artigos ?? [], topsSumario.cobrados).filter(
              (a) => a.texto.trim().length > 2,
            )
          : (leiPdfAtiva?.artigos ?? [])
        ).map(referenciaArtigo),
      ),
    [leiPdfAtiva, limparPdf, topsSumario],
  );

  const carregado = leisPdf.length > 0;

  const chavesFavoritas = useMemo(() => new Set(favoritos.map((f) => f.chave)), [favoritos]);
  const ehFavorito = (a: ArtigoIntegral) => chavesFavoritas.has(chaveFavorito(baseLegal, a));

  const artigosOcultos = useMemo(() => new Set(ocultos.artigos), [ocultos.artigos]);
  const paragrafosOcultos = useMemo(() => new Set(ocultos.paragrafos), [ocultos.paragrafos]);
  /** Trechos escondidos valem para a lei inteira (todas as ocorrências no arquivo). */
  const trechosDaLei = useMemo(() => {
    const chave = chaveLei(baseLegal);
    return ocultos.trechos.filter((t) => t.lei === chave).map((t) => t.texto);
  }, [ocultos.trechos, baseLegal]);

  /** Quantas vezes cada trecho escondido aparece no texto visível da lei. */
  const contarOcorrencias = (textos: string[]) =>
    trechosDaLei.reduce(
      (soma, trecho) =>
        soma + textos.reduce((n, t) => n + (trecho ? t.split(trecho).length - 1 : 0), 0),
      0,
    );

  /** Assuntos (tópicos) da matéria selecionada, vindos do Detalhamento do edital. */
  const topicos = useMemo(() => topicosDaMateria(edital, materia), [edital, materia]);

  /**
   * Artigo do Top 7 ausente no texto salvo: completa pelo texto
   * oficial da MESMA lei, só na leitura (defeito 25/12/2026: Lei
   * 9.099 salva sem o art. 3º, filtro com 6 de 7). O texto salvo e as
   * anotações do usuário não são alterados; se o oficial não abrir, a
   * lacuna continua nomeada na tela.
   */
  const completaTentadaRef = useRef(new Set<string>());
  const completaEmCursoRef = useRef(new Set<string>());
  useEffect(() => {
    if (!leiPdfAtiva || topsSumario.top7.size === 0) return;
    const faltantes = [...topsSumario.top7].filter((n) => !refsVisiveis.has(n));
    if (!faltantes.length) {
      // Completado depois do aviso: lacuna antiga não fica contradizendo
      // a tela com o artigo já presente (CPP 396/654, 27/12/2026).
      setAvisoCompleta((prev) =>
        prev?.includes("lacuna") && !prev.includes("completado") ? null : prev,
      );
      return;
    }
    const numero = (t: string) => /(\d{1,3})\.(\d{3})\b/.exec(t)?.slice(1).join("") ?? "";
    // Casa por número OU pelo nome: texto salvo só com o nome do código
    // ("Código de Processo Penal", sem 3.689) não casava e a completação
    // nem começava — arts. 396 e 654 fora do filtro (27/12/2026).
    const catalogo = leiDoCatalogoParaCompletar(materia, identidadeLei, bancaAtiva || "VUNESP");
    if (!catalogo) return;
    const chave = `${catalogo.numero || identidadeLei}|${materia}|${faltantes.join(",")}`;
    // Só marca como tentada DEPOIS de concluir: ao abrir a lei, o texto
    // salvo carrega em etapas e a identidade muda no meio da busca; a
    // versão anterior marcava antes e o cancelamento bloqueava a
    // completação para sempre (art. 3º da Lei 9.099 ausente mesmo após
    // publicar, 27/12/2026).
    if (completaTentadaRef.current.has(chave) || completaEmCursoRef.current.has(chave)) return;
    completaEmCursoRef.current.add(chave);
    let cancelado = false;
    void (async () => {
      try {
        // Duas vias oficiais: endereço do catálogo e, se ele não abrir
        // ou vier sem os artigos faltantes, a busca oficial por
        // número/ano (Planalto + espelho do Senado). Falha silenciosa
        // deixava o filtro cortado sem explicação (27/12/2026).
        const ano = catalogo.ano;
        const textos: string[] = [];
        const r = await buscarLeiPorUrl({
          data: { url: catalogo.url, manterRevogados: faltantes },
        }).catch(() => null);
        if (r?.ok) textos.push(r.texto);
        if (ano) {
          const r2 = catalogo.numero
            ? await buscarLeiOficial({
                data: { numero: catalogo.numero, ano },
              }).catch(() => null)
            : null;
          if (r2?.ok && !textos.includes(r2.texto)) textos.push(r2.texto);
        }
        let oficial: ReturnType<typeof lerVadeMecum>[number] | undefined;
        for (const texto of textos) {
          const oficiais = lerVadeMecum(texto);
          const candidato =
            oficiais.find((l) => catalogo.numero && numero(l.nome) === catalogo.numero) ??
            oficiais.sort((a, b) => b.artigos.length - a.artigos.length)[0];
          if (!candidato) continue;
          const refs = new Set(candidato.artigos.map(referenciaArtigo));
          // Texto oficial pode vir partido em vários trechos pelo parser
          // (códigos longos): se o trecho escolhido não tem os faltantes,
          // completa a partir de todos os trechos da mesma lei aberta.
          oficial = faltantes.every((n) => refs.has(n))
            ? candidato
            : { ...candidato, artigos: oficiais.flatMap((l) => l.artigos) };
          if (faltantes.every((n) => refs.has(n))) break;
        }
        if (cancelado) return;
        if (!oficial) {
          setAvisoCompleta(
            `Artigo(s) ${faltantes.map((n) => `art. ${n}`).join(", ")} do Top 7 não está(ão) no texto salvo e o texto oficial da mesma lei não abriu agora — lacuna nomeada, nada inventado. Abra a lei de novo para tentar outra vez.`,
          );
          return;
        }
        // Completa sobre a lei ATUAL da tela (pelo número), não sobre a
        // cópia capturada quando a busca começou.
        let completados: string[] = [];
        setLeisPdf((atuais) =>
          atuais.map((l) => {
            if (
              l.nome !== leiPdfAtiva.nome &&
              !(catalogo.numero && numero(l.nome) === catalogo.numero)
            )
              return l;
            const r2 = completarArtigosAusentes(l.artigos, oficial.artigos, faltantes);
            completados = r2.completados;
            return r2.completados.length ? { ...l, artigos: r2.artigos } : l;
          }),
        );
        const restantes = faltantes.filter((n) => !completados.includes(n));
        if (!restantes.length) completaTentadaRef.current.add(chave);
        if (completados.length) {
          setAvisoCompleta(
            `Artigo(s) ${completados.map((n) => `art. ${n}`).join(", ")} não estava(m) no texto salvo e foi(ram) completado(s) pelo texto oficial da mesma lei, só para leitura — seu texto salvo não foi alterado.` +
              (restantes.length
                ? ` Ainda falta(m) ${restantes.map((n) => `art. ${n}`).join(", ")}: lacuna nomeada, nada inventado.`
                : ""),
          );
        } else if (restantes.length) {
          setAvisoCompleta(
            `Artigo(s) ${restantes.map((n) => `art. ${n}`).join(", ")} do Top 7 não foi(ram) localizado(s) nem no texto oficial aberto — lacuna nomeada, nada inventado.`,
          );
        }
      } catch {
        // lacuna segue nomeada pelo aviso do filtro; nova abertura tenta de novo
      } finally {
        completaEmCursoRef.current.delete(chave);
      }
    })();
    return () => {
      cancelado = true;
      completaEmCursoRef.current.delete(chave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leiPdfAtiva, topsSumario, materia, identidadeLei, refsVisiveis]);

  /** Trocar de matéria desliga o filtro Top 7: sem ele, uma matéria sem
      Top 7 contado ficaria com a lista vazia e o seletor escondido. */
  useEffect(() => {
    setSoTop7(false);
  }, [materia]);

  /**
   * Abrir a lei já seleciona o Top 7: o texto mostra primeiro só os
   * artigos mais cobrados da matéria — isso é o principal ao abrir.
   * Se a lei aberta não tem nenhum artigo do Top 7 (na lista já
   * filtrada pelo capítulo), o filtro fica desligado e a lei abre
   * inteira, como antes. Desmarcar vale só para aquela abertura:
   * ao abrir outra lei, o Top 7 volta a vir selecionado.
   */
  useEffect(() => {
    if (!leiPdfAtiva) return;
    const temTop7 = brutos.some((a) => topsSumario.cobrados.has(referenciaArtigo(a)));
    setSoTop7(temTop7);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leiPdfAtiva]);

  /** Artigos ligados a esses assuntos, casados localmente (sem IA). */
  const casadosAssuntos = useMemo(
    () =>
      topicos.length
        ? artigosDosAssuntos(brutos, topicos)
        : { artigos: [] as ArtigoIntegral[], assuntosCasados: 0 },
    [brutos, topicos],
  );
  const chavesAssuntos = useMemo(
    () => new Set(casadosAssuntos.artigos.map((a) => chaveArtigo(baseLegal, a))),
    [casadosAssuntos, baseLegal],
  );

  const artigos = useMemo<Indexado[]>(() => {
    const limites = lerFaixa(faixa);
    return brutos
      .map((artigo, indice) => ({ artigo, indice }))
      .filter(({ artigo }) => {
        if (!combina(artigo, termo)) return false;
        if (!mostrarOcultos && artigosOcultos.has(chaveArtigo(baseLegal, artigo))) return false;
        if (soMarcados && !marcados.includes(`${artigo.referencia} — ${artigo.texto}`))
          return false;
        if (soFavoritos && !chavesFavoritas.has(chaveFavorito(baseLegal, artigo))) return false;
        if (soTop7 && !topsSumario.cobrados.has(referenciaArtigo(artigo))) return false;
        if (soAssuntos && !chavesAssuntos.has(chaveArtigo(baseLegal, artigo))) return false;
        if (modoLeitura !== "todos") {
          const inc = incidencia.mapa.get(numeroArtigo(artigo));
          const minhas = estrelasDoArtigo(anotacoes, chaveFavorito(baseLegal, artigo));
          if (modoLeitura === "alta" && inc?.estrelas !== 3 && minhas !== 3) return false;
          if (modoLeitura === "incidencia" && !inc && minhas === 0) return false;
          if (modoLeitura === "anotados" && !anotacoes[chaveFavorito(baseLegal, artigo)]) return false;
        }
        if (limites) {
          const n = numeroArtigo(artigo);
          if (Number.isNaN(n) || n < limites[0] || n > limites[1]) return false;
        }
        return true;
      });
  }, [
    brutos,
    termo,
    faixa,
    soMarcados,
    marcados,
    soFavoritos,
    chavesFavoritas,
    soTop7,
    topsSumario,
    soAssuntos,
    chavesAssuntos,
    modoLeitura,
    incidencia,
    anotacoes,
    baseLegal,
    mostrarOcultos,
    artigosOcultos,
  ]);

  /** Quantos itens desta lei estão escondidos (para o contador e o "reexibir tudo"). */
  const totalOcultosDaLei = useMemo(() => {
    const chaves = new Set(brutos.map((a) => chaveArtigo(baseLegal, a)));
    const arts = ocultos.artigos.filter((c) => chaves.has(c)).length;
    const paras = ocultos.paragrafos.filter((c) => chaves.has(c.split("|p:")[0] ?? "")).length;
    const trechos = contarOcorrencias(brutos.flatMap((a) => [a.texto, ...(a.paragrafos ?? [])]));
    return { arts, paras, trechos, total: arts + paras + trechos };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brutos, baseLegal, ocultos, trechosDaLei]);

  const arvore = useMemo(() => montarArvore(artigos), [artigos]);

  const irPara = (id: string) => {
    setEmFoco(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /** Casa os assuntos, favorita os artigos encontrados e liga o filtro. */
  const casarEFavoritar = (base: ArtigoIntegral[], lei: string) => {
    const { artigos: encontrados, assuntosCasados } = artigosDosAssuntos(base, topicos);
    const casados = encontrados.filter((a) => !artigosOcultos.has(chaveArtigo(lei, a)));
    if (!casados.length) {
      setSoAssuntos(false);
      toast.error(
        `Os assuntos de “${materia}” não aparecem no texto de “${lei}”. Confira o link da lei no Detalhamento do edital.`,
      );
      return;
    }
    let novos = 0;
    for (const a of casados) {
      if (chavesFavoritas.has(chaveFavorito(lei, a))) continue;
      alternarFavorito(a, { lei, materia, capituloEdital: capitulo });
      novos++;
    }
    setSoAssuntos(true);
    toast.success(
      `${casados.length} artigo(s) de ${assuntosCasados} assunto(s) favoritados (${novos} novo(s)).`,
    );
  };

  /** Filtra os artigos ligados aos assuntos da matéria (sem IA). */
  const filtrarPelosAssuntos = async () => {
    if (!topicos.length) {
      toast.error("Cadastre os assuntos desta matéria no Detalhamento do edital.");
      return;
    }
    if (!carregado) {
      if (!arquivoAtivo) {
        toast.error(
          "Cadastre a lei desta matéria no Detalhamento do edital e toque em “Buscar texto”.",
        );
        return;
      }
      try {
        const leis = await mutPdf.mutateAsync({ nome: arquivoAtivo, item: itemAtivo });
        const primeira = leis[0];
        if (!primeira) return;
        casarEFavoritar(primeira.artigos, primeira.nome);
      } catch {
        /* o erro já é avisado pela leitura do arquivo */
      }
      return;
    }
    casarEFavoritar(brutos, baseLegal);
  };

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-card">
      <header className="space-y-1">
        <h2 className="flex items-center gap-2 font-display text-base font-bold">
          <ScrollText className="size-4 text-primary" /> Texto integral (Vade Mecum)
        </h2>
        <p className="text-xs text-muted-foreground">
          Marque os artigos para reler e reforçar com questões reais desta banca.
        </p>
      </header>

      <div className="space-y-1">
        <button
          type="button"
          onClick={filtrarPelosAssuntos}
          className={`w-full rounded-lg border px-3 py-2 text-xs transition-colors ${
            soAssuntos
              ? "border-primary bg-secondary font-semibold text-primary"
              : "border-border text-muted-foreground"
          }`}
        >
          <Star className="mr-1 inline size-3.5 fill-mark-yellow text-mark-yellow" fill="currentColor" /> Assuntos da matéria (★)
        </button>
        <p className="text-[11px] text-muted-foreground">
          Sem IA: mantém só os artigos ligados aos assuntos de “{materia || "sua matéria"}” para
          reler e reforçar com questões reais desta banca.
        </p>
        {soAssuntos && (
          <button
            type="button"
            onClick={() => setSoAssuntos(false)}
            className="text-[11px] font-semibold text-primary underline"
          >
            Ver todos os artigos de novo
          </button>
        )}
      </div>

      {leisDaMinhaMateria.links.length > 0 &&
        leisDaMinhaMateria.nomes.length === 0 &&
        !leisDaMinhaMateria.links.some((l) => ehLinkReal(l.url)) && (
          <p className="rounded-lg bg-secondary p-3 text-[11px] text-muted-foreground">
            Esta matéria já tem lei cadastrada, mas o texto ainda não foi baixado. Abra o
            Detalhamento do edital e toque em “Buscar texto” no link da lei.
          </p>
        )}

      {pdfsPermitidos.length === 0 && opcoesLei.length === 0 ? (
        carregado ? null : (
          <p className="rounded-lg bg-secondary p-3 text-xs text-muted-foreground">
            {editalRestrito(edital) && pdfsLei.length > 0
              ? "Nenhuma lei deste concurso (banca/cargo) está salva ainda. Volte o filtro para “Todas/Todos” para ver as demais, ou vincule as leis às matérias no Detalhamento do edital."
              : "Nenhuma lei salva. Envie o PDF ou cole o texto e use “Extrair e limpar” em “Inclusão → Texto de leis (Vade Mecum)”."}
          </p>
        )
      ) : (
        <div className="space-y-2">
          <select
            value={selecaoCatalogo || arquivoAtivo}
            onChange={(e) => {
              setAvisoLink(null);
              setAvisoCompleta(null);
              if (e.target.value.startsWith("catalogo:")) {
                void abrirLeiCatalogo(e.target.value);
              } else {
                setSelecaoCatalogo("");
                setArquivo(e.target.value);
              }
            }}
            aria-label="Lei salva (PDF ou texto colado)"
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            {!arquivoAtivo && !selecaoCatalogo && (
              <option value="">Escolha a lei deste concurso…</option>
            )}
            {opcoesLei.map((o) => (
              <option key={o.valor} value={o.valor}>
                {o.titulo}
                {o.tipo === "salva" && o.chars !== undefined
                  ? ` (${o.chars.toLocaleString("pt-BR")} caracteres)`
                  : " · texto oficial"}
                {o.daMateria ? " · desta matéria" : ""}
              </option>
            ))}
          </select>

          <Button
            variant={leisPdf.length ? "outline" : "default"}
            className="w-full"
            disabled={mutPdf.isPending || (!arquivoAtivo && !selecaoCatalogo)}
            onClick={() => {
              setAvisoLink(null);
              if (selecaoCatalogo) void abrirLeiCatalogo(selecaoCatalogo);
              else mutPdf.mutate({ nome: arquivoAtivo, item: "" });
            }}
          >
            {mutPdf.isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" /> Abrindo a lei…
              </>
            ) : leisPdf.length ? (
              "Abrir a lei novamente"
            ) : (
              "Abrir lei"
            )}
          </Button>

          {leisPdf.length > 1 && (
            <select
              value={leiPdfSel}
              onChange={(e) => setLeiPdfSel(e.target.value)}
              aria-label="Lei ou código dentro do PDF"
              className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              {leisPdf.map((l) => (
                <option key={l.nome} value={l.nome}>
                  {l.nome} — {l.artigos.length} artigo(s)
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {carregado && (
        <>
          <div ref={sumarioRef} className="scroll-mt-24" aria-hidden="true" />
          {modeloTela === "novo" && (
            <button type="button" aria-expanded={sumarioAberto}
              onClick={() => setSumarioAberto((v) => !v)}
              className="flex w-full items-center justify-between rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm font-bold">
              <span>☰ Sumário e filtros</span><span>{sumarioAberto ? "▴" : "▾"}</span>
            </button>
          )}
          <div className={modeloTela === "novo" && !sumarioAberto ? "hidden" : "space-y-2"}>
            <div role="group" aria-label="Modo de leitura" className="flex flex-wrap gap-1.5">
              {([
                ["todos", "Todos os artigos"],
                ["alta", "★★★ Mais importantes"],
                ["incidencia", "★ Com estrelas"],
                ["anotados", "Com minhas explicações"],
              ] as const).map(([v, rotulo]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={modoLeitura === v}
                  onClick={() => setModoLeitura(v)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    modoLeitura === v
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {rotulo}
                </button>
              ))}
            </div>
            {baseLegal && (
              <p className="text-xs font-semibold text-muted-foreground">{baseLegal}</p>
            )}
            {fonte && (
              <p className="text-xs text-muted-foreground">
                Fonte: {fonte === "link" ? "link da lei" : "PDF salvo"}
              </p>
            )}
            {avisoLink && (
              <p
                role="alert"
                className="rounded-lg bg-mark-yellow/20 p-2 text-xs text-muted-foreground"
              >
                {avisoLink}
              </p>
            )}
            {avisoCompleta && (
              <p className="rounded-lg bg-secondary p-2 text-xs text-muted-foreground">
                {avisoCompleta}
              </p>
            )}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={termo}
                onChange={(e) => setTermo(e.target.value.slice(0, 60))}
                placeholder="Filtrar por palavra-chave (ex.: funcionário público)"
                className="pl-9"
                aria-label="Filtrar artigos por palavra-chave"
              />
            </div>
            <Input
              value={faixa}
              onChange={(e) => setFaixa(e.target.value.slice(0, 12))}
              placeholder="Faixa de artigos (ex.: 312-327)"
              aria-label="Filtrar por faixa de artigos"
            />
            {capitulo.trim().length > 2 && (
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={soCapitulo}
                  onChange={(e) => setSoCapitulo(e.target.checked)}
                  className="size-3.5 accent-primary"
                />
                Restringir ao capítulo “{capitulo}”
              </label>
            )}
            <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <input
                type="checkbox"
                checked={limparPdf}
                onChange={(e) => setLimparPdf(e.target.checked)}
                className="size-3.5 accent-primary"
              />
              Esconder revogados e rodapés do PDF
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                {artigos.length} de {brutos.length} artigo(s)
                {marcados.length > 0 ? ` · ${marcados.length} marcado(s)` : ""}
                {favoritos.length > 0 ? ` · ${favoritos.length} favorito(s)` : ""}
                {totalOcultosDaLei.total > 0
                  ? ` · ${totalOcultosDaLei.arts} artigo(s) e ${
                      totalOcultosDaLei.paras + totalOcultosDaLei.trechos
                    } trecho(s) oculto(s)`
                  : ""}
              </span>
              <span className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={soMarcados}
                    onChange={(e) => setSoMarcados(e.target.checked)}
                    className="size-3.5 accent-primary"
                  />
                  Ver só os marcados
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={soFavoritos}
                    onChange={(e) => setSoFavoritos(e.target.checked)}
                    className="size-3.5 accent-primary"
                  />
                  Ver só os favoritos (★)
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={soTop7}
                    onChange={(e) => setSoTop7(e.target.checked)}
                    className="size-3.5 accent-primary"
                  />
                  Ver só o Top 7 (★)
                </label>
                {topsSumario.cobrados.size === 0 && (
                  <span>
                    Top 7 desta matéria ainda não contado nesta lei — nada inventado.
                  </span>
                )}
                {soTop7 &&
                  (() => {
                    const faltantes = [...topsSumario.top7].filter((n) => !refsVisiveis.has(n));
                    return faltantes.length > 0 ? (
                      <span>
                        Artigo(s) do Top 7 não localizado(s) no texto integral aberto:{" "}
                        {faltantes.map((n) => `art. ${n}`).join(", ")} — lacuna nomeada, nada
                        inventado.
                      </span>
                    ) : null;
                  })()}
              </span>
            </div>
            {totalOcultosDaLei.total > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setMostrarOcultos((v) => !v)}
                >
                  {mostrarOcultos ? (
                    <>
                      <EyeOff className="mr-1.5 size-3.5" /> Voltar a esconder
                    </>
                  ) : (
                    <>
                      <Eye className="mr-1.5 size-3.5" /> Mostrar o que está oculto
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    reexibirTudo(baseLegal);
                    toast.success("Tudo o que estava oculto voltou para a leitura.");
                  }}
                >
                  Reexibir tudo
                </Button>
              </div>
            )}
          </div>

          {artigos.length > 0 && (modeloTela !== "novo" || sumarioAberto) && (
            <Sumario
              arvore={arvore}
              marcados={marcados}
              onIr={irPara}
              top7={topsSumario.top7}
              cobrados={topsSumario.cobrados}
              niveis={topsSumario.niveis}
              lei={baseLegal}
              materia={materia}
            />
          )}

          <div className="space-y-4">
            {arvore.map((titulo) => (
              <div key={titulo.nome} className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wide text-accent">
                  {titulo.nome}
                </h3>
                {titulo.capitulos.map((cap) => (
                  <div key={`${titulo.nome}|${cap.nome}`} className="space-y-2">
                    {cap.nome && <h4 className="text-xs font-semibold">{cap.nome}</h4>}
                    {cap.secoes.map((secao) => (
                      <div key={`${cap.nome}|${secao.nome}`} className="space-y-2">
                        {secao.nome && (
                          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                            {secao.nome}
                          </p>
                        )}
                        <ol className="space-y-3">
                          {secao.artigos.map(({ artigo: a, indice }) => {
                            const trecho = `${a.referencia} — ${a.texto}`;
                            const marcado = marcados.includes(trecho);
                            const id = idArtigo(a, indice);
                            const chave = chaveArtigo(baseLegal, a);
                            const oculto = artigosOcultos.has(chave);
                            // Nível do Top 7 deste artigo (0 = nunca cobrado, sem estrela).
                            const nivel: NivelEstrela =
                              topsSumario.niveis.get(referenciaArtigo(a)) ?? 0;
                            // Estrela dourada: incisos cobrados deste artigo.
                            const incisoDourado = marcacaoCobradosPorParagrafo(
                              baseLegal,
                              referenciaArtigo(a),
                              a.paragrafos ?? [],
                              bancaAtiva || "VUNESP",
                              materia,
                            );
                            const incisosVariante = incisosTreinadosVarianteDoArtigo(
                              baseLegal,
                              referenciaArtigo(a),
                              bancaAtiva || "VUNESP",
                              materia,
                            );
                            const marcadosSenhor = incisosMarcadosPeloSenhorDoArtigo(
                              baseLegal,
                              referenciaArtigo(a),
                              bancaAtiva || "VUNESP",
                              materia,
                            );
                            const evidenciasInciso = evidenciasIncisosDoArtigo(
                              baseLegal,
                              referenciaArtigo(a),
                              bancaAtiva || "VUNESP",
                              materia,
                            );
                            const incArtigo = incidencia.mapa.get(numeroArtigo(a));
                            const itemContado = itensDaMateria(materia).find(
                              (it) =>
                                mesmaLei(it.lei, baseLegal) &&
                                artigosExatosDoItem(it).has(referenciaArtigo(a)),
                            );
                            const alvoTop7 = {
                              id: idAlvoTop7(edital.bancaAtiva ?? "VUNESP", materia, "artigo", `${baseLegal}|${a.referencia}`),
                              tipo: "artigo" as const,
                              titulo: a.rubrica ? `${a.referencia} — ${a.rubrica}` : a.referencia,
                              materia,
                              banca: edital.bancaAtiva ?? "VUNESP",
                              lei: baseLegal,
                              cobrado: incArtigo
                                ? `${incArtigo.questoes.length} questão(ões) em ${incArtigo.provas} prova(s)`
                                : itemContado
                                  ? itemContado.questoes
                                    ? `${itemContado.questoes} questão(ões) em ${itemContado.provas} prova(s)`
                                    : `em ${itemContado.provas} prova(s)`
                                  : undefined,
                            };
                            return (
                              <li
                                key={id}
                                id={id}
                                onClick={cliqueSelecionaTop7(alvoTop7)}
                                title="Toque para classificar no Top 7 pelo menu inferior"
                                className={`scroll-mt-24 rounded-lg border p-3 ${
                                  oculto
                                    ? "border-dashed border-border/70 opacity-60"
                                    : marcado
                                      ? "border-primary bg-primary/5"
                                      : emFoco === id
                                        ? "border-accent"
                                        : "border-border/70"
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <label className="flex cursor-pointer items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={marcado}
                                      onChange={() => onAlternarMarcado(trecho)}
                                      className="size-4 accent-primary"
                                    />
                                    <span className="text-xs font-bold text-primary">
                                      {a.referencia}
                                    </span>
                                    <SeloClassificacaoTop7 alvo={alvoTop7} />
                                    {nivel > 0 && (
                                      <span
                                        className="flex items-center"
                                        role="img"
                                        aria-label={rotuloNivel(nivel)}
                                        title={rotuloNivel(nivel)}
                                      >
                                        {Array.from({ length: nivel }, (_, i) => (
                                          <Star
                                            key={i}
                                            className={`size-3 ${COR_ESTRELA[nivel as Exclude<NivelEstrela, 0>]}`}
                                            fill="currentColor"
                                            aria-hidden
                                          />
                                        ))}
                                      </span>
                                    )}
                                  </label>
                                  <SeloIncidencia
                                    item={incidencia.mapa.get(numeroArtigo(a))}
                                    questoes={incidencia.questoes}
                                  />
                                  <span role="group" aria-label={`Minha importância para ${a.referencia}`} className="flex items-center">
                                    {[1, 2, 3].map((n) => {
                                      const atual = estrelasDoArtigo(anotacoes, chaveFavorito(baseLegal, a));
                                      return (
                                        <button
                                          key={n}
                                          type="button"
                                          aria-label={`${n} estrela${n > 1 ? "s" : ""}`}
                                          aria-pressed={atual >= n}
                                          onClick={() =>
                                            salvarEstrelas(chaveFavorito(baseLegal, a), baseLegal, a.referencia, atual === n ? 0 : n)
                                          }
                                          className="p-0.5"
                                        >
                                          <Star className={`size-4 ${atual >= n ? "fill-mark-yellow text-mark-yellow" : "text-muted-foreground/50"}`} />
                                        </button>
                                      );
                                    })}
                                  </span>
                                  <span className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      aria-label={
                                        oculto
                                          ? `Mostrar ${a.referencia} na leitura`
                                          : `Ocultar ${a.referencia} da leitura`
                                      }
                                      aria-pressed={oculto}
                                      onClick={() => {
                                        // Artigo escondido também sai da marcação para questões.
                                        if (!oculto && marcado) onAlternarMarcado(trecho);
                                        alternarArtigoOculto(chave);
                                      }}
                                    >
                                      <OrigemCobranca
                                  item={incidencia.mapa.get(numeroArtigo(a))}
                                  questoes={incidencia.questoes}
                                />
                                {oculto ? (
                                        <EyeOff className="size-4 text-muted-foreground" />
                                      ) : (
                                        <Eye className="size-4 text-muted-foreground" />
                                      )}
                                    </button>
                                    <button
                                      type="button"
                                      aria-label={
                                        ehFavorito(a)
                                          ? `Remover ${a.referencia} dos favoritos`
                                          : `Favoritar ${a.referencia}`
                                      }
                                      aria-pressed={ehFavorito(a)}
                                      onClick={() =>
                                        alternarFavorito(a, {
                                          lei: baseLegal,
                                          materia,
                                          capituloEdital: capitulo,
                                        })
                                      }
                                    >
                                      <Star
                                        className={`size-4 ${
                                          ehFavorito(a)
                                            ? "fill-mark-yellow text-mark-yellow"
                                            : "text-muted-foreground"
                                        }`}
                                      />
                                    </button>
                                  </span>
                                </div>
                                {evidenciasInciso.length > 0 && (
                                  <p className="mt-1 text-[11px] text-muted-foreground">
                                    Inciso cobrado (estrela dourada) — evidência:{" "}
                                    {evidenciasInciso
                                      .map((e) => `${e.rotulo}: ${e.evidencia}`)
                                      .join(" · ")}
                                  </p>
                                )}
                                {marcadosSenhor.length > 0 && (
                                  <p className="mt-1 text-[11px] text-muted-foreground">
                                    Marcado a pedido do senhor (classificação pessoal, fora da
                                    contagem de prova): {marcadosSenhor.join(", ")}
                                  </p>
                                )}
                                {incisosVariante.length > 0 && (
                                  <p className="mt-1 text-[11px] text-muted-foreground">
                                    Treinado na variante — não caiu na original, sem estrela:{" "}
                                    {incisosVariante.join(", ")}
                                  </p>
                                )}
                                {oculto ? (
                                  <p className="mt-1.5 text-xs italic text-muted-foreground">
                                    {a.referencia} oculto — toque no olho para mostrar.
                                  </p>
                                ) : (
                                  <>
                                    {a.rubrica && (
                                      <p className="mt-1.5 text-center text-sm font-bold">
                                        {a.rubrica}
                                      </p>
                                    )}
                                    <p className="mt-1.5 text-sm leading-relaxed">
                                      <TextoOcultavel
                                        texto={a.texto}
                                        termo={termo}
                                        lei={baseLegal}
                                        trechos={trechosDaLei}
                                        mostrarOcultos={mostrarOcultos}
                                      />
                                    </p>
                                    {(a.paragrafos ?? []).length > 0 && (
                                      <ul className="mt-2 space-y-1.5 border-l border-border/70 pl-3 text-sm leading-relaxed text-muted-foreground">
                                        {a.paragrafos!.map((p, j) => {
                                          const chaveP = chaveParagrafo(chave, j);
                                          const pOculto = paragrafosOcultos.has(chaveP);
                                          if (pOculto && !mostrarOcultos)
                                            return (
                                              <li key={j} className="flex items-center gap-2">
                                                <button
                                                  type="button"
                                                  aria-label="Mostrar item oculto"
                                                  onClick={() => alternarParagrafoOculto(chaveP)}
                                                  className="text-xs italic text-muted-foreground"
                                                >
                                                  ▪▪▪ item oculto — mostrar
                                                </button>
                                              </li>
                                            );
                                          return (
                                            <li key={j} className="flex items-start gap-2">
                                              <button
                                                type="button"
                                                aria-label={
                                                  pOculto
                                                    ? "Mostrar este item na leitura"
                                                    : "Ocultar este item da leitura"
                                                }
                                                aria-pressed={pOculto}
                                                onClick={() => alternarParagrafoOculto(chaveP)}
                                                className="mt-0.5 shrink-0"
                                              >
                                                {pOculto ? (
                                                  <EyeOff className="size-3.5 text-muted-foreground" />
                                                ) : (
                                                  <Eye className="size-3.5 text-muted-foreground/60" />
                                                )}
                                              </button>
                                              <span
                                                className={pOculto ? "line-through opacity-60" : ""}
                                              >
                                                {incisoDourado[j] === "inciso" && (
                                                  <Star
                                                    className="mr-1 inline size-3.5 fill-amber-400 text-amber-400"
                                                    aria-label="Inciso cobrado em prova (estrela dourada)"
                                                  />
                                                )}
                                                {incisoDourado[j] === "senhor" && (
                                                  <Star
                                                    className="mr-1 inline size-3.5 fill-primary text-primary"
                                                    aria-label="Inciso marcado a pedido do senhor (classificação pessoal, fora da contagem)"
                                                  />
                                                )}
                                                {incisoDourado[j] === "paragrafo" && (
                                                  <Star
                                                    className="mr-1 inline size-3.5 text-amber-500"
                                                    aria-label="Parágrafo cobrado em prova (marca separada, não é inciso)"
                                                  />
                                                )}
                                                <TextoOcultavel
                                                  texto={p}
                                                  termo={termo}
                                                  lei={baseLegal}
                                                  trechos={trechosDaLei}
                                                  mostrarOcultos={mostrarOcultos}
                                                />
                                              </span>
                                            </li>
                                          );
                                        })}
                                      </ul>
                                    )}
                                    <AnotacaoArtigo
                                      chave={chaveFavorito(baseLegal, a)}
                                      lei={baseLegal}
                                      referencia={a.referencia}
                                      anotacao={anotacoes[chaveFavorito(baseLegal, a)]}
                                    />
                                  </>
                                )}
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {artigos.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Nenhum artigo corresponde ao filtro aplicado.
            </p>
          )}
        </>
      )}
    </section>
  );
}
