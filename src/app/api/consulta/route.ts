import { NextResponse } from "next/server";
import {
  getConsultationShowcase,
  getConsultationSummary,
  getRecommendedService,
} from "@/constants/service-consultation";
import { sendConsultationLeadEmail } from "@/lib/email-service";
import type {
  ConsultationAnswers,
  ConsultationLeadRequest,
} from "@/types/service-consultation";
import { normalizeBrazilianPhone } from "@/utils";

export const runtime = "nodejs";

const MAX_NAME_LENGTH = 80;

export async function POST(request: Request) {
  let body: Partial<ConsultationLeadRequest>;

  try {
    body = extractBody(await request.json());
  } catch {
    return NextResponse.json(
      { message: "Requisição inválida." },
      { status: 400 },
    );
  }

  // Campo escondido preenchido: é robô. Responde sucesso sem enviar nada.
  if (body.website) {
    return NextResponse.json({ message: "Recebido." });
  }

  const name = body.name?.trim().replace(/\s+/g, " ");
  const phone = normalizeBrazilianPhone(body.phone ?? "");
  const answers = body.answers ?? {};
  const summary = getConsultationSummary(answers);

  if (!name || name.length > MAX_NAME_LENGTH) {
    return NextResponse.json({ message: "Nome inválido." }, { status: 400 });
  }

  if (!phone) {
    return NextResponse.json(
      { message: "WhatsApp inválido." },
      { status: 400 },
    );
  }

  if (!summary) {
    return NextResponse.json(
      { message: "Respostas da consulta inválidas." },
      { status: 400 },
    );
  }

  const recommendation = getRecommendedService(answers);
  const showcase = getConsultationShowcase(recommendation.value);

  try {
    await sendConsultationLeadEmail({
      name,
      phone,
      answers: summary,
      recommendation: recommendation.label,
      showcase: showcase
        ? `${showcase.name} (${showcase.kind === "product" ? "produto pronto" : "site de cliente"})`
        : undefined,
    });

    return NextResponse.json({ message: "Recebido." });
  } catch (error) {
    console.error("Failed to send consultation lead email", error);
    return NextResponse.json(
      { message: "Não foi possível enviar agora." },
      { status: 500 },
    );
  }
}

function extractBody(value: unknown): Partial<ConsultationLeadRequest> {
  if (!value || typeof value !== "object") {
    return {};
  }

  const body = value as Record<string, unknown>;
  const rawAnswers =
    body.answers && typeof body.answers === "object"
      ? (body.answers as Record<string, unknown>)
      : {};
  const answers: ConsultationAnswers = {};

  for (const key of ["problem", "stage", "budget"] as const) {
    if (typeof rawAnswers[key] === "string") {
      answers[key] = rawAnswers[key];
    }
  }

  return {
    name: typeof body.name === "string" ? body.name : undefined,
    phone: typeof body.phone === "string" ? body.phone : undefined,
    website: typeof body.website === "string" ? body.website : undefined,
    answers,
  };
}
