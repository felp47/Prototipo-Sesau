"use client";

import { useState, type FormEvent } from "react";
import { normalize } from "../../lib/site-map";
import { enderecoCompleto, textoDeBusca, UNIDADES, type Unidade } from "../../lib/unidades";
import { UnitButton } from "../dialogs/dialog-triggers";
import { MapSearchLink } from "../map-search-link";
import { Icon } from "../ui/material-icon";
import { PendingValue } from "../ui/pending-value";

const SEARCH_TEXT = new Map(UNIDADES.map((unidade) => [unidade.cnes, textoDeBusca(unidade)]));

const DOCUMENTS = [
  { icon: "credit_card", title: "Cartão SUS", text: "Físico ou digital" },
  { icon: "badge", title: "Documento", text: "Com foto (RG/CNH)" },
  { icon: "home_pin", title: "Residência", text: "Comprovante atual" },
];

const CARD = "bg-surface-card rounded-xl shadow-xs border border-purple-100/60";
const FIELD = "w-full h-12 rounded-lg bg-surface-canvas text-on-surface text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-purple-base transition-all";

/** Busca de postos de saúde: filtros e lista de unidades */
export function UnitsFinder() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("todos");
  const [applied, setApplied] = useState({ query: "", region: "todos" });

  const term = normalize(applied.query);
  const results = UNIDADES.filter(
    (unit) => (term === "" || SEARCH_TEXT.get(unit.cnes)?.includes(term)) && (applied.region === "todos" || unit.regiao === applied.region),
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setApplied({ query, region });
  }

  function reset() {
    setQuery("");
    setRegion("todos");
    setApplied({ query: "", region: "todos" });
  }

  return (
    <>
      <section className="w-full px-6 lg:px-12 pb-8">
        <div className={`max-w-7xl mx-auto p-5 md:p-6 ${CARD}`}>
          <form className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end" id="search-form" onSubmit={submit}>
            <div className="md:col-span-12 lg:col-span-5 xl:col-span-6 flex flex-col space-y-1.5">
              <label className="text-label-sm font-semibold text-brand-purple-deep" htmlFor="input-bairro">
                Buscar por bairro ou localidade
              </label>
              <div className="relative flex items-center">
                <Icon name="search" className="absolute left-3.5 text-text-muted text-lg pointer-events-none" />
                <input
                  className={`${FIELD} pl-10 pr-4 placeholder:text-text-muted`}
                  id="input-bairro"
                  placeholder="Ex: Gravatá, Gleba B, Monte Gordo..."
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </div>
            <div className="md:col-span-7 lg:col-span-3 xl:col-span-4 flex flex-col space-y-1.5">
              <label className="text-label-sm font-semibold text-brand-purple-deep" htmlFor="select-regiao">
                Região
              </label>
              <div className="relative flex items-center">
                <select className={`${FIELD} px-3.5 pr-10 appearance-none cursor-pointer`} id="select-regiao" value={region} onChange={(event) => setRegion(event.target.value)}>
                  <option value="todos">Todas as regiões</option>
                  <option value="Sede">Sede Municipal</option>
                  <option value="Orla">Costa / Orla de Camaçari</option>
                </select>
                <Icon name="expand_more" className="absolute right-3 text-text-muted pointer-events-none text-lg" />
              </div>
            </div>
            <div className="md:col-span-5 lg:col-span-4 xl:col-span-2 flex items-center gap-2">
              <button
                className="h-12 w-full px-4 rounded-lg bg-brand-purple-base hover:bg-brand-purple-dark text-text-on-purple font-semibold text-sm flex items-center justify-center gap-1.5 shadow-xs transition-colors"
                type="submit"
              >
                <Icon name="search" className="text-lg" />
                <span>Buscar</span>
              </button>
              <button
                className="h-12 px-3 rounded-lg bg-surface-container-low text-primary hover:bg-surface-container text-sm font-medium transition-colors shrink-0"
                title="Limpar filtros"
                aria-label="Limpar filtros"
                type="button"
                onClick={reset}
              >
                <Icon name="refresh" className="text-lg" />
              </button>
            </div>
          </form>
        </div>
      </section>
      <section className="w-full px-6 lg:px-12 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between max-lg:gap-2 pb-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-headline-md font-headline-md text-on-surface">Unidades da Atenção Primária</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-purple-soft text-brand-purple-dark text-label-sm font-label-sm font-semibold" role="status">
                  {results.length === 1 ? "1 encontrada" : `${results.length} encontradas`}
                </span>
              </div>
              <span className="text-label-sm font-label-sm text-secondary font-semibold flex items-center gap-1">
                <span className="w-2 h-2 shrink-0 rounded-full bg-secondary" /> Rede Ativa SUS
              </span>
            </div>
            <div className="space-y-5">
              {results.map((unit) => (
                <UnitCard key={unit.cnes} unit={unit} />
              ))}
            </div>
            {results.length === 0 && <EmptyState />}
          </div>
          <aside className="lg:col-span-5 space-y-6">
            <div className={`overflow-hidden ${CARD}`}>
              <div className="p-4 bg-surface-card flex items-center gap-2 border-b border-purple-100/60">
                <Icon name="location_on" className="text-brand-purple-base text-xl" />
                <h3 className="text-sm font-bold text-on-surface">Localização das unidades</h3>
              </div>
              <div className="p-4 space-y-3 text-sm text-text-muted">
                <p>
                  Lista demonstrativa, com {UNIDADES.length} unidades conferidas em fontes públicas. Não é a relação completa da rede. Horários e telefones não confirmados estão em validação pela SESAU.
                </p>
                <p>
                  Em caso de dúvida, ligue para a Central SESAU:{" "}
                  <a className="font-semibold text-brand-purple-base hover:underline whitespace-nowrap max-lg:inline-flex max-lg:items-center max-lg:min-h-11" href="tel:7136216824">
                    (71) 3621-6824
                  </a>
                </p>
                <MapSearchLink
                  place="Postos de Saúde"
                  className="px-3.5 py-2 max-lg:min-h-11 rounded-lg bg-surface-container-low text-primary hover:bg-surface-container text-xs font-semibold inline-flex items-center gap-1 transition-colors"
                  iconClassName="text-base"
                />
              </div>
            </div>
            <div className={`p-4 ${CARD}`}>
              <div className="flex items-center gap-2 mb-2.5">
                <Icon name="assignment" className="text-brand-purple-base text-lg" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-on-surface">O que levar para o atendimento</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                {DOCUMENTS.map((item) => (
                  <div key={item.title} className="p-2.5 rounded-lg bg-surface-canvas text-center">
                    <Icon name={item.icon} className="text-brand-purple-base text-lg block mx-auto mb-1" />
                    <span className="font-semibold block text-on-surface">{item.title}</span>
                    <span className="text-text-muted text-(length:--text-caption-xs) leading-4">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function UnitCard({ unit }: { unit: Unidade }) {
  const accent = unit.tipo === "UBS" ? "text-secondary" : "text-brand-purple-base";
  const badge = unit.tipo === "UBS" ? "bg-secondary-container text-secondary" : "bg-brand-purple-soft text-brand-purple-dark";
  return (
    <article className={`p-5 md:p-6 hover:shadow-md transition-shadow relative overflow-hidden ${CARD}`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`px-2.5 py-0.5 rounded-sm text-xs font-bold uppercase tracking-wider ${badge}`}>{unit.tipo}</span>
            <span className="text-xs text-text-muted flex items-center gap-1">
              <Icon name="location_on" className={`text-sm ${accent}`} />
              {unit.bairro} · {unit.regiao === "Orla" ? "Costa / Orla" : "Sede"}
            </span>
          </div>
          <h3 className="text-headline-sm font-headline-sm text-on-surface">{unit.nome}</h3>
        </div>
      </div>
      <div className="space-y-2 py-3 text-sm text-on-surface">
        <div className="flex items-center gap-2 text-text-muted">
          <Icon name="home_pin" className={`text-base shrink-0 ${accent}`} />
          <span>{enderecoCompleto(unit)}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-text-muted">
          <div className="flex items-center gap-1.5">
            <Icon name="schedule" className={`text-base shrink-0 ${accent}`} />
            <span>
              <PendingValue value={unit.horario} label="Horário" />
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Icon name="call" className={`text-base shrink-0 ${accent}`} />
            <span>
              <PendingValue value={unit.telefone} label="Telefone" />
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-purple-100/60">
        <div className="flex flex-wrap gap-1.5">
          {unit.servicos.map((service) => (
            <span key={service} className="px-2 py-0.5 rounded-sm text-xs bg-surface-container text-on-surface-variant font-medium">
              {service}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <MapSearchLink
            place={unit.nome}
            className="px-3.5 py-2 max-lg:min-h-11 rounded-lg bg-surface-container-low text-primary hover:bg-surface-container text-xs font-semibold flex items-center gap-1 transition-colors"
            iconClassName="text-base"
          />
          <UnitButton
            unit={unit.nome}
            className="px-3.5 py-2 max-lg:min-h-11 rounded-lg bg-brand-purple-base hover:bg-brand-purple-dark text-text-on-purple text-xs font-semibold transition-colors"
          >
            Detalhes
          </UnitButton>
        </div>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="bg-surface-card rounded-xl p-8 text-center space-y-4 shadow-xs">
      <div className="w-16 h-16 mx-auto rounded-full bg-surface-container flex items-center justify-center text-brand-purple-base">
        <Icon name="sentiment_dissatisfied" className="text-3xl" />
      </div>
      <div className="space-y-1">
        <h3 className="text-headline-sm font-headline-sm text-on-surface">Não encontramos unidades para essa busca</h3>
        <p className="text-body-md font-body-md text-text-muted max-w-md mx-auto">
          Tente outro nome de bairro, logradouro ou selecione &apos;Todas as regiões&apos;. Se precisar, contate a Ouvidoria Municipal da Saúde.
        </p>
      </div>
      <div className="pt-2">
        <a
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-brand-purple-soft text-brand-purple-dark hover:bg-surface-container font-label-md font-semibold transition-colors"
          href="mailto:ouvidoria.sus@camacari.ba.gov.br"
        >
          <Icon name="support_agent" className="text-lg" />
          <span>Falar com a Ouvidoria SUS</span>
        </a>
      </div>
    </div>
  );
}
