import { ArrowUpRight, Check } from "lucide-react";
import { DeviceShowcase } from "@/components/DeviceMockups";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { PRODUCT_STATUS_LABELS } from "@/constants/products";
import type { ProductItem } from "@/types/products";
import { cn } from "@/utils";

function StatusBadge({ product }: { product: ProductItem }) {
  const isAvailable = product.status === "available";

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
      <span className="relative flex size-2">
        {isAvailable ? null : (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-75" />
        )}
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            isAvailable ? "bg-emerald-400" : "bg-amber-400",
          )}
        />
      </span>
      {PRODUCT_STATUS_LABELS[product.status]}
    </span>
  );
}

/** Card grande, com a tela do sistema: usado para produtos disponíveis. */
export function ProductCard({ product }: { product: ProductItem }) {
  return (
    // O card inteiro leva ao site do produto (link "esticado" no CTA principal);
    // o botão do WhatsApp fica por cima, com clique próprio.
    <div className="group relative rounded-[1.9rem] border border-border/70 bg-card/80 p-3 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#4d8cff]/45 hover:shadow-[0_24px_60px_rgba(36,89,245,0.16)] has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[#4d8cff]/60 dark:border-white/10 dark:bg-card/55 dark:shadow-[0_20px_70px_rgba(0,0,0,0.35)] dark:hover:bg-card/70">
      <article className="grid items-center gap-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-8">
        <div className="relative overflow-hidden rounded-[1.4rem]">
          {product.screens ? (
            <div className="rounded-[1.4rem] bg-linear-to-br from-[#4d8cff]/25 via-[#4d8cff]/10 to-transparent px-5 pt-14 pb-5 sm:px-8 sm:pt-16 sm:pb-8">
              <DeviceShowcase
                desktop={product.screens.desktop}
                mobile={product.screens.mobile}
                alt={product.screens.alt}
                url={product.screens.url}
                sizes="(min-width: 1024px) 50vw, 90vw"
                className="transition-transform duration-500 group-hover:-translate-y-1"
              />
            </div>
          ) : (
            <ImagePlaceholder
              icon={product.icon}
              className="aspect-video w-full transition-transform duration-500 group-hover:scale-105"
            />
          )}

          <span className="absolute top-3 left-3">
            <StatusBadge product={product} />
          </span>
        </div>

        <div className="flex flex-col px-3 pt-4 pb-3 lg:px-0 lg:py-4 lg:pr-6">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2459f5] uppercase dark:text-[#4d8cff]">
            {product.category}
          </p>
          <h3 className="mt-1.5 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
            {product.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {product.summary}
          </p>

          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {product.tags.map((tag) => (
              <li
                key={tag}
                className="flex items-start gap-2.5 text-sm font-medium text-foreground"
              >
                <span className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-[#4d8cff]/12 text-[#2459f5] dark:text-[#4d8cff]">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {tag}
              </li>
            ))}
          </ul>

          {product.priceNote ? (
            <p className="mt-6 text-sm font-medium text-foreground">
              {product.priceNote}
            </p>
          ) : null}

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {product.cta ? (
              <a
                href={product.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#2459f5] px-6 text-sm font-semibold text-white transition-colors after:absolute after:inset-0 after:rounded-[1.9rem] group-hover:bg-[#1d4bd6] focus-visible:outline-none"
              >
                {product.cta.label}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : null}
            {product.whatsapp ? (
              <WhatsAppLink
                origin={product.whatsapp.origin}
                className="relative z-10 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-[#25d366] hover:text-[#128c4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 dark:border-white/15 dark:hover:text-[#4ade80]"
              >
                <WhatsappIcon className="size-4 text-[#25d366]" />
                {product.whatsapp.label}
              </WhatsAppLink>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}

/** Faixa discreta para produtos que ainda vão ser lançados. */
export function UpcomingProductCard({ product }: { product: ProductItem }) {
  const Icon = product.icon;

  return (
    <WhatsAppLink
      origin={product.whatsapp?.origin ?? "sigem"}
      aria-label={`${product.whatsapp?.label ?? "Saber mais"}: ${product.name}`}
      className="group flex flex-col gap-4 rounded-[1.4rem] border border-dashed border-border bg-card/40 p-5 transition-colors hover:border-[#4d8cff]/45 hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 sm:flex-row sm:items-center sm:gap-5 dark:border-white/15"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#4d8cff]/12 text-[#2459f5] dark:text-[#4d8cff]">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-foreground">{product.name}</h3>
          <span className="rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900 dark:border-amber-300/40 dark:bg-amber-300/15 dark:text-amber-200">
            {PRODUCT_STATUS_LABELS[product.status]}
            {product.launchYear ? ` · ${product.launchYear}` : null}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">{product.summary}</p>
      </div>
      {/* O card todo é o link; este "botão" deixa claro onde clicar. */}
      <span className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-[#2459f5]/40 px-4 text-sm font-semibold text-[#2459f5] transition-colors group-hover:border-[#2459f5] group-hover:bg-[#2459f5] group-hover:text-white sm:self-auto dark:border-[#7da8ff]/40 dark:text-[#7da8ff] dark:group-hover:text-white">
        {product.whatsapp?.label}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </WhatsAppLink>
  );
}
