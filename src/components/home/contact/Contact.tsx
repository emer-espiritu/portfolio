import { Linkedin, Mail } from "lucide-react";
import styles from "./Contact.module.css";

const Contact = () => {
  return (
    <section id="contact" className={styles.sectionContact}>
      <h1>Contáctame</h1>
      <div className={styles.containerContact}>
        <div className={styles.containerInfo}>
          <Mail className={styles.icon} />
          <p>
            <a
              href="mailto:emr.emr.espiritu@gmail.com"
              className={styles.linkIcon}
              target="_blank"
              rel="noopener noreferrer"
            >
              emr.emr.espiritu@gmail.com
            </a>
          </p>
        </div>
        <div className={styles.containerInfo}>
          <Linkedin className={styles.icon} />
          <p>
            <a
              href="https://www.linkedin.com"
              className={styles.linkIcon}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
