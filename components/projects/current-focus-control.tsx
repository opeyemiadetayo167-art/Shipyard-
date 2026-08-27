"use client";



import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";



import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { updateProjectCurrentFocus } from "@/lib/projects/actions";



type CurrentFocusControlProps = {

  projectId: string;

  initialFocus: string | null;

};

const quietActionClassName =
  "text-sm text-muted transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";



export function CurrentFocusControl({

  projectId,

  initialFocus,

}: CurrentFocusControlProps) {

  const router = useRouter();

  const [savedFocus, setSavedFocus] = useState(initialFocus ?? "");

  const [draftFocus, setDraftFocus] = useState("");

  const [isEditing, setIsEditing] = useState(false);

  const [isSaving, setIsSaving] = useState(false);

  const [saved, setSaved] = useState(false);

  const [error, setError] = useState<string | null>(null);



  const hasFocus = savedFocus.length > 0;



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

    setDraftFocus(savedFocus);

    setError(null);

    setIsEditing(true);

  }



  function handleCancel() {

    setDraftFocus(savedFocus);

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



    const result = await updateProjectCurrentFocus(projectId, draftFocus);



    if (result.error) {

      setError(result.error);

      setIsSaving(false);

      return;

    }



    const trimmedFocus = draftFocus.trim();

    setSavedFocus(trimmedFocus);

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



    const result = await updateProjectCurrentFocus(projectId, "");



    if (result.error) {

      setError(result.error);

      setIsSaving(false);

      return;

    }



    setSavedFocus("");

    router.refresh();

    setIsSaving(false);

  }



  return (

    <div className="flex flex-col">

      <p className="type-label text-muted-2">

        Current focus

      </p>



      {isEditing ? (

        <form

          className="mt-3 flex flex-col gap-3 sm:mt-4"

          onSubmit={handleSave}

          noValidate

        >

          <Input

            id="current-focus"

            name="currentFocus"

            value={draftFocus}

            onChange={(event) => setDraftFocus(event.target.value)}

            placeholder="Building the project dashboard"

            disabled={isSaving}

            autoFocus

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

          {hasFocus ? (

            <p className="mt-3 max-w-2xl text-lg font-bold leading-snug tracking-[-0.02em] text-ink sm:mt-4 sm:text-xl">

              {savedFocus}

            </p>

          ) : (

            <p className="mt-3 text-sm text-muted sm:mt-4">

              No current focus set.

            </p>

          )}



          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-2">

            The next thing you&apos;re actively trying to move forward.

          </p>



          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">

            {hasFocus ? (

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

                Set focus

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

