import type { Metadata } from "next";
import { FarmaciaView } from "../../components/farmacia/farmacia-view";

export const metadata: Metadata = { title: "Insumos e Nutrição Especial" };

export default function InsumosNutricaoEspecialPage() {
  return <FarmaciaView blocks={["insumos"]} />;
}
