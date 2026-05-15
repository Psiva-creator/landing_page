import { motion } from 'framer-motion';
import { FadeIn, SlideInLeft, SlideInRight } from '../animations/AnimationWrappers';

export default function About() {
  const stats = [
    { number: '15+', label: 'Years of Excellence' },
    { number: '3', label: 'Michelin Stars' },
    { number: '50+', label: 'Awards Won' },
    { number: '200k+', label: 'Happy Guests' },
  ];

  return (
    <section id="about-section" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-sm tracking-[0.3em] uppercase mb-4">Our Story</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-6">
            A Legacy of <span className="text-gradient">Culinary Art</span>
          </h2>
          <div className="w-16 h-px bg-brand-gold mx-auto" />
        </FadeIn>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text side */}
          <SlideInLeft>
            <div className="space-y-6">
              <p className="text-brand-cream/70 text-lg leading-relaxed">
                Born in the heart of Manhattan, Savoria has been crafting unforgettable dining
                experiences since 2009. Our philosophy is simple — let the ingredients shine,
                respect the craft, and create moments that linger long after the last course.
              </p>
              <p className="text-brand-cream/70 text-lg leading-relaxed">
                Under the guidance of our award-winning Executive Chef, every plate tells a story
                of passion, precision, and the art of modern gastronomy. We source from the
                world&apos;s finest producers to bring you flavors that transcend the ordinary.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="w-16 h-px bg-brand-gold" />
                <p className="text-brand-gold italic font-heading text-lg">
                  — Chef Antonio Rosetti
                </p>
              </div>
            </div>
          </SlideInLeft>

          {/* Image side */}
          <SlideInRight>
            <div className="relative">
              <div className="relative overflow-hidden rounded-sm">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&h=700&fit=crop"
                  alt="Chef preparing a dish"
                  className="w-full h-[500px] object-cover"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 -left-6 glass p-6 rounded-sm"
              >
                <p className="text-brand-gold text-3xl font-heading font-bold">15+</p>
                <p className="text-brand-cream/60 text-sm">Years of Excellence</p>
              </motion.div>
            </div>
          </SlideInRight>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="text-center p-6 glass-light rounded-sm">
                <p className="text-3xl md:text-4xl font-heading font-bold text-brand-gold mb-2">
                  {stat.number}
                </p>
                <p className="text-brand-cream/50 text-sm tracking-wide">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
