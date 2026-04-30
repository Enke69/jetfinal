"use client";

import Marquee from "react-fast-marquee";
import styles from "@/styles/sections/studentSuccess.module.css";

const TESTIMONIALS_ROW1 = [
  {
    name: "Enkhjargal B.",
    handle: "Band 7.5",
    score: "Overall 7.5",
    quote:
      "JET-ийн багш нарын дэмжлэгтэйгээр 3 сарын дотор зорилтот оноогоо авсан. Writing-д ялангуяа их дэмжлэг болсон.",
    rating: 5,
  },
  {
    name: "Tserenpuntsag D.",
    handle: "Band 7.0",
    score: "Overall 7.0",
    quote:
      "Speaking дасгалын нөлөөгөөр speaking score-оо 6.0-аас 7.5 болгосон. Маш их баярлалаа JET!",
    rating: 5,
  },
  {
    name: "Ankhtsetseg G.",
    handle: "Band 6.5",
    score: "Overall 6.5",
    quote:
      "Mock test-үүд маш их тустай байсан. Шалгалтын өдөр огт сандрахгүй болсон.",
    rating: 5,
  },
  {
    name: "Gantulga M.",
    handle: "Band 8.0",
    score: "Overall 8.0",
    quote:
      "Reading-д хурдаа нэмэгдүүлэх техник мэдсэн нь маш чухал байлаа. Онооны 8.0 авсандаа баяртай байна.",
    rating: 5,
  },
  {
    name: "Nominchimeg S.",
    handle: "Band 7.0",
    score: "Overall 7.0",
    quote:
      "Listening дасгалуудыг өдөр бүр хийсэн нь хамгийн тустай арга байсан. Score 5.5→7.0 болсон.",
    rating: 4,
  },
];

const TESTIMONIALS_ROW2 = [
  {
    name: "Otgonbayar T.",
    handle: "Band 7.5",
    score: "Overall 7.5",
    quote:
      "Vocabulary болон grammar зааварчилгаа маш практик байсан. Academic writing-д 7.0 авсан нь гайхалтай байлаа.",
    rating: 5,
  },
  {
    name: "Ariunaa Ch.",
    handle: "Band 6.5",
    score: "Overall 6.5",
    quote:
      "Анхны оролдлогодоо зорилтот оноогоо авлаа. JET-ийн материалууд маш сайн зохион байгуулалттай байсан.",
    rating: 5,
  },
  {
    name: "Bayarsaikhan N.",
    handle: "Band 7.0",
    score: "Overall 7.0",
    quote:
      "Хичээлүүдийн бүтэц тодорхой, шалгалтад бэлтгэх цаг хугацааг хэмнэсэн.",
    rating: 4,
  },
  {
    name: "Usukhbayar P.",
    handle: "Band 8.5",
    score: "Overall 8.5",
    quote:
      "Australia-д суралцах зорилготой байсан. JET дээр 4 сар бэлдсэний үр дүнд 8.5 авсан. Баярлалаа!",
    rating: 5,
  },
  {
    name: "Delgermaa E.",
    handle: "Band 6.0",
    score: "Overall 6.0",
    quote:
      "Ажлын завсраар бэлдэх боломж бүрдсэн. Онлайн хичээл маш тохиромжтой байлаа.",
    rating: 5,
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

function StarRating({ count = 5 }) {
  return (
    <div className={styles.stars} aria-label={`${count} stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          aria-hidden
          style={{ flexShrink: 0 }}
        >
          <polygon
            points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
            fill={i < count ? "#f59e0b" : "#e5e7eb"}
            stroke={i < count ? "#f59e0b" : "#d1d5db"}
            strokeWidth="0.5"
          />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ item, colorIdx = 0 }) {
  const [bg, fg] = AVATAR_COLORS[colorIdx % AVATAR_COLORS.length];
  return (
    <article className={styles.testimonialCard}>
      <div className={styles.cardTop}>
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
            <span className={styles.handle}>{item.handle}</span>
          </span>
        </div>
        <StarRating count={item.rating} />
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

  return (
    <section className={styles.outer} aria-labelledby={titleId}>
      <div className={styles.headerWrap}>
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        </header>
      </div>

      <div className={styles.marqueeWrap}>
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
      </div>

      {children && <div className="container">{children}</div>}
    </section>
  );
}
