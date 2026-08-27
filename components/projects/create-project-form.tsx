"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createProject } from "@/lib/projects/actions";
import {
  DEFAULT_PROJECT_STATUS,
  PROJECT_STATUS_OPTIONS,
} from "@/lib/projects/status";
import type { ProjectStatus } from "@/lib/types/database";

type CreateProjectFormProps = {
  onCancel: () => void;
};

export function CreateProjectForm({ onCancel }: CreateProjectFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<ProjectStatus>(DEFAULT_PROJECT_STATUS);
  const [deadline, setDeadline] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setFieldError("Project name is required.");
      setFormError(null);
      return;
    }

    setFieldError(null);
    setFormError(null);
    setIsSubmitting(true);

    const result = await createProject({
      name,
      description,
      status,
      deadline: deadline || undefined,
    });

    if (result.error) {
      setFormError(result.error);
      setIsSubmitting(false);
      return;
    }

    onCancel();
    router.refresh();
    setIsSubmitting(false);
  }

  return (
    <div className="surface-raised p-6">
      <h2 className="text-lg font-bold tracking-[-0.02em] text-navy">New project</h2>
      <p className="mt-1 text-sm text-muted">Add a project to get started.</p>

      <form className="mt-4 flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        {formError ? (
          <p className="alert-exception px-3 py-2 text-sm" role="alert">
            {formError}
          </p>
        ) : null}

        <FormField id="project-name" label="Project name" error={fieldError}>
          <Input
            id="project-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            hasError={Boolean(fieldError)}
            disabled={isSubmitting}
          />
        </FormField>

        <FormField id="project-description" label="Description">
          <Textarea
            id="project-description"
            name="description"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            disabled={isSubmitting}
          />
        </FormField>

        <FormField id="project-status" label="Status">
          <Select
            id="project-status"
            name="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as ProjectStatus)}
            disabled={isSubmitting}
          >
            {PROJECT_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField id="project-deadline" label="Deadline">
          <Input
            id="project-deadline"
            name="deadline"
            type="date"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
            disabled={isSubmitting}
          />
        </FormField>

        <div className="flex gap-3">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create project"}
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
