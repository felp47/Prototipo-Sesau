"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { PREFEITURA_URL } from "../../lib/site-map";
import { useSession } from "../../lib/data-hooks";
import { usePortal } from "../portal-provider";
import { openVLibras } from "../vlibras";
import { SearchBox } from "../search/search-box";
import { DesktopNav } from "./desktop-nav";
import { MobileNav } from "./mobile-nav";

const CONTAINER = "max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop";
const A11Y_BUTTON = "px-space-xs max-lg:h-10 max-lg:min-w-9 hover:text-primary-fixed transition-colors";

/**
 * Header global do portal — reprodução do header da Home exportada do Stitch
 * (telas/portal_da_sa_de_sesau_cama_ari_home). Único header para todas as rotas.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const { increaseFont, decreaseFont, canIncrease, canDecrease, toggleContrast, contrast, notify } = usePortal();
  const { perfil } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(153);
  const navRow = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const dismissMobile = useCallback(() => {
    setMobileOpen(false);
    menuButton.current?.focus();
  }, []);

  // Toque fora do menu fecha; enquanto aberto, a página de trás não rola
  useEffect(() => {
    if (!mobileOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(width >= 64rem)");
    function onPointerDown(event: PointerEvent) {
      if (!navRow.current?.contains(event.target as Node)) setMobileOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", closeMobile);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", closeMobile);
    };
  }, [mobileOpen, closeMobile]);

  function toggleMobile() {
    setMenuTop(Math.round(navRow.current?.getBoundingClientRect().bottom ?? 153));
    setMobileOpen((value) => !value);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="site-header sticky -top-[105px] lg:fixed lg:top-0 lg:left-0 lg:right-0 z-50 bg-surface-card shadow-[0_2px_12px_rgba(74,21,77,0.06)]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-[60] focus:bg-surface-card focus:text-brand-purple-deep focus:px-3 focus:py-2 focus:rounded-lg focus:shadow-md font-label-md text-label-md"
      >
        Pular para o conteúdo
      </a>

      {/* Barra de acessibilidade */}
      <div className="focus-on-dark bg-brand-purple-deep text-text-on-purple">
        <div className={`${CONTAINER} h-10 flex items-center justify-between font-label-sm text-label-sm`}>
          <div className="flex items-center gap-space-xs sm:gap-space-md">
            <span className="flex items-center gap-space-xs font-semibold">
              <span aria-hidden="true" className="material-symbols-outlined text-[17px]">accessibility_new</span>
              <span className="hidden sm:inline">Acessibilidade</span>
            </span>
            <div className="flex items-center max-sm:gap-0 gap-space-xs">
              <button className={`${A11Y_BUTTON} font-bold`} title="Aumentar o tamanho do texto" type="button" aria-disabled={!canIncrease} onClick={increaseFont}>
                A+<span className="sr-only"> aumentar o tamanho do texto</span>
              </button>
              <button className={`${A11Y_BUTTON} font-bold`} title="Diminuir o tamanho do texto" type="button" aria-disabled={!canDecrease} onClick={decreaseFont}>
                A-<span className="sr-only"> diminuir o tamanho do texto</span>
              </button>
              <button
                className={`${A11Y_BUTTON} flex items-center gap-0.5`}
                title="Ativar ou desativar o alto contraste"
                type="button"
                aria-pressed={contrast}
                onClick={toggleContrast}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">contrast</span>
                Contraste
              </button>
              <button
                className={`${A11Y_BUTTON} flex items-center gap-0.5`}
                title="Abrir o tradutor de Libras (VLibras)"
                type="button"
                onClick={() => {
                  const result = openVLibras();
                  if (result === "loading") notify("O tradutor de Libras ainda está carregando. Tente de novo em alguns segundos.");
                  if (result === "error") notify("Não foi possível abrir o tradutor de Libras agora. Verifique sua internet e tente de novo.");
                }}
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">sign_language</span>
                Libras
              </button>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-space-md">
            <a
              className="flex items-center gap-space-xs hover:text-primary-fixed transition-colors font-semibold"
              href={PREFEITURA_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              Portal da Prefeitura de Camaçari
              <span aria-hidden="true" className="material-symbols-outlined text-[15px]">open_in_new</span>
            </a>
          </div>
        </div>
      </div>

      {/* Identidade + busca + conta */}
      <div className="bg-surface-card border-b border-border-subtle">
        <div className={`${CONTAINER} h-16 lg:h-20 flex items-center justify-between gap-space-sm sm:gap-space-md`}>
          <Link href="/" className="flex items-center gap-space-sm sm:gap-space-md min-w-0">
            <div className="flex items-center gap-space-sm shrink-0">
              <Image
                src="/images/logo-sesau-camacari.png"
                alt="Prefeitura de Camaçari"
                width={960}
                height={337}
                loading="eager"
                sizes="160px"
                className="h-auto w-28 min-[360px]:w-32 sm:h-12 sm:w-auto lg:h-14"
              />
              <div className="h-10 w-[2px] bg-border-subtle hidden sm:block" />
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-headline-sm text-headline-sm text-brand-purple-deep leading-tight max-sm:text-[13px] max-sm:leading-4 min-[400px]:max-sm:text-[15px] min-[400px]:max-sm:leading-[18px] sm:truncate">Secretaria Municipal da Saúde</span>
              <span className="hidden sm:block font-label-sm text-label-sm text-text-muted truncate">Camaçari · Bahia · SUS - Sistema Único de Saúde</span>
              <span className="sr-only">(página inicial)</span>
            </div>
          </Link>
          <div className="flex items-center gap-space-md shrink-0">
            <SearchBox className="relative hidden lg:block w-56 xl:w-72" />
            <Link
              href="/minha-conta"
              aria-current={pathname === "/minha-conta" ? "page" : undefined}
              aria-label={perfil ? `Minha Conta: ${perfil.nome.split(" ")[0]}` : "Minha Conta"}
              className="h-11 px-space-sm sm:px-space-md rounded-lg bg-brand-purple-soft hover:bg-brand-purple-base hover:text-text-on-purple text-brand-purple-deep font-label-md text-label-md flex items-center gap-space-xs transition-all border border-border-subtle"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">account_circle</span>
              <span className="hidden sm:inline">{perfil ? `Olá, ${perfil.nome.split(" ")[0]}` : "Minha Conta"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Navegação global */}
      <div ref={navRow} className="relative bg-surface-card shadow-[0_4px_10px_-2px_rgba(74,21,77,0.04)]">
        <div className={`${CONTAINER} h-12 flex items-center justify-between`}>
          <DesktopNav className="hidden lg:flex" />
          <button
            type="button"
            ref={menuButton}
            className="lg:hidden px-space-md h-11 rounded-lg font-label-md text-label-md text-on-surface-variant hover:bg-brand-purple-soft hover:text-brand-purple-deep transition-all flex items-center gap-1 whitespace-nowrap -ml-space-md"
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            onClick={toggleMobile}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[22px]">{mobileOpen ? "close" : "menu"}</span>
            Menu
          </button>
          <div className="flex items-center gap-space-xs shrink-0">
            <Link
              href="/busca"
              aria-label="Buscar no portal"
              className="lg:hidden w-11 h-11 rounded-lg text-brand-purple-deep hover:bg-brand-purple-soft flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                search
              </span>
            </Link>
            <Link
              className="px-space-sm py-1.5 max-lg:min-h-10 rounded-full bg-status-emergency-bg border border-error/20 text-status-emergency font-label-sm text-label-sm font-bold flex items-center gap-1 hover:bg-status-emergency hover:text-on-error transition-all"
              href="/upa-24h"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">emergency</span>
              {/* Com texto ampliado, "Plantão" fica só para leitores de tela onde falta espaço */}
              <span>
                <span className="upa-prefix">Plantão </span>UPA 24h
              </span>
            </Link>
          </div>
        </div>
        <MobileNav id="menu-mobile" open={mobileOpen} top={menuTop} onClose={closeMobile} onDismiss={dismissMobile} />
      </div>
    </header>
  );
}
