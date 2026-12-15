"use client";

import { ArrowRight, Check } from "lucide-react";
import { useRef } from "react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { Reveal } from "@/components/Reveal";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_SECONDARY_LINK,
  ABOUT_SUMMARY,
  ABOUT_TAGLINE,
  ABOUT_TITLE,
  ABOUT_WHATSAPP_LABEL,
} from "@/constants/about";
import { useHideFloatingWhatsApp } from "@/hooks/use-floating-whatsapp";
import { AboutChat } from "./AboutChat";

export function About() {
  const ctasRef = useRef<HTMLDivElement>(null);
  useHideFloatingWhatsApp(ctasRef);

  return (
    <section
      id="sobre"
      className="relative overflow-x-clip px-6 py-20 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className="text-balance text-[2rem] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            {ABOUT_TITLE}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
            {ABOUT_SUMMARY}
          </p>

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:mt-8 sm:gap-4">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm font-medium leading-snug text-foreground sm:gap-3 sm:rounded-2xl sm:border sm:border-border/70 sm:bg-card/70 sm:p-4 sm:text-[0.95rem] sm:dark:border-white/10 sm:dark:bg-card/50"
              >
                <span
                  aria-hidden
                  className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#2459f5] text-white sm:size-6"
                >
                  <Check className="size-3 sm:size-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-6 border-l-2 border-[#2459f5] pl-3 text-base font-semibold tracking-[-0.01em] text-foreground sm:mt-8 sm:pl-4 sm:text-lg dark:border-[#4d8cff]">
            {ABOUT_TAGLINE}
          </p>

          <div
            ref={ctasRef}
            className="mt-6 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4"
          >
            <WhatsAppLink
              origin="sobre"
              className="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#2459f5] px-7 text-base font-semibold text-white shadow-[0_14px_40px_rgba(36,89,245,0.35)] transition-colors hover:bg-[#1d4bd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 focus-visible:ring-offset-2"
            >
              <WhatsappIcon className="size-5" />
              {ABOUT_WHATSAPP_LABEL}
            </WhatsAppLink>
            <a
              href={ABOUT_SECONDARY_LINK.href}
              className="group inline-flex h-11 items-center justify-center gap-1.5 self-center rounded-full border border-border bg-transparent px-5 text-sm font-semibold text-foreground transition-colors hover:border-[#4d8cff] hover:text-[#2459f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 dark:border-white/20 dark:hover:text-[#9ec0ff]"
            >
              {ABOUT_SECONDARY_LINK.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="relative hidden lg:block">
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 -z-10 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4d8cff]/20 blur-[100px]"
          />
          <AboutChat />
        </div>
      </div>
    </section>
  );
}
