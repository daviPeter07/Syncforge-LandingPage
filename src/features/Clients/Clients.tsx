"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useId, useState } from "react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { Reveal } from "@/components/Reveal";
import { SwipeRow } from "@/components/SwipeRow";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { CLIENTS_COUNT_LABEL, TESTIMONIALS } from "@/constants/clients";
import { useIsMobile } from "@/hooks/use-mobile";
import type { Testimonial } from "@/types/clients";
import { cn } from "@/utils";

const FEATURED = TESTIMONIALS.filter((t) => t.featured);
const OTHERS = TESTIMONIALS.filter((t) => !t.featured);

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
          "flex shrink-0 items-center justify-center rounded-full bg-orange-500/10",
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
      width={48}
      height={48}
      className={cn(
        "shrink-0 rounded-full border border-border/60 bg-white object-cover",
        client.avatarPosition === "top" && "object-top",
        className,
      )}
    />
  );
}

function ServiceTag({ service }: { service: string }) {
  return (
    <span className="inline-flex w-fit rounded-full bg-[#4d8cff]/12 px-3 py-1 text-xs font-semibold text-[#1d4bd6] dark:text-[#9ec0ff]">
      {service}
    </span>
  );
}

/**
 * Rodapé do card: faixa de altura fixa, colada embaixo e com linha em cima.
 * A faixa inteira leva ao site ou Instagram do cliente.
 */
function ClientSignature({
  client,
  className,
}: {
  client: Testimonial;
  className?: string;
}) {
  const isInstagram = client.website.includes("instagram.com");

  return (
    <a
      href={client.website}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${client.name}: ${isInstagram ? "ver Instagram" : "visitar site"}`}
      className={cn(
        "group/link flex h-[5.5rem] items-center gap-3 border-t border-border/70 transition-colors hover:bg-[#4d8cff]/8 focus-visible:bg-[#4d8cff]/8 focus-visible:outline-none dark:border-white/10",
        className,
      )}
    >
      <ClientAvatar client={client} className="size-11" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-foreground">{client.name}</p>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {client.role}
        </p>
      </div>
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors group-hover/link:bg-[#4d8cff]/12 group-hover/link:text-[#2459f5] dark:group-hover/link:text-[#9ec0ff]">
        <ArrowUpRight className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
      </span>
    </a>
  );
}

/** Card principal: frase forte em destaque e o depoimento em 3 linhas, com "ler mais". */
function FeaturedCard({ client }: { client: Testimonial }) {
  const [open, setOpen] = useState(false);
  const textId = useId();

  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border/70 bg-card/80 shadow-[0_16px_40px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-card/55">
      <blockquote className="flex-1 p-6 sm:p-7">
        <ServiceTag service={client.service} />
        <p className="mt-5 text-pretty text-xl font-semibold leading-snug tracking-[-0.01em] text-foreground">
          “{client.highlight}”
        </p>
        <p
          id={textId}
          className={cn(
            "mt-4 text-sm leading-relaxed text-muted-foreground",
            !open && "line-clamp-3",
          )}
        >
          {client.message}
        </p>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={textId}
          onClick={() => setOpen((v) => !v)}
          className="mt-2 rounded-md text-sm font-semibold text-[#2459f5] hover:text-[#1d4bd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 dark:text-[#7da8ff]"
        >
          {open ? "ler menos" : "ler mais"}
        </button>
      </blockquote>
      <figcaption>
        <ClientSignature client={client} className="px-6 sm:px-7" />
      </figcaption>
    </figure>
  );
}

/** Depoimento completo, dentro do modal "ver todos". */
function ListItem({ client }: { client: Testimonial }) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-2xl border border-border/70 dark:border-white/10">
      <div className="flex-1 p-4 sm:p-5">
        <ServiceTag service={client.service} />
        <blockquote className="mt-3 text-sm leading-relaxed text-foreground">
          “{client.message}”
        </blockquote>
      </div>
      <figcaption>
        <ClientSignature client={client} className="px-4 sm:px-5" />
      </figcaption>
    </figure>
  );
}

const TRIGGER_CLASS =
  "inline-flex h-12 w-full items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:border-[#4d8cff] hover:text-[#2459f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 sm:w-auto dark:border-white/20 dark:hover:text-[#9ec0ff]";
const CLOSE_CLASS =
  "flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60";
const ALL_TITLE = "Todos os feedbacks";
const ALL_DESCRIPTION =
  "O que nossos clientes contam sobre o trabalho com a SyncForge.";
const TRIGGER_LABEL = "Ver todos os feedbacks";

function OthersList() {
  return (
    <div className="grid auto-rows-max grid-cols-1 gap-3 overflow-y-auto overscroll-contain p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:grid-cols-2 sm:gap-4 sm:p-6 lg:grid-cols-3">
      {OTHERS.map((client) => (
        <ListItem key={client.name} client={client} />
      ))}
    </div>
  );
}

/**
 * "Ver todos os feedbacks": no celular, gaveta que sobe de baixo e fecha
 * arrastando para baixo; no desktop, modal largo.
 */
function AllFeedbacks() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <Drawer>
        <DrawerTrigger className={TRIGGER_CLASS}>{TRIGGER_LABEL}</DrawerTrigger>
        <DrawerContent className="max-h-[92dvh] rounded-t-[1.75rem] data-[vaul-drawer-direction=bottom]:max-h-[92dvh] data-[vaul-drawer-direction=bottom]:rounded-t-[1.75rem]">
          <div className="flex items-start justify-between gap-4 border-b border-border/70 px-5 pt-3 pb-4 dark:border-white/10">
            <div>
              <DrawerTitle className="text-xl font-semibold">
                {ALL_TITLE}
              </DrawerTitle>
              <DrawerDescription className="mt-1">
                {ALL_DESCRIPTION}
              </DrawerDescription>
            </div>
            <DrawerClose aria-label="Fechar" className={CLOSE_CLASS}>
              <X className="size-4" />
            </DrawerClose>
          </div>
          <OthersList />
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog>
      <DialogTrigger className={TRIGGER_CLASS}>{TRIGGER_LABEL}</DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[85vh] flex-col gap-0 p-0 sm:max-w-3xl lg:max-w-6xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/70 p-6 dark:border-white/10">
          <div>
            <DialogTitle className="text-xl font-semibold">
              {ALL_TITLE}
            </DialogTitle>
            <DialogDescription className="mt-1">
              {ALL_DESCRIPTION}
            </DialogDescription>
          </div>
          <DialogClose aria-label="Fechar" className={CLOSE_CLASS}>
            <X className="size-4" />
          </DialogClose>
        </div>
        <OthersList />
      </DialogContent>
    </Dialog>
  );
}

export function Clients() {
  return (
    <section id="feedbacks" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Topo: título e o total de clientes atendidos */}
        <Reveal>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-md text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
              Quem já trabalhou com a gente
            </h2>
            <p className="flex items-center gap-4">
              <span className="text-7xl font-semibold leading-none tracking-[-0.05em] text-[#2459f5] sm:text-8xl dark:text-[#4d8cff]">
                {CLIENTS_COUNT_LABEL}
              </span>
              <span className="max-w-[11rem] text-base leading-snug text-muted-foreground">
                clientes já tiraram o projeto do papel com a gente
              </span>
            </p>
          </div>
        </Reveal>

        {/* Celular: carrossel de arrastar. Desktop: 3 cards lado a lado. */}
        <Reveal delay={0.1} className="mt-12">
          <SwipeRow
            label="Feedbacks de clientes"
            gridClassName="md:grid-cols-3 md:gap-5"
            items={FEATURED.map((client) => ({
              key: client.name,
              content: <FeaturedCard client={client} />,
            }))}
          />
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
            <WhatsAppLink
              origin="feedbacks"
              className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#2459f5] px-7 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(36,89,245,0.3)] transition-colors hover:bg-[#1d4bd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff] focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
            >
              <WhatsappIcon className="size-5" />
              Falar no WhatsApp
            </WhatsAppLink>
            {OTHERS.length > 0 ? <AllFeedbacks /> : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
