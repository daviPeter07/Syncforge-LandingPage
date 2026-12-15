import { Blocks, Store } from "lucide-react";
import { buildWhatsAppHref } from "@/constants/contact";
import type { ProductItem, ProductStatus } from "@/types/products";

export const PRODUCT_STATUS_LABELS: Record<ProductStatus, string> = {
  available: "Disponível",
  "coming-soon": "Em breve",
};

// Produtos disponíveis aparecem em destaque; os "em breve" ficam numa faixa compacta abaixo.
export const PRODUCTS: ProductItem[] = [
  {
    id: "operis",
    name: "Operis",
    category: "Sistema de gestão",
    status: "available",
    summary:
      "Registre a venda e o Operis baixa o estoque, gera as parcelas do crediário e mostra quem está em atraso. Vendas, estoque e financeiro num sistema só, no computador ou no celular, sem instalar nada.",
    tags: [
      "Vendas no PIX, cartão e crediário",
      "Estoque que se atualiza sozinho",
      "Contas a pagar e a receber",
      "Cupom na impressora térmica",
    ],
    icon: Store,
    screens: {
      desktop: "/products/operis-desktop.webp",
      mobile: "/products/operis-mobile.webp",
      alt: "Painel do Operis com vendas, lucro, contas a receber e contas a pagar do mês",
      url: "dgcomputer.com.br/operis",
    },
    priceNote: "A partir de R$ 30 por mês",
    cta: {
      label: "Conhecer o Operis",
      href: "https://www.dgcomputer.com.br/operis/",
    },
  },
  {
    id: "sigem",
    name: "SIGEM",
    category: "Gestão empresarial (ERP)",
    status: "coming-soon",
    summary:
      "Um sistema de gestão mais completo para pequenas e médias empresas, com lançamento previsto para 2027.",
    tags: [],
    icon: Blocks,
    cta: {
      label: "Quero ser avisado",
      href: buildWhatsAppHref(
        "Olá, vim pelo site da SyncForge e quero ser avisado quando o SIGEM for lançado.",
      ),
    },
  },
];
