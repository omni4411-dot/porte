import Link from "next/link";
import { brands } from "@/content/pretaboire";
import styles from "./page.module.css";

/** WAE F&B parent hub — links to the three brand zones (PRD §6). */
export default function Home() {
  return (
    <main className={styles.hub}>
      <p className={styles.mark}>WAE F&amp;B</p>
      <h1 className={styles.title}>Three brands. One brewing journey.</h1>
      <ul className={styles.brands}>
        {brands.map((b) => (
          <li key={b.href}>
            <Link href={b.href} className={styles.brand}>
              <strong>{b.label}</strong>
              <span>{b.role}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
