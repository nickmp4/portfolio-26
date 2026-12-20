import Window from "../components/Window/Window";
import ExperienceEntry from "../components/ExperienceEntry/ExperienceEntry";
import { experience } from "../sections/Experience";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <Window id="experience" title="Experience.exe">
      <div className={styles.grid}>
        {experience.map((job) => (
          <ExperienceEntry key={`${job.company}-${job.start}`} {...job} />
        ))}
      </div>
    </Window>
  );
}