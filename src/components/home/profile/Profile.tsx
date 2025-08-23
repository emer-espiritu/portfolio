import {
  Download,
  Facebook,
  Github,
  Info,
  Linkedin,
  MessageCircleMore,
} from "lucide-react";
import ButtonIcon from "../../ui/button/ButtonIcon";
import styles from "./Profile.module.css";
import LinkIcon from "../../ui/button/LinkIcon";

const Profile = () => {
  const handleDownload = () => {
    window.open(
      "https://drive.google.com/file/d/1515AdYeKKrA3QTf9Kb1UgT6V7KiSaX1X/view?usp=sharing"
    );
  };

  const handleClick = () => {
    // Navega a la sección con id="contact"
    window.location.href = "#contact";
  };
  return (
    <section id={"profile"} className={styles.containerProfile}>
      <div className={styles.containerImage}>
        <img src="/perfil.png" alt={"Profile"} />
      </div>
      <div className={styles.containerText}>
        <p className={styles.text}>Hola, soy</p>
        <h1 className={styles.title}>Emer Espiritu</h1>
        <p className={styles.description}>Developer Full Stack</p>
        <div className={styles.containerButton}>
          <ButtonIcon
            icon={Download}
            label={"Descargar CV"}
            onClick={handleDownload}
          />
          <ButtonIcon icon={Info} label={"Informacion"} onClick={handleClick} />
        </div>
        <div className={styles.containerSocial}>
          <LinkIcon
            icon={Linkedin}
            href={"www.linkedin.com/in/esau-e-espiritu-meza-497600275"}
            target="_blank"
            rel="noopener noreferrer"
          />
          <LinkIcon
            icon={Github}
            href={"https://github.com/emer-espiritu/"}
            target="_blank"
            rel="noopener noreferrer"
          />
          <LinkIcon
            icon={Facebook}
            href={"https://www.facebook.com/share/1775AVd5eK/"}
            target="_blank"
            rel="noopener noreferrer"
          />
          <LinkIcon
            icon={MessageCircleMore}
            href={"https://wa.me/51984249751"}
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
      </div>
    </section>
  );
};

export default Profile;
