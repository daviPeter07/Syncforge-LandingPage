import nextDynamic from "next/dynamic";
import { BackToTop } from "@/components/BackToTop";
import { SiteBackground } from "@/components/SiteBackground";
import {
  MobileWhatsAppSpacer,
  WhatsAppFloating,
} from "@/components/WhatsAppFloating";
import { Hero } from "@/features/Hero";
import { Navbar } from "@/features/Navbar";

export const dynamic = "force-dynamic";

const About = nextDynamic(
  () => import("@/features/About").then((mod) => mod.About),
  { ssr: true },
);
const WhatWeDo = nextDynamic(
  () => import("@/features/WhatWeDo").then((mod) => mod.WhatWeDo),
  { ssr: true },
);
const Products = nextDynamic(
  () => import("@/features/Products").then((mod) => mod.Products),
  { ssr: true },
);
const Clients = nextDynamic(
  () => import("@/features/Clients").then((mod) => mod.Clients),
  { ssr: true },
);
const Team = nextDynamic(
  () => import("@/features/Team").then((mod) => mod.Team),
  {
    ssr: true,
  },
);
const Faq = nextDynamic(() => import("@/features/Faq").then((mod) => mod.Faq), {
  ssr: true,
});
const Contact = nextDynamic(
  () => import("@/features/Contact").then((mod) => mod.Contact),
  { ssr: true },
);
const Footer = nextDynamic(
  () => import("@/features/Footer").then((mod) => mod.Footer),
  { ssr: true },
);

export default function HomePage() {
  return (
    <>
      <SiteBackground />
      <Navbar />

      <main className="relative">
        <Hero />
        <About />
        <WhatWeDo />
        <Products />
        <Team />
        <Clients />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <MobileWhatsAppSpacer />
      {/* No desktop o "voltar ao topo" fica acima do botão do WhatsApp; no celular, a barra basta. */}
      <BackToTop className="bottom-24 max-md:hidden" />
      <WhatsAppFloating />
    </>
  );
}
