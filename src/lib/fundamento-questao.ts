/**
 * "O que foi cobrado" / "Onde está a resposta" ligado ao COMANDO da
 * questão (19/12/2026, correção do print): nada de frase aleatória
 * sem nomear a matéria. A explicação segue
 * Regra (19/12/2026): pegar TODOS os comandos como na VUNESP —
 * a explicação parte do comando literal e do assunto cobrado nele,
 * nunca do nome da matéria. A ordem de prova:
 *   1. o que o comando pede (trecho literal do enunciado);
 *   2. por que a alternativa certa atende a esse comando;
 *   3. o erro/troca específico de CADA errada.
 * Deriva só da questão real: comando, alternativas e gabarito.
 * Erro gramatical só é nomeado quando detectável no texto da
 * alternativa; fora isso, mostra-se a troca literal (número, prazo,
 * negação, agente ou palavra que só aquela alternativa traz).
 * Sem inventar artigo, regra ou erro que não esteja no texto.
 */
export type QuestaoFundamento = {
  materia: string;
  assunto: string | null;
  enunciado: string;
  alternativas: string[];
  gabarito: string;
  trocaBanca?: string | null;
};

const LETRAS = ["A", "B", "C", "D", "E"];

function limpar(t: string): string {
  return t.replace(/\s+/g, " ").trim().replace(/\.+$/, "");
}

function cortar(t: string, max = 110): string {
  const s = limpar(t);
  return s.length <= max ? s : `${s.slice(0, max - 1).trim()}…`;
}

function semAcento(t: string): string {
  return t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function palavras(t: string): string[] {
  return semAcento(t)
    .split(/[^a-z0-9]+/)
    .filter((p) => p.length > 2);
}

/** Comando = última frase do enunciado (onde a banca faz o pedido). */
export function comandoDaQuestao(enunciado: string): string {
  // Texto-base e comando vêm em parágrafos: o comando é o último
  // parágrafo curto, sem a fonte "(Adaptado de: ...)" colada nele.
  const paragrafos = enunciado
    .split(/\n\s*\n|\n(?=[A-ZÀ-Ú][^\n]{0,180}$)/)
    .map((x) => limpar(x.replace(/\(Adaptado de:[^)]*\)/gi, " ")))
    .filter(Boolean);
  const ultimoParagrafo = paragrafos[paragrafos.length - 1];
  if (ultimoParagrafo && ultimoParagrafo.length <= 220 && paragrafos.length > 1)
    return cortar(ultimoParagrafo, 180);
  const texto = limpar(enunciado.replace(/\(Adaptado de:[^)]*\)/gi, " "));
  const frases = texto
    .split(/(?<=[.?:;])\s+(?=[A-ZÀ-Ú“"])/)
    .map((f) => f.trim())
    .filter(Boolean);
  const ultima = frases[frases.length - 1] ?? texto;
  // Frase final curta demais ("está em:") junta com a anterior.
  if (ultima.length < 40 && frases.length > 1)
    return cortar(`${frases[frases.length - 2]} ${ultima}`, 180);
  return cortar(ultima, 180);
}

type TipoCobranca =
  | "gramatica"
  | "reescrita"
  | "significacao"
  | "interpretacao"
  | "incorreta"
  | "geral";

function tipoCobranca(comando: string, enunciado: string): TipoCobranca {
  const c = semAcento(`${comando} ${enunciado.slice(-300)}`);
  if (/\b(incorret[ao]|errad[ao]|exceto|nao se aplica|indevid[ao])\b/.test(c))
    return "incorreta";
  if (
    /correcao gramatical|redacao alternativa|reescrit|reescrev|mantem.*(sentido|correcao)|sem (prejuizo|alteracao) (do|de) sentido|pontuacao|concordancia|regencia|crase|colocacao pronominal|emprego d[eo] (verbo|pronome|artigo)/.test(
      c,
    )
  )
    return /redacao alternativa|reescrit|reescrev/.test(c)
      ? "reescrita"
      : "gramatica";
  if (/sinonim|antonim|significa|sentido d[aeo] (palavra|expressao|termo)|substitu/.test(c))
    return "significacao";
  if (/de acordo com o texto|segundo o texto|autor|conclui|argumenta|defende|ideia (central|principal)|tese/.test(c))
    return "interpretacao";
  return "geral";
}

/**
 * Erros gramaticais detectáveis no texto da alternativa.
 * Cada regra só dispara com o trecho errado presente — sem chute.
 */
function errosGramaticais(alt: string): string[] {
  const t = ` ${limpar(alt)} `;
  const erros: string[] = [];
  const add = (cond: boolean, msg: string) => {
    if (cond && !erros.includes(msg)) erros.push(msg);
  };
  // Ponto final seguido de minúscula: quebra a frase no meio.
  add(
    /\.\s+[a-zà-ú]/.test(alt),
    "ponto final seguido de letra minúscula, quebrando a frase",
  );
  // Partícula apassivadora: "se explora os efeitos" -> exploram-se.
  add(
    /\bse\s+(explora|observa|verifica|nota|percebe|constata|registra|encontra|ve|vê)\s+(os|as|o|a)\b/i.test(
      t,
    ) && /\bse\s+\w+\s+(os|as)\b/i.test(t),
    "concordância com a partícula apassivadora: o verbo fica no singular com objeto no plural (o certo é o verbo no plural)",
  );
  // "aquelas que vem" -> vêm; "eles tem" -> têm; "eles vem" -> vêm.
  add(
    /\b(aquelas|aqueles|elas|eles|que)\s+vem\b/i.test(t) &&
      /\b(aquelas|aqueles|elas|eles)\b/i.test(t),
    "concordância verbal: sujeito no plural com “vem” no singular (o certo é “vêm”)",
  );
  add(
    /\b(eles|elas|aqueles|aquelas)\s+tem\b/i.test(t),
    "concordância verbal: sujeito no plural com “tem” no singular (o certo é “têm”)",
  );
  // "à ele / à ela / à isso": crase nunca antes de pronome pessoal.
  add(
    /\bà\s+(ele|ela|eles|elas|isso|isto|aquilo)\b/i.test(t),
    "crase indevida antes de pronome (não há crase em “a ele/a ela”)",
  );
  // "há ... atrás" redundância temporal clássica de prova.
  add(
    /\bhá\s+\w+\s+(anos|meses|dias)\s+atrás\b/i.test(t),
    "redundância: “há … atrás” repete a ideia de passado",
  );
  // "onde" para lugar abstrato/tempo é troca frequente; só marca com tempo.
  add(
    /\bonde\b[^.]{0,40}\b(ontem|hoje|amanhã|ano|momento|situação)\b/i.test(t),
    "emprego de “onde” sem ideia de lugar",
  );
  // Vírgula separando sujeito longo do verbo: "Como existem entre ambas, relação..."
  add(
    /,\s+(relação|relaçao)\s+de\b/i.test(t),
    "vírgula separando o sujeito do verbo, quebrando a concordância da frase",
  );
  // "caberiam explorar" / infinitivo com sujeito trocado detectável:
  // verbo no futuro do pretérito plural + infinitivo sem sujeito plural claro.
  add(
    /^\s*Caberiam\s+\w+r\b/.test(alt),
    "concordância: “caberiam” no plural sem sujeito no plural que o sustente",
  );
  add(/\bassisti[ur]\s+(o|a|os|as)\s+\w+/i.test(t) && /assistir/i.test(t),
    "regência: “assistir” no sentido de presenciar pede “a” (assistir ao/à)");
  add(/\bchegou\s+em\b|\bchegar\s+em\b/i.test(t),
    "regência: “chegar” pede “a”, não “em”");
  add(/\b(mal|mau)\s+(humor|caráter|carater|comportamento)\b/i.test(t) && /\bmal\s+(humor|caráter|carater)/i.test(t),
    "grafia: antes de substantivo é “mau” (contrário de bom), não “mal”");
  add(/\ba\s+\d+\s+(anos|meses|dias)\b/i.test(t),
    "emprego de “a” por “há” indicando tempo passado");
  add(/\bentre\s+(eu|tu)\b/i.test(t),
    "pronome: depois de preposição usa-se “mim/ti”, não “eu/tu”");
  add(/\bpara\s+eu\s+\w+r\b/i.test(t),
    "pronome: “para eu” + infinitivo só quando “eu” é sujeito do infinitivo; confira quem faz a ação");
  // Grafia com dígito/símbolo no meio da palavra (OCR da prova não é erro
  // do candidato): não nomear como erro gramatical.
  return erros;
}

const MARCADORES: string[] = [
  "não",
  "nunca",
  "jamais",
  "somente",
  "apenas",
  "sempre",
  "todos",
  "nenhum",
  "obrigatório",
  "facultativo",
  "vedado",
  "permitido",
];

/** Troca literal da errada em relação à certa, sem inventar regra. */
function trocaLiteral(errada: string, certa: string): string | null {
  const nums = (t: string): string[] => t.match(/\d+(?:[.,]\d+)?%?/g) ?? [];
  const nE = nums(errada);
  const nC = nums(certa);
  const numDif = nE.find((n) => !nC.includes(n));
  if (numDif)
    return `troca o número/prazo: traz “${numDif}”${nC.length ? `, e a certa traz “${nC.join(", ")}”` : ""}`;
  const eLow = ` ${semAcento(errada)} `;
  const cLow = ` ${semAcento(certa)} `;
  for (const m of MARCADORES) {
    const em = eLow.includes(` ${semAcento(m)} `);
    const cm = cLow.includes(` ${semAcento(m)} `);
    if (em && !cm) return `acrescenta “${m}”, que a certa não tem`;
    if (!em && cm) return `tira o “${m}” que a certa mantém`;
  }
  const setC = new Set(palavras(certa));
  const soErrada = palavras(errada).filter((p) => !setC.has(p));
  if (soErrada.length)
    return `muda o elemento que decide: “${soErrada.slice(0, 4).join(" ")}”`;
  return null;
}

export function fundamentoQuestao(q: QuestaoFundamento): string {
  const idx = LETRAS.indexOf(q.gabarito);
  const certa = idx >= 0 ? q.alternativas[idx] : undefined;
  if (!certa?.trim()) return "— gabarito sem alternativa legível nesta questão.";
  const comando = comandoDaQuestao(q.enunciado);
  const tipo = tipoCobranca(comando, q.enunciado);

  const abertura: Record<TipoCobranca, string> = {
    gramatica: `O comando pede: “${comando}” — a alternativa gramaticalmente correta. A certa é ${q.gabarito}) porque é a única sem erro de concordância, regência ou pontuação: “${cortar(certa)}”.`,
    reescrita: `O comando pede: “${comando}” — redação alternativa mantendo a correção gramatical e o sentido. A certa é ${q.gabarito}) porque reescreve sem quebrar concordância nem pontuação e sem mudar o que o trecho diz: “${cortar(certa)}”.`,
    significacao: `O comando pede: “${comando}” — o sentido no contexto. A certa é ${q.gabarito}) “${cortar(certa)}” — é a que mantém o valor da palavra/expressão no trecho.`,
    interpretacao: /alerta[^.]*\bcontra\b/i.test(comando)
      ? `O comando pede: “${comando}” — contra o quê o autor alerta? A certa é ${q.gabarito}) “${cortar(certa)}”: é contra isso que ele alerta, não contra a origem da metáfora nem contra outro assunto do texto.`
      : `O comando pede: “${comando}”. A certa é ${q.gabarito}) “${cortar(certa)}” — repete a tese/conclusão do autor, não a ideia que ele derruba.`,
    incorreta: `O comando pede: “${comando}” — a errada. Marque ${q.gabarito}) “${cortar(certa)}” — é a que contraria o que foi pedido; as demais atendem ao comando.`,
    geral: `O comando pede: “${comando}”. A certa é ${q.gabarito}) “${cortar(certa)}” — é a que responde exatamente a esse pedido.`,
  };

  const ondeOlhar: Record<TipoCobranca, string> = {
    gramatica:
      "Método: ache o elemento central da frase (sujeito/verbo), veja o termo que concorda com ele e elimine a alternativa em que esse par quebra.",
    reescrita:
      "Método: compare a reescrita com o trecho original elemento por elemento — sujeito, verbo que concorda com ele, pontuação e sentido; a que quebrar um deles cai.",
    significacao:
      "Método: volte à palavra no trecho, veja com o que ela se relaciona na frase e só aceite o sentido que cabe ali.",
    interpretacao: /alerta[^.]*\bcontra\b/i.test(comando)
      ? "Método: volte ao trecho do alerta e ache o que está sendo prejudicado ali; a alternativa tem que nomear exatamente essa ação prejudicial, como a certa nomeia."
      : "Método: procure a conclusão do autor (depois do “mas/embora/ao contrário”); a ideia predominante que ele derruba não é a tese.",
    incorreta:
      "Método: confira alternativa por alternativa contra a regra; quatro obedecem, uma quebra — é a que o comando pede.",
    geral:
      "Método: sublinhe o elemento central do comando, ache onde ele está na alternativa e confira o termo que se relaciona com ele; a banca troca um elemento só.",
  };
  const partes: string[] = [abertura[tipo], ondeOlhar[tipo]];
  if (q.trocaBanca?.trim())
    partes.push(`Troca da banca: ${limpar(q.trocaBanca)}.`);

  // Cada errada com seu erro/troca específico.
  const eliminacoes: string[] = [];
  q.alternativas.forEach((alt, i) => {
    if (i === idx || !alt?.trim()) return;
    const letra = LETRAS[i]!;
    if (tipo === "gramatica" || tipo === "reescrita") {
      const erros = errosGramaticais(alt);
      if (erros.length) {
        eliminacoes.push(`${letra}) cai em ${erros.join("; ")}`);
        return;
      }
    }
    if (tipo === "interpretacao") {
      eliminacoes.push(
        /alerta[^.]*\bcontra\b/i.test(comando)
          ? `${letra}) aponta “${cortar(alt, 80)}”, mas não é contra isso que o autor alerta`
          : `${letra}) traz “${cortar(alt, 80)}”, que não é a tese/conclusão pedida no comando`,
      );
      return;
    }
    const troca = trocaLiteral(alt, certa);
    eliminacoes.push(
      troca
        ? `${letra}) ${troca}`
        : `${letra}) “${cortar(alt, 70)}” não atende ao comando`,
    );
  });
  if (eliminacoes.length)
    partes.push(`Elimine uma a uma: ${eliminacoes.join("; ")}.`);
  return partes.join(" ");
}
