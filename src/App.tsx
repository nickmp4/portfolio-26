import Landing from "./sections/Landing";
import Experience from "./sections/Experience.tsx";
import Projects from "./sections/Projects.tsx";
import Skills from "./sections/Skills.tsx";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <>
      <Landing/>
      <main>
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}