"use client";

import { ArrowUpRight, Quote } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TESTIMONIALS } from "@/constants/clients";
import type { Testimonial } from "@/types/clients";
import { cn } from "@/utils";

const AUTO_ADVANCE_MS = 7000;

function ClientAvatar({
  client,
  className,
}: {
  client: Testimonial;
  className?: string;
}) {
  const Icon = client.icon;

  if (Icon) {
    return (
      <span
        className={cn(
          "flex items-center justify-center rounded-full bg-orange-500/10",
          className,
        )}
      >
        <Icon
          className={cn("size-1/2", client.iconClass || "text-orange-600")}
        />
      </span>
    );
  }

  return (
    // biome-ignore lint/performance/noImgElement: logos pequenos e estáticos, sem ganho com next/image
    <img
      src={client.avatar}
      alt=""
      width={56}
      height={56}
      className={cn(
        "rounded-full bg-white object-cover",
        client.avatarPosition === "top" && "object-top",
        className,
      )}
    />
  );
}

function linkLabel(client: Testimonial) {
  return client.website.includes("instagram.com")
    ? "Ver Instagram"
    : "Visitar site";
}

/**
 * Um depoimento grande por vez, com o logo de todos os clientes como seletor.
 * Troca sozinho enquanto a seção está visível; pausa com o mouse ou o foco em cima.
 */
export function Clients() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const autoplay = inView && !paused && !reduceMotion;
  const current = TESTIMONIALS[active];

  useEffect(() => {
    if (!autoplay) return;
    // Depende de "active": escolher um logo reinicia a contagem.
    const timer = setTimeout(
      () => setActive((active + 1) % TESTIMONIALS.length),
      AUTO_ADVANCE_MS,
    );
    return () => clearTimeout(timer);
  }, [autoplay, active]);

  return (
    <section id="clientes" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Clientes"
          title="Quem já trabalhou com a gente"
        />

        <Reveal delay={0.15}>
          <div
            ref={ref}
            role="group"
            aria-label="Depoimentos de clientes"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            {/* Logos de todos os clientes: funcionam como seletor */}
            <div
              role="tablist"
              aria-label="Escolha um cliente para ler o depoimento"
              className="-mx-6 mt-10 flex gap-3 overflow-x-auto px-6 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
            >
              {TESTIMONIALS.map((client, i) => (
                <button
                  key={client.name}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-controls="depoimento-ativo"
                  aria-label={client.name}
                  title={client.name}
                  onClick={() => setActive(i)}
                  className={cn(
                    "shrink-0 rounded-full p-0.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]",
                    i === active
                      ? "scale-110 ring-2 ring-[#2459f5] dark:ring-[#4d8cff]"
                      : "opacity-55 grayscale hover:opacity-100 hover:grayscale-0",
                  )}
                >
                  <ClientAvatar
                    client={client}
                    className="size-12 border border-border/60 sm:size-14"
                  />
                </button>
              ))}
            </div>

            {/* Depoimento em destaque */}
            <div
              id="depoimento-ativo"
              role="tabpanel"
              className="relative mt-8 overflow-hidden rounded-[2rem] border border-border/70 bg-card/80 p-7 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:p-12 dark:border-white/10 dark:bg-card/55"
            >
              <Quote
                aria-hidden
                className="absolute top-6 right-7 size-14 text-[#4d8cff]/15 sm:size-20"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={current.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="relative"
                >
                  <blockquote className="min-h-[7.5rem] pr-8 sm:pr-20 text-pretty text-xl font-medium leading-relaxed tracking-[-0.01em] text-foreground sm:min-h-[6.5rem] sm:text-2xl">
                    “{current.message}”
                  </blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <ClientAvatar
                        client={current}
                        className="size-11 border border-border/60"
                      />
                      <div>
                        <p className="font-semibold text-foreground">
                          {current.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {current.role}
                        </p>
                      </div>
                    </div>
                    <a
                      href={current.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-[#2459f5] hover:text-[#1d4bd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 dark:text-[#7da8ff]"
                    >
                      {linkLabel(current)}
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              {/* Barra de tempo até o próximo depoimento */}
              {autoplay ? (
                <motion.span
                  key={`progress-${active}`}
                  aria-hidden
                  className="absolute bottom-0 left-0 h-1 bg-linear-to-r from-[#2459f5] to-[#4d8cff]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: AUTO_ADVANCE_MS / 1000,
                    ease: "linear",
                  }}
                />
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
