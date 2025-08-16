import { Briefcase, GraduationCap } from "lucide-react";
import styles from "./About.module.css";

const About = () => {
  return (
    <section id={"about"} className={"section"}>
      <h1>Acerca de mí</h1>
      <div className={styles.sectionContainer}>
        <div className={styles.sectionImage}>
          <img src={"/about.jpg"} alt={"Profile2"} className={styles.image} />
        </div>
        <div className={styles.sectionDetail}>
          <div className={styles.sectionAbout}>
            <div className={styles.detailContainer}>
              <Briefcase size={35} />
              <h3>Experiencia</h3>
              <div className={styles.item}>
                <h4>Desarrollador Full Stack</h4>
                <span className={styles.date}>2023 - Presente</span>
                <p>
                  Proyectos de alto impacto, desde diseño UI/UX hasta despliegue
                  en producción.
                </p>
              </div>
              <div className={styles.item}>
                <h4>Frontend Developer</h4>
                <span className={styles.date}>2021 - 2023</span>
                <p>
                  Optimización de rendimiento y creación de interfaces
                  responsivas.
                </p>
              </div>
            </div>

            <div className={styles.detailContainer}>
              <GraduationCap size={35} />
              <h3>Educación</h3>
              <div className={styles.item}>
                <h4>Ingeniería de Software con I.A.</h4>
                <span className={styles.date}>2021 - 2024</span>
                <p>Instituto | Senati — GPA: 18.5 / 20.0</p>
              </div>
              <div className={styles.item}>
                <h4>Desarrollador Full Stack</h4>
                <span className={styles.date}>2022/02 - 2022/10</span>
                <p>Bootcamp | Academlo — GPA: 3.8 / 4.0</p>
              </div>
            </div>
          </div>
          <div className={styles.containerText}>
            <p>
              Desarrollador Full Stack con formación en Ingeniería de Software
              con Inteligencia Artificial. Enfocado en crear soluciones web
              eficientes, priorizando la calidad del código y la experiencia del
              usuario. Experiencia en todo el ciclo de desarrollo, desde el
              diseño hasta el despliegue. Comprometido con la mejora continua y
              la rápida adaptación a nuevos desafíos tecnológicos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
