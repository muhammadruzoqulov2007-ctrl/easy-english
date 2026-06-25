-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends Supabase auth.users)
create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  name text,
  is_premium boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Reading passages
create table if not exists public.reading_passages (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  level text check (level in ('Easy', 'Medium', 'Hard')),
  topic text,
  text text not null,
  questions jsonb not null default '[]',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Listening exercises
create table if not exists public.listening_exercises (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  level text check (level in ('Easy', 'Medium', 'Hard')),
  topic text,
  audio_url text,
  transcript text,
  questions jsonb not null default '[]',
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Vocabulary words
create table if not exists public.vocab_words (
  id uuid default uuid_generate_v4() primary key,
  word text not null,
  translation text not null,
  example_sentence text,
  level text,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- User progress
create table if not exists public.user_progress (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  item_type text check (item_type in ('reading', 'listening', 'vocabulary', 'writing')),
  item_id text,
  score integer,
  completed_at timestamp with time zone default timezone('utc'::text, now())
);

-- Writing submissions
create table if not exists public.writing_submissions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,
  task_type text check (task_type in ('task1', 'task2')),
  text text not null,
  ai_feedback jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Auto-create user profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, name)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'name'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RLS Policies
alter table public.users enable row level security;
alter table public.user_progress enable row level security;
alter table public.writing_submissions enable row level security;

create policy "Users can view own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);
create policy "Service role can do all on users" on public.users using (true) with check (true);

create policy "Users can view own progress" on public.user_progress for select using (auth.uid() = user_id);
create policy "Users can insert own progress" on public.user_progress for insert with check (auth.uid() = user_id);

create policy "Users can view own submissions" on public.writing_submissions for select using (auth.uid() = user_id);
create policy "Users can insert own submissions" on public.writing_submissions for insert with check (auth.uid() = user_id);

-- Public read for content tables
alter table public.reading_passages enable row level security;
alter table public.listening_exercises enable row level security;
alter table public.vocab_words enable row level security;

create policy "Public read reading" on public.reading_passages for select using (true);
create policy "Public read listening" on public.listening_exercises for select using (true);
create policy "Public read vocab" on public.vocab_words for select using (true);
