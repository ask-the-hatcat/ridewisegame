-- Moto IQ — database for answers and scoring.
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Safe to run again: everything is "if not exists" / "or replace".
--
-- The public (anon / publishable) key can ONLY insert a submission.
-- It cannot read submissions, the answer key, the scores or the scoring function.

-- 1. Submissions: one row per player device --------------------------------
create table if not exists public.submissions (
  id         bigint generated always as identity primary key,
  client_id  uuid        not null unique,           -- one submit per device
  name       text        not null check (char_length(btrim(name)) between 1 and 40),
  answers    text[]      not null check (
               cardinality(answers) = 16
               and array_position(answers, null) is null
             ),
  created_at timestamptz not null default now()
);

-- Each answer at most 60 characters (same limit as the input field).
create or replace function public.answers_within_limit(a text[])
returns boolean language sql immutable as $$
  select coalesce(bool_and(char_length(x) <= 60), true) from unnest(a) as x
$$;
alter table public.submissions drop constraint if exists submissions_answer_length;
alter table public.submissions
  add constraint submissions_answer_length check (public.answers_within_limit(answers));

alter table public.submissions enable row level security;
revoke all on public.submissions from anon, authenticated;
grant insert (client_id, name, answers) on public.submissions to anon;

drop policy if exists "players can submit" on public.submissions;
create policy "players can submit" on public.submissions
  for insert to anon with check (true);
-- No select / update / delete policies: the public key can't read or change rows.

-- 2. Answer key: filled in by you in the Table Editor, never readable by the app --
create table if not exists public.answer_key (
  question  int    primary key check (question between 1 and 16),
  accepted  text[] not null  -- every accepted spelling, e.g. {"first spelling","second"}
);
alter table public.answer_key enable row level security;
revoke all on public.answer_key from anon, authenticated;
-- No policies at all: only you (dashboard / service role) can see it.

-- 3. Scoring --------------------------------------------------------------------
-- Matching: case-insensitive, trimmed, inner spaces collapsed, any accepted alias.
create or replace function public.normalize_answer(t text)
returns text language sql immutable as $$
  select regexp_replace(lower(btrim(coalesce(t, ''))), '\s+', ' ', 'g')
$$;

create or replace view public.results
with (security_invoker = true) as
select
  s.name,
  (
    select count(*)::int
    from public.answer_key k
    where public.normalize_answer(s.answers[k.question]) <> ''
      and public.normalize_answer(s.answers[k.question]) in (
        select public.normalize_answer(a) from unnest(k.accepted) as a
      )
  ) as score,
  s.created_at,
  s.answers
from public.submissions s
order by score desc, s.created_at asc;

revoke all on public.results from anon, authenticated;
revoke execute on function public.normalize_answer(text) from public, anon, authenticated;
-- answers_within_limit stays callable: the insert check runs it as the player.
