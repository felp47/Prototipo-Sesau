"use client";

import { useState } from "react";
import { normalize } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";

type Medicine = {
  name: string;
  form: string;
  category: string;
  categoryClassName?: string;
  place: string;
  placeNote: string;
  status: string;
  restricted?: boolean;
  rule: string;
  districts: ("sede" | "orla")[];
  /** Termos que também encontram este item */
  keywords: string;
};

const MEDICINES: Medicine[] = [
  {
    name: "Losartana Potássica 50 mg",
    form: "Comprimido revestido",
    category: "Hipertensão (Atenção Primária)",
    place: "Todas as UBS e USF",
    placeNote: "Sede & Orla Municipal",
    status: "Disponível em Rede",
    rule: "Receita válida: 180 dias",
    districts: ["sede", "orla"],
    keywords: "losartana potassica 50mg hipertensao cardiaco pressao",
  },
  {
    name: "Insulina Humana NPH 100 UI/mL",
    form: "Suspensão injetável frasco 10ml (Termolábil)",
    category: "Diabetes Mellitus",
    place: "Farmácia Central & PA Arembepe",
    placeNote: "Exige bolsa térmica para transporte",
    status: "Disponível",
    rule: "Receita válida: 90 dias",
    districts: ["sede", "orla"],
    keywords: "insulina humana nph 100 ui/ml diabetes endocrinologia",
  },
  {
    name: "Clonazepam 2,0 mg",
    form: "Comprimido simples · Tarja Preta",
    category: "Saúde Mental / CAPS",
    categoryClassName: "bg-surface-variant",
    place: "Polo Farmácia Central Camaçari",
    placeNote: "Guichê Psicotrópicos Especializados",
    status: "Receita B (Azul) Retida",
    restricted: true,
    rule: "Validade: 30 dias",
    districts: ["sede"],
    keywords: "clonazepam 2mg saude mental psicotropico controlado tarja preta",
  },
  {
    name: "Amoxicilina + Clavulanato 500/125 mg",
    form: "Comprimido revestido",
    category: "Antibiótico / Controle Especial",
    place: "USF Gleba B & USF Monte Gordo",
    placeNote: "Distrito Sede & Orla",
    status: "Disponível",
    rule: "Receita 2 vias: 10 dias",
    districts: ["sede", "orla"],
    keywords: "amoxicilina clavulanato potassio 500/125mg antibiotico infeccao",
  },
  {
    name: "Metformina (Cloridrato) 850 mg",
    form: "Comprimido de liberação imediata",
    category: "Diabetes Tipo 2",
    place: "Rede Básica Completa",
    placeNote: "Postos de Saúde Sede e Litoral",
    status: "Disponível em Rede",
    rule: "Receita válida: 180 dias",
    districts: ["sede", "orla"],
    keywords: "metformina cloridrato 850mg diabetes glicemia",
  },
  {
    name: "Dipirona Monoidratada 500 mg/mL",
    form: "Solução oral gotas 10ml",
    category: "Analgésico e Antitérmico",
    place: "Todas as Farmácias da SESAU",
    placeNote: "Dispensação rápida",
    status: "Disponível",
    rule: "Receita válida: 30 dias",
    districts: ["sede", "orla"],
    keywords: "dipirona monoidratada 500mg/ml gotas dor febre analgesico",
  },
];

const QUICK_FILTERS = [
  { label: "Hipertensão & Cardíacos", query: "Hipertensão" },
  { label: "Diabetes & Insulinas", query: "Diabetes" },
  { label: "Antibióticos", query: "Antibiótico" },
  { label: "Controlados (Psicotrópicos)", query: "Saúde Mental" },
];

const SEARCH_TEXT = new Map(
  MEDICINES.map((m) => [m.name, normalize([m.keywords, m.name, m.form, m.category, m.place, m.placeNote, m.status, m.rule].join(" "))]),
);

const FIELD =
  "w-full h-12 pl-10 rounded-lg bg-surface-canvas text-on-surface font-body-md text-body-md focus:bg-surface-card focus:outline-hidden transition-all";

function countLabel(total: number) {
  if (total === 0) return "Nenhum resultado";
  return total === 1 ? "1 registro mostrado" : `${total} registros mostrados`;
}

/** Consulta de medicamentos padronizados (REMUME): filtros e tabela */
export function MedicineTable() {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("todos");

  const term = normalize(query);
  const results = MEDICINES.filter(
    (medicine) =>
      (term === "" || SEARCH_TEXT.get(medicine.name)?.includes(term)) && (district === "todos" || medicine.districts.some((d) => d === district)),
  );

  function clear() {
    setQuery("");
    setDistrict("todos");
  }

  return (
    <>
      <div className="bg-surface-card p-space-md rounded-xl shadow-md flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7 flex flex-col gap-1">
            <label className="font-label-md text-label-md text-brand-purple-deep" htmlFor="filter-med">
              Remédio ou Princípio Ativo
            </label>
            <div className="relative flex items-center">
              <Icon name="search" className="absolute left-3 text-text-muted text-[20px]" />
              <input
                className={`${FIELD} pr-4 placeholder:text-text-muted`}
                id="filter-med"
                placeholder="Ex: Losartana, Dipirona, Insulina..."
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </div>
          <div className="md:col-span-5 flex flex-col gap-1">
            <label className="font-label-md text-label-md text-brand-purple-deep" htmlFor="filter-district">
              Região de Camaçari
            </label>
            <div className="relative flex items-center">
              <Icon name="map" className="absolute left-3 text-text-muted text-[20px]" />
              <select className={`${FIELD} pr-8 appearance-none cursor-pointer`} id="filter-district" value={district} onChange={(event) => setDistrict(event.target.value)}>
                <option value="todos">Todos os Distritos</option>
                <option value="sede">Distrito Sede (Centro, Glebas, Natal)</option>
                <option value="orla">Orla de Camaçari (Arembepe, Barra, Monte)</option>
              </select>
              <Icon name="expand_more" className="absolute right-3 pointer-events-none text-text-muted" />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap pt-1">
          <span className="font-label-sm text-label-sm text-text-muted font-bold mr-1">Filtros Frequentes:</span>
          {QUICK_FILTERS.map((filter) => (
            <button
              key={filter.query}
              type="button"
              className="px-3 py-1 max-lg:py-2.5 rounded-full bg-surface-canvas hover:bg-brand-purple-soft hover:text-brand-purple-deep text-text-muted font-label-sm text-label-sm transition-all"
              onClick={() => setQuery(filter.query)}
            >
              {filter.label}
            </button>
          ))}
          <button className="max-lg:min-h-11 max-lg:px-2 text-status-emergency font-label-sm text-label-sm ml-auto font-semibold hover:underline" type="button" onClick={clear}>
            Limpar
          </button>
        </div>
      </div>
      <div className="bg-surface-card rounded-xl shadow-md overflow-hidden">
        <div className="p-space-md bg-surface-container-high/30 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Icon name="format_list_bulleted" className="text-brand-purple-vivid text-[22px]" />
            <span className="font-headline-sm text-headline-sm text-brand-purple-deep">Itens Padronizados em Rede</span>
          </div>
          <span className="font-label-sm text-label-sm font-bold text-brand-purple-base" role="status">
            {countLabel(results.length)}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table role="table" className="table-stack-md w-full text-left" id="medicines-table">
            <thead role="rowgroup">
              <tr role="row" className="bg-surface-canvas text-brand-purple-deep font-label-sm text-label-sm">
                <th role="columnheader" className="p-4 font-bold">Medicamento & Dosagem</th>
                <th role="columnheader" className="p-4 font-bold">Categoria / Programa</th>
                <th role="columnheader" className="p-4 font-bold">Polos de Retirada</th>
                <th role="columnheader" className="p-4 font-bold">Status e Regra</th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="divide-y divide-border-subtle font-body-md text-body-md">
              {results.map((medicine) => (
                <MedicineRow key={medicine.name} medicine={medicine} />
              ))}
            </tbody>
          </table>
        </div>
        {results.length === 0 && (
          <div className="flex p-8 text-center flex-col items-center justify-center gap-2">
            <Icon name="search_off" className="text-[48px] text-text-muted" />
            <p className="font-headline-sm text-headline-sm text-brand-purple-deep">Nenhum medicamento encontrado para estes filtros.</p>
            <p className="font-body-md text-body-md text-text-muted">Tente buscar pelo princípio ativo ou entre em contato com a Farmácia Central.</p>
            <button className="mt-2 px-4 py-2 bg-brand-purple-base text-text-on-purple rounded-lg font-label-md text-label-md" type="button" onClick={clear}>
              Limpar Pesquisa
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function MedicineRow({ medicine }: { medicine: Medicine }) {
  return (
    <tr role="row" className="hover:bg-brand-purple-soft/30 transition-colors">
      <td role="cell" className="p-4">
        <strong className="font-headline-sm text-headline-sm block text-on-surface">{medicine.name}</strong>
        <span className="text-label-sm font-label-sm text-text-muted">{medicine.form}</span>
      </td>
      <td role="cell" data-label="Categoria / Programa" className="p-4">
        <span
          className={`inline-block px-2.5 py-1 rounded-sm text-brand-purple-deep font-label-sm text-label-sm font-semibold ${medicine.categoryClassName ?? "bg-surface-container"}`}
        >
          {medicine.category}
        </span>
      </td>
      <td role="cell" data-label="Polos de Retirada" className="p-4">
        <div className="flex flex-col gap-0.5">
          <span className="font-label-md text-label-md font-bold text-brand-purple-deep">{medicine.place}</span>
          <span className="text-label-sm font-label-sm text-text-muted">{medicine.placeNote}</span>
        </div>
      </td>
      <td role="cell" data-label="Status e Regra" className="p-4">
        <div className="flex flex-col gap-1 items-start">
          <span
            className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm font-bold ${
              medicine.restricted ? "bg-status-warning-bg text-status-warning" : "bg-status-success-bg text-status-success"
            }`}
          >
            {medicine.status}
          </span>
          <span className="text-label-sm font-label-sm text-text-muted">{medicine.rule}</span>
        </div>
      </td>
    </tr>
  );
}
