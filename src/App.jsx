import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certification from "./components/Certification";
import Positions from "./components/Positions";
import Research from "./components/Research";
import Cocurricular from "./components/Co-curricular"
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Education /> 
      <Projects />
      <Experience />
      <Certification />
      <Positions />
      <Research />
      <Cocurricular />
      <Contact />

    </>
  );
}

export default App;