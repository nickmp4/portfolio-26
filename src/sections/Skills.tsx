import Window from "../components/Window/Window";
import { skills } from "../sections/Skills";

export default function Skills() {
    return (
        <Window id="skills" title="Skills.txt">
                {skills.map((s) => (
                    <article key={s.category}>
                            <h3>{s.category}</h3>
                            <p>{s.skills.join(", ")}</p>
                        </article>
                ))}
        </Window>
    );
    
}