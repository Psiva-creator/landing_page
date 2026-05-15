import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn, HoverTilt } from '../animations/AnimationWrappers';
import { MENU_ITEMS, MENU_CATEGORIES } from '../../utils/constants';

function MenuCard({ item, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
    >
      <HoverTilt>
        <div className="glass-light rounded-lg overflow-hidden group cursor-pointer card-hover border-glow h-full">
          {/* Image */}
          <div className="relative overflow-hidden h-56">
            <motion.img
              whileHover={{ scale: 1.12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            {/* Price tag */}
            <motion.div
              initial={{ x: 10, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute top-4 right-4 px-3 py-1.5 glass rounded text-brand-gold text-sm font-bold"
            >
              {item.price}
            </motion.div>
            {/* Category badge */}
            <div className="absolute bottom-4 left-4 px-3 py-1 bg-brand-gold/10 border border-brand-gold/30 rounded text-brand-gold text-xs tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              {item.category}
            </div>
          </div>
          {/* Content */}
          <div className="p-6">
            <h3 className="text-lg font-heading font-semibold text-brand-cream mb-2 group-hover:text-brand-gold transition-colors duration-300">
              {item.name}
            </h3>
            <p className="text-brand-cream/40 text-sm leading-relaxed line-clamp-2">
              {item.description}
            </p>
          </div>
        </div>
      </HoverTilt>
    </motion.div>
  );
}

export default function MenuGrid({ limit }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const displayItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  return (
    <section id="menu-section" className="py-28 md:py-36 bg-brand-charcoal relative overflow-hidden">
      {/* Background accent */}
      <div className="glow-orb w-[500px] h-[500px] bg-brand-gold top-[20%] left-[-10%]" style={{ animationDelay: '-3s' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-5 font-medium">
            The Menu
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-8 leading-tight">
            Exquisite <span className="text-shimmer">Flavors</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-brand-gold" />
            <div className="w-2 h-2 bg-brand-gold rounded-full" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-brand-gold" />
          </div>
        </FadeIn>

        {/* Category Filters */}
        <FadeIn delay={0.15} className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-14">
          {MENU_CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 text-xs md:text-sm font-medium tracking-wider uppercase rounded transition-all duration-400 ${
                activeCategory === cat
                  ? 'bg-brand-gold text-brand-dark shadow-lg shadow-brand-gold/20'
                  : 'border border-brand-cream/10 text-brand-cream/50 hover:border-brand-gold/50 hover:text-brand-gold'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </FadeIn>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {displayItems.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Section divider */}
      <div className="section-divider mt-28" />
    </section>
  );
}
