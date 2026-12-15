"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { brandNav, brands, hero, type NavLink } from "@/content/pretaboire";
import styles from "./SiteHeader.module.css";

function DotsIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
      <circle cx="2" cy="2" r="1.6" fill="currentColor" />
      <circle cx="11" cy="2" r="1.6" fill="currentColor" />
      <circle cx="2" cy="11" r="1.6" fill="currentColor" />
      <circle cx="11" cy="11" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function SiteHeader({ left = hero.headerLinks.left, right = hero.headerLinks.right }: {
  left?: NavLink;
  right?: NavLink;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // 100vw includes the scrollbar; expose its width so the Figma unit (--fx)
  // scales from the width the page really has.
  useEffect(() => {
    const root = document.documentElement;
    const measure = () => {
      if (document.body.style.overflow === "hidden") return;
      root.style.setProperty("--sbw", `${window.innerWidth - root.clientWidth}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panel) return;
      // Keep focus inside the open menu.
      const items = panel.querySelectorAll<HTMLElement>("a, button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          <div className={styles.left}>
            <button
              ref={toggleRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <span>Menu</span>
              <DotsIcon />
            </button>
            <Link href={left.href} className={styles.navLink}>
              {left.label}
            </Link>
          </div>

          {/* The design keeps the centre of the bar empty. */}
          <span aria-hidden="true" />

          <Link href={right.href} className={`${styles.navLink} ${styles.right}`}>
            {right.label}
          </Link>
        </div>
      </header>

      <div
        id="site-menu"
        ref={panelRef}
        className={`${styles.overlay} ${open ? styles.open : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
      >
        <div className={styles.overlayTop}>
          <button type="button" className={styles.menuButton} onClick={close}>
            <span>Close</span>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <Link href="/" className={styles.parent} onClick={() => setOpen(false)}>
            A WAE F&amp;B brand
          </Link>
        </div>

        <div className={styles.overlayBody}>
          <nav aria-label="Prêt à Boire">
            <ol className={styles.pageList}>
              {brandNav.map((item, i) => (
                <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
                  <Link href={item.href} onClick={() => setOpen(false)}>
                    <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <nav aria-label="WAE F&B brands" className={styles.brands}>
            <p className={styles.brandsTitle}>Switch brand</p>
            <ul>
              {brands.map((b) => (
                <li key={b.href}>
                  <Link
                    href={b.href}
                    aria-current={b.current ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    <strong>{b.label}</strong>
                    <span>{b.role}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
