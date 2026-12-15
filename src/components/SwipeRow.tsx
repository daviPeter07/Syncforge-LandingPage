"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/utils";

export interface SwipeItem {
  key: string;
  content: ReactNode;
  /** Classes extras do item no layout de grade (ex.: lg:row-span-2). */
  className?: string;
}

// Classes fixas por breakpoint (o Tailwind precisa enxergar os nomes inteiros).
const MODES = {
  md: {
    row: "md:m-0 md:grid md:snap-none md:overflow-visible md:p-0",
    item: "md:w-auto",
    dots: "md:hidden",
  },
  lg: {
    row: "lg:m-0 lg:grid lg:snap-none lg:overflow-visible lg:p-0",
    item: "lg:w-auto",
    dots: "lg:hidden",
  },
} as const;

/**
 * Abaixo do breakpoint: carrossel que a pessoa arrasta para o lado, com encaixe
 * em cada item e bolinhas de posição. A partir dele: grade comum (gridClassName).
 */
export function SwipeRow({
  items,
  label,
  breakpoint = "md",
  gridClassName,
}: {
  items: SwipeItem[];
  /** Nome do carrossel para leitores de tela. */
  label: string;
  breakpoint?: keyof typeof MODES;
  gridClassName?: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const mode = MODES[breakpoint];

  // Item ativo = o mais próximo do centro do carrossel.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const center = row.scrollLeft + row.clientWidth / 2;
        let best = 0;
        let bestDistance = Number.POSITIVE_INFINITY;
        Array.from(row.children).forEach((child, i) => {
          const el = child as HTMLElement;
          const distance = Math.abs(
            el.offsetLeft + el.offsetWidth / 2 - center,
          );
          if (distance < bestDistance) {
            bestDistance = distance;
            best = i;
          }
        });
        setActive(best);
      });
    };
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      row.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    const row = rowRef.current;
    const el = row?.children[index] as HTMLElement | undefined;
    if (!row || !el) return;
    row.scrollTo({
      left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <div>
      <section
        ref={rowRef}
        aria-roledescription="carrossel"
        aria-label={label}
        className={cn(
          "relative -mx-6 -my-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[calc((100vw-min(28rem,calc(100vw-4rem)))/2)] py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          mode.row,
          gridClassName,
        )}
      >
        {items.map((item, i) => (
          <div
            key={item.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${items.length}`}
            className={cn(
              // Largura em vw para casar com o recuo do carrossel: o 1º card abre centralizado.
              "w-[min(28rem,calc(100vw-4rem))] shrink-0 snap-center",
              mode.item,
              item.className,
            )}
          >
            {item.content}
          </div>
        ))}
      </section>

      <div
        className={cn("mt-5 flex justify-center gap-2", mode.dots)}
        aria-hidden
      >
        {items.map((item, i) => (
          <button
            key={item.key}
            type="button"
            tabIndex={-1}
            onClick={() => goTo(i)}
            className={cn(
              "h-2 rounded-full transition-all",
              i === active
                ? "w-6 bg-[#2459f5] dark:bg-[#4d8cff]"
                : "w-2 bg-border dark:bg-white/20",
            )}
          />
        ))}
      </div>
    </div>
  );
}
