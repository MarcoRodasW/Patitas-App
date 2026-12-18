import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export function useFavoritePets(userId?: string) {
  const key = '@patitas/favorites/' + userId;
  const [favorites, setFavorites] = useState<string[]>([]);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let active = true;
    AsyncStorage.getItem(key)
      .then(value => {
        if (!active || !value) return;
        const ids: unknown = JSON.parse(value);
        if (Array.isArray(ids)) setFavorites(ids.filter(id => typeof id === 'string'));
      })
      .catch(() => { if (active) setStorageError(true); });
    return () => { active = false; };
  }, [key, userId]);

  function toggleFavorite(id: string) {
    if (!userId) return;
    const next = favorites.includes(id)
      ? favorites.filter(item => item !== id)
      : [...favorites, id];
    setFavorites(next);
    AsyncStorage.setItem(key, JSON.stringify(next))
      .then(() => setStorageError(false))
      .catch(() => setStorageError(true));
  }

  return { favorites, toggleFavorite, storageError };
}
