"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  blockReveal,
  itemReveal,
  scrollMotionProps,
  scrollViewportTight,
  staggerWrap,
} from "@/lib/scrollRevealMotion";
import styles from "@/styles/sections/acceptedWorldwide.module.css";
import AcceptedWorldwideCard from "./AcceptedWorldwideCard";

const DEFAULT_CARDS = [
  {
    variant: "purple",
    kicker: "Accepted Worldwide",
    title: "Study abroad",
    description:
      "Open doors to universities worldwide with IELTS scores accepted across the globe.",
    href: "#",
    iconSrc: "/images/world.svg",
    iconAlt: "",
  },
  {
    variant: "red",
    kicker: "Accepted Worldwide",
    title: "Global migration",
    description:
      "Open doors to universities worldwide with IELTS scores accepted across the globe.",
    href: "#",
    iconSrc: "/images/plat.svg",
    iconAlt: "",
  },
  {
    variant: "green",
    kicker: "Accepted Worldwide",
    title: "Career growth",
    description:
      "Open doors to universities worldwide with IELTS scores accepted across the globe.",
    href: "#",
    iconSrc: "/images/goal.svg",
    iconAlt: "",
  },
];

/**
 * @param {object} [props]
 * @param {string} [props.badge]
 * @param {string} [props.title]
 * @param {string} [props.subtitle]
 * @param {typeof DEFAULT_CARDS} [props.cards]
 */
export default function AcceptedWorldwideSection({
  badge = "Why choose IELTS",
  title = "Accepted worldwide",
  subtitle = "Trusted by 11,000+ organisations in 140+ countries",
  cards = DEFAULT_CARDS,
}) {
  const titleId = "accepted-worldwide-title";
  const reducedMotion = useReducedMotion();
  const scroll = scrollMotionProps(reducedMotion, scrollViewportTight);

  return (
    <section className={styles.outer} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <motion.header
          className={styles.header}
          variants={blockReveal}
          {...scroll}
        >
          <div className={styles.headerIntro}>
            <p className={styles.badge}>{badge}</p>
            <div className={styles.titleCluster}>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              <span className={styles.titleRule} aria-hidden />
            </div>
          </div>
          <p className={styles.subtitle}>{subtitle}</p>
        </motion.header>

        <motion.ul className={styles.grid} variants={staggerWrap} {...scroll}>
          {cards.map((card, i) => {
            const variantClass =
              card.variant === "red"
                ? styles.cardRed
                : card.variant === "green"
                  ? styles.cardGreen
                  : styles.cardPurple;
            return (
              <motion.li key={i} variants={itemReveal}>
                <AcceptedWorldwideCard
                  href={card.href ?? "#"}
                  variantClass={variantClass}
                  card={card}
                />
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
