import { Mail, MapPin, Phone } from "lucide-react";
import styles from "@/styles/sections/footer.module.css";

const resourceLinks = ["Book IELTS", "About the Test", "Preparation", "Complaints"];
const companyLinks = ["About Us", "Contact", "FAQ"];

export default function FooterSection() {
  return (
    <footer className={styles.outer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.columns}>
          <div className={styles.brandCol}>
            <h3 className={styles.brand}>JET Institute</h3>
            <p className={styles.brandText}>
              Mongolia&apos;s official IELTS test centre. Trusted since 1995.
            </p>
          </div>

          <div className={styles.linkCol}>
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
          </div>

          <div className={styles.linkCol}>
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
          </div>

          <div className={styles.contactCol}>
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
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2026 JET Institute. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
