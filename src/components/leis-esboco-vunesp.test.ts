import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const esboco = readFileSync(new URL("./LeisEstudoEsboco.tsx", import.meta.url), "utf8");
const estudo = readFileSync(new URL("./EstudoComoTjSp.tsx", import.meta.url), "utf8");
const leiIntegral = readFileSync(new URL("./LeiIntegral.tsx", import.meta.url), "utf8");

describe("Leis das outras bancas no esboço da VUNESP (print 19/12/2026)", () => {
  it("tem matérias, leis no edital, Banca, capítulo com chips e Ler capítulo resumido", () => {
    for (const trecho of [
      "Matérias com leis no edital",
      "Banca",
      "Capítulo / tópico do edital",
      "Ler capítulo resumido",
      "Detalhamento do edital",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });

  it("tem Texto integral (Vade Mecum) com assuntos, seletor, abrir novamente e filtros", () => {
    for (const trecho of [
      "Texto integral (Vade Mecum)",
      "Assuntos da matéria (★)",
      "Abrir a lei novamente",
      "Todos os artigos",
      "★★★ Mais importantes",
      "★ Com estrelas",
      "Com minhas explicações",
      "desta matéria",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });

  it("conteúdo é da banca: Top 7 e artigos cobrados contados, sem área nova de lista", () => {
    expect(estudo).toContain("LeisEstudoEsboco");
    expect(estudo).not.toContain("LeisParaLer");
    // Colapso fechado dos artigos cobrados, aprovado em 21/12/2026.
    expect(estudo).toContain("<details");
    expect(estudo).not.toContain("<details open");
    expect(esboco).toContain("artigosCobradosDaLei");
    expect(esboco).toContain("cobrado na {banca}");
    for (const trecho of ["Sumário — Top 7", "Minha importância", "Ocultar", "Favoritar", "Minha explicação", "Eye", "Heart"]) {
      expect(esboco).toContain(trecho);
    }
  });
});

describe("Filtro Top 7 e estrelas preenchidas nas outras bancas (print 19/12/2026)", () => {
  it("tem Ver só o Top 7 (★), marcados e favoritos como na VUNESP", () => {
    for (const trecho of [
      "Ver só o Top 7 (★)",
      "Ver só os marcados",
      "Ver só os favoritos (★)",
      "soTop7",
      "numerosTop7",
      "Faixa de artigos (ex.: 312-327)",
      "Filtrar por palavra-chave (ex.: funcionário público)",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });

  it("sumário tem a legenda das estrelas e o artigo mostra as estrelas preenchidas da banca", () => {
    for (const trecho of [
      "Top 7 — 5★",
      "Top 7 — 4★",
      "Top 7 — 3★",
      "Cobrado fora do Top 7",
      "estrelas preenchidas",
      "niveisCobrados",
      "COR_ESTRELA[nivel]",
      "classificação da ${banca}",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });
});

describe("Estrelas sólidas, não vazadas (ressalva 19/12/2026)", () => {
  it("Top 7: COR_ESTRELA vai na própria Star com fill sólido, nunca só no pai", () => {
    // A classe fill-* no <span> pai não chega ao SVG (o Lucide traz
    // fill="none" no próprio svg): a estrela saía só o contorno.
    expect(esboco).not.toContain('<Star key={k} className="size-3.5" aria-hidden />');
    expect(esboco).toContain(
      '<Star key={k} className={`size-3.5 ${COR_ESTRELA[nivel]}`} fill="currentColor" aria-hidden />',
    );
    for (const fonte of [esboco, leiIntegral]) {
      expect(fonte).toContain('fill="currentColor"');
      expect(fonte).not.toContain('<Star className="mr-1 inline size-3.5" />');
    }
    // No item da lista de Leis a VUNESP não põe estrela no título
    // (print 20/12/2026): número, tema/artigo, TOP 7 e contagem.
    expect(estudo).not.toContain('<Star className={`size-3.5 ${COR_ESTRELA[nivel]}`}');
  });
});

describe("Sumário da Cebraspe/FCC funcionando como o da VUNESP (19/12/2026 15:20)", () => {
  it("sumário em árvore título → capítulo → artigo, expansível ao toque", () => {
    for (const trecho of [
      'aria-label="Sumário da lei"',
      "montarArvoreEstudo",
      "arvoreSumario",
      "abertosSumario",
      "alternarSumario",
      "aria-expanded={abertoT}",
      "aria-expanded={abertoC}",
      "ChevronDown",
      "ChevronRight",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });

  it("tocar num artigo do sumário (árvore ou Top 7) rola até ele no texto", () => {
    for (const trecho of [
      "irParaArtigo",
      "irParaNumero",
      "scrollIntoView",
      "idArtigoEstudo",
      "emFoco",
      "Abrir o Art.",
      "no texto integral",
    ]) {
      expect(esboco).toContain(trecho);
    }
    // O defeito: tocar no Top 7 só jogava "Art. N" na busca e nada abria.
    expect(esboco).not.toContain("setBusca(`Art. ${num}`)");
  });
});

describe("Vade Mecum completo FCC/Cebraspe, mesma forma da VUNESP", () => {
  it("tem busca, faixa, revogados, capítulo, marcados/favoritos/Top 7 e fonte", () => {
    for (const trecho of [
      "Filtrar por palavra-chave (ex.: funcionário público)",
      "Faixa de artigos (ex.: 312-327)",
      "Esconder revogados e rodapés do PDF",
      "Restringir ao capítulo",
      "Ver só os marcados",
      "Ver só os favoritos (★)",
      "Ver só o Top 7 (★)",
      "Legislação anexada",
      "Fonte: texto oficial",
      "Sumário — Top 7 da",
      "Mostrar mais artigos",
      "Minha explicação",
      "para treinar",
    ]) {
      expect(esboco).toContain(trecho);
    }
  });
});

describe("Lista de Leis idêntica à VUNESP (prints 20/12/2026)", () => {
  it("mesmo título, subtítulo e item com guia, relevância, como cai e Por prova", () => {
    for (const trecho of [
      "Artigos cobrados desta lei — leia só isto",
      "Assuntos mais cobrados do edital — leia só isto",
      "Só o que caiu em prova, do mais para o menos cobrado. Os 7 primeiros são o Top 7.",
      "GuiaItemEstudo",
      "Relevância:",
      "em média,",
      "Como cai na prova",
      "semSeletorMateria",
      "questoesDoArtigoCobrado",
    ]) {
      expect(estudo).toContain(trecho);
    }
    // A forma antiga da Cebraspe/FCC saiu: sem lista de assuntos com
    // estrela no título e sem "Artigos cobrados nesta banca" separado.
    expect(estudo).not.toContain("Artigos cobrados nesta banca —");
    expect(estudo).not.toContain("classificação própria desta banca, contada das provas dela");
  });
});
