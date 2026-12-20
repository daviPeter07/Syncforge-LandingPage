import { ArrowUpRight } from "lucide-react";
import { BrowserMockup } from "@/components/DeviceMockups";
import type { ConsultationShowcase } from "@/types/service-consultation";
import { cn } from "@/utils";

interface ConsultationShowcaseCardProps {
  showcase: ConsultationShowcase;
}

/** Produto pronto ou site de cliente que mostra, na prática, a solução recomendada. */
export function ConsultationShowcaseCard({
  showcase,
}: ConsultationShowcaseCardProps) {
  const hasTwoScreens = showcase.screens.length > 1;

  return (
    <section
      aria-label={`${showcase.label}: ${showcase.name}`}
      className="mt-7 w-full overflow-hidden rounded-2xl border border-[#4d8cff]/15 bg-[#f2f6ff] text-left dark:border-white/10 dark:bg-white/[0.04]"
    >
      <div
        className={cn(
          "grid gap-3 px-4 pt-4 sm:px-5 sm:pt-5",
          hasTwoScreens && "grid-cols-2",
        )}
      >
        {showcase.screens.map((screen) => (
          <figure key={screen.src} className="min-w-0">
            <BrowserMockup
              src={screen.src}
              alt={screen.alt}
              // Com duas telas lado a lado, o endereço não cabe no celular; a legenda nomeia cada uma.
              url={hasTwoScreens ? undefined : screen.url}
              sizes={
                hasTwoScreens
                  ? "(min-width: 640px) 270px, 45vw"
                  : "(min-width: 640px) 560px, 90vw"
              }
              className="shadow-[0_14px_32px_-14px_rgba(15,23,42,0.3)]"
            />
            {hasTwoScreens && screen.label ? (
              <figcaption className="mt-2 text-center text-xs font-medium text-muted-foreground">
                {screen.label}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>

      <div className="px-4 pt-4 pb-3 sm:px-5 sm:pb-4">
        <p className="text-xs font-semibold text-[#2459f5] dark:text-[#7da8ff]">
          {showcase.label}
        </p>
        <h3 className="mt-1 text-lg font-semibold tracking-[-0.01em] text-foreground">
          {showcase.name}
        </h3>
        <p className="mt-1 text-pretty text-sm leading-6 text-muted-foreground">
          {showcase.description}
        </p>
        {showcase.priceNote ? (
          <p className="mt-2 text-sm font-semibold text-foreground">
            {showcase.priceNote}
          </p>
        ) : null}
        <a
          href={showcase.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 -ml-1 inline-flex min-h-11 items-center gap-1 rounded-lg px-1 text-sm font-semibold text-[#2459f5] underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60 dark:text-[#7da8ff]"
        >
          {showcase.link.label}
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </div>
    </section>
  );
}
