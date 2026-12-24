import type { ReactNode } from "react";
import styles from "./Window.module.css";

interface WindowProperties {
    id: string;
    title: string;
    children: ReactNode;
    headingLevel?: "h2" | "h3";
    className?: string;
}

export default function Window({id, title, children, headingLevel = "h2", className = ""}: WindowProperties) {
    const Heading = headingLevel;
    const headingId = `${id}-title`;
    return (
        <section id={id} className={`window ${styles.window} ${className}`} aria-labelledby={headingId}>
      <div className="title-bar">
        <Heading id={headingId} className={`title-bar-text ${styles.title}`}>
            {title}
            </Heading>
        <div className="title-bar-controls">
          <button aria-label="Minimize" />
          {/* <button aria-label="Maximize" />
          <button aria-label="Close" /> */}
        </div>
      </div>
      <div className={`window-body ${styles.body}`}>{children}</div>
    </section>
    );
}