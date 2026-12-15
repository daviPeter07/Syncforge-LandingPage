import type { WhatsAppOrigin } from "@/types/whatsapp";

export const CONTACT_EMAIL = "contato.syncforge@gmail.com";

export const CONTACT_EMAIL_HREF =
  "mailto:contato.syncforge@gmail.com?subject=Contato%20pelo%20site%20SyncForge&body=Ola%2C%20vim%20pelo%20site%20da%20SyncForge%20e%20quero%20falar%20sobre%20um%20projeto.";

export function buildWhatsAppHref(message: string) {
  return `https://wa.me/5592986280305?text=${encodeURIComponent(message)}`;
}

const GENERAL_MESSAGE =
  "Oi! Vim pelo site da SyncForge e quero falar sobre um projeto.";

/** Mensagem pré-preenchida de cada CTA de WhatsApp, conforme a seção de origem. */
export const WHATSAPP_MESSAGES = {
  hero: "Oi! Vim pelo site e quero falar sobre um projeto.",
  sobre: "Oi! Quero contar a ideia do meu projeto.",
  "software-sob-medida": "Oi! Quero um orçamento de software sob medida.",
  consultoria: "Oi! Quero saber mais sobre a consultoria.",
  operis: "Oi! Quero saber mais sobre o Operis.",
  sigem: "Oi! Quero ser avisado do lançamento do SIGEM.",
  feedbacks: GENERAL_MESSAGE,
  contato: GENERAL_MESSAGE,
  flutuante: GENERAL_MESSAGE,
  rodape: GENERAL_MESSAGE,
} satisfies Record<WhatsAppOrigin, string>;

export function whatsAppHref(origin: WhatsAppOrigin) {
  return buildWhatsAppHref(WHATSAPP_MESSAGES[origin]);
}

/** Link geral, para páginas fora da home. */
export const CONTACT_WHATSAPP_HREF = buildWhatsAppHref(GENERAL_MESSAGE);

/** Bloco final da home. Os passos resumem a resposta do FAQ "Como funciona...". */
export const CONTACT_CTA = {
  title: "Conta pra gente o que você precisa",
  description: "Você fala direto com quem desenvolve, pelo WhatsApp.",
  whatsappLabel: "Falar no WhatsApp",
  diagnosis: {
    label: "Prefiro responder o diagnóstico",
    href: "/consulta",
  },
  stepsTitle: "Depois do primeiro oi",
  steps: [
    {
      title: "Você conta o que precisa",
      text: "Pelo WhatsApp ou pelo diagnóstico guiado.",
    },
    {
      title: "Recebe uma proposta",
      text: "Com o que será feito, o valor e o prazo.",
    },
    {
      title: "Começamos por etapas",
      text: "E você acompanha cada entrega.",
    },
  ],
};
