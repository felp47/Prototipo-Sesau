"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Altura da parte do cabeçalho que permanece visível durante a rolagem */
function headerOffset(): number {
  const header = document.querySelector(".site-header");
  if (!header) return 185;
  const { position, top } = getComputedStyle(header);
  const hidden = position === "sticky" ? Math.min(0, parseFloat(top) || 0) : 0;
  return header.getBoundingClientRect().height + hidden + 16;
}

function scrollToHash(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - headerOffset(), behavior: "smooth" });
}

/**
 * Rolagem para âncoras (#id) descontando o cabeçalho fixo: ao entrar numa rota
 * com hash e ao clicar em links para a mesma página.
 */
export function HashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!hash) return;
    const timer = window.setTimeout(() => scrollToHash(hash), 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const id = decodeURIComponent(url.hash.slice(1));
      window.setTimeout(() => scrollToHash(id), 60);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
