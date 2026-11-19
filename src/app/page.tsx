import Contact from '../components/Contact';
import Experience from '../components/Experience';
import Footer from '../components/Footer';
import Header from '../components/Header';
import ProjectList from '../components/ProjectList';
import SectionLabel from '../components/SectionLabel';
import Skills from '../components/Skills';
import { site } from '../content/site';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="page">
        <div className="intro">
          {site.intro.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <section className="section" id="work">
          <SectionLabel index="01">Selected work</SectionLabel>
          <ProjectList />
        </section>

        <section className="section" id="skills">
          <SectionLabel index="02">Skills</SectionLabel>
          <Skills />
        </section>

        <section className="section" id="experience">
          <SectionLabel index="03">Experience</SectionLabel>
          <Experience />
        </section>

        <section className="section" id="contact">
          <SectionLabel index="04">Contact</SectionLabel>
          <Contact />
        </section>
      </main>
      <Footer />
    </>
  );
}
