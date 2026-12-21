import Window from "../components/Window/Window";
import CardGrid from "../components/CardGrid/CardGrid";
import SkillCard from "../components/SkillCard/SkillCard";
import { skills } from "../sections/Skills";

export default function Skills() {
    return (
        <Window id="skills" title="Skills.txt">
                <CardGrid>
                    {skills.map((skill) => (
                        <SkillCard key={skill.category} {...skill}/>
                    ))}
                </CardGrid>
        </Window>
    );
    
}