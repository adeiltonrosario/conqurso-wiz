/**
 * "O que foi cobrado" com fundamento direto da questão (19/12/2026):
 * nada de texto genérico. Deriva só do que a questão real traz —
 * assunto classificado, comando no enunciado, alternativa correta e
 * a errada mais parecida com ela (a troca da banca naquela questão).
 * Sem inventar artigo ou regra que não esteja nesses dados.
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

function palavras(t: string): Set<string> {
  return new Set(
    limpar(t)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(/[^a-z0-9]+/)
      .filter((p) => p.length > 2),
  );
}

/** Errada mais parecida com a certa: é onde a banca fez a troca. */
function erradaMaisParecida(q: QuestaoFundamento, idxCerta: number) {
  const certa = palavras(q.alternativas[idxCerta] ?? "");
  let melhor: { letra: string; texto: string; comum: number } | null = null;
  q.alternativas.forEach((alt, i) => {
    if (i === idxCerta || !alt?.trim()) return;
    const comum = [...palavras(alt)].filter((p) => certa.has(p)).length;
    if (!melhor || comum > melhor.comum)
      melhor = { letra: LETRAS[i]!, texto: alt, comum };
  });
  return melhor as { letra: string; texto: string; comum: number } | null;
}

export function fundamentoQuestao(q: QuestaoFundamento): string {
  const idx = LETRAS.indexOf(q.gabarito);
  const certa = idx >= 0 ? q.alternativas[idx] : undefined;
  if (!certa?.trim()) return "— gabarito sem alternativa legível nesta questão.";
  const assunto = q.assunto?.trim() || q.materia;
  const pedeErrada =
    /\b(incorret[ao]|errad[ao]|exceto|não se aplica|indevid[ao])\b/i.test(
      q.enunciado.slice(-400),
    );
  const errada = erradaMaisParecida(q, idx);
  const partes: string[] = [
    pedeErrada
      ? `Comando pede a errada em ${assunto}: marque ${q.gabarito}) “${cortar(certa)}” — é a que contraria a regra; as demais estão certas.`
      : `Em ${assunto}, o que decide é: ${q.gabarito}) “${cortar(certa)}”.`,
  ];
  if (q.trocaBanca?.trim()) partes.push(`Troca da banca: ${limpar(q.trocaBanca)}.`);
  else if (errada && errada.comum >= 2)
    partes.push(
      `Olhe a troca: ${errada.letra}) diz “${cortar(errada.texto, 90)}” — parece a certa, mas muda o elemento que decide.`,
    );
  else if (errada)
    partes.push(
      `Elimine pelo assunto: ${errada.letra}) “${cortar(errada.texto, 90)}” não responde ao que foi pedido.`,
    );
  return partes.join(" ");
}
