// Conversa direta do dono com a Muse.
//
// O botão "Falar com a Muse" (seção "Mais" da tela Hoje) abre este endereço
// numa nova aba. A conversa acontece no Muse — com a memória, o plano de
// estudo e os prazos do dono — e não dentro do aplicativo.
//
// É o mesmo link direto que o dono já usou e confirmou que funcionou
// (26 Nov 2026): abre o Muse e, entrando com a conta dele, cai na conversa.
export const LINK_CONVERSA_MUSE = "https://muse.ai";

/** O botão só abre a conversa quando o endereço já foi preenchido. */
export function conversaMuseDisponivel(link: string): boolean {
  return link.trim().length > 0;
}
