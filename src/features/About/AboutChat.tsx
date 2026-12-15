"use client";

import { SendHorizontal } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PhoneFrame } from "@/components/DeviceMockups";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { ABOUT_CHAT } from "@/constants/about";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/utils";

const CLIENT_DELAY = 900;
const TYPING_DELAY = 1300;
const MOBILE_MESSAGES = 4;

/**
 * Celular com uma conversa no estilo WhatsApp. As mensagens aparecem uma a uma
 * quando a seção entra na tela (uma vez só); com movimento reduzido, aparecem todas.
 */
export function AboutChat({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  // No celular a conversa para na 4ª mensagem, para o aparelho ficar mais curto.
  const isMobile = useIsMobile();
  const messages = isMobile
    ? ABOUT_CHAT.messages.slice(0, MOBILE_MESSAGES)
    : ABOUT_CHAT.messages;
  const total = messages.length;
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setShown(total);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];
    let elapsed = 400;
    messages.forEach((message, i) => {
      if (message.from === "syncforge") {
        timers.push(setTimeout(() => setTyping(true), elapsed));
        elapsed += TYPING_DELAY;
      } else {
        elapsed += CLIENT_DELAY;
      }
      timers.push(
        setTimeout(() => {
          setTyping(false);
          setShown(i + 1);
        }, elapsed),
      );
    });

    return () => timers.forEach(clearTimeout);
  }, [inView, reduceMotion, total, messages]);

  return (
    <div ref={ref} className={className}>
      <PhoneFrame
        className="mx-auto w-[290px] sm:w-[310px]"
        screenClassName="flex h-[500px] flex-col bg-[#eef2fa] sm:h-[630px]"
      >
        {/* Cabeçalho da conversa */}
        <div className="flex items-center gap-3 bg-[#1638b8] px-4 pt-7 pb-3 text-white">
          <span className="flex size-9 items-center justify-center rounded-full bg-white">
            <Image src="/syncforge.svg" alt="" width={22} height={22} />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">{ABOUT_CHAT.name}</p>
            <p className="flex items-center gap-1 text-xs text-white/75">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {ABOUT_CHAT.status}
            </p>
          </div>
        </div>

        {/* Mensagens: as mais novas ficam embaixo, como num app de conversa */}
        <div
          role="log"
          aria-label="Exemplo de conversa com a SyncForge"
          className="flex flex-1 flex-col justify-end gap-2 overflow-hidden px-3 py-4"
        >
          <AnimatePresence initial={false}>
            {messages.slice(0, shown).map((message) => (
              <motion.p
                key={message.text}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={cn(
                  "max-w-[82%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug shadow-sm",
                  message.from === "client"
                    ? "self-end rounded-br-md bg-[#2459f5] text-white"
                    : "self-start rounded-bl-md bg-white text-neutral-800",
                )}
              >
                {message.text}
              </motion.p>
            ))}
            {typing ? (
              <motion.div
                key="typing"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-white px-3.5 py-3 shadow-sm"
                aria-hidden
              >
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    className="size-1.5 rounded-full bg-neutral-400"
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: dot * 0.15,
                    }}
                  />
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* A barra de digitar leva para o WhatsApp de verdade */}
        <WhatsAppLink
          origin="sobre"
          aria-label="Escrever para a SyncForge no WhatsApp"
          className="group m-2 mt-0 flex items-center gap-2 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-sm text-neutral-400 shadow-sm transition-colors hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d8cff]"
        >
          <span className="flex-1">{ABOUT_CHAT.placeholder}</span>
          <span className="flex size-9 items-center justify-center rounded-full bg-[#2459f5] text-white transition-transform group-hover:scale-105">
            <SendHorizontal className="size-4" />
          </span>
        </WhatsAppLink>
      </PhoneFrame>
    </div>
  );
}
