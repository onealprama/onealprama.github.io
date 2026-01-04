import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      {/* Scroll-Snap Container */}
      <main className="snap-container">

        <section id="home" className="snap-section section-alt panel">
          <Hero />
        </section>

        <section id="about" className="snap-section panel">
          <About />
        </section>

        <section id="skills" className="snap-section section-alt panel">
          <Skills />
        </section>

        <section id="experience" className="snap-section panel">
          <Experience />
        </section>

        <section id="projects" className="snap-section section-alt panel">
          <Projects />
        </section>

        <section id="contact" className="snap-section panel">
          <Contact />
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default App;
