import { useEffect, useMemo, useRef, useState } from 'react';
import { Linking } from 'react-native';
import { WebView } from 'react-native-webview';

import { useColors } from '@/theme';
import { handleMapMessage, mapState, vetMapHtml, type VetMapProps } from '@/utils/vetMapHtml';

const baseUrl = 'https://localhost/';

export default function VetMap(props: VetMapProps) {
  const { dark, background } = useColors();
  const webView = useRef<WebView<object>>(null);
  const [loads, setLoads] = useState(0);
  const source = useMemo(() => ({ html: vetMapHtml(dark), baseUrl }), [dark]);
  const state = mapState(props);

  useEffect(() => {
    if (loads) webView.current?.injectJavaScript(`window.update?.(${state}); true;`);
  }, [loads, state]);

  return (
    <WebView<object>
      ref={webView}
      source={source}
      originWhitelist={['*']}
      style={{ flex: 1, backgroundColor: background }}
      // El mapa gestiona sus propios gestos y los enlaces de atribución se abren en el navegador.
      scrollEnabled={false}
      setSupportMultipleWindows={false}
      onShouldStartLoadWithRequest={({ url }) => {
        if (url.startsWith(baseUrl) || url.startsWith('about:')) return true;
        if (url.startsWith('https://')) void Linking.openURL(url).catch(() => {});
        return false;
      }}
      onMessage={event => handleMapMessage(event.nativeEvent.data, props, () => setLoads(count => count + 1))}
    />
  );
}
