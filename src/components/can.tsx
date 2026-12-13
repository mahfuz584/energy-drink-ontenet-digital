import type { CSSProperties } from "react";

type CanProps = {
  hue?: number;
  saturate?: number;
  live?: boolean;
  className?: string;
};

export function Can({
  hue = 0,
  saturate = 1,
  live = false,
  className = "",
}: CanProps) {
  const style: CSSProperties & Record<"--hue" | "--saturate", string> = {
    "--hue": `${hue}deg`,
    "--saturate": String(saturate),
  };

  return (
    <div
      aria-hidden="true"
      className={`can ${live ? "can--live" : ""} ${className}`}
      style={style}
    >
      <span className="can__base" />
      <span className="can__label" />
      <span className="can__shade" />
      <span className="can__wet" />
      <span className="can__drops" />
    </div>
  );
}
