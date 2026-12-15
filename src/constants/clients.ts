import { Zap } from "lucide-react";
import type { Testimonial } from "@/types/clients";

/** Total de clientes atendidos, informado pela SyncForge (vai além dos depoimentos). */
export const CLIENTS_COUNT_LABEL = "+10";

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Dg Computer",
    role: "Assistência técnica e loja de informática",
    company: "Dg Computer",
    service: "Sistema de gestão",
    highlight: "Hoje temos compras, vendas, finanças e equipe mais organizadas",
    featured: true,
    website: "https://www.dgcomputer.com.br/",
    message:
      "Ficamos muito satisfeitos com o resultado. Hoje temos compras, vendas, finanças e equipe mais organizadas, o que facilitou muito a gestão da empresa.",
    avatar: "/company/dg-logo.jpg",
  },
  {
    name: "Ideiagen",
    role: "Startup de IA e soluções digitais",
    company: "Ideiagen",
    service: "App, dashboard e site",
    website: "https://www.ideiagen.com.br/",
    message:
      "Gostamos muito do resultado. O aplicativo, o dashboard e o site ficaram bem integrados e facilitaram tanto o acompanhamento dos dados quanto a evolução do projeto.",
    avatar: "/company/logo-ideiagen.png",
  },
  {
    name: "Viviane Conde",
    role: "Revendedora de produtos",
    company: "Viviane Conde",
    service: "Site",
    website: "https://espacodavivi.com.br/",
    message:
      "Hoje eu consigo atender com mais calma e passar mais confiança para as clientes. Minha presença digital ficou mais profissional e coerente com meu trabalho.",
    avatar: "/company/viviane.png",
  },
  {
    name: "Spaay",
    role: "SaaS para restaurantes",
    company: "Spaay",
    service: "Sistema de pedidos",
    website: "https://spaay.com.br/",
    message:
      "O resultado superou nossas expectativas. Agora os restaurantes conseguem acompanhar e organizar seus pedidos de forma muito mais simples no dia a dia.",
    icon: Zap,
    iconClass: "text-orange-600",
  },
  {
    name: "Maucco",
    role: "Consultoria e assessoria ambiental",
    company: "Maucco",
    service: "Site",
    website: "https://maucco.com.br/",
    message:
      "A empresa realizou um trabalho assertivo mas quero registrar que o atendimento foi o diferencial pois ao entender as demandas eles conseguiram desenvolver a uma boa solução.",
    avatar: "/company/logo-maucco2.png",
    avatarPosition: "top",
  },
  {
    name: "Residuum",
    role: "Tecnologia para reciclagem",
    company: "Residuum",
    service: "Consultoria",
    highlight: "Ter alguém experiente orientando fez toda a diferença",
    featured: true,
    website: "https://www.instagram.com/residuum.br/",
    message:
      "Nossos estagiários tinham pela frente um sistema de reciclagem com pontos e recompensas, e ter alguém experiente orientando fez toda a diferença. O time ganhou segurança, o planejamento ficou claro e o projeto andou do começo ao fim.",
    avatar: "/company/residuum.jpg",
  },
  {
    name: "UAPÉ",
    role: "Empresa de tecnologia",
    company: "UAPÉ",
    service: "Sistema financeiro",
    highlight:
      "Cada unidade cuida das próprias contas e nós vemos tudo junto, num lugar só",
    featured: true,
    // Link para o sistema que a SyncForge desenvolveu (CashPoint), não para o site institucional.
    website: "https://cash.uape.com.br/",
    message:
      "Precisávamos sair das planilhas para controlar o caixa de escritórios de advocacia com várias unidades. Com o CashPoint, cada unidade cuida das próprias contas e nós vemos tudo junto, num lugar só.",
    avatar: "/company/uape.png",
  },
  {
    name: "Solasstec",
    role: "Fábrica de software",
    company: "Solasstec",
    service: "Reforço de equipe",
    website: "https://solasstec.com.br/",
    message:
      "Projeto grande, com muitas partes para entregar ao mesmo tempo. O pessoal entrou no nosso ritmo logo nas primeiras semanas e cuidou de cada entrega com atenção. Foi uma parceria muito boa.",
    avatar: "/company/solasstec.png",
  },
  {
    name: "TwoBrains Technology",
    role: "Software, nuvem e IA",
    company: "TwoBrains Technology",
    service: "Aplicativo",
    website: "https://twobrainstechnology.com/pt",
    message:
      "Tínhamos a ideia do ContaCloud bem definida e faltava quem tirasse o app do papel. A agilidade e a comunicação durante todo o projeto chamaram atenção, e o app ficou simples para as contabilidades usarem no dia a dia.",
    avatar: "/company/twobrains.png",
  },
];

export const AVATAR_URLS: string[] = [
  "/company/dg-logo.jpg",
  "/company/viviane.png",
  "/company/logo-maucco2.png",
  "/company/logo-ideiagen.png",
  "/company/residuum.jpg",
  "/company/uape.png",
  "/company/solasstec.png",
  "/company/twobrains.png",
];
