import { useEffect, useRef } from "react";
import { CHAVES, carregarEstado, salvarEstado, type ChaveEstado } from "./sync.functions";
import { migrarAnexosParaNuvem } from "./anexos-store";
import { limparAcervoLocal, limparAcervoNaNuvem } from "./limpeza-acervo";
import { compactarEstudosJson } from "./plano-edital";
import { mesclarEdicoesPorProva, parseEdicoesPorProva } from "./edicoes-por-prova";
import { mesclarPerguntaMae, parsePerguntaMae } from "./pergunta-mae";
import { mesclarFraseDedoDuro, parseFraseDedoDuro } from "./frase-dedo-duro";

/**
 * Sincroniza o estado de estudo (acervo, revisão, leituras e trilha) entre o
 * aparelho e a nuvem. Os módulos continuam lendo/gravando no armazenamento
 * local; esta camada espelha tudo na conta do usuário e traz de volta em
 * qualquer aparelho.
 */
const MAPA: Record<ChaveEstado, { storage: string; evento: string }> = {
  acervo: { storage: "concurseiro:acervo", evento: "acervo:mudou" },
  revisao: { storage: "concurseiro:revisao", evento: "revisao:mudou" },
  leituras: { storage: "concurseiro:leituras", evento: "leituras:mudou" },
  trilha: { storage: "concurseiro:trilha", evento: "trilha:mudou" },
  edital: { storage: "concurseiro:edital", evento: "edital:mudou" },
  incidencia: { storage: "concurseiro:incidencia", evento: "incidencia:mudou" },
  anotacoes: { storage: "concurseiro:anotacoes", evento: "anotacoes:mudou" },
  "respostas-ia": { storage: "concurseiro:respostas-ia", evento: "respostas-ia:mudou" },
  "alternativas-coladas": {
    storage: "concurseiro:alternativas-coladas",
    evento: "alternativas-coladas:mudou",
  },
  "edicoes-por-prova": {
    storage: "concurseiro:edicoes-por-prova",
    evento: "edicoes-por-prova:mudou",
  },
  "alertas-erro": { storage: "concurseiro:alertas-erro", evento: "alertas-erro:mudou" },
  "estudos-edital": { storage: "concurseiro:estudos-edital", evento: "estudos-edital:mudou" },
  "responder-hoje": { storage: "concurseiro:responder-hoje", evento: "responder-hoje:mudou" },
  "explicacao-espacada": {
    storage: "concurseiro:explicacao-espacada",
    evento: "explicacao-espacada:mudou",
  },
  "pergunta-mae": { storage: "concurseiro:pergunta-mae", evento: "pergunta-mae:mudou" },
  "frase-dedo-duro": { storage: "concurseiro:frase-dedo-duro", evento: "frase-dedo-duro:mudou" },
};

function vazio(json: string | null) {
  if (!json) return true;
  const texto = json.trim();
  if (!texto || texto === "null" || texto === "{}" || texto === "[]") return true;
  try {
    const valor = JSON.parse(texto) as unknown;
    if (Array.isArray(valor)) return valor.length === 0;
    if (valor && typeof valor === "object") {
      return Object.values(valor).every(
        (v) =>
          v === null ||
          v === "" ||
          v === false ||
          (Array.isArray(v) && v.length === 0) ||
          (typeof v === "object" && v !== null && Object.keys(v).length === 0),
      );
    }
    return false;
  } catch {
    return false;
  }
}

export function SincronizaEstado() {
  const aplicando = useRef(false);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout> | undefined>>({});

  useEffect(() => {
    let ativo = true;

    const push = async (chave: ChaveEstado) => {
      if (aplicando.current) return;
      const json = window.localStorage.getItem(MAPA[chave].storage) ?? "null";
      try {
        await salvarEstado({ data: { chave, json } });
      } catch (erro) {
        console.error("Falha ao salvar na nuvem", erro);
      }
    };

    const agendar = (chave: ChaveEstado) => {
      clearTimeout(timers.current[chave]);
      timers.current[chave] = setTimeout(() => void push(chave), 700);
    };

    const ouvintes = CHAVES.map((chave) => {
      const handler = () => agendar(chave);
      window.addEventListener(MAPA[chave].evento, handler);
      return { evento: MAPA[chave].evento, handler };
    });

    (async () => {
      try {
        const linhas = await carregarEstado({});
        if (!ativo) return;
        const nuvem = new Map(linhas.map((l) => [l.chave, l.json]));

        aplicando.current = true;
        // Limpeza total do acervo (questões + leis), uma vez por conta e por aparelho.
        try {
          await limparAcervoLocal();
          if (await limparAcervoNaNuvem()) {
            for (const c of ["acervo", "revisao", "leituras"]) nuvem.delete(c);
            await limparAcervoLocal(true);
          }
        } catch (erro) {
          console.error("Falha ao limpar o acervo", erro);
        }
        // Estudos (planos) primeiro e cada chave isolada: uma chave
        // pesada com armazenamento cheio não pode bloquear as outras
        // — era assim que o plano de outra banca não iniciava.
        const ordem = [...CHAVES].sort((a, b) =>
          a === "estudos-edital" ? -1 : b === "estudos-edital" ? 1 : 0,
        );
        for (const chave of ordem) {
          try {
            const remotoBruto = nuvem.get(chave) ?? null;
            const remoto =
              chave === "estudos-edital" && remotoBruto
                ? compactarEstudosJson(remotoBruto)
                : remotoBruto;
            const local = window.localStorage.getItem(MAPA[chave].storage);
            if ((chave === "edicoes-por-prova" || chave === "pergunta-mae" || chave === "frase-dedo-duro") && (remoto || local)) {
              // Registro a registro, o mais novo manda — apagar no
              // aparelho não pode ser desfeito pela cópia da nuvem.
              const fundido = JSON.stringify(
                chave === "frase-dedo-duro"
                  ? mesclarFraseDedoDuro(parseFraseDedoDuro(local), parseFraseDedoDuro(remoto))
                  : chave === "pergunta-mae"
                    ? mesclarPerguntaMae(parsePerguntaMae(local), parsePerguntaMae(remoto))
                    : mesclarEdicoesPorProva(
                      parseEdicoesPorProva(local),
                      parseEdicoesPorProva(remoto),
                    ),
              );
              try {
                window.localStorage.setItem(MAPA[chave].storage, fundido);
              } catch {
                liberarEspacoLocal();
                window.localStorage.setItem(MAPA[chave].storage, fundido);
              }
              window.dispatchEvent(new Event(MAPA[chave].evento));
              if (fundido !== remoto) await salvarEstado({ data: { chave, json: fundido } });
            } else if (!vazio(remoto)) {
              try {
                window.localStorage.setItem(MAPA[chave].storage, remoto!);
              } catch {
                liberarEspacoLocal();
                window.localStorage.setItem(MAPA[chave].storage, remoto!);
              }
              window.dispatchEvent(new Event(MAPA[chave].evento));
            } else if (!vazio(local)) {
              // Primeira entrada: migra o que já existia no aparelho para a conta.
              await salvarEstado({ data: { chave, json: local! } });
            }
          } catch (erro) {
            console.error(`Falha ao aplicar ${chave} da nuvem`, erro);
          }
        }
      } catch (erro) {
        console.error("Falha ao carregar da nuvem", erro);
      } finally {
        aplicando.current = false;
      }
      // Textos integrais dos PDFs: sobem para a conta uma vez por aparelho.
      try {
        await migrarAnexosParaNuvem();
      } catch (erro) {
        console.error("Falha ao migrar os textos dos anexos", erro);
      }
    })();

    return () => {
      ativo = false;
      ouvintes.forEach(({ evento, handler }) => window.removeEventListener(evento, handler));
      Object.values(timers.current).forEach((t) => clearTimeout(t));
    };
  }, []);

  return null;
}

/**
 * Libera espaço no aparelho soltando cópias locais pesadas que já
 * estão na nuvem da conta (respostas da IA e incidência): voltam
 * na próxima sincronização. Nunca apaga plano, edição ou alerta.
 */
export function liberarEspacoLocal() {
  for (const storage of ["concurseiro:respostas-ia", "concurseiro:incidencia"]) {
    try {
      window.localStorage.removeItem(storage);
    } catch {
      // sem espaço nem para apagar: segue
    }
  }
}

export function limparEstadoLocal() {
  for (const chave of CHAVES) {
    window.localStorage.removeItem(MAPA[chave].storage);
    window.dispatchEvent(new Event(MAPA[chave].evento));
  }
}
