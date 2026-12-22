import Landing from "./sections/Landing";
import Experience from "./sections/Experience.tsx";
import Projects from "./sections/Projects.tsx";
import Skills from "./sections/Skills.tsx";
import About from "./sections/About.tsx";
import Contact from "./sections/Contact.tsx";
import Taskbar from "./components/Taskbar/Taskbar.tsx";
import BootScreen from "./components/BootScreen/BootScreen.tsx";

export default function App() {
  return (
    <>
    <BootScreen/>
      <main>
        <Landing />
        <div className="window-stack">
          <Experience />
          <Projects />
          <Skills />
          <About/>
        </div>
        <Contact/>
      </main>
      <Taskbar/>
    </>
  );
}