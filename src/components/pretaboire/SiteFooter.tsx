import Link from "next/link";
import { footer } from "@/content/pretaboire";
import { CornerArrow } from "@/components/ui/ArrowLink";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const [quick, experience] = footer.columns;

  return (
    <footer className={styles.footer}>
      <p className={styles.tagline}>
        {footer.tagline.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      {[quick, experience].map((col, i) => (
        <nav key={col.title} aria-label={col.title} className={`${styles.col} ${i ? styles.colB : styles.colA}`}>
          <Link href={col.href} className={styles.colTitle}>
            <span>{col.title}</span>
            <CornerArrow />
          </Link>
          <ul>
            {col.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      ))}

      <nav aria-label={footer.social.title} className={`${styles.col} ${styles.colSocial}`}>
        <p className={styles.colTitle}>
          <span>{footer.social.title}</span>
          <CornerArrow />
        </p>
        <ul>
          {footer.social.links.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Link href="/pretaboire" className={styles.wordmark} aria-label="Prêt à Boire home">
        <span className={styles.mark} aria-hidden="true" />
      </Link>

      <p className={styles.year}>© {footer.year}</p>

      <aside className={styles.card} aria-label="About the name">
        <p aria-label={footer.pronounce.join(" ")}>
          {footer.pronounce.map((line) => (
            <span key={line} aria-hidden="true">
              {line}
            </span>
          ))}
        </p>
        <Link href={footer.talkLater.href} className={styles.talk}>
          <CornerArrow className={styles.boxArrow} />
          <span>{footer.talkLater.label}</span>
        </Link>
      </aside>

      <Link href={footer.parent.href} className={styles.parent}>
        <CornerArrow className={styles.boxArrow} />
        <span>{footer.parent.label}</span>
      </Link>

      <p className={styles.venture}>{footer.venture}</p>
    </footer>
  );
}
