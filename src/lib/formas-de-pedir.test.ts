import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  assuntosContados,
  cartoesFormasDePedir,
  formaDoComando,
  formasContadas,
  type QuestaoFormaPedir,
} from "./formas-de-pedir";

const q = (
  materia: string,
  assunto: string,
  comando: string,
  numero: number,
): QuestaoFormaPedir => ({
  materia,
  assunto,
  enunciado: `Caso concreto da questão.\n\n${comando}`,
  prova: "TJ SP Escrevente",
  ano: 2024,
  numero,
});

describe("formas de pedir entre matérias e assuntos (23/12/2026)", () => {
  it("reconhece a forma no comando literal", () => {
    expect(formaDoComando("Constitui crime de peculato a conduta de")).toContain(
      "constitui crime",
    );
    expect(formaDoComando("Assinale a alternativa incorreta.")).toContain("incorreta");
    expect(formaDoComando("É cabível, no caso, a interposição de")).toContain("cabível");
    expect(formaDoComando("O prazo para a prática do ato é de")).toContain("prazo");
  });

  it("conta até 6 formas dos comandos reais, com exemplo e origem", () => {
    const questoes = [
      q("Direito Penal", "Peculato", "Constitui crime de peculato a conduta descrita em:", 1),
      q("Direito Penal", "Peculato", "Constitui crime contra a administração pública:", 2),
      q("Direito Penal", "Falsa identidade", "Assinale a alternativa incorreta.", 3),
      q("Direito Penal", "Falsa identidade", "É correto afirmar que o agente:", 4),
    ];
    const formas = formasContadas(questoes);
    expect(formas.length).toBeLessThanOrEqual(6);
    expect(formas[0]?.rotulo).toContain("constitui crime");
    expect(formas[0]?.vezes).toBe(2);
    expect(formas[0]?.exemploComando).toContain("Constitui crime de peculato");
    expect(formas[0]?.exemploOrigem).toContain("Q1");
    expect(formas[0]?.exemploOrigem).toContain("Peculato");
  });

  it("um cartão por matéria do estudo, na ordem, lacuna honesta sem questão", () => {
    const questoes = [
      q("Direito Penal", "Peculato", "Constitui crime de peculato:", 1),
      q("Direito Processual Penal", "Prazos", "O prazo para o ato é de:", 2),
      q("Matéria de outra banca", "X", "Assinale a alternativa correta.", 3),
    ];
    const cartoes = cartoesFormasDePedir(questoes, [
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Constitucional",
    ]);
    expect(cartoes.map((c) => c.materia)).toEqual([
      "Direito Penal",
      "Direito Processual Penal",
      "Direito Constitucional",
    ]);
    expect(cartoes[0]?.total).toBe(1);
    expect(cartoes[1]?.formas[0]?.rotulo).toContain("prazo");
    // Sem questão contada: cartão existe, formas vazias — nada inventado.
    expect(cartoes[2]?.total).toBe(0);
    expect(cartoes[2]?.formas).toEqual([]);
  });

  it("assuntos contados para passar entre assuntos da matéria", () => {
    const questoes = [
      q("Língua Portuguesa", "Crase", "Assinale a alternativa em que a crase está correta.", 1),
      q("Língua Portuguesa", "Crase", "Assinale a alternativa incorreta quanto à crase.", 2),
      q("Língua Portuguesa", "Concordância", "Assinale a alternativa correta.", 3),
    ];
    expect(assuntosContados(questoes)[0]).toEqual({ assunto: "Crase", questoes: 2 });
  });

  it("seta em todo o aplicativo: VUNESP e estudo FCC/Cebraspe usam o mesmo carrossel", () => {
    const carrossel = readFileSync("src/components/FormasDePedirCarrossel.tsx", "utf8");
    expect(carrossel).toContain("Próximas formas de pedir");
    expect(carrossel).toContain("Formas de pedir — {atual + 1} de {total}");
    expect(carrossel).toContain("Todos os assuntos");
    const estudo = readFileSync("src/components/EstudoComoTjSp.tsx", "utf8");
    expect(estudo).toContain("<FormasDePedirCarrossel");
    expect(estudo).toContain("questoes={questoesConformes}");
    const padroes = readFileSync("src/routes/_authenticated/analise-padroes.tsx", "utf8");
    expect(padroes).toContain("<FormasDePedirCarrossel");
    // As 6 formas de pedir a tese da VUNESP ficam, como primeiro cartão.
    expect(padroes).toContain("São <strong>6 formas de pedir a mesma coisa: a tese</strong>");
    expect(padroes).toContain("cartaoTese={");
  });
});
