import ShaderBackground from "@/components/ui/shader-background";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Terminal from "./components/Terminal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingContact from "./components/FloatingContact";

export default function App() {
  return (
    <>
      {/* Animated WebGL plasma background (fixed, full screen) */}
      <ShaderBackground />
      {/* Dimming + vignette overlay so content stays readable over the shader */}
      <div className="pointer-events-none fixed inset-0 -z-[5] bg-ink-950/80" />
      <div
        className="pointer-events-none fixed inset-0 -z-[5]"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 0%, transparent 30%, rgba(9,9,11,0.85) 100%)",
        }}
      />

      <Nav />

      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Terminal />
        <Contact />
      </main>

      <Footer />
      <FloatingContact />
    </>
  );
}
