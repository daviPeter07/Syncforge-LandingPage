import type { LucideIcon } from "lucide-react";

export type ProductId = "operis" | "sigem";

export type ProductStatus = "available" | "coming-soon";

export interface ProductItem {
  id: ProductId;
  name: string;
  category: string;
  status: ProductStatus;
  summary: string;
  tags: string[];
  icon: LucideIcon;
  /** Telas do sistema, exibidas em mockup de computador e celular. */
  screens?: { desktop: string; mobile?: string; alt: string; url?: string };
  /** Texto curto de preço ou condição, exibido no card de destaque. */
  priceNote?: string;
  cta: { label: string; href: string };
}
