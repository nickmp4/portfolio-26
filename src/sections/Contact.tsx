import Desktop from "../components/Desktop/Desktop";
import Window from "../components/Window/Window";
import aboutBg from "../assets/about-bg.png";
import styles from "./Contact.module.css";
import { socials } from "./About";

export default function Contact() {
  return (
    <Desktop id="contact" image={aboutBg} labelledBy="contact-heading">
      <div className={styles.contact}>
        <h2 id="contact-heading" className={styles.heading}>Contact Me</h2>
        <Window id="contact-window" title="contact.txt" headingLevel="h3" className={styles.window}>
          <p>Thank you for taking the time to visit my website! Feel free to connect with me through any of my socials:</p>
          <div className={styles.links}>
            {socials.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`button-link ${styles.link}`}
                {...(link.external && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {link.label}
              </a>
            ))}
          </div>
        </Window>
      </div>
      
    </Desktop>
  );
}