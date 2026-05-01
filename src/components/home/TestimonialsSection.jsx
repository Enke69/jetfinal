"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import styles from "@/styles/home/testimonialsSection.module.css";

const filled = [
  { name: "Enkhjargal B.", score: "7.5", flag: "🇦🇺", dest: "Melbourne, AU", quote: "Achieved my target score on the very first attempt. The preparation courses were exceptional." },
  { name: "Tserenpuntsag D.", score: "7.0", flag: "🇨🇦", dest: "Toronto, CA", quote: "The computer test format was identical to the real exam. I felt completely prepared." },
  { name: "Batmunkh G.", score: "8.0", flag: "🇬🇧", dest: "Edinburgh, UK", quote: "World-class facilities and staff who genuinely care about your results." },
  { name: "Oyuntsetseg N.", score: "6.5", flag: "🇳🇿", dest: "Auckland, NZ", quote: "Mock tests matched the real exam closely. My confidence grew every session." },
  { name: "Gantulga M.", score: "7.5", flag: "🇩🇪", dest: "Munich, DE", quote: "Calm, professional environment. Support before and during exam day was excellent." },
  { name: "Ariunaa S.", score: "8.5", flag: "🇺🇸", dest: "Los Angeles, US", quote: "Scores improved dramatically after just a few weeks of their preparation program." },
];

// Each column has exactly 3 slots (rows). null = blank placeholder.
const COLUMNS = [
  { offset: 0,  cards: [filled[0], null,      filled[1]] },
  { offset: 56, cards: [filled[2], filled[3], null     ] },
  { offset: 24, cards: [null,      filled[4], filled[5]] },
  { offset: 72, cards: [null,      null,      null     ] },
  { offset: 16, cards: [null,      null,      null     ] },
];

function Card({ data }) {
  if (!data) {
    return <div className={styles.cardBlank} aria-hidden="true" />;
  }
  return (
    <div className={styles.card}>
      <p className={styles.quote}>{data.quote}</p>
      <div className={styles.footer}>
        <div className={styles.author}>
          <span className={styles.name}>{data.name}</span>
          <span className={styles.dest}>{data.flag} {data.dest}</span>
        </div>
        <div className={styles.badge}>
          <span className={styles.badgeLabel}>Band</span>
          <span className={styles.badgeScore}>{data.score}</span>
        </div>
      </div>
    </div>
  );
}

function ColumnGroup({ columns }) {
  return (
    <>
      {columns.map((col, ci) => (
        <div
          key={ci}
          className={styles.column}
          style={{ marginTop: col.offset }}
        >
          {col.cards.map((card, ri) => (
            <Card key={ri} data={card} />
          ))}
        </div>
      ))}
    </>
  );
}

export default function TestimonialsSection() {
  return (
    <section className={styles.root}>
      <div className="container">
        <SectionHeader badge="Success Stories" title="What Our Students Say" />
      </div>

      <div className={styles.viewport}>
        <div className={styles.track}>
          {/* Duplicated for seamless loop */}
          <ColumnGroup columns={COLUMNS} />
          <ColumnGroup columns={COLUMNS} />
        </div>
      </div>
    </section>
  );
}
