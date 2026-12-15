"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/utils";

const CYCLE = 4.5; // segundos por volta
const FILL_END = 0.7; // fração da volta em que a linha chega à última etapa
const RESET_AT = 0.92; // fração em que tudo apaga para recomeçar

const LOOP = { duration: CYCLE, repeat: Infinity, ease: "linear" as const };

interface Step {
  title: string;
  text: string;
}

/** Bolinha da etapa: acende quando a linha chega nela. */
function StepDot({ animate, reachAt }: { animate: boolean; reachAt: number }) {
  return (
    <span className="relative flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-[#2459f5] bg-background dark:border-[#4d8cff]">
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
                ...LOOP,
                times: [
                  0,
                  reachAt,
                  reachAt + 0.04,
                  reachAt + 0.08,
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
            ...LOOP,
            times: [0, reachAt, Math.min(reachAt + 0.12, 0.99), 1],
          }}
        />
      ) : null}
    </span>
  );
}

/**
 * Etapas ligadas por uma linha que vai se preenchendo: cada bolinha acende quando
 * a linha chega nela. Horizontal mostra só o nome; vertical (cards estreitos)
 * mostra nome e uma frase. Com movimento reduzido, fica tudo aceso.
 */
export function StepsTrack({
  steps,
  orientation = "horizontal",
  className,
}: {
  steps: Step[];
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const animate = inView && !reduceMotion;
  const last = steps.length - 1;
  // Momento (0 a 1) em que a linha alcança cada etapa.
  const reachAt = steps.map((_, i) => 0.04 + (FILL_END - 0.04) * (i / last));

  if (orientation === "vertical") {
    return (
      <ol ref={ref} className={cn("space-y-5", className)}>
        {steps.map((step, i) => (
          <li key={step.title} className="relative flex gap-4">
            {/* Trecho da linha até a próxima etapa */}
            {i < last ? (
              <span
                aria-hidden
                className="absolute top-5 -bottom-5 left-[9px] w-0.5 bg-border dark:bg-white/10"
              >
                <motion.span
                  className="absolute inset-0 origin-top bg-linear-to-b from-[#2459f5] to-[#4d8cff]"
                  initial={false}
                  animate={
                    animate ? { scaleY: [0, 0, 1, 1, 0] } : { scaleY: 1 }
                  }
                  transition={
                    animate
                      ? {
                          ...LOOP,
                          times: [0, reachAt[i], reachAt[i + 1], RESET_AT, 1],
                        }
                      : { duration: 0 }
                  }
                />
              </span>
            ) : null}
            <StepDot animate={animate} reachAt={reachAt[i]} />
            <div className="-mt-0.5">
              <p className="font-semibold text-foreground">{step.title}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol ref={ref} className={cn("relative grid grid-cols-3", className)}>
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
              ? { ...LOOP, times: [0, reachAt[0], FILL_END, RESET_AT, 1] }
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
              ...LOOP,
              times: [0, reachAt[0], FILL_END, FILL_END + 0.04, 1],
            }}
          />
        ) : null}
      </span>

      {steps.map((step, i) => (
        <li
          key={step.title}
          className="relative flex flex-col items-center gap-3 text-center"
        >
          <StepDot animate={animate} reachAt={reachAt[i]} />
          <span className="text-sm font-semibold text-foreground xl:text-base">
            {step.title}
          </span>
        </li>
      ))}
    </ol>
  );
}
