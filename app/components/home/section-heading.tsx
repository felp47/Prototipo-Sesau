import Link from "next/link";
import { Icon } from "../ui/material-icon";

type HomeSectionHeadingProps = {
  eyebrow: string;
  eyebrowClassName: string;
  title: string;
  text: string;
  link: { label: string; href: string };
};

/** Título de seção da Home, com link de "ver mais" */
export function HomeSectionHeading({ eyebrow, eyebrowClassName, title, text, link }: HomeSectionHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
      <div>
        <span className={`font-label-sm text-label-sm font-bold uppercase tracking-wider block ${eyebrowClassName}`}>{eyebrow}</span>
        <h2 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-brand-purple-deep mt-1">{title}</h2>
        <p className="font-body-md text-body-md text-text-muted mt-1">{text}</p>
      </div>
      <Link className="inline-flex items-center gap-1 max-lg:min-h-11 text-brand-purple-base hover:text-brand-purple-dark font-label-md text-label-md font-semibold" href={link.href}>
        <span>{link.label}</span>
        <Icon name="arrow_forward" className="text-[18px]" />
      </Link>
    </div>
  );
}
