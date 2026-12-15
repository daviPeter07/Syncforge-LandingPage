"use client";

import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { DeviceShowcase } from "@/components/DeviceMockups";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SwipeRow } from "@/components/SwipeRow";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import {
  WHAT_WE_DO_AUDIENCES,
  WHAT_WE_DO_CONSULTING,
  WHAT_WE_DO_CUSTOM,
  WHAT_WE_DO_HEADING,
  WHAT_WE_DO_PRODUCTS,
} from "@/constants/what-we-do";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import type { WhatWeDoCta } from "@/types/what-we-do";
import { cn } from "@/utils";
import { StepsTrack } from "./StepsTrack";

type CtaVariant = "solid-white" | "outline" | "link";

function Cta({ cta, variant }: { cta: WhatWeDoCta; variant: CtaVariant }) {
  const { scrollToId } = useSmoothScroll();
  const isAnchor = "href" in cta && cta.href.startsWith("#");
  const Icon = isAnchor ? ArrowRight : ArrowUpRight;
  const className = cn(
    "group inline-flex items-center gap-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2",
    variant === "solid-white" &&
      "h-12 justify-center rounded-full bg-white px-6 text-[#1638b8] hover:bg-white/90 focus-visible:ring-white",
    variant === "outline" &&
      "h-12 justify-center rounded-full border border-border bg-background px-6 text-foreground hover:border-[#4d8cff] hover:text-[#2459f5] focus-visible:ring-[#4d8cff]/60 dark:border-white/15 dark:hover:text-[#7da8ff]",
    variant === "link" &&
      "rounded-md text-[#2459f5] hover:text-[#1d4bd6] focus-visible:ring-[#4d8cff]/60 dark:text-[#7da8ff] dark:hover:text-[#9ec0ff]",
  );
  const content = (
    <>
      {cta.label}
      <Icon className="size-4 transition-transform group-hover:translate-x-0.5" />
    </>
  );

  if ("whatsapp" in cta) {
    return (
      <WhatsAppLink origin={cta.whatsapp} className={className}>
        {content}
      </WhatsAppLink>
    );
  }

  if (isAnchor) {
    return (
      <button
        type="button"
        onClick={() => scrollToId(cta.href)}
        className={className}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={cta.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {content}
    </a>
  );
}

/** Destaque da seção: bloco azul sólido. */
function CustomBlock() {
  const { icon: Icon, title, description, tags, cta } = WHAT_WE_DO_CUSTOM;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-[#2459f5] p-7 text-white sm:p-9">
      <Icon
        aria-hidden
        strokeWidth={1}
        className="pointer-events-none absolute -top-4 -right-6 size-40 text-white/10 sm:size-52 lg:top-auto lg:-right-20 lg:bottom-28 lg:size-[26rem]"
      />

      <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
        <Icon className="size-6" />
      </span>
      <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em] sm:text-[2.6rem] sm:leading-[1.05]">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-lg text-white/80">{description}</p>

      {/* Chips e botão juntos embaixo; o respiro fica entre título e ação. */}
      <ul className="relative mt-7 grid grid-cols-2 gap-x-4 gap-y-3 lg:mt-auto lg:flex lg:flex-wrap lg:gap-2 lg:pt-10">
        {tags.map((tag) => (
          <li
            key={tag}
            className="flex items-start gap-2 text-sm font-medium leading-snug last:col-span-2 lg:rounded-full lg:bg-white/12 lg:px-3.5 lg:py-1.5 lg:ring-1 lg:ring-white/20"
          >
            <Check
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-white/70 lg:hidden"
              strokeWidth={3}
            />
            {tag}
          </li>
        ))}
      </ul>
      <div className="relative pt-8">
        <Cta cta={cta} variant="solid-white" />
      </div>
    </article>
  );
}

/** Produto próprio: mockup de computador e celular saindo pela borda de baixo. */
function ProductsBlock() {
  const { title, description, screens, cta } = WHAT_WE_DO_PRODUCTS;

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#2459f5]/25 bg-card dark:border-white/20 dark:bg-card/60">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 p-7 pb-6 sm:px-8 lg:pb-4">
        <div>
          <h3 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
          <p className="mt-1 text-muted-foreground">{description}</p>
        </div>
        <Cta cta={cta} variant="link" />
      </div>

      {/* Computador e celular inteiros, sem corte. No desktop o mockup é menor, para o bloco não ficar alto. */}
      <div className="flex flex-1 items-center justify-center px-7 pb-7 sm:px-8 sm:pb-8 lg:pb-6">
        <DeviceShowcase
          desktop={screens.desktop}
          mobile={screens.mobile}
          alt={screens.alt}
          sizes="(min-width: 1024px) 30vw, 90vw"
          className="w-full lg:max-w-[360px]"
        />
      </div>
    </article>
  );
}

/** Consultoria: etapas reais do trabalho, ligadas por uma linha. */
function ConsultingBlock() {
  const { title, description, steps, scope, cta } = WHAT_WE_DO_CONSULTING;

  return (
    <article className="flex h-full flex-col rounded-[2rem] border border-[#2459f5]/25 bg-card p-7 sm:p-8 lg:py-7 dark:border-white/20 dark:bg-card/60">
      <h3 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h3>
      <p className="mt-1 text-muted-foreground">{description}</p>

      <div className="mt-7 lg:mt-5">
        <StepsTrack
          steps={steps}
          orientation="vertical"
          className="lg:hidden"
        />
        <StepsTrack steps={steps} className="hidden lg:grid" />
      </div>

      <p className="mt-6 text-sm text-muted-foreground lg:mt-4">{scope}</p>
      <div className="mt-auto pt-6 lg:pt-5">
        <Cta cta={cta} variant="outline" />
      </div>
    </article>
  );
}

export function WhatWeDo() {
  return (
    <section id="o-que-fazemos" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={WHAT_WE_DO_HEADING.eyebrow}
          title={WHAT_WE_DO_HEADING.title}
        />

        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            {WHAT_WE_DO_AUDIENCES.map((audience) => {
              const AudienceIcon = audience.icon;

              return (
                <span
                  key={audience.tag}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 py-1.5 pr-1.5 pl-3.5 font-semibold text-foreground dark:border-white/10"
                >
                  <AudienceIcon className="size-4 text-[#2459f5] dark:text-[#7da8ff]" />
                  {audience.label}
                  <span className="rounded-full bg-[#2459f5] px-2 py-0.5 text-[11px] font-bold text-white">
                    {audience.tag}
                  </span>
                </span>
              );
            })}
          </div>
        </Reveal>

        {/* Celular e tablet: carrossel de arrastar. Desktop: bloco azul + dois à direita. */}
        <Reveal delay={0.1} className="mt-14">
          <SwipeRow
            label="O que fazemos"
            breakpoint="lg"
            gridClassName="lg:grid-cols-[1.2fr_1fr] lg:grid-rows-[auto_auto] lg:gap-5"
            items={[
              {
                key: "sob-medida",
                content: <CustomBlock />,
                className: "lg:row-span-2",
              },
              { key: "produtos", content: <ProductsBlock /> },
              { key: "consultoria", content: <ConsultingBlock /> },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}
