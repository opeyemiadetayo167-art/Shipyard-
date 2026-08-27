"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { updateProjectNotes } from "@/lib/projects/actions";

type ProjectNotesProps = {
  projectId: string;
  initialNotes: string | null;
};

const quietActionClassName =
  "text-sm text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";

export function ProjectNotes({ projectId, initialNotes }: ProjectNotesProps) {
  const router = useRouter();
  const [savedNotes, setSavedNotes] = useState(initialNotes ?? "");
  const [draftNotes, setDraftNotes] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const hasNotes = savedNotes.length > 0;

  useEffect(() => {
    if (!saved) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSaved(false);
    }, 2000);

    return () => window.clearTimeout(timeoutId);
  }, [saved]);

  function startEditing() {
    setDraftNotes(savedNotes);
    setError(null);
    setIsEditing(true);
  }

  function handleCancel() {
    setDraftNotes(savedNotes);
    setError(null);
    setIsEditing(false);
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSaving) {
      return;
    }

    setIsSaving(true);
    setError(null);
    setSaved(false);

    const result = await updateProjectNotes(projectId, draftNotes);

    if (result.error) {
      setError(result.error);
      setIsSaving(false);
      return;
    }

    const trimmedNotes = draftNotes.trim();
    setSavedNotes(trimmedNotes);
    setIsEditing(false);
    router.refresh();
    setSaved(true);
    setIsSaving(false);
  }

  async function handleClear() {
    if (isSaving) {
      return;
    }

    setIsSaving(true);
    setError(null);
    setSaved(false);

    const result = await updateProjectNotes(projectId, "");

    if (result.error) {
      setError(result.error);
      setIsSaving(false);
      return;
    }

    setSavedNotes("");
    router.refresh();
    setIsSaving(false);
  }

  return (
    <div className="flex flex-col">
      <h2 className="type-label text-muted-2">
        Notes
      </h2>

      {isEditing ? (
        <form
          className="mt-3 flex flex-col gap-3 sm:mt-4"
          onSubmit={handleSave}
          noValidate
        >
          <textarea
            id="project-notes"
            name="notes"
            rows={5}
            value={draftNotes}
            onChange={(event) => setDraftNotes(event.target.value)}
            disabled={isSaving}
            placeholder="Using Next.js + Supabase. Need to finish the dashboard before deployment."
            autoFocus
            className="w-full max-w-2xl rounded border border-black/10 bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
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
      ) : (
        <>
          {hasNotes ? (
            <p className="mt-3 max-w-2xl whitespace-pre-wrap text-sm leading-relaxed text-ink sm:mt-4">
              {savedNotes}
            </p>
          ) : (
            <>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4">
                No notes added yet.
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-2">
                Add notes about this project.
              </p>
            </>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            {hasNotes ? (
              <>
                <button
                  type="button"
                  onClick={startEditing}
                  disabled={isSaving}
                  className={quietActionClassName}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => void handleClear()}
                  disabled={isSaving}
                  className={quietActionClassName}
                >
                  {isSaving ? "Clearing..." : "Clear"}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={startEditing}
                disabled={isSaving}
                className="inline-flex items-center text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span aria-hidden="true" className="mr-1.5 text-base leading-none">
                  +
                </span>
                Add notes
              </button>
            )}
            {saved ? (
              <span className="text-sm text-muted">Saved</span>
            ) : null}
          </div>

          {error ? (
            <p className="mt-2 text-sm text-oxide" role="alert">
              {error}
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}
