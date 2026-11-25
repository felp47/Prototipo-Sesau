import { BlockLink } from "../block-link";
import { Icon } from "../ui/material-icon";
import { InsumosSection } from "./insumos-section";
import { MedicamentosSection } from "./medicamentos-section";
import { ReferenciaSection } from "./referencia-section";

/** Blocos da área de Farmácia; cada página escolhe quais exibir */
export type FarmaciaBlock = "medicamentos" | "insumos";

const TABS = [
  { id: "bloco-medicamentos", icon: "vaccines", label: "Acesso a Medicamentos (REMUME)" },
  { id: "bloco-insumos", icon: "nutrition", label: "Insumos e Nutrição Especial" },
  { id: "farmacia-central", icon: "local_pharmacy", label: "Polos e Atendimento Central" },
];

const GUIDE = [
  { id: "bloco-medicamentos", icon: "search_check", label: "Consulta de Remédios" },
  { id: "documentacao-necessaria", icon: "description", label: "Documentos & Validade SUS" },
  { id: "bloco-insumos", icon: "inventory_2", label: "Fórmulas & Fraldas" },
  { id: "fluxo-triagem", icon: "account_tree", label: "Fluxo Triagem Social & Nutrição" },
  { id: "farmacia-central", icon: "store", label: "Farmácia Central & Ouvidoria" },
];

const STATS = [
  { value: "184", label: "Itens REMUME" },
  { value: "Em validação", label: "Polos Dispensadores" },
];

export function FarmaciaView({ blocks = ["medicamentos", "insumos"] }: { blocks?: FarmaciaBlock[] }) {
  const medicamentos = blocks.includes("medicamentos");
  const insumos = blocks.includes("insumos");
  const visible = [
    ...(medicamentos ? ["bloco-medicamentos", "documentacao-necessaria"] : []),
    ...(insumos ? ["bloco-insumos", "fluxo-triagem"] : []),
    "farmacia-central",
  ];

  return (
    <>
      <FarmaciaHero visible={visible} />
      <section className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl w-full">
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8">
          {TABS.map((tab, index) => (
            <BlockLink
              key={tab.id}
              id={tab.id}
              visible={visible}
              className={`px-5 py-3 rounded-lg font-label-lg text-label-lg shadow-xs flex items-center gap-2 whitespace-nowrap ${
                index === 0 ? "bg-brand-purple-base text-text-on-purple" : "bg-surface-card hover:bg-brand-purple-soft text-brand-purple-deep transition-colors"
              }`}
            >
              <Icon name={tab.icon} className="text-[20px]" />
              <span>{tab.label}</span>
            </BlockLink>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          <FarmaciaAside visible={visible} />
          <div className="lg:col-span-8 flex flex-col gap-space-2xl min-w-0">
            {medicamentos && <MedicamentosSection />}
            {insumos && <InsumosSection />}
            <ReferenciaSection />
          </div>
        </div>
      </section>
    </>
  );
}

function FarmaciaHero({ visible }: { visible: string[] }) {
  return (
    <section className="relative w-full bg-surface-container-high/40 pb-10 pt-6">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div className="lg:col-span-8 flex flex-col gap-space-xs">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-brand-purple-soft text-brand-purple-deep font-label-sm text-label-sm font-bold">
              <Icon name="medication" className="text-[16px] text-brand-purple-vivid" />
              <span>Assistência Farmacêutica Municipal</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-brand-purple-deep tracking-tight">Farmácia Municipal e Insumos Especiais</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
              Consulte a lista padronizada de medicamentos fornecidos pelo SUS em Camaçari (REMUME), orientações de retirada nas farmácias dos postos e acesso a fórmulas alimentares e materiais
              especiais.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-center pt-2">
          {STATS.map((stat) => (
            <div key={stat.label} className="p-3 bg-surface-canvas rounded-lg">
              <span className="block font-headline-lg text-headline-lg text-brand-purple-deep font-bold">{stat.value}</span>
              <span className="font-label-sm text-label-sm text-text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
        <BlockLink
          id="farmacia-central"
          visible={visible}
          className="text-center font-label-sm text-label-sm font-bold text-brand-purple-base hover:text-brand-purple-dark flex items-center justify-center gap-1 pt-1"
        >
          <span>Ver horários da Farmácia Central</span>
          <Icon name="arrow_downward" className="text-[16px]" />
        </BlockLink>
      </div>
    </section>
  );
}

function FarmaciaAside({ visible }: { visible: string[] }) {
  return (
    <aside className="lg:col-span-4 flex flex-col gap-space-md">
      <div className="bg-surface-card p-space-md rounded-xl shadow-md">
        <div className="pb-3 mb-3">
          <span className="font-label-sm text-label-sm uppercase font-bold text-brand-purple-base tracking-wider">Arquitetura de Serviços</span>
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep mt-1">Guia de Farmácia</h3>
        </div>
        <nav className="flex flex-col gap-1.5" aria-label="Guia de Farmácia">
          {GUIDE.map((item, index) => (
            <BlockLink
              key={item.id}
              id={item.id}
              visible={visible}
              className={`flex items-center justify-between p-3 rounded-lg font-label-md text-label-md transition-all ${
                index === 0 ? "bg-brand-purple-soft text-brand-purple-deep font-semibold" : "text-on-surface-variant hover:bg-brand-purple-soft hover:text-brand-purple-deep"
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon name={item.icon} className={`text-[20px] ${index === 0 ? "text-brand-purple-vivid" : "text-text-muted"}`} />
                <span>{item.label}</span>
              </div>
              <Icon name="chevron_right" className="text-[18px]" />
            </BlockLink>
          ))}
        </nav>
      </div>
      <div className="bg-status-warning-bg p-space-md rounded-xl shadow-xs text-status-warning flex flex-col gap-2">
        <div className="flex items-center gap-2 font-label-md text-label-md font-bold">
          <Icon name="info" className="text-[22px]" />
          <span>Aviso Ético e Cidadão</span>
        </div>
        <p className="font-body-md text-body-md leading-relaxed text-on-surface">
          Este painel é um <strong>guia de orientação e padronização</strong> das farmácias públicas de Camaçari. A dispensação presencial está condicionada à disponibilidade física momentânea de lote e
          apresentação de receita médica original válida carimbada pelo SUS.
        </p>
      </div>
      <div className="bg-brand-purple-deep text-text-on-purple p-space-md rounded-xl shadow-md flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Icon name="call" className="text-primary-fixed-dim text-[24px]" />
          <span className="font-headline-sm text-headline-sm font-bold">Canal da Farmácia</span>
        </div>
        <p className="font-body-md text-body-md text-primary-fixed">Dúvidas sobre disponibilidade ou processos administrativos especiais:</p>
        <div className="bg-white/10 p-3 rounded-lg flex items-center justify-between">
          <span className="font-label-md text-label-md font-semibold text-white">Telefone em validação pela SESAU</span>
        </div>
      </div>
    </aside>
  );
}
