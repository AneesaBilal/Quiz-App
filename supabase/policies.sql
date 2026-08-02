-- Row Level Security (RLS) Setup
alter table profiles enable row level security;
alter table categories enable row level security;
alter table quizzes enable row level security;
alter table questions enable row level security;
alter table question_options enable row level security;
alter table quiz_attempts enable row level security;
alter table attempt_answers enable row level security;
alter table user_points enable row level security;
alter table achievements enable row level security;
alter table user_achievements enable row level security;

-- Helper function for admin checks
create or replace function fn_is_admin() returns boolean as $$
begin
  return exists (
    select 1 from profiles
    where id = auth.uid() and role = 'admin'
  );
end;
$$ language plpgsql security definer;

-- Profiles Policies
create policy "Public profiles are viewable by everyone" on profiles for select using (true);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);

-- Categories Policies
create policy "Categories are viewable by everyone" on categories for select using (true);
create policy "Admins can manage categories" on categories for all using (fn_is_admin());

-- Quizzes Policies
create policy "Published quizzes viewable by everyone" on quizzes for select using (is_published = true or fn_is_admin());
create policy "Admins can manage quizzes" on quizzes for all using (fn_is_admin());

-- Questions & Options Policies
create policy "Questions viewable for published quizzes or by admins" on questions for select using (
  exists (select 1 from quizzes where quizzes.id = questions.quiz_id and (quizzes.is_published = true or fn_is_admin()))
);
create policy "Admins can manage questions" on questions for all using (fn_is_admin());

create policy "Options viewable for published quizzes or by admins" on question_options for select using (
  exists (
    select 1 from questions q join quizzes qz on q.quiz_id = qz.id 
    where q.id = question_options.question_id and (qz.is_published = true or fn_is_admin())
  )
);
create policy "Admins can manage options" on question_options for all using (fn_is_admin());

-- Attempts & Answers Policies
create policy "Users can view own attempts" on quiz_attempts for select using (auth.uid() = user_id or fn_is_admin());
create policy "Users can create own attempts" on quiz_attempts for insert with check (auth.uid() = user_id);
create policy "Users can update own attempts" on quiz_attempts for update using (auth.uid() = user_id);

create policy "Users can manage own attempt answers" on attempt_answers for all using (
  exists (select 1 from quiz_attempts where quiz_attempts.id = attempt_answers.attempt_id and quiz_attempts.user_id = auth.uid())
  or fn_is_admin()
);

-- Points & Achievements
create policy "User points viewable by everyone" on user_points for select using (true);
create policy "Achievements viewable by everyone" on achievements for select using (true);
create policy "User achievements viewable by everyone" on user_achievements for select using (true);
