"use client";

import { useInView } from "motion/react";
import { type RefObject, useEffect, useSyncExternalStore } from "react";

// Quantos blocos de CTA pedem agora para o botão flutuante sair da frente.
let hiders = 0;
const listeners = new Set<() => void>();

function change(delta: number) {
  hiders += delta;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** true enquanto algum bloco de CTA marcado estiver na tela. */
export function useFloatingWhatsAppHidden() {
  return useSyncExternalStore(
    subscribe,
    () => hiders > 0,
    () => false,
  );
}

/** Esconde o botão flutuante enquanto o elemento estiver visível. */
export function useHideFloatingWhatsApp(ref: RefObject<Element | null>) {
  const inView = useInView(ref, { amount: 0.2 });

  useEffect(() => {
    if (!inView) return;
    change(1);
    return () => change(-1);
  }, [inView]);
}
