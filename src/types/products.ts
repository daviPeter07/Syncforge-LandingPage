import type { LucideIcon } from "lucide-react";
import type { WhatsAppOrigin } from "@/types/whatsapp";

export type ProductId = "operis" | "sigem";

export type ProductStatus = "available" | "coming-soon";

export interface ProductItem {
  id: ProductId;
  name: string;
  category: string;
  status: ProductStatus;
  /** Ano previsto de lançamento (produtos "em breve"). */
  launchYear?: string;
  summary: string;
  tags: string[];
  icon: LucideIcon;
  /** Telas do sistema, exibidas em mockup de computador e celular. */
  screens?: { desktop: string; mobile?: string; alt: string; url?: string };
  /** Texto curto de preço ou condição, exibido no card de destaque. */
  priceNote?: string;
  /** Link principal (site do produto). */
  cta?: { label: string; href: string };
  /** Botão de WhatsApp com mensagem própria do produto. */
  whatsapp?: { label: string; origin: WhatsAppOrigin };
}
