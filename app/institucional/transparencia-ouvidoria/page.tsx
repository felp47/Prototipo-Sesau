import type { Metadata } from "next";
import { SectionRoute } from "../../components/category-page";
import { CartaServicos } from "../../components/home/carta-servicos";

export const metadata: Metadata = { title: "Ouvidoria e transparência" };

/** Índice da seção (Ouvidoria SUS e Portarias e Diário têm páginas próprias) + Carta de Serviços */
export default function TransparenciaOuvidoriaPage() {
  return (
    <SectionRoute href="/institucional/transparencia-ouvidoria">
      <div className="rounded-2xl overflow-hidden shadow-sm">
        <CartaServicos />
      </div>
    </SectionRoute>
  );
}
