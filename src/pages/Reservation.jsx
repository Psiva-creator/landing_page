import { PageTransition } from '../components/animations/AnimationWrappers';
import ReservationForm from '../components/sections/ReservationForm';

export default function Reservation() {
  return (
    <PageTransition>
      {/* Spacer for fixed navbar */}
      <div className="pt-24" />
      <ReservationForm />
    </PageTransition>
  );
}
