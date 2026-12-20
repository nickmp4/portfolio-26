import Landing from "./sections/Landing";
import Experience from "./sections/Experience.tsx";
import Projects from "./sections/Projects.tsx";
import Skills from "./sections/Skills.tsx";
import Contact from "./sections/Contact.tsx";
import Taskbar from "./components/Taskbar/Taskbar.tsx";

export default function App() {
  return (
    <>
      <main>
        <Landing />

        <div className="window-stack">
          <Experience />
          <Projects />
          <Skills />

        </div>
        <Contact/>
      </main>
      <Taskbar/>
    </>
  );
}