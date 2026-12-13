import { describe, expect, it } from "vitest";
import { aulaPrimeiro } from "./aulas-vunesp";
import {
  diasParaProva,
  fixacoesTresDias,
  passosDoFluxo,
  rotuloAtualPlano,
  rotuloProximaParte,
} from "./fluxo-do-dia";
import { blocosDoDia, planoDia } from "./plano-vunesp";

function passosDe(data: string) {
  const dia = planoDia(data)!;
  return passosDoFluxo(dia, blocosDoDia(dia, "ESCREVENTE"), aulaPrimeiro(dia));
}

describe("passosDoFluxo — botões específicos (segunda 14/12/2026, Pares 1 e 2)", () => {
  const passos = passosDe("2026-12-14");

  it("mantém os 8 passos na ordem, com Inside (4) e Feedback (8)", () => {
    expect(passos).toHaveLength(8);
    expect(passos.map((p) => p.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(passos[3]!.titulo).toContain("Inside das questões");
    expect(passos[7]!.titulo).toContain("Feedback — resumo do dia");
  });

  it("cada botão diz especificamente o que fazer, com o assunto do dia", () => {
    expect(passos[0]!.titulo).toContain("Ouvir a aula:");
    expect(passos[1]!.titulo).toContain("Ler o assunto: Par 1");
    expect(passos[1]!.titulo).toContain("Par 2");
    expect(passos[3]!.titulo).toContain("onde a banca troca o texto nos Par 1 e Par 2");
    expect(passos[4]!.titulo).toContain("Resolver os Par 1 e Par 2");
    expect(passos[4]!.titulo).toContain("3 versões");
    expect(passos[6]!.titulo).toContain("Ler a lei/regra do assunto:");
    expect(passos[6]!.titulo).toContain("Língua Portuguesa");
  });

  it("passo 3 diz que ele lê a resposta da IA, os artigos das leis e a regra de gramática", () => {
    const explicacoes = passos[2]!;
    expect(explicacoes.titulo).toContain("resposta da IA guardada");
    expect(explicacoes.titulo).toContain("artigos das leis");
    expect(explicacoes.titulo).toContain("regra de gramática");
    expect(explicacoes.subDestinos?.map((s) => s.destino.tipo)).toEqual([
      "respostas-ia",
      "recurso",
      "rolar",
    ]);
  });

  it("passo 6 chama-se exatamente 'Questões soltas', com descrição específica", () => {
    expect(passos[5]!.titulo).toBe("Questões soltas");
    expect(passos[5]!.descricao).toContain("10 questões de Língua Portuguesa");
  });

  it("destinos ancorados: leitura, insight e questões do Par são seções distintas", () => {
    const secoes = [passos[1]!, passos[3]!, passos[4]!].map((p) =>
      p.destino.tipo === "recurso" ? p.destino.secao : undefined,
    );
    expect(secoes).toEqual(["leitura", "insight", "questoes"]);
    expect(passos[5]!.destino).toMatchObject({ tipo: "recurso", secao: "soltas" });
    expect(passos[0]!.destino).toEqual({ tipo: "rolar", id: "aula-do-dia" });
    expect(passos[7]!.destino).toEqual({ tipo: "rolar", id: "resumo-do-dia" });
  });

  it("botão de próxima parte aponta o passo seguinte pelo nome", () => {
    expect(rotuloProximaParte(passos, 1)).toContain("Terminei esta parte, ir para: Ler o Par 1 e Par 2");
    expect(rotuloProximaParte(passos, 5)).toBe("Terminei esta parte, ir para: Questões soltas →");
    expect(rotuloProximaParte(passos, 8)).toBeUndefined();
  });
});

describe("fixacoesTresDias — questões do assunto voltam 3 dias depois", () => {
  it("quinta 17/12 recebe a fixação de segunda 14/12 (Pares 1 e 2)", () => {
    const fixacoes = fixacoesTresDias("2026-12-17");
    expect(fixacoes).toHaveLength(1);
    expect(fixacoes[0]!.dataOrigem).toBe("2026-12-14");
    expect(fixacoes[0]!.titulo).toContain("Fixação de 3 dias atrás");
    expect(fixacoes[0]!.titulo).toContain("Par 1");
    expect(fixacoes[0]!.recurso).toMatchObject({ tipo: "pares", parId: 1 });
  });

  it("sem bloco marcado, vem do plano; com bloco marcado, confirmado", () => {
    expect(fixacoesTresDias("2026-12-17", {})[0]!.confirmado).toBe(false);
    expect(fixacoesTresDias("2026-12-17", { "2026-12-14": ["2026-12-14-A"] })[0]!.confirmado).toBe(
      true,
    );
  });

  it("domingo não recebe fixação; a de quinta aparece na segunda, junto com a de sexta", () => {
    // Domingo 20/12/2026: descanso, sem fixação.
    expect(fixacoesTresDias("2026-12-20")).toEqual([]);
    // Segunda 21/12: origem quinta 17/12 (cairia no domingo) + sexta 18/12.
    const segunda = fixacoesTresDias("2026-12-21");
    expect(segunda.map((f) => f.dataOrigem)).toEqual(["2026-12-17", "2026-12-18"]);
  });

  it("sem assunto 3 dias atrás (antes do plano), nenhuma fixação", () => {
    expect(fixacoesTresDias("2026-12-09")).toEqual([]);
    expect(fixacoesTresDias("2026-12-10")).toEqual([]);
  });

  it("segunda 14/12 recebe a fixação de quinta 10/12 (cairia no domingo) e de sexta 11/12", () => {
    const fixacoes = fixacoesTresDias("2026-12-14");
    expect(fixacoes.map((f) => f.dataOrigem)).toEqual(["2026-12-10", "2026-12-11"]);
    expect(fixacoes[1]!.titulo).toContain("Improbidade");
  });
});

describe("rotuloAtualPlano — sem data fixa vencida", () => {
  it("14/12/2026: Base, Semana 1 e contagem para a prova", () => {
    const rotulo = rotuloAtualPlano("2026-12-14");
    expect(rotulo).toContain("Plano VUNESP");
    expect(rotulo).toContain("Base");
    expect(rotulo).toContain("Semana 1");
    expect(rotulo).toContain("faltam 90 dias para a prova (14/03/2027)");
    expect(rotulo).not.toContain("09/12/2026");
  });

  it("contagem deriva da data: véspera e dia da prova", () => {
    expect(diasParaProva("2027-03-13")).toBe(1);
    expect(rotuloAtualPlano("2027-03-13")).toContain("falta 1 dia");
    expect(rotuloAtualPlano("2027-03-14")).toContain("a prova é hoje");
  });
});
