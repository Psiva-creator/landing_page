import { PageTransition } from '../components/animations/AnimationWrappers';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import MenuGrid from '../components/sections/MenuGrid';
import Testimonials from '../components/sections/Testimonials';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <About />
      <MenuGrid limit={6} />
      <Testimonials />
    </PageTransition>
  );
}
