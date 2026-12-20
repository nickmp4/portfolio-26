import Window from "../components/Window/Window";
import { experience } from "../sections/Experience";

export default function Experience() {
    return (
        <Window id="experience" title="Experience.exe">
            {experience.map((e) => (
                <article key={e.company}>
                    <h3>{e.role}</h3>
                    <p>{e.start} to {e.end}</p>
                    <p><strong>highlights:</strong> {e.highlights.join(", ")}</p>
                    <p><strong>Tech:</strong> {e.tech?.join(", ")}</p>
                </article>
            ))}
        </Window>
    );
}