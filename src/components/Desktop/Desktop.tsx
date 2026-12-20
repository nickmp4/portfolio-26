import type { ReactNode } from "react";
import styles from "./Desktop.module.css";

interface DesktopProps {
  id: string;
  image: string;
  labelledBy: string;
  children: ReactNode;
  fullHeight?: boolean;
}

export default function Desktop({ id, image, labelledBy, children, fullHeight = false }: DesktopProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${styles.desktop} ${fullHeight ? styles.fullHeight : ""}`}
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className={styles.content}>{children}</div>
    </section>
  );
}