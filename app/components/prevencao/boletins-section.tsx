import type { ReactNode } from "react";
import { DocumentButton, RepositoryButton } from "../dialogs/dialog-triggers";
import { Icon } from "../ui/material-icon";
import { PrevencaoHeading } from "./section-heading";

type Boletim = {
  title: string;
  published: string;
  period: string;
  theme: string;
  themeClassName: string;
  file: string;
};

const BOLETINS_RECENTES: Boletim[] = [
  {
    title: "Boletim Epidemiológico nº 14/2025",
    published: "Publicado em 14 de Abril de 2025 · Edição Ordinária",
    period: "Semana Epidemiológica 14 e 15 (Abril/2025)",
    theme: "Monitoramento de Dengue & Chikungunya",
    themeClassName: "bg-surface-variant text-brand-purple-deep",
    file: "PDF (1.8 MB)",
  },
  {
    title: "Boletim Especial Imuniza Camaçari 2025.1",
    published: "Publicado em 28 de Março de 2025 · Edição Temática",
    period: "1º Trimestre Consolidado (Jan - Mar 2025)",
    theme: "Cobertura Vacinal Pediátrica & Idosos",
    themeClassName: "bg-brand-purple-soft text-primary",
    file: "PDF (2.4 MB)",
  },
  {
    title: "Informe Técnico Semanal de Arboviroses nº 12",
    published: "Publicado em 18 de Março de 2025 · Levantamento Rápido",
    period: "Mapeamento de Índice de Infestação Predial (LIRAa)",
    theme: "Aedes Aegypti nos Bairros da Sede",
    themeClassName: "bg-status-warning-bg text-status-warning",
    file: "PDF (940 KB)",
  },
];

/** Bloco "Boletins e Monitoramento" */
export function BoletinsSection() {
  return (
    <section className="flex flex-col gap-space-lg scroll-mt-64" id="bloco-1-1">
      <PrevencaoHeading
        eyebrow="Diretoria de Vigilância em Saúde (DVS)"
        title="Boletins e Monitoramento Epidemiológico"
        text="Acompanhamento transparente dos dados de saúde coletiva, surtos sazonais, controle de vetores e publicações técnicas da SESAU Camaçari."
      >
        <RepositoryButton
          year="2025"
          className="px-space-md py-2 max-lg:min-h-11 rounded-lg bg-surface-card hover:bg-surface-variant text-brand-purple-deep font-label-sm text-label-sm font-semibold flex items-center gap-1 shadow-xs transition-all"
        >
          <Icon name="filter_alt" className="text-[18px]" /> Filtrar por Ano (2025)
        </RepositoryButton>
      </PrevencaoHeading>
      <Indicators />
      <BoletinsTable />
    </section>
  );
}

function IndicatorCard({ bar, label, tag, tagClassName, value, valueClassName = "text-on-surface", text, children }: {
  bar: string;
  label: string;
  tag: string;
  tagClassName: string;
  value: string;
  valueClassName?: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-surface-card rounded-xl p-space-md shadow-xs hover:shadow-md transition-shadow relative overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-1 ${bar}`} />
      <div className="flex items-start justify-between max-lg:gap-2">
        <span className="font-label-sm text-label-sm font-bold text-text-muted uppercase">{label}</span>
        <span className={`font-label-sm text-label-sm px-2 py-0.5 rounded-full font-bold ${tagClassName}`}>{tag}</span>
      </div>
      <div className="mt-3">
        <div className={`font-display-lg text-display-lg font-bold tracking-tight ${valueClassName}`}>{value}</div>
        <div className="font-body-md text-body-md text-on-surface-variant">{text}</div>
      </div>
      {children}
    </div>
  );
}

const DETAIL = "mt-4 pt-3 bg-surface-canvas/60 rounded-lg p-2";
const RING = "M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831";

function Indicators() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
      <IndicatorCard
        bar="bg-status-success"
        label="Arboviroses"
        tag="Controlado"
        tagClassName="bg-status-success-bg text-status-success"
        value="142"
        text="Notificações investigadas no mês"
      >
        <div className={DETAIL}>
          <div className="flex items-center justify-between text-label-sm font-label-sm text-text-muted mb-1">
            <span>Tendência 6 semanas</span>
            <span className="text-status-success font-bold flex items-center">
              <Icon name="trending_down" className="text-[14px]" /> -18%
            </span>
          </div>
          <svg className="w-full h-8 text-status-success" fill="none" viewBox="0 0 100 25" aria-hidden="true">
            <path d="M0,20 Q20,12 40,15 T70,8 T100,5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
            <circle cx="100" cy="5" fill="currentColor" r="3" />
          </svg>
        </div>
      </IndicatorCard>
      <IndicatorCard
        bar="bg-primary"
        label="Cobertura Geral"
        tag="Meta: 95%"
        tagClassName="bg-brand-purple-soft text-brand-purple-deep"
        value="88.4%"
        valueClassName="text-brand-purple-deep"
        text="Crianças menores de 2 anos"
      >
        <div className={`${DETAIL} flex items-center gap-3`}>
          <div className="relative w-10 h-10 shrink-0">
            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
              <path className="text-border-subtle" d={RING} fill="none" stroke="currentColor" strokeWidth="3.5" />
              <path className="text-primary" d={RING} fill="none" stroke="currentColor" strokeDasharray="88, 100" strokeLinecap="round" strokeWidth="3.5" />
            </svg>
          </div>
          <div className="text-label-sm font-label-sm text-text-muted">
            <span>+3.2% vs. último trimestre</span>
          </div>
        </div>
      </IndicatorCard>
      <IndicatorCard
        bar="bg-status-warning"
        label="Vigilância Respiratória"
        tag="Atenção Sazonal"
        tagClassName="bg-status-warning-bg text-status-warning"
        value="312"
        text="Atendimentos respiratórios / sem."
      >
        <div className={DETAIL}>
          <div className="flex items-center justify-between text-label-sm font-label-sm text-text-muted mb-1">
            <span>Circulação: Influenza A / VSR</span>
            <span className="text-status-warning font-semibold">Estável</span>
          </div>
          <div data-hc="track" className="w-full bg-border-subtle h-2 rounded-full overflow-hidden">
            <div data-hc="fill" className="bg-status-warning h-full rounded-full w-[58%]" />
          </div>
        </div>
      </IndicatorCard>
      <IndicatorCard
        bar="bg-secondary"
        label="Ações em Campo"
        tag="100% Sede/Orla"
        tagClassName="bg-secondary-container text-on-secondary-container"
        value="14.820"
        text="Imóveis vistoriados este mês"
      >
        <div className={`${DETAIL} flex items-center justify-between text-label-sm font-label-sm`}>
          <span className="text-text-muted">Equipes mobilizadas:</span>
          <span className="font-bold text-brand-purple-deep">128 agentes ACE</span>
        </div>
      </IndicatorCard>
    </div>
  );
}

function BoletinsTable() {
  return (
    <div className="bg-surface-card rounded-2xl p-space-md sm:p-space-lg shadow-xs">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm mb-space-md">
        <div className="flex items-center gap-space-sm">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-brand-purple-soft text-brand-purple-deep flex items-center justify-center font-bold">
            <Icon name="picture_as_pdf" className="text-[24px]" />
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep">Boletins Epidemiológicos Oficiais</h3>
            <p className="font-label-sm text-label-sm text-text-muted">Documentos técnicos assinados pela Vigilância em Saúde de Camaçari</p>
          </div>
        </div>
        <div className="flex items-center gap-space-xs text-label-sm font-label-sm text-primary font-semibold">
          <Icon name="verified" className="text-[18px]" /> Autenticidade Diário Oficial de Camaçari
        </div>
      </div>
      <div className="overflow-x-auto">
        <table role="table" className="table-stack-lg w-full text-left font-body-md text-body-md">
          <thead role="rowgroup">
            <tr role="row" className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">
              <th role="columnheader" className="py-3 px-4 rounded-l-lg">Edição & Título do Informe</th>
              <th role="columnheader" className="py-3 px-4">Período de Referência</th>
              <th role="columnheader" className="py-3 px-4">Tema Central</th>
              <th role="columnheader" className="py-3 px-4">Status</th>
              <th role="columnheader" className="py-3 px-4 rounded-r-lg text-right">Arquivo</th>
            </tr>
          </thead>
          <tbody role="rowgroup" className="divide-y divide-surface-container">
            {BOLETINS_RECENTES.map((boletim) => (
              <tr key={boletim.title} role="row" className="hover:bg-surface-canvas/80 transition-colors">
                <td role="cell" className="py-4 px-4 font-semibold text-brand-purple-deep lg:flex lg:items-center lg:gap-3">
                  <Icon name="description" className="max-lg:hidden text-primary text-[22px]" />
                  <div>
                    <span className="font-label-lg text-label-lg text-on-surface block">{boletim.title}</span>
                    <span className="text-label-sm font-label-sm text-text-muted">{boletim.published}</span>
                  </div>
                </td>
                <td role="cell" data-label="Período de Referência" className="py-4 px-4 text-on-surface-variant font-label-sm text-label-sm">{boletim.period}</td>
                <td role="cell" data-label="Tema Central" className="py-4 px-4">
                  <span className={`max-lg:inline-block max-lg:mt-1 px-3 py-1 rounded-full font-label-sm text-label-sm font-semibold ${boletim.themeClassName}`}>{boletim.theme}</span>
                </td>
                <td role="cell" data-label="Status" className="py-4 px-4">
                  <span className="inline-flex items-center gap-1 text-secondary font-label-sm text-label-sm font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> Consolidado
                  </span>
                </td>
                <td role="cell" data-label="Arquivo" className="py-4 px-4 text-right">
                  <DocumentButton
                    document={boletim.title}
                    className="inline-flex items-center gap-1.5 px-3 py-2 max-lg:mt-1 max-lg:min-h-11 rounded-lg bg-brand-purple-soft hover:bg-brand-purple-base hover:text-text-on-purple text-brand-purple-deep font-label-sm text-label-sm font-bold transition-all shadow-xs"
                  >
                    <Icon name="download" className="text-[16px]" /> {boletim.file}
                  </DocumentButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-label-sm font-label-sm text-text-muted">
        <span>Mostrando 3 de 48 boletins arquivados</span>
        <RepositoryButton className="max-lg:min-h-11 text-primary font-bold hover:underline flex items-center gap-1 text-left">
          Acessar Repositório Histórico Completo de Boletins (2020 - 2025) <Icon name="arrow_forward" className="text-[16px]" />
        </RepositoryButton>
      </div>
    </div>
  );
}
