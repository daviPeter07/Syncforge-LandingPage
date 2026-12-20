"use client";

import { ArrowLeft, Check, ChevronRight, Clock } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { WhatsappIcon } from "@/components/icons/WhatsappIcon";
import { buildWhatsAppHref } from "@/constants/contact";
import {
  getRecommendedServices,
  SERVICE_CONSULTATION_COPY,
  SERVICE_CONSULTATION_QUESTIONS,
} from "@/constants/service-consultation";
import type {
  ConsultationAnswers,
  ConsultationOption,
} from "@/types/service-consultation";
import { cn } from "@/utils";

const COPY = SERVICE_CONSULTATION_COPY;
const RESULT = COPY.result;

const INPUT_CLASS =
  "h-12 w-full rounded-xl border border-border/70 bg-background/60 px-4 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-[#4d8cff]/70 focus:ring-2 focus:ring-[#4d8cff]/20 sm:text-sm";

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
        "group flex w-full items-center gap-3 rounded-2xl border px-3.5 py-3.5 text-left outline-none transition-colors sm:gap-4 sm:px-5 sm:py-4",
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

      <span className="min-w-0 flex-1 text-[0.95rem] font-medium leading-snug text-foreground">
        {option.label}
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

export function ServiceConsultation() {
  const cardRef = useRef<HTMLDivElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const hasStarted = useRef(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<ConsultationAnswers>({});
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");

  const questionCount = SERVICE_CONSULTATION_QUESTIONS.length;
  const isResultStep = step === questionCount;
  const currentQuestion = SERVICE_CONSULTATION_QUESTIONS[step];
  const recommendedServices = getRecommendedServices(answers);
  const selectedServices = recommendedServices.filter((service) =>
    selectedServiceIds.includes(service.value),
  );
  const progress = isResultStep
    ? 100
    : ((step + 1) / (questionCount + 1)) * 100;
  const progressLabel = isResultStep
    ? RESULT.progress
    : COPY.questionProgress(step + 1, questionCount);

  useEffect(() => {
    if (step === 0 && !hasStarted.current) {
      hasStarted.current = true;
      return;
    }

    const cardTop = cardRef.current?.getBoundingClientRect().top ?? 0;

    if (cardTop < 0) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      window.scrollTo({
        top: window.scrollY + cardTop - 96,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }

    stepHeadingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const selectOption = (option: ConsultationOption) => {
    if (!currentQuestion) {
      return;
    }

    const nextAnswers = {
      ...answers,
      [currentQuestion.id]: option.value,
    };

    setAnswers(nextAnswers);

    if (step === questionCount - 1) {
      setSelectedServiceIds(
        getRecommendedServices(nextAnswers).map((service) => service.value),
      );
    }

    setStep((current) => current + 1);
  };

  const toggleService = (serviceId: string) => {
    setError("");
    setSelectedServiceIds((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId],
    );
  };

  const goBack = () => {
    setError("");
    setStep((current) => Math.max(0, current - 1));
  };

  const submitConsultation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (selectedServices.length === 0) {
      setError(RESULT.errors.services);
      return;
    }

    if (!name.trim()) {
      setError(RESULT.errors.name);
      return;
    }

    setError("");

    const answerLines = SERVICE_CONSULTATION_QUESTIONS.flatMap((question) => {
      const option = question.options.find(
        (item) => item.value === answers[question.id],
      );

      return option ? [`${question.title}\n${option.label}`, ""] : [];
    });

    const message = [
      COPY.whatsapp.greeting,
      "",
      `Nome: ${name.trim()}`,
      ...(company.trim() ? [`Empresa: ${company.trim()}`] : []),
      "",
      ...answerLines,
      COPY.whatsapp.servicesTitle,
      ...selectedServices.map((service) => `- ${service.label}`),
      "",
      COPY.whatsapp.closing,
    ].join("\n");

    window.open(buildWhatsAppHref(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="atendimento"
      className="relative px-4 pt-6 pb-20 sm:px-6 sm:pt-14 sm:pb-32"
    >
      <div className="mx-auto max-w-2xl">
        <header>
          <h1 className="text-balance text-[1.75rem] font-semibold leading-tight tracking-[-0.03em] sm:text-[2.6rem]">
            {COPY.title}
          </h1>
          <p className="mt-3 max-w-xl text-pretty text-[0.95rem] leading-7 text-muted-foreground sm:text-base">
            {COPY.description}
          </p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#4d8cff] sm:mt-4">
            <Clock aria-hidden className="size-4" />
            {COPY.duration}
          </p>
        </header>

        <div
          ref={cardRef}
          className="mt-6 overflow-hidden rounded-3xl border border-border/60 bg-card sm:mt-10"
        >
          <div className="flex min-h-14 items-center justify-between gap-4 px-4 sm:px-8">
            {step > 0 ? (
              <button
                type="button"
                onClick={goBack}
                className="-ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-[#4d8cff]/60"
              >
                <ArrowLeft aria-hidden className="size-4" />
                {COPY.back}
              </button>
            ) : (
              <span />
            )}
            <p
              aria-live="polite"
              className="text-sm font-medium text-muted-foreground"
            >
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
              className="h-full bg-[#4d8cff] transition-[width] duration-300 ease-out motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="p-4 sm:p-8">
            <div
              key={step}
              className="animate-in fade-in duration-200 motion-reduce:animate-none"
            >
              {isResultStep ? (
                <form onSubmit={submitConsultation} noValidate>
                  <h2
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="scroll-mt-28 text-balance text-2xl font-semibold tracking-[-0.02em] outline-none sm:text-[1.75rem]"
                  >
                    {RESULT.title}
                  </h2>
                  <p className="mt-2 text-pretty text-sm leading-6 text-muted-foreground sm:text-base">
                    {RESULT.description}
                  </p>

                  <fieldset className="mt-6 grid gap-3 border-0 p-0">
                    <legend className="sr-only">{RESULT.title}</legend>
                    {recommendedServices.map((service, index) => {
                      const Icon = service.icon;
                      const selected = selectedServiceIds.includes(
                        service.value,
                      );

                      return (
                        <label
                          key={service.value}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#4d8cff]/60 sm:gap-4 sm:p-5",
                            selected
                              ? "border-[#4d8cff]/60 bg-[#4d8cff]/8"
                              : "border-border/60 bg-background/40 hover:border-[#4d8cff]/40",
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => toggleService(service.value)}
                            className="sr-only"
                          />

                          <span
                            className={cn(
                              "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors sm:size-11",
                              selected
                                ? "bg-[#4d8cff] text-white"
                                : "bg-[#4d8cff]/10 text-[#4d8cff]",
                            )}
                          >
                            <Icon className="size-5" />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-semibold text-[#4d8cff]">
                              {index === 0
                                ? RESULT.primaryBadge
                                : RESULT.secondaryBadge}
                            </span>
                            <strong className="mt-0.5 block text-base font-semibold leading-snug text-foreground">
                              {service.label}
                            </strong>
                            <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                              {service.description}
                            </span>
                          </span>

                          <span
                            aria-hidden
                            className={cn(
                              "mt-1 flex size-6 shrink-0 items-center justify-center rounded-md border transition-colors",
                              selected
                                ? "border-[#4d8cff] bg-[#4d8cff] text-white"
                                : "border-border bg-background text-transparent",
                            )}
                          >
                            <Check className="size-4" />
                          </span>
                        </label>
                      );
                    })}
                  </fieldset>

                  <div className="mt-8 border-t border-border/60 pt-7">
                    <h3 className="text-lg font-semibold tracking-[-0.01em]">
                      {RESULT.contactTitle}
                    </h3>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <label className="grid gap-2 text-sm font-medium">
                        {RESULT.nameLabel}
                        <input
                          required
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value);
                            setError("");
                          }}
                          placeholder={RESULT.namePlaceholder}
                          autoComplete="name"
                          aria-invalid={error === RESULT.errors.name}
                          className={INPUT_CLASS}
                        />
                      </label>

                      <label className="grid gap-2 text-sm font-medium">
                        <span>
                          {RESULT.companyLabel}{" "}
                          <span className="font-normal text-muted-foreground">
                            {RESULT.optional}
                          </span>
                        </span>
                        <input
                          value={company}
                          onChange={(event) => setCompany(event.target.value)}
                          placeholder={RESULT.companyPlaceholder}
                          autoComplete="organization"
                          className={INPUT_CLASS}
                        />
                      </label>
                    </div>

                    {error ? (
                      <p role="alert" className="mt-4 text-sm text-red-500">
                        {error}
                      </p>
                    ) : null}

                    <button
                      type="submit"
                      className="mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#4d8cff] px-6 text-base font-semibold text-white transition-colors hover:bg-[#3f7fe9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      <WhatsappIcon className="size-5" />
                      {RESULT.submit}
                    </button>

                    <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
                      {RESULT.note}
                    </p>
                  </div>
                </form>
              ) : currentQuestion ? (
                <div>
                  <h2
                    id={`consultation-question-${step}`}
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="scroll-mt-28 text-balance text-2xl font-semibold tracking-[-0.02em] outline-none sm:text-[1.75rem]"
                  >
                    {currentQuestion.title}
                  </h2>
                  <p className="mt-2 text-pretty text-sm leading-6 text-muted-foreground sm:text-base">
                    {currentQuestion.description}
                  </p>

                  <fieldset
                    aria-labelledby={`consultation-question-${step}`}
                    className="mt-6 grid min-w-0 gap-2.5 border-0 p-0"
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
      </div>
    </section>
  );
}
