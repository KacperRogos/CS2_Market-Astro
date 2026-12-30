import { supabase } from './supabase';

export interface ReviewSummary {
  average: number;
  count: number;
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export async function getReviewSummary(): Promise<ReviewSummary> {
  const { data, error } = await supabase.from('reviews').select('rating');
  if (error) {
    throw new Error(`Nie udalo sie pobrac ocen z Supabase: ${error.message}`);
  }
  const rows = data ?? [];
  const count = rows.length;
  const average = count > 0 ? rows.reduce((sum, r) => sum + r.rating, 0) / count : 0;
  return { average, count };
}

export async function getRecentReviews(limit: number): Promise<Review[]> {
  const { data, error } = await supabase
    .from('reviews')
    .select('id,rating,comment,created_at')
    .neq('comment', '')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Nie udalo sie pobrac opinii z Supabase: ${error.message}`);
  }
  return (data ?? []).map(r => ({
    id: r.id,
    rating: r.rating,
    comment: r.comment,
    createdAt: r.created_at,
  }));
}
