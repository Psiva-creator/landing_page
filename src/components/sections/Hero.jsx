import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiArrowDown } from 'react-icons/hi';
import { useRef } from 'react';

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const headingLine1 = ['Where', 'Every'];
  const headingLine2 = ['Dish', 'Tells', 'a', 'Story'];

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop"
          alt="Fine dining ambiance"
          className="w-full h-[120%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-brand-dark/50 to-brand-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/40 via-transparent to-brand-dark/40" />
      </motion.div>

      {/* Animated glow orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="glow-orb w-[500px] h-[500px] bg-brand-gold top-[-10%] right-[-10%]" />
        <div className="glow-orb w-[400px] h-[400px] bg-brand-accent bottom-[10%] left-[-5%]" style={{ animationDelay: '-4s' }} />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              background: `rgba(212, 168, 83, ${0.15 + (i % 4) * 0.08})`,
              left: `${8 + i * 7.5}%`,
              top: `${15 + (i % 5) * 17}%`,
            }}
            animate={{
              y: [0, -40 - i * 5, 0],
              x: [0, (i % 2 === 0 ? 15 : -15), 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 5 + i * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 text-center px-6 w-full max-w-5xl mx-auto flex flex-col items-center"
      >
        {/* Decorative top element */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-brand-gold" />
          <div className="w-1.5 h-1.5 bg-brand-gold rounded-full spin-slow" />
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-brand-gold" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-brand-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-8 font-medium"
        >
          ✦ Fine Dining Experience ✦
        </motion.p>

        {/* Heading line 1 */}
        <div className="flex items-center justify-center gap-3 md:gap-5 mb-2 flex-wrap">
          {headingLine1.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.6 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`text-5xl md:text-7xl lg:text-[5.5rem] font-heading font-bold leading-none ${
                word === 'Every' ? 'text-shimmer' : 'text-brand-cream'
              }`}
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Heading line 2 */}
        <div className="flex items-center justify-center gap-3 md:gap-5 mb-10 flex-wrap">
          {headingLine2.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.85 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`text-5xl md:text-7xl lg:text-[5.5rem] font-heading font-bold leading-none ${
                word === 'Story' ? 'text-shimmer' : 'text-brand-cream'
              }`}
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 25, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="text-brand-cream/50 text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Indulge in a curated selection of world-class dishes, crafted with the
          finest ingredients and served in an atmosphere of understated elegance.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Link
            to="/reservation"
            className="pulse-glow px-10 py-4 bg-brand-gold text-brand-dark font-semibold text-sm tracking-[0.2em] uppercase rounded hover:bg-brand-gold-light transition-all duration-400 hover:shadow-xl hover:shadow-brand-gold/25 hover:-translate-y-0.5"
          >
            Reserve a Table
          </Link>
          <Link
            to="/menu"
            className="group px-10 py-4 border border-brand-cream/20 text-brand-cream/80 font-semibold text-sm tracking-[0.2em] uppercase rounded hover:border-brand-gold hover:text-brand-gold transition-all duration-400 flex items-center gap-3"
          >
            Explore Menu
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-brand-gold"
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-3 text-brand-cream/25"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll Down</span>
          <div className="w-5 h-8 rounded-full border border-brand-cream/20 flex items-start justify-center p-1">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-brand-gold rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
