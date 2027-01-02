import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  BookOpen,
  Brain,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Heart,
  Loader2,
  Plus,
  List,
  ScrollText,
  Search,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { leisDaMateriaEstudo, type LeiParaLer } from "@/lib/leis-estudo";
import { buscarLeiPorUrl } from "@/lib/leis-url.functions";
import { lerVadeMecum, montarArvoreLei } from "@/lib/vademecum";
import {
  artigosCobradosDaLei,
  incisosCobradosDaLei,
  type IncisoCobradoBanca,
} from "@/lib/artigos-cobrados-banca";
import { marcarParagrafosCobrados } from "@/lib/incisos-cobrados";
import { nivelEstrelaAssunto } from "@/lib/estrutura-estudo";
import { COR_ESTRELA } from "@/lib/leis-resumidas";
import { CapituloResumido } from "@/components/CapituloResumido";
import { CartaoBancaCargoTravado } from "@/components/CartaoBancaCargoTravado";
import {
  LACUNA_SEM_QUESTAO_REFORCO,
  montarCapituloResumidoEstudo,
  questoesReaisParaReforco,
} from "@/lib/capitulo-resumido";
import { definirFocos, registrarLeitura, somarQuestoesGeradas } from "@/lib/leituras";
import { questaoRealParaRevisao, registrarResposta } from "@/lib/revisao";
import { ehRevogado, limparRuidoLei } from "@/lib/limpeza-lei";
import type { ArtigoIntegral } from "@/lib/ai.functions";
import type { MateriaContada, QuestaoEstudo } from "@/components/EstudoComoTjSp";
import { cliqueSelecionaTop7, idAlvoTop7 } from "@/lib/classificacao-top7";
import { SeloClassificacaoTop7 } from "@/components/ClassificacaoTop7";
import { FraseDedoDuroArtigo } from "@/components/FraseDedoDuroArtigo";

const idArtigoEstudo = (a: ArtigoIntegral, i: number) =>
  `art-estudo-${i}-${a.referencia.replace(/[^\w]+/g, "-").toLowerCase()}`;

/** Agrupa só consecutivos, na ordem legal, como o Sumário da VUNESP. */
const montarArvoreEstudo = montarArvoreLei;

/**
 * Leis das outras bancas no MESMO esboço da VUNESP Escrevente
 * (print dele, 19/12/2026): matérias → "Matérias com leis no edital"
 * → Banca → Capítulo/tópico do edital com chips → "Ler capítulo
 * resumido" → "Texto integral (Vade Mecum)" com "Assuntos da
 * matéria (★)", seletor da lei, "Abrir a lei novamente" e filtros
 * de artigos. Só o conteúdo muda: matérias, assuntos, artigos e
 * questões são os contados da banca do estudo ativo. Nada de área
 * nova fora desse esboço.
 */
export function LeisEstudoEsboco({
  materias,
  banca,
  cargo = "",
  estudoId = "",
  questoes,
  questoesContagem,
  listaMateria,
}: {
  materias: MateriaContada[];
  banca: string;
  /** Cargo do estudo ativo, para o cartão travado de Leis. */
  cargo?: string;
  estudoId?: string;
  questoes: QuestaoEstudo[];
  /** Conjunto completo da banca p/ contar matéria comum junta (regra dele:
   *  comum conta junta sem recontar, específica separada por cargo).
   *  Sem ele, conta só as questões do cargo. */
  questoesContagem?: QuestaoEstudo[];
  /** Lista de artigos/assuntos da matéria selecionada (Top 7 da banca). */
  listaMateria: (materia: MateriaContada) => React.ReactNode;
}) {
  const buscar = useServerFn(buscarLeiPorUrl);
  const [materiaSel, setMateriaSel] = useState("");
  const materia = materias.find((m) => m.materia === materiaSel) ?? materias[0];
  const [abertaId, setAbertaId] = useState<string | null>(null);
  const [capitulo, setCapitulo] = useState("");
  const [resumoAberto, setResumoAberto] = useState(false);
  /** Capítulo efetivamente lido (o chip entra quando o campo está vazio). */
  const [capituloLido, setCapituloLido] = useState("");
  const [avisoReforco, setAvisoReforco] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [leiSel, setLeiSel] = useState<LeiParaLer | null>(null);
  const [artigos, setArtigos] = useState<ArtigoIntegral[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<"todos" | "alta" | "estrelas" | "explicacoes">("todos");
  const [soAssuntos, setSoAssuntos] = useState(false);
  /** Filtros do print da VUNESP: marcados, favoritos e "Ver só o Top 7 (★)". */
  const [soMarcados, setSoMarcados] = useState(false);
  const [soFavoritos, setSoFavoritos] = useState(false);
  const [soTop7, setSoTop7] = useState(false);
  const [faixa, setFaixa] = useState("");
  const [limparPdf, setLimparPdf] = useState(true);
  const [soCapitulo, setSoCapitulo] = useState(false);
  const [mostrar, setMostrar] = useState(50);
  /** Marcas do senhor por artigo, como na VUNESP: estrelas, olho, favorito, explicação. */
  const [marcas, setMarcas] = useState<Record<string, { estrelas?: number; oculto?: boolean; favorito?: boolean; explicacao?: string; marcado?: boolean }>>({});
  const [explicando, setExplicando] = useState<string | null>(null);
  /** Sumário em árvore (título → capítulo → artigo), igual ao da VUNESP. */
  const [abertosSumario, setAbertosSumario] = useState<string[]>([]);
  const [emFoco, setEmFoco] = useState<string | null>(null);
  const alternarSumario = (chave: string) =>
    setAbertosSumario((atual) =>
      atual.includes(chave) ? atual.filter((c) => c !== chave) : [...atual, chave],
    );
  const chaveMarcas = `leis-marcas-${banca}`;
  useEffect(() => {
    try { setMarcas(JSON.parse(localStorage.getItem(chaveMarcas) ?? "{}")); } catch { setMarcas({}); }
  }, [chaveMarcas]);
  const marcar = (chave: string, patch: Partial<{ estrelas: number; oculto: boolean; favorito: boolean; explicacao: string; marcado: boolean }>) =>
    setMarcas((atual) => {
      const novo = { ...atual, [chave]: { ...atual[chave], ...patch } };
      try { localStorage.setItem(chaveMarcas, JSON.stringify(novo)); } catch { /* aparelho sem espaço */ }
      return novo;
    });
  const chaveArtigo = (a: ArtigoIntegral) => `${materia?.materia ?? ""}|${leiAtiva?.titulo ?? ""}|${a.referencia}`;

  const leisDaSelecionada = useMemo(
    () => (materia ? leisDaMateriaEstudo(materia.materia, banca) : []),
    [materia, banca],
  );
  const leiAtiva =
    leiSel && leisDaSelecionada.some((l) => l.titulo === leiSel.titulo)
      ? leiSel
      : (leisDaSelecionada[0] ?? null);
  // Top 7 desta lei: só artigos da lei aberta (na CLT, nada de artigo
  // da Constituição ocupando lugar ou acendendo estrela no texto).
  const artigosCobrados = useMemo(
    () =>
      materia && leiAtiva
        ? artigosCobradosDaLei(questoesContagem ?? questoes, materia.materia, leiAtiva.titulo, banca)
        : [],
    [materia, questoes, questoesContagem, leiAtiva, banca],
  );
  const numerosCobrados = useMemo(
    () =>
      new Set(
        artigosCobrados
          .map((a) => a.rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1])
          .filter((n): n is string => !!n),
      ),
    [artigosCobrados],
  );
  /**
   * Classificação DESTA banca, como na VUNESP: os 7 primeiros artigos
   * cobrados são o Top 7 (1º–2º 5★ vermelho, 3º–4º 4★ preto, 5º–7º
   * 3★ dourado); cobrado fora do Top 7 fica 2★/1★ azul claro. O mesmo
   * artigo pode ser 5★ numa banca e 3★ noutra — quem manda é a
   * contagem das provas da banca do estudo ativo.
   */
  const niveisCobrados = useMemo(() => {
    const mapa = new Map<string, 5 | 4 | 3 | 2 | 1>();
    artigosCobrados.forEach((a, i) => {
      const num = a.rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1];
      if (num && !mapa.has(num)) mapa.set(num, nivelEstrelaAssunto(i, a.questoes));
    });
    return mapa;
  }, [artigosCobrados]);
  const numerosTop7 = useMemo(
    () =>
      new Set(
        artigosCobrados
          .slice(0, 7)
          .map((a) => a.rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1])
          .filter((n): n is string => !!n),
      ),
    [artigosCobrados],
  );
  /**
   * Incisos cobrados desta lei na contagem da banca (estrela dourada,
   * como na VUNESP): inciso citado/identificado nas questões reais
   * desta matéria. Sem inciso identificado, nada inventado.
   */
  const incisosDaLei = useMemo(
    () =>
      materia && leiAtiva
        ? incisosCobradosDaLei(questoesContagem ?? questoes, materia.materia, leiAtiva.titulo, banca)
        : new Map<string, IncisoCobradoBanca[]>(),
    [materia, questoes, questoesContagem, leiAtiva, banca],
  );
  const chips = useMemo(() => {
    if (!materia) return [];
    return [
      ...artigosCobrados.slice(0, 9).map((a) => a.rotulo),
      ...materia.assuntos.slice(0, 7).map((a) => a.assunto),
    ];
  }, [materia, artigosCobrados]);

  async function abrirLei(lei: LeiParaLer | null): Promise<ArtigoIntegral[]> {
    if (!lei) return [];
    setLeiSel(lei);
    setArtigos([]);
    setErro(null);
    setBusca("");
    setMostrar(50);
    setEmFoco(null);
    setAbertosSumario([]);
    if (!lei.url && !lei.texto) {
      setErro("Esta lei ainda não tem endereço oficial conferido — sem link inventado.");
      return [];
    }
    setCarregando(true);
    try {
      const r = lei.texto
        ? { ok: true as const, texto: lei.texto }
        : await buscar({ data: { url: lei.url ?? "" } });
      if (!r.ok) {
        setErro(r.erro);
        return [];
      }
      const todos = lerVadeMecum(r.texto).flatMap((l) => l.artigos);
      if (!todos.length) {
        setErro("Não consegui separar os artigos desta lei. Abra pelo link oficial ao lado.");
        return [];
      }
      setArtigos(todos);
      // Lei lida entra no "Reforço das leis que você leu" do Revisar
      // deste estudo/banca, como na VUNESP.
      if (materia) {
        registrarLeitura({
          materia: materia.materia,
          capitulo: lei.titulo,
          baseLegal: lei.titulo,
          resumo: artigosCobrados.map((a) => a.rotulo).join("; "),
          banca,
          estudoId,
        });
      }
      return todos;
    } catch {
      setErro("Não foi possível abrir esta lei agora. Abra pelo link oficial ao lado.");
      return [];
    } finally {
      setCarregando(false);
    }
  }

  const numeroDoArtigo = (a: ArtigoIntegral) => {
    const m = a.referencia.match(/art\.?\s*(\d[\d.]*)(?:\s*-\s*([A-Z]))?/i);
    if (!m) return "";
    const numero = m[1]!.replace(/\./g, "");
    return m[2] ? `${numero}-${m[2].toUpperCase()}` : numero;
  };
  const visiveisIndexados = artigos
    .map((artigo, indice) => ({
      artigo: limparPdf
        ? {
            ...artigo,
            texto: limparRuidoLei(artigo.texto),
            paragrafos: (artigo.paragrafos ?? [])
              .filter((par) => !ehRevogado(par))
              .map(limparRuidoLei),
          }
        : artigo,
      indice,
    }))
    .filter(({ artigo: a }) => {
    if (limparPdf && ehRevogado(a.texto)) return false;
    if (soCapitulo && capitulo.trim().length > 2) {
      const alvo = capitulo.trim().toLowerCase();
      const num = alvo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1];
      const noCapitulo =
        (a.capitulo_lei ?? "").toLowerCase().includes(alvo) ||
        (a.titulo ?? "").toLowerCase().includes(alvo) ||
        (num ? numeroDoArtigo(a) === num : false);
      if (!noCapitulo) return false;
    }
    if (busca.trim() && !`${a.referencia} ${a.texto}`.toLowerCase().includes(busca.trim().toLowerCase()))
      return false;
    const faixaNums = faixa.match(/(\d+)\s*-\s*(\d+)/);
    if (faixaNums) {
      const n = Number(numeroDoArtigo(a));
      if (!n || n < Number(faixaNums[1]) || n > Number(faixaNums[2])) return false;
    }
    if (soTop7 && !numerosTop7.has(numeroDoArtigo(a))) return false;
    if (soMarcados && !marcas[chaveArtigo(a)]?.marcado) return false;
    if (soFavoritos && !marcas[chaveArtigo(a)]?.favorito) return false;
    if (soAssuntos || filtro === "alta") return numerosCobrados.has(numeroDoArtigo(a));
    if (filtro === "estrelas")
      return numerosCobrados.has(numeroDoArtigo(a)) || (marcas[chaveArtigo(a)]?.estrelas ?? 0) > 0;
    if (filtro === "explicacoes") return !!marcas[chaveArtigo(a)]?.explicacao?.trim();
      return true;
    });
  const visiveis = visiveisIndexados.map(({ artigo }) => artigo);
  const arvoreSumario = useMemo(
    () => montarArvoreEstudo(visiveisIndexados),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [artigos, busca, faixa, filtro, soAssuntos, soMarcados, soFavoritos, soTop7, marcas],
  );

  /** Tocar no sumário rola até o artigo, como na VUNESP (onIr). */
  const irParaArtigo = (artigo: ArtigoIntegral, indice: number, posicaoVisivel: number) => {
    const id = idArtigoEstudo(artigo, indice);
    if (posicaoVisivel >= mostrar) setMostrar(posicaoVisivel + 1);
    setEmFoco(id);
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }),
      ),
    );
  };

  /** Top 7 do sumário: abre a lei se preciso e rola até o artigo tocado. */
  async function irParaNumero(num: string) {
    let base = artigos;
    if (!base.length) base = await abrirLei(leiAtiva);
    const indice = base.findIndex((a) => numeroDoArtigo(a) === num);
    if (indice < 0) {
      setErro(
        `Art. ${num} não está nesta lei aberta (${leiAtiva?.titulo ?? "sem lei"}). ` +
          "Toque na lei dele em 'Matérias com leis no edital'.",
      );
      return;
    }
    setErro(null);
    // Limpa filtros que esconderiam o artigo tocado.
    setBusca("");
    setFaixa("");
    setFiltro("todos");
    setSoAssuntos(false);
    setSoMarcados(false);
    setSoFavoritos(false);
    setSoTop7(false);
    irParaArtigo(base[indice]!, indice, indice);
  }

  const questoesDoCapitulo = useMemo(() => {
    if (!materia || !capituloLido.trim()) return [];
    const alvo = capituloLido.trim().toLowerCase();
    const num = alvo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1];
    return questoes
      .filter((q) => q.materia === materia.materia)
      .filter(
        (q) =>
          (q.assunto ?? "").toLowerCase().includes(alvo) ||
          alvo.includes((q.assunto ?? "").toLowerCase()) ||
          (num ? new RegExp(`art\\.?\\s*${num}\\b`, "i").test(`${q.assunto ?? ""} ${q.enunciado}`) : false),
      )
      .slice(0, 5);
  }, [materia, capituloLido, questoes]);

  /**
   * Cartão único do capítulo resumido (item 1, 25/12/2026): mesmo
   * componente da VUNESP, montado da contagem desta banca — sem IA.
   * O texto transcrito entra quando a lei já foi aberta abaixo.
   */
  const resumoCapitulo =
    materia && resumoAberto && capituloLido
      ? montarCapituloResumidoEstudo({
          materia: materia.materia,
          totalMateria: materia.total,
          assuntos: materia.assuntos,
          capitulo: capituloLido,
          banca: banca.toUpperCase(),
          cargo,
          artigosCobrados,
          incisosDaLei,
          leiAtiva: leiAtiva ? { titulo: leiAtiva.titulo, url: leiAtiva.url } : null,
          questoesDoCapitulo: questoesDoCapitulo.map((q) => ({
            id: q.id,
            prova: q.prova,
            ano: q.ano,
            numero: q.numero,
            gabarito: q.gabarito,
            materia: q.materia,
            assunto: q.assunto,
            enunciado: q.enunciado,
            alternativas: q.alternativas,
            trocaBanca: q.trocaBanca ?? null,
          })),
          textosTranscritos: Object.fromEntries(
            artigos.map((a) => [
              numeroDoArtigo(a),
              [a.texto, ...(a.paragrafos ?? [])].join("\n"),
            ]),
          ),
        })
      : null;

  const marcadosOuFavoritos = Object.entries(marcas)
    .filter(([chave, marca]) => (marca.marcado || marca.favorito) && chave.startsWith(`${materia?.materia ?? ""}|`))
    .map(([chave]) => chave.split("|").slice(2).join("|"));

  /**
   * Destino do marcado/favorito (item 2, 25/12/2026): reforço com
   * questões REAIS desta banca na matéria, já vencidas na fila.
   * Sem questão real, lacuna nomeada — nada gerado.
   */
  const reforcarMarcados = () => {
    if (!materia) return;
    const reais = questoesReaisParaReforco(
      { materia: materia.materia },
      marcadosOuFavoritos,
      questoes,
    );
    if (reais.length === 0) {
      setAvisoReforco(LACUNA_SEM_QUESTAO_REFORCO);
      return;
    }
    const leitura = registrarLeitura({
      materia: materia.materia,
      capitulo: capituloLido || leiAtiva?.titulo || "Artigos marcados",
      baseLegal: leiAtiva?.titulo ?? "",
      resumo: marcadosOuFavoritos.join("\n"),
      banca,
      estudoId,
    });
    definirFocos(leitura.id, marcadosOuFavoritos);
    reais.forEach((q) =>
      registrarResposta(questaoRealParaRevisao(q, banca, estudoId), false, 0),
    );
    somarQuestoesGeradas(leitura.id, reais.length);
    setAvisoReforco(
      `${reais.length} questão(ões) real(is) da ${banca.toUpperCase()}, da matéria dos artigos marcados, foram para a revisão espaçada.`,
    );
  };

  if (!materia) return null;

  return (
    <div className="grid gap-3">
      <section className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-bold">
          <BookOpen className="mr-1 inline size-4" /> Leis{" "}
          <span className="text-xs font-normal text-muted-foreground">
            — Artigos cobrados desta lei, na contagem da {banca}
          </span>
        </h2>
        <div className="flex flex-wrap gap-2">
          {materias.map((m) => {
            const selecionada = materia.materia === m.materia;
            return (
              <button
                key={m.materia}
                type="button"
                aria-pressed={selecionada}
                onClick={() => {
                  setMateriaSel(m.materia);
                  setCapitulo("");
                  setResumoAberto(false);
                  setArtigos([]);
                  setLeiSel(null);
                  setBusca("");
                  setEmFoco(null);
                  setAbertosSumario([]);
                }}
                className={`rounded-full border px-3 py-1 text-xs ${
                  selecionada
                    ? "border-primary bg-primary font-semibold text-primary-foreground"
                    : "border-border text-muted-foreground"
                }`}
              >
                {m.materia}
                {selecionada ? " ✓" : ""}
              </button>
            );
          })}
        </div>

        {/* Oculta atrás de bastidores (21/12/2026), igual à VUNESP:
            é só onde as leis estão anexadas com os links. */}
        <details className="rounded-lg border border-border">
          <summary className="cursor-pointer p-3 text-sm font-semibold">
            Bastidores — matérias com leis no edital (links das leis)
          </summary>
          <div className="space-y-2 px-3 pb-3">
          <Label>Matérias com leis no edital</Label>
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
            {materias.map((m) => {
              const leis = leisDaMateriaEstudo(m.materia, banca);
              const aberta = abertaId === m.materia;
              const selecionada = materia.materia === m.materia;
              return (
                <li key={m.materia} className="border-l-4 border-accent/70">
                  <button
                    type="button"
                    aria-expanded={aberta}
                    onClick={() => {
                      setMateriaSel(m.materia);
                      setAbertaId(aberta ? null : m.materia);
                      if (!aberta && leis.length > 0) void abrirLei(leis[0]!);
                    }}
                    className={`flex w-full items-center gap-x-3 px-3 py-2.5 text-left ${
                      selecionada ? "bg-secondary/80" : "bg-secondary/40"
                    }`}
                  >
                    {aberta ? (
                      <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
                    )}
                    <span className="flex-1 font-display text-sm font-bold uppercase">
                      {m.materia}
                    </span>
                    <span className="text-xs text-muted-foreground">{leis.length} lei(s)</span>
                  </button>
                  {aberta && (
                    <ul className="space-y-2 px-3 py-2">
                      {leis.length === 0 && (
                        <li className="text-xs text-muted-foreground">
                          Nenhuma lei catalogada para esta matéria ainda — nada inventado.
                        </li>
                      )}
                      {leis.map((lei) => {
                        const abertaLei = leiAtiva?.titulo === lei.titulo;
                        return (
                          <li
                            key={lei.titulo}
                            className={`flex items-center gap-2 rounded-md border p-2 text-xs ${
                              abertaLei ? "border-primary bg-primary/5" : "border-border/70"
                            }`}
                          >
                            <button
                              type="button"
                              aria-pressed={abertaLei}
                              onClick={() => void abrirLei(lei)}
                              className="flex-1 text-left [overflow-wrap:anywhere]"
                            >
                              {lei.titulo}
                            </button>
                            <span className="text-muted-foreground">
                              {lei.texto ? "texto oficial no aplicativo" : lei.url ? "lê do link oficial" : "sem link conferido"}
                            </span>
                            {lei.url && (
                              <a
                                href={lei.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Abrir ${lei.titulo} em outra aba`}
                                className="text-primary"
                              >
                                <ExternalLink className="size-4" />
                              </a>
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
          </div>
        </details>

        {listaMateria(materia)}

        <CartaoBancaCargoTravado banca={banca.toUpperCase()} cargo={cargo} />

        <div className="space-y-2">
          <Label htmlFor="capitulo-estudo">Capítulo / tópico do edital</Label>
          <div className="flex gap-2">
            <Input
              id="capitulo-estudo"
              value={capitulo}
              onChange={(e) => setCapitulo(e.target.value.slice(0, 200))}
              placeholder="Ex.: Crimes contra a Administração Pública"
            />
            <Button
              type="button"
              variant="outline"
              aria-label="Salvar tópico"
              onClick={() => setAviso(capitulo.trim() ? `Tópico guardado: ${capitulo.trim()}` : null)}
            >
              <Plus className="size-4" />
            </Button>
          </div>
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {chips.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setCapitulo(s)}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          Referência: o <strong>Detalhamento do edital</strong> (matérias, assuntos e relevâncias) —
          o PDF do edital não é usado nesta leitura.
        </p>
        {aviso && <p className="text-xs text-muted-foreground">{aviso}</p>}

        <Button
          className="w-full"
          onClick={() => {
            const capituloEfetivo =
              capitulo.trim().length >= 3 ? capitulo.trim() : (chips[0] ?? "");
            if (capituloEfetivo.length < 3) {
              setAviso("Informe o capítulo cobrado no edital.");
              return;
            }
            setCapitulo(capituloEfetivo);
            setCapituloLido(capituloEfetivo);
            setAviso(null);
            setResumoAberto(true);
            // Registro de leitura continua, para o Revisar funcionar.
            registrarLeitura({
              materia: materia.materia,
              capitulo: capituloEfetivo,
              baseLegal: leiAtiva?.titulo ?? "",
              resumo: artigosCobrados.map((a) => a.rotulo).join("; "),
              banca,
              estudoId,
            });
          }}
        >
          <BookOpen className="mr-2 size-4" /> Ler capítulo resumido
        </Button>

        {resumoCapitulo && (
          <div
            id="capitulo-resumido"
            ref={(el) => el?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            <CapituloResumido resumo={resumoCapitulo} />
          </div>
        )}
      </section>

      <section className="space-y-3 rounded-xl border border-border bg-card p-4 shadow-card">
        <h2 className="font-display text-base font-bold">
          <ScrollText className="mr-1 inline size-4 text-primary" /> Texto integral (Vade Mecum)
        </h2>
        <p className="text-xs text-muted-foreground">
          Marque os artigos para reler e reforçar com questões reais desta banca.
        </p>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          aria-pressed={soAssuntos}
          onClick={() => setSoAssuntos((v) => !v)}
        >
          <Star className="mr-1 inline size-3.5 fill-mark-yellow text-mark-yellow" fill="currentColor" /> Assuntos da matéria (★)
        </Button>
        <p className="text-xs text-muted-foreground">
          Sem IA: mantém só os artigos ligados aos assuntos de "{materia.materia.toUpperCase()}"
          para reler e reforçar com questões reais desta banca.
        </p>
        {marcadosOuFavoritos.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              {marcadosOuFavoritos.length} artigo(s) marcados/favoritados — o reforço usa
              questões reais desta banca na matéria.
            </p>
            <Button type="button" className="w-full" onClick={reforcarMarcados}>
              <Brain className="mr-2 size-4" /> Reforçar com questões reais dos artigos marcados
            </Button>
          </div>
        )}
        {avisoReforco && <p className="text-xs text-muted-foreground">{avisoReforco}</p>}
        <select
          aria-label="Lei desta matéria"
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={leiAtiva?.titulo ?? ""}
          onChange={(e) => {
            const lei = leisDaSelecionada.find((l) => l.titulo === e.target.value);
            if (lei) void abrirLei(lei);
          }}
        >
          {leisDaSelecionada.length === 0 && <option value="">Nenhuma lei catalogada</option>}
          {leisDaSelecionada.map((lei) => (
            <option key={lei.titulo} value={lei.titulo}>
              {lei.titulo} · desta matéria
            </option>
          ))}
        </select>
        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={!leiAtiva || carregando}
          onClick={() => void abrirLei(leiAtiva)}
        >
          {carregando ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" /> Abrindo os artigos…
            </>
          ) : (
            "Abrir a lei novamente"
          )}
        </Button>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["todos", "Todos os artigos"],
              ["alta", "★★★ Mais importantes"],
              ["estrelas", "★ Com estrelas"],
              ["explicacoes", "Com minhas explicações"],
            ] as const
          ).map(([valor, rotulo]) => (
            <button
              key={valor}
              type="button"
              aria-pressed={filtro === valor}
              onClick={() => setFiltro(valor)}
              className={`rounded-full border px-3 py-1 text-xs ${
                filtro === valor
                  ? "border-primary bg-primary font-semibold text-primary-foreground"
                  : "border-border text-muted-foreground"
              }`}
            >
              {rotulo}
            </button>
          ))}
        </div>
        {artigosCobrados.length > 0 && (
          <div className="grid gap-1.5">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              <List className="size-3.5" /> Sumário — Top 7 da {banca} nesta lei ({leiAtiva?.titulo}) em {materia.materia}
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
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
              {incisosDaLei.size > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Star className="size-3 fill-amber-400 text-amber-400" fill="currentColor" aria-hidden /> Inciso cobrado na {banca}
                </span>
              )}
            </p>
            {artigosCobrados.length < 7 && (
              <p className="mb-2 text-xs text-muted-foreground">
                Top 7 incompleto nesta lei: só {artigosCobrados.length} artigo(s) com evidência
                questão↔artigo na {banca} — lacuna nomeada, sem completar com tema amplo nem
                evidência inventada.
              </p>
            )}
            <ol className="grid gap-1">
              {artigosCobrados.slice(0, 7).map((a, i) => {
                const nivel = nivelEstrelaAssunto(i, a.questoes);
                const num = a.rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1];
                return (
                  <li key={a.rotulo}>
                    <button
                      type="button"
                      aria-label={num ? `Abrir o Art. ${num} no texto integral` : undefined}
                      onClick={() => num && void irParaNumero(num)}
                      className="flex w-full items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-left text-sm"
                    >
                      <span
                        className={`inline-flex items-center gap-0.5 ${COR_ESTRELA[nivel]}`}
                        aria-label={`${nivel} estrelas preenchidas`}
                        title={`Top 7 da ${banca} — ${nivel} estrelas`}
                      >
                        {Array.from({ length: nivel }, (_, k) => (
                          <Star key={k} className={`size-3.5 ${COR_ESTRELA[nivel]}`} fill="currentColor" aria-hidden />
                        ))}
                      </span>
                      <span className="flex-1">
                        {i + 1}. {a.rotulo}
                        {num && (incisosDaLei.get(num)?.length ?? 0) > 0 && (
                          <span className="block text-xs">
                            <Star
                              className="mr-1 inline size-3.5 fill-amber-400 text-amber-400"
                              aria-label="Inciso cobrado em prova"
                            />
                            Inciso cobrado: art. {num},{" "}
                            {incisosDaLei.get(num)!.map((x) => x.rotulo).join(", ")}
                            {" — evidência: "}
                            {incisosDaLei.get(num)!.flatMap((x) => x.referencias).join(" · ")}
                          </span>
                        )}
                        <span className="block text-xs text-muted-foreground">
                          Evidência: {a.referencias.join(" · ")}
                        </span>
                      </span>
                      <span className="rounded bg-primary px-1 py-0.5 text-[10px] font-bold text-primary-foreground">TOP 7</span>
                      <span className="text-xs text-muted-foreground">{a.questoes}q em {a.provas} prova(s)</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={busca}
            onChange={(e) => setBusca(e.target.value.slice(0, 80))}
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
        {leiAtiva && (
          <p className="text-xs text-muted-foreground">
            Legislação anexada
            <span className="block">Fonte: texto oficial{leiAtiva.url ? " (Planalto)" : ""} — {leiAtiva.titulo}</span>
          </p>
        )}
        {leiAtiva?.nota && <p className="text-xs text-muted-foreground">{leiAtiva.nota}</p>}
        {erro && (
          <p role="alert" className="text-sm text-destructive">
            {erro}
          </p>
        )}
        {artigos.length === 0 && !carregando && !erro && (
          <p className="text-sm text-muted-foreground">
            Toque em "Abrir a lei novamente" para ler os artigos aqui dentro, pelo texto oficial.
          </p>
        )}
        {artigos.length > 0 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                {visiveis.length} de {artigos.length} artigo(s)
                {Object.values(marcas).filter((m) => m.marcado).length > 0
                  ? ` · ${Object.values(marcas).filter((m) => m.marcado).length} marcado(s)`
                  : ""}
                {Object.values(marcas).filter((m) => m.favorito).length > 0
                  ? ` · ${Object.values(marcas).filter((m) => m.favorito).length} favorito(s)`
                  : ""}{" "}
                — mostrando{" "}
                {Math.min(mostrar, visiveis.length)}.
                {filtro === "explicacoes" && visiveis.length === 0
                  ? " Nenhum artigo com explicação sua neste estudo ainda."
                  : ""}
                {soTop7 && visiveis.length === 0
                  ? ` Nenhum artigo do Top 7 da ${banca} identificado nesta lei ainda — nada inventado.`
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
                {numerosTop7.size === 0 && (
                  <span>
                    Top 7 desta matéria ainda não contado nesta lei — nada inventado.
                  </span>
                )}
                {soTop7 &&
                  artigos.length > 0 &&
                  (() => {
                    const presentes = new Set(artigos.map((a) => numeroDoArtigo(a)));
                    const faltantes = [...numerosTop7].filter((n) => !presentes.has(n));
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

            <nav aria-label="Sumário da lei" className="rounded-lg border border-border/70 bg-secondary/40 p-3">
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <List className="size-3.5" /> Sumário
              </p>
              <ul className="space-y-1.5 text-sm">
                {arvoreSumario.map((titulo) => {
                  const chaveT = `t:${titulo.nome}`;
                  const abertoT = abertosSumario.includes(chaveT);
                  return (
                    <li key={chaveT}>
                      <button
                        type="button"
                        aria-expanded={abertoT}
                        onClick={() => alternarSumario(chaveT)}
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
                            const abertoC = abertosSumario.includes(chaveC);
                            return (
                              <li key={chaveC}>
                                {capitulo.nome && (
                                  <button
                                    type="button"
                                    aria-expanded={abertoC}
                                    onClick={() => alternarSumario(chaveC)}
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
                                            const nivel = niveisCobrados.get(numeroDoArtigo(artigo));
                                            const posicao = visiveisIndexados.findIndex(
                                              (v) => v.indice === indice,
                                            );
                                            return (
                                              <li key={idArtigoEstudo(artigo, indice)}>
                                                <button
                                                  type="button"
                                                  aria-label={`Abrir ${artigo.referencia} no texto integral`}
                                                  onClick={() => irParaArtigo(artigo, indice, posicao)}
                                                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-[11px] text-muted-foreground"
                                                >
                                                  {nivel ? (
                                                    <Star
                                                      className={`size-3 ${COR_ESTRELA[nivel]}`}
                                                      fill="currentColor"
                                                      aria-hidden
                                                    />
                                                  ) : null}
                                                  {(incisosDaLei.get(numeroDoArtigo(artigo))?.length ?? 0) > 0 ? (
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
            <ol className="grid gap-1.5">
              {visiveisIndexados.slice(0, mostrar).map(({ artigo: a, indice: i }, pos) => {
                const cobrado = numerosCobrados.has(numeroDoArtigo(a));
                const chave = chaveArtigo(a);
                const marca = marcas[chave] ?? {};
                const anterior = visiveisIndexados[pos - 1]?.artigo;
                const tituloNovo = a.titulo && a.titulo !== anterior?.titulo ? a.titulo : null;
                const capituloNovo =
                  a.capitulo_lei && a.capitulo_lei !== anterior?.capitulo_lei
                    ? a.capitulo_lei
                    : null;
                const cobradoArtigo = artigosCobrados.find(
                  (x) => x.rotulo.match(/art\.?\s*(\d+(?:-[A-Z])?)/i)?.[1] === String(numeroDoArtigo(a)),
                );
                const alvoTop7 = {
                  id: idAlvoTop7(banca, materia?.materia, "artigo", `${leiAtiva?.titulo ?? ""}|${a.referencia}`),
                  tipo: "artigo" as const,
                  titulo: a.rubrica ? `${a.referencia} — ${a.rubrica}` : a.referencia,
                  materia: materia?.materia,
                  banca,
                  lei: leiAtiva?.titulo,
                  cobrado: cobradoArtigo
                    ? `${cobradoArtigo.questoes} questão(ões) em ${cobradoArtigo.provas} prova(s)`
                    : undefined,
                };
                return (
                  <li
                    key={idArtigoEstudo(a, i)}
                    id={idArtigoEstudo(a, i)}
                    onClick={cliqueSelecionaTop7(alvoTop7)}
                    title="Toque para classificar no Top 7 pelo menu inferior"
                    className={`scroll-mt-24 rounded-lg border bg-card px-3 py-2 text-sm ${
                      emFoco === idArtigoEstudo(a, i)
                        ? "border-primary ring-2 ring-primary/40"
                        : "border-border"
                    }`}
                  >
                    {tituloNovo && (
                      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-amber-600">
                        {tituloNovo}
                      </p>
                    )}
                    {capituloNovo && (
                      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {capituloNovo}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="checkbox"
                        aria-label={`Marcar ${a.referencia} para treinar`}
                        checked={!!marca.marcado}
                        onChange={(e) => marcar(chave, { marcado: e.target.checked })}
                        className="size-3.5 accent-primary"
                      />
                      <strong className="text-primary">{a.referencia}</strong>
                      <SeloClassificacaoTop7 alvo={alvoTop7} />
                      {/* Faixa do dedo-duro em TODO artigo, cobrado ou
                          não, qualquer banca (02/01/2027): preenchida
                          onde há frase, lacuna nomeada onde não há. */}
                      <FraseDedoDuroArtigo
                        materia={materia?.materia ?? ""}
                        lei={leiAtiva?.titulo ?? ""}
                        referencia={a.referencia}
                        revogado={ehRevogado(a.texto)}
                      />
                      {cobrado &&
                        (() => {
                          const nivel = niveisCobrados.get(numeroDoArtigo(a));
                          if (!nivel) return null;
                          return (
                            <span
                              className={`inline-flex items-center gap-0.5 ${COR_ESTRELA[nivel]}`}
                              aria-label={`${nivel} estrelas preenchidas — classificação da ${banca}`}
                              title={
                                numerosTop7.has(numeroDoArtigo(a))
                                  ? `Top 7 da ${banca} — ${nivel} estrelas`
                                  : `Cobrado na ${banca} fora do Top 7 — ${nivel} estrela(s)`
                              }
                            >
                              {Array.from({ length: nivel }, (_, k) => (
                                <Star key={k} className={`size-3.5 ${COR_ESTRELA[nivel]}`} fill="currentColor" aria-hidden />
                              ))}
                            </span>
                          );
                        })()}
                      {cobrado && (
                        <span className="rounded bg-[#fef9c3] px-1 py-0.5 text-[10px] font-bold text-[#713f12]">
                          ★ cobrado na {banca}
                        </span>
                      )}
                      {(incisosDaLei.get(numeroDoArtigo(a))?.length ?? 0) > 0 && (
                        <span className="text-xs">
                          <Star
                            className="mr-1 inline size-3.5 fill-amber-400 text-amber-400"
                            aria-label="Inciso cobrado em prova"
                          />
                          Inciso cobrado: {incisosDaLei.get(numeroDoArtigo(a))!.map((x) => x.rotulo).join(", ")}
                        </span>
                      )}
                      <span className="ml-auto inline-flex items-center gap-1" aria-label="Minha importância">
                        {[1, 2, 3].map((n) => (
                          <button
                            key={n}
                            type="button"
                            aria-label={`${n} estrela(s) em ${a.referencia}`}
                            aria-pressed={(marca.estrelas ?? 0) >= n}
                            onClick={() => marcar(chave, { estrelas: marca.estrelas === n ? 0 : n })}
                            className={(marca.estrelas ?? 0) >= n ? "text-[#713f12]" : "text-muted-foreground"}
                          >
                            <Star className="size-4" fill={(marca.estrelas ?? 0) >= n ? "currentColor" : "none"} />
                          </button>
                        ))}
                        <button
                          type="button"
                          aria-label={marca.oculto ? `Mostrar ${a.referencia}` : `Ocultar ${a.referencia}`}
                          aria-pressed={!!marca.oculto}
                          onClick={() => marcar(chave, { oculto: !marca.oculto })}
                          className="text-muted-foreground"
                        >
                          {marca.oculto ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                        </button>
                        <button
                          type="button"
                          aria-label={marca.favorito ? `Desfavoritar ${a.referencia}` : `Favoritar ${a.referencia}`}
                          aria-pressed={!!marca.favorito}
                          onClick={() => marcar(chave, { favorito: !marca.favorito })}
                          className={marca.favorito ? "text-destructive" : "text-muted-foreground"}
                        >
                          <Heart className="size-4" fill={marca.favorito ? "currentColor" : "none"} />
                        </button>
                      </span>
                    </div>
                    {!marca.oculto && (
                      <>
                        {a.rubrica && (
                          <span className="block text-center font-bold">{a.rubrica}</span>
                        )}
                        <span className="whitespace-pre-wrap">{a.texto}</span>
                        {(a.paragrafos ?? []).map((p, j) => {
                          const incisosArtigo = incisosDaLei.get(numeroDoArtigo(a)) ?? [];
                          const dourado = marcarParagrafosCobrados(
                            {
                              incisos: incisosArtigo
                                .map((x) => x.rotulo)
                                .filter((r) => !/^§ \d+º$/.test(r) && r !== "parágrafo único"),
                              paragrafos: incisosArtigo
                                .map((x) => x.rotulo)
                                .filter((r) => /^§ \d+º$/.test(r) || r === "parágrafo único"),
                            },
                            a.paragrafos ?? [],
                          )[j];
                          return (
                            <span key={j} className="block whitespace-pre-wrap">
                              {dourado && (
                                <Star
                                  className="mr-1 inline size-3.5 fill-amber-400 text-amber-400"
                                  aria-label="Inciso cobrado em prova"
                                />
                              )}
                              {p}
                            </span>
                          );
                        })}
                      </>
                    )}
                    {marca.explicacao && explicando !== chave && (
                      <p className="mt-1 rounded-lg bg-secondary px-2 py-1 text-xs">
                        Minha explicação: {marca.explicacao}
                      </p>
                    )}
                    <button
                      type="button"
                      className="mt-1 text-xs font-semibold text-primary underline"
                      onClick={() => setExplicando(explicando === chave ? null : chave)}
                    >
                      {marca.explicacao ? "Editar minha explicação" : "Minha explicação"}
                    </button>
                    {explicando === chave && (
                      <textarea
                        className="mt-1 w-full rounded-md border border-input bg-background px-2 py-1 text-sm"
                        rows={2}
                        defaultValue={marca.explicacao ?? ""}
                        placeholder="Escreva sua explicação deste artigo"
                        aria-label={`Minha explicação de ${a.referencia}`}
                        onBlur={(e) => { marcar(chave, { explicacao: e.target.value }); setExplicando(null); }}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
            {visiveis.length > mostrar && (
              <Button type="button" variant="outline" onClick={() => setMostrar((n) => n + 50)}>
                Mostrar mais artigos
              </Button>
            )}
          </>
        )}
      </section>
    </div>
  );
}
