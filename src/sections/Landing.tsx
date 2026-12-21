import Desktop from "../components/Desktop/Desktop";
import landingBg from "../assets/landing.png";
import styles from "./Landing.module.css";

export default function Landing() {
    return (
        <Desktop id="home" image={landingBg} labelledBy="landing-title" fullHeight priority>
            <div className={styles.landing}>
                <h1 id="landing-title" className={styles.hook}>Hi, I'm Nick.mp4</h1>
                <p className={styles.tagline}>
                    software engineer and web developer leaving the world better than i found it through technology (and enjoyer of old design)
                </p>
                <div className={styles.actions}>
                    <a href="#projects" className={`button-link ${styles.cta}`}>View Projects</a>
                    <a href="../public/Resume.pdf" className={`button-link ${styles.cta}`} target="_blank" 
                    rel="noopener noreferrer">Resume</a>
                </div>
            </div>
        </Desktop>
    );
}