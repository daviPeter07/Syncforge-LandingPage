"use client";

import { ArrowRight } from "lucide-react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { Reveal } from "@/components/Reveal";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { CONTACT_CTA } from "@/constants/contact";

/**
 * Fechamento da página: chamada e CTAs à esquerda; à direita, o que acontece
 * depois do primeiro contato, para tirar a insegurança de mandar mensagem.
 */
export function Contact() {
  return (
    <section id="contato" className="relative px-6 py-24 sm:py-32">
      <Reveal>
        <div className="relative mx-auto grid max-w-6xl overflow-hidden rounded-[2.25rem] bg-[#2459f5] text-white shadow-[0_30px_80px_rgba(36,89,245,0.35)] lg:grid-cols-[1.15fr_1fr]">
          <WhatsappIcon
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -left-16 size-72 text-white/[0.06]"
          />

          <div className="relative flex flex-col justify-center px-7 py-12 sm:px-12 sm:py-16">
            <h2 className="max-w-md text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              {CONTACT_CTA.title}
            </h2>
            <p className="mt-4 max-w-md text-lg text-white/80">
              {CONTACT_CTA.description}
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-4 sm:items-start">
              <WhatsAppLink
                origin="contato"
                className="inline-flex h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-white px-8 text-base font-semibold text-[#1638b8] shadow-[0_14px_40px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
              >
                <WhatsappIcon className="size-6 text-[#25d366]" />
                {CONTACT_CTA.whatsappLabel}
              </WhatsAppLink>
              <a
                href={CONTACT_CTA.diagnosis.href}
                className="group inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold text-white/90 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {CONTACT_CTA.diagnosis.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="relative border-t border-white/15 bg-[#1d4bd6]/60 px-7 py-10 sm:px-12 lg:border-t-0 lg:border-l lg:py-16">
            <p className="text-sm font-semibold text-white/70">
              {CONTACT_CTA.stepsTitle}
            </p>
            <ol className="mt-6 space-y-6">
              {CONTACT_CTA.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-[#1638b8]">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{step.title}</p>
                    <p className="mt-0.5 text-sm text-white/75">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
