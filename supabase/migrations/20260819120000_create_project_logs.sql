-- Phase 6: Development Log

create table if not exists public.project_logs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  content text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists project_logs_project_id_idx
  on public.project_logs (project_id);

create index if not exists project_logs_project_id_created_at_idx
  on public.project_logs (project_id, created_at desc);

alter table public.project_logs enable row level security;

create policy "Users can view logs for their projects"
  on public.project_logs
  for select
  using (
    exists (
      select 1
      from public.projects
      where projects.id = project_logs.project_id
        and projects.user_id = auth.uid()
    )
  );

create policy "Users can insert logs for their projects"
  on public.project_logs
  for insert
  with check (
    exists (
      select 1
      from public.projects
      where projects.id = project_logs.project_id
        and projects.user_id = auth.uid()
    )
  );

create policy "Users can update logs for their projects"
  on public.project_logs
  for update
  using (
    exists (
      select 1
      from public.projects
      where projects.id = project_logs.project_id
        and projects.user_id = auth.uid()
    )
  );

create policy "Users can delete logs for their projects"
  on public.project_logs
  for delete
  using (
    exists (
      select 1
      from public.projects
      where projects.id = project_logs.project_id
        and projects.user_id = auth.uid()
    )
  );

create or replace function public.set_project_logs_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists project_logs_updated_at on public.project_logs;

create trigger project_logs_updated_at
  before update on public.project_logs
  for each row
  execute function public.set_project_logs_updated_at();
