import type { TeamMember } from "@/types/team";

export const TEAM_HEADING = {
  eyebrow: "Equipe",
  title: "Quem está por trás da SyncForge",
  description:
    "Conheça quem está à frente da SyncForge, cuidando da visão, das decisões e da transformação das ideias em algo que realmente funciona.",
};

/** Texto acima dos cards: o time ainda vai crescer. */
export const TEAM_GROWTH_NOTE = "Nossa equipe para 2027";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Davi Peterson",
    role: "Founder e Desenvolvedor",
    bio: "Comanda a direção da SyncForge, define prioridades com visão de negócio e transforma requisitos em entregas claras, funcionais e alinhadas ao que realmente importa para o projeto.",
    image: "/team/davi-peterson.jpg",
    socials: [
      { type: "linkedin", url: "https://www.linkedin.com/in/davipeterson/" },
      { type: "website", url: "https://davi-peterson.vercel.app" },
    ],
  },
  /*   {
    name: "William Breno",
    role: "Desenvolvedor WEB",
    bio: "Cria soluções digitais modernas com foco em performance e experiência",
    image: "/team/william-breno.jpeg",
    socials: [
      {
        type: "linkedin",
        url: "https://www.linkedin.com/in/william-breno-989401366/",
      },
      { type: "github", url: "https://github.com/willsx69" },
    ],
  }, */
  /* {
    name: "Gabriel Moreira",
    role: "Desenvolvedor",
    bio: "Traduzo visões de negócio em ferramentas digitais potentes que elevam o patamar tecnológico da sua empresa",
    image: "/team/gabriel-moreira.jpeg",
    socials: [
      {
        type: "website",
        url: "https://portf-lio-bice-xi.vercel.app/",
      },
      {
        type: "instagram",
        url: "https://www.instagram.com/sugiiartz?igsh=eGdxaDhzZjhkZjRq",
      },
      {
        type: "linkedin",
        url: "https://www.linkedin.com/in/gabriel-moreira-624971257?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  }, */
  /*   {
    name: "Ronaldy Baia",
    role: "Gestor de projetos ",
    bio: "Planeja, executa e monitora projetos, garantindo que os objetivos e meta sejam atingidos no prazo",
    image: "/team/ronaldy-baia.jpg",
    socials: [
      {
        type: "linkedin",
        url: "https://www.linkedin.com/in/ronaldy-souza",
      },
    ],
  }, */
];
