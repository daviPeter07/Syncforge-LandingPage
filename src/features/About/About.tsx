"use client";

import { ArrowRight, Check } from "lucide-react";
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
import { AboutChat } from "./AboutChat";

export function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-x-clip px-6 py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className="text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            {ABOUT_TITLE}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            {ABOUT_SUMMARY}
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex flex-col items-start gap-2.5 rounded-2xl border border-border/70 bg-card/70 p-3.5 text-sm font-medium leading-snug text-foreground sm:flex-row sm:gap-3 sm:p-4 sm:text-[0.95rem] dark:border-white/10 dark:bg-card/50"
              >
                <span
                  aria-hidden
                  className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#2459f5] text-white"
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-8 border-l-2 border-[#2459f5] pl-4 text-lg font-semibold tracking-[-0.01em] text-foreground dark:border-[#4d8cff]">
            {ABOUT_TAGLINE}
          </p>

          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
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

        <div className="relative">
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
