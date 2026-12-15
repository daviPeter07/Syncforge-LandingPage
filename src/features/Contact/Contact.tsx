"use client";

import { ArrowRight } from "lucide-react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { AvatarCircles } from "@/components/magicui/avatar-circles";
import { Reveal } from "@/components/Reveal";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { AVATAR_URLS, CLIENTS_COUNT_LABEL } from "@/constants/clients";
import { CONTACT_CTA } from "@/constants/contact";

const AVATAR_LIMIT = 5;

/**
 * Fechamento da página, sem card: título grande centralizado, um botão forte
 * do WhatsApp, o diagnóstico como alternativa e a prova social logo abaixo.
 */
export function Contact() {
  return (
    <section id="contato" className="relative px-6 py-28 sm:py-40">
      <Reveal>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="text-balance text-5xl font-semibold tracking-[-0.045em] sm:text-7xl sm:leading-[1.02]">
            {CONTACT_CTA.title}
          </h2>
          <p className="mt-5 max-w-xl text-balance text-lg text-muted-foreground sm:text-xl">
            {CONTACT_CTA.description}
          </p>

          <WhatsAppLink
            origin="contato"
            className="mt-10 inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#2459f5] px-9 text-base font-semibold text-white shadow-[0_18px_50px_rgba(36,89,245,0.35)] transition-colors hover:bg-[#1d4bd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff] focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-16 sm:w-auto sm:px-12 sm:text-lg"
          >
            <WhatsappIcon className="size-6" />
            {CONTACT_CTA.whatsappLabel}
          </WhatsAppLink>
          <a
            href={CONTACT_CTA.diagnosis.href}
            className="group mt-5 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60"
          >
            {CONTACT_CTA.diagnosis.label}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>

          <div className="mt-12 flex w-full max-w-md items-center justify-center gap-4 border-t border-border/70 pt-8 dark:border-white/10">
            <AvatarCircles
              className="shrink-0"
              avatarUrls={AVATAR_URLS.slice(0, AVATAR_LIMIT)}
            />
            <p className="text-left text-sm text-muted-foreground">
              <strong className="font-semibold text-foreground">
                {CLIENTS_COUNT_LABEL} clientes
              </strong>{" "}
              {CONTACT_CTA.trust}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
