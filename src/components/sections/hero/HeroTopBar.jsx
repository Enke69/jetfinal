"use client";

import { Clock, Mail, Phone } from "lucide-react";
import HeroLangSwitch from "./HeroLangSwitch";
import styles from "@/styles/sections/heroTopBar.module.css";

const defaultInfo = {
  phoneDisplay: "(+976) 7711 8899",
  phoneTel: "+97677118899",
  email: "ielts@jet-english.mn",
  hours: "Даваа–Баасан, 08:40 – 17:40",
};

/**
 * @param {object} [props]
 * @param {string} [props.phoneDisplay]
 * @param {string} [props.phoneTel]
 * @param {string} [props.email]
 * @param {string} [props.hours]
 */
export default function HeroTopBar({
  phoneDisplay = defaultInfo.phoneDisplay,
  phoneTel = defaultInfo.phoneTel,
  email = defaultInfo.email,
  hours = defaultInfo.hours,
}) {
  return (
    <div className={styles.outer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <a className={styles.item} href={`tel:${phoneTel}`}>
            <Phone className={styles.icon} aria-hidden />
            <span>{phoneDisplay}</span>
          </a>
          <a className={styles.item} href={`mailto:${email}`}>
            <Mail className={styles.icon} aria-hidden />
            <span>{email}</span>
          </a>
          <span className={styles.hours}>
            <Clock className={styles.icon} aria-hidden />
            <span>{hours}</span>
          </span>
        </div>
        <div className={styles.right}>
          <HeroLangSwitch />
        </div>
      </div>
    </div>
  );
}
