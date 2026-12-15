import Link from "next/link";
import styles from "./ArrowLink.module.css";

type Props = {
  href: string;
  children: React.ReactNode;
  /** "line": text with an underline rule (hero CTA). "pill": filled button. "ghost": outlined button. */
  variant?: "line" | "pill" | "ghost";
  className?: string;
};

/** Corner-bracket arrow used across the PRETABOIRE design. */
export function CornerArrow({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 1.5h7.5V9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ArrowLink({ href, children, variant = "line", className }: Props) {
  return (
    <Link href={href} className={`${styles.link} ${styles[variant]} ${className ?? ""}`}>
      <span>{children}</span>
      <CornerArrow className={styles.arrow} />
    </Link>
  );
}
