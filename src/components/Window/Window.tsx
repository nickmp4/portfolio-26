import { useState,type ReactNode } from "react";
import styles from "./Window.module.css";

interface WindowProperties {
    id: string;
    title: string;
    children: ReactNode;
    headingLevel?: "h2" | "h3";
    className?: string;
}

export default function Window({id, title, children, headingLevel = "h2", className = ""}: WindowProperties) {
    const [minimized, setMinimized] = useState(false);  
    const Heading = headingLevel;
    const headingId = `${id}-title`;
    const bodyId = `${id}-body`;
    return (
        <section
        id={id}
        className={`window ${styles.window} ${className}`}
        aria-labelledby={headingId}
        data-minimized={minimized || undefined}
        >
      <div className="title-bar">
        <Heading id={headingId} className={`title-bar-text ${styles.title}`}>
            {title}
            </Heading>
        <div className="title-bar-controls">
          <button aria-label="Minimize"
          aria-controls={bodyId} onClick={() => setMinimized((m) => !m)} />
          {/* <button aria-label="Maximize" />
          <button aria-label="Close" /> */}
        </div>
      </div>
      <div id={bodyId} className={`window-body ${styles.body}`} hidden={minimized}>{children}</div>
    </section>
    );
}