import { afterEach, describe, expect, it, vi } from "vitest";
import {
  explicacaoDoAssunto,
  explicacoesDoAcervo,
  listarExplicacoes,
  salvarExplicacao,
  type ExplicacaoPrompt,
} from "./explicacoes-prompt";
import type { Acervo } from "./acervo";

afterEach(() => {
  vi.restoreAllMocks();
});

/** Acervo mínimo para os testes (só o campo usado importa aqui). */
function acervoCom(explicacoesPrompt: ExplicacaoPrompt[]): Acervo {
  return {
    questoes: [],
    leis: "",
    gramatica: [],
    provas: [],
    edital: [],
    simulado: [],
    extraidas: [],
    explicacoesPrompt,
  };
}

const VAZIO = acervoCom([]);

function explicacao(
  parcial: Partial<ExplicacaoPrompt> & { assunto: string; texto: string },
): ExplicacaoPrompt {
  return {
    banca: "",
    cargo: "",
    atualizadaEm: 0,
    ...parcial,
  };
}

describe("salvarExplicacao", () => {
  it("salva uma nova explicação no acervo, sem mudar o original", () => {
    vi.spyOn(Date, "now").mockReturnValue(1000);
    const proximo = salvarExplicacao(VAZIO, {
      assunto: "Crase",
      banca: "VUNESP",
      cargo: "Escrevente",
      texto: "A crase é a fusão de a + a.",
    });
    expect(proximo).not.toBe(VAZIO);
    expect(proximo.explicacoesPrompt).toHaveLength(1);
    expect(proximo.explicacoesPrompt[0]).toEqual({
      assunto: "Crase",
      banca: "VUNESP",
      cargo: "Escrevente",
      texto: "A crase é a fusão de a + a.",
      atualizadaEm: 1000,
    });
    expect(VAZIO.explicacoesPrompt).toHaveLength(0);
  });

  it("salvar o mesmo assunto substitui: fica UM registro, com o texto e a data novos", () => {
    vi.spyOn(Date, "now").mockReturnValueOnce(1000).mockReturnValueOnce(2000);
    const um = salvarExplicacao(VAZIO, {
      assunto: "Crase",
      banca: "VUNESP",
      cargo: "Escrevente",
      texto: "texto antigo",
    });
    const dois = salvarExplicacao(um, {
      assunto: "  CRASE  ",
      banca: "VUNESP",
      cargo: "Escrevente",
      texto: "texto novo",
    });
    expect(dois.explicacoesPrompt).toHaveLength(1);
    expect(dois.explicacoesPrompt[0]?.texto).toBe("texto novo");
    expect(dois.explicacoesPrompt[0]?.atualizadaEm).toBe(2000);
  });

  it("bancas e cargos diferentes são chaves separadas", () => {
    let acervo = salvarExplicacao(VAZIO, {
      assunto: "Crase",
      banca: "VUNESP",
      cargo: "Escrevente",
      texto: "versão VUNESP",
    });
    acervo = salvarExplicacao(acervo, {
      assunto: "Crase",
      banca: "AOCP",
      cargo: "Investigador",
      texto: "versão AOCP",
    });
    acervo = salvarExplicacao(acervo, {
      assunto: "Crase",
      banca: "VUNESP",
      cargo: "Oficial",
      texto: "versão Oficial",
    });
    expect(acervo.explicacoesPrompt).toHaveLength(3);
  });

  it("assunto ou texto vazios devolvem o acervo sem mudar", () => {
    expect(
      salvarExplicacao(VAZIO, { assunto: "   ", banca: "", cargo: "", texto: "algo" }),
    ).toBe(VAZIO);
    expect(
      salvarExplicacao(VAZIO, { assunto: "Crase", banca: "", cargo: "", texto: "   " }),
    ).toBe(VAZIO);
    expect(
      salvarExplicacao(VAZIO, { assunto: "", banca: "", cargo: "", texto: "" }),
    ).toBe(VAZIO);
  });
});

describe("listarExplicacoes", () => {
  const acervo = acervoCom([
    explicacao({ assunto: "Crase", banca: "VUNESP", cargo: "Escrevente", texto: "a", atualizadaEm: 1000 }),
    explicacao({ assunto: "Regência", banca: "VUNESP", cargo: "Escrevente", texto: "b", atualizadaEm: 3000 }),
    explicacao({ assunto: "Improbidade", banca: "AOCP", cargo: "Investigador", texto: "c", atualizadaEm: 2000 }),
  ]);

  it("ordena por data decrescente (mais recente primeiro)", () => {
    expect(listarExplicacoes(acervo).map((e) => e.assunto)).toEqual([
      "Regência",
      "Improbidade",
      "Crase",
    ]);
  });

  it("filtra por banca e por cargo", () => {
    expect(listarExplicacoes(acervo, "VUNESP").map((e) => e.assunto)).toEqual([
      "Regência",
      "Crase",
    ]);
    expect(listarExplicacoes(acervo, "AOCP").map((e) => e.assunto)).toEqual(["Improbidade"]);
    expect(listarExplicacoes(acervo, "VUNESP", "Oficial")).toEqual([]);
    expect(listarExplicacoes(acervo, "", "Investigador").map((e) => e.assunto)).toEqual([
      "Improbidade",
    ]);
  });
});

describe("explicacaoDoAssunto", () => {
  const acervo = acervoCom([
    explicacao({ assunto: "Crase", banca: "VUNESP", cargo: "Escrevente", texto: "a", atualizadaEm: 1000 }),
    explicacao({ assunto: "Crase", banca: "AOCP", cargo: "Investigador", texto: "c", atualizadaEm: 2000 }),
  ]);

  it("busca por assunto ignorando caixa e espaços", () => {
    expect(explicacaoDoAssunto(acervo, "  CRASE  ")?.texto).toBe("c");
    expect(explicacaoDoAssunto(acervo, "cRaSe")?.texto).toBe("c");
    expect(explicacaoDoAssunto(acervo, "Crase", "VUNESP")?.texto).toBe("a");
    expect(explicacaoDoAssunto(acervo, "Crase", "AOCP", "Investigador")?.texto).toBe("c");
    expect(explicacaoDoAssunto(acervo, "Crase", "VUNESP", "Oficial")).toBeUndefined();
    expect(explicacaoDoAssunto(acervo, "Inexistente")).toBeUndefined();
    expect(explicacaoDoAssunto(acervo, "   ")).toBeUndefined();
  });
});

describe("explicacoesDoAcervo", () => {
  it("dados malformados no acervo viram []", () => {
    expect(explicacoesDoAcervo(null as unknown as Acervo)).toEqual([]);
    expect(explicacoesDoAcervo(undefined as unknown as Acervo)).toEqual([]);
    expect(
      explicacoesDoAcervo({ explicacoesPrompt: "lixo" } as unknown as Acervo),
    ).toEqual([]);
    expect(
      explicacoesDoAcervo({ explicacoesPrompt: null } as unknown as Acervo),
    ).toEqual([]);
    expect(
      explicacoesDoAcervo(
        { explicacoesPrompt: [{ assunto: 123, texto: "ok" }] } as unknown as Acervo,
      ),
    ).toEqual([]);
    expect(
      explicacoesDoAcervo(
        { explicacoesPrompt: [{ assunto: "Crase" }] } as unknown as Acervo,
      ),
    ).toEqual([]);
  });

  it("itens válidos passam, mesmo com banca/cargo ausentes", () => {
    const lista = explicacoesDoAcervo(
      { explicacoesPrompt: [{ assunto: "Crase", texto: "t" }] } as unknown as Acervo,
    );
    expect(lista).toHaveLength(1);
    expect(lista[0]).toEqual({
      assunto: "Crase",
      banca: "",
      cargo: "",
      texto: "t",
      atualizadaEm: 0,
    });
  });
});
