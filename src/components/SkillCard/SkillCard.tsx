import type { Skills } from "../..";
import TechChip from "../TechChip/TechChip";
import styles from "./SkillCard.module.css";

export default function SkillCard({category, skills}: Skills) {
    return (
        <article className={styles.card}>
            <h3>{category}</h3>
            <TechChip tech={skills}/>
        </article>
    );
}