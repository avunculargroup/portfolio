import { AVAILABILITY, SITE } from "@/lib/config";
import { CV_PDF_FILENAME, CV_PDF_PATH } from "@/lib/cv";
import styles from "./contact.module.css";

export function Contact() {
  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className={styles.contact}>
          <div>
            <p className={styles.eyebrow}>Get in touch</p>
            {/* The middle positioning in one line: the role is working
                between stakeholders and engineers, and AI is a plus rather
                than a requirement. */}
            <h2 id="contact-title" className={styles.headline}>
              If you need someone between your stakeholders and your
              engineers, on an AI product or not, I&rsquo;d be glad to talk.
            </h2>
            <p className={styles.availability}>{AVAILABILITY.full}</p>
            <p className={styles.place}>{SITE.location}</p>
          </div>

          <div className={styles.right}>
            <a className={styles.mail} href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <ul className={styles.links}>
              <li>
                <a href={CV_PDF_PATH} download={CV_PDF_FILENAME}>
                  CV (PDF)
                </a>
              </li>
              <li>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
