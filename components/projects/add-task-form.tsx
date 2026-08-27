"use client";



import { useRouter } from "next/navigation";

import { useState } from "react";



import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { createTask } from "@/lib/projects/actions";



type AddTaskFormProps = {

  projectId: string;

};



export function AddTaskForm({ projectId }: AddTaskFormProps) {

  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);

  const [title, setTitle] = useState("");

  const [error, setError] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);



  function handleCancel() {

    setTitle("");

    setError(null);

    setIsOpen(false);

  }



  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {

    event.preventDefault();



    if (!title.trim()) {

      setError("Task title is required.");

      return;

    }



    setError(null);

    setIsSubmitting(true);



    const result = await createTask(projectId, title);



    if (result.error) {

      setError(result.error);

      setIsSubmitting(false);

      return;

    }



    setTitle("");

    setIsSubmitting(false);

    setIsOpen(false);

    router.refresh();

  }



  if (!isOpen) {

    return (

      <button

        type="button"

        onClick={() => setIsOpen(true)}

        className="inline-flex items-center text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"

      >

        <span aria-hidden="true" className="mr-1.5 text-base leading-none">

          +

        </span>

        Add task

      </button>

    );

  }



  return (

    <form className="flex flex-col gap-2" onSubmit={handleSubmit} noValidate>

      {error ? (

        <p className="text-sm text-oxide" role="alert">

          {error}

        </p>

      ) : null}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

        <Input

          id="task-title"

          name="title"

          placeholder="Add a task"

          value={title}

          onChange={(event) => setTitle(event.target.value)}

          disabled={isSubmitting}

          className="min-w-0 flex-1"

          autoFocus

        />

        <div className="flex shrink-0 items-center gap-2">

          <Button type="submit" disabled={isSubmitting}>

            {isSubmitting ? "Adding..." : "Add"}

          </Button>

          <Button

            type="button"

            variant="secondary"

            onClick={handleCancel}

            disabled={isSubmitting}

          >

            Cancel

          </Button>

        </div>

      </div>

    </form>

  );

}

