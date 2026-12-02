import type { Metadata } from "next";
import { PostosView } from "../../../components/unidades/postos-view";

export const metadata: Metadata = { title: "Postos de saúde" };

/** Tela "Postos de Saúde". */
export default function MapaDePostosPage() {
  return <PostosView />;
}
