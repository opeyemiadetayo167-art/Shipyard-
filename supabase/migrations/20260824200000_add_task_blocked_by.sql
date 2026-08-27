-- Task dependencies: a task may reference one other task that blocks it.

alter table public.tasks
  add column if not exists blocked_by_task_id uuid references public.tasks(id) on delete set null;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'tasks_blocked_by_not_self'
  ) then
    alter table public.tasks
      add constraint tasks_blocked_by_not_self
      check (blocked_by_task_id is null or blocked_by_task_id <> id);
  end if;
end $$;

create index if not exists tasks_blocked_by_task_id_idx
  on public.tasks (blocked_by_task_id);
