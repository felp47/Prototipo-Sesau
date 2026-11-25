import type { Metadata } from "next";
import { PrevencaoView } from "../../../components/prevencao/prevencao-view";

export const metadata: Metadata = { title: "Últimas Notícias" };

/** Bloco de notícias e campanhas em vigor da tela 1.0 Prevenção. */
export default function UltimasNoticiasPage() {
  return <PrevencaoView blocks={["noticias"]} />;
}
