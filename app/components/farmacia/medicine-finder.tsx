"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { normalize } from "../../lib/site-map";
import { enderecoCompleto, TIPO_LABEL, unidadePorCnes, type Unidade } from "../../lib/unidades";
import { DocumentButton, UnitButton } from "../dialogs/dialog-triggers";
import { Icon } from "../ui/material-icon";
import { PendingValue } from "../ui/pending-value";

type Orientation = {
  unit: Unidade;
  medicine: string;
  medicineNote: string;
  guidance: string;
};

/** Exemplos: a relação entre medicamento e unidade não foi confirmada pela SESAU */
const ORIENTATIONS: Orientation[] = [
  {
    unit: unidadePorCnes("6636446"),
    medicine: "Losartana Potássica 50mg (Comprimido Revestido)",
    medicineNote: "Relação Municipal de Medicamentos Essenciais (REMUME)",
    guidance: "Apresentar receita médica válida do SUS, documento oficial com foto e Cartão SUS vinculado ao município de Camaçari.",
  },
  {
    unit: unidadePorCnes("2387824"),
    medicine: "Losartana Potássica 50mg / Dipirona 500mg",
    medicineNote: "Apresentações fornecidas na Atenção Básica",
    guidance: "Dispensação mediante retenção de 1ª via de receita quando controlados ou carimbo de conferência para uso contínuo.",
  },
];

const REGIONS = [
  { value: "", label: "Todas as regiões de Camaçari" },
  { value: "sede", label: "Sede (Centro, Gravatá, Ponto Certo, Gleba A, B, C, E)" },
  { value: "distrito", label: "Distrito Integrado (Vila de Abrantes, Jauá, Catu de Abrantes)" },
  { value: "orla-norte", label: "Costa de Camaçari — Orla (Arembepe, Barra do Jacuípe, Guarajuba)" },
  { value: "monte-gordo", label: "Monte Gordo e Itacimirim" },
  { value: "zona-rural", label: "Zona Rural e Adjacências" },
];

const FIELD =
  "w-full h-[52px] pl-11 rounded-lg border bg-white text-slate-900 focus:outline-hidden focus:border-brand-purple-base focus:ring-2 focus:ring-brand-purple-base/20 transition-all font-body-md text-body-md";
const HINT = "text-xs text-text-muted flex items-center gap-1 pt-0.5";

/** A busca considera a unidade, o medicamento e a orientação */
function searchText(item: Orientation) {
  return normalize([item.unit.nome, enderecoCompleto(item.unit), item.medicine, item.medicineNote, item.guidance].join(" "));
}

type Search = { query: string; results: Orientation[] };

/** "Remédios nos Postos": formulário de consulta e resultados */
export function MedicineFinder() {
  const [medicine, setMedicine] = useState("");
  const [region, setRegion] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState<Search | null>(null);
  const fieldRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Leva a pessoa até os resultados assim que eles aparecem
  useEffect(() => {
    if (search) resultsRef.current?.scrollIntoView();
  }, [search]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = medicine.trim();
    if (query.length < 3) {
      setError(true);
      fieldRef.current?.focus();
      return;
    }
    setError(false);
    setLoading(true);
    timer.current = window.setTimeout(() => {
      const term = normalize(query);
      setSearch({ query, results: ORIENTATIONS.filter((item) => searchText(item).includes(term)) });
      setLoading(false);
    }, 350);
  }

  function clear() {
    window.clearTimeout(timer.current);
    setMedicine("");
    setRegion("");
    setError(false);
    setLoading(false);
    setSearch(null);
  }

  return (
    <>
      <section aria-labelledby="form-busca-titulo" className="bg-surface-card rounded-xl p-6 sm:p-8 shadow-xs border border-border-subtle">
        <div className="flex items-center justify-between border-b border-border-subtle pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 shrink-0 rounded-full bg-brand-purple-base inline-block" />
            <h2 className="font-headline-sm text-headline-sm text-brand-purple-deep" id="form-busca-titulo">
              Consultar orientações de medicamentos
            </h2>
          </div>
          <span className="text-xs text-text-muted hidden sm:inline-block font-mono bg-surface-canvas px-2.5 py-1 rounded-sm border border-border-subtle">Dispensação Farmacêutica SUS</span>
        </div>
        <form className="space-y-6" id="medicamento-search-form" noValidate onSubmit={submit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block font-label-md text-label-md text-brand-purple-deep" htmlFor="campo-remedio">
                Nome do remédio
              </label>
              <div className="relative">
                <Icon name="search" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]" />
                <input
                  ref={fieldRef}
                  className={`${FIELD} pr-4 placeholder:text-slate-400 ${error ? "border-error ring-error" : "border-border-strong"}`}
                  id="campo-remedio"
                  placeholder="Ex.: Losartana, Dipirona, Amoxicilina..."
                  type="text"
                  value={medicine}
                  aria-invalid={error || undefined}
                  aria-describedby={error ? "campo-remedio-erro" : undefined}
                  onChange={(event) => {
                    setMedicine(event.target.value);
                    if (event.target.value.trim().length >= 3) setError(false);
                  }}
                />
              </div>
              <p className={HINT}>
                <Icon name="info" className="text-[15px] text-brand-purple-base" />
                <span>Você também pode buscar pelo princípio ativo, se souber.</span>
              </p>
              {error && (
                <p id="campo-remedio-erro" role="alert" className="mt-2 flex items-center gap-1 text-sm font-semibold text-error">
                  <Icon name="error" className="text-[18px]" /> Informe o nome do remédio ou princípio ativo (mínimo de 3 letras).
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <label className="block font-label-md text-label-md text-brand-purple-deep" htmlFor="campo-regiao">
                Região ou localidade
              </label>
              <div className="relative">
                <Icon name="location_on" className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]" />
                <select className={`${FIELD} pr-10 border-border-strong appearance-none cursor-pointer`} id="campo-regiao" value={region} onChange={(event) => setRegion(event.target.value)}>
                  {REGIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <Icon name="expand_more" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none text-[20px]" />
              </div>
              <p className={HINT}>
                <Icon name="pin_drop" className="text-[15px] text-brand-purple-base" />
                <span>A busca exibe orientações institucionais de onde solicitar o medicamento.</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-border-subtle">
            <div className="flex max-[359px]:flex-col items-center gap-3 w-full sm:w-auto">
              <button
                className="w-full sm:w-auto min-h-[50px] px-8 rounded-lg bg-brand-purple-base hover:bg-brand-purple-dark text-white font-label-lg text-label-lg transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer focus:ring-4 focus:ring-brand-purple-base/30"
                type="submit"
                disabled={loading}
              >
                <span>{loading ? "Buscando..." : "Buscar"}</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
              <button
                className="w-full sm:w-auto min-h-[50px] px-5 rounded-lg border border-border-strong text-slate-700 hover:text-brand-purple-base hover:bg-brand-purple-soft/40 font-label-md text-label-md transition-colors cursor-pointer"
                type="button"
                onClick={clear}
              >
                Limpar busca
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-muted">
              <Icon name="check_circle" className="text-[16px] text-status-success" />
              <span>Dados atualizados com a REMUME (Relação Municipal de Medicamentos)</span>
            </div>
          </div>
        </form>
      </section>
      <div ref={resultsRef} className="space-y-4 scroll-mt-16 lg:scroll-mt-[185px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep flex items-center gap-2">
            <span>Resultados da busca</span>
            <span role="status">
              {search && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-purple-soft text-brand-purple-dark font-bold">
                  {search.results.length === 1 ? "1 unidade" : `${search.results.length} unidades`}
                </span>
              )}
            </span>
          </h3>
          <span className="text-xs text-text-muted bg-surface-card px-3 py-1 rounded-full border border-border-subtle">Dispensação vinculada à prescrição médica SUS</span>
        </div>
        {!search && <InitialState />}
        {search && search.results.length > 0 && (
          <div className="space-y-4">
            <p className="text-xs text-text-muted">Exemplo demonstrativo: a oferta de cada medicamento por unidade ainda não foi confirmada pela SESAU.</p>
            {search.results.map((item) => (
              <OrientationCard key={item.unit.cnes} item={item} />
            ))}
          </div>
        )}
        {search && search.results.length === 0 && (
          <div role="status" className="flex flex-col items-center text-center gap-2 py-10 px-6 rounded-xl border border-dashed border-purple-200 bg-white">
            <Icon name="search_off" className="text-[32px] text-brand-purple-base" />
            <p className="font-bold text-brand-purple-deep">Nenhuma orientação encontrada para “{search.query}”.</p>
            <p className="text-sm text-text-muted">Confira a grafia, busque pelo princípio ativo ou procure a Farmácia Central / Policlínica.</p>
          </div>
        )}
        <div className="p-3 bg-surface-canvas rounded-lg border border-border-subtle text-xs text-text-muted flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Icon name="shield" className="text-[16px] text-brand-purple-base" />
            <span>
              * Este portal exibe pontos de atendimento e diretrizes institucionais. Não contém indicadores em tempo real de &quot;disponível&quot; ou &quot;em estoque&quot; para evitar desinformação ao
              munícipe.
            </span>
          </div>
          <DocumentButton document="regulamento-farmaceutico" className="max-lg:min-h-11 text-brand-purple-base hover:underline font-semibold">
            Regulamento Farmacêutico
          </DocumentButton>
        </div>
      </div>
    </>
  );
}

function InitialState() {
  return (
    <div className="bg-surface-card rounded-xl p-10 sm:p-14 text-center border-2 border-dashed border-border-strong flex flex-col items-center justify-center space-y-3">
      <div className="w-16 h-16 rounded-full bg-brand-purple-soft flex items-center justify-center text-brand-purple-base shadow-inner">
        <Icon name="manage_search" className="text-[32px]" />
      </div>
      <div className="max-w-md space-y-1">
        <h4 className="font-label-lg text-label-lg text-slate-800">Digite o nome do remédio e escolha uma localidade</h4>
        <p className="font-body-md text-body-md text-text-muted">para consultar as orientações de retirada disponíveis na rede municipal.</p>
      </div>
      <p className="text-xs text-text-muted italic">(Nenhum dado é exibido sem que o cidadão inicie a consulta)</p>
    </div>
  );
}

function OrientationCard({ item }: { item: Orientation }) {
  return (
    <article className="bg-surface-card rounded-xl p-6 sm:p-7 shadow-xs border border-border-subtle hover:border-brand-purple-base/50 transition-all space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border-subtle pb-4">
        <div>
          <span className="text-(length:--text-caption-xs) font-bold tracking-wider uppercase text-brand-purple-base bg-brand-purple-soft px-2.5 py-1 rounded-sm">{TIPO_LABEL[item.unit.tipo]}</span>
          <h4 className="font-headline-sm text-headline-sm text-slate-900 mt-2">{item.unit.nome}</h4>
          <p className="text-xs text-text-muted flex items-center gap-1.5 mt-0.5">
            <Icon name="location_on" className="text-[15px] text-brand-purple-base" />
            <span>{enderecoCompleto(item.unit)}</span>
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-3.5 bg-surface-canvas rounded-lg border border-border-subtle">
          <span className="text-xs font-semibold text-brand-purple-deep uppercase tracking-wider block mb-1">Medicamento / Apresentação:</span>
          <p className="font-label-md text-label-md text-slate-800">{item.medicine}</p>
          <span className="text-xs text-text-muted">{item.medicineNote}</span>
        </div>
        <div className="p-3.5 bg-surface-canvas rounded-lg border border-border-subtle">
          <span className="text-xs font-semibold text-brand-purple-deep uppercase tracking-wider block mb-1">Orientação de retirada:</span>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed sm:leading-5">{item.guidance}</p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 text-xs text-text-muted">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1">
            <Icon name="call" className="text-[16px] text-slate-400" />
            <span>
              Telefone da unidade: <strong>
                <PendingValue value={item.unit.telefone} label="Telefone" />
              </strong>
            </span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Icon name="schedule" className="text-[16px] text-slate-400" />
            <span>
              Horário Farmácia: <strong>
                <PendingValue value={item.unit.horario} label="Horário" />
              </strong>
            </span>
          </span>
        </div>
        <UnitButton
          unit={item.unit.nome}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 max-lg:min-h-11 rounded-lg bg-brand-purple-soft hover:bg-brand-purple-base hover:text-white text-brand-purple-dark text-xs font-semibold transition-colors cursor-pointer"
        >
          <span>Ver detalhes da unidade</span>
          <Icon name="chevron_right" className="text-[16px]" />
        </UnitButton>
      </div>
    </article>
  );
}
