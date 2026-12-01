import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Highlights from "@/components/Highlights";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <main className="relative z-10 text-white">
      <Navbar />
      <Hero />
      <About />
      <Highlights />
    <FadeIn>
      <Skills />
    </FadeIn>
      <Experience />
    <FadeIn>
      <Projects />
    </FadeIn>
      <Contact />
      <Footer />
    </main>
  );
}