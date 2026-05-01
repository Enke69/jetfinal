"use client";

import { motion, useReducedMotion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  blockReveal,
  rowReveal,
  scrollMotionProps,
  staggerWrap,
} from "@/lib/scrollRevealMotion";
import styles from "@/styles/sections/studentSuccess.module.css";

const TESTIMONIALS_ROW1 = [
  {
    name: "Enkhjargal B.",
    quote:
      "JET-ийн багш нарын дэмжлэгтэйгээр 3 сарын дотор зорилтот оноогоо авсан. Writing-д ялангуяа их дэмжлэг болсон.",
  },
  {
    name: "Tserenpuntsag D.",
    quote:
      "Speaking дасгалын нөлөөгөөр speaking score-оо 6.0-аас 7.5 болгосон. Маш их баярлалаа JET!",
  },
  {
    name: "Ankhtsetseg G.",
    quote:
      "Mock test-үүд маш их тустай байсан. Шалгалтын өдөр огт сандрахгүй болсон.",
  },
  {
    name: "Gantulga M.",
    quote:
      "Reading-д хурдаа нэмэгдүүлэх техник мэдсэн нь маш чухал байлаа. Онооны 8.0 авсандаа баяртай байна.",
  },
  {
    name: "Nominchimeg S.",
    quote:
      "Listening дасгалуудыг өдөр бүр хийсэн нь хамгийн тустай арга байсан. Score 5.5→7.0 болсон.",
  },
];

const TESTIMONIALS_ROW2 = [
  {
    name: "Otgonbayar T.",
    quote:
      "Vocabulary болон grammar зааварчилгаа маш практик байсан. Academic writing-д 7.0 авсан нь гайхалтай байлаа.",
  },
  {
    name: "Ariunaa Ch.",
    quote:
      "Анхны оролдлогодоо зорилтот оноогоо авлаа. JET-ийн материалууд маш сайн зохион байгуулалттай байсан.",
  },
  {
    name: "Bayarsaikhan N.",
    quote:
      "Хичээлүүдийн бүтэц тодорхой, шалгалтад бэлтгэх цаг хугацааг хэмнэсэн.",
  },
  {
    name: "Usukhbayar P.",
    quote:
      "Australia-д суралцах зорилготой байсан. JET дээр 4 сар бэлдсэний үр дүнд 8.5 авсан. Баярлалаа!",
  },
  {
    name: "Delgermaa E.",
    quote:
      "Ажлын завсраар бэлдэх боломж бүрдсэн. Онлайн хичээл маш тохиромжтой байлаа.",
  },
];

const AVATAR_COLORS = [
  ["#fde9ea", "#e53935"],
  ["#e8f5e9", "#2e7d32"],
  ["#e3f2fd", "#1565c0"],
  ["#fff3e0", "#e65100"],
  ["#f3e5f5", "#6a1b9a"],
];

function getInitials(name) {
  return String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
}

function TestimonialCard({ item, colorIdx = 0 }) {
  const [bg, fg] = AVATAR_COLORS[colorIdx % AVATAR_COLORS.length];
  return (
    <article className={styles.testimonialCard}>
      <div className={styles.person}>
        <span
          className={styles.avatar}
          style={{ background: bg, color: fg }}
          aria-hidden
        >
          {getInitials(item.name)}
        </span>
        <span className={styles.personMeta}>
          <strong className={styles.name}>{item.name}</strong>
        </span>
      </div>
      <p className={styles.quote}>{item.quote}</p>
    </article>
  );
}

export default function StudentSuccessSection({
  kicker = "Student Success",
  title = "What Our Students Say",
  children,
}) {
  const titleId = "student-success-title";
  const reducedMotion = useReducedMotion();
  const scroll = scrollMotionProps(reducedMotion);

  return (
    <section className={styles.outer} aria-labelledby={titleId}>
      <motion.div
        className={styles.headerWrap}
        variants={blockReveal}
        {...scroll}
      >
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        </header>
      </motion.div>

      <motion.div
        className={styles.marqueeWrap}
        variants={staggerWrap}
        {...scroll}
      >
        <motion.div variants={rowReveal}>
          <Marquee
            speed={38}
            gradient
            gradientColor="#ffffff"
            gradientWidth={80}
            pauseOnHover
            className={styles.marqueeRow}
          >
            {TESTIMONIALS_ROW1.map((item, i) => (
              <TestimonialCard key={i} item={item} colorIdx={i} />
            ))}
          </Marquee>
        </motion.div>

        <motion.div variants={rowReveal}>
          <Marquee
            speed={32}
            direction="right"
            gradient
            gradientColor="#ffffff"
            gradientWidth={80}
            pauseOnHover
            className={styles.marqueeRow}
          >
            {TESTIMONIALS_ROW2.map((item, i) => (
              <TestimonialCard key={i} item={item} colorIdx={i + 2} />
            ))}
          </Marquee>
        </motion.div>
      </motion.div>

      {children && <div className="container">{children}</div>}
    </section>
  );
}
