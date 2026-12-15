import Image from "next/image";
import Link from "next/link";
import { excellence, gather, hospitality, promise, scale, sectors } from "@/content/pretaboire";
import { CornerArrow } from "@/components/ui/ArrowLink";
import { DiagonalArrow, Sparkle } from "@/components/ui/Icons";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { LogoCarousel } from "./LogoCarousel";
import styles from "./Sections.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

/** "Petite ↗" style link with the thin rule underneath. */
function FormatLink({ href, children, className }: { href: string; children: string; className?: string }) {
  return (
    <Link href={href} className={`${styles.formatLink} ${className ?? ""}`}>
      <span>{children}</span>
      <DiagonalArrow className={styles.formatArrow} />
    </Link>
  );
}

/** Centered line under the hero. */
export function Promise() {
  return (
    <section className={styles.promise} aria-label="Our promise">
      <p data-reveal>{promise}</p>
      <Sparkle className={styles.sparkle} />
    </section>
  );
}

export function Hospitality() {
  const h = hospitality;
  return (
    <section className={styles.hospitality} aria-labelledby="hospitality-title">
      <figure className={styles.hospLeft} data-reveal>
        <Image
          src={h.imageLeft.src}
          alt={h.imageLeft.alt}
          width={h.imageLeft.width}
          height={h.imageLeft.height}
          unoptimized
          sizes="(max-width: 760px) 100vw, 45vw"
        />
      </figure>
      <div className={styles.hospText}>
        <h2 id="hospitality-title" className={styles.serifTitle} data-reveal style={delay(80)}>
          {h.titleBefore}
          <em className={styles.accent}>{h.titleAccent}</em>
          {h.titleAfter}
        </h2>
        <p className={styles.small} data-reveal style={delay(160)}>
          {h.body}
        </p>
      </div>
      <figure className={styles.hospRight} data-reveal style={delay(120)}>
        <Image
          src={h.imageRight.src}
          alt={h.imageRight.alt}
          width={h.imageRight.width}
          height={h.imageRight.height}
          unoptimized
          sizes="(max-width: 760px) 60vw, 24vw"
        />
      </figure>
    </section>
  );
}

export function Scale() {
  const { petite, petiteL, grande } = scale.formats;
  return (
    <section id={scale.id} className={styles.scale} aria-labelledby="scale-title">
      <div className={styles.scaleHead}>
        <h2 id="scale-title" className={styles.serifTitle} data-reveal>
          {scale.titleBefore}
          <em className={styles.accent}>{scale.titleAccent}</em>
          {scale.titleAfter}
          <br />
          {scale.titleLine2}
        </h2>
        <span className={styles.rule} data-reveal style={delay(80)} />
      </div>

      <div className={styles.scaleIntro} data-reveal style={delay(120)}>
        <Sparkle className={styles.sparkle} />
        <p className={styles.small}>{scale.intro}</p>
      </div>

      {/* Petite */}
      <figure className={styles.petiteImg} data-reveal>
        <Image
          src={petite.image.src}
          alt={petite.image.alt}
          width={petite.image.width}
          height={petite.image.height}
          unoptimized
          sizes="(max-width: 760px) 70vw, 22vw"
        />
      </figure>
      <div className={styles.petiteText} data-reveal style={delay(100)}>
        <p className={styles.small}>{petite.caption}</p>
        <FormatLink href={petite.href}>{petite.name}</FormatLink>
      </div>

      {/* Grande (large media, left) */}
      <div className={styles.grandeMedia} data-reveal>
        <InViewVideo className={styles.cover} src={grande.video} poster={grande.poster} label={grande.alt} />
      </div>
      <p className={`${styles.small} ${styles.principles}`} data-reveal style={delay(100)}>
        {scale.principles}
      </p>
      <FormatLink href={grande.href} className={styles.grandeLink}>
        {grande.name}
      </FormatLink>
      <p className={`${styles.small} ${styles.grandeCaption}`}>{grande.caption}</p>

      {/* Petite L (right) */}
      <figure className={styles.petiteLImg} data-reveal style={delay(80)}>
        <Image
          src={petiteL.image.src}
          alt={petiteL.image.alt}
          width={petiteL.image.width}
          height={petiteL.image.height}
          unoptimized
          sizes="(max-width: 760px) 70vw, 19vw"
        />
      </figure>
      <div className={styles.petiteLText} data-reveal style={delay(140)}>
        <FormatLink href={petiteL.href}>{petiteL.name}</FormatLink>
        <p className={styles.small}>{petiteL.caption}</p>
      </div>
    </section>
  );
}

export function Sectors() {
  return (
    <section className={styles.sectors} aria-labelledby="sectors-title">
      <div className={styles.sectorsHead}>
        <p className={styles.small}>{sectors.label}</p>
        <h2 id="sectors-title" className={styles.serifTitle} data-reveal>
          Trusted where every
          <br />
          guest is noticed.
        </h2>
      </div>
      <LogoCarousel clients={sectors.clients} />
    </section>
  );
}

export function Excellence() {
  const e = excellence;
  return (
    <section className={styles.excellence} aria-labelledby="excellence-title">
      <Sparkle className={styles.sparkle} />
      <h2 id="excellence-title" className={styles.excellenceTitle} data-reveal>
        <span>{e.line1}</span>
        {/* Figma: italic word, upright comma. */}
        <span className={styles.emLine}>
          <em>{e.emphasis}</em>,
        </span>
        <span>{e.line3}</span>
      </h2>
      <div className={styles.excellenceMedia} data-reveal style={delay(80)}>
        <InViewVideo className={styles.cover} src={e.video} poster={e.poster} label={e.alt} />
      </div>
      <div className={styles.excellenceBody}>
        <Sparkle className={styles.sparkle} />
        <p className={styles.small} data-reveal>
          {e.body}
        </p>
        <Sparkle className={styles.sparkle} />
      </div>
    </section>
  );
}

export function Gather() {
  const g = gather;
  return (
    <section id={g.id} className={styles.gather} aria-labelledby="gather-title">
      {/* "✦B" arch monogram traced from the Figma canvas. */}
      <span className={`${styles.monogram} ${styles.monoLeft}`} aria-hidden="true" />
      <span className={`${styles.monogram} ${styles.monoRight}`} aria-hidden="true" />

      <Image
        className={styles.gatherArt}
        src={g.art.src}
        alt={g.art.alt}
        width={g.art.width}
        height={g.art.height}
        unoptimized
        data-reveal
      />
      <h2 id="gather-title" className={styles.gatherTitle} data-reveal style={delay(80)}>
        {g.titleBefore}
        <em>{g.titleAccent}</em>
        {g.titleAfter}
        <br />
        {g.titleLine2}
      </h2>
      <Link href={g.contact.href} className={styles.contactLink}>
        {g.contact.label}
      </Link>
      <p className={`${styles.small} ${styles.gatherBody}`} data-reveal>
        {g.body}
      </p>

      <Link href={g.bar.href} className={styles.designBar}>
        <span>{g.bar.label}</span>
        <CornerArrow />
      </Link>
    </section>
  );
}
