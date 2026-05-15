import { PageTransition } from '../components/animations/AnimationWrappers';
import ContactSection from '../components/sections/Contact';

export default function ContactPage() {
  return (
    <PageTransition>
      {/* Spacer for fixed navbar */}
      <div className="pt-24" />
      <ContactSection />
    </PageTransition>
  );
}
