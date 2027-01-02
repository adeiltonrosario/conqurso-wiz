/**
 * Guia organizado de um item cobrado — mesma ordem da prévia de
 * Sintaxe aprovada pelo senhor Adeilton (09/12/2026), aplicada a
 * TODOS os artigos de TODAS as matérias (organização dos "Artigos
 * cobrados desta lei", 09/12/2026):
 *
 *   1. Texto curto do que é cobrado (o `resumo` do item = definição)
 *   2. Relevância (quantas questões em quantas provas)
 *   3. Definições dos subtemas, cada uma com um exemplo curto
 *   4. "Como cai na prova"
 *   5. Tabela por prova, uma linha por questão citada no exemplo
 *      contado (prova com cargo + ano, questão, gabarito,
 *      artigo + inciso ★ em Leis / subassunto dentro do título nas
 *      Áreas básicas (nunca repetir o título — pedido do dono,
 *      14/12/2026),
 *      comando da questão em resumo simples sobre o assunto, o que
 *      foi cobrado mostrando como acertar esse tipo de questão e a
 *      alternativa correta transcrita do acervo (matéria por matéria,
 *      começando por Língua Portuguesa — pedido do dono, 14/12/2026),
 *      com botão para o dono colar a alternativa e salvar na nuvem
 *      da conta (pedido do dono, 14/12/2026; o texto colado tem
 *      prioridade sobre a transcrição)
 *      — desenho aprovado em 14/12/2026; com filtro por ano e ordem
 *      decrescente/crescente, pedido do dono em 14/12/2026) —
 *      substitui o
 *      texto corrido "Como cobrou: …"
 *   6. Frase para gravar no fim
 *
 * O título com o número e o selo TOP 7 fica por conta de quem chama o
 * componente. Os blocos 3, 4 e 6 só existem quando o item tem guia
 * detalhado aprovado (`GUIAS_DETALHADOS` — hoje só Sintaxe e
 * Falsidade documental); sem ele, o bloco é omitido em vez de
 * inventado. A tabela é derivada do `exemplo` já contado; quando o
 * exemplo não permite extrair questões, o texto do exemplo aparece
 * como estava, sem perder nenhuma informação. Quando a soma da
 * tabela difere do total contado do item, a nota abaixo da tabela
 * mostra a diferença.
 */
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  apagarAlternativaColada,
  alternativaExibida,
  chaveAlternativaColada,
  salvarAlternativaColada,
  useAlternativasColadas,
  type AlternativaColada,
} from "@/lib/alternativas-coladas";
import { CelulaEditavelPorProva } from "@/components/CelulaEditavelPorProva";
import { PorProvaColapsavel } from "@/components/PorProvaColapsavel";
import { notaDiferencaRelevancia } from "@/lib/relevancia-por-prova";
import { chaveEdicaoPorProva, useEdicoesPorProva } from "@/lib/edicoes-por-prova";
import {
  ehMateriaJuridica,
  rotulosSecaoLeitura,
  type ItemLeitura,
} from "@/lib/leis-resumidas";
import { alternativaCorretaDaQuestao } from "@/lib/alternativa-correta";
import {
  anosDasLinhas,
  artigoParaExibicao,
  subassuntoDaQuestao,
  comandoDaQuestao,
  comoAcertarQuestao,
  filtrarOrdenarLinhas,
  guiaDetalhadoDe,
  nomeProvaComCargo,
  parseQuestoesPorProva,
  type OrdemTabelaPorProva,
} from "@/lib/guia-top7";

/** Botão do filtro por ano: ativo em verde do coach, como o menu. */
function classeBotaoAno(ativo: boolean): string {
  return ativo
    ? "rounded-full border border-[#14532d] bg-[#dcfce7] px-3 py-1 text-xs font-bold text-[#14532d] transition-colors"
    : "rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors";
}

/**
 * Célula "Alternativa correta": mostra o texto colado pelo dono (tem
 * prioridade) ou a transcrição automática do acervo, e o botão para
 * colar/editar — salvo na nuvem da conta (pedido do dono, 14/12/2026:
 * "colar, salvar na nuvem"). Apagar pede confirmação e volta a
 * transcrição automática.
 */
function CelulaAlternativaCorreta({
  item,
  linha,
  colada,
}: {
  item: ItemLeitura;
  linha: ReturnType<typeof parseQuestoesPorProva>[number];
  colada: AlternativaColada | undefined;
}) {
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState("");
  const chave = chaveAlternativaColada(item, linha);
  const exibida = alternativaExibida(colada, alternativaCorretaDaQuestao(item, linha));

  function abrir() {
    setTexto(colada?.texto ?? "");
    setEditando(true);
  }

  function salvar() {
    const problema = salvarAlternativaColada(chave, texto);
    if (problema) {
      toast.error(problema);
      return;
    }
    setEditando(false);
    toast.success("Alternativa salva na nuvem — fica na sua conta, em qualquer aparelho.");
  }

  function apagar() {
    if (!window.confirm("Apagar a alternativa colada desta questão?")) return;
    apagarAlternativaColada(chave);
    setEditando(false);
    toast.success("Alternativa colada apagada.");
  }

  if (editando) {
    return (
      <span className="block space-y-1.5">
        <Textarea
          rows={4}
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Cole aqui o texto da alternativa correta…"
          aria-label="Texto da alternativa correta"
          className="text-xs"
        />
        <span className="flex flex-wrap gap-1.5">
          <Button size="sm" className="h-7 px-2 text-xs" onClick={salvar}>
            Salvar
          </Button>
          <Button size="sm" variant="outline" className="h-7 px-2 text-xs" onClick={() => setEditando(false)}>
            Cancelar
          </Button>
          {colada && (
            <Button size="sm" variant="outline" className="h-7 px-2 text-xs" onClick={apagar}>
              Apagar
            </Button>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className="block">
      {exibida ? (
        <>
          <span className="block whitespace-pre-wrap">{exibida.texto}</span>
          {exibida.colada ? (
            <span className="block text-[11px] text-muted-foreground">(colado pelo senhor)</span>
          ) : (
            exibida.origem && (
              <span className="block text-[11px] text-muted-foreground">({exibida.origem})</span>
            )
          )}
        </>
      ) : (
        "—"
      )}
      <Button
        size="sm"
        variant="outline"
        className="mt-1 h-7 px-2 text-xs"
        onClick={abrir}
      >
        {colada ? "Editar" : "Colar alternativa"}
      </Button>
    </span>
  );
}

export function GuiaTop7({ item }: { item: ItemLeitura }) {
  const guia = guiaDetalhadoDe(item.artigo);
  const linhas = parseQuestoesPorProva(item.exemplo);
  // Filtro por ano + ordem (pedido do dono, 14/12/2026): estado por
  // tabela exibida — cada GuiaTop7 filtra/ordena só a sua lista.
  const [anoFiltro, setAnoFiltro] = useState<number | null>(null);
  const [ordem, setOrdem] = useState<OrdemTabelaPorProva>("decrescente");
  const alternativasColadas = useAlternativasColadas();
  const edicoesPorProva = useEdicoesPorProva();
  const anos = anosDasLinhas(linhas);
  const linhasExibidas = filtrarOrdenarLinhas(linhas, anoFiltro, ordem);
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

      {linhas.length > 0 ? (
        <span className="mt-2 block">
          <PorProvaColapsavel total={linhas.length}>
          {anos.length > 1 && (
            <span className="mt-1 flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                className={classeBotaoAno(anoFiltro === null)}
                onClick={() => setAnoFiltro(null)}
              >
                Todas
              </button>
              {anos.map((ano) => (
                <button
                  key={ano}
                  type="button"
                  className={classeBotaoAno(anoFiltro === ano)}
                  onClick={() => setAnoFiltro(ano)}
                >
                  {ano}
                </button>
              ))}
              <button
                type="button"
                className="ml-auto rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground transition-colors"
                onClick={() =>
                  setOrdem((atual) => (atual === "decrescente" ? "crescente" : "decrescente"))
                }
              >
                {ordem === "decrescente" ? "Mais novas primeiro ↓" : "Mais antigas primeiro ↑"}
              </button>
            </span>
          )}
          <span className="mt-1 block overflow-x-auto">
            <table className="w-full min-w-[680px] table-fixed text-xs">
              <colgroup>
                <col className="w-[20%]" />
                <col className="w-[14%]" />
                <col className="w-[22%]" />
                <col className="w-[22%]" />
                <col className="w-[22%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-1 pr-2 font-medium">Prova · Questão · Gab.</th>
                  <th className="py-1 pr-2 font-medium">{rotulosSecaoLeitura(item.materia).coluna}</th>
                  <th className="py-1 pr-2 font-medium">Comando da questão</th>
                  <th className="py-1 pr-2 font-medium">O que foi cobrado</th>
                  <th className="py-1 font-medium">Alternativa correta</th>
                </tr>
              </thead>
              <tbody>
                {linhasExibidas.map((l) => {
                  const artigo = artigoParaExibicao(l.artigo);
                  // Quebra a linha do artigo (pedido do dono, 14/12/2026):
                  // artigo/inciso numa linha e a observação entre
                  // parênteses na linha de baixo, em texto menor — assim
                  // a coluna não espreme Comando e O que foi cobrado.
                  const partesArtigo = artigo.texto.match(/^(.*?)\s*\((.+?)\)?$/);
                  const artigoPrincipal = partesArtigo?.[1]?.trim() || artigo.texto;
                  const artigoObs = partesArtigo?.[2]?.trim();
                  return (
                    <tr
                      key={`${l.prova}|${l.questao}`}
                      className="border-b border-border/60 align-top last:border-0"
                    >
                      <td className="py-1 pr-2">
                        {nomeProvaComCargo(l.prova)} ·{" "}
                        <span className="font-semibold">{l.questao}</span> ·{" "}
                        <span className="font-semibold">{l.gabarito ?? "—"}</span>
                      </td>
                      <td className="py-1 pr-2">
                        <CelulaEditavelPorProva
                          chaveLinha={chaveAlternativaColada(item, l)}
                          campo="artigo-assunto"
                          rotulo={rotulosSecaoLeitura(item.materia).coluna}
                          textoOriginal={
                            ehMateriaJuridica(item.materia)
                              ? artigo.texto
                              : subassuntoDaQuestao(item, l)
                          }
                          edicao={
                            edicoesPorProva[
                              chaveEdicaoPorProva(chaveAlternativaColada(item, l), "artigo-assunto")
                            ]
                          }
                        >
                        {ehMateriaJuridica(item.materia) ? (
                          <>
                            <span className="block">
                              {artigoPrincipal}
                              {artigo.inciso && (
                                <span className="text-amber-600" title="Inciso que decide">
                                  {" "}
                                  ★
                                </span>
                              )}
                            </span>
                            {artigoObs && (
                              <span className="block text-[11px] text-muted-foreground">
                                ({artigoObs})
                              </span>
                            )}
                          </>
                        ) : (
                          subassuntoDaQuestao(item, l) ?? "—"
                        )}
                        </CelulaEditavelPorProva>
                      </td>
                      <td className="py-1 pr-2">
                        <CelulaEditavelPorProva
                          chaveLinha={chaveAlternativaColada(item, l)}
                          campo="comando"
                          rotulo="Comando da questão"
                          textoOriginal={comandoDaQuestao(item, l)}
                          edicao={
                            edicoesPorProva[
                              chaveEdicaoPorProva(chaveAlternativaColada(item, l), "comando")
                            ]
                          }
                        />
                      </td>
                      <td className="py-1 pr-2 text-muted-foreground">
                        <CelulaEditavelPorProva
                          chaveLinha={chaveAlternativaColada(item, l)}
                          campo="o-que-foi-cobrado"
                          rotulo="O que foi cobrado"
                          textoOriginal={comoAcertarQuestao(item, l)}
                          edicao={
                            edicoesPorProva[
                              chaveEdicaoPorProva(
                                chaveAlternativaColada(item, l),
                                "o-que-foi-cobrado",
                              )
                            ]
                          }
                        />
                      </td>
                      <td className="break-words py-1">
                        <CelulaAlternativaCorreta
                          item={item}
                          linha={l}
                          colada={alternativasColadas[chaveAlternativaColada(item, l)]}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </span>
          {item.questoes != null && notaDiferencaRelevancia(item.questoes, linhas.length, "VUNESP") && (
            <span className="block text-muted-foreground">
              {notaDiferencaRelevancia(item.questoes, linhas.length, "VUNESP")}
            </span>
          )}
          {guia?.notaTabela && (
            <span className="block text-muted-foreground">{guia.notaTabela}</span>
          )}
          </PorProvaColapsavel>
        </span>
      ) : (
        item.exemplo && (
          <span className="mt-2 block text-muted-foreground">
            Como cobrou: {item.exemplo}
          </span>
        )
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
