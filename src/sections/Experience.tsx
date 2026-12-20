import Window from "../components/Window/Window";
import CardGrid from "../components/CardGrid/CardGrid";
import ExperienceEntry from "../components/ExperienceEntry/ExperienceEntry";
import { experience } from "../sections/Experience";

export default function Experience() {
  return (
    <Window id="experience" title="Experience.exe">
      <CardGrid>
        {experience.map((job) => (
          <ExperienceEntry key={`${job.company}-${job.start}`} {...job} />
        ))}
      </CardGrid>
    </Window>
  );
}