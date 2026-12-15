"use client";

import { ArrowRight } from "lucide-react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { Reveal } from "@/components/Reveal";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { CONTACT_CTA } from "@/constants/contact";

/** Fechamento da página: um caminho principal (WhatsApp) e um alternativo (diagnóstico). */
export function Contact() {
  return (
    <section id="contato" className="relative px-6 py-24 sm:py-32">
      <Reveal>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] bg-[#2459f5] px-7 py-14 text-center text-white shadow-[0_30px_80px_rgba(36,89,245,0.35)] sm:px-12 sm:py-20">
          <WhatsappIcon
            aria-hidden
            className="pointer-events-none absolute -right-10 -bottom-12 size-64 text-white/[0.07] sm:size-80"
          />
          <h2 className="relative mx-auto max-w-2xl text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            {CONTACT_CTA.title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-pretty text-lg text-white/80">
            {CONTACT_CTA.description}
          </p>

          <div className="relative mt-10 flex flex-col items-center gap-5">
            <WhatsAppLink
              origin="contato"
              className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full bg-white px-9 text-base font-semibold text-[#1638b8] shadow-[0_14px_40px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 sm:w-auto"
            >
              <WhatsappIcon className="size-6 text-[#25d366]" />
              {CONTACT_CTA.whatsappLabel}
            </WhatsAppLink>
            <a
              href={CONTACT_CTA.diagnosis.href}
              className="group inline-flex items-center gap-2 rounded-md text-sm font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              {CONTACT_CTA.diagnosis.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
