import { Github, Rocket } from "lucide-react";
import LinkIcon from "../../ui/button/LinkIcon";
import styles from "./Portfolio.module.css";

const Porfolio = () => {
  return (
    <section id={"portfolio"} className={"section"}>
      <h1>Proyectos</h1>
      <div className={styles.sectionContainer}>
        <div className={styles.containerPortfolio}>
          <div className={styles.detailContainer}>
            <div className={styles.articleContainer}>
              <img
                src="/dashboard.jpg"
                alt="Project 1"
                className={styles.projectImage}
              />
            </div>
            <h2 className={styles.subTitle}>Dashboard</h2>
            <div className={styles.containerButton}>
              <LinkIcon
                icon={Github}
                href="/"
                label="Github"
                rel="noopener noreferrer"
              />
              <LinkIcon
                icon={Rocket}
                href="/"
                label="Live Demo"
                rel="noopener noreferrer"
              />
            </div>
          </div>
          <div className={styles.detailContainer}>
            <div className={styles.articleContainer}>
              <img
                src="/ecommerce.jpg"
                alt="Project 2"
                className={styles.projectImage}
              />
            </div>
            <h2 className={styles.subTitle}>Ecommerce | Next</h2>
            <div className={styles.containerButton}>
              <LinkIcon
                icon={Github}
                href="/"
                label="Github"
                rel="noopener noreferrer"
              />
              <LinkIcon
                icon={Rocket}
                href="/"
                label="Live Demo"
                rel="noopener noreferrer"
              />
            </div>
          </div>
          <div className={styles.detailContainer}>
            <div className={styles.articleContainer}>
              <img
                src="/citas.jpg"
                alt="Project 3"
                className={styles.projectImage}
              />
            </div>
            <h2 className={styles.subTitle}>System web</h2>
            <div className={styles.containerButton}>
              <LinkIcon
                icon={Github}
                href="/"
                label="Github"
                rel="noopener noreferrer"
              />
              <LinkIcon
                icon={Rocket}
                href="/"
                label="Live Demo"
                rel="noopener noreferrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Porfolio;
