import type { Project } from "../..";
import TechChip from "../TechChip/TechChip";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ title, description, tech, repoURL, liveURL, image }: Project) {
  return (
    <article className={styles.card}>
      <div className={styles.frame}>
        {image ? (
          <img src={image} alt={`Screenshot of ${title}`} className={styles.image} loading="lazy" />
        ) : (
          <div className={styles.placeholder} aria-hidden="true">No preview</div>
        )}
      </div>

      <h3>{title}</h3>
      <p className={styles.description}>{description}</p>

      <TechChip tech={tech} />

      {(liveURL || repoURL) && (
        <div className={styles.links}>
          {liveURL && (
            <a
              href={liveURL}
              className={`button-link ${styles.primary}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live Site: ${title}`}
            >
              ▶ Live Site
            </a>
          )}
          {repoURL && (
            <a
              href={repoURL}
              className="button-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source Code: ${title}`}
            >
              &lt;/&gt; Source Code
            </a>
          )}
        </div>
      )}
    </article>
  );
}