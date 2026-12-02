import type { Metadata } from "next";
import { FarmaciaView } from "../../../components/farmacia/farmacia-view";

export const metadata: Metadata = { title: "Lista de remédios do SUS (REMUME)" };

/** Consulta de medicamentos padronizados da tela 3.0 Farmácia. */
export default function RemediosPadronizadosPage() {
  return <FarmaciaView blocks={["medicamentos"]} />;
}
