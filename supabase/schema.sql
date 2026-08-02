-- Complete Database Schema for Quiz App
create type user_role as enum ('user', 'admin');
create type question_type as enum ('multiple_choice', 'true_false');
create type attempt_status as enum ('in_progress', 'completed', 'timed_out');

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  role user_role default 'user'::user_role not null,
  is_active boolean default true not null,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  slug text not null unique,
  is_active boolean default true not null,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table quizzes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category_id uuid references categories(id) on delete set null,
  difficulty text default 'medium' not null,
  time_limit integer default 600 not null,
  passing_score integer default 70 not null,
  instructions text,
  thumbnail_url text,
  is_published boolean default false not null,
  randomize_questions boolean default false not null,
  randomize_options boolean default false not null,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid references quizzes(id) on delete cascade not null,
  question_text text not null,
  question_type question_type default 'multiple_choice'::question_type not null,
  points integer default 10 not null,
  explanation text,
  question_order integer default 0 not null,
  created_at timestamptz default timezone('utc'::text, now()) not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid references questions(id) on delete cascade not null,
  option_text text not null,
  is_correct boolean default false not null,
  option_order integer default 0 not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  quiz_id uuid references quizzes(id) on delete cascade not null,
  started_at timestamptz default timezone('utc'::text, now()) not null,
  submitted_at timestamptz,
  time_taken integer default 0 not null,
  score integer default 0 not null,
  percentage numeric(5,2) default 0.00 not null,
  correct_count integer default 0 not null,
  incorrect_count integer default 0 not null,
  unanswered_count integer default 0 not null,
  passed boolean default false not null,
  status attempt_status default 'in_progress'::attempt_status not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table attempt_answers (
  id uuid primary key default gen_random_uuid(),
  attempt_id uuid references quiz_attempts(id) on delete cascade not null,
  question_id uuid references questions(id) on delete cascade not null,
  selected_option_id uuid references question_options(id) on delete cascade,
  is_correct boolean default false not null,
  points_earned integer default 0 not null,
  answered_at timestamptz default timezone('utc'::text, now()) not null
);

create table user_points (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null unique,
  total_points integer default 0 not null,
  updated_at timestamptz default timezone('utc'::text, now()) not null
);

create table achievements (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text not null,
  icon text not null,
  requirement integer not null,
  created_at timestamptz default timezone('utc'::text, now()) not null
);

create table user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade not null,
  achievement_id uuid references achievements(id) on delete cascade not null,
  earned_at timestamptz default timezone('utc'::text, now()) not null,
  unique(user_id, achievement_id)
);
