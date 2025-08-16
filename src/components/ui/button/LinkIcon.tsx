import type { LucideIcon } from "lucide-react";
import styles from "./LinkIcon.module.css";

interface LinkNavigationProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon: LucideIcon;
  label?: string;
}

const LinkIcon = ({ icon: Icon, label, ...props }: LinkNavigationProps) => {
  return (
    <a className={styles.link} {...props}>
      <div className={styles.iconCircle}>
        <Icon />
      </div>
      <span className={styles.text}>{label}</span>
    </a>
  );
};

export default LinkIcon;
