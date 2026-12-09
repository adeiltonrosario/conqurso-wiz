/**
 * Guia organizado de um item do Top 7 — mesma ordem da prévia de
 * Sintaxe aprovada pelo senhor Adeilton (09/12/2026):
 *
 *   1. Texto curto do que é cobrado (o `resumo` do item)
 *   2. Relevância (quantas questões em quantas provas)
 *   3. Definições dos subtemas, cada uma com um exemplo curto
 *   4. "Como cai na prova"
 *   5. Tabela por prova (prova, quantidade, o que mais caiu)
 *   6. Frase para gravar no fim
 *
 * O título com o número e o selo TOP 7 fica por conta de quem chama o
 * componente. Os blocos 3, 4 e 6 só existem quando o item tem guia
 * detalhado aprovado (`GUIAS_DETALHADOS` — hoje só Sintaxe); sem ele,
 * o bloco é omitido em vez de inventado. A tabela é derivada do
 * `exemplo` já contado; quando a soma dela difere do total contado
 * do item, a nota abaixo da tabela mostra a diferença.
 */
import type { ItemLeitura } from "@/lib/leis-resumidas";
import {
  guiaDetalhadoDe,
  parseTabelaPorProva,
  somaTabela,
} from "@/lib/guia-top7";

export function GuiaTop7({ item }: { item: ItemLeitura }) {
  const guia = guiaDetalhadoDe(item.artigo);
  const linhas = parseTabelaPorProva(item.exemplo);
  const soma = somaTabela(linhas);
  const media =
    item.questoes != null && item.provas > 0
      ? (item.questoes / item.provas).toFixed(1).replace(".", ",")
      : null;

  return (
    <span className="block">
      <span className="block text-muted-foreground">{item.resumo}</span>
      <span className="block font-semibold">
        Relevância:{" "}
        {item.questoes != null
          ? `${item.questoes} questões em ${item.provas} provas`
          : `em ${item.provas} provas`}
        {media != null && ` — em média, ${media} por prova.`}
      </span>

      {guia && guia.definicoes.length > 0 && (
        <span className="mt-2 block">
          <span className="block font-semibold">O que é cada uma</span>
          <ul className="mt-1 space-y-1">
            {guia.definicoes.map((d) => (
              <li key={d.nome} className="rounded border border-border/70 px-2 py-1">
                <span className="font-semibold">{d.nome}:</span> {d.definicao}{" "}
                <span className="text-muted-foreground">Ex.: {d.exemplo}</span>
              </li>
            ))}
          </ul>
        </span>
      )}

      {guia && (
        <span className="mt-2 block">
          <span className="block font-semibold">Como cai na prova</span>
          <span className="block text-muted-foreground">{guia.comoCai}</span>
        </span>
      )}

      {linhas.length > 0 && (
        <span className="mt-2 block">
          <span className="block font-semibold">Por prova</span>
          <table className="mt-1 w-full text-xs">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-1 pr-2 font-medium">Prova</th>
                <th className="py-1 pr-2 text-right font-medium">Questões</th>
                <th className="py-1 font-medium">O que mais caiu</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((l) => (
                <tr key={l.prova} className="border-b border-border/60 align-top last:border-0">
                  <td className="py-1 pr-2">{l.prova}</td>
                  <td className="py-1 pr-2 text-right font-semibold">{l.questoes}</td>
                  <td className="py-1 text-muted-foreground">{l.foco}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {item.questoes != null && soma !== item.questoes && (
            <span className="block text-muted-foreground">
              A tabela soma {soma} questões citadas por prova; o total contado do item é{" "}
              {item.questoes}.
            </span>
          )}
          {guia?.notaTabela && (
            <span className="block text-muted-foreground">{guia.notaTabela}</span>
          )}
        </span>
      )}

      {guia && (
        <span className="mt-2 block rounded-md border border-border/70 bg-secondary/50 px-2 py-1.5">
          <span className="font-semibold">Frase para gravar: </span>
          {guia.fraseParaGravar}
        </span>
      )}
    </span>
  );
}
