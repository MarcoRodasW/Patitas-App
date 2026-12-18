import { useState } from 'react';
import { Image, StyleSheet } from 'react-native';
import PetPlaceholder from './PetPlaceholder';

type Props = { uri?: string | null; background: string };

export default function PetPhoto({ uri, background }: Props) {
  const [failedUrl, setFailedUrl] = useState<string>();
  if (!uri || uri === failedUrl) return <PetPlaceholder background={background} />;

  return (
    <Image source={{ uri }} style={StyleSheet.absoluteFill} resizeMode="cover"
      onError={() => setFailedUrl(uri)} />
  );
}
