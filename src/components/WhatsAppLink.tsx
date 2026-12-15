"use client";

import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";
import { whatsAppHref } from "@/constants/contact";
import type { WhatsAppOrigin } from "@/types/whatsapp";

/**
 * Cores dos botões de WhatsApp: o mesmo verde do botão flutuante, com texto
 * verde-escuro (branco sobre esse verde não tem contraste suficiente).
 */
export const WHATSAPP_BUTTON_COLORS =
  "bg-[#25d366] text-[#052e16] shadow-[0_14px_40px_rgba(37,211,102,0.35)] transition-colors hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25d366] focus-visible:ring-offset-2 focus-visible:ring-offset-background";

type WhatsAppLinkProps = Omit<ComponentProps<"a">, "href" | "target"> & {
  origin: WhatsAppOrigin;
};

/**
 * Link para o WhatsApp com a mensagem da seção de origem. Marca a origem em
 * data-cta e envia o evento "whatsapp_click" para o Vercel Analytics.
 */
export function WhatsAppLink({
  origin,
  onClick,
  rel = "noopener noreferrer",
  ...props
}: WhatsAppLinkProps) {
  return (
    <a
      {...props}
      href={whatsAppHref(origin)}
      target="_blank"
      rel={rel}
      data-cta={origin}
      onClick={(event) => {
        track("whatsapp_click", { origem: origin });
        onClick?.(event);
      }}
    />
  );
}
