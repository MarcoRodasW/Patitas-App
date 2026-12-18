import { File } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchImageLibraryAsync } from 'expo-image-picker';
import { Platform } from 'react-native';

import { supabase } from './supabase';

type PetDetails = {
  name: string;
  breed: string | null;
  age: number;
  age_months: number | null;
  species: string | null;
  weight_kg: number | null;
};
export type Pet = PetDetails & { id: string; image_path: string | null; photoUrl?: string | null };

export function formatPetAge({ age, age_months: months }: PetDetails) {
  if (age > 0) return age === 1 ? '1 año' : age + ' años';
  if (months == null) return 'Menos de un año';
  if (months === 0) return 'Menos de un mes';
  return months === 1 ? '1 mes' : months + ' meses';
}

const images = supabase.storage.from('pet-images');

export async function pickPetPhoto() {
  const result = await launchImageLibraryAsync({ mediaTypes: ['images'] });
  if (result.canceled) return null;
  const { uri, width, height } = result.assets[0];
  const context = ImageManipulator.manipulate(uri);
  if (Math.max(width, height) > 1024) {
    context.resize(width > height ? { width: 1024 } : { height: 1024 });
  }
  const image = await context.renderAsync();
  const photo = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.82 });
  return photo.uri;
}

export async function createPet(userId: string, pet: PetDetails, photo: string | null) {
  let path: string | null = null;
  if (photo) {
    const bytes = Platform.OS === 'web'
      ? await (await fetch(photo)).arrayBuffer()
      : await new File(photo).arrayBuffer();
    const { data, error } = await images.upload(`${userId}/${Date.now()}.jpg`, bytes, {
      contentType: 'image/jpeg',
    });
    if (error) throw error;
    path = data.path;
  }

  const { error, status } = await supabase.from('pets').insert({
    ...pet, user_id: userId, image_path: path,
  });
  if (error) {
    // A network timeout can occur after the insert has committed.
    if (path && status >= 400 && status < 500) await images.remove([path]);
    throw error;
  }
}

export async function getPets(signal: AbortSignal): Promise<Pet[]> {
  const { data, error } = await supabase.from('pets')
    .select('id, name, breed, age, age_months, species, weight_kg, image_path')
    .order('name').abortSignal(signal);
  if (error) throw error;

  const paths = data.flatMap(pet => pet.image_path ? [pet.image_path] : []);
  if (!paths.length || signal.aborted) return data;

  const { data: links } = await images.createSignedUrls(paths, 3600);
  const urls = new Map(links?.map(link => [link.path, link.signedUrl]));
  return data.map(pet => ({ ...pet, photoUrl: urls.get(pet.image_path) }));
}
