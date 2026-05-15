import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowDown } from 'react-icons/hi';

export default function Hero() {
  const headingWords = ['Where', 'Every', 'Dish', 'Tells', 'a', 'Story'];

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop"
          alt="Fine dining ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-brand-dark" />
      </div>

      {/* Floating particles (subtle gold dots) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-gold/30 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.8,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Subtle top ornament */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-16 h-px bg-brand-gold mx-auto mb-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-brand-gold text-sm tracking-[0.3em] uppercase mb-6"
        >
          ✦ Fine Dining Experience ✦
        </motion.p>

        {/* Staggered heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-tight mb-8">
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.6 + i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className={`inline-block mr-3 md:mr-4 ${
                word === 'Every' || word === 'Story'
                  ? 'text-gradient'
                  : 'text-brand-cream'
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          className="text-brand-cream/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Indulge in a curated selection of world-class dishes, crafted with the
          finest ingredients and served in an atmosphere of understated elegance.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/reservation"
            className="px-8 py-4 bg-brand-gold text-brand-dark font-semibold text-sm tracking-widest uppercase rounded-sm hover:bg-brand-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-brand-gold/20"
          >
            Reserve a Table
          </Link>
          <Link
            to="/menu"
            className="px-8 py-4 border border-brand-cream/20 text-brand-cream font-semibold text-sm tracking-widest uppercase rounded-sm hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
          >
            Explore Menu
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-brand-cream/30"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <HiArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
