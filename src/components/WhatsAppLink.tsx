"use client";

import { track } from "@vercel/analytics";
import type { ComponentProps } from "react";
import { whatsAppHref } from "@/constants/contact";
import type { WhatsAppOrigin } from "@/types/whatsapp";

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
