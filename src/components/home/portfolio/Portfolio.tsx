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
                src="/dashboard.png"
                alt="Project 1"
                className={styles.projectImage}
              />
            </div>
            <h2 className={styles.subTitle}>Dashboard</h2>
            <div className={styles.containerButton}>
              <LinkIcon
                icon={Github}
                href="https://github.com/emer-espiritu/dashboard"
                label="Github"
                rel="noopener noreferrer"
                target="_blank"
              />
              <LinkIcon
                icon={Rocket}
                href="https://dashboard-sepia-phi-68.vercel.app/"
                label="Live Demo"
                rel="noopener noreferrer"
                target="_blank"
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
