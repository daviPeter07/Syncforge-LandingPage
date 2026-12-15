import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/utils";

interface ScreenProps {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
}

/** Janela de navegador com a tela de um sistema. */
export function BrowserMockup({
  src,
  alt,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  url,
  className,
}: ScreenProps & { url?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)] dark:border-white/10 dark:shadow-[0_24px_70px_rgba(0,0,0,0.5)]",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-black/5 bg-neutral-100 px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        {url ? (
          <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-[10px] text-neutral-500">
            {url}
          </span>
        ) : null}
      </div>
      <div className="relative aspect-[1600/933] bg-white">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Moldura de celular; a tela recebe qualquer conteúdo. */
export function PhoneFrame({
  children,
  className,
  screenClassName,
}: {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[2rem] bg-neutral-900 p-[5px] shadow-[0_24px_50px_rgba(15,23,42,0.35)] ring-1 ring-white/15",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.7rem] bg-white",
          screenClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Celular com a tela de um sistema (a imagem já traz a ilha da câmera). */
export function PhoneMockup({
  src,
  alt,
  sizes = "200px",
  className,
}: ScreenProps) {
  return (
    // Mockup pequeno: cantos menores, senão a moldura vira uma pílula.
    <PhoneFrame
      className={cn(
        "rounded-[13px] p-[3px] sm:rounded-[17px] sm:p-1",
        className,
      )}
      screenClassName="aspect-[414/894] rounded-[10px] sm:rounded-[13px]"
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </PhoneFrame>
  );
}

/** Computador com o celular sobreposto no canto, mostrando o mesmo sistema nos dois. */
export function DeviceShowcase({
  desktop,
  mobile,
  alt,
  url,
  sizes,
  className,
}: {
  desktop: string;
  mobile?: string;
  alt: string;
  url?: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative",
        mobile && "pr-[13%] pb-[10%] sm:pr-[10%] sm:pb-[9%]",
        className,
      )}
    >
      <BrowserMockup src={desktop} alt={alt} url={url} sizes={sizes} />
      {mobile ? (
        <PhoneMockup
          src={mobile}
          alt=""
          className="absolute right-0 bottom-0 w-[27%] sm:w-[23%]"
        />
      ) : null}
    </div>
  );
}
