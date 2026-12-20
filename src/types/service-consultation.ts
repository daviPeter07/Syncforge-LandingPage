import type { LucideIcon } from "lucide-react";

export type ConsultationQuestionId = "problem" | "stage" | "budget";

export interface ConsultationOption {
  value: string;
  label: string;
  /** Usada nas soluções recomendadas; as alternativas das perguntas não precisam. */
  description?: string;
  icon: LucideIcon;
  /** Marca a alternativa com o selo de mais escolhida. */
  popular?: boolean;
}

export interface ConsultationQuestion {
  id: ConsultationQuestionId;
  title: string;
  /** Rótulo curto da resposta na mensagem do WhatsApp (ex.: "Desafio"). */
  summaryLabel: string;
  /** No máximo 4 alternativas, para a pessoa decidir rápido. */
  options: ConsultationOption[];
}

export type ConsultationAnswers = Partial<
  Record<ConsultationQuestionId, string>
>;

/** Contato deixado no fim da consulta e enviado para /api/consulta. */
export interface ConsultationLeadRequest {
  name: string;
  phone: string;
  answers: ConsultationAnswers;
  /** Campo escondido contra robôs; pessoas deixam vazio. */
  website?: string;
}

export interface ConsultationLeadEmail {
  name: string;
  /** Só dígitos, com DDD e sem o 55. */
  phone: string;
  answers: { label: string; value: string }[];
  recommendation: string;
}
