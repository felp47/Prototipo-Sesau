import { CartaServicos } from "./carta-servicos";
import { HomeHero } from "./home-hero";
import { HomeNews } from "./home-news";
import { PriorityServices } from "./priority-services";

export function HomeView() {
  return (
    <div className="flex flex-col w-full">
      <HomeHero />
      {/* Espaço reservado aos "Eixos" (sem conteúdo na tela original; ver item I14 da auditoria) */}
      <div className="max-lg:hidden lg:pt-16 lg:pb-24" />
      <PriorityServices />
      <HomeNews />
      <CartaServicos />
    </div>
  );
}
