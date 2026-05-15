import { motion } from 'framer-motion';
import { FadeIn, BlurIn, HoverTilt } from '../animations/AnimationWrappers';
import { TESTIMONIALS } from '../../utils/constants';
import { HiStar } from 'react-icons/hi';

function TestimonialCard({ testimonial, index }) {
  return (
    <BlurIn delay={index * 0.18}>
      <HoverTilt>
        <div className="glass-light rounded-lg p-8 md:p-9 h-full flex flex-col card-hover relative overflow-hidden">
          {/* Decorative large quote mark */}
          <div className="absolute top-4 right-6 text-brand-gold/5 text-[120px] font-heading leading-none pointer-events-none select-none">
            "
          </div>

          {/* Stars with stagger */}
          <div className="flex gap-1.5 mb-7">
            {[...Array(testimonial.rating)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08, type: 'spring', stiffness: 300 }}
              >
                <HiStar className="text-brand-gold" size={18} />
              </motion.div>
            ))}
          </div>

          {/* Quote */}
          <p className="text-brand-cream/60 text-base leading-[1.8] flex-1 italic mb-8 relative z-10">
            {testimonial.text}
          </p>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-brand-gold/20 via-brand-gold/10 to-transparent mb-6" />

          {/* Author */}
          <div className="flex items-center gap-4">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
              src={testimonial.avatar}
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold/30 shadow-lg shadow-brand-gold/10"
            />
            <div>
              <p className="text-brand-cream font-semibold text-sm tracking-wide">
                {testimonial.name}
              </p>
              <p className="text-brand-gold/60 text-xs tracking-wider">{testimonial.role}</p>
            </div>
          </div>
        </div>
      </HoverTilt>
    </BlurIn>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials-section" className="py-28 md:py-36 bg-brand-dark relative overflow-hidden">
      {/* Background accents */}
      <div className="glow-orb w-[500px] h-[500px] bg-brand-gold bottom-[-10%] left-[-10%]" style={{ animationDelay: '-5s' }} />
      <div className="glow-orb w-[300px] h-[300px] bg-brand-accent top-[10%] right-[-5%]" style={{ animationDelay: '-2s' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-5 font-medium">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-8 leading-tight">
            What Our <span className="text-shimmer">Guests Say</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-brand-gold" />
            <div className="w-2 h-2 bg-brand-gold rounded-full" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-brand-gold" />
          </div>
        </FadeIn>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
