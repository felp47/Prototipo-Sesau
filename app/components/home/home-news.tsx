import Image from "next/image";
import Link from "next/link";
import { highlightNoticiaDengue, highlightNoticiaOdonto, type Highlight } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";
import { HomeSectionHeading } from "./section-heading";

type NewsItem = Pick<Highlight, "tag" | "title" | "text" | "image"> & { href: string; cta: string; tagClassName: string };

const NEWS: NewsItem[] = [
  {
    tag: "Campanha",
    tagClassName: "bg-brand-purple-deep/90 text-white",
    title: "Mutirão de vacinação nos postos bate recorde entre as crianças",
    text: "Com vacinação nos fins de semana, mais pais conseguiram levar os filhos. As crianças ficaram protegidas contra sarampo, pólio e gripe.",
    image: {
      src: "/images/noticia-mutirao-vacinacao.jpg",
      alt: "Enfermeira aplicando vacina no braço de uma criança acompanhada pela mãe em posto de saúde",
      date: "18 de fevereiro de 2025",
      category: "Vacinação",
    },
    cta: "Ler notícia",
    href: "/prevencao/noticias-imunizacao/ultimas-noticias",
  },
  {
    ...highlightNoticiaDengue,
    tagClassName: "bg-status-warning-bg text-status-warning font-semibold",
    cta: "Ver bairros visitados",
    href: "/vigilancia-sanitaria/servicos-veterinarios",
  },
  {
    ...highlightNoticiaOdonto,
    tagClassName: "bg-status-success-bg text-secondary font-semibold",
    cta: "Ver datas e locais",
    href: "/servicos-clinicos/servicos-odontologicos",
  },
];

export function HomeNews() {
  return (
    <section id="noticias" className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-12 lg:py-16 w-full">
      <HomeSectionHeading
        eyebrow="Notícias"
        eyebrowClassName="text-brand-purple-deep"
        title="Notícias e campanhas"
        text="Mutirões, campanhas e avisos de saúde em Camaçari."
        link={{ label: "Ver boletins de saúde", href: "/prevencao/boletins-monitoramento" }}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
        {NEWS.map((item) => (
          <NewsCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}

function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="bg-surface-card rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group">
      <Link href={item.href} className="flex-1 flex flex-col rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-purple-base">
        <div className="relative h-48 w-full overflow-hidden bg-brand-purple-deep">
          {item.image && (
            <Image
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          )}
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-sm text-label-sm backdrop-blur-xs ${item.tagClassName}`}>{item.tag}</span>
        </div>
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-text-muted font-label-sm text-label-sm mb-2">
              <Icon name="calendar_today" className="text-[16px]" />
              <span>{item.image?.date}</span>
              <span>·</span>
              <span>{item.image?.category}</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-brand-purple-base transition-colors leading-snug">{item.title}</h3>
            <p className="font-body-md text-body-md text-text-muted mt-3 line-clamp-3">{item.text}</p>
          </div>
          <div className="mt-6 pt-4 flex items-center gap-1 text-brand-purple-base font-label-md text-label-md font-semibold">
            <span>{item.cta}</span>
            <Icon name="chevron_right" className="text-[18px]" />
          </div>
        </div>
      </Link>
    </article>
  );
}
