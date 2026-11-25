import Link from "next/link";
import { ESTOQUE_HREF, POSTOS_HREF, highlightPostos, highlightRegulacao, highlightUpa, highlightZoonoses } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";
import { HomeSectionHeading } from "./section-heading";

const TAG = {
  success: "bg-status-success-bg text-secondary font-semibold",
  purple: "bg-brand-purple-soft text-brand-purple-deep font-semibold",
  warning: "bg-status-warning-bg text-status-warning font-semibold",
  emergency: "bg-status-emergency-bg text-status-emergency font-bold animate-pulse",
};

const CTA = {
  default: "bg-surface-card hover:bg-brand-purple-base hover:text-white text-brand-purple-deep",
  secondary: "bg-secondary hover:bg-secondary-fixed-dim hover:text-on-secondary-fixed text-white",
  emergency: "bg-status-emergency hover:bg-red-700 text-white",
};

type Service = {
  icon: string;
  tag: string;
  title: string;
  text: string;
  tagStyle: keyof typeof TAG;
  cta: { label: string; icon: string; href: string; style?: keyof typeof CTA };
  emergency?: boolean;
};

const SERVICES: Service[] = [
  {
    icon: "pill",
    tag: "Estoque Online",
    title: "Remédios nos Postos",
    text: "Consulte a disponibilidade de medicamentos padronizados (REMUME) e farmácias distritais em Camaçari.",
    tagStyle: "success",
    cta: { label: "Consultar Estoque de Medicamentos", icon: "search", href: ESTOQUE_HREF },
  },
  { ...highlightPostos, tagStyle: "purple", cta: { label: "Ver Postos de Saúde", icon: "map", href: POSTOS_HREF } },
  {
    ...highlightUpa,
    tagStyle: "emergency",
    cta: { label: "Ver UPAs e Pronto Atendimento", icon: "navigation", href: "/upa-24h", style: "emergency" },
    emergency: true,
  },
  {
    ...highlightRegulacao,
    tagStyle: "success",
    cta: { label: "Acompanhar Regulação", icon: "fact_check", href: "/servicos-clinicos/regulacao-agendamentos", style: "secondary" },
  },
  {
    icon: "vaccines",
    tag: "Todas as Idades",
    title: "Calendário de Vacinação",
    text: "Esquemas vacinais para crianças, gestantes, idosos e campanhas ativas de Influenza e Covid-19 no município.",
    tagStyle: "purple",
    cta: { label: "Ver Campanhas de Vacina", icon: "event_note", href: "/prevencao/noticias-imunizacao" },
  },
  {
    ...highlightZoonoses,
    tagStyle: "warning",
    cta: { label: "Agendar Castramóvel & Focos", icon: "pets", href: "/vigilancia-sanitaria/servicos-veterinarios" },
  },
];

export function PriorityServices() {
  return (
    <section id="servicos-prioritarios" className="bg-surface-card py-12 lg:py-16 shadow-inner">
      <div className="max-w-7xl mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <HomeSectionHeading
          eyebrow="Serviços Essenciais ao Cidadão"
          eyebrowClassName="text-status-success"
          title="Serviços Prioritários Mais Buscados"
          text="Ações frequentes da população para acesso descomplicado no dia a dia."
          link={{ label: "Ver catálogo completo de postos e rotinas", href: POSTOS_HREF }}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, tag, tagStyle, title, text, cta, emergency }: Service) {
  return (
    <div className="bg-surface-canvas rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden">
      {emergency && <div className="w-full h-1.5 bg-status-emergency absolute top-0 left-0" />}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              emergency ? "bg-status-emergency-bg text-status-emergency" : "bg-brand-purple-soft text-brand-purple-base"
            }`}
          >
            <Icon name={icon} className="text-[26px]" />
          </div>
          <span className={`px-3 py-1 rounded-full font-label-sm text-label-sm ${TAG[tagStyle]}`}>{tag}</span>
        </div>
        <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep">{title}</h3>
        <p className="font-body-md text-body-md text-on-surface-variant mt-2">{text}</p>
      </div>
      <div className="mt-6">
        <Link
          className={`w-full min-h-11 py-1.5 px-2 rounded-lg font-label-md text-label-md flex items-center justify-center gap-2 transition-all shadow-xs ${CTA[cta.style ?? "default"]}`}
          href={cta.href}
        >
          <Icon name={cta.icon} className="text-[18px]" />
          <span>{cta.label}</span>
        </Link>
      </div>
    </div>
  );
}
