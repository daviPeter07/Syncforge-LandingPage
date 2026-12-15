import type { LucideIcon } from "lucide-react";

export interface Testimonial {
  name: string;
  role?: string;
  company: string;
  website: string;
  message: string;
  /** O que a SyncForge fez para esse cliente. */
  service: string;
  /** Trecho do próprio depoimento, mostrado em destaque nos cards principais. */
  highlight?: string;
  /** Aparece entre os 3 cards visíveis da seção (os demais ficam em "ver todos"). */
  featured?: boolean;
  avatar?: string;
  avatarPosition?: "center" | "top";
  icon?: LucideIcon;
  iconClass?: string;
}

export interface ClientLogo {
  name: string;
  category: string;
}
