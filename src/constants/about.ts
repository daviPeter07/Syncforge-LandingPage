import { CONTACT_WHATSAPP_HREF } from "@/constants/contact";
import type { AboutChatMessage, AboutLink } from "@/types/about";

export const ABOUT_TITLE = "A tecnologia trabalhando a favor do seu negócio.";

export const ABOUT_SUMMARY =
  "Somos uma software house do Coroado, em Manaus. Você conversa direto com quem desenvolve, sem tecniquês.";

export const ABOUT_PRIMARY_LINK: AboutLink = {
  label: "Conversar no WhatsApp",
  href: CONTACT_WHATSAPP_HREF,
};

export const ABOUT_SECONDARY_LINK: AboutLink = {
  label: "Prefiro responder umas perguntas",
  href: "/consulta",
};

// Conversa ilustrativa: mostra como é falar com a SyncForge e carrega as promessas
// (preço e prazo antes, pagamento por etapas, suporte depois) sem parágrafos.
export const ABOUT_CHAT = {
  name: "SyncForge",
  status: "online",
  placeholder: "Escreva sua mensagem",
  messages: [
    {
      from: "client",
      text: "Oi! Tenho uma loja e controlo tudo no caderno. Vocês ajudam?",
    },
    {
      from: "syncforge",
      text: "Ajudamos! Conta como é a sua rotina que a gente monta a solução com você.",
    },
    { from: "client", text: "E quanto custa?" },
    {
      from: "syncforge",
      text: "Preço e prazo ficam combinados antes de começar. E dá para pagar por etapas.",
    },
    { from: "client", text: "E se der problema depois?" },
    {
      from: "syncforge",
      text: "A gente continua por perto, com suporte depois da entrega.",
    },
  ] satisfies AboutChatMessage[],
};
