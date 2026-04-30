import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import styles from "@/styles/sections/visitCentre.module.css";

const DEFAULT_INFO = {
  name: "JET Institute",
  address: "Max Centre 5th Floor, Sukhbaatar District, 8th Khoroo, Ulaanbaatar-211238",
  phone: "(+976) 7711-8899 (2)",
  email: "ielts@jet-english.mn",
  hours: "8:40 AM - 5:40 PM Mon-Fri",
  mapSrc:
    "https://www.google.com/maps?q=JET%20Test%20Center%20Ulaanbaatar&z=16&output=embed",
};

/**
 * @param {object} [props]
 * @param {string} [props.kicker]
 * @param {string} [props.title]
 * @param {typeof DEFAULT_INFO} [props.info]
 */
export default function VisitCentreSection({
  kicker = "Find Us",
  title = "Visit Our Centre",
  info = DEFAULT_INFO,
}) {
  const titleId = "visit-centre-title";

  return (
    <section className={styles.outer} aria-labelledby={titleId}>
      <div className={`container ${styles.inner}`}>
        <header className={styles.header}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
        </header>

        <div className={styles.grid}>
          <article className={styles.infoCard}>
            <h3 className={styles.infoTitle}>{info.name}</h3>
            <ul className={styles.infoList}>
              <li>
                <MapPin className={styles.icon} aria-hidden />
                <span>{info.address}</span>
              </li>
              <li>
                <Phone className={styles.icon} aria-hidden />
                <span>{info.phone}</span>
              </li>
              <li>
                <Mail className={styles.icon} aria-hidden />
                <span>{info.email}</span>
              </li>
              <li>
                <Clock3 className={styles.icon} aria-hidden />
                <span>{info.hours}</span>
              </li>
            </ul>
          </article>

          <div className={styles.mapCard}>
            <iframe
              title="JET Institute location map"
              src={info.mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapFrame}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
