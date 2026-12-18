import { carePeriod } from './carePeriod';
import { supabase } from './supabase';

export const frequencies = { daily: 'Diaria', weekly: 'Semanal', monthly: 'Mensual' };
export type Frequency = keyof typeof frequencies;
export type Care = {
  id: string;
  title: string;
  frequency: Frequency;
  starts_on: string;
  archived: boolean;
  care_completions: { period_start: string }[];
};
export type PetCare = { id: string; name: string; pet_cares: Care[] };

export function localDay(date = new Date()) {
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())).toISOString().slice(0, 10);
}

export function periodFor(care: Care, today: string) {
  const { start, next } = carePeriod(care.starts_on, care.frequency, today);
  const done = care.care_completions.some(item => item.period_start === start);
  return { start, next, done };
}

export async function loadCare(signal: AbortSignal, petId?: string) {
  const request = supabase.from('pets')
    .select('id,name,pet_cares(id,title,frequency,starts_on,archived,care_completions(period_start))')
    .order('name')
    .order('title', { referencedTable: 'pet_cares' })
    .order('period_start', { referencedTable: 'pet_cares.care_completions', ascending: false })
    .limit(1, { referencedTable: 'pet_cares.care_completions' });
  if (petId) request.eq('id', petId);
  const { data, error } = await request.abortSignal(signal);
  if (error) throw error;
  return data as PetCare[];
}

export async function addCare(petId: string, title: string, frequency: Frequency) {
  const { error } = await supabase.from('pet_cares')
    .insert({ pet_id: petId, title, frequency, starts_on: localDay() });
  if (error) throw error;
}

export async function markCare(care: Care, day: string, checked: boolean) {
  const { start } = periodFor(care, day);
  const table = supabase.from('care_completions');
  const { error } = checked
    ? await table.insert({ care_id: care.id, period_start: start })
    : await table.delete().eq('care_id', care.id).eq('period_start', start);
  if (error && error.code !== '23505') throw error;
}

export async function setArchived(care: Care) {
  const { error } = await supabase.from('pet_cares').update({ archived: !care.archived })
    .eq('id', care.id).select('id').single();
  if (error) throw error;
}
