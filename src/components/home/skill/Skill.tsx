import { SkillData } from "../../../constans";
import styles from "./Skill.module.css";

const Skill = () => {
  return (
    <section id={"skill"} className={"section"}>
      <h1>Habilidades</h1>
      <div className={styles.sectionContainer}>
        <div className={styles.containerSkill}>
          {SkillData.map((item) => (
            <div key={item.title} className={styles.detailContainer}>
              <h2 className={styles.subTitle}>{item.title}</h2>
              <div className={styles.articleContainer}>
                {item.skills.map((skill) => (
                  <article key={skill.name} className={styles.article}>
                    <skill.icon className={styles.icon} />
                    <div>
                      <h3>{skill.name}</h3>
                      <p>{skill.level}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
