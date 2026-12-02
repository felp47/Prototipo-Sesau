import Link from "next/link";
import type { ReactNode } from "react";
import { blockHref } from "../lib/site-map";

type BlockLinkProps = {
  /** id do bloco de conteúdo */
  id: string;
  /** Blocos exibidos na página atual */
  visible: readonly string[];
  className?: string;
  children: ReactNode;
};

/** Link para um bloco: rola até ele quando está na página; senão, abre a página que o exibe */
export function BlockLink({ id, visible, className, children }: BlockLinkProps) {
  return (
    <Link href={visible.includes(id) ? `#${id}` : blockHref(id)} className={className}>
      {children}
    </Link>
  );
}
