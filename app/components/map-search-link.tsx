import { mapsUrl } from "../lib/maps";
import { Icon } from "./ui/material-icon";

type MapSearchLinkProps = {
  /** Nome do local pesquisado. Nunca usar endereço divergente ou não confirmado. */
  place: string;
  className?: string;
  iconClassName?: string;
};

/** Abre uma pesquisa (não uma rota) pelo nome do local no Google Maps, em nova aba */
export function MapSearchLink({ place, className, iconClassName }: MapSearchLinkProps) {
  return (
    <a className={className} href={mapsUrl(place)} rel="noopener noreferrer" target="_blank">
      <Icon name="travel_explore" className={iconClassName} />
      <span>
        Pesquisar no Google Maps
        <span className="sr-only">: {place} (abre em nova aba)</span>
      </span>
    </a>
  );
}
