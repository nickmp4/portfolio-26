import Window from "../components/Window/Window";
import profileImg from "../assets/nick-head-crop.webp";
import { socials } from "./About";
import styles from "./About.module.css";

export default function About() {
  return (
    <div id="about" className={styles.layout}>
      <Window id="about-profile" title="profile.exe" className={styles.pane}>
        <div className={styles.profile}>
          <div className={styles.frame}>
            <img src={profileImg} alt="Photo of Nick" className={styles.photo} />
          </div>
          <p className={styles.name}>Nickmp4 - Software + Web Dev</p>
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
        </div>
      </Window>

      <Window id="about-bio" title="about.txt" className={styles.pane}>
        <p>paragrph here</p>
      </Window>
    </div>
  );
}