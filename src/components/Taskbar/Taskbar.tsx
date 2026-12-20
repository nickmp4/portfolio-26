import { useEffect, useState } from "react";
import styles from "./Taskbar.module.css";

const links = [
//   { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <time dateTime={now.toISOString()}>
      {now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
    </time>
  );
}

export default function Taskbar() {
  return (
    <nav className={styles.taskbar} aria-label="Main">
      <a href="#home" className={`button-link ${styles.start}`}>Start</a>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className={`button-link ${styles.task}`}>{link.label}</a>
          </li>
        ))}
      </ul>
      <div className={styles.tray}><Clock /></div>
    </nav>
  );
}