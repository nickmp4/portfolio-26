import { useEffect, useState } from "react";
import styles from "./BootScreen.module.css";

const BOOT_LINES = [
    "NICK.MP4 BIOS v27.0    (C) 2027 Nick.mp4",
    "",
    "INITIALIZING REACT LIBRARY",
    "APPLYING CUSTOM STYLING",
    "Memory: OK",
    "",
    "Detecting relevant information...",
    "   EXPERIENCE.EXE...   LOADED",
    "   PROJECTS.EXE...     LOADED",
    "   SKILLS.EXE...       LOADED",
    "   USER INFO...        LOADED",
    "",
    "Booting from portfolio...",
];

type Phase = "boot" | "splash" | "done";

function shouldSkip() {
    return(
        sessionStorage.getItem("booted") === "1" ||
        window.matchMedia("(prefers-reducded-motion: reduce)").matches
    );
}

export default function BootScreen() {
    const [phase, setPhase] = useState<Phase>(() => (shouldSkip() ? "done" : "boot"));
    const [lineCount, setLineCount] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (phase !== "boot") return;
        const t =
            lineCount < BOOT_LINES.length ?
                setTimeout(() => setLineCount((n) => n+1), 120) :
                setTimeout(() => setPhase("splash"), 400);
            return() => clearTimeout(t);
    }, [phase, lineCount]);

    useEffect(() => {
        if (phase !== "splash") return;
        const t =
            progress < 100 ?
                setTimeout(() => setProgress((p) => Math.min(p+10,100)), 90) :
                setTimeout(() => setPhase("done"), 250);
            return() => clearTimeout(t);
    }, [phase, progress]);

    useEffect(() => {
        if (phase === "done") {
            sessionStorage.setItem("booted", "1");
            return;
        }
        document.body.style.overflow = "hidden";
        const skip = () => setPhase("done");
        window.addEventListener("keydown", skip);
        window.addEventListener("pointerdown", skip);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", skip);
            window.removeEventListener("pointerdown", skip);
        };
    }, [phase]);

    if (phase === "done") return null;

    return (
         <div className={styles.boot} role="status">
      <span className={styles.srOnly}>Loading Nick.mp4's portfolio</span>

      {phase === "boot" ? (
        <div className={styles.post} aria-hidden="true">
          <pre className={styles.lines}>
            {BOOT_LINES.slice(0, lineCount).join("\n")}
            <span className={styles.cursor}>_</span>
          </pre>
          <p className={styles.hint}>Press any key to skip</p>
        </div>
      ) : (
        <div className={styles.splash} aria-hidden="true">
          <p className={styles.logo}>Nick.mp4</p>
          <p className={styles.sub}>Starting up...</p>
          <div className={`progress-indicator segmented ${styles.bar}`}>
            <span className="progress-indicator-bar" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
    );
}

