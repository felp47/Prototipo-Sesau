import { BlockLink } from "../block-link";
import { GuideCard } from "../guide-card";
import { Icon } from "../ui/material-icon";
import { InsumosSection } from "./insumos-section";
import { MedicamentosSection } from "./medicamentos-section";
import { ReferenciaSection } from "./referencia-section";

/** Blocos da área de Farmácia; cada página escolhe quais exibir */
export type FarmaciaBlock = "medicamentos" | "insumos";

const TABS = [
  { id: "bloco-medicamentos", icon: "vaccines", label: "Remédios do SUS" },
  { id: "bloco-insumos", icon: "nutrition", label: "Materiais e fórmulas" },
  { id: "farmacia-central", icon: "local_pharmacy", label: "Farmácia Central" },
];

const GUIDE = [
  { id: "bloco-medicamentos", icon: "search_check", label: "Buscar remédio" },
  { id: "documentacao-necessaria", icon: "description", label: "Documentos para retirar" },
  { id: "bloco-insumos", icon: "inventory_2", label: "Fórmulas e fraldas" },
  { id: "fluxo-triagem", icon: "account_tree", label: "Como pedir fórmulas e materiais" },
  { id: "farmacia-central", icon: "store", label: "Farmácia Central" },
];

const STATS = [
  { value: "184", label: "Remédios na lista do SUS" },
  { value: "Em validação", label: "Locais de retirada" },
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
        <div className="flex max-lg:flex-wrap items-center gap-3 overflow-x-auto pb-4 mb-8 max-lg:mb-4">
          {TABS.map((tab, index) => (
            <BlockLink
              key={tab.id}
              id={tab.id}
              visible={visible}
              className={`px-5 py-3 rounded-lg font-label-lg text-label-lg shadow-xs flex items-center gap-2 lg:whitespace-nowrap ${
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
              <span>Farmácia do SUS</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-brand-purple-deep tracking-tight">Farmácia</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
              Veja quais remédios o SUS oferece em Camaçari, onde retirar e como pedir fórmulas alimentares e materiais.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-center pt-2">
          {STATS.map((stat) => (
            <div key={stat.label} className="p-3 bg-surface-canvas rounded-lg">
              <span className="block font-headline-md text-headline-md sm:font-headline-lg sm:text-headline-lg text-brand-purple-deep font-bold">{stat.value}</span>
              <span className="font-label-sm text-label-sm text-text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
        <BlockLink
          id="farmacia-central"
          visible={visible}
          className="text-center font-label-sm text-label-sm font-bold text-brand-purple-base hover:text-brand-purple-dark flex items-center justify-center gap-1 pt-1 max-lg:min-h-11"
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
      <GuideCard eyebrow="Nesta área" title="Farmácia">
        <nav className="flex flex-col gap-1.5" aria-label="Farmácia">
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
      </GuideCard>
      <div className="bg-status-warning-bg p-space-md rounded-xl shadow-xs text-status-warning flex flex-col gap-2">
        <div className="flex items-center gap-2 font-label-md text-label-md font-bold">
          <Icon name="info" className="text-[22px]" />
          <span>Importante</span>
        </div>
        <p className="font-body-md text-body-md leading-relaxed text-on-surface">
          Esta página serve para orientar. Para retirar o remédio, ele precisa estar disponível na farmácia e você precisa levar a <strong>receita original do SUS, válida e carimbada</strong>.
        </p>
      </div>
      <div className="bg-brand-purple-deep text-text-on-purple p-space-md rounded-xl shadow-md flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Icon name="call" className="text-primary-fixed-dim text-[24px]" />
          <span className="font-headline-sm text-headline-sm font-bold">Telefone da Farmácia</span>
        </div>
        <p className="font-body-md text-body-md text-primary-fixed">Para dúvidas sobre remédios e pedidos especiais:</p>
        <div className="bg-white/10 p-3 rounded-lg flex items-center justify-between">
          <span className="font-label-md text-label-md font-semibold text-white">Telefone em validação pela SESAU</span>
        </div>
      </div>
    </aside>
  );
}
