import { useEffect, useRef, useState } from 'react';

import { useColors } from '@/theme';
import { handleMapMessage, mapState, vetMapHtml, type VetMapProps } from '@/utils/vetMapHtml';

export default function VetMap(props: VetMapProps) {
  const { dark } = useColors();
  const frame = useRef<HTMLIFrameElement>(null);
  const [loads, setLoads] = useState(0);
  const state = mapState(props);

  useEffect(() => {
    const listener = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow) return;
      handleMapMessage(event.data, props, () => setLoads(count => count + 1));
    };
    window.addEventListener('message', listener);
    return () => window.removeEventListener('message', listener);
  });

  useEffect(() => {
    if (loads) frame.current?.contentWindow?.postMessage(state, '*');
  }, [loads, state]);

  // Sin allow-same-origin: el script del CDN no puede leer la sesión guardada por la app.
  return (
    <iframe
      ref={frame}
      title="Mapa de veterinarias"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      srcDoc={vetMapHtml(dark)}
      style={{ border: 0, width: '100%', height: '100%' }}
    />
  );
}
