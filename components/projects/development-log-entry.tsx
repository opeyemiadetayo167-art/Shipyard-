"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  rowActionMenuItemClassName,
  rowActionMenuItemDestructiveClassName,
  rowActionMenuPanelClassName,
} from "@/components/ui/row-action-menu";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { deleteProjectLog, updateProjectLog } from "@/lib/projects/actions";
import type { ProjectLog } from "@/lib/types/database";

type DevelopmentLogEntryProps = {
  log: ProjectLog;
  projectId: string;
  onUpdated: (log: ProjectLog) => void;
  onDeleted: (logId: string) => void;
};

function LogEntryMenu({
  logTitle,
  onEdit,
  onDelete,
  isSaving,
}: {
  logTitle: string;
  onEdit: () => void;
  onDelete: () => void;
  isSaving: boolean;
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
        aria-label={`Actions for ${logTitle}`}
        onClick={() => setOpen((value) => !value)}
        disabled={isSaving}
        className="flex h-8 w-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span aria-hidden="true" className="text-base leading-none">
          &middot;&middot;&middot;
        </span>
      </button>

      {open ? (
        <div
          role="menu"
          aria-label={`Actions for ${logTitle}`}
          className={rowActionMenuPanelClassName()}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onEdit();
            }}
            disabled={isSaving}
            className={rowActionMenuItemClassName(
              "disabled:cursor-not-allowed disabled:opacity-60",
            )}
          >
            Edit
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
            disabled={isSaving}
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

export function DevelopmentLogEntry({
  log,
  projectId,
  onUpdated,
  onDeleted,
}: DevelopmentLogEntryProps) {
  const router = useRouter();
  const [savedLog, setSavedLog] = useState(log);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftContent, setDraftContent] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function startEditing() {
    setDraftTitle(savedLog.title);
    setDraftContent(savedLog.content ?? "");
    setTitleError(null);
    setError(null);
    setIsConfirmingDelete(false);
    setIsEditing(true);
  }

  function handleCancelEdit() {
    setDraftTitle(savedLog.title);
    setDraftContent(savedLog.content ?? "");
    setTitleError(null);
    setError(null);
    setIsEditing(false);
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draftTitle.trim()) {
      setTitleError("Title is required.");
      return;
    }

    if (isSaving) {
      return;
    }

    setTitleError(null);
    setError(null);
    setIsSaving(true);

    const result = await updateProjectLog(savedLog.id, projectId, {
      title: draftTitle,
      content: draftContent,
    });

    if (result.error) {
      setError(result.error);
      setIsSaving(false);
      return;
    }

    if (result.log) {
      setSavedLog(result.log);
      onUpdated(result.log);
    }

    setIsEditing(false);
    router.refresh();
    setIsSaving(false);
  }

  async function handleDelete() {
    if (isSaving) {
      return;
    }

    setIsSaving(true);
    setError(null);

    const result = await deleteProjectLog(savedLog.id, projectId);

    if (result.error) {
      setError(result.error);
      setIsSaving(false);
      setIsConfirmingDelete(false);
      return;
    }

    onDeleted(savedLog.id);
    router.refresh();
    setIsSaving(false);
  }

  if (isEditing) {
    return (
      <li className="py-3 first:pt-0 last:pb-0 sm:py-3.5">
        <form className="flex flex-col gap-4" onSubmit={handleSave} noValidate>
          <FormField id={`log-title-${savedLog.id}`} label="Title" error={titleError}>
            <Input
              id={`log-title-${savedLog.id}`}
              name="title"
              value={draftTitle}
              onChange={(event) => setDraftTitle(event.target.value)}
              hasError={Boolean(titleError)}
              disabled={isSaving}
              autoFocus
            />
          </FormField>

          <FormField id={`log-content-${savedLog.id}`} label="Details">
            <textarea
              id={`log-content-${savedLog.id}`}
              name="content"
              rows={4}
              value={draftContent}
              onChange={(event) => setDraftContent(event.target.value)}
              disabled={isSaving}
              className="w-full rounded border border-black/10 bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
            />
          </FormField>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancelEdit}
              disabled={isSaving}
            >
              Cancel
            </Button>
          </div>

          {error ? (
            <p className="text-sm text-oxide" role="alert">
              {error}
            </p>
          ) : null}
        </form>
      </li>
    );
  }

  return (
    <li className="py-2.5 first:pt-0 last:pb-0 sm:py-3">
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm leading-relaxed text-ink/80">{savedLog.title}</p>
            {!isConfirmingDelete ? (
              <LogEntryMenu
                logTitle={savedLog.title}
                onEdit={startEditing}
                onDelete={() => {
                  setError(null);
                  setIsConfirmingDelete(true);
                }}
                isSaving={isSaving}
              />
            ) : null}
          </div>

          {savedLog.content ? (
            <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-muted-2">
              {savedLog.content}
            </p>
          ) : null}

          {isConfirmingDelete ? (
            <div
              className="alert-exception mt-3 px-3 py-3"
              role="alert"
            >
              <div className="flex gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-oxide"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <p className="text-sm font-bold text-oxide">
                    Are you sure you want to delete this log entry?
                  </p>
                  <p className="text-sm text-oxide">
                    This action cannot be undone.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        setIsConfirmingDelete(false);
                        setError(null);
                      }}
                      disabled={isSaving}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => void handleDelete()}
                      disabled={isSaving}
                    >
                      {isSaving ? "Deleting..." : "Delete"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {error ? (
            <p className="mt-2 text-sm text-oxide" role="alert">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </li>
  );
}
