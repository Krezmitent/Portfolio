import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import { CustomCursor, ScrollProgressBar } from "./components/AnimatedSection";
import { SoundManager } from "./components/SoundEffects";
import { InteractiveBackground } from "./components/InteractiveBackground";
import { InitialLoader } from "./components/InitialLoader";

export default function Home() {
  return (
    <>
      <InitialLoader />
      <ScrollProgressBar />
      <InteractiveBackground />
      <CustomCursor />
      <SoundManager />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
