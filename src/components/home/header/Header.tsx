import { useLocation } from "react-router-dom";
import { LinkNav } from "../../../constans";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";
import Logo from "../../ui/logo/Logo";
import { useState } from "react";

const Header = () => {
  const pathname = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const handleNav = () => {
    setMenuOpen(!menuOpen);
  };
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Logo />
        <div className={styles.actions}>
          <button
            className={styles.burger}
            onClick={handleNav}
            aria-expanded={menuOpen}
            aria-controls="navbar-menu"
          >
            <span className={styles.srOnly}>
              {menuOpen ? "Cerrar menú principal" : "Abrir menú principal"}
            </span>

            {menuOpen ? (
              <X className={styles.burgerIcon} />
            ) : (
              <Menu className={styles.burgerIcon} />
            )}
          </button>
        </div>

        <div className={`${styles.menu} ${menuOpen ? styles.show : ""}`}>
          <ul className={styles.menuList}>
            {LinkNav?.map((item) => (
              <a
                key={item.id}
                href={item?.href}
                className={`${styles.link} ${
                  pathname.hash === item.href ? styles.active : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
