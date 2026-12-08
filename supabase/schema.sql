create extension if not exists pgcrypto;
create table if not exists public.profiles(id uuid primary key default gen_random_uuid(),full_name text not null,headline text,bio text,email text,github_url text,linkedin_url text,resume_url text,created_at timestamptz default now(),updated_at timestamptz default now());
create table if not exists public.projects(id uuid primary key default gen_random_uuid(),title text not null,slug text unique not null,category text,summary text not null,problem text,approach text,tech_stack text[] not null default '{}',github_url text,demo_url text,status text not null default 'draft' check(status in('draft','published','archived')),featured boolean default false,display_order integer default 0,created_at timestamptz default now(),updated_at timestamptz default now());
create table if not exists public.skills(id uuid primary key default gen_random_uuid(),category text not null,name text not null,display_order integer default 0,unique(category,name));
create table if not exists public.education(id uuid primary key default gen_random_uuid(),institution text not null,qualification text not null,start_year integer,end_year integer,description text,display_order integer default 0);
create table if not exists public.experiences(id uuid primary key default gen_random_uuid(),role text not null,organization text not null,start_date date,end_date date,description text,display_order integer default 0);
create table if not exists public.achievements(id uuid primary key default gen_random_uuid(),title text not null,description text,link text,display_order integer default 0);
create table if not exists public.contact_messages(id uuid primary key default gen_random_uuid(),name text not null,email text not null,subject text,message text not null,status text default 'new' check(status in('new','contacted','closed','spam')),created_at timestamptz default now());
create index if not exists projects_public_idx on public.projects(status,featured,display_order);
create index if not exists messages_recent_idx on public.contact_messages(created_at desc);
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.skills enable row level security;
alter table public.education enable row level security;
alter table public.experiences enable row level security;
alter table public.achievements enable row level security;
alter table public.contact_messages enable row level security;
create policy "Public reads profile" on public.profiles for select using(true);
create policy "Public reads published projects" on public.projects for select using(status='published');
create policy "Public reads skills" on public.skills for select using(true);
create policy "Public reads education" on public.education for select using(true);
create policy "Public reads experience" on public.experiences for select using(true);
create policy "Public reads achievements" on public.achievements for select using(true);
-- No anonymous insert policy on contact_messages. Add a validated server-only insert path in the database integration phase.
-- Never expose the Supabase service-role key in a NEXT_PUBLIC_ variable.
