import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Certifications from "@/components/Certifications";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <Certifications />
      <Education />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
