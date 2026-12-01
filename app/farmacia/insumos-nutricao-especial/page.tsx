import type { Metadata } from "next";
import { FarmaciaView } from "../../components/farmacia/farmacia-view";

export const metadata: Metadata = { title: "Materiais e fórmulas" };

export default function InsumosNutricaoEspecialPage() {
  return <FarmaciaView blocks={["insumos"]} />;
}
