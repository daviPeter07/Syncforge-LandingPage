import type { AboutChatMessage, AboutLink } from "@/types/about";

export const ABOUT_TITLE = "A tecnologia trabalhando a favor do seu negócio.";

export const ABOUT_SUMMARY =
  "Somos uma software house do Coroado, em Manaus. Explicamos tudo sem tecniquês.";

/** Diferenciais exibidos com check, entre o texto e os CTAs. */
export const ABOUT_HIGHLIGHTS = [
  "Preço e prazo combinados antes de começar",
  "Pagamento por etapas",
  "Suporte depois da entrega",
  "Você conversa direto com quem desenvolve",
];

/** Frase de fechamento, entre os diferenciais e os CTAs. */
export const ABOUT_TAGLINE = "Feito com você, do primeiro papo à entrega.";

/** Botão principal: abre o WhatsApp (origem "sobre"). */
export const ABOUT_WHATSAPP_LABEL = "Conversar no WhatsApp";

export const ABOUT_SECONDARY_LINK: AboutLink = {
  label: "Prefiro responder umas perguntas",
  href: "/consulta",
};

// Conversa ilustrativa. As respostas vêm do FAQ (constants/faq.ts) e não repetem
// os diferenciais, que já aparecem ao lado do celular.
export const ABOUT_CHAT = {
  name: "SyncForge",
  status: "online",
  placeholder: "Escreva sua mensagem",
  messages: [
    {
      from: "client",
      text: "Oi! Não entendo nada de tecnologia. Vocês conseguem me ajudar?",
    },
    {
      from: "syncforge",
      text: "Conseguimos! Você explica o seu negócio do seu jeito e a gente transforma isso em sistema ou site.",
    },
    { from: "client", text: "Dá para começar com algo simples?" },
    {
      from: "syncforge",
      text: "Dá sim. Começamos pelo essencial, e o sistema cresce junto com o seu negócio.",
    },
    { from: "client", text: "E quanto tempo leva?" },
    {
      from: "syncforge",
      text: "Depende do tamanho. Muitas vezes dá para usar uma primeira versão antes de tudo ficar pronto.",
    },
  ] satisfies AboutChatMessage[],
};
