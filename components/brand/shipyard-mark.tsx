import * as React from "react";

type ShipyardMarkProps = {
  size?: number;
  className?: string;
  title?: string;
};

export function ShipyardMark({
  size = 24,
  className,
  title = "Shipyard",
}: ShipyardMarkProps) {
  const titleId = React.useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-labelledby={title ? titleId : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title id={titleId}>{title}</title>}

      <path
        d="
          M18.5 4
          H9
          C6.24 4 4 6.24 4 9
          C4 11.76 6.24 14 9 14
          H14.5
          C15.33 14 16 14.67 16 15.5
          C16 16.33 15.33 17 14.5 17
          H5.5
          V20
          H15
          C17.76 20 20 17.76 20 15
          C20 12.24 17.76 10 15 10
          H9
          C8.45 10 8 9.55 8 9
          C8 8.45 8.45 8 9 8
          H18.5
          V4
          Z
        "
        fill="currentColor"
      />

      <path d="M14 4H20V10H17V7H14V4Z" fill="currentColor" />
    </svg>
  );
}
