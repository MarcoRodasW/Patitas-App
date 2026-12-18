import { File } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { launchCameraAsync, launchImageLibraryAsync, requestCameraPermissionsAsync, type ImagePickerAsset } from 'expo-image-picker';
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

export type Prediction = { species: string | null; breed: string | null };

export function classifyPet(image?: string) {
  if (!image) throw new Error('No se pudo preparar la imagen.');
  return supabase.functions.invoke<Prediction>('classify-pet', {
    body: { image }, timeout: 35000,
  });
}

export async function pickPetPhoto(base64 = false) {
  const result = await launchImageLibraryAsync({ mediaTypes: ['images'] });
  if (result.canceled) return null;
  return preparePhoto(result.assets[0], base64);
}

export async function capturePet(source: 'camera' | 'library') {
  if (source === 'library') return pickPetPhoto(true);
  if (Platform.OS !== 'web') {
    const permission = await requestCameraPermissionsAsync();
    if (!permission.granted) return 'denied';
  }
  const result = await launchCameraAsync({ mediaTypes: ['images'] });
  if (result.canceled) return null;
  return preparePhoto(result.assets[0], true);
}

async function preparePhoto({ uri, width, height }: ImagePickerAsset, base64 = false) {
  const context = ImageManipulator.manipulate(uri);
  if (Math.max(width, height) > 1024) {
    context.resize(width > height ? { width: 1024 } : { height: 1024 });
  }
  const image = await context.renderAsync();
  return image.saveAsync({ format: SaveFormat.JPEG, compress: 0.82, base64 });
}

async function uploadPhoto(userId: string, uri: string) {
  const bytes = Platform.OS === 'web'
    ? await (await fetch(uri)).arrayBuffer()
    : await new File(uri).arrayBuffer();
  const { data, error } = await images.upload(`${userId}/${Date.now()}.jpg`, bytes, {
    contentType: 'image/jpeg',
  });
  if (error) throw error;
  return data.path;
}

async function removeUnusedPhoto(path: string) {
  try {
    const { data, error } = await supabase.from('pets').select('id').eq('image_path', path).limit(1);
    if (error) return false;
    if (data.length) return true;
    const result = await images.remove([path]);
    return !result.error;
  } catch {
    return false;
  }
}

// Undefined keeps the current file, null removes it, and a local URI replaces it.
export async function savePet(
  userId: string, pet: PetDetails, photo: string | null | undefined, original?: Pet,
): Promise<{ pet: Pet; cleanupFailed: boolean }> {
  const uploaded = photo ? await uploadPhoto(userId, photo) : null;
  const path = photo === undefined ? original?.image_path ?? null : uploaded;
  const fields = { ...pet, image_path: path };
  const table = supabase.from('pets');
  const request = original
    ? table.update(fields).eq('id', original.id).eq('user_id', userId)
    : table.insert({ ...fields, user_id: userId });

  // Do not overwrite a photo that changed on another device during editing.
  if (original) {
    if (original.image_path) request.eq('image_path', original.image_path);
    else request.is('image_path', null);
  }
  const { data, error, status } = await request.select('id').single();
  if (error) {
    if (uploaded && status >= 400 && status < 500) await removeUnusedPhoto(uploaded);
    throw error;
  }

  const oldPath = original?.image_path;
  const cleanupFailed = !!oldPath && oldPath !== path && !(await removeUnusedPhoto(oldPath));
  const photoUrl = photo === undefined ? original?.photoUrl : photo;
  return { pet: { ...fields, id: data.id, photoUrl }, cleanupFailed };
}

export async function deletePet(id: string) {
  const { data, error } = await supabase.from('pets').delete().eq('id', id)
    .select('image_path').single();
  if (error) throw error;
  return { cleanupFailed: !!data.image_path && !(await removeUnusedPhoto(data.image_path)) };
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
