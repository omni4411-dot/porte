"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { hero } from "@/content/pretaboire";
import { ArrowLink } from "@/components/ui/ArrowLink";
import styles from "./Hero.module.css";

/**
 * Hero from the Figma prototype: gold wordmark, faint body copy behind it,
 * the cup in front with rising steam, and the "Check Machines" link.
 * Scroll writes one CSS variable (--p, 0→1); CSS turns it into parallax
 * with transform/opacity only. Reduced motion skips the listener.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [animatedSmoke, setAnimatedSmoke] = useState(false);

  // Load the ~800 KB steam animation only after the page has loaded,
  // so it never competes with the hero image for LCP.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setAnimatedSmoke(true), 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const h = el.offsetHeight || 1;
      const p = Math.min(Math.max(window.scrollY / h, 0), 1);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className={styles.hero} aria-labelledby="hero-title">
      <p className={styles.backdrop} aria-hidden="true">
        {hero.backdrop.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      {/* Wordmark traced from the Figma canvas (star over the i, ®), drawn as a mask
          so it takes the text colour. */}
      <h1 id="hero-title" className={styles.title} aria-label={hero.title}>
        <span className={styles.mark} aria-hidden="true" />
      </h1>

      <div className={styles.stage}>
        {/* Figma's steam GIF (its 167 × 306 crop), as white smoke whose alpha is its
            brightness, which composites like the screen blend in the design. Static
            first frame, animated version swapped in after page load. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.smoke}
          src={animatedSmoke ? hero.smoke : hero.smokeStill}
          alt=""
          width={334}
          height={612}
          decoding="async"
        />

        <Image
          className={styles.cup}
          src={hero.image.src}
          alt={hero.image.alt}
          width={hero.image.width}
          height={hero.image.height}
          unoptimized
          preload
        />
      </div>

      <div className={styles.cta}>
        <ArrowLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ArrowLink>
      </div>
    </section>
  );
}
