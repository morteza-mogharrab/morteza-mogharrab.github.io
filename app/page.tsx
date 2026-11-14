import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Capabilities } from '@/components/sections/Capabilities';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';

// Order follows what a reviewer wants first: who this is, what he builds,
// the evidence, the history, then the person and how to get in touch.
export default function HomePage() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Capabilities />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
