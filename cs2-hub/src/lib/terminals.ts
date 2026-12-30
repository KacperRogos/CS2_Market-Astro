import { supabase } from './supabase';
import type { Terminal } from '../data/terminals';

interface TerminalRow {
  id: string;
  slug: string;
  name: string;
  collection: string;
  release_date: string;
  description: string;
  image_url: string | null;
}

function mapRow(row: TerminalRow): Terminal {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    collection: row.collection,
    releaseDate: row.release_date,
    description: row.description,
    imageUrl: row.image_url ?? undefined,
  };
}

export async function getAllTerminals(): Promise<Terminal[]> {
  const { data, error } = await supabase
    .from('terminals')
    .select('*')
    .order('release_date', { ascending: false });

  if (error) {
    throw new Error(`Nie udało się pobrać terminali z Supabase: ${error.message}`);
  }
  return (data as TerminalRow[]).map(mapRow);
}

export async function getTerminalBySlug(slug: string): Promise<Terminal | undefined> {
  const { data, error } = await supabase
    .from('terminals')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    throw new Error(`Nie udało się pobrać terminala "${slug}" z Supabase: ${error.message}`);
  }
  return data ? mapRow(data as TerminalRow) : undefined;
}
