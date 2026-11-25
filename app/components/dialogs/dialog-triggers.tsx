"use client";

import type { ReactNode } from "react";
import { useDialogs } from "./global-dialogs";

type TriggerProps = { className?: string; children: ReactNode };

/** Abre um documento (pelo id ou pelo título) */
export function DocumentButton({ document, className, children }: TriggerProps & { document: string }) {
  const { openDocument } = useDialogs();
  return (
    <button type="button" className={className} onClick={() => openDocument(document)}>
      {children}
    </button>
  );
}

/** Abre o repositório de boletins, com ou sem filtro de ano */
export function RepositoryButton({ year = "", className, children }: TriggerProps & { year?: string }) {
  const { openRepository } = useDialogs();
  return (
    <button type="button" className={className} onClick={() => openRepository(year)}>
      {children}
    </button>
  );
}

/** Abre os detalhes de uma unidade de saúde */
export function UnitButton({ unit, className, children }: TriggerProps & { unit: string }) {
  const { openUnit } = useDialogs();
  return (
    <button type="button" className={className} onClick={() => openUnit(unit)}>
      {children}
    </button>
  );
}
