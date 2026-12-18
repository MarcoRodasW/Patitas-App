import type { Coords, Vet } from './vets';

export type VetMapProps = {
  center: Coords;
  user: Coords | null;
  vets: Vet[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onMove: (center: Coords) => void;
};

export function handleMapMessage(data: string, { onSelect, onMove }: VetMapProps, onReady: () => void) {
  const message = JSON.parse(data);
  if (message.type === 'ready') onReady();
  else if (message.type === 'select') onSelect(message.id);
  else if (message.type === 'move') onMove({ lat: message.lat, lon: message.lon });
}

export const mapState = ({ center, user, vets, selectedId }: VetMapProps) =>
  JSON.stringify({ center, user, vets, selectedId });

// Al cambiar la versión de MapLibre hay que recalcular los hash de integridad.
const cdn = 'https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl';

export const vetMapHtml = (dark: boolean) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
<link rel="stylesheet" href="${cdn}.css" crossorigin="anonymous" integrity="sha384-uTttxo/aOKbdE5RlD/SPzSDoDmNvGlUYPjONi2MN/b7c9HPSvW07OIuyP7uL6jxK">
<script src="${cdn}.js" crossorigin="anonymous" integrity="sha384-X6kbdejl82fAIaiA17OIV7LfhWyT6rQvwuUjE6h1+vcrMM+DMjVkzy6lgHDrNksF"></script>
<style>
html, body, #map { height: 100%; margin: 0; }
body { background: ${dark ? '#131412' : '#FBF9F6'}; color: ${dark ? '#E4E2DF' : '#1B1C1A'}; font-family: sans-serif; }
#error { padding: 24px; text-align: center; }
.user { width: 16px; height: 16px; border-radius: 50%; background: #1E88E5; border: 3px solid #fff; box-shadow: 0 0 6px rgba(0,0,0,.4); }
</style>
</head>
<body>
<div id="map"></div>
<script>
const send = message => (window.ReactNativeWebView || { postMessage: data => parent.postMessage(data, '*') })
  .postMessage(JSON.stringify(message));
try {
  const map = new maplibregl.Map({
    container: 'map', style: 'https://tiles.openfreemap.org/styles/${dark ? 'dark' : 'liberty'}',
    center: [-87.21, 14.08], zoom: 12, attributionControl: { compact: false },
    dragRotate: false, pitchWithRotate: false,
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }));
  map.on('moveend', event => {
    if (!event.originalEvent) return;
    const { lat, lng } = map.getCenter();
    send({ type: 'move', lat, lon: lng });
  });

  let markers = [], lastCenter = '', lastSelected = null;
  window.update = ({ center, user, vets, selectedId }) => {
    markers.forEach(marker => marker.remove());
    markers = vets.map(vet => {
      const selected = vet.id === selectedId;
      const marker = new maplibregl.Marker({ color: selected ? '#F5A623' : '#C2185B', scale: selected ? 1.3 : 1 })
        .setLngLat([vet.lon, vet.lat]).addTo(map);
      const element = marker.getElement();
      element.style.cursor = 'pointer';
      element.style.zIndex = selected ? 1 : 0;
      element.setAttribute('role', 'button');
      element.setAttribute('aria-label', vet.name);
      element.onclick = () => send({ type: 'select', id: vet.id });
      return marker;
    });
    if (user) {
      const element = document.createElement('div');
      element.className = 'user';
      markers.push(new maplibregl.Marker({ element }).setLngLat([user.lon, user.lat]).addTo(map));
    }
    const target = vets.find(vet => vet.id === selectedId);
    if (JSON.stringify(center) !== lastCenter) map.jumpTo({ center: [center.lon, center.lat] });
    else if (target && selectedId !== lastSelected) map.easeTo({ center: [target.lon, target.lat] });
    lastCenter = JSON.stringify(center);
    lastSelected = selectedId;
  };
  window.addEventListener('message', event => {
    if (parent !== window && event.source === parent) update(JSON.parse(event.data));
  });
  send({ type: 'ready' });
} catch {
  document.body.innerHTML = '<p id="error">No se pudo cargar el mapa. Revisa tu conexión.</p>';
}
</script>
</body>
</html>`;
