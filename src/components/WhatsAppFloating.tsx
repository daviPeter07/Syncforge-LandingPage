"use client";

import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";

/**
 * Atalho fixo para o WhatsApp: botão redondo no canto (desktop) e barra no rodapé
 * da tela (celular). Quem usa a barra precisa de <MobileWhatsAppSpacer /> no fim
 * da página para ela não cobrir conteúdo.
 */
export function WhatsAppFloating() {
  return (
    <>
      <WhatsAppLink
        origin="flutuante"
        aria-label="Falar com a SyncForge no WhatsApp"
        className="fixed right-6 bottom-6 z-50 hidden size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_32px_rgba(37,211,102,0.45)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25d366]/40 md:flex"
      >
        <WhatsappIcon className="size-7" />
      </WhatsAppLink>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/70 bg-background/90 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden dark:border-white/10">
        <WhatsAppLink
          origin="barra-mobile"
          className="flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#25d366] text-base font-semibold text-[#06361b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25d366]/40"
        >
          <WhatsappIcon className="size-5" />
          Falar no WhatsApp
        </WhatsAppLink>
      </div>
    </>
  );
}

/** Espaço do tamanho da barra do celular, para o fim da página não ficar escondido. */
export function MobileWhatsAppSpacer() {
  return (
    <div
      aria-hidden
      className="h-[calc(4.5rem+env(safe-area-inset-bottom))] md:hidden"
    />
  );
}
