import { motion } from 'framer-motion';
import { FadeIn } from '../animations/AnimationWrappers';
import { TESTIMONIALS } from '../../utils/constants';
import { HiStar } from 'react-icons/hi';

function TestimonialCard({ testimonial, index }) {
  return (
    <FadeIn delay={index * 0.15}>
      <div className="glass-light rounded-sm p-8 h-full flex flex-col">
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <HiStar key={i} className="text-brand-gold" size={18} />
          ))}
        </div>

        {/* Quote */}
        <p className="text-brand-cream/70 text-base leading-relaxed flex-1 italic mb-8">
          {testimonial.text}
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold/30"
          />
          <div>
            <p className="text-brand-cream font-semibold text-sm">{testimonial.name}</p>
            <p className="text-brand-gold/70 text-xs">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials-section" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-sm tracking-[0.3em] uppercase mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-6">
            What Our <span className="text-gradient">Guests Say</span>
          </h2>
          <div className="w-16 h-px bg-brand-gold mx-auto" />
        </FadeIn>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
