"use client";

import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { useFloatingWhatsAppHidden } from "@/hooks/use-floating-whatsapp";
import { cn } from "@/utils";

/**
 * Botão redondo fixo no canto inferior direito, igual no desktop e no celular.
 * No celular/tablet sai da frente enquanto um bloco de CTA da página está na
 * tela, para não cobrir nem duplicar os botões da seção.
 */
export function WhatsAppFloating() {
  const hidden = useFloatingWhatsAppHidden();

  return (
    <WhatsAppLink
      origin="flutuante"
      aria-label="Falar com a SyncForge no WhatsApp"
      className={cn(
        "fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_32px_rgba(37,211,102,0.45)] transition-[transform,opacity,visibility] duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25d366]/40 sm:right-6 sm:bottom-6",
        hidden && "max-lg:invisible max-lg:translate-y-4 max-lg:opacity-0",
      )}
    >
      <WhatsappIcon className="size-7" />
    </WhatsAppLink>
  );
}
