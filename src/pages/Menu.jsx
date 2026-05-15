import { PageTransition } from '../components/animations/AnimationWrappers';
import MenuGrid from '../components/sections/MenuGrid';

export default function Menu() {
  return (
    <PageTransition>
      {/* Spacer for fixed navbar */}
      <div className="pt-24" />
      <MenuGrid />
    </PageTransition>
  );
}
