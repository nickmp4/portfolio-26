import Window from "../components/Window/Window";
import { projects } from "../sections/Projects";

export default function Projects() {
    return (
        <Window id="projects" title="Projects.exe">
            {projects.map((p) => (
                <article key={p.title}>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <p><strong>Tech:</strong> {p.tech.join(", ")}</p>
                </article>
            ))}
        </Window>
    );
}