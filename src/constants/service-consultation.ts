import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CircleDollarSign,
  CircleHelp,
  ContactRound,
  MessageCircleMore,
  Monitor,
  PanelsTopLeft,
  ReceiptText,
  Rocket,
  Search,
  Settings,
  ShoppingCart,
  Store,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import { PRODUCTS } from "@/constants/products";
import type {
  ConsultationAnswers,
  ConsultationOption,
  ConsultationQuestion,
  ConsultationShowcase,
} from "@/types/service-consultation";

export const SERVICE_CONSULTATION_SERVICES: ConsultationOption[] = [
  {
    value: "business-page",
    label: "Página para apresentar seu negócio",
    description:
      "Tenha uma presença online profissional e apresente sua marca com clareza.",
    icon: PanelsTopLeft,
  },
  {
    value: "company-website",
    label: "Site completo para sua empresa",
    description: "Um site moderno, completo e responsivo para sua empresa.",
    icon: Monitor,
  },
  {
    value: "online-store",
    label: "Loja virtual",
    description: "Gerencie produtos, pedidos e clientes em um só lugar.",
    icon: ShoppingCart,
  },
  {
    value: "customers-and-sales",
    label: "Sistema para organizar clientes e vendas",
    description:
      "Gerencie clientes, acompanhe vendas e aumente seus resultados.",
    icon: ContactRound,
  },
  {
    value: "sales-register",
    label: "Sistema para registrar vendas",
    description: "Venda com mais rapidez e praticidade no dia a dia.",
    icon: ReceiptText,
  },
  {
    value: "sales-cash-stock",
    label: "Sistema de vendas com caixa e estoque",
    description: "Controle vendas, caixa e estoque em um só lugar.",
    icon: Store,
  },
  {
    value: "business-management",
    label: "Sistema completo para gestão da empresa",
    description: "Uma solução completa e personalizada para sua operação.",
    icon: BriefcaseBusiness,
  },
  {
    value: "process-automation",
    label: "Automação de tarefas e processos",
    description: "Automatize processos, ganhe tempo e reduza erros.",
    icon: Settings,
  },
  {
    value: "automatic-service",
    label: "Atendimento automático para WhatsApp e Telegram",
    description:
      "Atenda mais clientes com automações inteligentes disponíveis 24 horas.",
    icon: MessageCircleMore,
  },
];

/** Cada pergunta tem no máximo 4 alternativas. */
export const SERVICE_CONSULTATION_QUESTIONS: ConsultationQuestion[] = [
  {
    id: "problem",
    title: "O que mais te atrapalha hoje?",
    summaryLabel: "Desafio",
    options: [
      {
        value: "visibility",
        label: "Ninguém me encontra na internet",
        icon: Search,
        popular: true,
      },
      {
        value: "ecommerce",
        label: "Quero vender pela internet",
        icon: ShoppingCart,
      },
      {
        value: "sales",
        label: "Controlo tudo no caderno ou na planilha",
        icon: WalletCards,
      },
      {
        value: "service",
        label: "Demoro pra responder meus clientes",
        icon: MessageCircleMore,
      },
    ],
  },
  {
    id: "stage",
    title: "Em que fase está o seu negócio?",
    summaryLabel: "Momento",
    options: [
      { value: "starting", label: "Começando agora", icon: Rocket },
      {
        value: "growing",
        label: "Crescendo",
        icon: TrendingUp,
        popular: true,
      },
      {
        value: "established",
        label: "Já consolidado",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    id: "budget",
    title: "Quanto você quer investir pra começar?",
    summaryLabel: "Investimento",
    options: [
      { value: "entry", label: "Até R$ 1 mil", icon: CircleDollarSign },
      {
        value: "standard",
        label: "De R$ 1 mil a R$ 3 mil",
        icon: WalletCards,
        popular: true,
      },
      { value: "growth", label: "De R$ 3 mil a R$ 8 mil", icon: TrendingUp },
      { value: "custom", label: "Ainda não sei", icon: CircleHelp },
    ],
  },
];

const SERVICES_BY_ID = new Map(
  SERVICE_CONSULTATION_SERVICES.map((service) => [service.value, service]),
);

function getRecommendedServiceId({
  problem,
  stage,
  budget,
}: ConsultationAnswers): string {
  const isStarting = stage === "starting";
  const isEstablished = stage === "established";
  const isSmallBudget = budget === "entry";
  const isLargeBudget = budget === "growth";

  switch (problem) {
    case "visibility":
      return isEstablished || isLargeBudget
        ? "company-website"
        : "business-page";
    case "ecommerce":
      return "online-store";
    case "sales":
      if (isEstablished || isLargeBudget) {
        return "business-management";
      }
      return isStarting || isSmallBudget
        ? "sales-register"
        : "sales-cash-stock";
    case "service":
      return isEstablished ? "customers-and-sales" : "automatic-service";
    default:
      return "company-website";
  }
}

/** A solução que o quiz recomenda para as respostas dadas. */
export function getRecommendedService(
  answers: ConsultationAnswers,
): ConsultationOption {
  return (
    SERVICES_BY_ID.get(getRecommendedServiceId(answers)) ??
    SERVICE_CONSULTATION_SERVICES[0]
  );
}

const OPERIS = PRODUCTS.find((product) => product.id === "operis");

const OPERIS_SHOWCASE: ConsultationShowcase | undefined =
  OPERIS?.screens && OPERIS.cta
    ? {
        kind: "product",
        label: "Já temos pronto pra você",
        name: OPERIS.name,
        description: OPERIS.summary,
        priceNote: OPERIS.priceNote,
        screens: [
          {
            src: OPERIS.screens.desktop,
            alt: OPERIS.screens.alt,
            url: OPERIS.screens.url ?? "dgcomputer.com.br/operis",
          },
        ],
        link: OPERIS.cta,
      }
    : undefined;

const DG_SITE_SCREEN = {
  src: "/clients/dg-computer-site.webp",
  alt: "Página inicial do site da DG Computer, assistência técnica em Manaus",
  url: "dgcomputer.com.br",
  label: "Site",
};

const DG_STORE_SCREEN = {
  src: "/clients/dg-computer-loja.webp",
  alt: "Loja virtual da DG Computer com produtos, filtros e carrinho",
  url: "dgcomputer.com.br/loja",
  label: "Loja virtual",
};

const DG_COMPUTER_SHOWCASE: ConsultationShowcase = {
  kind: "client",
  label: "Exemplo de cliente SyncForge",
  name: "DG Computer",
  description:
    "Site da assistência técnica com loja virtual: o cliente escolhe o produto ou serviço e fecha o pedido pelo WhatsApp.",
  screens: [DG_SITE_SCREEN, DG_STORE_SCREEN],
  link: { label: "Ver o site da DG", href: "https://www.dgcomputer.com.br/" },
};

const DG_COMPUTER_STORE_SHOWCASE: ConsultationShowcase = {
  ...DG_COMPUTER_SHOWCASE,
  description:
    "Loja virtual com busca, filtros e carrinho. O pedido chega pelo WhatsApp da loja.",
  screens: [DG_STORE_SCREEN, DG_SITE_SCREEN],
  link: {
    label: "Ver a loja da DG",
    href: "https://www.dgcomputer.com.br/loja",
  },
};

const MAUCCO_SHOWCASE: ConsultationShowcase = {
  kind: "client",
  label: "Exemplo de cliente SyncForge",
  name: "Maucco",
  description:
    "Página da consultoria ambiental: mostra os serviços e leva o cliente direto pro WhatsApp.",
  screens: [
    {
      src: "/clients/maucco-site.webp",
      alt: "Página da Maucco, consultoria ambiental em Manaus",
      url: "maucco.com.br",
    },
  ],
  link: { label: "Ver a página da Maucco", href: "https://maucco.com.br/" },
};

/** Exemplo mostrado no resultado, por solução. Soluções sem exemplo ficam de fora. */
const SHOWCASES_BY_SERVICE: Record<string, ConsultationShowcase | undefined> = {
  "business-page": MAUCCO_SHOWCASE,
  "company-website": DG_COMPUTER_SHOWCASE,
  "online-store": DG_COMPUTER_STORE_SHOWCASE,
  "sales-register": OPERIS_SHOWCASE,
  "sales-cash-stock": OPERIS_SHOWCASE,
  "business-management": OPERIS_SHOWCASE,
};

/** O produto pronto ou o site de cliente que combina com a solução recomendada. */
export function getConsultationShowcase(
  serviceValue: string,
): ConsultationShowcase | undefined {
  return SHOWCASES_BY_SERVICE[serviceValue];
}

/**
 * Rótulo e resposta de cada pergunta respondida, na ordem do quiz.
 * Devolve `null` se faltar alguma resposta ou se alguma não existir.
 */
export function getConsultationSummary(
  answers: ConsultationAnswers,
): { label: string; value: string }[] | null {
  const summary: { label: string; value: string }[] = [];

  for (const question of SERVICE_CONSULTATION_QUESTIONS) {
    const option = question.options.find(
      (item) => item.value === answers[question.id],
    );

    if (!option) {
      return null;
    }

    summary.push({ label: question.summaryLabel, value: option.label });
  }

  return summary;
}

export const SERVICE_CONSULTATION_COPY = {
  pageTitle: "Consulta de soluções",
  back: "Voltar",
  popularBadge: "Mais escolhida",
  questionProgress: (current: number, total: number) =>
    `Pergunta ${current} de ${total}`,
  loading: {
    progress: "Analisando",
    title: "Analisando suas respostas",
    steps: [
      "Entendendo seu desafio",
      "Avaliando a fase do seu negócio",
      "Escolhendo a solução ideal",
    ],
    /**
     * Uma ilustração por etapa, na mesma ordem de `steps`.
     * Ilustrações do unDraw (undraw.co), de uso comercial livre, na cor da marca.
     */
    illustrations: [
      {
        src: "/illustrations/consulta/entendendo.svg",
        width: 800,
        height: 600,
      },
      {
        src: "/illustrations/consulta/pesquisando.svg",
        width: 880,
        height: 737,
      },
      { src: "/illustrations/consulta/ideia.svg", width: 877, height: 797 },
    ],
    /** Duração da tela de análise em milissegundos. */
    durationMs: 4000,
    reducedMotionDurationMs: 1500,
  },
  result: {
    progress: "Resultado",
    badge: "Sua solução ideal",
    nameLabel: "Seu nome",
    namePlaceholder: "Ex: João Silva",
    phoneLabel: "Seu WhatsApp",
    phonePlaceholder: "(92) 99999-9999",
    submit: "Quero essa solução",
    sending: "Enviando...",
    privacy: "Usamos seus dados só para falar com você sobre esta consulta.",
    restart: "Refazer o teste",
    errors: {
      name: "Informe seu nome.",
      phone: "Informe um WhatsApp com DDD.",
      send: "Não foi possível enviar agora. Tente de novo em instantes.",
      fallback: "Prefere chamar a gente agora?",
      fallbackLink: "Falar no WhatsApp",
    },
  },
  sent: {
    progress: "Enviado",
    title: (name: string) => `Pronto, ${name}!`,
    description:
      "Um especialista da SyncForge vai te chamar no WhatsApp em breve para conversar sobre a sua solução.",
    solutionLabel: "Sua solução",
  },
  whatsapp: {
    greeting: "Olá! Fiz o teste no site da SyncForge.",
    recommendationLabel: "Recomendação",
    closing: "Quero saber mais!",
  },
};
