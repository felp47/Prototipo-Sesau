import type { ReactNode } from "react";

type PrevencaoHeadingProps = {
  eyebrow: string;
  title: string;
  text: string;
  /** Ação ou selo à direita do título */
  children?: ReactNode;
};

/** Título dos blocos da área de Prevenção */
export function PrevencaoHeading({ eyebrow, title, text, children }: PrevencaoHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="font-label-sm text-label-sm text-text-muted">{eyebrow}</span>
        </div>
        <h2 className="font-headline-lg text-headline-lg text-brand-purple-deep">{title}</h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-1">{text}</p>
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}
