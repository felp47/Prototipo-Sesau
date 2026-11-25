"use client";

import { useId, useState, type ReactNode } from "react";
import { Icon } from "./ui/material-icon";

type GuideCardProps = {
  eyebrow: string;
  title: string;
  /** Links do guia */
  children: ReactNode;
};

/**
 * Cartão "Guia de ..." da coluna lateral. Em telas menores que 1024px, onde ele
 * vem antes do conteúdo, abre e fecha por um botão; no computador fica sempre aberto.
 */
export function GuideCard({ eyebrow, title, children }: GuideCardProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="bg-surface-card p-space-md rounded-xl shadow-md">
      <div className={`flex items-center justify-between gap-2 lg:block lg:pb-3 lg:mb-3 ${open ? "pb-3 mb-3" : ""}`}>
        <div className="min-w-0">
          <span className="font-label-sm text-label-sm uppercase font-bold text-brand-purple-base tracking-wider">{eyebrow}</span>
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep mt-1">{title}</h3>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${open ? "Recolher" : "Abrir"} ${title}`}
          className="lg:hidden w-11 h-11 shrink-0 rounded-lg bg-brand-purple-soft text-brand-purple-deep flex items-center justify-center"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name="expand_more" className={`text-[24px] transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <div id={panelId} className={open ? "" : "max-lg:hidden"}>
        {children}
      </div>
    </div>
  );
}
