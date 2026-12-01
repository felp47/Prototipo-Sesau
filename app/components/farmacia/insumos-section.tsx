import { Icon } from "../ui/material-icon";

const PROGRAMS = [
  {
    tag: "Nutrição",
    icon: "nutrition",
    title: "Fórmulas alimentares",
    text: "Para crianças com alergia ao leite de vaca (APLV), bebês prematuros com indicação do pediatra e pessoas com câncer ou idosos que se alimentam por sonda.",
    items: ["Fórmulas especiais para alergia ao leite", "Dietas por sonda com mais calorias e proteínas"],
    cta: { label: "Como pedir", icon: "arrow_forward", className: "bg-secondary text-on-secondary hover:bg-secondary/90" },
  },
  {
    tag: "Pacientes acamados",
    icon: "healing",
    title: "Fraldas e bolsas de ostomia",
    text: "Fraldas para idosos acamados, sondas, curativos para feridas e bolsas para pessoas com ostomia cadastradas na SESAU.",
    items: ["Fraldas para adultos (P, M, G e GG)", "Curativos, fitas e bolsas coletoras"],
    cta: { label: "Como cadastrar o paciente", icon: "person_add", className: "bg-brand-purple-base text-text-on-purple hover:bg-brand-purple-dark" },
  },
];

const STEPS = [
  { icon: "assignment", title: "Laudo", text: "Peça ao médico ou nutricionista do SUS um laudo com o diagnóstico (CID-10) e a receita." },
  { icon: "manage_accounts", title: "Conversa com assistente social", text: "Na sede da SESAU ou por visita em casa da equipe do seu posto de saúde." },
  { icon: "task_alt", title: "Aprovação", text: "Uma equipe da SESAU define a quantidade por mês e emite o cartão de retirada." },
  { icon: "local_shipping", title: "Retirada", text: "Na Farmácia Central ou no posto de referência da Orla, nas datas marcadas." },
];

const DOCUMENTS = [
  "Receita e laudo com menos de 60 dias",
  "Comprovante de endereço em Camaçari, no nome do paciente ou do responsável",
  "Cartão SUS e RG ou CPF autenticados",
  "Se o paciente for acamado: termo de representação e RG do responsável",
];

/** Bloco "Insumos e Nutrição Especial" */
export function InsumosSection() {
  return (
    <div className="scroll-mt-48 flex flex-col gap-space-lg pt-6" id="bloco-insumos">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline-lg text-headline-lg text-brand-purple-deep">Materiais e fórmulas</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Fórmulas alimentares, fraldas e outros materiais entregues com regularidade pelo SUS.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
        {PROGRAMS.map((program) => (
          <div key={program.title} className="bg-surface-card rounded-xl shadow-md p-space-lg flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-brand-purple-soft text-brand-purple-deep font-label-sm text-label-sm font-bold">{program.tag}</span>
                <Icon name={program.icon} className="text-brand-purple-vivid text-[28px]" />
              </div>
              <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep font-bold">{program.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{program.text}</p>
              <div className="p-3 bg-surface-canvas rounded-lg space-y-1">
                <span className="font-label-sm text-label-sm font-bold text-brand-purple-deep block">O que é oferecido:</span>
                {program.items.map((item) => (
                  <p key={item} className="text-label-sm font-label-sm text-text-muted">
                    • {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="pt-6">
              <a
                className={`w-full min-h-12 py-2 px-2 rounded-lg font-label-md text-label-md font-semibold flex items-center justify-center gap-2 transition-all ${program.cta.className}`}
                href="#fluxo-triagem"
              >
                <span>{program.cta.label}</span>
                <Icon name={program.cta.icon} className="text-[18px]" />
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-surface-card rounded-xl shadow-md p-space-lg flex flex-col gap-6" id="fluxo-triagem">
        <div>
          <span className="font-label-sm text-label-sm uppercase font-bold text-brand-purple-base tracking-wider">Passo a passo</span>
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep mt-1">Como pedir fórmulas e materiais</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">São quatro etapas:</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STEPS.map((step, index) => (
            <div key={step.title} className="p-4 rounded-xl bg-surface-canvas flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-full bg-brand-purple-deep text-white font-bold text-label-md flex items-center justify-center">{index + 1}</span>
                <Icon name={step.icon} className="text-brand-purple-vivid text-[22px]" />
              </div>
              <div>
                <h4 className="font-label-lg text-label-lg font-bold text-brand-purple-deep">{step.title}</h4>
                <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-brand-purple-soft/50 flex flex-col gap-2">
          <span className="font-label-md text-label-md font-bold text-brand-purple-deep flex items-center gap-2">
            <Icon name="folder_shared" className="text-[20px]" /> Documentos para fazer o pedido:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-label-sm font-label-sm text-on-surface-variant pt-1">
            {DOCUMENTS.map((item) => (
              <div key={item}>✓ {item}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
