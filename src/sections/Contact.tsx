import Desktop from "../components/Desktop/Desktop";
import Window from "../components/Window/Window";
import aboutBg from "../assets/about-bg.png";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <Desktop id="contact" image={aboutBg} labelledBy="contact-heading">
      <div className={styles.contact}>
        <h2 id="contact-heading" className={styles.heading}>Contact Me</h2>
        <Window id="contact-window" title="contact.txt" headingLevel="h3" className={styles.window}>
          <p>blah blah</p>
        </Window>
      </div>
      
    </Desktop>
  );
}