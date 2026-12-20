import styles from "./TechChip.module.css";

export default function TechChip({ tech }: { tech?: string[] }) {
  if (!tech || tech.length === 0) return null;

  return (
    <ul className={styles.tech} aria-label="Technologies used">
      {tech.map((t) => (
        <li key={t} className={styles.chip}>{t}</li>
      ))}
    </ul>
  );
}