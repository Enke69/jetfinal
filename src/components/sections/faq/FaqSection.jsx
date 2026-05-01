"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import {
  blockReveal,
  itemReveal,
  scrollMotionProps,
  staggerWrap,
} from "@/lib/scrollRevealMotion";
import styles from "@/styles/sections/faq.module.css";

const DEFAULT_ITEMS = [
  {
    question: "How do I book my IELTS test?",
    answer: (
      <p className={styles.answerText}>
        Register at ieltsregistration.britishcouncil.org, then transfer
        899,000 MNT to: <b>Jettrack/ ЖЭТТРАКК ХХК</b> — TDB Account: 499 232
        558 or Khaan Bank: 503 127 2734. Send payment proof + reference number
        to ielts@jet-english.mn within 24 hours.
      </p>
    ),
  },
  {
    question: "What are the IELTS fees?",
    answer: (
      <ul className={styles.answerList}>
        <li>Test Fee: 899,000 MNT</li>
        <li>Re-marking: 472,000 MNT</li>
        <li>Cancellation: 230,000 MNT</li>
        <li>Transfer: 230,000 MNT</li>
        <li>Extra TRF: 40,000 MNT</li>
      </ul>
    ),
  },
  {
    question: "What happens on test day?",
    answer: (
      <p className={styles.answerText}>
        The test has four sections: Listening (30 min), Reading (1 hour),
        Writing (1 hour), and Speaking (15 min). Arrive at least 30 minutes
        before your scheduled time.
      </p>
    ),
  },
  {
    question: "How can I contact JET Institute?",
    answer: (
      <p className={styles.answerText}>
        Phone: (+976) 7711-8899 (2) (2) | Email: ielts@jet-english.mn | Hours:
        8:40 AM – 5:40 PM Mon–Fri | Address: Max Centre 5th Floor, Sukhbaatar
        District, 8th Khoroo, Ulaanbaatar-211238
      </p>
    ),
  },
];

/**
 * @param {object} [props]
 * @param {string} [props.kicker]
 * @param {string} [props.title]
 * @param {{ question: string, answer: import("react").ReactNode }[]} [props.items]
 * @param {import('react').ReactNode} [props.children]
 */
export default function FaqSection({
  kicker = "Common Questions",
  title = "Frequently Asked Questions",
  items = DEFAULT_ITEMS,
  children,
}) {
  const titleId = "faq-section-title";
  const [openIndex, setOpenIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const scroll = scrollMotionProps(reducedMotion);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section className={styles.outer} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <motion.header
          className={styles.header}
          variants={blockReveal}
          {...scroll}
        >
          <div className={styles.headerIntro}>
            <p className={styles.kicker}>{kicker}</p>
            <div className={styles.titleCluster}>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
            </div>
          </div>
        </motion.header>
        {items.length ? (
          <motion.div
            className={styles.faqList}
            variants={staggerWrap}
            {...scroll}
          >
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-trigger-${idx}`;
              return (
                <motion.div
                  key={item.question}
                  className={styles.faqItem}
                  variants={itemReveal}
                  data-open={isOpen ? true : undefined}
                >
                  <button
                    id={btnId}
                    type="button"
                    className={styles.faqSummary}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                  >
                    <span className={styles.summaryMain}>
                      <span className={styles.question}>{item.question}</span>
                    </span>
                    <span className={styles.toggleIcon} aria-hidden>
                      <span className={styles.iconPlus}>+</span>
                      <span className={styles.iconClose}>×</span>
                    </span>
                  </button>
                  <div
                    id={panelId}
                    className={styles.answerPanel}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                  >
                    <div className={styles.answerInner}>{item.answer}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
