import { useEffect } from 'react';
import { scrollToId } from '../lib/router';
import { About } from '../sections/About';
import { Contact } from '../sections/Contact';
import { FAQ } from '../sections/FAQ';
import { Hero } from '../sections/Hero';
import { Pricing } from '../sections/Pricing';
import { Process } from '../sections/Process';
import { Projects } from '../sections/Projects';
import { Services } from '../sections/Services';
import { Testimonials } from '../sections/Testimonials';
import { WhyUs } from '../sections/WhyUs';

export function HomePage() {
  // Honour deep links such as /#pricing after the page has rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setTimeout(() => scrollToId(id), 60);
  }, []);

  return (
    <>
      <Hero />
      <Services />
      <Projects />
      <About />
      <Process />
      <WhyUs />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
