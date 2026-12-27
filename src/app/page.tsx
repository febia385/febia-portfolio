import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import Certifications from "@/components/certifications";
import Projects from "@/components/projects";
import Education from "@/components/education";
import Terminal from "@/components/terminal";
import Blog from "@/components/blog";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Febia Thomas | Cybersecurity Professional",
  },
  alternates: {
    canonical: siteConfig.url + "/",
  },
};
export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Certifications />
        <Projects />
        <Education />
        <Terminal />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  );
}