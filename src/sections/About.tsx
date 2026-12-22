import Window from "../components/Window/Window";
import profileImg from "../assets/nick-head-crop.webp";
// import { socials } from "./About";
import styles from "./About.module.css";

export default function About() {
  return (
    <div id="about" className={styles.layout}>
      <Window id="about-profile" title="profile.exe" className={styles.pane}>
        <div className={styles.profile}>
          <div className={styles.frame}>
            <img src={profileImg} alt="Photo of Nick" className={styles.photo} />
          </div>
          <p className={styles.name}>Nick Sheninger (he/they)</p>
          <p className={styles.name}>Software + Web Dev</p>
          {/* <div className={styles.links}>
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
          </div> */}
        </div>
      </Window>

      <Window id="about-bio" title="about.txt" className={styles.pane}>
        <ul className={styles.aboutlist}>
          <li>Hi! I'm Nick, a student at Texas A&M University studying Computer Science, with a minor in Game Design/Development. I graduate May 2027!</li>
          <li>I specialize in software and web development, utilizing my knowledge of UI/UX experience from Game Design to create engaging and intuitive products.</li>
          <li>Outside of programming, I do photography and I am known to enjoy the occassional video game (especially minecraft). I also really enjoy listening to new music!</li>
          <li>I'm currently seeking full-time employment, and I'm always looking for extra projects to work on. If you have an opportunity for me, shoot me an email!</li>
        </ul>
      </Window>
    </div>
  );
}