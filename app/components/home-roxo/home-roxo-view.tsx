import Link from "next/link";
import { CARTA_DE_SERVICOS_URL, PORTARIAS_HREF } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";
import { RoxoSearch } from "./roxo-search";

const NOTICIAS_HREF = "/prevencao/noticias-imunizacao/ultimas-noticias";

const SERVICES = [
  {
    icon: "medication",
    title: "Remédios nos Postos",
    text: "Consulte orientações oficiais sobre a disponibilidade e retirada de medicamentos nos postos e farmácias municipais.",
    cta: "Acessar orientações",
  },
  {
    icon: "domain",
    title: "Postos de Saúde",
    text: "Encontre a USF ou UBS de referência do seu bairro, horários de funcionamento, contatos e profissionais.",
    cta: "Consultar unidades",
  },
  {
    icon: "emergency",
    title: "Emergência e UPA",
    text: "Orientações para pronto atendimento 24h, UPAs do município e quando acionar o SAMU 192.",
    cta: "Ver pontos de emergência",
  },
  {
    icon: "calendar_month",
    title: "Marcar Consulta",
    text: "Veja o passo a passo para consultas médicas gerais, especialidades, exames e laudos pela rede municipal.",
    cta: "Ver fluxo de marcação",
  },
  {
    icon: "vaccines",
    title: "Vacinação",
    text: "Confira o calendário vacinal do PNI, salas de vacina abertas e campanhas ativas para todas as idades.",
    cta: "Ver calendário e locais",
  },
  {
    icon: "pets",
    title: "Dengue, Animais e Cuidados",
    text: "Orientações de prevenção a arboviroses, denúncia de focos, controle de zoonoses e vacinação antirrábica.",
    cta: "Ver serviços de controle",
  },
];

const NEWS = [
  {
    icon: "campaign",
    label: "[Campanha Oficial SESAU]",
    caption: "Vacinação nas Unidades Básicas",
    eyebrow: "SAÚDE PÚBLICA · COMUNICADO",
    title: "Campanha de multivacinação é intensificada nas unidades de saúde de Camaçari",
    text: "Equipes de saúde acolhem crianças, jovens e adultos para atualização da caderneta em todos os distritos municipais.",
  },
  {
    icon: "local_pharmacy",
    label: "[Assistência Farmacêutica]",
    caption: "Distribuição e Farmácias Municipais",
    eyebrow: "FARMÁCIA · ATENDIMENTO",
    title: "Orientações para retirada de medicamentos e insumos essenciais na rede",
    text: "Consulte quais documentos levar e os horários de atendimento das farmácias públicas da sede e da costa.",
  },
  {
    icon: "pest_control",
    label: "[Vigilância Ambiental]",
    caption: "Ações nos Bairros",
    eyebrow: "PREVENÇÃO · VIGILÂNCIA",
    title: "Agentes de combate a endemias intensificam vistorias preventivas contra a Dengue",
    text: "Ações de conscientização e eliminação de focos do mosquito Aedes aegypti acontecem semanalmente nos bairros.",
  },
];

const OTHER_LINKS = [
  { icon: "description", title: "Carta de Serviços", text: "Catálogo oficial da prefeitura ↗", href: CARTA_DE_SERVICOS_URL, external: true },
  { icon: "clinical_notes", title: "Saúde para Profissionais", text: "Protocolos e notas técnicas", href: PORTARIAS_HREF },
  { icon: "groups", title: "Conselho de Saúde", text: "Participação social e reuniões", href: PORTARIAS_HREF },
  { icon: "folder", title: "Documentos e Editais", text: "Relatórios e transparência", href: PORTARIAS_HREF },
];

/** Home alternativa (tema roxo) */
export function HomeRoxoView() {
  return (
    <div className="bg-[#fbf7fa] text-slate-800 leading-normal">
      <RoxoHero />
      <section aria-labelledby="titulo-busca" className="bg-white border-b border-purple-100 py-10 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2" id="titulo-busca">
            Qual serviço de saúde você está procurando?
          </h2>
          <p className="text-sm text-slate-600 mb-6 font-normal">Digite um serviço, uma dúvida ou o nome de uma unidade de saúde em Camaçari.</p>
          <RoxoSearch />
        </div>
      </section>
      <RoxoServices />
      <section aria-label="Avisos Oficiais" className="bg-brand-purple-light border-y border-purple-200 py-4 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <span className="px-2.5 py-1 bg-brand-purple-base text-white font-bold text-[11px] rounded-md uppercase tracking-wider shrink-0">Aviso SESAU</span>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">Campanhas ativas e orientações aos cidadãos: consulte os canais oficiais e salas de atendimento.</p>
          </div>
          <Link className="text-xs font-bold text-brand-purple-base hover:text-[#5c225e] hover:underline flex items-center space-x-1 shrink-0" href={NOTICIAS_HREF}>
            <span>Ver todos os avisos</span>
            <Icon name="arrow_forward" className="text-[14px]" />
          </Link>
        </div>
      </section>
      <RoxoNews />
      <section aria-labelledby="titulo-outros-acessos" className="bg-white border-t border-purple-100 py-10 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-5" id="titulo-outros-acessos">
            Outros acessos municipais
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {OTHER_LINKS.map((item) => (
              <Link
                key={item.title}
                className="bg-brand-purple-light border border-purple-200/80 rounded-xl p-4 text-center hover:border-brand-purple-base hover:bg-[#f5e7f7] transition-all group"
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon name={item.icon} className="text-brand-purple-base text-[24px] mb-1" />
                <div className="text-xs font-bold text-slate-800 group-hover:text-brand-purple-base">{item.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{item.text}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function RoxoHero() {
  return (
    <section className="bg-linear-to-r/srgb from-[#5c225e] via-brand-purple-base to-[#8d3c90] text-white py-12 px-6 lg:px-12 relative overflow-hidden shadow-inner">
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none flex items-center justify-center">
        <Icon name="volunteer_activism" className="text-[280px]" />
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        <div className="flex items-center space-x-6 max-w-3xl">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-white/30 bg-white/10 flex items-center justify-center shrink-0 shadow-lg backdrop-blur-xs">
            <Icon name="vaccines" className="text-[44px] sm:text-[54px] text-white" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight sm:leading-10">Secretaria da Saúde (SESAU)</h2>
            <p className="text-sm sm:text-base text-purple-100 mt-2 font-normal leading-relaxed sm:leading-6">
              Atendimento público, acolhimento humanizado e assistência do SUS para todos os cidadãos de Camaçari.
            </p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 text-xs text-purple-50 shrink-0 w-full md:w-auto shadow-md">
          <div className="space-y-2">
            <div>
              <span className="text-[10px] leading-4 uppercase font-bold text-purple-200 tracking-wider block">Responsável</span>
              <span className="text-sm font-semibold text-white">Rosângela Oliveira Santos de Almeida</span>
            </div>
            <div className="pt-2 border-t border-white/15 flex items-center space-x-2">
              <Icon name="call" className="text-[16px] text-purple-200" />
              <div>
                <span className="text-[10px] leading-4 uppercase font-bold text-purple-200 tracking-wider block">Telefone oficial</span>
                <a href="tel:7136216824" className="text-sm font-bold text-white hover:underline">
                  71 3621-6824
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoxoServices() {
  return (
    <section aria-labelledby="titulo-servicos-rapidos" className="py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight" id="titulo-servicos-rapidos">
            Serviços prioritários ao cidadão
          </h2>
          <p className="text-sm text-slate-500 mt-1">Acesso direto aos principais fluxos de acolhimento e atendimento do município</p>
        </div>
        <span className="text-xs text-brand-purple-base font-semibold bg-brand-purple-light px-3 py-1.5 rounded-lg border border-purple-200">6 serviços essenciais</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, index) => (
          <article
            key={service.title}
            className="bg-white border-2 border-slate-200 hover:border-brand-purple-base rounded-2xl p-6 flex flex-col justify-between transition-all hover:shadow-md group"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-xl bg-brand-purple-light border border-purple-200 flex items-center justify-center text-brand-purple-base group-hover:bg-brand-purple-base group-hover:text-white transition-colors"
                >
                  <Icon name={service.icon} className="text-[26px]" />
                </div>
                <span className="text-[11px] font-mono text-purple-400 uppercase tracking-wider font-semibold">{`[Serviço 0${index + 1}]`}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1.5 group-hover:text-brand-purple-base transition-colors">{service.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed sm:leading-5 mb-6">{service.text}</p>
            </div>
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-semibold text-brand-purple-base">
              <span>{service.cta}</span>
              <Icon name="arrow_forward" className="text-[18px] group-hover:translate-x-1 transition-transform" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function RoxoNews() {
  return (
    <section aria-labelledby="titulo-noticias" className="py-12 px-6 lg:px-12 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight" id="titulo-noticias">
            Notícias e campanhas da saúde
          </h2>
          <p className="text-sm text-slate-500 mt-1">Acompanhe comunicados oficiais, mutirões e ações públicas da SESAU Camaçari</p>
        </div>
        <Link href={NOTICIAS_HREF} className="text-xs sm:text-sm font-semibold text-brand-purple-base hover:underline flex items-center gap-1">
          <span>Todas as notícias</span>
          <Icon name="chevron_right" className="text-[16px]" />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {NEWS.map((item) => (
          <article key={item.title} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-full h-48 bg-linear-to-br/srgb from-purple-100 to-slate-100 flex flex-col items-center justify-center text-center p-4 border-b border-slate-100">
                <Icon name={item.icon} className="text-[36px] text-purple-400 mb-1" />
                <span className="text-xs font-mono text-brand-purple-base uppercase tracking-tight font-bold">{item.label}</span>
                <span className="text-[11px] text-slate-500 mt-0.5">{item.caption}</span>
              </div>
              <div className="p-5">
                <span className="text-[11px] font-mono text-purple-600 block mb-1 font-semibold">{item.eyebrow}</span>
                <h3 className="text-base font-bold text-slate-900 leading-snug mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            </div>
            <div className="p-5 pt-0">
              <Link className="text-xs font-bold text-brand-purple-base hover:underline inline-flex items-center space-x-1" href={NOTICIAS_HREF}>
                <span>Ler notícia completa</span>
                <Icon name="arrow_forward" className="text-[14px]" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
