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

  return (
    <section className={styles.outer} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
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
        </header>

        <ul className={styles.grid}>
          {cards.map((card, i) => {
            const variantClass =
              card.variant === "red"
                ? styles.cardRed
                : card.variant === "green"
                  ? styles.cardGreen
                  : styles.cardPurple;
            return (
              <li key={i}>
                <AcceptedWorldwideCard
                  href={card.href ?? "#"}
                  variantClass={variantClass}
                  card={card}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
