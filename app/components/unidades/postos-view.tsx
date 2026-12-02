import { Icon } from "../ui/material-icon";
import { Suspense } from "react";
import { UnitsFinder, UnitsFinderFromUrl } from "./units-finder";

/** Tela "Postos de Saúde" */
export function PostosView() {
  return (
    <div className="flex flex-col w-full bg-[#fbf7fa] text-slate-800 leading-normal">
      <section className="w-full bg-surface-bright py-6 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-purple-soft text-brand-purple-dark text-label-sm font-label-sm font-semibold">
              <Icon name="health_and_safety" className="text-base text-brand-purple-base" /> Postos de saúde · SUS Camaçari
            </span>
          </div>
        </div>
      </section>
      <section className="w-full px-6 lg:px-12 pb-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-purple-100/80 pb-6">
          <div>
            <h1 className="text-headline-lg font-headline-lg text-on-surface tracking-tight">Postos de saúde</h1>
            <p className="text-body-md font-body-md text-text-muted mt-1">Encontre o posto de saúde mais perto de você.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-purple-soft text-brand-purple-dark text-label-sm font-semibold">
              <Icon name="location_on" className="text-base text-brand-purple-base" />
              Postos de saúde de Camaçari
            </span>
          </div>
        </div>
      </section>
      {/* A versão sem filtro é a que vai no HTML pronto; no navegador, a lista lê o ?q= da busca */}
      <Suspense fallback={<UnitsFinder />}>
        <UnitsFinderFromUrl />
      </Suspense>
    </div>
  );
}
