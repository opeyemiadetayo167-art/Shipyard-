type ProgressBarProps = {
  progress: number;
  showLabel?: boolean;
  size?: "sm" | "md";
};

export function ProgressBar({
  progress,
  showLabel = true,
  size = "md",
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex-1 overflow-hidden rounded bg-track ${size === "sm" ? "h-1" : "h-[5px]"}`}
        role="progressbar"
        aria-valuenow={clampedProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded bg-accent transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
      {showLabel ? (
        <span className="type-label w-9 shrink-0 text-right text-muted-2">
          {clampedProgress}%
        </span>
      ) : null}
    </div>
  );
}
