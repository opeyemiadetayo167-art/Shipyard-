import { cn } from "@/lib/utils";

const panelClassName =
  "absolute right-0 top-full z-20 mt-1.5 flex min-w-48 flex-col gap-1 rounded border border-solid border-black/15 bg-white p-1.5 shadow-[0_8px_24px_-6px_rgba(0,0,0,0.18)]";

const itemClassName =
  "flex h-9 w-full items-center rounded px-3 text-left text-sm text-muted transition-colors hover:bg-accent-muted hover:text-accent focus-visible:bg-accent-muted focus-visible:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent/50";

const itemDestructiveClassName =
  "flex h-9 w-full items-center rounded px-3 text-left text-sm text-oxide transition-colors hover:bg-oxide/10 hover:text-oxide focus-visible:bg-oxide/10 focus-visible:text-oxide focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-oxide/40";

export function rowActionMenuPanelClassName(className?: string) {
  return cn(panelClassName, className);
}

export function rowActionMenuItemClassName(className?: string) {
  return cn(itemClassName, className);
}

export function rowActionMenuItemDestructiveClassName(className?: string) {
  return cn(itemDestructiveClassName, className);
}
