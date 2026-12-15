"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const CYCLE = 4.5; // segundos por volta
const FILL_END = 0.7; // fração da volta em que a linha chega à última etapa
const RESET_AT = 0.92; // fração em que tudo apaga para recomeçar

/**
 * Etapas ligadas por uma linha que vai se preenchendo: cada bolinha acende quando
 * a linha chega nela, e um brilho percorre o caminho. Com movimento reduzido, fica tudo aceso.
 */
export function StepsTrack({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const animate = inView && !reduceMotion;
  const last = steps.length - 1;
  // Momento (0 a 1) em que a linha alcança cada etapa.
  const reachAt = steps.map((_, i) => 0.04 + (FILL_END - 0.04) * (i / last));
  const loop = {
    duration: CYCLE,
    repeat: Infinity,
    ease: "linear" as const,
  };

  return (
    <ol ref={ref} className="relative grid grid-cols-3">
      {/* Trilho apagado e linha que se preenche por cima */}
      <span
        aria-hidden
        className="absolute top-[9px] right-[16.66%] left-[16.66%] h-0.5 rounded-full bg-border dark:bg-white/10"
      >
        <motion.span
          className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-[#2459f5] to-[#4d8cff]"
          initial={false}
          animate={
            animate
              ? {
                  width: ["0%", "0%", "100%", "100%", "0%"],
                  opacity: [1, 1, 1, 1, 0],
                }
              : { width: "100%", opacity: 1 }
          }
          transition={
            animate
              ? { ...loop, times: [0, reachAt[0], FILL_END, RESET_AT, 1] }
              : { duration: 0 }
          }
        />
        {animate ? (
          <motion.span
            className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(77,140,255,0.9)]"
            animate={{
              left: ["0%", "0%", "100%", "100%", "100%"],
              opacity: [0, 1, 1, 0, 0],
            }}
            transition={{
              ...loop,
              times: [0, reachAt[0], FILL_END, FILL_END + 0.04, 1],
            }}
          />
        ) : null}
      </span>

      {steps.map((step, i) => (
        <li
          key={step}
          className="relative flex flex-col items-center gap-3 text-center"
        >
          <span className="relative flex size-5 items-center justify-center rounded-full border-2 border-[#2459f5] bg-background dark:border-[#4d8cff]">
            <motion.span
              className="size-2.5 rounded-full bg-[#2459f5] dark:bg-[#4d8cff]"
              initial={false}
              animate={
                animate
                  ? { scale: [0, 0, 1.5, 1, 1, 0], opacity: [0, 0, 1, 1, 1, 0] }
                  : { scale: 1, opacity: 1 }
              }
              transition={
                animate
                  ? {
                      ...loop,
                      times: [
                        0,
                        reachAt[i],
                        reachAt[i] + 0.04,
                        reachAt[i] + 0.08,
                        RESET_AT,
                        1,
                      ],
                    }
                  : { duration: 0 }
              }
            />
            {animate ? (
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-full border-2 border-[#4d8cff]"
                animate={{ scale: [1, 1, 2.2, 2.2], opacity: [0, 0.8, 0, 0] }}
                transition={{
                  ...loop,
                  times: [0, reachAt[i], Math.min(reachAt[i] + 0.12, 0.99), 1],
                }}
              />
            ) : null}
          </span>
          <span className="text-xs font-semibold text-foreground min-[400px]:text-sm sm:text-base">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
