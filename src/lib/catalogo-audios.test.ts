import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CATALOGO_AUDIOS, rotuloAudioCatalogo } from "@/lib/catalogo-audios";

describe("catálogo de áudios do sistema", () => {
  it("lista todos os MP3 de public/aulas, sem duplicar", () => {
    const arquivos = readdirSync(join(process.cwd(), "public/aulas"))
      .filter((nome) => nome.endsWith(".mp3"))
      .map((nome) => `/aulas/${nome}`)
      .sort();
    const catalogo = CATALOGO_AUDIOS.map((item) => item.audio).sort();

    expect(catalogo).toEqual(arquivos);
    expect(new Set(catalogo).size).toBe(catalogo.length);
  });

  it("não filtra por banca: VUNESP, Cebraspe e Redação aparecem juntas", () => {
    expect(new Set(CATALOGO_AUDIOS.map((item) => item.banca))).toEqual(
      new Set(["VUNESP", "Cebraspe", "Redação"]),
    );
    expect(
      CATALOGO_AUDIOS.some(
        (item) =>
          item.banca === "Cebraspe" && item.titulo.includes("conectivos"),
      ),
    ).toBe(true);
  });

  it("botão de áudio do rodapé abre a lista, sem só navegar para Hoje", () => {
    const shell = readFileSync(
      join(process.cwd(), "src/components/AppShell.tsx"),
      "utf8",
    );
    const lista = readFileSync(
      join(process.cwd(), "src/components/ListaAudios.tsx"),
      "utf8",
    );
    expect(shell).toContain('aria-label="Todos os áudios"');
    expect(shell).toContain("<ListaAudios");
    expect(shell).not.toContain('aria-label="Aulas volante"');
    expect(lista).toContain("CATALOGO_AUDIOS.map");
    expect(lista).toContain("<audio");
    expect(lista).toContain("independente de banca");
  });

  it("cada item tem título e rótulo com banca para selecionar", () => {
    for (const item of CATALOGO_AUDIOS) {
      expect(item.titulo.trim()).not.toBe("");
      expect(rotuloAudioCatalogo(item)).toContain(item.banca);
    }
  });
});
