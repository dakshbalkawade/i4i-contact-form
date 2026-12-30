-- Run this script once in Supabase Dashboard -> SQL Editor.
-- This table is accessed by the Next.js server using the server-only service role key.

create extension if not exists pgcrypto;

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null
    check (char_length(trim(name)) between 2 and 80),
  email text not null
    check (
      char_length(email) between 3 and 254
      and email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
    ),
  message text not null
    check (char_length(trim(message)) between 10 and 2000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- No anon/authenticated policies are created.
-- The browser never receives the service role key.
-- The Next.js server uses the key for the insert and select operations.
revoke all on table public.contact_messages from anon, authenticated;
grant all on table public.contact_messages to service_role;
