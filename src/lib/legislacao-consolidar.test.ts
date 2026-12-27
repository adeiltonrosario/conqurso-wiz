import { describe, expect, it } from "vitest";
import { htmlParaTexto } from "./html-texto";
import { consolidarTexto, removerTachados } from "./legislacao-consolidar";
import { lerVadeMecum, referenciaArtigo } from "./vademecum";

function importar(html: string, manterArtigos: ReadonlySet<string> = new Set()) {
  const { html: limpo, tachados } = removerTachados(html, manterArtigos);
  return consolidarTexto(htmlParaTexto(limpo), tachados, manterArtigos);
}

describe("importação de legislação consolidada", () => {
  it("exclui redação tachada e mantém a vigente", () => {
    const r = importar(`
      <p>Art. 6º É proibido o porte de arma de fogo.</p>
      <p><strike>II – Texto antigo do dispositivo.</strike></p>
      <p>II – Nova redação vigente do dispositivo.</p>`);
    expect(r.texto).not.toContain("Texto antigo");
    expect(r.texto).toContain("II – Nova redação vigente do dispositivo.");
    expect(r.relatorio.tachados).toBe(1);
  });

  it("exclui trecho com line-through", () => {
    const r = importar(`<p>Art. 1º Texto.</p><p><span style="text-decoration: line-through">I - velho</span></p><p>I - novo</p>`);
    expect(r.texto).not.toContain("velho");
    expect(r.texto).toContain("I - novo");
  });

  it("exclui só o inciso revogado, sem renumerar", () => {
    const r = importar(`<p>Art. 2º Caput.</p><p>I - primeiro;</p><p>II - (Revogado pela Lei nº 1/2000)</p><p>III - terceiro.</p>`);
    expect(r.texto).not.toMatch(/^II -/m);
    expect(r.texto).toContain("I - primeiro;");
    expect(r.texto).toContain("III - terceiro.");
    expect(r.relatorio.revogados).toBe(1);
  });

  it("artigo revogado não entra e os seguintes mantêm o número", () => {
    const r = importar(`<p>Art. 3º Vigente.</p><p>Art. 4º (Revogado).</p><p>Art. 5º Vigente.</p><p>Art. 5º-A Incluído.</p>`);
    expect(r.texto).not.toContain("Art. 4º");
    expect(r.texto).toContain("Art. 5º Vigente.");
    expect(r.texto).toContain("Art. 5º-A Incluído.");
    expect(r.relatorio.artigosImportados).toBe(3);
  });

  it("artigo repetido aparece uma única vez com a última redação", () => {
    const r = importar(`<p>Art. 7º Redação original.</p><p>Art. 7º Redação nova.</p><p>Art. 8º Outro.</p>`);
    expect(r.texto.match(/Art\. 7º/g)?.length).toBe(1);
    expect(r.texto).toContain("Redação nova.");
    expect(r.relatorio.duplicacoes).toBe(1);
  });

  it("preserva acentos e cedilha", () => {
    const r = importar(`<p>Art. 1&ordm; Constitui&ccedil;&atilde;o, Pol&iacute;cia, disposi&ccedil;&otilde;es, compet&ecirc;ncia, p&uacute;blico.</p>`);
    expect(r.texto).toContain("Constituição, Polícia, disposições, competência, público.");
  });

  it("Normas Tomo I: art. 108 cobrado revogado fica com parágrafo único; vizinhos revogados saem", () => {
    // Trecho no formato do texto oficial TJSP (NSCGJTomoICompleta):
    // arts. 106 a 110 tachados, revogados pelo Provimento CG 27/2023.
    const html = `
      <p>Art. 105 - Os mandados de citação, intimação e demais atos a serem cumpridos pelos Oficiais de Justiça submetem-se às regras previstas no Capítulo VII destas Normas de Serviço. (Alterado pelo Provimento CG Nº 27/2023)</p>
      <p><strike>Art. 107. Os mandados serão entregues ou encaminhados aos encarregados das diligências mediante a respectiva carga.</strike> (Revogado pelo Provimento CG Nº 27/2023)</p>
      <p><strike>Art. 108. Os mandados que devam ser cumpridos pelos oficiais de justiça serão distribuídos, na forma regulada pela Corregedoria Geral da Justiça, aos que estiverem lotados ou à disposição das respectivas comarcas ou varas.</strike> (Revogado pelo Provimento CG Nº 27/2023)</p>
      <p><strike>Parágrafo único. Os mandados de prisão não serão entregues aos oficiais de justiça, mas encaminhados ao Instituto de Identificação Ricardo Gumbleton Daunt - IIRGD.</strike> (Revogado pelo Provimento CG Nº 27/2023)</p>
      <p><strike>Art. 109. Nas certidões de expedição e de entrega dos mandados, constarão o nome do oficial de justiça a quem confiado o mandado e a data da respectiva carga.</strike> (Revogado pelo Provimento CG Nº 27/2023)</p>
      <p>Art. 111. A lavratura de ofícios observará as regras de escrituração dispostas na Seção VII do presente capítulo.</p>`;
    // Sem pedir o cobrado, o tachado some inteiro (defeito 28/29).
    expect(importar(html).texto).not.toContain("Art. 108");
    const r = importar(html, new Set(["108"]));
    expect(r.texto).toContain("Art. 108. Os mandados que devam ser cumpridos");
    expect(r.texto).toContain("Parágrafo único. Os mandados de prisão não serão entregues");
    expect(r.texto).toContain("IIRGD");
    expect(r.texto).toContain("Revogado pelo Provimento CG Nº 27/2023");
    expect(r.texto).toContain("Art. 105");
    expect(r.texto).toContain("Art. 111");
    expect(r.texto).not.toContain("Art. 107");
    expect(r.texto).not.toContain("Art. 109");
    // E parseia como artigo para a completação/filtro: 108 presente,
    // parágrafo único junto, vizinhos revogados ausentes.
    const artigos = lerVadeMecum(r.texto).flatMap((l) => l.artigos);
    const refs = artigos.map(referenciaArtigo);
    expect(refs).toContain("108");
    expect(refs).not.toContain("107");
    expect(refs).not.toContain("109");
    const art108 = artigos.find((a) => referenciaArtigo(a) === "108");
    expect((art108?.paragrafos ?? []).join(" ")).toContain("IIRGD");
  });

  it("'Artigo N' por extenso abre (Lei 10.261/1968 SP)", () => {
    const r = importar(
      `<p>Artigo 1° - Esta lei institui o regime jurídico dos funcionários públicos civis do Estado.</p>` +
        `<p>Artigo 3° - Funcionário público é a pessoa legalmente investida em cargo público.</p>` +
        `<p>Artigo 30 - A reintegração é o reingresso no serviço público.</p>`,
    );
    expect(r.relatorio.artigosImportados).toBe(3);
    expect(r.texto).toContain("Artigo 30");
  });
});
