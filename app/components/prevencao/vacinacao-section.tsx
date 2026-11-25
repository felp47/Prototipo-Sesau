import Image from "next/image";
import Link from "next/link";
import { POSTOS_HREF } from "../../lib/site-map";
import { Icon } from "../ui/material-icon";
import { PrevencaoHeading } from "./section-heading";
import { VaccineRooms } from "./vaccine-rooms";

/** Bloco "Notícias e Campanhas Ativas de Vacinação" */
export function VacinacaoSection({ news, requirements }: { news: boolean; requirements: boolean }) {
  return (
    <section className="flex flex-col gap-space-lg scroll-mt-64" id="bloco-1-2">
      <PrevencaoHeading
        eyebrow="Programa Municipal de Imunização (PNI Camaçari)"
        title="Notícias e Campanhas Ativas de Vacinação"
        text="Acompanhe o cronograma das ações volantes, as unidades básicas de atendimento e as vacinas em destaque disponíveis em todas as regiões do município."
      />
      {news && <VaccineNews />}
      {requirements && <VaccineRequirements />}
    </section>
  );
}

function VaccineNews() {
  return (
    <div id="noticias-vacinacao" className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
      <div className="lg:col-span-8 flex flex-col gap-space-md">
        <CampaignCard />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {VACCINES.map((vaccine) => (
            <VaccineCard key={vaccine.title} {...vaccine} />
          ))}
        </div>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-space-md">
        <div className="bg-surface-card rounded-2xl p-space-lg shadow-xs flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center gap-space-sm mb-space-sm">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-status-success-bg text-status-success flex items-center justify-center font-bold">
                <Icon name="pin_drop" className="text-[24px]" />
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep">Salas de Vacina</h3>
                <p className="font-label-sm text-label-sm text-text-muted">Unidades da base demonstrativa</p>
              </div>
            </div>
            <VaccineRooms />
          </div>
          <Link
            className="mt-space-md w-full py-3 rounded-xl bg-primary text-text-on-purple font-label-md text-label-md font-semibold text-center hover:bg-brand-purple-dark transition-all flex items-center justify-center gap-2"
            href={POSTOS_HREF}
          >
            <Icon name="map" className="text-[20px]" /> Ver Postos de Saúde
          </Link>
        </div>
      </div>
    </div>
  );
}

function CampaignCard() {
  return (
    <div className="bg-surface-card rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-shadow group flex flex-col md:flex-row">
      <div className="md:w-5/12 relative h-56 md:h-auto overflow-hidden bg-surface-container">
        <Image
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          src="/images/campanha-influenza.jpg"
          alt="Profissional de enfermagem aplicando vacina em uma criança ao lado da mãe"
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 768px) 42vw, 100vw"
        />
        <span className="absolute top-3 left-3 bg-secondary text-text-on-purple font-label-sm text-label-sm px-2.5 py-1 rounded-full font-bold shadow-md">Campanha em Andamento</span>
      </div>
      <div className="p-space-lg md:w-7/12 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-space-xs text-text-muted font-label-sm text-label-sm mb-2">
            <Icon name="calendar_today" className="text-[16px]" />
            <span>10 a 30 de Abril de 2025</span>
            <span>•</span>
            <span>Sede e Costa de Camaçari</span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep font-bold mb-2 group-hover:text-primary transition-colors">
            Campanha Nacional de Vacinação contra a Gripe (Influenza) e Atualização da Caderneta
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
            Público prioritário ampliado: idosos a partir de 60 anos, gestantes, puérperas, crianças de 6 meses a menores de 6 anos e trabalhadores da saúde e educação. Doses disponíveis nas Unidades Básicas de Saúde.
          </p>
        </div>
        <div className="pt-4 mt-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-label-sm text-label-sm font-semibold text-secondary flex items-center gap-1">
            <Icon name="verified" className="text-[18px]" /> Dose Única Anual
          </span>
          <Link
            className="inline-flex items-center px-space-md py-2 max-lg:min-h-11 rounded-lg bg-brand-purple-soft hover:bg-brand-purple-base hover:text-text-on-purple text-brand-purple-deep font-label-sm text-label-sm font-bold transition-all"
            href={POSTOS_HREF}
          >
            Ver Postos Abertos
          </Link>
        </div>
      </div>
    </div>
  );
}

type Vaccine = {
  image: string;
  alt: string;
  tag: string;
  tagClassName: string;
  audience: string;
  title: string;
  text: string;
  note: string;
  link: { label: string; href: string };
};

const VACCINES: Vaccine[] = [
  {
    image: "/images/vacina-hpv.jpg",
    alt: "Estudantes adolescentes recebendo orientação sobre imunização contra o HPV em escola",
    tag: "Dose Única Nacional",
    tagClassName: "bg-primary",
    audience: "Adolescentes de 9 a 14 anos",
    title: "Imunização contra HPV em Dose Única em todas as UBS",
    text: "Nova diretriz do Ministério da Saúde adotada pela SESAU: uma única aplicação garante proteção integral contra os principais subtipos do vírus.",
    note: "Horário: 08h às 16h",
    link: { label: "Saiba mais", href: "/prevencao/noticias-imunizacao/campanhas-de-vacina" },
  },
  {
    image: "/images/vacina-bcg-hepatite.jpg",
    alt: "Profissionais de saúde examinando a caderneta de um recém-nascido na maternidade",
    tag: "Recém-Nascidos",
    tagClassName: "bg-brand-purple-dark",
    audience: "Maternidade e Policlínica",
    title: "Aplicação de BCG e Hepatite B na Alta Hospitalar",
    text: "Bebês nascidos em Camaçari recebem as primeiras doses na própria maternidade ou com agendamento nas unidades polo. Dias e locais em validação pela SESAU.",
    note: "Polos em validação pela SESAU",
    link: { label: "Ver escala", href: POSTOS_HREF },
  },
];

function VaccineCard({ image, alt, tag, tagClassName, audience, title, text, note, link }: Vaccine) {
  return (
    <div className="bg-surface-card rounded-xl p-space-md shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="relative h-36 rounded-lg overflow-hidden mb-3 bg-surface-container">
          <Image className="object-cover" src={image} alt={alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" />
          <span className={`absolute top-2 left-2 text-text-on-purple font-label-sm text-label-sm px-2 py-0.5 rounded-full font-bold ${tagClassName}`}>{tag}</span>
        </div>
        <span className="font-label-sm text-label-sm text-text-muted">{audience}</span>
        <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold mt-1 mb-2">{title}</h4>
        <p className="font-body-md text-body-md text-on-surface-variant">{text}</p>
      </div>
      <div className="mt-4 pt-3 flex flex-wrap items-center justify-between gap-x-2">
        <span className="text-label-sm font-label-sm text-text-muted">{note}</span>
        <Link className="inline-flex items-center max-lg:min-h-11 text-primary font-bold font-label-sm text-label-sm hover:underline" href={link.href}>
          {link.label}
        </Link>
      </div>
    </div>
  );
}

const REQUIREMENTS = [
  {
    icon: "badge",
    title: "1. Documento com Foto",
    text: "RG, CNH oficial com foto ou Carteira de Trabalho física ou digital. No caso de crianças, Certidão de Nascimento acompanhada do documento do responsável.",
    note: "Obrigatório para identificação",
    noteIcon: "check_circle",
    noteClassName: "text-secondary",
  },
  {
    icon: "credit_card",
    title: "2. Cartão SUS ou CPF",
    text: "O Cartão Nacional de Saúde (CNS) impresso ou digital, ou o número do CPF para sincronização imediata no Conecte SUS do Governo Federal.",
    note: "Emissão na hora se não possuir",
    noteIcon: "check_circle",
    noteClassName: "text-secondary",
  },
  {
    icon: "menu_book",
    title: "3. Caderneta de Vacinação",
    text: "O livreto físico de vacinação para conferência das doses anteriores e aprazamento dos próximos reforços pediátricos ou de adultos.",
    note: "Se perdeu, nova via é aberta",
    noteIcon: "info",
    noteClassName: "text-status-warning",
  },
];

/** "O que levar para se vacinar" */
function VaccineRequirements() {
  return (
    <div className="bg-brand-purple-soft rounded-2xl p-space-lg md:p-space-xl scroll-mt-64 relative overflow-hidden" id="requisitos-vacina">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md mb-space-lg">
        <div>
          <span className="font-label-sm text-label-sm bg-primary text-text-on-purple px-3 py-1 rounded-full font-bold">Orientações ao Cidadão</span>
          <h3 className="font-headline-lg text-headline-lg text-brand-purple-deep mt-2">O que levar para se vacinar em Camaçari?</h3>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mt-1">
            Para garantir o registro correto no sistema e-SUS Nacional e o acompanhamento do seu esquema de imunização, compareça à sala de vacina com os documentos abaixo:
          </p>
        </div>
        <div className="flex items-center gap-2 bg-surface-card px-4 py-2.5 rounded-xl shadow-xs">
          <Icon name="how_to_reg" className="text-secondary text-[24px]" />
          <div className="text-label-sm font-label-sm">
            <span className="font-bold text-on-surface block">Atendimento Gratuito SUS</span>
            <span className="text-text-muted">Sem cobrança de qualquer taxa</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        {REQUIREMENTS.map((item) => (
          <div key={item.title} className="bg-surface-card p-space-md rounded-xl shadow-xs flex flex-col gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
              <Icon name={item.icon} className="text-[28px]" />
            </div>
            <div>
              <h4 className="font-headline-sm text-headline-sm text-brand-purple-deep font-bold">{item.title}</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">{item.text}</p>
            </div>
            <div className={`mt-auto pt-2 text-label-sm font-label-sm font-semibold flex items-center gap-1 ${item.noteClassName}`}>
              <Icon name={item.noteIcon} className="text-[16px]" /> {item.note}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
