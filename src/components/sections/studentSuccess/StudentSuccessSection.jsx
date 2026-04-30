import styles from "@/styles/sections/studentSuccess.module.css";

const DEFAULT_TESTIMONIAL_ROWS = [
  [
    {
      name: "Kira Athrun",
      handle: "@kathrun",
      quote:
        "What surprised us most was how quickly our team adapted. Minimal onboarding, immediate impact.",
    },
    {
      name: "Lirael Nassun",
      handle: "@lnassun",
      quote:
        "This is easily one of the most reliable SaaS tools we've adopted in the last year.",
    },
    {
      name: "Ken Masters",
      handle: "@kmasters",
      quote:
        "Our productivity has nearly doubled since onboarding, and reporting now takes minutes.",
    },
    {
      name: "Jessica",
      handle: "@jessica",
      quote:
        "Switching to this platform streamlined our entire workflow and reduced manual mistakes.",
    },
  ],
  [
    {
      name: "Jenny",
      handle: "@jenny",
      quote:
        "We evaluated multiple solutions, but this stood out immediately. It's fast and genuinely easy.",
    },
    {
      name: "Kira Athrun",
      handle: "@kathrun",
      quote:
        "What surprised us most was how quickly our team adapted. Minimal onboarding, immediate impact.",
    },
    {
      name: "Ken Masters",
      handle: "@kmasters",
      quote:
        "Our productivity has nearly doubled since onboarding, and reporting now takes minutes.",
    },
    {
      name: "Jessica",
      handle: "@jessica",
      quote:
        "Switching to this platform streamlined our entire workflow and reduced manual mistakes.",
    },
  ],
];

function getInitials(name) {
  return String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * @param {object} [props]
 * @param {string} [props.kicker]
 * @param {string} [props.title]
 * @param {{name: string, handle: string, quote: string}[][]} [props.rows]
 * @param {import("react").ReactNode} [props.children]
 */
export default function StudentSuccessSection({
  kicker = "Student Success",
  title = "What Our Students Say",
  rows = DEFAULT_TESTIMONIAL_ROWS,
  children,
}) {
  const titleId = "student-success-title";

  return (
    <section className={styles.outer} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        </header>
        <div className={styles.marqueeWrap} aria-label="Student testimonials">
          {rows.map((row, rowIdx) => {
            const items = [...row, ...row];
            return (
              <div
                key={`row-${rowIdx}`}
                className={`${styles.marqueeRow} ${
                  rowIdx % 2 === 0 ? styles.rowLeft : styles.rowRight
                }`}
              >
                {items.map((item, idx) => (
                  <article
                    key={`${item.handle}-${idx}`}
                    className={styles.testimonialCard}
                  >
                    <div className={styles.person}>
                      <span className={styles.avatar} aria-hidden>
                        {getInitials(item.name)}
                      </span>
                      <span className={styles.personMeta}>
                        <strong className={styles.name}>{item.name}</strong>
                        <span className={styles.handle}>{item.handle}</span>
                      </span>
                    </div>
                    <p className={styles.quote}>"{item.quote}"</p>
                  </article>
                ))}
              </div>
            );
          })}
        </div>
        {children}
      </div>
    </section>
  );
}
