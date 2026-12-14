import { describe, expect, it } from "vitest";
import {
  DECK_FASE1,
  DECK_FASE2,
  contagemPares,
} from "./pares-estrategicos";
import { RODADAS_EXISTE_OU_INVENTADO } from "./existe-ou-inventado";
import {
  DIAS_PLANO,
  DISTRIBUICAO_SIMULADO_ESCREVENTE,
  DURACAO_SIMULADO_MINUTOS,
  FASES_PLANO,
  META_MINUTOS_DIA,
  PLANO_DATA_PROVA,
  PLANO_INICIO,
  SEMANAS_PLANO,
  alternarEm,
  alternarDiaEm,
  blocosDoDia,
  cargoPlanoDoCargoAtivo,
  descartarConcluidosAntesDoReset,
  diaConcluido,
  diaDaSemanaIso,
  parDeRef,
  planoDia,
  progressoDia,
  progressoSemana,
  buscaDoRecurso,
  rotuloRecurso,
  semanaDoDia,
  somarDiasIso,
  destinoDoRecurso,
  letraDoBloco,
  proximoBlocoParaRetomar,
  type BlocoPlano,
  type DiaPlano,
} from "./plano-vunesp";

describe("plano-vunesp — cobertura de datas", () => {
  it("cobre 09/12/2026 → 14/03/2027 sem buraco, sem duplicata e em ordem", () => {
    expect(PLANO_INICIO).toBe("2026-12-09");
    expect(DIAS_PLANO[0]?.data).toBe(PLANO_INICIO);
    expect(DIAS_PLANO[DIAS_PLANO.length - 1]?.data).toBe(PLANO_DATA_PROVA);
    // 09/12/2026 → 14/03/2027 = 96 dias (reset de 09/12/2026).
    expect(DIAS_PLANO).toHaveLength(96);
    const vistos = new Set<string>();
    for (let i = 0; i < DIAS_PLANO.length; i += 1) {
      const dia = DIAS_PLANO[i]!;
      expect(vistos.has(dia.data)).toBe(false);
      vistos.add(dia.data);
      if (i > 0) expect(dia.data).toBe(somarDiasIso(DIAS_PLANO[i - 1]!.data, 1));
    }
  });

  it("tem 14 semanas; a Semana 0 tem 5 dias (09–13/12, reset) e as demais, 7", () => {
    expect(SEMANAS_PLANO).toHaveLength(14);
    for (const semana of SEMANAS_PLANO) {
      expect(semana.dias).toHaveLength(semana.numero === 0 ? 5 : 7);
      expect(semana.inicio).toBe(semana.dias[0]!.data);
      expect(semana.fim).toBe(semana.dias[semana.dias.length - 1]!.data);
    }
  });

  it("reset de 09/12/2026: 07 e 08/12 não existem mais; 09/12 é o dia 1 e já traz o cargo escolhido", () => {
    expect(planoDia("2026-12-07")).toBeUndefined();
    expect(planoDia("2026-12-08")).toBeUndefined();
    expect(planoDia("2026-12-09")?.titulo).toContain("cargo escolhido: Escrevente");
  });

  it("limpeza de 09/12/2026: o dia 1 começa direto no estudo — aula e Par 1, sem perguntar o cargo", () => {
    const dia = planoDia("2026-12-09")!;
    // A: a aula "Interpretação de Textos: a tese do autor" (aula-amostra, do Par 1).
    expect(dia.blocos[0]?.titulo).toContain("Interpretação de Textos: a tese do autor");
    expect(dia.blocos[0]?.tipo).toBe("aprender");
    // B: as questões do Par 1, em 3 versões.
    expect(dia.blocos[1]?.titulo).toContain("Par 1");
    expect(dia.blocos[1]?.tipo).toBe("praticar");
    // Os dois abrem o Par 1 em Treinar (nada de Detalhamento do edital).
    for (const bloco of dia.blocos.slice(0, 2)) {
      expect(bloco.recurso).toEqual({ tipo: "pares", deck: "fase1", parId: 1, rota: "/questoes" });
    }
    // Nenhum bloco do dia 09/12 fala de cargo, taxa ou prazo — a taxa
    // e o pagamento não aparecem mais em nenhum dia do plano.
    for (const bloco of dia.blocos) {
      expect(`${bloco.titulo} ${bloco.objetivo} ${bloco.verificacao}`).not.toMatch(/cargo|taxa|prazo/i);
    }
    expect(planoDia("2026-12-10")?.titulo).toContain("Direito Constitucional");
    expect(planoDia("2026-12-11")?.titulo).toContain("Improbidade");
    // Os ids não mudam (2026-12-09-A/B): o bloco A já marcado como feito
    // no app dele continua marcado.
    expect(dia.blocos.map((b) => b.id)).toEqual([
      "2026-12-09-A",
      "2026-12-09-B",
      "2026-12-09-C",
      "2026-12-09-D",
    ]);
  });

  it("reset de 09/12/2026: descartarConcluidosAntesDoReset apaga só o que é de antes de 09/12", () => {
    expect(
      descartarConcluidosAntesDoReset({
        "2026-12-07": ["2026-12-07-A"],
        "2026-12-08": ["2026-12-08-B"],
        "2026-12-09": ["2026-12-09-A"],
        "2026-12-14": ["2026-12-14-A"],
      }),
    ).toEqual({ "2026-12-09": ["2026-12-09-A"], "2026-12-14": ["2026-12-14-A"] });
  });

  it("todo domingo é descanso, exceto 14/03 (prova)", () => {
    for (const dia of DIAS_PLANO) {
      if (dia.data === PLANO_DATA_PROVA) {
        expect(dia.titulo).toContain("Prova");
        expect(dia.blocos).toHaveLength(0);
      } else if (diaDaSemanaIso(dia.data) === 0) {
        expect(dia.tipo).toBe("descanso");
        expect(dia.blocos).toHaveLength(0);
      }
    }
  });

  it("as fases batem com o desenho aprovado", () => {
    expect(FASES_PLANO).toHaveLength(4);
    expect(FASES_PLANO[0]).toMatchObject({ id: "decisao", inicio: "2026-12-09", fim: "2026-12-11" });
    expect(FASES_PLANO[1]).toMatchObject({ id: "base", inicio: "2026-12-14", fim: "2027-01-24" });
    expect(FASES_PLANO[2]).toMatchObject({ id: "aprofundamento", inicio: "2027-01-25", fim: "2027-02-21" });
    expect(FASES_PLANO[3]).toMatchObject({ id: "reta-final", inicio: "2027-02-22", fim: "2027-03-14" });
  });

  it("a meta é 2h líquidas por dia", () => {
    expect(META_MINUTOS_DIA).toBe(120);
  });
});

describe("plano-vunesp — dias de estudo", () => {
  it("todo dia de estudo tem 4 blocos (por cargo, nos dias de cargo)", () => {
    for (const dia of DIAS_PLANO) {
      if (dia.tipo === "descanso") continue;
      if (dia.data === PLANO_DATA_PROVA) continue;
      const semCargo = blocosDoDia(dia);
      const escrevente = blocosDoDia(dia, "ESCREVENTE");
      const oficial = blocosDoDia(dia, "OFICIAL");
      // Dias normais: 4 blocos para os dois cargos. Dias de cargo: 6 no
      // total, 4 por cargo. Véspera: 3 blocos leves.
      if (dia.titulo.startsWith("Véspera")) {
        expect(semCargo).toHaveLength(3);
      } else if (escrevente.length !== semCargo.length || oficial.length !== semCargo.length) {
        expect(escrevente).toHaveLength(4);
        expect(oficial).toHaveLength(4);
        expect(semCargo).toHaveLength(6);
      } else {
        expect(semCargo).toHaveLength(4);
      }
    }
  });

  it("todo bloco tem título, objetivo, verificação, recurso e minutos", () => {
    for (const dia of DIAS_PLANO) {
      for (const bloco of dia.blocos) {
        expect(bloco.titulo.trim().length).toBeGreaterThan(0);
        expect(bloco.objetivo.trim().length).toBeGreaterThan(0);
        expect(bloco.verificacao.trim().length).toBeGreaterThan(0);
        expect(bloco.minutos).toBeGreaterThan(0);
        expect(rotuloRecurso(bloco.recurso).trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("os ids dos blocos são únicos dentro do dia", () => {
    for (const dia of DIAS_PLANO) {
      const ids = dia.blocos.map((b) => b.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) expect(id.startsWith(`${dia.data}-`)).toBe(true);
    }
  });

  it("o dia de estudo soma 120 minutos líquidos (exceto simulados e véspera)", () => {
    for (const dia of DIAS_PLANO) {
      if (dia.tipo !== "estudo") continue;
      const soma = blocosDoDia(dia, "ESCREVENTE").reduce((s, b) => s + b.minutos, 0);
      expect(soma).toBe(120);
    }
  });
});

describe("plano-vunesp — pares e rodadas", () => {
  it("cada par VUNESP aparece exatamente uma vez (71 pares)", () => {
    const refs = DIAS_PLANO.flatMap((d) => d.pares ?? []).map(
      (r) => `${r.deck}:${r.parId}`,
    );
    expect(refs).toHaveLength(71);
    expect(new Set(refs).size).toBe(71);
    const fase1 = contagemPares(DECK_FASE1.pares);
    const fase2 = contagemPares(DECK_FASE2.pares);
    expect(fase1.pares + fase2.pares).toBe(71);
    for (const ref of DIAS_PLANO.flatMap((d) => d.pares ?? [])) {
      expect(parDeRef(ref)).toBeDefined();
    }
  });

  it("toda rodada 'Existe ou é inventado?' referenciada existe", () => {
    const ids = new Set(RODADAS_EXISTE_OU_INVENTADO.map((r) => r.id));
    for (const dia of DIAS_PLANO) {
      for (const bloco of dia.blocos) {
        if (bloco.recurso.tipo === "existe") {
          expect(ids.has(bloco.recurso.rodadaId)).toBe(true);
        }
      }
    }
  });

  it("o Par 1 (tese do autor) abre a Semana 1, na segunda 14/12", () => {
    const dia = planoDia("2026-12-14");
    expect(dia).toBeDefined();
    expect(dia!.pares).toContainEqual({ deck: "fase1", parId: 1 });
    expect(dia!.titulo).toContain("Par 1");
  });
});

describe("plano-vunesp — marcos", () => {
  it("10/12 e 11/12 são dias normais de estudo, sem taxa nem pagamento", () => {
    for (const data of ["2026-12-10", "2026-12-11"] as const) {
      const dia = planoDia(data)!;
      expect(dia.blocos).toHaveLength(4);
      expect(dia.blocos.map((b) => b.tipo)).toEqual(["aprender", "praticar", "fixar", "gravar"]);
      for (const bloco of dia.blocos) {
        expect(`${dia.titulo} ${bloco.titulo} ${bloco.objetivo} ${bloco.verificacao}`).not.toMatch(
          /\btaxa\b|\bpagamento\b|inscri/i,
        );
      }
    }
    expect(planoDia("2026-12-10")?.titulo).toContain("Aquecimento — Direito Constitucional");
    expect(planoDia("2026-12-10")?.materia).toBe("Direito Constitucional");
    expect(planoDia("2026-12-11")?.titulo).toContain("Aquecimento — Improbidade");
    expect(planoDia("2026-12-11")?.materia).toBe("Direito Administrativo");
  });

  it("os 3 simulados caem nos sábados 20/02, 27/02 e 06/03", () => {
    for (const [data, numero] of [
      ["2027-02-20", 1],
      ["2027-02-27", 2],
      ["2027-03-06", 3],
    ] as const) {
      const dia = planoDia(data);
      expect(dia?.titulo).toContain(`Simulado ${numero}`);
      expect(diaDaSemanaIso(data)).toBe(6);
    }
  });

  it("a véspera é 13/03 e a prova é 14/03", () => {
    expect(planoDia("2027-03-13")?.titulo).toContain("Véspera");
    expect(planoDia("2027-03-14")?.titulo).toContain("Prova");
  });

  it("a semana do dia resolve (14/12 é Semana 1, Fase 1)", () => {
    const semana = semanaDoDia("2026-12-14");
    expect(semana?.numero).toBe(1);
    expect(semana?.faseId).toBe("base");
  });
});

describe("plano-vunesp — cargo", () => {
  it("o cargo ativo do edital vira o filtro do plano", () => {
    expect(cargoPlanoDoCargoAtivo("Escrevente Técnico Judiciário")).toBe("ESCREVENTE");
    expect(cargoPlanoDoCargoAtivo("Oficial de Justiça")).toBe("OFICIAL");
    expect(cargoPlanoDoCargoAtivo("Investigador de Polícia Civil")).toBeUndefined();
    expect(cargoPlanoDoCargoAtivo(undefined)).toBeUndefined();
  });

  it("nos dias de cargo, cada cargo vê 4 blocos e nenhum do outro cargo", () => {
    const dia = planoDia("2027-02-09")!;
    const esc = blocosDoDia(dia, "ESCREVENTE");
    const ofi = blocosDoDia(dia, "OFICIAL");
    expect(esc).toHaveLength(4);
    expect(ofi).toHaveLength(4);
    expect(esc.every((b) => b.cargo !== "OFICIAL")).toBe(true);
    expect(ofi.every((b) => b.cargo !== "ESCREVENTE")).toBe(true);
  });
});

describe("plano-vunesp — progresso e marcação", () => {
  const diaExemplo: DiaPlano = {
    data: "2026-12-14",
    tipo: "estudo",
    titulo: "Exemplo",
    faseId: "base",
    semana: 1,
    blocos: [
      { id: "2026-12-14-A", tipo: "aprender", titulo: "A", objetivo: "o", verificacao: "v", recurso: { tipo: "revisao", rota: "/revisao" }, minutos: 30 },
      { id: "2026-12-14-B", tipo: "praticar", titulo: "B", objetivo: "o", verificacao: "v", recurso: { tipo: "revisao", rota: "/revisao" }, minutos: 30 },
    ] as BlocoPlano[],
  };

  it("alternarEm marca e desmarca sem tocar nos outros dias", () => {
    const vazio = {};
    const marcado = alternarEm(vazio, "2026-12-14", "2026-12-14-A");
    expect(marcado).toEqual({ "2026-12-14": ["2026-12-14-A"] });
    const desmarcado = alternarEm(marcado, "2026-12-14", "2026-12-14-A");
    expect(desmarcado).toEqual({});
    const outro = alternarEm(marcado, "2026-12-15", "2026-12-15-A");
    expect(outro).toEqual({
      "2026-12-14": ["2026-12-14-A"],
      "2026-12-15": ["2026-12-15-A"],
    });
  });

  it("progressoDia e diaConcluido contam os blocos feitos", () => {
    expect(progressoDia(diaExemplo, {})).toEqual({ feitas: 0, total: 2 });
    expect(diaConcluido(diaExemplo, {})).toBe(false);
    const meio = { "2026-12-14": ["2026-12-14-A"] };
    expect(progressoDia(diaExemplo, meio)).toEqual({ feitas: 1, total: 2 });
    const tudo = { "2026-12-14": ["2026-12-14-A", "2026-12-14-B"] };
    expect(progressoDia(diaExemplo, tudo)).toEqual({ feitas: 2, total: 2 });
    expect(diaConcluido(diaExemplo, tudo)).toBe(true);
  });

  it("alternarDiaEm (Finalizar estudo) marca o dia inteiro e desmarca no segundo toque", () => {
    const feito = alternarDiaEm({}, diaExemplo);
    expect(feito).toEqual({ "2026-12-14": ["2026-12-14-A", "2026-12-14-B"] });
    expect(diaConcluido(diaExemplo, feito)).toBe(true);
    expect(alternarDiaEm(feito, diaExemplo)).toEqual({});
  });

  it("alternarDiaEm não toca nos outros dias nem no que já estava marcado", () => {
    const antes = { "2026-12-15": ["2026-12-15-A"] };
    const feito = alternarDiaEm(antes, diaExemplo);
    expect(feito["2026-12-15"]).toEqual(["2026-12-15-A"]);
    expect(feito["2026-12-14"]).toEqual(["2026-12-14-A", "2026-12-14-B"]);
  });

  it("alternarDiaEm respeita o cargo: só marca os blocos daquele cargo", () => {
    const dia = planoDia("2027-02-09")!;
    const feito = alternarDiaEm({}, dia, "ESCREVENTE");
    expect(feito["2027-02-09"]).toHaveLength(4);
    expect(diaConcluido(dia, feito, "ESCREVENTE")).toBe(true);
    // Sem filtro de cargo o dia não está concluído: faltam os blocos do Oficial.
    expect(diaConcluido(dia, feito)).toBe(false);
  });

  it("alternarDiaEm não muda nada em dia sem bloco (descanso)", () => {
    const descanso = planoDia("2026-12-13")!;
    expect(descanso.tipo).toBe("descanso");
    expect(alternarDiaEm({}, descanso)).toEqual({});
  });

  it("progressoSemana ignora descanso e o dia da prova", () => {
    const semana = semanaDoDia("2027-03-08")!;
    const p = progressoSemana(semana, {});
    expect(p.diasTotal).toBe(6);
    expect(p.blocosTotal).toBeGreaterThan(0);
    expect(p.diasFeitos).toBe(0);
  });
});

describe("plano-vunesp — simulado", () => {
  it("a distribuição do Simulado soma 80, nos números do dono", () => {
    expect(DISTRIBUICAO_SIMULADO_ESCREVENTE).toEqual({
      "Língua Portuguesa": 15,
      "Raciocínio Lógico": 8,
      "Direito Administrativo": 10,
      "Direito Constitucional": 9,
      "Noções de Informática": 7,
      "Matemática": 5,
      "Direito Penal": 6,
      "Direito Processual Penal": 6,
      "Direito Processual Civil": 7,
      "Legislação Interna": 5,
      "Atualidades": 1,
      "Estatuto da Pessoa com Deficiência": 1,
    });
    const soma = Object.values(DISTRIBUICAO_SIMULADO_ESCREVENTE).reduce((s, n) => s + n, 0);
    expect(soma).toBe(80);
  });

  it("o simulado dura ~5h45", () => {
    expect(DURACAO_SIMULADO_MINUTOS).toBe(345);
  });

  it("os 3 simulados têm 2 partes de 40 questões (~2h50 cada) + corrigir + gravar", () => {
    for (const [data, numero] of [
      ["2027-02-20", 1],
      ["2027-02-27", 2],
      ["2027-03-06", 3],
    ] as const) {
      const dia = planoDia(data);
      expect(dia?.titulo).toContain(`Simulado ${numero} — 80 questões`);
      const blocos = blocosDoDia(dia!);
      expect(blocos).toHaveLength(4);
      expect(blocos[0]!.minutos).toBe(170);
      expect(blocos[0]!.titulo).toContain("40 questões");
      expect(blocos[1]!.minutos).toBe(170);
      expect(blocos[1]!.titulo).toContain("40 questões");
      expect(blocos[0]!.recurso).toEqual({ tipo: "simulado", numero, rota: "/prova-interativa" });
      expect(blocos[1]!.recurso).toEqual({ tipo: "simulado", numero, rota: "/prova-interativa" });
      expect(rotuloRecurso(blocos[0]!.recurso)).toBe(
        `Treinar → Prova → Simulado ${numero} — 80 questões`,
      );
    }
  });
});

describe("plano-vunesp — rótulos de recurso", () => {
  it("todo recurso tem um rótulo que diz onde fica no app", () => {
    expect(rotuloRecurso({ tipo: "pares", deck: "fase1", parId: 1, rota: "/questoes" })).toContain(
      "Prova em pares",
    );
    expect(
      rotuloRecurso({ tipo: "existe", rodadaId: "vunesp-remedios-constitucionais-art5", rota: "/questoes" }),
    ).toContain("Remédios constitucionais");
    expect(rotuloRecurso({ tipo: "revisao", rota: "/revisao" })).toContain("Revisar");
    expect(rotuloRecurso({ tipo: "fora-do-app", rotulo: "Site da VUNESP — inscrição" })).toBe(
      "Site da VUNESP — inscrição",
    );
  });
});

describe("plano-vunesp — buscaDoRecurso (botão Abrir leva o destino junto)", () => {
  it("pares leva o par; existe leva matéria, assunto e rodada; caderno e leis levam a matéria", () => {
    expect(buscaDoRecurso({ tipo: "pares", deck: "fase1", parId: 13, rota: "/questoes" })).toEqual({
      par: "fase1:13",
    });
    expect(
      buscaDoRecurso({
        tipo: "existe",
        rodadaId: "vunesp-remedios-constitucionais-art5",
        rota: "/questoes",
      }),
    ).toEqual({
      materia: "Direito Constitucional",
      assunto: "Remédios constitucionais",
      rodada: "vunesp-remedios-constitucionais-art5",
    });
    expect(
      buscaDoRecurso({ tipo: "caderno", materia: "Língua Portuguesa", rota: "/questoes" }),
    ).toEqual({ materia: "Língua Portuguesa" });
    expect(buscaDoRecurso({ tipo: "leis", materia: "Direito Penal", rota: "/leis" })).toEqual({
      materia: "Direito Penal",
    });
  });

  it("rodada desconhecida não inventa destino; os demais tipos não levam nada", () => {
    const vazio = { materia: undefined, assunto: undefined, par: undefined, rodada: undefined };
    expect(buscaDoRecurso({ tipo: "existe", rodadaId: "nao-existe", rota: "/questoes" })).toEqual(vazio);
    expect(buscaDoRecurso({ tipo: "simulado", numero: 1, rota: "/prova-interativa" })).toEqual(vazio);
    expect(buscaDoRecurso({ tipo: "trilha", rota: "/trilha" })).toEqual(vazio);
    expect(buscaDoRecurso({ tipo: "revisao", rota: "/revisao" })).toEqual(vazio);
    expect(buscaDoRecurso({ tipo: "prova", rota: "/prova-interativa" })).toEqual(vazio);
  });
});

describe("plano-vunesp — destino do recurso e retomada (09/12/2026)", () => {
  const diaExemplo: DiaPlano = {
    data: "2026-12-14",
    tipo: "estudo",
    titulo: "Exemplo",
    faseId: "base",
    semana: 1,
    blocos: [
      { id: "2026-12-14-A", tipo: "aprender", titulo: "A", objetivo: "o", verificacao: "v", recurso: { tipo: "pares", deck: "fase1", parId: 1, rota: "/questoes" }, minutos: 30 },
      { id: "2026-12-14-B", tipo: "praticar", titulo: "B", objetivo: "o", verificacao: "v", recurso: { tipo: "caderno", materia: "Língua Portuguesa", rota: "/questoes" }, minutos: 30 },
      { id: "2026-12-14-C", tipo: "fixar", titulo: "C", objetivo: "o", verificacao: "v", recurso: { tipo: "leis", materia: "Direito Penal", rota: "/leis" }, minutos: 30 },
      { id: "2026-12-14-D", tipo: "gravar", titulo: "D", objetivo: "o", verificacao: "v", recurso: { tipo: "revisao", rota: "/revisao" }, minutos: 30 },
    ] as BlocoPlano[],
  };

  it("letraDoBloco é o sufixo do id (A, B, C, D)", () => {
    expect(diaExemplo.blocos.map((b) => letraDoBloco(b))).toEqual(["A", "B", "C", "D"]);
  });

  it("destinoDoRecurso cobre todos os tipos; fora-do-app não tem destino", () => {
    expect(destinoDoRecurso({ tipo: "pares", deck: "fase1", parId: 1, rota: "/questoes" })).toEqual({
      rota: "/questoes",
      search: { par: "fase1:1" },
    });
    expect(destinoDoRecurso({ tipo: "leis", materia: "Direito Penal", rota: "/leis" })).toEqual({
      rota: "/leis",
      search: { materia: "Direito Penal", parte: "leis" },
    });
    // Semana de Português abre Áreas básicas; redação abre Redação.
    expect(destinoDoRecurso({ tipo: "leis", materia: "Língua Portuguesa", rota: "/leis" })).toEqual({
      rota: "/leis",
      search: { materia: "Língua Portuguesa", parte: "basicas" },
    });
    expect(destinoDoRecurso({ tipo: "leis", materia: "Redação", rota: "/leis" })).toEqual({
      rota: "/leis",
      search: { materia: "Redação", parte: "redacao" },
    });
    expect(destinoDoRecurso({ tipo: "revisao", rota: "/revisao" })).toEqual({ rota: "/revisao" });
    expect(destinoDoRecurso({ tipo: "simulado", numero: 2, rota: "/prova-interativa" })).toEqual({
      rota: "/prova-interativa",
      search: { modo: "simulado", n: 2 },
    });
    expect(destinoDoRecurso({ tipo: "trilha", rota: "/trilha" })).toEqual({
      rota: "/trilha",
      irParaDetalhamento: true,
    });
    expect(destinoDoRecurso({ tipo: "fora-do-app", rotulo: "Site da VUNESP" })).toBeNull();
  });

  it("proximoBlocoParaRetomar pega o primeiro não feito; com tudo feito, o último marcado", () => {
    expect(proximoBlocoParaRetomar(diaExemplo, {})?.id).toBe("2026-12-14-A");
    const meio = { "2026-12-14": ["2026-12-14-A", "2026-12-14-B"] };
    expect(proximoBlocoParaRetomar(diaExemplo, meio)?.id).toBe("2026-12-14-C");
    const tudo = { "2026-12-14": ["2026-12-14-A", "2026-12-14-B", "2026-12-14-C", "2026-12-14-D"] };
    expect(proximoBlocoParaRetomar(diaExemplo, tudo)?.id).toBe("2026-12-14-D");
  });

  it("proximoBlocoParaRetomar pula bloco fora do app; sem bloco com destino, é undefined", () => {
    const diaFora: DiaPlano = {
      ...diaExemplo,
      blocos: [
        { id: "2026-12-14-A", tipo: "aprender", titulo: "A", objetivo: "o", verificacao: "v", recurso: { tipo: "fora-do-app", rotulo: "Site da VUNESP" }, minutos: 30 },
        { id: "2026-12-14-B", tipo: "praticar", titulo: "B", objetivo: "o", verificacao: "v", recurso: { tipo: "revisao", rota: "/revisao" }, minutos: 30 },
      ] as BlocoPlano[],
    };
    expect(proximoBlocoParaRetomar(diaFora, {})?.id).toBe("2026-12-14-B");
    const soFora: DiaPlano = { ...diaExemplo, blocos: [diaFora.blocos[0]!] as BlocoPlano[] };
    expect(proximoBlocoParaRetomar(soFora, {})).toBeUndefined();
    expect(proximoBlocoParaRetomar({ ...diaExemplo, blocos: [] }, {})).toBeUndefined();
  });
});
