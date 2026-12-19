import type { ReactNode } from "react";
import styles from "./Window.module.css";

interface WindowProperties {
    id: string;
    title: string;
    children: ReactNode;
}

export default function Window({id, title, children}: WindowProperties) {
    const headingId = `${id}-title`;
    return (
        <section id={id} className={`window ${styles.window}`} aria-labelledby={headingId}>
      <div className="title-bar">
        <h2 id={headingId} className={`title-bar-text ${styles.title}`}>
            {title}
            </h2>
        <div className="title-bar-controls">
          <button aria-label="Minimize" />
          <button aria-label="Maximize" />
          <button aria-label="Close" />
        </div>
      </div>
      <div className={`window-body ${styles.body}`}>{children}</div>
    </section>
    );
}