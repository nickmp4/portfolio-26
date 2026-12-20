import Window from "../components/Window/Window";
import CardGrid from "../components/CardGrid/CardGrid";
import ProjectCard from "../components/ProjectCard/ProjectCard";
import { projects } from "../sections/Projects";

export default function Projects() {
    return (
        <Window id="projects" title="Projects.exe">
            <CardGrid>
                {projects.map((project) => (
                    <ProjectCard key={project.title} {...project}/>
                ))}
            </CardGrid>
        </Window>
    );
}