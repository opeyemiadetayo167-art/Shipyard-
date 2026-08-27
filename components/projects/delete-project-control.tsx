"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { deleteProject } from "@/lib/projects/actions";

type DeleteProjectControlProps = {
  projectId: string;
  projectName: string;
};

export function DeleteProjectControl({
  projectId,
  projectName,
}: DeleteProjectControlProps) {
  const router = useRouter();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (isDeleting) {
      return;
    }

    setIsDeleting(true);
    setError(null);

    const result = await deleteProject(projectId);

    if (result.error) {
      setError(result.error);
      setIsDeleting(false);
      return;
    }

    router.push("/projects?deleted=1");
    router.refresh();
  }

  if (isConfirming) {
    return (
      <div className="alert-exception px-4 py-4" role="alert">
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
            <p className="text-sm font-bold text-oxide">Delete this project?</p>
            <p className="text-sm text-oxide">
              Deleting <span className="font-medium">{projectName}</span> will also remove
              its tasks, notes, and development history. This action cannot be undone.
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setIsConfirming(false);
                  setError(null);
                }}
                disabled={isDeleting}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => void handleDelete()}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete project"}
              </Button>
            </div>
            {error ? (
              <p className="text-sm text-oxide" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        variant="destructive"
        className="w-fit max-w-full"
        onClick={() => {
          setError(null);
          setIsConfirming(true);
        }}
      >
        Delete project
      </Button>
    </div>
  );
}
