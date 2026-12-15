import {
  Bot,
  Code2,
  Compass,
  Globe,
  Package,
  Smartphone,
  Users,
} from "lucide-react";
import type { HeroOrbitItem } from "@/types/hero";

export const HERO_ANNOUNCEMENT = {
  label: "Produto próprio",
  text: "Conheça o Operis, nosso sistema de gestão",
  shortText: "Conheça o Operis",
  href: "#produtos",
};

export const HERO_SUBTITLE =
  "Software house de Manaus. Criamos sistemas sob medida, temos produtos próprios e damos consultoria, para empresas e para você.";

// Vem depois do total de clientes (CLIENTS_COUNT_LABEL).
export const HERO_TRUST_TEXT = "já confiam na SyncForge";

// Órbitas: os três jeitos de trabalhar da SyncForge e o que ela cria.
// Órbita interna: software sob medida. Órbita externa: produtos, consultoria e automação.
export const HERO_INNER_ORBIT: HeroOrbitItem[] = [
  { icon: Code2, label: "Software sob medida" },
  { icon: Smartphone, label: "Aplicativos" },
  { icon: Globe, label: "Sites" },
];

export const HERO_OUTER_ORBIT: HeroOrbitItem[] = [
  { icon: Package, label: "Produtos próprios" },
  { icon: Compass, label: "Consultoria" },
  { icon: Users, label: "Times de tecnologia" },
  { icon: Bot, label: "Automação" },
];
