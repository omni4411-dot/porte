"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CornerArrow } from "@/components/ui/ArrowLink";
import { Chevron } from "@/components/ui/Icons";
import styles from "./LogoCarousel.module.css";

type Client = { id: string; name: string; logo?: string };

/** "Sectors served" client logo strip with prev/next controls. */
export function LogoCarousel({ clients }: { clients: Client[] }) {
  const railRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const step = (dir: 1 | -1) => {
    const el = railRef.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * card.getBoundingClientRect().width, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={styles.wrap}>
      <ul ref={railRef} className={styles.rail} onScroll={sync} aria-label="Clients">
        {clients.map((c) => (
          <li key={c.id} className={styles.card} tabIndex={0}>
            <span className={styles.name}>{c.name}</span>
            <CornerArrow className={styles.arrow} />
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <button type="button" onClick={() => step(-1)} disabled={atStart} aria-label="Previous clients">
          <Chevron dir="left" />
        </button>
        <button type="button" onClick={() => step(1)} disabled={atEnd} aria-label="Next clients">
          <Chevron dir="right" />
        </button>
      </div>
    </div>
  );
}
