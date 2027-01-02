import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PorProvaColapsavel } from "./PorProvaColapsavel";

describe("PorProvaColapsavel (pedido do dono, 02/01/2027)", () => {
  it("nasce colapsada: só título, contagem e seta; tabela oculta mas intacta", () => {
    const html = renderToStaticMarkup(
      <PorProvaColapsavel total={12}>
        <table>
          <tbody>
            <tr>
              <td>Escrevente TJ SP 2025 · Q52 · E</td>
            </tr>
          </tbody>
        </table>
      </PorProvaColapsavel>,
    );
    expect(html).toContain("Por prova");
    expect(html).toContain("(12 questões)");
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("Abrir a área Por prova");
    // Conteúdo não é apagado: continua montado, só oculto.
    expect(html).toContain("Escrevente TJ SP 2025 · Q52 · E");
    expect(html).toContain("hidden");
  });

  it("contagem no singular para uma questão", () => {
    const html = renderToStaticMarkup(
      <PorProvaColapsavel total={1}>
        <span>linha</span>
      </PorProvaColapsavel>,
    );
    expect(html).toContain("(1 questão)");
  });

  it("vale nas leis/básicas VUNESP e nos estudos das outras bancas", () => {
    const guia = readFileSync(new URL("./GuiaTop7.tsx", import.meta.url), "utf8");
    const estudo = readFileSync(new URL("./EstudoComoTjSp.tsx", import.meta.url), "utf8");
    expect(guia).toContain("<PorProvaColapsavel total={linhas.length}>");
    expect(estudo).toContain("<PorProvaColapsavel total={questoes.length}>");
    // Nenhuma tabela Por prova aberta por padrão sobrando.
    expect(guia).not.toContain('<span className="block font-semibold">Por prova</span>');
    expect(estudo).not.toContain('<p className="font-bold">Por prova</p>');
  });
});
