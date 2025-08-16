import { LinkNav } from "../../../constans";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.containerHeader}>
        <nav className={styles.navegation}>
          {LinkNav.map((item) => (
            <div key={item.id} className={styles.link}>
              <a href={item.href}>{item.label}</a>
            </div>
          ))}
        </nav>
      </div>
      <p>
        Copyright &#169; {new Date().getFullYear()} | Emer Espiritu. Todos los
        derechos reservados.
      </p>
    </footer>
  );
};

export default Footer;
