import type { DisabledLanguage, NavItem } from "@/types/navbar";

export const NAV_ITEMS: NavItem[] = [
  { label: "PRODUTOS", href: "#produtos" },
  { label: "SERVIÇOS", href: "#o-que-fazemos" },
  { label: "FEEDBACKS", href: "#feedbacks" },
  { label: "CONTATO", href: "#contato" },
];

export const DISABLED_LANGUAGES: DisabledLanguage[] = [
  { label: "Inglês", code: "EN", message: "Coming soon" },
  { label: "Espanhol", code: "ES", message: "Próximamente" },
];
