export type Coords = { lat: number; lon: number };
export type Vet = Coords & { id: string; name: string; address: string; phone: string | null };

export function distanceKm(a: Coords, b: Coords) {
  const rad = Math.PI / 180;
  const h = Math.sin((b.lat - a.lat) * rad / 2) ** 2
    + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lon - a.lon) * rad / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

export const nearest = (vets: Vet[], origin: Coords) =>
  [...vets].sort((a, b) => distanceKm(origin, a) - distanceKm(origin, b));
