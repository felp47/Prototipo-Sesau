"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { applyPrefs, getPrefs, getServerPrefs, MAX_FONT_SCALE, MIN_FONT_SCALE, setPrefs, subscribePrefs } from "../lib/a11y-prefs";

type Notice = { id: number; message: string };

type PortalContextValue = {
  fontScale: number;
  contrast: boolean;
  canIncrease: boolean;
  canDecrease: boolean;
  increaseFont: () => void;
  decreaseFont: () => void;
  toggleContrast: () => void;
  /** Exibe um aviso não bloqueante (ex.: funcionalidade que depende de integração externa) */
  notify: (message: string) => void;
};

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: ReactNode }) {
  // Preferências salvas no navegador (o servidor sempre usa o padrão)
  const prefs = useSyncExternalStore(subscribePrefs, getPrefs, getServerPrefs);
  const { fontScale, contrast } = prefs;
  const [notice, setNotice] = useState<Notice | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // O script do <head> já aplicou as preferências; em desenvolvimento o React
  // pode limpar o <html> ao remontar, então elas são reaplicadas antes da pintura.
  useLayoutEffect(() => {
    applyPrefs(getPrefs());
  }, []);

  const changeFont = useCallback((step: number) => {
    setPrefs((current) => ({ ...current, fontScale: Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, current.fontScale + step)) }));
    setAnnouncement(`Tamanho do texto: ${Math.round(getPrefs().fontScale * 100)}%`);
  }, []);

  const notify = useCallback((message: string) => {
    if (timer.current) clearTimeout(timer.current);
    setNotice({ id: Date.now(), message });
    timer.current = setTimeout(() => setNotice(null), 7000);
  }, []);

  const value = useMemo<PortalContextValue>(
    () => ({
      fontScale,
      contrast,
      canIncrease: fontScale < MAX_FONT_SCALE,
      canDecrease: fontScale > MIN_FONT_SCALE,
      increaseFont: () => changeFont(0.1),
      decreaseFont: () => changeFont(-0.1),
      toggleContrast: () => {
        setPrefs((current) => ({ ...current, contrast: !current.contrast }));
        setAnnouncement(getPrefs().contrast ? "Alto contraste ativado" : "Alto contraste desativado");
      },
      notify,
    }),
    [fontScale, contrast, notify, changeFont],
  );

  return (
    <PortalContext.Provider value={value}>
      {children}
      <p role="status" className="sr-only">
        {announcement}
      </p>
      <div data-hc="layer" aria-live="polite" role="status" className="fixed bottom-4 right-4 left-4 sm:left-auto z-[200] flex justify-end pointer-events-none">
        {notice && (
          <div
            key={notice.id}
            className="toast-enter pointer-events-auto max-w-md bg-brand-purple-deep text-text-on-purple p-space-md rounded-xl shadow-[0_12px_24px_rgba(74,21,77,0.25)] flex items-start gap-3"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-primary-fixed-dim text-[22px]">info</span>
            <p className="font-label-md text-label-md font-medium flex-1">{notice.message}</p>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-primary-fixed hover:text-white transition-colors"
              aria-label="Fechar aviso"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        )}
      </div>
    </PortalContext.Provider>
  );
}

export function usePortal(): PortalContextValue {
  const context = useContext(PortalContext);
  if (!context) throw new Error("usePortal deve ser usado dentro de <PortalProvider>");
  return context;
}

export const PENDING_INTEGRATION_MESSAGE =
  "Este conteúdo ainda não foi publicado no portal. O documento ou serviço depende de integração com os sistemas da SESAU.";
