/** Small decorative icons used across the PRETABOIRE design. */

type IconProps = { className?: string; size?: number };

/** Four-point sparkle (✦) used as a section divider. */
export function Sparkle({ className, size = 10 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 10 10" aria-hidden="true">
      <path
        d="M5 0c.35 2.6 1.4 3.65 5 5-3.6 1.35-4.65 2.4-5 5-.35-2.6-1.4-3.65-5-5C3.6 3.65 4.65 2.6 5 0z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Diagonal ↗ arrow next to the format names. */
export function DiagonalArrow({ className, size = 12 }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M4 2h6v6" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

/** Chevrons for carousels. */
export function Chevron({ className, dir }: IconProps & { dir: "left" | "right" }) {
  return (
    <svg className={className} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d={dir === "left" ? "M9 2L4 7l5 5" : "M5 2l5 5-5 5"} stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
