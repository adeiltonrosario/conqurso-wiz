import { useEffect, useState } from "react";
import { MATERIAS_LEITURA_RESUMIDA } from "./leis-resumidas";

/**
 * Respostas da IA guardadas pelo estudante para ler e estudar no app.
 * O fluxo: copia o prompt na tela Padrões, cola numa IA, traz a resposta
 * de volta e guarda aqui. Gravadas no aparelho e espelhadas na nuvem da
 * conta pela sincronização (chave "respostas-ia"), como as anotações.
 */
export type RespostaIA = {
  id: string;
  titulo: string;
  materia: string;
  texto: string;
  criadoEm: number;
};

const KEY = "concurseiro:respostas-ia";
const EVENTO = "respostas-ia:mudou";

/** Matérias oferecidas no formulário: as 12 do edital de Escrevente. */
export const MATERIAS_RESPOSTAS_IA: string[] = MATERIAS_LEITURA_RESUMIDA;

/** Valida o formulário. Retorna a mensagem do problema, ou null se está ok. */
export function validarRespostaIA(dados: { titulo: string; materia: string; texto: string }): string | null {
  if (!dados.titulo.trim()) return "Dê um título para a resposta.";
  if (!dados.materia.trim()) return "Escolha a matéria.";
  if (!dados.texto.trim()) return "Cole o texto da resposta da IA.";
  return null;
}

/** Cria o registro a partir do formulário (já validado). */
export function criarRespostaIA(
  dados: { titulo: string; materia: string; texto: string },
  agora: number = Date.now(),
  id: string = `${agora.toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
): RespostaIA {
  return {
    id,
    titulo: dados.titulo.trim(),
    materia: dados.materia.trim(),
    texto: dados.texto.trim(),
    criadoEm: agora,
  };
}

/** Acrescenta a resposta à lista (a mais nova fica por último na gravação). */
export function adicionarRespostaIA(lista: RespostaIA[], nova: RespostaIA): RespostaIA[] {
  return [...lista.filter((r) => r.id !== nova.id), nova];
}

/** Remove a resposta pelo id. */
export function removerRespostaIA(lista: RespostaIA[], id: string): RespostaIA[] {
  return lista.filter((r) => r.id !== id);
}

export type GrupoRespostasIA = { materia: string; itens: RespostaIA[] };

/**
 * Agrupa por matéria na ordem das 12 matérias do edital (matéria fora da
 * lista vai para o fim, em ordem alfabética). Dentro do grupo, a resposta
 * mais recente aparece primeiro.
 */
export function agruparRespostasPorMateria(lista: RespostaIA[]): GrupoRespostasIA[] {
  const grupos = new Map<string, RespostaIA[]>();
  for (const r of lista) {
    const itens = grupos.get(r.materia) ?? [];
    itens.push(r);
    grupos.set(r.materia, itens);
  }
  const ordem = (materia: string) => {
    const i = MATERIAS_RESPOSTAS_IA.indexOf(materia);
    return i === -1 ? MATERIAS_RESPOSTAS_IA.length : i;
  };
  return [...grupos.entries()]
    .sort(([a], [b]) => ordem(a) - ordem(b) || a.localeCompare(b, "pt-BR"))
    .map(([materia, itens]) => ({
      materia,
      itens: [...itens].sort((a, b) => b.criadoEm - a.criadoEm),
    }));
}

/** Lê a lista gravada (JSON), descartando registros malformados. */
export function parseRespostasIA(json: string | null): RespostaIA[] {
  if (!json) return [];
  try {
    const valor = JSON.parse(json) as unknown;
    if (!Array.isArray(valor)) return [];
    return valor.filter(
      (r): r is RespostaIA =>
        !!r &&
        typeof r === "object" &&
        typeof (r as RespostaIA).id === "string" &&
        typeof (r as RespostaIA).titulo === "string" &&
        typeof (r as RespostaIA).materia === "string" &&
        typeof (r as RespostaIA).texto === "string" &&
        typeof (r as RespostaIA).criadoEm === "number",
    );
  } catch {
    return [];
  }
}

export function lerRespostasIA(): RespostaIA[] {
  if (typeof window === "undefined") return [];
  return parseRespostasIA(window.localStorage.getItem(KEY));
}

function gravarRespostasIA(lista: RespostaIA[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(lista));
  window.dispatchEvent(new Event(EVENTO));
}

/**
 * Guarda uma resposta nova. Retorna a resposta criada, ou a mensagem do
 * problema de validação (string) quando o formulário está incompleto.
 */
export function guardarRespostaIA(dados: {
  titulo: string;
  materia: string;
  texto: string;
}): RespostaIA | string {
  const problema = validarRespostaIA(dados);
  if (problema) return problema;
  const nova = criarRespostaIA(dados);
  gravarRespostasIA(adicionarRespostaIA(lerRespostasIA(), nova));
  return nova;
}

/** Apaga a resposta pelo id. */
export function apagarRespostaIA(id: string) {
  gravarRespostasIA(removerRespostaIA(lerRespostasIA(), id));
}

export function useRespostasIA() {
  const [respostas, setRespostas] = useState<RespostaIA[]>([]);
  useEffect(() => {
    const ler = () => setRespostas(lerRespostasIA());
    ler();
    window.addEventListener(EVENTO, ler);
    window.addEventListener("storage", ler);
    return () => {
      window.removeEventListener(EVENTO, ler);
      window.removeEventListener("storage", ler);
    };
  }, []);
  return respostas;
}
