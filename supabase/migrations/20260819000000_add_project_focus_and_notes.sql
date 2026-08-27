-- Phase 5: Project Command Center
-- Add current focus and project notes to the projects table.

alter table public.projects
  add column if not exists current_focus text,
  add column if not exists notes text;
