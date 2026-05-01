"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  blockReveal,
  itemReveal,
  scrollMotionProps,
  staggerWrap,
} from "@/lib/scrollRevealMotion";
import styles from "@/styles/sections/footer.module.css";

const resourceLinks = ["Book IELTS", "About the Test", "Preparation", "Complaints"];
const companyLinks = ["About Us", "Contact", "FAQ"];

const SHORT_ABOUT =
  "Mongolia's official IELTS test centre. Trusted since 1995.";

export default function FooterSection() {
  const year = new Date().getFullYear();
  const reducedMotion = useReducedMotion();
  const scroll = scrollMotionProps(reducedMotion);

  return (
    <footer className={styles.outer}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.columns}
          variants={staggerWrap}
          {...scroll}
        >
          <motion.div className={styles.brandCol} variants={itemReveal}>
            <Image
              src="/images/hevtee_logo.svg"
              alt="Хөвөөтэй"
              width={196}
              height={61}
              className={styles.brandLogo}
            />
            <p className={styles.shortAbout}>{SHORT_ABOUT}</p>
          </motion.div>

          <motion.div className={styles.linkCol} variants={itemReveal}>
            <h4 className={styles.colTitle}>Resources</h4>
            <ul className={styles.linkList}>
              {resourceLinks.map((label) => (
                <li key={label}>
                  <a href="#" className={styles.link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className={styles.linkCol} variants={itemReveal}>
            <h4 className={styles.colTitle}>Company</h4>
            <ul className={styles.linkList}>
              {companyLinks.map((label) => (
                <li key={label}>
                  <a href="#" className={styles.link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className={styles.contactCol} variants={itemReveal}>
            <h4 className={styles.colTitle}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <Phone className={styles.icon} aria-hidden />
                <span>(+976) 7711 8899 (2)</span>
              </li>
              <li>
                <Mail className={styles.icon} aria-hidden />
                <span>ielts@jet-english.mn</span>
              </li>
              <li>
                <MapPin className={styles.icon} aria-hidden />
                <span>
                  Max Centre 5th Floor, Sukhbaatar District,
                  <br />
                  Ulaanbaatar
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          className={styles.bottom}
          variants={blockReveal}
          {...scroll}
        >
          <p className={styles.copyright}>
            © 1995 - {year} JET Institute. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
