import type { Metadata } from "next";
import { ItemRoute } from "../../../components/category-page";
import { VoluntariosManager } from "../../../components/services/apoio-logistico";

export const metadata: Metadata = { title: "Seja voluntário" };

export default function InscricaoDeVoluntariosPage() {
  return (
    <ItemRoute href="/institucional/apoio-logistico/inscricao-de-voluntarios">
      <VoluntariosManager />
    </ItemRoute>
  );
}
