import type { LucideIcon } from "lucide-react";

interface WhatWeDoBase {
  icon: LucideIcon;
  title: string;
  /** Uma linha só: o bloco precisa ser entendido de relance. */
  description: string;
  cta: { label: string; href: string };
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
  steps: string[];
  scope: string;
}

export interface WhatWeDoAudience {
  icon: LucideIcon;
  label: string;
  tag: string;
}
