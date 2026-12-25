import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { Calculator, Check, ChevronLeft, ChevronRight, Headphones, Home, ListChecks, Brain, BookOpen, CalendarDays, LogIn, LogOut, Menu, MessageCircle, FilePlus2, PenLine, Pencil, Settings, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { limparEstadoLocal } from "@/lib/sync";
import { useRastreadorTempoEstudo } from "@/lib/tempo-estudo";
import { AvisoVersaoNova } from "@/components/AvisoVersaoNova";
import { ConteudoEstudoAtivo } from "@/components/ConteudoEstudoAtivo";
import { FaixaEstudoAtivo } from "@/components/FaixaEstudoAtivo";
import { useEdital } from "@/lib/edital";
import { modoHoje, telaBloqueadaParaEstudoAtivo } from "@/lib/estudo-ativo";
import { useEstudos } from "@/lib/plano-edital";
import { RelogioEstudo } from "@/components/RelogioEstudo";
import { PARTE_DA_TELA, ROTA_DA_TELA, telaDaRota, type Tela } from "@/lib/navegacao";
import { parteDaMateria } from "@/lib/leis-resumidas";
import {
  definirModeloTela,
  EVENTO_SUMARIO_FILTROS,
  useModeloTela,
} from "@/lib/modelo-tela";
import { useAnotacoes } from "@/lib/anotacoes-lei";
import { LINK_CONVERSA_MUSE, conversaMuseDisponivel } from "@/lib/muse";
import {
  chaveAnotacaoTela,
  salvarAnotacaoTela,
} from "@/lib/anotacoes-tela";
import { Textarea } from "@/components/ui/textarea";
import {
  EVENTO_ABRIR_TOP7,
  corDaPosicaoTop7,
  estrelasDaPosicaoTop7,
  posicaoTop7DoAlvo,
  rotuloCobradoTop7,
  salvarPosicaoTop7,
  useAlvoTop7,
} from "@/lib/classificacao-top7";
import { Button } from "@/components/ui/button";
import { ListaAudios } from "@/components/ListaAudios";

/**
 * Botões do cabeçalho: 6 — Hoje, Leis, Áreas básicas, Redação, Treinar,
 * Revisar (ícone + nome; aprovado em 14/12/2026). Ícones mantidos:
 * Hoje calendário, Leis livro aberto, Treinar lista, Revisar cérebro,
 * Redação PenLine (já usado); Áreas básicas usa Calculator (já usado no
 * app) para não confundir com o cérebro de Revisar.
 */
export const NAV: readonly { tela: Tela; label: string; icon: typeof CalendarDays }[] = [
  { tela: "hoje", label: "Hoje", icon: CalendarDays },
  { tela: "leis", label: "Leis", icon: BookOpen },
  { tela: "basicas", label: "Áreas básicas", icon: Calculator },
  { tela: "redacao", label: "Redação", icon: PenLine },
  { tela: "treinar", label: "Treinar", icon: ListChecks },
  { tela: "revisar", label: "Revisar", icon: Brain },
] as const;

/** Tela atual em verde do coach (letra escura); demais neutros com borda. */
export function classeBotaoMenu(ativo: boolean): string {
  return ativo
    ? "flex items-center justify-center gap-1.5 rounded-[10px] border border-[#14532d] bg-[#dcfce7] px-1 py-2.5 text-center text-sm font-bold leading-tight text-[#14532d] transition-colors"
    : "flex items-center justify-center gap-1.5 rounded-[10px] border border-border bg-muted/40 px-1 py-2.5 text-center text-sm leading-tight text-foreground transition-colors";
}


export function AppShell({
  titulo,
  descricao,
  tituloPequeno,
  children,
}: {
  titulo: string;
  descricao: string;
  /** Título menor, para ocupar menos espaço (Leis, 21/12/2026). */
  tituloPequeno?: boolean | undefined;
  children: ReactNode;
}) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  // Único rastreador do relógio automático: deriva a atividade da rota.
  useRastreadorTempoEstudo();
  // Tela ativa do menu: Treinar fica ativo em Questões, Prova e Padrões;
  // Revisar em Revisão e Cards; Hoje em / e /trilha. Em /leis, o botão
  // verde é o da parte aberta: ?parte= explícita ou a parte da matéria
  // do link do fluxo (?materia=Língua Portuguesa → Áreas básicas).
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const busca = useRouterState({
    select: (s) => s.location.search as { parte?: unknown; materia?: unknown },
  });
  const parteAtiva =
    typeof busca.parte === "string"
      ? busca.parte
      : typeof busca.materia === "string"
        ? parteDaMateria(busca.materia)
        : undefined;
  const telaAtiva = telaDaRota(pathname, parteAtiva);
  // Anti-vazamento de banca: estudo de outra banca ativo troca o
  // conteúdo de Leis/Básicas/Redação/Treinar/Revisar pelo dele.
  const { edital } = useEdital();
  const estudos = useEstudos();
  const { modo, estudo: estudoAtivo } = modoHoje(
    estudos,
    edital.bancaAtiva ?? "",
    edital.cargoAtivo ?? "",
  );
  const bloqueada = telaBloqueadaParaEstudoAtivo(pathname, modo);
  const modelo = useModeloTela();
  const [engrenagemAberta, setEngrenagemAberta] = useState(false);
  // ☰ (25/12/2026): painel nas 6 áreas, nunca botão morto. Em /leis
  // quem abre é o sumário/filtros da própria tela (LeiIntegral escuta
  // o evento); nas outras áreas abre este painel com as 6 áreas e
  // atalhos da tela.
  const [sumarioAberto, setSumarioAberto] = useState(false);
  const novo = modelo === "novo";
  // Lápis do rodapé (21/12/2026): anotação da tela aberta, salva na
  // conta — inclusão de conteúdo fica só na engrenagem.
  const anotacoes = useAnotacoes();
  const chaveTela = chaveAnotacaoTela(
    pathname,
    busca as Record<string, unknown>,
  );
  const anotacaoTela = anotacoes[chaveTela]?.texto ?? "";
  const [anotacaoAberta, setAnotacaoAberta] = useState(false);
  const [rascunhoAnotacao, setRascunhoAnotacao] = useState("");
  const [avisoAnotacao, setAvisoAnotacao] = useState<string | null>(null);
  // Classificar no Top 7 pelo menu inferior (23/12/2026): tocar num
  // artigo ou assunto seleciona e abre este painel no rodapé, igual em
  // todas as bancas. A posição fica salva na conta.
  const alvoTop7 = useAlvoTop7();
  const [top7Aberto, setTop7Aberto] = useState(false);
  // Botão de áudio (23/12/2026): abre a lista de TODOS os áudios do
  // sistema, independente de banca, para selecionar e escutar.
  const [audiosAberto, setAudiosAberto] = useState(false);
  const posicaoTop7 = alvoTop7 ? posicaoTop7DoAlvo(anotacoes, alvoTop7) : 0;
  useEffect(() => {
    const abrir = () => { setTop7Aberto(true); setAnotacaoAberta(false); setAudiosAberto(false); };
    window.addEventListener(EVENTO_ABRIR_TOP7, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR_TOP7, abrir);
  }, []);
  useEffect(() => {
    // Trocou de tela com o painel aberto: fecha, sem misturar notas.
    setAnotacaoAberta(false);
    setAvisoAnotacao(null);
  }, [chaveTela]);
  function abrirAnotacao() {
    setRascunhoAnotacao(anotacaoTela);
    setAvisoAnotacao(null);
    setTop7Aberto(false);
    setAudiosAberto(false);
    setAnotacaoAberta((v) => !v);
  }
  function salvarAnotacaoDaTela() {
    const problema = salvarAnotacaoTela(chaveTela, rascunhoAnotacao, titulo);
    setAvisoAnotacao(
      problema ??
        (rascunhoAnotacao.trim()
          ? "Anotação salva na sua conta — aparece em qualquer aparelho."
          : "Anotação apagada."),
    );
  }

  async function sair() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    limparEstadoLocal();
    void navigate({ to: "/auth", replace: true });
  }

  return (
    <div className={novo ? "min-h-screen pb-24" : "min-h-screen pb-8"}>
      <header className="no-print sticky top-0 z-20 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-display text-sm font-bold tracking-tight">
            <img
              src="/ijireh-avatar.webp"
              alt="IJireh"
              width={32}
              height={32}
              className="size-8 shrink-0 rounded-full border border-border object-cover"
            />
            Concurseiro <span className="text-accent">Inteligente</span>
          </Link>
          <span className="flex items-center gap-1.5">
            {novo && (
              <button type="button" aria-label="Sumário e filtros" title="Sumário e filtros"
                  aria-expanded={sumarioAberto} onClick={() => { if (pathname === "/leis") { window.dispatchEvent(new CustomEvent(EVENTO_SUMARIO_FILTROS)); } else { setSumarioAberto((v) => !v); setEngrenagemAberta(false); } }}
                  className="rounded-full border border-border p-2 text-foreground">
                  <Menu className="size-4" />
              </button>
            )}
            <button type="button" aria-label="Configurações e inclusão de conteúdo" title="Configurações"
              onClick={() => setEngrenagemAberta((v) => !v)}
              className="rounded-full border border-border p-2 text-foreground">
              <Settings className="size-4" />
            </button>
          {user ? (
            <button
              type="button"
              onClick={sair}
              className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
            >
              <LogOut className="size-3.5" />
              <span className="max-w-[130px] truncate">{user.email ?? "sair"}</span>
            </button>
          ) : (
            <Link
              to="/auth"
              className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[11px] text-muted-foreground"
            >
              <LogIn className="size-3.5" />
              entrar
            </Link>
          )}
          </span>
        </div>
        {sumarioAberto && pathname !== "/leis" && (
          <div className="mx-auto max-w-3xl px-4 pb-3">
            <div className="space-y-2 rounded-xl border border-border bg-card p-3 text-sm shadow" aria-label="Sumário">
              <p className="font-bold">☰ Sumário</p>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {NAV.map(({ tela, label, icon: Icon }) => (
                  <Link key={tela} to={ROTA_DA_TELA[tela]}
                    {...(PARTE_DA_TELA[tela] ? { search: { parte: PARTE_DA_TELA[tela], materia: undefined } } : {})}
                    onClick={() => setSumarioAberto(false)}
                    aria-current={telaAtiva === tela ? "page" : undefined}
                    className={classeBotaoMenu(telaAtiva === tela)}>
                    <Icon className="size-4 shrink-0" strokeWidth={1.9} />{label}
                  </Link>
                ))}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Atalhos desta tela</p>
              <div className="flex flex-wrap gap-1.5">
                <button type="button" onClick={() => { setSumarioAberto(false); setAudiosAberto(true); }} className="rounded-lg border border-border px-3 py-2">🎧 Todos os áudios</button>
                <button type="button" onClick={() => { setSumarioAberto(false); abrirAnotacao(); }} className="rounded-lg border border-border px-3 py-2">✏️ Anotação desta tela</button>
                <button type="button" onClick={() => { setSumarioAberto(false); setEngrenagemAberta(true); }} className="rounded-lg border border-border px-3 py-2">⚙️ Engrenagem</button>
                <button type="button" onClick={() => { setSumarioAberto(false); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-lg border border-border px-3 py-2">↑ Topo da tela</button>
              </div>
            </div>
          </div>
        )}
        {engrenagemAberta && (
          <div className="mx-auto max-w-3xl px-4 pb-3">
            <div className="space-y-2 rounded-xl border border-border bg-card p-3 text-sm shadow">
              <p className="font-bold">⚙️ Configurações</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Inclusão de conteúdo</p>
              <Link to="/editais" onClick={() => setEngrenagemAberta(false)} className="block rounded-lg border border-border px-3 py-2">
                Incluir edital e vincular leis às matérias
              </Link>
              <Link to="/inclusao" onClick={() => setEngrenagemAberta(false)} className="block rounded-lg border border-border px-3 py-2">
                Incluir questões e provas
              </Link>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mais</p>
              <Link to="/redacao" onClick={() => setEngrenagemAberta(false)} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
                <PenLine className="size-4 text-accent" /> Redação
              </Link>
              <Link to="/inclusao" onClick={() => setEngrenagemAberta(false)} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
                <FilePlus2 className="size-4 text-accent" /> Adicionar conteúdo
              </Link>
              <a href={conversaMuseDisponivel(LINK_CONVERSA_MUSE) ? LINK_CONVERSA_MUSE : undefined} target="_blank" rel="noopener noreferrer"
                aria-disabled={!conversaMuseDisponivel(LINK_CONVERSA_MUSE)}
                title={conversaMuseDisponivel(LINK_CONVERSA_MUSE) ? "Abrir a conversa com a Muse numa nova aba" : "O endereço da conversa ainda será colocado"}
                onClick={(e) => { if (!conversaMuseDisponivel(LINK_CONVERSA_MUSE)) e.preventDefault(); }}
                className={`flex items-center gap-2 rounded-lg border border-border px-3 py-2 ${conversaMuseDisponivel(LINK_CONVERSA_MUSE) ? "" : "cursor-not-allowed opacity-50"}`}>
                <MessageCircle className="size-4 text-accent" /> Falar com a Muse
              </a>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Modelo da tela</p>
              <button type="button" onClick={() => { definirModeloTela("atual"); setEngrenagemAberta(false); }}
                className="block w-full rounded-lg border border-border px-3 py-2 text-left">
                Voltar ao modelo atual
              </button>
            </div>
          </div>
        )}
        {!novo && (
          <div className="mx-auto max-w-3xl px-4 pb-2">
            <button type="button" onClick={() => definirModeloTela("novo")}
              className="rounded-full border border-border px-3 py-1 text-[11px] text-muted-foreground">
              ⚙️ Usar o modelo novo (menu, rodapé de ícones e ☰)
            </button>
          </div>
        )}
        <nav aria-label="Menu" className="mx-auto max-w-3xl px-4 pb-2">
          {/* Celular: duas fileiras de 3 botões grandes; tela maior: 6 numa fileira. */}
          <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {NAV.map(({ tela, label, icon: Icon }) => (
              <Link
                key={tela}
                to={ROTA_DA_TELA[tela]}
                {...(PARTE_DA_TELA[tela]
                  ? { search: { parte: PARTE_DA_TELA[tela], materia: undefined } }
                  : {})}
                aria-current={telaAtiva === tela ? "page" : undefined}
                className={classeBotaoMenu(telaAtiva === tela)}
              >
                <Icon className="size-4 shrink-0" strokeWidth={1.9} />
                {label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="mx-auto max-w-3xl px-4 pb-2">
          <RelogioEstudo variante="compacto" />
        </div>
      </header>


      <main className="mx-auto max-w-3xl px-4 pt-5">
        <AvisoVersaoNova />
        <h1 className={tituloPequeno ? "text-lg font-bold sm:text-xl" : "text-2xl font-bold sm:text-3xl"}>{titulo}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{descricao}</p>
        <div className="mt-5"><FaixaEstudoAtivo /></div>
        <div className="space-y-5">
          {bloqueada && estudoAtivo ? <ConteudoEstudoAtivo estudo={estudoAtivo} tela={telaAtiva} pathname={pathname} /> : bloqueada ? (
            <p className="rounded-xl border border-border bg-card p-4 text-sm">
              Sem estudo salvo para esta banca/cargo: o conteúdo de outra banca não aparece aqui.
              Escolha o cargo em Meu objetivo ou abra Meus editais.
            </p>
          ) : (
            children
          )}
        </div>
      </main>
      {novo && (
        <footer aria-label="Comandos" className="no-print fixed inset-x-0 bottom-0 z-20 border-t border-border/70 bg-background/95 backdrop-blur">
          {anotacaoAberta && (
            <div className="mx-auto max-w-3xl space-y-2 px-4 pt-3">
              <p className="text-sm font-bold">✏️ Anotação desta tela</p>
              <Textarea
                rows={4}
                value={rascunhoAnotacao}
                onChange={(e) => setRascunhoAnotacao(e.target.value)}
                placeholder="Escreva sua anotação desta tela…"
                aria-label="Anotação desta tela"
              />
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" onClick={salvarAnotacaoDaTela}>
                  Salvar anotação
                </Button>
                {anotacaoTela && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setRascunhoAnotacao("");
                      const problema = salvarAnotacaoTela(chaveTela, "", titulo);
                      setAvisoAnotacao(problema ?? "Anotação apagada.");
                    }}
                  >
                    Apagar anotação
                  </Button>
                )}
                <Button size="sm" variant="outline" onClick={() => setAnotacaoAberta(false)}>
                  Fechar
                </Button>
                {avisoAnotacao && (
                  <span className="text-xs text-muted-foreground">{avisoAnotacao}</span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Fica salva na sua conta, nesta tela, em qualquer aparelho.
              </p>
            </div>
          )}
          {top7Aberto && (
            <div className="mx-auto max-w-3xl space-y-2 px-4 pt-3" aria-label="Classificar no Top 7">
              <p className="text-sm font-bold">★ Classificar no Top 7</p>
              {alvoTop7 ? (
                <>
                  <p className="text-sm">
                    <span className="font-bold">{alvoTop7.titulo}</span>
                    {[alvoTop7.materia, alvoTop7.banca].filter(Boolean).length > 0 && (
                      <span className="text-muted-foreground"> — {[alvoTop7.materia, alvoTop7.banca].filter(Boolean).join(" · ")}</span>
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground">{rotuloCobradoTop7(alvoTop7)}</p>
                  <div className="grid grid-cols-7 gap-1.5" role="group" aria-label="Posição no Top 7">
                    {[1, 2, 3, 4, 5, 6, 7].map((pos) => (
                      <button
                        key={pos}
                        type="button"
                        aria-label={`${pos}º lugar no Top 7, ${estrelasDaPosicaoTop7(pos)} estrelas`}
                        aria-pressed={posicaoTop7 === pos}
                        onClick={() => salvarPosicaoTop7(alvoTop7, posicaoTop7 === pos ? 0 : pos)}
                        className={`rounded-lg border px-1 py-2 text-center text-xs font-bold ${posicaoTop7 === pos ? "border-primary bg-primary/10" : "border-border"}`}
                      >
                        <span className="flex justify-center" aria-hidden>
                          {Array.from({ length: estrelasDaPosicaoTop7(pos) }, (_, i) => (
                            <Star key={i} className={`size-3 ${corDaPosicaoTop7(pos)}`} fill="currentColor" />
                          ))}
                        </span>
                        {pos}º
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {posicaoTop7 > 0 && (
                      <Button size="sm" variant="outline" onClick={() => salvarPosicaoTop7(alvoTop7, 0)}>
                        Tirar do Top 7
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => setTop7Aberto(false)}>
                      Fechar
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      {posicaoTop7 > 0
                        ? `Classificado em ${posicaoTop7}º — salvo na sua conta.`
                        : "Toque numa posição para classificar. Fica salvo na sua conta."}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm text-muted-foreground">
                    Toque num artigo ou num assunto da tela e ele aparece aqui para classificar.
                  </p>
                  <Button size="sm" variant="outline" onClick={() => setTop7Aberto(false)}>
                    Fechar
                  </Button>
                </>
              )}
            </div>
          )}
          {audiosAberto && (
            <ListaAudios aoFechar={() => setAudiosAberto(false)} />
          )}
          <div className="mx-auto flex max-w-3xl items-center justify-around px-4 py-2">
            <Link to="/" aria-label="Início" title="Início" className="rounded-full p-2.5"><Home className="size-6" /></Link>
            <button type="button" aria-label="Voltar" title="Voltar" onClick={() => window.history.back()} className="rounded-full p-2.5"><ChevronLeft className="size-6" /></button>
            <button type="button" aria-label="Avançar" title="Avançar" onClick={() => window.history.forward()} className="rounded-full p-2.5"><ChevronRight className="size-6" /></button>
            <button type="button" aria-label="Todos os áudios" title="Todos os áudios" aria-expanded={audiosAberto} onClick={() => { setAudiosAberto((v) => !v); setAnotacaoAberta(false); setTop7Aberto(false); }} className="rounded-full p-2.5"><Headphones className="size-6" /></button>
            <button type="button" aria-label="Classificar no Top 7" title="Classificar no Top 7" aria-expanded={top7Aberto} onClick={() => { setTop7Aberto((v) => !v); setAnotacaoAberta(false); setAudiosAberto(false); }} className="relative rounded-full p-2.5">
              <Star className="size-6" fill={posicaoTop7 > 0 ? "currentColor" : "none"} />
              {posicaoTop7 > 0 && (
                <span aria-hidden className="absolute right-0.5 top-0.5 rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">{posicaoTop7}º</span>
              )}
            </button>
            <button type="button" aria-label="Anotação desta tela" title="Anotação desta tela" aria-expanded={anotacaoAberta} onClick={abrirAnotacao} className="relative rounded-full p-2.5">
              <Pencil className="size-6" />
              {anotacaoTela && (
                <span aria-hidden className="absolute right-1 top-1 size-2 rounded-full bg-primary" />
              )}
            </button>
            <button type="button" aria-label="Finalizar estudo" title="Finalizar estudo"
              onClick={() => document.querySelector('[aria-label="Finalizar estudo"]')?.scrollIntoView({ behavior: "smooth", block: "center" })}
              className="rounded-full p-2.5"><Check className="size-6" /></button>
          </div>
        </footer>
      )}
    </div>
  );
}
