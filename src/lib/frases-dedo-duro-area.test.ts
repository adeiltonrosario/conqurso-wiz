import { describe, expect, it } from "vitest";
import {
  fontesVivasFrasesArea,
  gruposFrasesArea,
  totalFrasesMontadas,
} from "./frases-dedo-duro-area";
import { chaveFraseDedoDuro } from "./frase-dedo-duro";
import { chaveDedoDuroAssunto } from "./frase-dedo-duro-basicas";

describe("área Frases do dedo-duro (Revisar) — fonte viva, sem lista paralela", () => {
  const grupos = gruposFrasesArea("VUNESP");
  const porMateria = (materia: string) =>
    grupos.filter((g) => g.materia === materia);
  const frasesDaMateria = (materia: string) =>
    porMateria(materia).flatMap((g) => g.itens.filter((i) => i.conferida));

  it("183 frases montadas agrupadas por matéria", () => {
    expect(totalFrasesMontadas(grupos)).toBe(183);
    expect(frasesDaMateria("Direito Penal")).toHaveLength(40);
    expect(frasesDaMateria("Direito Processual Penal")).toHaveLength(33);
    expect(frasesDaMateria("Direito Processual Civil")).toHaveLength(41);
    expect(frasesDaMateria("Direito Constitucional")).toHaveLength(10);
    expect(frasesDaMateria("Direito Administrativo")).toHaveLength(29);
    expect(frasesDaMateria("Matemática")).toHaveLength(7);
    expect(frasesDaMateria("Noções de Informática")).toHaveLength(7);
    expect(frasesDaMateria("Raciocínio Lógico")).toHaveLength(5);
  });

  it("Português só 7 e Atualidades só 4, só as frases da matéria", () => {
    const portugues = frasesDaMateria("Língua Portuguesa");
    expect(portugues).toHaveLength(7);
    expect(portugues.some((i) => i.conferida?.includes("CRASEJUNTOU"))).toBe(true);
    const atualidades = frasesDaMateria("Atualidades");
    expect(atualidades).toHaveLength(4);
    expect(atualidades.every((i) => i.materia === "Atualidades")).toBe(true);
  });

  it("edição compartilhada: mesma chave do artigo e do assunto", () => {
    const art296 = frasesDaMateria("Direito Penal").find((i) => i.rotulo === "Art. 296");
    expect(art296?.conferida).toBe("FAFASELO alterou 296 sinais da sexta parte");
    expect(art296?.chave).toBe(
      chaveFraseDedoDuro("Direito Penal", "Código Penal (DL 2.848/1940)", "296"),
    );
    const crase = frasesDaMateria("Língua Portuguesa").find((i) =>
      i.conferida?.includes("CRASEJUNTOU"),
    );
    expect(crase?.chave).toBe(
      chaveDedoDuroAssunto("VUNESP", "Língua Portuguesa", "crase", "frase"),
    );
  });

  it("lacuna nomeada: Legislação Interna e Lei 13.146 sem frase inventada", () => {
    for (const materia of ["Legislação Interna", "Estatuto da Pessoa com Deficiência"]) {
      const itens = porMateria(materia).flatMap((g) => g.itens);
      expect(itens.length, materia).toBeGreaterThan(0);
      expect(itens.every((i) => i.conferida === null)).toBe(true);
    }
  });

  it("outra banca não herda básica da VUNESP; lei comum continua", () => {
    const cebraspe = gruposFrasesArea("Cebraspe");
    expect(cebraspe.some((g) => g.parte === "basicas")).toBe(false);
    expect(
      cebraspe
        .filter((g) => g.materia === "Direito Penal")
        .flatMap((g) => g.itens)
        .some((i) => i.conferida?.includes("FAFASELO")),
    ).toBe(true);
  });

  it("frase nova criada na fonte aparece sozinha na área", () => {
    const fontes = fontesVivasFrasesArea();
    fontes.leis = fontes.leis.map((e) =>
      e.leiCatalogo.includes("Código Penal")
        ? { ...e, frases: { ...e.frases, "999": "NOVO criou 999 frases futuras" } }
        : e,
    );
    fontes.basicas = {
      ...fontes.basicas,
      atualidades: {
        ...fontes.basicas["atualidades"],
        "tema novo": { frase: "TEMA leu 1 fato novo", dicas: ["dica"] },
      },
    };
    const comNovas = gruposFrasesArea("VUNESP", fontes);
    expect(totalFrasesMontadas(comNovas)).toBe(185);
    expect(
      comNovas
        .flatMap((g) => g.itens)
        .some((i) => i.conferida === "NOVO criou 999 frases futuras"),
    ).toBe(true);
    expect(
      comNovas
        .filter((g) => g.materia === "Atualidades")
        .flatMap((g) => g.itens)
        .some((i) => i.conferida === "TEMA leu 1 fato novo"),
    ).toBe(true);
  });
});
