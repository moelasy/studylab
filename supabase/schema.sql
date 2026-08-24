-- ============================================
-- StudyLab — بنية قاعدة البيانات الأولية
-- شغّل الملف ده في Supabase SQL Editor
-- ============================================

-- بروفايل الطالب (يمتد من جدول auth.users الجاهز في Supabase)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  college text,           -- الكلية
  year_level int,         -- السنة الدراسية
  created_at timestamptz default now()
);

-- المواد الدراسية
create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

-- بنك الأسئلة (اختيار من متعدد)
create table public.questions (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid references public.subjects(id) on delete cascade,
  question_text text not null,
  choices jsonb not null,        -- ["اختيار 1", "اختيار 2", ...]
  correct_index int not null,
  explanation text,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

-- محاولات الطالب وسجل النتائج
create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  subject_id uuid references public.subjects(id),
  score int not null,
  total_questions int not null,
  duration_seconds int,
  created_at timestamptz default now()
);

-- بطاقات المراجعة (Flashcards)
create table public.flashcards (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid references public.subjects(id) on delete cascade,
  front_text text not null,
  back_text text not null,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

-- جلسات البومودورو (لتتبع وقت المذاكرة)
create table public.pomodoro_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  subject_id uuid references public.subjects(id),
  duration_minutes int not null,
  completed_at timestamptz default now()
);

-- ============================================
-- Row Level Security — كل طالب يشوف بياناته بس
-- ============================================
alter table public.profiles enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.pomodoro_sessions enable row level security;
alter table public.subjects enable row level security;
alter table public.questions enable row level security;
alter table public.flashcards enable row level security;

create policy "المستخدم يشوف بروفايله بس" on public.profiles
  for select using (auth.uid() = id);
create policy "المستخدم يعدل بروفايله بس" on public.profiles
  for update using (auth.uid() = id);
create policy "المستخدم يضيف بروفايله عند التسجيل" on public.profiles
  for insert with check (auth.uid() = id);

create policy "المستخدم يشوف نتائجه بس" on public.quiz_attempts
  for select using (auth.uid() = user_id);
create policy "المستخدم يضيف نتائجه" on public.quiz_attempts
  for insert with check (auth.uid() = user_id);

create policy "المستخدم يشوف جلساته بس" on public.pomodoro_sessions
  for select using (auth.uid() = user_id);
create policy "المستخدم يضيف جلساته" on public.pomodoro_sessions
  for insert with check (auth.uid() = user_id);

-- المواد والأسئلة والفلاش كاردز مقروءة للجميع (محتوى عام)
create policy "أي حد مسجل يقرأ المواد" on public.subjects
  for select using (auth.role() = 'authenticated');
create policy "أي حد مسجل يقرأ الأسئلة" on public.questions
  for select using (auth.role() = 'authenticated');
create policy "أي حد مسجل يقرأ الفلاش كاردز" on public.flashcards
  for select using (auth.role() = 'authenticated');
