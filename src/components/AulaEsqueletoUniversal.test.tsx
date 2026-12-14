import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { AulaEsqueletoUniversal, pausarOutrosAudios } from "./AulaEsqueletoUniversal";

describe("Aula de redação no topo, com os dois áudios aprovados", () => {
  it("mostra os players lado a lado antes dos 7 comandos, com título, duração e frase", () => {
    const html = renderToStaticMarkup(<AulaEsqueletoUniversal />);

    expect(html).toContain("Aula — como fazer a redação, bem devagar");
    expect(html).toContain("grid gap-2 sm:grid-cols-2");
    expect(html).toContain("Modelo universal");
    expect(html).toContain("Áudio da Ária · 7min09s");
    expect(html).toContain(
      "Manchete, Brasil, dois seja — desenvolve cada seja, conclui propondo.",
    );
    expect(html).toContain('src="/aulas/redacao-modelo-universal-voz-aria.mp3"');
    expect(html).toContain("Roupa de tribunal");
    expect(html).toContain("Áudio da Ária · 7min39s");
    expect(html).toContain("Mesmo esqueleto, roupa de tribunal.");
    expect(html).toContain('src="/aulas/redacao-roupa-de-tribunal-voz-aria.mp3"');

    // Os dois players vêm no topo do cartão, antes da lista de comandos.
    const posUniversal = html.indexOf("Modelo universal");
    const posTribunal = html.indexOf("Roupa de tribunal");
    const posPrimeiroComando = html.indexOf("1º —");
    expect(posUniversal).toBeGreaterThan(-1);
    expect(posTribunal).toBeGreaterThan(posUniversal);
    expect(posPrimeiroComando).toBeGreaterThan(posTribunal);
  });

  it("tocar um áudio pausa o outro", () => {
    const primeiro = { pause: vi.fn() };
    const segundo = { pause: vi.fn() };

    pausarOutrosAudios([primeiro, segundo], 1);
    expect(primeiro.pause).toHaveBeenCalledTimes(1);
    expect(segundo.pause).not.toHaveBeenCalled();

    pausarOutrosAudios([primeiro, segundo], 0);
    expect(primeiro.pause).toHaveBeenCalledTimes(1);
    expect(segundo.pause).toHaveBeenCalledTimes(1);
  });
});
