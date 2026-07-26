import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import TickerTape from "./components/TickerTape";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Scene3D from "./components/three/Scene3D";
import CodeRainBackdrop from "./components/CodeRainBackdrop";

function App() {
  return (
    <div className="relative min-h-screen scanline fintech-bg">
      <div className="pointer-events-none">
        <Scene3D />
        <CodeRainBackdrop />
      </div>

      <div className="relative z-10">
        <NavBar />
        <main>
          <Hero />
          <TickerTape />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Education />
        </main>
        <Contact />
      </div>
    </div>
  );
}

export default App;
