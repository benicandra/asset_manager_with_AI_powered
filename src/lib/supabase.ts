import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Asset = {
  id: string;
  cloudinary_id: string;
  cloudinary_url: string;
  thumbnail_url: string;
  filename: string;
  file_type: string;
  file_size: number;
  width: number;
  height: number;
  description: string;
  tags: string[];
  created_at: string;
  updated_at: string;
};

export type SearchResult = Asset & {
  similarity: number;
};
