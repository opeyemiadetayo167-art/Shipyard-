"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  rowActionMenuItemClassName,
  rowActionMenuItemDestructiveClassName,
  rowActionMenuPanelClassName,
} from "@/components/ui/row-action-menu";
import {
  deleteTask,
  toggleTask,
  updateTaskBlocker,
} from "@/lib/projects/actions";
import type { Task } from "@/lib/types/database";
import { cn } from "@/lib/utils";

type TaskItemProps = {
  task: Task;
  projectId: string;
};

function TaskItemMenu({
  taskTitle,
  hasBlocker,
  onSetBlocker,
  onEditBlocker,
  onClearBlocker,
  onDelete,
  isUpdating,
}: {
  taskTitle: string;
  hasBlocker: boolean;
  onSetBlocker: () => void;
  onEditBlocker: () => void;
  onClearBlocker: () => void;
  onDelete: () => void;
  isUpdating: boolean;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative z-10 shrink-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Actions for ${taskTitle}`}
        onClick={() => setOpen((value) => !value)}
        disabled={isUpdating}
        className="flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span aria-hidden="true" className="text-base leading-none">
          &middot;&middot;&middot;
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          aria-label={`Actions for ${taskTitle}`}
          className={rowActionMenuPanelClassName()}
        >
          {hasBlocker ? (
            <>
              <button
                type="button"
                role="menuitem"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setOpen(false);
                  window.setTimeout(() => {
                    onEditBlocker();
                  }, 0);
                }}
                disabled={isUpdating}
                className={rowActionMenuItemClassName(
                  "disabled:cursor-not-allowed disabled:opacity-60",
                )}
              >
                Edit blocker
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onClearBlocker();
                }}
                disabled={isUpdating}
                className={rowActionMenuItemClassName(
                  "disabled:cursor-not-allowed disabled:opacity-60",
                )}
              >
                Clear blocker
              </button>
            </>
          ) : (
            <button
              type="button"
              role="menuitem"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setOpen(false);
                window.setTimeout(() => {
                  onSetBlocker();
                }, 0);
              }}
              disabled={isUpdating}
              className={rowActionMenuItemClassName(
                "disabled:cursor-not-allowed disabled:opacity-60",
              )}
            >
              Set blocker
            </button>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            disabled={isUpdating}
            className={rowActionMenuItemDestructiveClassName(
              "disabled:cursor-not-allowed disabled:opacity-60",
            )}
          >
            Delete
          </button>
        </div>
      ) : null}
    </div>
  );
}

function BlockerEditor({
  initialValue,
  onSave,
  onCancel,
  isUpdating,
}: {
  initialValue: string;
  onSave: (value: string) => void;
  onCancel: () => void;
  isUpdating: boolean;
}) {
  const [draft, setDraft] = useState(initialValue);
  const containerRef = useRef<HTMLFormElement>(null);
  const onCancelRef = useRef(onCancel);

  useEffect(() => {
    onCancelRef.current = onCancel;
  }, [onCancel]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onCancelRef.current();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCancelRef.current();
      }
    }

    const timeoutId = window.setTimeout(() => {
      document.addEventListener("pointerdown", handlePointerDown);
      document.addEventListener("keydown", handleKeyDown);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = draft.trim();
    if (!trimmed) {
      return;
    }

    onSave(trimmed);
  }

  return (
    <form
      ref={containerRef}
      className="mt-2 flex flex-col gap-2"
      onSubmit={handleSubmit}
      noValidate
    >
      <Input
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="What's blocking this task?"
        disabled={isUpdating}
        autoFocus
        aria-label="Blocker reason"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="submit"
          disabled={isUpdating || !draft.trim()}
          className="px-3 py-1.5 text-xs"
        >
          {isUpdating ? "Saving..." : "Save"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isUpdating}
          className="px-3 py-1.5 text-xs"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export function TaskItem({ task, projectId }: TaskItemProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);
  const [isEditingBlocker, setIsEditingBlocker] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isCompleted = task.status === "done";
  const hasBlocker = Boolean(task.blocker_reason?.trim());

  async function handleToggle() {
    if (isUpdating) {
      return;
    }

    setIsUpdating(true);
    setError(null);

    const result = await toggleTask(task.id, projectId, !isCompleted);

    if (result.error) {
      setError(result.error);
      setIsUpdating(false);
      return;
    }

    router.refresh();
    setIsUpdating(false);
  }

  async function handleDelete() {
    if (isUpdating) {
      return;
    }

    setIsUpdating(true);
    setError(null);

    const result = await deleteTask(task.id, projectId);

    if (result.error) {
      setError(result.error);
      setIsUpdating(false);
      return;
    }

    router.refresh();
    setIsUpdating(false);
  }

  async function handleSaveBlocker(blockerReason: string) {
    if (isUpdating) {
      return;
    }

    setIsUpdating(true);
    setError(null);

    const result = await updateTaskBlocker(task.id, projectId, blockerReason);

    if (result.error) {
      setError(result.error);
      setIsUpdating(false);
      return;
    }

    setIsEditingBlocker(false);
    router.refresh();
    setIsUpdating(false);
  }

  async function handleClearBlocker() {
    if (isUpdating) {
      return;
    }

    setIsUpdating(true);
    setError(null);
    setIsEditingBlocker(false);

    const result = await updateTaskBlocker(task.id, projectId, null);

    if (result.error) {
      setError(result.error);
      setIsUpdating(false);
      return;
    }

    router.refresh();
    setIsUpdating(false);
  }

  function startEditingBlocker() {
    setError(null);
    setIsEditingBlocker(true);
  }

  return (
    <li className="py-3 sm:py-3.5">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={handleToggle}
          disabled={isUpdating}
          aria-label={`Mark "${task.title}" as ${isCompleted ? "incomplete" : "complete"}`}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border border-solid border-black/10 text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span
                className={cn(
                  "text-sm leading-relaxed",
                  isCompleted
                    ? "text-muted-2"
                    : "font-medium text-ink",
                )}
              >
                {task.title}
              </span>
              {hasBlocker && !isEditingBlocker ? (
                <p className="mt-0.5 text-xs leading-relaxed text-oxide">
                  Blocked: {task.blocker_reason}
                </p>
              ) : null}
            </div>
            <TaskItemMenu
              taskTitle={task.title}
              hasBlocker={hasBlocker}
              onSetBlocker={startEditingBlocker}
              onEditBlocker={startEditingBlocker}
              onClearBlocker={() => void handleClearBlocker()}
              onDelete={() => void handleDelete()}
              isUpdating={isUpdating}
            />
          </div>

          {isEditingBlocker ? (
            <BlockerEditor
              initialValue={task.blocker_reason ?? ""}
              onSave={(value) => void handleSaveBlocker(value)}
              onCancel={() => setIsEditingBlocker(false)}
              isUpdating={isUpdating}
            />
          ) : null}

          {error ? (
            <p className="mt-1 text-xs text-oxide" role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </li>
  );
}
