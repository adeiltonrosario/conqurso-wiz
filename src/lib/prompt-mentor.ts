/**
 * Prompt do mentor (andragogia) — SÓ para copiar e usar em outra IA.
 *
 * Nada aqui é enviado para nenhuma IA: o aplicativo só monta o texto e
 * copia. Zero créditos. Texto exato do arquivo
 * `files/prompt-mentor-andragogia-2026-11-30.md` — não edite nenhuma palavra;
 * o `[ASSUNTO]` é o placeholder a substituir pelo assunto escolhido.
 */
import { todasAsMaterias, topicosDaMateria, type EditalEstado } from "./edital";

/** Marcador do assunto dentro do modelo do prompt. */
export const MARCADOR_ASSUNTO = "[ASSUNTO]";

/** Modelo exato do prompt do mentor (andragogia). */
export const PROMPT_MENTOR =
  "Atue como um mentor de estudos focado em andragogia para um adulto com pouco tempo disponível, que trabalha como motorista de aplicativo (Uber). Preciso aprender **[ASSUNTO]** com clareza, objetividade e alta retenção em poucos minutos.\n\nSiga rigorosamente esta estrutura:\n\n1. **Conceito Essencial (1 a 2 parágrafos):** Explique o núcleo do tema em linguagem direta, sem juridiquês ou jargões desnecessários, mostrando por que isso importa na prática.\n2. **Na Rota do Dia a Dia (Exemplos práticos):** Conecte os pontos principais do assunto a situações reais da rotina de um motorista de app (trânsito, passageiros, metas, combustível, manutenção, regras urbanas, plataformas, etc.).\n3. **Tabela de Decisão / Resumo Visual:** Organize as classificações, diferenças ou etapas essenciais em uma tabela curta para consulta rápida.\n4. **Alerta de Pegadinha / Erro Comum:** Aponte a confusão mais frequente sobre o tema e como evitá-la em 1 minuto.\n\nRegras:\n- Priorize escaneabilidade (negrito estratégico, tópicos curtos, sem enrolação).\n- Se houver distinções técnicas importantes, explique sem perder a simplicidade.\n- Ao final, faça apenas 1 pergunta rápida de verificação para testar meu entendimento.";

/**
 * Substitui todas as ocorrências de [ASSUNTO] pelo assunto. Assunto vazio
 * (ou só espaços) → mantém o marcador, para o dono ver o que falta preencher.
 */
export function substituirAssunto(prompt: string, assunto: string): string {
  const a = (assunto ?? "").trim();
  if (!a) return prompt;
  return prompt.split(MARCADOR_ASSUNTO).join(a);
}

/**
 * Monta o texto único a copiar: prompt (com o assunto substituído) + texto
 * da prova (o mesmo texto consolidado da análise local: upload + colado) +
 * gabarito, quando houver. Seções vazias são omitidas; sem prova, só o prompt.
 */
export function montarTextoParaCopiar(
  prompt: string,
  assunto: string,
  textoProva?: string,
  gabarito?: string,
): string {
  const partes = [substituirAssunto(prompt, assunto)];
  const prova = (textoProva ?? "").trim();
  if (prova) partes.push(prova);
  const gab = (gabarito ?? "").trim();
  if (gab) partes.push(`Gabarito:\n${gab}`);
  return partes.join("\n\n");
}

/**
 * Assuntos do seletor: os tópicos da matéria escolhida. Com "Todas" (ou sem
 * matéria), a união dos tópicos de todas as matérias do edital, sem repetir.
 */
export function opcoesAssunto(edital: EditalEstado, materia: string): string[] {
  const nome = (materia ?? "").trim();
  if (nome && nome.toLowerCase() !== "todas") return topicosDaMateria(edital, nome);
  const vistos = new Set<string>();
  const saida: string[] = [];
  for (const m of todasAsMaterias(edital)) {
    for (const t of topicosDaMateria(edital, m)) {
      const chave = t.trim().toLowerCase();
      if (t.trim() && !vistos.has(chave)) {
        vistos.add(chave);
        saida.push(t);
      }
    }
  }
  return saida;
}
