import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn, StaggerContainer, StaggerItem } from '../animations/AnimationWrappers';
import { MENU_ITEMS, MENU_CATEGORIES } from '../../utils/constants';

function MenuCard({ item }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="glass-light rounded-sm overflow-hidden group cursor-pointer"
    >
      <div className="relative overflow-hidden h-52">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-3 right-3 px-3 py-1 bg-brand-gold text-brand-dark text-sm font-bold rounded-sm">
          {item.price}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-heading font-semibold text-brand-cream mb-2 group-hover:text-brand-gold transition-colors">
          {item.name}
        </h3>
        <p className="text-brand-cream/50 text-sm leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>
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
    <section id="menu-section" className="py-24 md:py-32 bg-brand-charcoal relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-14">
          <p className="text-brand-gold text-sm tracking-[0.3em] uppercase mb-4">The Menu</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-6">
            Exquisite <span className="text-gradient">Flavors</span>
          </h2>
          <div className="w-16 h-px bg-brand-gold mx-auto" />
        </FadeIn>

        {/* Category Filters */}
        <FadeIn delay={0.2} className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {MENU_CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2 text-sm font-medium tracking-wider uppercase rounded-sm transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-brand-gold text-brand-dark'
                  : 'border border-brand-cream/10 text-brand-cream/60 hover:border-brand-gold hover:text-brand-gold'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </FadeIn>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
