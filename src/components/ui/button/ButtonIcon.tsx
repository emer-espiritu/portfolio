import type { LucideIcon } from "lucide-react";
import styles from "./ButtonIcon.module.css";

interface ButonIconProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
}

const ButtonIcon = ({ icon: Icon, label, ...props }: ButonIconProps) => {
  return (
    <button className={styles.containerButton} {...props}>
      <Icon className={styles.icon} />
      {label}
    </button>
  );
};

export default ButtonIcon;
