import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/*
 * Padrão único de botões do portal (Etapa 7). Regras em docs/botoes.md.
 *
 * Variantes (cor):
 *   primary       ação principal da área (Buscar, Enviar, Ver postos)
 *   secondary     ação alternativa ao lado da principal (Cancelar, Limpar, Fechar)
 *   soft          atalho de destaque leve, roxo-claro (Fale com a Ouvidoria)
 *   tonal         botão dentro de cartão branco (chamada do cartão)
 *   accent        verde institucional, usado só onde o layout original já usava
 *   onDark        sobre faixa roxo-escura
 *   ghost         ação discreta, sem fundo (Limpar filtros)
 *   danger        ação de emergência ou que apaga dados (Ligar 192, Excluir)
 *   dangerGhost   ação que apaga dados, discreta
 *
 * Tamanhos (altura mínima, sempre ≥ 44px em telas de toque):
 *   sm  36px no computador e 44px no celular e tablet; texto 13px
 *   md  44px; texto 15px (padrão)
 *   lg  48px; texto 15px; chamadas principais de seção
 */

export type ButtonVariant = "primary" | "secondary" | "soft" | "tonal" | "accent" | "onDark" | "ghost" | "danger" | "dangerGhost";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg font-label-md font-semibold text-center leading-tight transition-colors cursor-pointer " +
  "disabled:opacity-60 disabled:cursor-not-allowed aria-disabled:opacity-60 aria-disabled:cursor-not-allowed";

const SIZES: Record<ButtonSize, string> = {
  sm: "min-h-9 max-lg:min-h-11 px-3 py-1.5 text-label-sm",
  md: "min-h-11 px-space-md py-2 text-label-md",
  lg: "min-h-12 px-6 py-2 text-label-md",
};

const ICON_SIZES: Record<ButtonSize, string> = { sm: "text-[16px]", md: "text-[18px]", lg: "text-[20px]" };

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-brand-purple-base text-text-on-purple hover:bg-brand-purple-dark shadow-xs",
  secondary: "bg-surface-card text-brand-purple-deep border border-border-subtle hover:bg-brand-purple-soft",
  soft: "bg-brand-purple-soft text-brand-purple-deep hover:bg-brand-purple-base hover:text-text-on-purple",
  tonal: "bg-surface-canvas text-brand-purple-deep hover:bg-brand-purple-base hover:text-text-on-purple shadow-xs",
  accent: "bg-secondary text-on-secondary hover:bg-on-secondary-container",
  onDark: "bg-primary-container text-text-on-purple hover:bg-brand-purple-vivid",
  ghost: "text-brand-purple-base hover:bg-brand-purple-soft",
  danger: "bg-status-emergency text-on-error hover:opacity-90 shadow-xs",
  dangerGhost: "text-status-emergency hover:bg-status-emergency-bg",
};

type StyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Ocupa toda a largura disponível */
  block?: boolean;
  className?: string;
};

/** Classes do padrão, para componentes que já renderizam o próprio <button> ou <a> */
export function buttonClass({ variant = "primary", size = "md", block, className = "" }: StyleOptions = {}) {
  return `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${block ? "w-full" : ""} ${className}`.replace(/\s+/g, " ").trim();
}

type ContentProps = {
  /** Nome do ícone Material Symbols (decorativo) */
  icon?: string;
  /** Posição do ícone: antes (padrão) ou depois do texto, como em "Próxima" */
  iconPosition?: "start" | "end";
  size?: ButtonSize;
  loading?: boolean;
  children?: ReactNode;
};

function ButtonContent({ icon, iconPosition = "start", size = "md", loading, children }: ContentProps) {
  const iconClass = `icon ${ICON_SIZES[size]}`;
  const glyph = loading ? (
    <span aria-hidden="true" className={`${iconClass} animate-spin`}>
      progress_activity
    </span>
  ) : (
    icon && (
      <span aria-hidden="true" className={iconClass}>
        {icon}
      </span>
    )
  );
  return (
    <>
      {iconPosition === "start" && glyph}
      {children}
      {iconPosition === "end" && glyph}
    </>
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & StyleOptions & Omit<ContentProps, "children">;

/** Botão de ação (envia, abre, limpa, apaga). Com `loading`, mostra o carregamento e fica indisponível. */
export function Button({ variant, size = "md", block, icon, iconPosition, loading, className, disabled, children, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass({ variant, size, block, className })}
    >
      <ButtonContent icon={icon} iconPosition={iconPosition} size={size} loading={loading}>
        {children}
      </ButtonContent>
    </button>
  );
}

type ButtonLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & StyleOptions & Omit<ContentProps, "loading"> & { href: string };

/**
 * Link com aparência de botão (leva a outra página, telefone, e-mail ou site).
 * Sites externos abrem em nova aba e o leitor de tela avisa isso.
 */
export function ButtonLink({ href, variant, size = "md", block, icon, iconPosition, className, children, ...props }: ButtonLinkProps) {
  const classes = buttonClass({ variant, size, block, className });
  const content = (
    <ButtonContent icon={icon} iconPosition={iconPosition} size={size}>
      {children}
    </ButtonContent>
  );
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {content}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }
  if (/^(tel:|mailto:|#)/.test(href)) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {content}
    </Link>
  );
}
