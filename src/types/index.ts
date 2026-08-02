export type UserRole = 'user' | 'admin';

export interface Profile {
  id: string;
  full_name: string;
  avatar_url?: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  slug: string;
  is_active: boolean;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  category_id: string;
  difficulty: 'easy' | 'medium' | 'hard';
  time_limit: number;
  passing_score: number;
  instructions?: string;
  thumbnail_url?: string;
  is_published: boolean;
  randomize_questions: boolean;
  randomize_options: boolean;
  created_at: string;
}
