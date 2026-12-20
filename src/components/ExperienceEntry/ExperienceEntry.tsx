import type { Experience } from "../..";
import styles from "./ExperienceEntry.module.css";

export default function ExperienceEntry({ role, company, start, end, highlights, tech }: Experience) {
  return (
    <article className={styles.entry}>
      <header className={styles.header}>
        <h3>{role}</h3>
        <p className={styles.company}>{company}</p>
        <p className={styles.dates}>{start} – {end}</p>
      </header>

      <ul className={styles.highlights}>
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {tech && tech.length > 0 && (
        <ul className={styles.tech} aria-label="Technologies used">
          {tech.map((t) => (
            <li key={t} className={styles.chip}>{t}</li>
          ))}
        </ul>
      )}
    </article>
  );
}