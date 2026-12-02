import { ButtonLink } from "./components/ui/button";
import { categories } from "./lib/site-map";

export default function NotFound() {
  return (
    <section className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-16 w-full flex flex-col items-center text-center gap-4">
      <span aria-hidden="true" className="material-symbols-outlined text-brand-purple-base text-[48px]">travel_explore</span>
      <h1 className="font-headline-lg text-headline-lg text-brand-purple-deep">Página não encontrada</h1>
      <p className="font-body-md text-body-md text-text-muted max-w-xl">
        Este endereço não existe ou mudou. Use o menu, a busca ou os atalhos abaixo.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <ButtonLink href="/" icon="home">
          Voltar ao início
        </ButtonLink>
        {categories.map((category) => (
          <ButtonLink key={category.href} href={category.href} variant="secondary">
            {category.title}
          </ButtonLink>
        ))}
        <ButtonLink href="/mapa-do-site" variant="secondary">
          Mapa do site
        </ButtonLink>
      </div>
    </section>
  );
}
