import Link from "next/link";
import { OUVIDORIA_HREF } from "../../lib/site-map";
import { BlockLink } from "../block-link";
import { Icon } from "../ui/material-icon";
import { BoletinsSection } from "./boletins-section";
import { InfectologiaSection } from "./infectologia-section";
import { VacinacaoSection } from "./vacinacao-section";

/** Blocos da área de Prevenção; cada página escolhe quais exibir */
export type PrevencaoBlock = "boletins" | "noticias" | "requisitos" | "infectologia";

const ALL_BLOCKS: PrevencaoBlock[] = ["boletins", "noticias", "requisitos", "infectologia"];

const TABS = [
  { id: "bloco-1-1", icon: "query_stats", label: "Boletins e Monitoramento" },
  { id: "bloco-1-2", icon: "vaccines", label: "Notícias e Vacinação" },
  { id: "bloco-1-3", icon: "biotech", label: "Centro de Infectologia" },
  { id: "requisitos-vacina", icon: "assignment_turned_in", label: "O Que Levar" },
];

export function PrevencaoView({ blocks = ALL_BLOCKS }: { blocks?: PrevencaoBlock[] }) {
  const show = (block: PrevencaoBlock) => blocks.includes(block);
  const vacinacao = show("noticias") || show("requisitos");
  const visible = [
    ...(show("boletins") ? ["bloco-1-1"] : []),
    ...(vacinacao ? ["bloco-1-2"] : []),
    ...(show("requisitos") ? ["requisitos-vacina"] : []),
    ...(show("infectologia") ? ["bloco-1-3"] : []),
  ];

  return (
    <div className="flex flex-col w-full">
      <div className="w-full bg-surface-container-low py-space-sm">
        <div className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop flex items-center justify-between">
          <div className="hidden md:flex items-center gap-2 bg-surface-card px-3 py-1 rounded-full shadow-xs text-label-sm font-label-sm text-secondary">
            <span className="inline-block w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span>Sistema de Alerta Epidemiológico Ativo (Semana Epidemiológica 16/2025)</span>
          </div>
        </div>
      </div>
      <section className="w-full bg-linear-to-b/srgb from-surface-container-low via-surface-card to-surface-canvas pt-space-lg pb-space-2xl">
        <div className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
            <div className="lg:col-span-8 flex flex-col gap-space-sm">
              <div className="flex items-center gap-space-xs">
                <span className="bg-primary text-text-on-purple font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-wider font-bold">Prevenção e Cuidado Contínuo</span>
                <span className="bg-status-success-bg text-status-success font-label-sm text-label-sm px-3 py-1 rounded-full font-semibold">Vigilância em Tempo Real</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg md:font-display-lg md:text-display-lg text-brand-purple-deep leading-tight md:leading-[44px]">Prevenção, Vigilância Epidemiológica e Imunização</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                Orientações preventivas, boletins epidemiológicos oficiais de Camaçari, campanhas ativas de vacinação e serviços especializados do Centro de Infectologia municipal com acesso facilitado e
                humanizado.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="w-full bg-surface-card shadow-xs">
        <div className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xs flex max-lg:flex-wrap items-center gap-space-sm overflow-x-auto scrollbar-none">
          {TABS.map((tab, index) => (
            <BlockLink
              key={tab.id}
              id={tab.id}
              visible={visible}
              className={`px-space-md py-2 max-lg:min-h-11 rounded-full font-label-md text-label-md whitespace-nowrap transition-all flex items-center gap-1.5 ${
                index === 0
                  ? "bg-brand-purple-soft text-brand-purple-deep font-semibold hover:bg-brand-purple-base hover:text-text-on-purple"
                  : "bg-surface-canvas text-on-surface-variant font-medium hover:bg-brand-purple-soft hover:text-brand-purple-deep"
              }`}
            >
              <Icon name={tab.icon} className="text-[18px]" /> {tab.label}
            </BlockLink>
          ))}
        </div>
      </div>
      <div className="w-full max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-2xl flex flex-col gap-space-2xl">
        {show("boletins") && <BoletinsSection />}
        {vacinacao && <VacinacaoSection news={show("noticias")} requirements={show("requisitos")} />}
        {show("infectologia") && <InfectologiaSection />}
        <ContactBanner />
      </div>
    </div>
  );
}

function ContactBanner() {
  return (
    <div className="w-full bg-linear-to-r/srgb from-brand-purple-deep to-primary text-text-on-purple rounded-2xl p-space-lg md:p-space-xl shadow-md flex flex-col md:flex-row items-center justify-between gap-space-lg">
      <div className="flex items-center gap-space-md">
        <div className="w-14 h-14 rounded-full bg-surface-card/10 flex items-center justify-center shrink-0">
          <Icon name="support_agent" className="text-primary-fixed text-[32px]" />
        </div>
        <div>
          <h3 className="font-headline-sm text-headline-sm font-bold">Dúvidas sobre Campanhas ou Vacinação em Camaçari?</h3>
          <p className="font-body-md text-body-md text-primary-fixed-dim mt-0.5">Entre em contato com o Disque Saúde Camaçari ou fale diretamente com a equipe de Vigilância Epidemiológica.</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-space-sm shrink-0">
        <a
          className="px-space-md py-3 rounded-xl bg-surface-card text-brand-purple-deep hover:bg-brand-purple-soft font-label-md text-label-md font-bold transition-all shadow-xs flex items-center gap-2"
          href="tel:7136216824"
        >
          <Icon name="phone" className="text-[20px]" /> (71) 3621-6824
        </a>
        <Link
          className="px-space-md py-3 rounded-xl bg-primary-container hover:bg-brand-purple-vivid text-text-on-purple font-label-md text-label-md font-semibold transition-all flex items-center gap-2"
          href={OUVIDORIA_HREF}
        >
          <Icon name="chat" className="text-[20px]" /> WhatsApp Saúde
        </Link>
      </div>
    </div>
  );
}
