import SiteNav from "./components/site/SiteNav";
import Hero from "./components/site/Hero";
import Experience from "./components/site/Experience";
import Projects from "./components/site/Projects";
import Apps from "./components/site/Apps";
import Skills from "./components/site/Skills";
import Education from "./components/site/Education";
import Contact from "./components/site/Contact";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Apps />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}
