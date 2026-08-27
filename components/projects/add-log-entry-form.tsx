"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { createProjectLog } from "@/lib/projects/actions";
import type { ProjectLog } from "@/lib/types/database";

type AddLogEntryFormProps = {
  projectId: string;
  onCancel: () => void;
  onCreated: (log: ProjectLog) => void;
};

export function AddLogEntryForm({
  projectId,
  onCancel,
  onCreated,
}: AddLogEntryFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [titleError, setTitleError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setTitleError("Title is required.");
      setFormError(null);
      return;
    }

    setTitleError(null);
    setFormError(null);
    setIsSaving(true);

    const result = await createProjectLog(projectId, { title, content });

    if (result.error) {
      setFormError(result.error);
      setIsSaving(false);
      return;
    }

    if (result.log) {
      onCreated(result.log);
    }

    router.refresh();
    setIsSaving(false);
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
      {formError ? (
        <p className="text-sm text-oxide" role="alert">
          {formError}
        </p>
      ) : null}

      <FormField id="log-title" label="Title" error={titleError}>
        <Input
          id="log-title"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Fixed Supabase password recovery"
          hasError={Boolean(titleError)}
          disabled={isSaving}
          autoFocus
        />
      </FormField>

      <FormField id="log-content" label="Details">
        <textarea
          id="log-content"
          name="content"
          rows={4}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          disabled={isSaving}
          placeholder="Found that the PKCE recovery code was being consumed twice during development."
          className="w-full rounded border border-black/10 bg-white px-3 py-2 text-sm text-foreground placeholder:text-muted-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60"
        />
      </FormField>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={isSaving}>
          {isSaving ? "Saving..." : "Add entry"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSaving}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
