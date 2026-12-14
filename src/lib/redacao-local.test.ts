import { describe, expect, it } from "vitest";
import { MODELOS_REDACAO } from "./acervo";
import {
  ehEsqueletoUniversal,
  ehEstudoDeCaso,
  ehRoupaDeTribunal,
  gerarEstudoDeCasoLocal,
  gerarRedacaoLocal,
  modelosDoTipo,
} from "./redacao-local";

function semMarcas(texto: string): string {
  return texto.replace(/\{\{(negrito|azul|vermelho|amarelo)\|([^}]*)\}\}/g, "$2");
}

describe("modelo esqueleto universal", () => {
  it("é o primeiro modelo do seletor, sem retirar os demais", () => {
    expect(MODELOS_REDACAO).toHaveLength(8);
    expect(MODELOS_REDACAO[0]).toContain("Esqueleto universal");
    expect(MODELOS_REDACAO.join(" | ")).toContain("Padrão banca");
    expect(ehEsqueletoUniversal(MODELOS_REDACAO[0]!)).toBe(true);
    expect(ehEsqueletoUniversal(MODELOS_REDACAO[1]!)).toBe(false);
    expect(MODELOS_REDACAO.join(" | ")).toContain("Roupa de tribunal — tema-problema");
    expect(MODELOS_REDACAO.join(" | ")).toContain("Roupa de tribunal — tema-valor");
    expect(MODELOS_REDACAO.join(" | ")).toContain("Roupa de tribunal — tema-jurídico");
  });

  it("monta introdução em 4 partes, 2 desenvolvimentos e conclusão no esqueleto", () => {
    const r = gerarRedacaoLocal("o aumento do uso de drogas entre jovens", MODELOS_REDACAO[0]!);
    const intro = semMarcas(r.introducao);
    expect(intro).toContain("manchete preocupante");
    expect(intro).toContain("essa realidade se mostra também no Brasil");
    expect(intro).toContain("Seja pela [causa 1], seja pela [causa 2]");
    expect(intro).toContain("Diante da importância do tema, cabe uma análise mais aprofundada.");
    expect(r.desenvolvimento).toHaveLength(2);
    expect(semMarcas(r.desenvolvimento[0]!)).toContain("[Causa 1] é um dos elementos centrais");
    expect(semMarcas(r.desenvolvimento[0]!)).toContain("Como consequência");
    expect(semMarcas(r.desenvolvimento[1]!)).toContain("Outro fator determinante é [causa 2]");
    expect(semMarcas(r.desenvolvimento[1]!)).toContain("o que demonstra");
    const conclusao = semMarcas(r.conclusao);
    expect(conclusao).toContain("Diante do exposto");
    expect(conclusao).toContain("Assim, somente com");
    expect(conclusao).toContain("será possível");
    // conectivos grifados como nos outros modelos
    expect(r.introducao).toContain("{{");
    // comandos em negrito, preenchimento normal
    expect(r.introducao).toContain("{{negrito|Seja pela}} [causa 1]");
    expect(r.introducao).toContain(
      "{{negrito|Diante da importância do tema, cabe uma análise mais aprofundada.}}",
    );
    expect(r.desenvolvimento[0]).toContain("{{negrito|Além disso}}");
    expect(r.desenvolvimento[0]).toContain("{{negrito|Como consequência}}");
    expect(r.conclusao).toContain("{{negrito|Diante do exposto, é imprescindível que o Estado}}");
  });

  it("os outros modelos continuam como estavam", () => {
    const r = gerarRedacaoLocal("segurança pública", MODELOS_REDACAO[4]!);
    expect(semMarcas(r.introducao)).toContain("No cenário contemporâneo");
    expect(semMarcas(r.introducao)).not.toContain("Seja pela");
  });
});

describe("modelos roupa de tribunal", () => {
  it("monta o esboço de tribunal com comandos em negrito nos 3 temas", () => {
    const problema = gerarRedacaoLocal("o consumo de drogas entre jovens", MODELOS_REDACAO[1]!);
    expect(ehRoupaDeTribunal(MODELOS_REDACAO[1]!)).toBe(true);
    expect(problema.introducao).toContain("{{negrito|Constata-se a crescente incidência de}}");
    expect(problema.introducao).toContain("{{negrito|Seja em razão de}} [causa 1]");
    expect(problema.introducao).toContain("{{negrito|seja em virtude de}} [causa 2]");
    expect(problema.introducao).toContain("{{negrito|o problema persiste}}");
    expect(problema.introducao).toContain(
      "{{negrito|Diante da relevância da matéria, impõe-se análise aprofundada.}}",
    );
    expect(problema.desenvolvimento).toHaveLength(2);
    expect(problema.desenvolvimento[1]).toContain(
      "{{negrito|Outro fator determinante consiste em}}",
    );
    expect(problema.conclusao).toContain(
      "{{negrito|Diante do exposto, é imprescindível que o Poder Público}}",
    );
    expect(problema.conclusao).toContain(
      "{{negrito|Assim, somente mediante atuação integrada entre Estado, escola e família será possível}}",
    );

    const valor = gerarRedacaoLocal("a leitura", MODELOS_REDACAO[2]!);
    expect(valor.introducao).toContain("{{negrito|É incontroverso que}}");
    expect(valor.introducao).toContain(
      "{{negrito|No cenário nacional, tal realidade não se consolida plenamente}}",
    );
    expect(valor.introducao).toContain("{{negrito|o problema se perpetua no país}}");

    const juridico = gerarRedacaoLocal("o acesso à Justiça", MODELOS_REDACAO[3]!);
    expect(juridico.introducao).toContain("{{negrito|À luz da Constituição Federal}}");
    expect(juridico.introducao).toContain("{{negrito|constitui garantia fundamental}}");
    expect(juridico.conclusao).toContain(
      "{{negrito|Diante do exposto, impõe-se, portanto, a adoção de medidas pelo Estado}}",
    );
  });
});

describe("troca redação ⇄ estudo de caso (sem IA)", () => {
  it("separa os modelos por tipo: caso só no estudo de caso", () => {
    const redacao = modelosDoTipo("redacao");
    const caso = modelosDoTipo("estudo-de-caso");
    expect(redacao).toHaveLength(7);
    expect(redacao[0]).toContain("Esqueleto universal");
    expect(redacao.some((m) => ehEstudoDeCaso(m))).toBe(false);
    expect(caso).toEqual(["Estudo de caso jurídico com fundamentação legal"]);
    expect(redacao.length + caso.length).toBe(MODELOS_REDACAO.length);
  });

  it("monta o esboço do estudo de caso nos 4 passos do método", () => {
    const r = gerarEstudoDeCasoLocal("servidor que se ausentou do serviço sem autorização");
    expect(r.titulo).toBe("Estudo de caso");
    expect(semMarcas(r.introducao)).toContain("1. Leia o caso e sublinhe os fatos");
    expect(semMarcas(r.introducao)).toContain("2. Ache a questão jurídica: qual lei, qual artigo");
    expect(semMarcas(r.introducao)).toContain("servidor que se ausentou");
    expect(r.desenvolvimento).toHaveLength(2);
    expect(semMarcas(r.desenvolvimento[0]!)).toContain("3. Aplique o artigo aos fatos, um por um");
    expect(semMarcas(r.conclusao)).toContain("4. Responda direto, citando o artigo, sem enrolar");
    // comandos/passos em negrito, preenchimento normal
    expect(r.introducao).toContain("{{negrito|1. Leia o caso e sublinhe os fatos:}}");
  });
});
