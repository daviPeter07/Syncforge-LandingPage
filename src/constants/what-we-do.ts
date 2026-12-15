import { Building2, Code2, Compass, Package, User } from "lucide-react";
import { buildWhatsAppHref } from "@/constants/contact";
import type {
  WhatWeDoAudience,
  WhatWeDoConsulting,
  WhatWeDoCustom,
  WhatWeDoProducts,
} from "@/types/what-we-do";

export const WHAT_WE_DO_HEADING = {
  eyebrow: "O que fazemos",
  title: "Do sistema pronto ao feito do zero",
};

// B2B e B2C aparecem como selos, sempre com a explicação ao lado da sigla.
export const WHAT_WE_DO_AUDIENCES: WhatWeDoAudience[] = [
  { icon: Building2, label: "Empresas", tag: "B2B" },
  { icon: User, label: "Pessoas", tag: "B2C" },
];

export const WHAT_WE_DO_CUSTOM: WhatWeDoCustom = {
  icon: Code2,
  title: "Software sob medida",
  description: "Feito do zero, do jeito que a sua empresa trabalha.",
  tags: [
    "Gestão (ERP)",
    "Vendas e estoque",
    "Clientes (CRM)",
    "Financeiro",
    "Aplicativos",
    "Sites",
    "Automação no WhatsApp",
  ],
  cta: {
    label: "Pedir orçamento",
    href: buildWhatsAppHref(
      "Olá, vim pelo site da SyncForge e quero um orçamento de um sistema sob medida.",
    ),
  },
};

export const WHAT_WE_DO_PRODUCTS: WhatWeDoProducts = {
  icon: Package,
  title: "Produtos próprios",
  description: "O Operis já está pronto para usar.",
  screens: {
    desktop: "/products/operis-desktop.webp",
    mobile: "/products/operis-mobile.webp",
    alt: "Operis aberto no computador e no celular",
  },
  cta: { label: "Conhecer o Operis", href: "#produtos" },
};

export const WHAT_WE_DO_CONSULTING: WhatWeDoConsulting = {
  icon: Compass,
  title: "Consultoria",
  description: "Apoio experiente para o seu time de tecnologia.",
  steps: ["Diagnóstico", "Plano", "Acompanhamento"],
  scope: "Planejamento de sistemas, liderança de times e reforço de equipe.",
  cta: {
    label: "Falar sobre consultoria",
    href: buildWhatsAppHref(
      "Olá, vim pelo site da SyncForge e quero conversar sobre consultoria para o meu time.",
    ),
  },
};
