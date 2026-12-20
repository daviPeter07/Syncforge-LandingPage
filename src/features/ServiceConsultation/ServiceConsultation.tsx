"use client";

import {
  ArrowLeft,
  Check,
  ChevronRight,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { SyncForgeLogo } from "@/components/SyncForgeLogo";
import { buildWhatsAppHref } from "@/constants/contact";
import {
  getRecommendedService,
  SERVICE_CONSULTATION_COPY,
  SERVICE_CONSULTATION_QUESTIONS,
} from "@/constants/service-consultation";
import type {
  ConsultationAnswers,
  ConsultationOption,
} from "@/types/service-consultation";
import { cn } from "@/utils";

const COPY = SERVICE_CONSULTATION_COPY;
const LOADING = COPY.loading;
const RESULT = COPY.result;
const QUESTION_COUNT = SERVICE_CONSULTATION_QUESTIONS.length;

type Phase = "questions" | "loading" | "result";

interface ConsultationOptionButtonProps {
  option: ConsultationOption;
  selected: boolean;
  onSelect: () => void;
}

function ConsultationOptionButton({
  option,
  selected,
  onSelect,
}: ConsultationOptionButtonProps) {
  const Icon = option.icon;

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "group flex w-full items-center gap-3 rounded-2xl border px-3.5 py-4 text-left outline-none transition-colors sm:gap-4 sm:px-5",
        "hover:border-[#4d8cff]/55 hover:bg-[#4d8cff]/6 focus-visible:ring-2 focus-visible:ring-[#4d8cff]/70",
        selected
          ? "border-[#4d8cff]/70 bg-[#4d8cff]/10"
          : "border-border/60 bg-background/40",
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors",
          selected
            ? "bg-[#4d8cff] text-white"
            : "bg-[#4d8cff]/10 text-[#4d8cff]",
        )}
      >
        <Icon className="size-5" />
      </span>

      <span className="min-w-0 flex-1">
        {option.popular ? (
          <span className="mb-1 inline-flex rounded-full bg-[#4d8cff] px-2 py-0.5 text-[0.7rem] font-semibold leading-4 text-white">
            {COPY.popularBadge}
          </span>
        ) : null}
        <span className="block text-base font-medium leading-snug text-foreground">
          {option.label}
        </span>
      </span>

      {selected ? (
        <Check aria-hidden className="size-5 shrink-0 text-[#4d8cff]" />
      ) : (
        <ChevronRight
          aria-hidden
          className="size-5 shrink-0 text-muted-foreground/60 transition-colors group-hover:text-[#4d8cff]"
        />
      )}
    </button>
  );
}

interface ConsultationLoadingProps {
  completedSteps: number;
  animated: boolean;
}

function ConsultationLoading({
  completedSteps,
  animated,
}: ConsultationLoadingProps) {
  const activeIllustration = Math.min(
    completedSteps,
    LOADING.illustrations.length - 1,
  );

  return (
    <output
      aria-live="polite"
      className="flex flex-col items-center py-6 text-center sm:py-10"
    >
      <div className="w-full max-w-[20rem] rounded-[2rem] bg-[#f2f6ff] px-5 py-4 dark:bg-[#e8eeff]">
        <motion.div
          className="relative h-40 w-full sm:h-48"
          animate={animated ? { y: [0, -6, 0] } : undefined}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {LOADING.illustrations.map((illustration, index) => {
            const active = index === activeIllustration;

            return (
              <motion.div
                key={illustration.src}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.94 }}
                transition={{ duration: animated ? 0.35 : 0 }}
              >
                <Image
                  src={illustration.src}
                  alt=""
                  fill
                  unoptimized
                  sizes="19rem"
                  className="object-contain"
                />
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <h2 className="mt-4 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
        {LOADING.title}
      </h2>

      <ul className="mt-6 grid w-full max-w-xs gap-3 text-left">
        {LOADING.steps.map((label, index) => {
          const done = index < completedSteps;
          const active = index === completedSteps;

          return (
            <li
              key={label}
              className={cn(
                "flex items-center gap-3 text-sm font-medium transition-colors sm:text-base",
                done || active ? "text-foreground" : "text-muted-foreground/60",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-full transition-colors",
                  done
                    ? "bg-[#4d8cff] text-white"
                    : "bg-[#4d8cff]/10 text-[#4d8cff]",
                )}
              >
                {done ? (
                  <Check className="size-3.5" />
                ) : active && animated ? (
                  <LoaderCircle className="size-3.5 animate-spin" />
                ) : (
                  <span className="size-1.5 rounded-full bg-current" />
                )}
              </span>
              {label}
            </li>
          );
        })}
      </ul>
    </output>
  );
}

export function ServiceConsultation() {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasStarted = useRef(false);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("questions");
  const [answers, setAnswers] = useState<ConsultationAnswers>({});
  const [completedSteps, setCompletedSteps] = useState(0);

  const animated = !prefersReducedMotion;
  const loadingDuration = animated
    ? LOADING.durationMs
    : LOADING.reducedMotionDurationMs;
  const currentQuestion = SERVICE_CONSULTATION_QUESTIONS[step];
  const recommendedService = getRecommendedService(answers);
  const ServiceIcon = recommendedService.icon;

  const progress =
    phase === "questions" ? ((step + 1) / (QUESTION_COUNT + 1)) * 100 : 100;
  const progressLabel =
    phase === "loading"
      ? LOADING.progress
      : phase === "result"
        ? RESULT.progress
        : COPY.questionProgress(step + 1, QUESTION_COUNT);

  useEffect(() => {
    for (const illustration of LOADING.illustrations) {
      const image = new window.Image();
      image.src = illustration.src;
    }
  }, []);

  useEffect(() => {
    if (phase !== "loading") {
      return;
    }

    const stepCount = LOADING.steps.length;
    const stepDuration = loadingDuration / (stepCount + 0.4);
    const timers = Array.from({ length: stepCount }, (_, index) =>
      window.setTimeout(
        () => setCompletedSteps(index + 1),
        stepDuration * (index + 1),
      ),
    );
    timers.push(window.setTimeout(() => setPhase("result"), loadingDuration));

    return () => {
      for (const timer of timers) {
        window.clearTimeout(timer);
      }
    };
  }, [phase, loadingDuration]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-runs on every screen change
  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      return;
    }

    const cardTop = cardRef.current?.getBoundingClientRect().top ?? 0;

    if (cardTop < 0) {
      window.scrollTo({
        top: window.scrollY + cardTop - 96,
        behavior: animated ? "smooth" : "auto",
      });
    }

    headingRef.current?.focus({ preventScroll: true });
  }, [step, phase]);

  const selectOption = (option: ConsultationOption) => {
    if (!currentQuestion) {
      return;
    }

    setAnswers((current) => ({
      ...current,
      [currentQuestion.id]: option.value,
    }));

    if (step === QUESTION_COUNT - 1) {
      setCompletedSteps(0);
      setPhase("loading");
      return;
    }

    setStep((current) => current + 1);
  };

  const goBack = () => {
    if (phase === "result") {
      setPhase("questions");
      return;
    }

    setStep((current) => Math.max(0, current - 1));
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setPhase("questions");
  };

  const openWhatsApp = () => {
    const answerLines = SERVICE_CONSULTATION_QUESTIONS.flatMap((question) => {
      const option = question.options.find(
        (item) => item.value === answers[question.id],
      );

      return option ? [`${question.summaryLabel}: ${option.label}`] : [];
    });

    const message = [
      COPY.whatsapp.greeting,
      "",
      ...answerLines,
      `${COPY.whatsapp.recommendationLabel}: ${recommendedService.label}`,
      "",
      COPY.whatsapp.closing,
    ].join("\n");

    window.open(buildWhatsAppHref(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="atendimento"
      className="relative px-4 pt-6 pb-20 sm:px-6 sm:pt-12 sm:pb-32"
    >
      <div className="mx-auto max-w-2xl">
        <h1 className="sr-only">{COPY.pageTitle}</h1>

        <div
          ref={cardRef}
          className="overflow-hidden rounded-3xl border border-border/60 bg-card"
        >
          <div className="flex min-h-14 items-center justify-between gap-4 px-4 sm:px-8">
            {(phase === "questions" && step > 0) || phase === "result" ? (
              <button
                type="button"
                onClick={goBack}
                className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60"
              >
                <ArrowLeft aria-hidden className="size-4" />
                {COPY.back}
              </button>
            ) : phase === "loading" ? (
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                <SyncForgeLogo animated={false} className="size-6" />
                SyncForge
              </span>
            ) : (
              <span />
            )}
            <p className="text-sm font-medium text-muted-foreground">
              {progressLabel}
            </p>
          </div>

          <div
            role="progressbar"
            aria-label={progressLabel}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="h-1 bg-border/50"
          >
            <div
              className="h-full bg-[#4d8cff] transition-[width] ease-out motion-reduce:transition-none"
              style={{
                width: `${progress}%`,
                transitionDuration:
                  phase === "loading" ? `${loadingDuration}ms` : "300ms",
              }}
            />
          </div>

          <div className="p-4 sm:p-8">
            {phase === "loading" ? (
              <ConsultationLoading
                completedSteps={completedSteps}
                animated={animated}
              />
            ) : phase === "result" ? (
              <motion.div
                initial={animated ? { opacity: 0, y: 12 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center py-4 text-center sm:py-8"
              >
                <span className="rounded-full bg-[#4d8cff]/10 px-3 py-1 text-sm font-semibold text-[#4d8cff]">
                  {RESULT.badge}
                </span>

                <span className="mt-6 flex size-16 items-center justify-center rounded-2xl bg-linear-to-br from-[#77a7ff] via-[#2459f5] to-[#0a3499] text-white shadow-[0_18px_40px_-16px_rgba(36,89,245,0.7)]">
                  <ServiceIcon aria-hidden className="size-8" />
                </span>

                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-5 max-w-md text-balance text-2xl font-semibold leading-tight tracking-[-0.02em] outline-none sm:text-3xl"
                >
                  {recommendedService.label}
                </h2>
                {recommendedService.description ? (
                  <p className="mt-3 max-w-md text-pretty text-base leading-7 text-muted-foreground">
                    {recommendedService.description}
                  </p>
                ) : null}

                <button
                  type="button"
                  onClick={openWhatsApp}
                  className="mt-8 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#4d8cff] px-6 text-base font-semibold text-white transition-colors hover:bg-[#3f7fe9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <WhatsappIcon className="size-5" />
                  {RESULT.submit}
                </button>

                <button
                  type="button"
                  onClick={restart}
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60"
                >
                  <RotateCcw aria-hidden className="size-4" />
                  {RESULT.restart}
                </button>
              </motion.div>
            ) : currentQuestion ? (
              <div
                key={step}
                className="animate-in fade-in duration-200 motion-reduce:animate-none"
              >
                <h2
                  id={`consultation-question-${step}`}
                  ref={headingRef}
                  tabIndex={-1}
                  className="scroll-mt-28 text-balance text-2xl font-semibold tracking-[-0.02em] outline-none sm:text-[1.75rem]"
                >
                  {currentQuestion.title}
                </h2>

                <fieldset
                  aria-labelledby={`consultation-question-${step}`}
                  className="mt-5 grid min-w-0 gap-2.5 border-0 p-0"
                >
                  {currentQuestion.options.map((option) => (
                    <ConsultationOptionButton
                      key={option.value}
                      option={option}
                      selected={answers[currentQuestion.id] === option.value}
                      onSelect={() => selectOption(option)}
                    />
                  ))}
                </fieldset>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
