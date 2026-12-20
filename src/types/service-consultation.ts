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

export interface ConsultationShowcaseScreen {
  src: string;
  alt: string;
  /** Endereço mostrado na barra do navegador. */
  url: string;
  /** Legenda curta abaixo da tela, quando há mais de uma (ex.: "Loja virtual"). */
  label?: string;
}

/** Exemplo real mostrado junto do resultado: um produto pronto ou um site de cliente. */
export interface ConsultationShowcase {
  /** "product": produto da SyncForge; "client": projeto feito para um cliente. */
  kind: "product" | "client";
  label: string;
  name: string;
  description: string;
  priceNote?: string;
  /** Uma ou duas telas. */
  screens: ConsultationShowcaseScreen[];
  link: { label: string; href: string };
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
  /** Produto ou site de cliente mostrado na tela de resultado. */
  showcase?: string;
}
