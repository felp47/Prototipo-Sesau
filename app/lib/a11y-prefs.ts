/**
 * Preferências de acessibilidade (A+/A- e alto contraste), salvas no navegador.
 * O script A11Y_BOOT_SCRIPT roda no <head> antes da primeira pintura; o
 * PortalProvider lê e altera as mesmas preferências por meio deste módulo.
 */

export type A11yPrefs = { fontScale: number; contrast: boolean };

export const A11Y_STORAGE_KEY = "sesau-a11y";
export const MIN_FONT_SCALE = 0.9;
export const MAX_FONT_SCALE = 1.3;
export const DEFAULT_PREFS: A11yPrefs = { fontScale: 1, contrast: false };

export function normalizePrefs(value: unknown): A11yPrefs {
  const parsed = (value && typeof value === "object" ? value : {}) as Partial<A11yPrefs>;
  const scale = typeof parsed.fontScale === "number" && Number.isFinite(parsed.fontScale) ? parsed.fontScale : 1;
  return {
    fontScale: Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, Math.round(scale * 10) / 10)),
    contrast: parsed.contrast === true,
  };
}

/** Aplica as preferências no <html> */
export function applyPrefs({ fontScale, contrast }: A11yPrefs) {
  const root = document.documentElement;
  root.style.setProperty("--font-scale", String(fontScale));
  root.classList.toggle("a11y-contrast", contrast);
  root.toggleAttribute("data-font-large", fontScale > 1);
}

export const A11Y_BOOT_SCRIPT = `(function(){try{var p=JSON.parse(localStorage.getItem(${JSON.stringify(A11Y_STORAGE_KEY)})||"{}");var s=typeof p.fontScale==="number"&&isFinite(p.fontScale)?Math.min(${MAX_FONT_SCALE},Math.max(${MIN_FONT_SCALE},Math.round(p.fontScale*10)/10)):1;var r=document.documentElement;r.style.setProperty("--font-scale",String(s));if(s>1)r.setAttribute("data-font-large","");if(p.contrast===true)r.classList.add("a11y-contrast")}catch(e){}})()`;

// Pequeno "store" para useSyncExternalStore: o servidor sempre usa o padrão
let current: A11yPrefs | null = null;
const listeners = new Set<() => void>();

function read(): A11yPrefs {
  try {
    return normalizePrefs(JSON.parse(window.localStorage.getItem(A11Y_STORAGE_KEY) ?? "{}"));
  } catch {
    return DEFAULT_PREFS;
  }
}

export function getPrefs(): A11yPrefs {
  if (!current) current = read();
  return current;
}

export function getServerPrefs(): A11yPrefs {
  return DEFAULT_PREFS;
}

export function subscribePrefs(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setPrefs(update: (prefs: A11yPrefs) => A11yPrefs) {
  current = normalizePrefs(update(getPrefs()));
  applyPrefs(current);
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(current));
  } catch {
    /* armazenamento indisponível: preferências valem só nesta visita */
  }
  listeners.forEach((listener) => listener());
}
