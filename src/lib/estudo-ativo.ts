/**
 * Estudo ativo da tela Hoje (falha relatada em 19/12/2026): trocar
 * banca/cargo no cartão "Meu objetivo" tem que trocar TODO o conteúdo
 * — plano, blocos, matérias, aulas e contagem — para o estudo salvo
 * correspondente em Meus editais, sem misturar o material do TJ SP
 * (VUNESP). Voltar para VUNESP/Escrevente restaura o TJ SP.
 */
import type { EstudoEdital } from "./plano-edital";

export function normalizarNome(texto: string | null | undefined): string {
  return (texto ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function nomeBancaCanonico(banca: string | null | undefined): string {
  const n = normalizarNome(banca);
  if (!n) return "";
  if (n.includes("cebraspe") || n.includes("cespe")) return "Cebraspe";
  if (n.includes("vunesp")) return "VUNESP";
  if (n === "fcc" || n.includes("fundacao carlos chagas")) return "FCC";
  return (banca ?? "").trim();
}

/** Bancas dos estudos dele (25/12/2026): filtro de bancas só mostra estas,
 * nunca banca de questão solta do acervo (ex.: FUNDATEC do Caderno Muse 2). */
export const BANCAS_DOS_ESTUDOS = ["VUNESP", "Cebraspe", "FCC"] as const;

export function bancaDosEstudos(banca: string | null | undefined): boolean {
  return (BANCAS_DOS_ESTUDOS as readonly string[]).includes(nomeBancaCanonico(banca));
}

/** Só as bancas dos estudos, com nome canônico e sem repetir. */
export function filtrarBancasDosEstudos(nomes: (string | null | undefined)[]): string[] {
  return nomesUnicos(nomes.map(nomeBancaCanonico).filter((b) => bancaDosEstudos(b)));
}

/**
 * Nomes únicos sem duplicar por caixa/acento (19/12/2026: seletor
 * mostrava "AGENTE DE POLÍCIA" e "Agente de Polícia" como dois cargos,
 * e Cebraspe/CEBRASPE como duas bancas). Entre grafias do mesmo nome,
 * fica a legível (não toda em maiúsculas).
 */
export function nomesUnicos(nomes: (string | null | undefined)[]): string[] {
  const porChave = new Map<string, string>();
  for (const bruto of nomes) {
    const nome = (bruto ?? "").trim().replace(/\s+/g, " ");
    const chave = normalizarNome(nome);
    if (!chave) continue;
    const atual = porChave.get(chave);
    const gritando = (t: string) => t === t.toUpperCase() && t !== t.toLowerCase();
    if (!atual || (gritando(atual) && !gritando(nome))) porChave.set(chave, nome);
  }
  return [...porChave.values()];
}

/** Opção do seletor que corresponde ao valor gravado, sem caixa/acento. */
export function opcaoDoValor(opcoes: string[], valor: string | null | undefined): string {
  const chave = normalizarNome(valor);
  return opcoes.find((o) => normalizarNome(o) === chave) ?? "";
}

export function bancaCombina(bancaEstudo: string | null, bancaSel: string): boolean {
  const a = normalizarNome(bancaEstudo);
  const b = normalizarNome(bancaSel);
  if (!a || !b) return false;
  // "CESPE/CEBRASPE" e "CEBRASPE" são a mesma banca.
  if (a.includes("cebraspe") && b.includes("cebraspe")) return true;
  return a.includes(b) || b.includes(a);
}

function cargoCombina(nomeEstudo: string, cargoSel: string): boolean {
  const a = normalizarNome(nomeEstudo);
  const b = normalizarNome(cargoSel);
  if (!a || !b) return false;
  if (a === b || a.includes(b) || b.includes(a)) return true;
  // Apelidos do seletor × nome gravado no estudo.
  const chaves = [
    "agente de policia",
    "policial penal",
    "tecnico judiciario",
    "analista judiciario",
    "escrevente",
    "oficial de justica",
  ];
  return chaves.some((c) => a.includes(c) && b.includes(c));
}

/** TJ SP é o estudo padrão: banca VUNESP (ou nada escolhido). */
export function ehSelecaoTjSp(bancaSel: string, cargoSel: string): boolean {
  const banca = normalizarNome(bancaSel);
  if (!banca) return true;
  if (banca.includes("vunesp")) return true;
  const cargo = normalizarNome(cargoSel);
  return cargo.includes("escrevente") && banca.includes("vunesp");
}

/**
 * Estudo salvo que corresponde à banca/cargo do seletor.
 * Com cargo escolhido, casa banca+cargo; só com banca, casa apenas
 * se houver um único estudo daquela banca (Cebraspe tem dois:
 * Agente e Policial Penal — sem cargo não dá para adivinhar).
 */
export function estudoDoSeletor(
  estudos: EstudoEdital[],
  bancaSel: string,
  cargoSel: string,
): EstudoEdital | null {
  if (ehSelecaoTjSp(bancaSel, cargoSel)) return null;
  const daBanca = estudos.filter((e) => bancaCombina(e.banca, bancaSel));
  if (cargoSel) {
    return daBanca.find((e) => cargoCombina(e.cargo.nome, cargoSel)) ?? null;
  }
  return daBanca.length === 1 ? daBanca[0]! : null;
}

export type ModoHoje = "tj-sp" | "estudo" | "sem-estudo";

/**
 * O que a tela Hoje mostra: TJ SP só quando a seleção é do TJ SP;
 * estudo salvo quando banca/cargo casam com um; senão aviso para
 * abrir Meus editais — nunca o plano VUNESP disfarçado de outro cargo.
 */
export function modoHoje(
  estudos: EstudoEdital[],
  bancaSel: string,
  cargoSel: string,
): { modo: ModoHoje; estudo: EstudoEdital | null } {
  if (ehSelecaoTjSp(bancaSel, cargoSel)) return { modo: "tj-sp", estudo: null };
  const estudo = estudoDoSeletor(estudos, bancaSel, cargoSel);
  return estudo ? { modo: "estudo", estudo } : { modo: "sem-estudo", estudo: null };
}

/**
 * Auditoria anti-vazamento (19/12/2026, "muito grave"): com estudo de
 * outra banca ativo, nenhuma tela de conteúdo do TJ SP pode aparecer —
 * Leis, Áreas básicas, Redação, Treinar (Questões/Prova/Padrões/
 * Direto ao ponto), Revisar, insides e aulas são da banca do estudo
 * ativo. Só Hoje (/trilha, já trocada) e Meus editais passam.
 */
export function telaBloqueadaParaEstudoAtivo(pathname: string, modo: ModoHoje): boolean {
  if (modo === "tj-sp") return false;
  // Cards (02/01/2027): a própria tela filtra pelo edital do cargo
  // (comum dentro entra, fora sai) — bloquear aqui trocava a aba
  // Cards pelo conteúdo de Revisão nas outras bancas.
  if (pathname === "/flashcards") return false;
  return pathname !== "/trilha" && pathname !== "/editais" && pathname !== "/";
}

/**
 * Áudio é da banca (19/12/2026): explicação/aula VUNESP só no TJ SP.
 * Estudo Cebraspe/FCC sem áudio próprio mostra o aviso honesto —
 * nunca reutiliza áudio de outra banca. Criar é etapa seguinte,
 * com aprovação dele por aula.
 */
export function mensagemAudioBanca(banca: string | null): string {
  return `Aulas volante — áudio desta banca (${banca ?? "banca a confirmar"}) ainda não criado. Áudio VUNESP é só do TJ SP e não é reutilizado aqui.`;
}

/**
 * Fonte única de banca/cargo das telas (correção 25/12/2026, defeito 5):
 * o estudo ativo manda — banca/cargo gravados no filtro do concurso
 * (Hoje > Meu objetivo). Nada de banca "prevista" da Trilha nem padrão
 * FCC: sem banca/cargo escolhidos, o estudo é o TJ SP (VUNESP ·
 * Escrevente), como em `modoHoje`. Trocar só em Hoje > Meu objetivo
 * (e Meus editais); nas outras telas o cartão é travado.
 */
export function bancaDoEstudoAtivo(bancaAtiva: string | null | undefined): string {
  return nomeBancaCanonico(bancaAtiva) || "VUNESP";
}

export function cargoDoEstudoAtivo(
  bancaAtiva: string | null | undefined,
  cargoAtivo: string | null | undefined,
): string {
  const cargo = (cargoAtivo ?? "").trim();
  if (cargo) return cargo;
  // Sem banca nem cargo escolhidos: TJ SP, Escrevente (padrão do app).
  return nomeBancaCanonico(bancaAtiva) ? "" : "Escrevente";
}

/**
 * Nome do cargo para EXIBIR, como nas outras telas: cargo gravado
 * todo em maiúsculas ("ESCREVENTE") aparece "Escrevente". Só a
 * exibição muda — o reconhecimento do estudo segue pelo nome
 * gravado, sem tocar nele. Sigla curta (PE, BA, TJ, SP) fica.
 */
export function nomeCargoExibicao(cargo: string): string {
  const nome = cargo.trim();
  if (!nome || nome !== nome.toUpperCase() || !/[A-ZÀ-Ú]/.test(nome)) return nome;
  const menores = new Set(["de", "da", "do", "das", "dos", "e"]);
  return nome
    .toLowerCase()
    .split(/\s+/)
    .map((palavra, i) => {
      if (i > 0 && menores.has(palavra)) return palavra;
      if (/^[a-z]{2}$/.test(palavra) && i > 0) return palavra.toUpperCase();
      return palavra.charAt(0).toUpperCase() + palavra.slice(1);
    })
    .join(" ");
}

/** Texto exato do cartão travado nas telas fora de Hoje/Meus editais. */
export function textoEstudoAtivoTravado(
  bancaAtiva: string | null | undefined,
  cargoAtivo: string | null | undefined,
): string {
  const banca = bancaDoEstudoAtivo(bancaAtiva);
  const cargo = nomeCargoExibicao(cargoDoEstudoAtivo(bancaAtiva, cargoAtivo));
  return `Banca e cargo do estudo ativo: ${banca}${cargo ? ` · ${cargo}` : ""} — para trocar, vá em Hoje > Meu objetivo.`;
}
