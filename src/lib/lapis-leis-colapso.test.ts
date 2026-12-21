import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { chaveAnotacaoTela } from "./anotacoes-tela";

const ler = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("Lápis anotação, matérias ocultas e artigos em colapso (21/12/2026)", () => {
  it("chave da anotação é por tela (rota + busca), sem misturar com artigo", () => {
    expect(chaveAnotacaoTela("/leis", { parte: "leis" })).toBe("tela:/leis?parte=leis");
    expect(chaveAnotacaoTela("/leis", { materia: "Direito Penal", parte: "leis" })).toBe(
      "tela:/leis?materia=Direito Penal&parte=leis",
    );
    expect(chaveAnotacaoTela("/trilha")).toBe("tela:/trilha");
    expect(chaveAnotacaoTela("/leis", { parte: undefined })).toBe("tela:/leis");
  });

  it("lápis do rodapé é anotação da tela salva na conta; inclusão só na engrenagem", () => {
    const shell = ler("src/components/AppShell.tsx");
    expect(shell).toContain('aria-label="Anotação desta tela"');
    expect(shell).toContain("Salvar anotação");
    expect(shell).toContain("salvarAnotacaoTela");
    expect(shell).not.toContain('aria-label="Incluir e editar conteúdo"');
    // Inclusão continua existindo, só na engrenagem.
    expect(shell).toContain("Inclusão de conteúdo");
    expect(shell).toContain('to="/inclusao"');
    const lib = ler("src/lib/anotacoes-tela.ts");
    expect(lib).toContain('PREFIXO_ANOTACAO_TELA = "tela:"');
    expect(lib).toContain("salvarAnotacao");
  });

  it("Matérias com leis oculta atrás de bastidores fechados, links mantidos", () => {
    for (const arquivo of [
      "src/routes/_authenticated/leis.tsx",
      "src/components/LeisEstudoEsboco.tsx",
      "src/components/LeisParaLer.tsx",
    ]) {
      const fonte = ler(arquivo);
      expect(fonte).toContain("Bastidores — matérias com leis no edital (links das leis)");
      expect(fonte).toContain("Matérias com leis no edital");
      expect(fonte).not.toContain("<details open");
    }
  });

  it("Artigos cobrados em colapso fechado na VUNESP e nas outras bancas", () => {
    const leis = ler("src/routes/_authenticated/leis.tsx");
    expect(leis).toContain("toque para abrir e fechar");
    expect(leis).toContain("<details");
    expect(leis).not.toContain("<details open");
    const estudo = ler("src/components/EstudoComoTjSp.tsx");
    expect(estudo).toContain(
      "Artigos cobrados desta lei — leia só isto — toque para abrir e fechar",
    );
    expect(estudo).not.toContain("<details open");
  });
});
