import type { Metadata } from "next";
import { HomeRoxoView } from "../components/home-roxo/home-roxo-view";

export const metadata: Metadata = { title: "Home (tema roxo — versão alternativa)" };

export default function HomeRoxoPage() {
  return <HomeRoxoView />;
}
