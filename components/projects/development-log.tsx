"use client";

import { useState } from "react";

import { AddLogEntryForm } from "@/components/projects/add-log-entry-form";
import { DevelopmentLogEntry } from "@/components/projects/development-log-entry";
import type { ProjectLog } from "@/lib/types/database";

type DevelopmentLogProps = {
  projectId: string;
  initialLogs: ProjectLog[];
};

type ActivityDateGroup = {
  label: string;
  logs: ProjectLog[];
};

function formatActivityDateLabel(dateString: string): string {
  return new Date(dateString)
    .toLocaleDateString(undefined, { month: "short", day: "numeric" })
    .toUpperCase()
    .replace(/\./g, "");
}

function groupLogsByDate(logs: ProjectLog[]): ActivityDateGroup[] {
  const groups: ActivityDateGroup[] = [];

  for (const log of logs) {
    const dateKey = new Date(log.created_at).toDateString();
    const lastGroup = groups[groups.length - 1];

    if (
      lastGroup &&
      new Date(lastGroup.logs[0].created_at).toDateString() === dateKey
    ) {
      lastGroup.logs.push(log);
      continue;
    }

    groups.push({
      label: formatActivityDateLabel(log.created_at),
      logs: [log],
    });
  }

  return groups;
}

function AddEntryTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span aria-hidden="true" className="mr-1.5 text-base leading-none">
        +
      </span>
      Add entry
    </button>
  );
}

export function DevelopmentLog({ projectId, initialLogs }: DevelopmentLogProps) {
  const [logs, setLogs] = useState(initialLogs);
  const [isAdding, setIsAdding] = useState(false);
  const groupedLogs = groupLogsByDate(logs);

  function handleCreated(log: ProjectLog) {
    setLogs((current) => [log, ...current]);
    setIsAdding(false);
  }

  function handleUpdated(updatedLog: ProjectLog) {
    setLogs((current) =>
      current.map((entry) => (entry.id === updatedLog.id ? updatedLog : entry)),
    );
  }

  function handleDeleted(logId: string) {
    setLogs((current) => current.filter((entry) => entry.id !== logId));
  }

  return (
    <section className="flex flex-col">
      <h2 className="type-label text-muted-2">
        Development activity
      </h2>

      {logs.length === 0 && !isAdding ? (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          No development history yet.
        </p>
      ) : null}

      {logs.length > 0 ? (
        <div className="mt-4 space-y-6 sm:mt-5 sm:space-y-7">
          {groupedLogs.map((group) => (
            <div key={group.label}>
              <p className="type-label text-muted-3">
                {group.label}
              </p>
              <ul className="mt-2 divide-y divide-black/10 sm:mt-2.5">
                {group.logs.map((log) => (
                  <DevelopmentLogEntry
                    key={log.id}
                    log={log}
                    projectId={projectId}
                    onUpdated={handleUpdated}
                    onDeleted={handleDeleted}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-4 sm:mt-5">
        {isAdding ? (
          <AddLogEntryForm
            projectId={projectId}
            onCancel={() => setIsAdding(false)}
            onCreated={handleCreated}
          />
        ) : (
          <AddEntryTrigger onClick={() => setIsAdding(true)} />
        )}
      </div>
    </section>
  );
}
