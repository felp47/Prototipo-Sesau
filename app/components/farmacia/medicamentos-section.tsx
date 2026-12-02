import { Suspense, type ReactNode } from "react";
import { Icon } from "../ui/material-icon";
import { MedicineTable, MedicineTableFromUrl } from "./medicine-table";

const DOCUMENTS: { icon: string; title: string; content: ReactNode }[] = [
  {
    icon: "prescriptions",
    title: "Receita original",
    content: "Feita por profissional do SUS ou de serviço conveniado. Precisa ter assinatura (no papel ou digital) e não pode estar rasurada.",
  },
  {
    icon: "badge",
    title: "Documentos do paciente",
    content: "Cartão SUS, RG ou CNH (no papel ou digital) e comprovante de residência atual em Camaçari.",
  },
  {
    icon: "history_toggle_off",
    title: "Validade da receita",
    content: (
      <ul className="font-body-md text-body-md text-on-surface-variant list-disc list-inside space-y-1">
        <li>
          <strong>Antibióticos:</strong> até 10 dias.
        </li>
        <li>
          <strong>Controlados:</strong> até 30 dias.
        </li>
        <li>
          <strong>Uso contínuo:</strong> até 180 dias.
        </li>
      </ul>
    ),
  },
];

/** Bloco "Consulta de Medicamentos Padronizados (REMUME)" */
export function MedicamentosSection() {
  return (
    <div className="scroll-mt-48 flex flex-col gap-space-lg" id="bloco-medicamentos">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline-lg text-headline-lg text-brand-purple-deep">Lista de remédios do SUS (REMUME)</h2>
        <p className="font-body-md text-body-md text-on-surface-variant">Busque pelo nome do remédio e veja onde retirar.</p>
      </div>
      <Suspense fallback={<MedicineTable />}>
        <MedicineTableFromUrl />
      </Suspense>
      <div className="bg-surface-card p-space-lg rounded-xl shadow-md flex flex-col gap-4" id="documentacao-necessaria">
        <div className="flex items-center gap-2 pb-2">
          <Icon name="verified_user" className="text-brand-purple-vivid text-[24px]" />
          <h3 className="font-headline-sm text-headline-sm text-brand-purple-deep">O que levar para retirar o remédio</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          {DOCUMENTS.map((item) => (
            <div key={item.title} className="p-4 bg-surface-canvas rounded-lg flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-brand-purple-soft text-brand-purple-deep flex items-center justify-center font-bold">
                <Icon name={item.icon} className="text-[20px]" />
              </div>
              <h4 className="font-label-lg text-label-lg font-bold text-brand-purple-deep">{item.title}</h4>
              {typeof item.content === "string" ? <p className="font-body-md text-body-md text-on-surface-variant">{item.content}</p> : item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
