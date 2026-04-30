"use client";

import styles from "@/styles/sections/acceptedWorldwide.module.css";
import { titleWithLineBreakIfTwoWords } from "./titleWithLineBreakIfTwoWords";

/**
 * @param {object} props
 * @param {string} props.href
 * @param {string} props.variantClass
 * @param {{ variant?: string, kicker: string, title: string, description: string, iconSrc: string, iconAlt?: string }} props.card
 */
export default function AcceptedWorldwideCard({ href, variantClass, card }) {
  const handlePointerMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };

  const handlePointerLeave = (e) => {
    const el = e.currentTarget;
    el.style.removeProperty("--spot-x");
    el.style.removeProperty("--spot-y");
  };

  const toneClass =
    card.variant === "red"
      ? styles.iconToneRed
      : card.variant === "green"
        ? styles.iconToneGreen
        : styles.iconTonePurple;

  const maskUrl = `url("${card.iconSrc}")`;

  return (
    <a
      href={href}
      className={`${styles.card} ${variantClass}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.cardTop}>
        <p className={styles.cardKicker}>{card.kicker}</p>
        <span className={styles.iconWrap}>
          <span className={styles.iconMotion}>
            <span
              className={`${styles.iconMask} ${toneClass}`}
              style={{
                maskImage: maskUrl,
                WebkitMaskImage: maskUrl,
              }}
              role="img"
              aria-label={card.iconAlt || card.title}
            />
          </span>
        </span>
      </div>
      <h3 className={styles.cardTitle}>
        {titleWithLineBreakIfTwoWords(card.title)}
      </h3>
      <p className={styles.cardDesc}>{card.description}</p>
      <svg
        className={styles.chevron}
        viewBox="0 0 24 24"
        width={36}
        height={36}
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
        />
      </svg>
    </a>
  );
}
