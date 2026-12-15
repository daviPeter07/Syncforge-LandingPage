import { Building2, Code2, Compass, Package, User } from "lucide-react";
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
  // Ordem pensada para a lista de 2 colunas do celular: o item mais longo fecha sozinho.
  tags: [
    "Sites",
    "Aplicativos",
    "Gestão (ERP)",
    "Financeiro",
    "Vendas e estoque",
    "Clientes (CRM)",
    "Automação no WhatsApp",
  ],
  cta: {
    label: "Pedir orçamento",
    whatsapp: "software-sob-medida",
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
  steps: [
    {
      title: "Diagnóstico",
      text: "Entendemos como o time e os sistemas funcionam hoje.",
    },
    { title: "Plano", text: "Definimos prioridades e os próximos passos." },
    {
      title: "Acompanhamento",
      text: "Seguimos junto com o time durante a execução.",
    },
  ],
  scope: "Planejamento de sistemas, liderança de times e reforço de equipe.",
  cta: {
    label: "Falar sobre consultoria",
    whatsapp: "consultoria",
  },
};
