import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail } from 'react-icons/hi';
import { FadeIn } from '../animations/AnimationWrappers';
import { RESTAURANT_INFO, NAV_LINKS } from '../../utils/constants';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <FadeIn>
            <div>
              <h3 className="text-2xl font-heading font-bold text-brand-gold tracking-wider mb-4">
                SAVORIA
              </h3>
              <p className="text-brand-cream/50 text-sm leading-relaxed mb-6">
                {RESTAURANT_INFO.tagline}. An unforgettable dining experience
                crafted with passion, precision, and the finest ingredients.
              </p>
              <div className="flex gap-4">
                {[
                  { Icon: FaInstagram, href: '#' },
                  { Icon: FaFacebookF, href: '#' },
                  { Icon: FaTwitter, href: '#' },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="w-10 h-10 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold/60 hover:bg-brand-gold hover:text-brand-dark transition-all duration-300"
                    aria-label="Social link"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Quick Links */}
          <FadeIn delay={0.1}>
            <div>
              <h4 className="text-sm font-semibold tracking-widest uppercase text-brand-cream mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-brand-cream/50 text-sm hover:text-brand-gold transition-colors duration-300"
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
              <h4 className="text-sm font-semibold tracking-widest uppercase text-brand-cream mb-6">
                Contact
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <HiOutlineLocationMarker className="text-brand-gold mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-brand-cream/50 text-sm">{RESTAURANT_INFO.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <HiOutlinePhone className="text-brand-gold flex-shrink-0" size={18} />
                  <span className="text-brand-cream/50 text-sm">{RESTAURANT_INFO.phone}</span>
                </li>
                <li className="flex items-center gap-3">
                  <HiOutlineMail className="text-brand-gold flex-shrink-0" size={18} />
                  <span className="text-brand-cream/50 text-sm">{RESTAURANT_INFO.email}</span>
                </li>
              </ul>
            </div>
          </FadeIn>

          {/* Hours */}
          <FadeIn delay={0.3}>
            <div>
              <h4 className="text-sm font-semibold tracking-widest uppercase text-brand-cream mb-6">
                Opening Hours
              </h4>
              <ul className="space-y-3">
                <li className="text-brand-cream/50 text-sm">{RESTAURANT_INFO.hours.weekday}</li>
                <li className="text-brand-cream/50 text-sm">{RESTAURANT_INFO.hours.weekend}</li>
              </ul>
              <Link
                to="/reservation"
                className="inline-block mt-6 px-6 py-2.5 bg-brand-gold text-brand-dark text-sm font-semibold tracking-wider uppercase rounded-sm hover:bg-brand-gold-light transition-colors duration-300"
              >
                Book a Table
              </Link>
            </div>
          </FadeIn>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-cream/30 text-xs">
            © {new Date().getFullYear()} Savoria. All rights reserved.
          </p>
          <p className="text-brand-cream/30 text-xs">
            Crafted with passion for fine dining.
          </p>
        </div>
      </div>
    </footer>
  );
}
