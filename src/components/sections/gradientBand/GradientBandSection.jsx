import Image from "next/image";
import GradientBandBalls from "./GradientBandBalls";
import GlassSurface from "@/components/ui/GlassSurface";
import styles from "@/styles/sections/gradientBand.module.css";

const DEFAULT_CARDS = [
  {
    promoLinkHref: "#",
  },
  { title: "Preparation", lead: "Courses and materials" },
  { title: "Test formats", lead: "Academic & General Training" },
  { title: "Support", lead: "Help before test day" },
];

/**
 * Hero-ийн доорх улаан gradient блок — overlap (`margin-top: -70px`), доторх агуулга `container`-д.
 * Шилэн хайрцаг: `apple-liquid-glass-ui` — Apple-style backdrop blur + CSS tokens.
 * @param {object} [props]
 * @param {string} [props.title]
 * @param {string} [props.description]
 * @param {{ title: string, lead?: string }[]} [props.cards] — яг 4 элемент
 */
export default function GradientBandSection({
  children,
  title = "OUR SERVICES",
  description = "what we offer",
  cards = DEFAULT_CARDS,
}) {
  const items = cards.slice(0, 4);
  while (items.length < 4) {
    items.push({ title: "\u00a0", lead: "" });
  }

  return (
    <section
      className={styles.root}
      aria-labelledby="gradient-band-title"
    >
      <GradientBandBalls />
      <div className={`container ${styles.surface}`}>
        <header className={styles.header}>
          <h2 id="gradient-band-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.desc}>{description}</p>
        </header>

        <ul className={styles.grid}>
          {items.map((card, i) => {
            const isPromo = i === 0;
            const isInfoCard = i === 1;
            const isPrepCard = i === 2;
            const isAboutUsCard = i === 3;
            return (
              <li key={`glass-${i}`} className={styles.gridItem}>
                <div className={styles.liquidWrap}>
                  <GlassSurface
                    width="100%"
                    height="100%"
                    borderRadius={28}
                    brightness={56}
                    opacity={0.92}
                    blur={11}
                    displace={0.9}
                    backgroundOpacity={0.08}
                    saturation={1.2}
                    distortionScale={-190}
                    redOffset={-2}
                    greenOffset={5}
                    blueOffset={10}
                    className={
                      isPromo
                        ? `${styles.glCard} ${styles.glCardPromo}`
                        : styles.glCard
                    }
                  >
                    {isPromo ? (
                      <>
                        <p className={styles.promoHint}>
                          Register for your{" "}
                          <b className={styles.promoHintBold}>IELTS exam</b>
                        </p>
                        <div className={styles.promoIconWrap}>
                          <Image
                            src="/images/cursor-icon.png"
                            alt=""
                            width={50}
                            height={50}
                            className={styles.promoIcon}
                          />
                        </div>
                        <h3 className={styles.promoHead}>
                          <span className={styles.promoHeadLine}>BOOK</span>
                          <span className={styles.promoHeadLine}>IELTS</span>
                        </h3>
                        <a
                          href={card.promoLinkHref ?? "#"}
                          className={styles.promoLink}
                        >
                          <span className={styles.promoLinkLabel}>
                            Learn more
                          </span>
                          <svg
                            className={styles.promoLinkArrow}
                            width={18}
                            height={18}
                            viewBox="0 0 24 24"
                            aria-hidden
                          >
                            <path
                              fill="currentColor"
                              d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
                            />
                          </svg>
                        </a>
                      </>
                    ) : isInfoCard ? (
                      <>
                        <p className={styles.promoHint}>
                          Learn about IELTS format and scoring
                        </p>
                        <div className={styles.promoIconWrap}>
                          <Image
                            src="/images/info.png"
                            alt=""
                            width={50}
                            height={50}
                            className={styles.promoIcon}
                          />
                        </div>
                        <h3 className={styles.promoHead}>
                          <span className={styles.promoHeadLine}>About</span>
                          <span className={styles.promoHeadLine}>The IELTS</span>
                        </h3>
                        <a
                          href={card.promoLinkHref ?? "#"}
                          className={styles.promoLink}
                        >
                          <span className={styles.promoLinkLabel}>
                            Learn more
                          </span>
                          <svg
                            className={styles.promoLinkArrow}
                            width={18}
                            height={18}
                            viewBox="0 0 24 24"
                            aria-hidden
                          >
                            <path
                              fill="currentColor"
                              d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
                            />
                          </svg>
                        </a>
                      </>
                    ) : isPrepCard ? (
                      <>
                        <p className={styles.promoHint}>
                          Courses to boost your score
                        </p>
                        <div className={styles.promoIconWrap}>
                          <Image
                            src="/images/hat.png"
                            alt=""
                            width={50}
                            height={50}
                            className={styles.promoIcon}
                          />
                        </div>
                        <h3 className={styles.promoHead}>
                          <span className={styles.promoHeadLine}>IELTS</span>
                          <span className={styles.promoHeadLine}>PREPARATION</span>
                        </h3>
                        <a
                          href={card.promoLinkHref ?? "#"}
                          className={styles.promoLink}
                        >
                          <span className={styles.promoLinkLabel}>
                            Learn more
                          </span>
                          <svg
                            className={styles.promoLinkArrow}
                            width={18}
                            height={18}
                            viewBox="0 0 24 24"
                            aria-hidden
                          >
                            <path
                              fill="currentColor"
                              d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
                            />
                          </svg>
                        </a>
                      </>
                    ) : isAboutUsCard ? (
                      <>
                        <p className={styles.promoHint}>
                          Learn about JET Institute
                        </p>
                        <div className={styles.promoIconWrap}>
                          <Image
                            src="/images/users.png"
                            alt=""
                            width={50}
                            height={50}
                            className={styles.promoIcon}
                          />
                        </div>
                        <h3 className={styles.promoHead}>
                          <span className={styles.promoHeadLine}>ABOUT</span>
                          <span className={styles.promoHeadLine}>US</span>
                        </h3>
                        <a
                          href={card.promoLinkHref ?? "#"}
                          className={styles.promoLink}
                        >
                          <span className={styles.promoLinkLabel}>
                            Learn more
                          </span>
                          <svg
                            className={styles.promoLinkArrow}
                            width={18}
                            height={18}
                            viewBox="0 0 24 24"
                            aria-hidden
                          >
                            <path
                              fill="currentColor"
                              d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
                            />
                          </svg>
                        </a>
                      </>
                    ) : (
                      <>
                        <h3 className={styles.cardTitle}>{card.title}</h3>
                        {card.lead ? (
                          <p className={styles.cardLead}>{card.lead}</p>
                        ) : null}
                      </>
                    )}
                  </GlassSurface>
                </div>
              </li>
            );
          })}
        </ul>

        {children}
      </div>
    </section>
  );
}
