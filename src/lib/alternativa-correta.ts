/**
 * Alternativa correta transcrita na tabela "Por prova" — pedido do
 * dono, 14/12/2026: "transcrever a alternativa correta na tabela,
 * matéria por matéria", começando por Língua Portuguesa (Semana 1).
 *
 * REGRA: só entra texto que a base do aplicativo já sustenta —
 * questões do acervo com alternativas e gabarito verificados
 * (Pares Fase 1/2 na versão original, Treino de Crase e Cadernos
 * Muse treináveis), casando prova + número da questão + gabarito
 * da linha da tabela. Nunca texto reconstruído de memória: linha
 * sem casamento exato devolve null e a tela mostra "—" (lacuna
 * para extração das provas oficiais nas próximas levas). Gabarito
 * divergente por versão da prova também fica "—" nesta leva — a
 * letra da linha e a da fonte precisam ser a mesma.
 *
 * A transcrição é matéria por matéria: `MATERIAS_TRANSCRITAS` diz
 * quais matérias já foram preenchidas. Hoje só Língua Portuguesa;
 * as demais mostram a coluna com "—" até a leva delas.
 */
import { QUESTOES_CADERNO_MUSE } from "./caderno-muse";
import { QUESTOES_CADERNO_MUSE_2 } from "./caderno-muse-2";
import { QUESTOES_CADERNO_MUSE_3 } from "./caderno-muse-3";
import { QUESTOES_CADERNO_MUSE_4 } from "./caderno-muse-4";
import { QUESTOES_CADERNO_MUSE_5 } from "./caderno-muse-5";
import type { LinhaQuestaoPorProva } from "./guia-top7";
import { QUESTOES_CRASE_TREINO } from "./treino-crase";
import { PARES_FASE1 } from "./vunesp-fase1";
import { PARES_FASE2 } from "./vunesp-fase2";

/** Matérias já preenchidas, leva a leva (14/12/2026: Português). */
const MATERIAS_TRANSCRITAS = new Set(["Língua Portuguesa"]);

type EntradaBanco = {
  /** "cargo|ano[-variante]|número" — ex.: "Oficial|2024|1". */
  chave: string;
  gabarito: string;
  texto: string;
};

/**
 * Chave da linha da tabela a partir do rótulo de prova contado.
 * Rótulos nus (2018, 2021, 2023, 2025) são Escrevente TJ SP;
 * "2024" nu também é Escrevente 2024 sem variante identificada —
 * não casa com 08/09 nem reaplicação, fica lacuna honesta.
 */
function chaveDaLinha(linha: LinhaQuestaoPorProva): string | null {
  const numero = Number(linha.questao.replace(/^Q/, ""));
  if (!Number.isFinite(numero) || numero <= 0) return null;
  const prova = linha.prova.trim();
  if (/^\d{4}$/.test(prova)) return `Escrevente|${prova}|${numero}`;
  if (prova === "2024 (08/09)") return `Escrevente|2024-09|${numero}`;
  if (prova === "Reaplicação 2024") return `Escrevente|2024-reap|${numero}`;
  if (prova === "Escrevente 2025") return `Escrevente|2025|${numero}`;
  if (prova === "Oficial 2024") return `Oficial|2024|${numero}`;
  if (prova === "Analista 2025") return `AnalistaSistemas|2025|${numero}`;
  if (prova === "Assistente 2024") return `Assistente|2024|${numero}`;
  if (prova === "Psicólogo 2024") return `Psicologo|2024|${numero}`;
  return null;
}

/**
 * Cargo+ano a partir de um texto de fonte/prova do acervo. Só
 * provas VUNESP do TJ SP dos cargos contados na tabela; qualquer
 * outra (Contador, ARSESP, Paulínia, simulado, outra banca) fica
 * fora — não casa com linha nenhuma.
 */
function cargoAnoDaFonte(fonte: string, anoInformado?: number): string | null {
  if (!/VUNESP/.test(fonte) || !/TJ-?SP/.test(fonte)) return null;
  const ano = anoInformado ?? Number(fonte.match(/\b(20\d{2})\b/)?.[1]);
  if (!ano) return null;
  if (/Oficial de Justiça/.test(fonte)) return `Oficial|${ano}`;
  if (/Analista de Sistemas/.test(fonte)) return `AnalistaSistemas|${ano}`;
  if (/Assistente Social/.test(fonte)) return `Assistente|${ano}`;
  if (/Psicólogo/.test(fonte)) return `Psicologo|${ano}`;
  if (/Escrevente/.test(fonte)) {
    if (/reaplicação/i.test(fonte)) return `Escrevente|${ano}-reap`;
    if (/08\/09|09\/2024|setembro/i.test(fonte)) return `Escrevente|${ano}-09`;
    return `Escrevente|${ano}`;
  }
  return null;
}

/** Texto transcrito sem os marcadores de destaque do app ({{negrito|…}}). */
function limparTexto(texto: string): string {
  return texto.replace(/\{\{[^|}]+\|([^}]*)\}\}/g, "$1").trim();
}

let banco: EntradaBanco[] | null = null;

function bancoDeAlternativas(): EntradaBanco[] {
  if (banco) return banco;
  const entradas: EntradaBanco[] = [];

  // Pares Fase 1/2: só a versão original (variantes trocam a certa)
  // e só questões reais (treino não é prova).
  for (const pares of [PARES_FASE1, PARES_FASE2]) {
    for (const par of pares) {
      for (const questao of par.questoes) {
        if (questao.treino) continue;
        const cargoAno = cargoAnoDaFonte(questao.fonte);
        const numero = Number(questao.fonte.match(/, Q(\d{1,3})\b/)?.[1]);
        if (!cargoAno || !numero) continue;
        const original =
          questao.versoes.find((v) => v.tipo === "original") ?? questao.versoes[0];
        const correta = original?.alternativas.find((a) => a.correta);
        if (!correta?.texto.trim()) continue;
        entradas.push({
          chave: `${cargoAno}|${numero}`,
          gabarito: questao.gabaritoOriginal.toUpperCase(),
          texto: limparTexto(correta.texto),
        });
      }
    }
  }

  // Treino de Crase: alternativas verificadas nos PDFs das provas;
  // a letra é a posição da correta na versão consultada.
  for (const questao of QUESTOES_CRASE_TREINO) {
    const cargoAno = cargoAnoDaFonte(questao.prova, questao.ano);
    if (!cargoAno) continue;
    const indice = questao.alternativas.findIndex((a) => a.correta);
    const correta = questao.alternativas[indice];
    if (indice < 0 || !correta?.texto.trim()) continue;
    entradas.push({
      chave: `${cargoAno}|${questao.numero}`,
      gabarito: "ABCDE"[indice] ?? "",
      texto: limparTexto(correta.texto),
    });
  }

  // Cadernos Muse 1–5: só treináveis (enunciado + alternativas +
  // gabarito oficial verificados), com número na prova informado.
  const cadernos = [
    ...QUESTOES_CADERNO_MUSE,
    ...QUESTOES_CADERNO_MUSE_2,
    ...QUESTOES_CADERNO_MUSE_3,
    ...QUESTOES_CADERNO_MUSE_4,
    ...QUESTOES_CADERNO_MUSE_5,
  ];
  for (const questao of cadernos) {
    if (questao.status !== "treinavel" || questao.numero === null) continue;
    const cargoAno = cargoAnoDaFonte(questao.prova, questao.ano);
    if (!cargoAno) continue;
    const indice = questao.alternativas.findIndex((a) => a.correta);
    const correta = questao.alternativas[indice];
    if (indice < 0 || !correta?.texto.trim()) continue;
    entradas.push({
      chave: `${cargoAno}|${questao.numero}`,
      gabarito: "ABCDE"[indice] ?? "",
      texto: limparTexto(correta.texto),
    });
  }

  banco = entradas;
  return banco;
}

/**
 * Texto da alternativa correta da linha, transcrito do acervo do
 * app casando prova + questão + gabarito. Devolve null (tela mostra
 * "—") quando a matéria ainda não entrou na leva, a linha não tem
 * gabarito, nenhuma questão do acervo casa exatamente, ou duas
 * fontes casam com textos diferentes (ambiguidade não se resolve
 * chutando).
 */
export function alternativaCorretaDaQuestao(
  item: { materia: string },
  linha: LinhaQuestaoPorProva,
): string | null {
  if (!MATERIAS_TRANSCRITAS.has(item.materia)) return null;
  if (!linha.gabarito) return null;
  const chave = chaveDaLinha(linha);
  if (!chave) return null;
  const textos = new Set(
    bancoDeAlternativas()
      .filter((e) => e.chave === chave && e.gabarito === linha.gabarito)
      .map((e) => e.texto),
  );
  if (textos.size !== 1) return null;
  return [...textos][0] ?? null;
}
