import { PageTransition } from '../components/animations/AnimationWrappers';
import About from '../components/sections/About';

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Spacer for fixed navbar */}
      <div className="pt-24" />
      <About />
    </PageTransition>
  );
}
