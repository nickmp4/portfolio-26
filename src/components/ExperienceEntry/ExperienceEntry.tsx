import type { Experience } from "../..";
import TechChip from "../TechChip/TechChip";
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

      <TechChip tech={tech}/>
    </article>
  );
}