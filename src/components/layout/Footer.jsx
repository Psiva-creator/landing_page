import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail } from 'react-icons/hi';
import { FadeIn } from '../animations/AnimationWrappers';
import { RESTAURANT_INFO, NAV_LINKS } from '../../utils/constants';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal border-t border-white/5 relative overflow-hidden">
      {/* Background accent */}
      <div className="glow-orb w-[400px] h-[400px] bg-brand-gold bottom-[-20%] right-[-10%]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <FadeIn>
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-8 h-8 border border-brand-gold/50 rounded-full flex items-center justify-center">
                  <span className="text-brand-gold text-sm font-heading font-bold">S</span>
                </div>
                <h3 className="text-xl font-heading font-bold text-brand-gold tracking-[0.15em]">
                  SAVORIA
                </h3>
              </div>
              <p className="text-brand-cream/40 text-sm leading-relaxed mb-6">
                {RESTAURANT_INFO.tagline}. An unforgettable dining experience
                crafted with passion, precision, and the finest ingredients.
              </p>
              <div className="flex gap-3">
                {[
                  { Icon: FaInstagram, href: '#', label: 'Instagram' },
                  { Icon: FaFacebookF, href: '#', label: 'Facebook' },
                  { Icon: FaTwitter, href: '#', label: 'Twitter' },
                ].map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-cream/40 hover:bg-brand-gold hover:text-brand-dark hover:border-brand-gold transition-all duration-300"
                    aria-label={label}
                  >
                    <Icon size={15} />
                  </motion.a>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Quick Links */}
          <FadeIn delay={0.1}>
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-cream/80 mb-7">
                Quick Links
              </h4>
              <ul className="space-y-3.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-brand-cream/40 text-sm hover:text-brand-gold hover:translate-x-1 transition-all duration-300 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* Contact */}
          <FadeIn delay={0.2}>
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-cream/80 mb-7">
                Contact
              </h4>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <HiOutlineLocationMarker className="text-brand-gold" size={14} />
                  </div>
                  <span className="text-brand-cream/40 text-sm leading-relaxed">{RESTAURANT_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                    <HiOutlinePhone className="text-brand-gold" size={14} />
                  </div>
                  <span className="text-brand-cream/40 text-sm">{RESTAURANT_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center flex-shrink-0">
                    <HiOutlineMail className="text-brand-gold" size={14} />
                  </div>
                  <span className="text-brand-cream/40 text-sm">{RESTAURANT_INFO.email}</span>
                </li>
              </ul>
            </div>
          </FadeIn>

          {/* Hours */}
          <FadeIn delay={0.3}>
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-cream/80 mb-7">
                Opening Hours
              </h4>
              <ul className="space-y-3.5 mb-8">
                <li className="text-brand-cream/40 text-sm">{RESTAURANT_INFO.hours.weekday}</li>
                <li className="text-brand-cream/40 text-sm">{RESTAURANT_INFO.hours.weekend}</li>
              </ul>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/reservation"
                  className="inline-block px-7 py-3 bg-brand-gold text-brand-dark text-xs font-semibold tracking-[0.15em] uppercase rounded hover:bg-brand-gold-light transition-colors duration-300"
                >
                  Book a Table
                </Link>
              </motion.div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-cream/20 text-xs tracking-wider">
            © {new Date().getFullYear()} Savoria. All rights reserved.
          </p>
          <p className="text-brand-cream/20 text-xs tracking-wider">
            Crafted with passion for fine dining.
          </p>
        </div>
      </div>
    </footer>
  );
}
