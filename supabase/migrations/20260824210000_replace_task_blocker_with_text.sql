-- Replace task-to-task blockers with plain-text blocker reasons.

alter table public.tasks
  add column if not exists blocker_reason text;

-- Preserve existing task dependencies as readable blocker text.
update public.tasks as t
set blocker_reason = b.title
from public.tasks as b
where t.blocked_by_task_id = b.id
  and t.blocker_reason is null;

drop index if exists public.tasks_blocked_by_task_id_idx;

alter table public.tasks
  drop constraint if exists tasks_blocked_by_not_self;

alter table public.tasks
  drop column if exists blocked_by_task_id;
