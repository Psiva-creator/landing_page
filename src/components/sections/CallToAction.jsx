import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FadeIn, BlurIn } from '../animations/AnimationWrappers';

export default function CallToAction() {
  return (
    <section className="py-28 md:py-36 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&h=800&fit=crop"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/60 via-transparent to-brand-dark/60" />
      </div>

      {/* Glow orbs */}
      <div className="glow-orb w-[600px] h-[600px] bg-brand-gold top-[-20%] left-[30%]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <FadeIn>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-20 h-px bg-brand-gold mx-auto mb-8"
          />
        </FadeIn>

        <BlurIn>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-6 leading-tight">
            Ready for an <span className="text-shimmer">Unforgettable</span> Evening?
          </h2>
        </BlurIn>

        <FadeIn delay={0.3}>
          <p className="text-brand-cream/40 text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
            Reserve your table today and let us take you on a culinary journey that
            will delight your senses and create lasting memories.
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/reservation"
                className="pulse-glow inline-block px-10 py-4 bg-brand-gold text-brand-dark font-semibold text-sm tracking-[0.2em] uppercase rounded hover:bg-brand-gold-light transition-all duration-300"
              >
                Reserve Now
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/menu"
                className="inline-block px-10 py-4 border border-brand-cream/20 text-brand-cream/70 font-semibold text-sm tracking-[0.2em] uppercase rounded hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
              >
                View Menu
              </Link>
            </motion.div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
