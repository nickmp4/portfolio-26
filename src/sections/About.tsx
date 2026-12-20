import Desktop from "../components/Desktop/Desktop";
import Window from "../components/Window/Window";
import aboutBg from "../assets/about-bg.png";
import styles from "./Contact.module.css";

export default function About() {
  return (
    <Desktop id="about" image={aboutBg} labelledBy="about-heading">
      <h2 id="about-heading" className={styles.heading}>About Me</h2>
      <Window id="about-window" title="about.txt" headingLevel="h3" className={styles.window}>
        <p>blah blah</p>
      </Window>
    </Desktop>
  );
}