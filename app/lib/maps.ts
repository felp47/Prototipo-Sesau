/** Busca de um local no Google Maps, sempre restrita a Camaçari */
export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${query}, Camaçari BA`)}`;
}
