"use client";

import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { PRODUCTS } from "@/constants/products";
import { ProductCard, UpcomingProductCard } from "./ProductCard";

const AVAILABLE_PRODUCTS = PRODUCTS.filter((p) => p.status === "available");
const UPCOMING_PRODUCTS = PRODUCTS.filter((p) => p.status === "coming-soon");

export function Products() {
  return (
    <section id="produtos" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Produtos"
          title={
            <>
              Sistemas prontos para{" "}
              <span className="text-[#4d8cff]">facilitar o seu dia a dia</span>
            </>
          }
          description="Além dos projetos sob medida, criamos nossos próprios sistemas para resolver problemas comuns da rotina das empresas."
        />

        <div className="mt-14 space-y-5">
          {AVAILABLE_PRODUCTS.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}

          {UPCOMING_PRODUCTS.map((product) => (
            <Reveal key={product.id} delay={0.12}>
              <UpcomingProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
