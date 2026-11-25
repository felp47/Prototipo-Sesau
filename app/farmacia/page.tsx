import type { Metadata } from "next";
import { FarmaciaView } from "../components/farmacia/farmacia-view";

export const metadata: Metadata = { title: "Farmácia e Insumos Especiais" };

export default function FarmaciaPage() {
  return <FarmaciaView />;
}
