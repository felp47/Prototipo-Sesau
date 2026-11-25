import type { CSSProperties } from "react";

type IconProps = {
  /** Nome do ícone na fonte Material Symbols */
  name: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Ícone decorativo. Usa a classe .icon (globals.css), que respeita o tamanho
 * informado em className (ex.: text-[18px]).
 */
export function Icon({ name, className = "", style }: IconProps) {
  return (
    <span className={`icon ${className}`.trim()} style={style} aria-hidden="true">
      {name}
    </span>
  );
}
