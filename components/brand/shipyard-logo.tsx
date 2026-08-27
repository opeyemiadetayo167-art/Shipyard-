import { ShipyardMark } from "./shipyard-mark";

type ShipyardLogoProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: {
    mark: 20,
    text: "text-[17px]",
    gap: "gap-2",
  },
  md: {
    mark: 24,
    text: "text-[19px]",
    gap: "gap-2.5",
  },
  lg: {
    mark: 30,
    text: "text-[23px]",
    gap: "gap-3",
  },
} as const;

export function ShipyardLogo({
  size = "md",
  className,
}: ShipyardLogoProps) {
  const styles = sizes[size];

  return (
    <div
      className={`flex items-center ${styles.gap} ${className ?? ""}`}
      aria-label="Shipyard"
    >
      <ShipyardMark
        size={styles.mark}
        title=""
        className="shrink-0 text-accent"
      />

      <span
        className={`${styles.text} font-bold tracking-[-0.025em] text-ink`}
      >
        Shipyard
      </span>
    </div>
  );
}
