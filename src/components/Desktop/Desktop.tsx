import type { ReactNode } from "react";
import styles from "./Desktop.module.css";

interface DesktopProps {
  id: string;
  image: string;
  labelledBy: string;
  children: ReactNode;
  fullHeight?: boolean;
  priority?: boolean;
  imagePosition?: string;
}

export default function Desktop({
   id, image, labelledBy, children, fullHeight = false, priority = false, imagePosition = "center" }: 
   DesktopProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${styles.desktop} ${fullHeight ? styles.fullHeight : ""}`}
    >
       <img
        src={image}
        alt=""
        aria-hidden="true"
        className={styles.bg}
        style={{ objectPosition: imagePosition }}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
      <div className={styles.content}>{children}</div>
    </section>
  );
}