import Link from "next/link";
import { OUVIDORIA_HREF } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";
import { HomeSearch } from "./home-search";

/** Destaque da Home: apresentação, busca e contato da secretaria */
export function HomeHero() {
  return (
    <section
      id="inicio-destaque"
      className="relative w-full bg-linear-to-br/srgb from-brand-purple-base via-brand-purple-dark to-brand-purple-deep text-text-on-purple overflow-hidden py-12 lg:py-16 shadow-md"
    >
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-brand-purple-vivid/20 blur-3xl pointer-events-none" />
      <div className="absolute left-1/4 -bottom-24 w-80 h-80 rounded-full bg-secondary-fixed/10 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div className="lg:col-span-8 flex flex-col gap-space-md">
            <div className="inline-flex items-center gap-space-xs self-start px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-primary-fixed font-label-sm text-label-sm">
              <Icon name="volunteer_activism" className="text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }} />
              <span>Sistema Único de Saúde · SESAU Camaçari</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-white tracking-tight leading-tight">Portal da Saúde — SESAU Camaçari</h1>
            <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl">
              Atendimento público humanizado, acesso a serviços e assistência do SUS para todos os munícipes de Camaçari.
            </p>
            <HomeSearch />
          </div>
          <div className="lg:col-span-4">
            <ManagementCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function ManagementCard() {
  return (
    <div className="bg-surface-card/95 backdrop-blur-md rounded-2xl p-6 text-on-surface shadow-xl flex flex-col gap-4">
      <div className="w-12 h-12 rounded-xl bg-brand-purple-soft flex items-center justify-center text-brand-purple-deep">
        <Icon name="account_balance" className="text-[28px]" />
      </div>
      <div>
        <span className="font-label-sm text-label-sm text-text-muted uppercase tracking-wider block">Gabinete da Secretaria</span>
        <h2 className="font-headline-sm text-headline-sm text-brand-purple-deep mt-0.5">Gestão Municipal SESAU</h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-2">
          Responsável: <strong className="text-on-surface font-semibold">Rosângela Oliveira Santos de Almeida</strong>
        </p>
      </div>
      <div className="bg-surface-canvas rounded-xl p-3 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-brand-purple-deep font-label-md text-label-md">
          <Icon name="call" className="text-[20px]" />
          <span className="font-bold">(71) 3621-6824</span>
        </div>
        <div className="flex items-center gap-2 text-text-muted font-label-sm text-label-sm">
          <Icon name="schedule" className="text-[18px]" />
          <span>Segunda a Sexta · 08h às 17h</span>
        </div>
        <div className="flex items-center gap-2 text-text-muted font-label-sm text-label-sm">
          <Icon name="location_on" className="text-[18px]" />
          <span>Centro Administrativo de Camaçari</span>
        </div>
      </div>
      <Link
        className="w-full min-h-11 py-1.5 px-2 rounded-lg bg-brand-purple-soft hover:bg-brand-purple-base hover:text-text-on-purple text-brand-purple-deep font-label-md text-label-md flex items-center justify-center gap-2 transition-all"
        href={OUVIDORIA_HREF}
      >
        <Icon name="contact_support" className="text-[18px]" />
        <span>Canais de Atendimento e Ouvidoria</span>
      </Link>
    </div>
  );
}
