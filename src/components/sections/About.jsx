import { motion } from 'framer-motion';
import { FadeIn, SlideInLeft, SlideInRight, ParallaxSection, BlurIn } from '../animations/AnimationWrappers';

export default function About() {
  const stats = [
    { number: '15+', label: 'Years of Excellence' },
    { number: '3', label: 'Michelin Stars' },
    { number: '50+', label: 'Awards Won' },
    { number: '200k+', label: 'Happy Guests' },
  ];

  return (
    <section id="about-section" className="py-28 md:py-36 bg-brand-dark relative overflow-hidden">
      {/* Background accents */}
      <div className="glow-orb w-[600px] h-[600px] bg-brand-gold top-[-15%] right-[-15%]" />
      <div className="glow-orb w-[400px] h-[400px] bg-brand-accent bottom-[5%] left-[-10%]" style={{ animationDelay: '-6s' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-20">
          <p className="text-brand-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-5 font-medium">
            Our Story
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-8 leading-tight">
            A Legacy of <span className="text-shimmer">Culinary Art</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-brand-gold" />
            <div className="w-2 h-2 bg-brand-gold rounded-full" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-brand-gold" />
          </div>
        </FadeIn>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          {/* Text side */}
          <SlideInLeft className="order-2 lg:order-1">
            <div className="space-y-7">
              <p className="text-brand-cream/60 text-base md:text-lg leading-[1.8]">
                Born in the heart of Manhattan, Savoria has been crafting unforgettable dining
                experiences since 2009. Our philosophy is simple — let the ingredients shine,
                respect the craft, and create moments that linger long after the last course.
              </p>
              <p className="text-brand-cream/60 text-base md:text-lg leading-[1.8]">
                Under the guidance of our award-winning Executive Chef, every plate tells a story
                of passion, precision, and the art of modern gastronomy. We source from the
                world&apos;s finest producers to bring you flavors that transcend the ordinary.
              </p>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="flex items-center gap-5 pt-4"
              >
                <div className="w-16 h-px bg-brand-gold" />
                <p className="text-brand-gold italic font-heading text-lg">
                  — Chef Antonio Rosetti
                </p>
              </motion.div>
            </div>
          </SlideInLeft>

          {/* Image side */}
          <SlideInRight className="order-1 lg:order-2">
            <div className="relative flex justify-center">
              {/* Decorative frame */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute top-4 left-[calc(50%-155px)] lg:left-4 w-[300px] h-[420px] md:w-[340px] md:h-[480px] border border-brand-gold/20 rounded-sm"
              />
              <ParallaxSection speed={0.15}>
                <div className="relative overflow-hidden rounded-sm z-10">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&h=700&fit=crop"
                    alt="Chef preparing a dish"
                    className="w-[300px] h-[440px] md:w-[350px] md:h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/30 to-transparent" />
                </div>
              </ParallaxSection>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 150 }}
                className="absolute -bottom-6 right-[calc(50%-160px)] lg:-right-2 glass p-5 md:p-6 rounded-sm z-20"
              >
                <p className="text-brand-gold text-3xl md:text-4xl font-heading font-bold">15+</p>
                <p className="text-brand-cream/50 text-xs md:text-sm mt-1">Years of Excellence</p>
              </motion.div>
            </div>
          </SlideInRight>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8">
          {stats.map((stat, i) => (
            <BlurIn key={stat.label} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6, borderColor: 'rgba(212, 168, 83, 0.3)' }}
                transition={{ duration: 0.3 }}
                className="text-center py-8 px-4 glass-light rounded-sm border border-transparent"
              >
                <p className="text-3xl md:text-4xl font-heading font-bold text-brand-gold mb-3">
                  {stat.number}
                </p>
                <p className="text-brand-cream/40 text-xs md:text-sm tracking-wider uppercase">
                  {stat.label}
                </p>
              </motion.div>
            </BlurIn>
          ))}
        </div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}
