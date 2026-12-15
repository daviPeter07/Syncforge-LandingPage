import type { LucideIcon } from "lucide-react";
import type { WhatsAppOrigin } from "@/types/whatsapp";

/** CTA de um bloco: âncora/link comum ou WhatsApp com a origem para medir o clique. */
export type WhatWeDoCta =
  | { label: string; href: string }
  | { label: string; whatsapp: WhatsAppOrigin };

interface WhatWeDoBase {
  icon: LucideIcon;
  title: string;
  /** Uma linha só: o bloco precisa ser entendido de relance. */
  description: string;
  cta: WhatWeDoCta;
}

/** Bloco de destaque (azul): software sob medida, com os tipos em chips. */
export interface WhatWeDoCustom extends WhatWeDoBase {
  tags: string[];
}

/** Bloco com mockup de computador e celular do produto. */
export interface WhatWeDoProducts extends WhatWeDoBase {
  screens: { desktop: string; mobile: string; alt: string };
}

/** Bloco de consultoria: etapas de verdade, ligadas por uma linha. */
export interface WhatWeDoConsulting extends WhatWeDoBase {
  steps: { title: string; text: string }[];
  scope: string;
}

export interface WhatWeDoAudience {
  icon: LucideIcon;
  label: string;
  tag: string;
}
