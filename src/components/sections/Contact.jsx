import { motion } from 'framer-motion';
import { FadeIn, SlideInLeft, SlideInRight, BlurIn } from '../animations/AnimationWrappers';
import { RESTAURANT_INFO } from '../../utils/constants';
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail, HiOutlineClock } from 'react-icons/hi';

export default function Contact() {
  return (
    <section id="contact-section" className="py-28 md:py-36 bg-brand-dark relative overflow-hidden">
      {/* Background accents */}
      <div className="glow-orb w-[400px] h-[400px] bg-brand-gold top-[10%] right-[-10%]" />
      <div className="glow-orb w-[300px] h-[300px] bg-brand-accent bottom-[10%] left-[-5%]" style={{ animationDelay: '-3s' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-5 font-medium">
            Get in Touch
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-8 leading-tight">
            Contact <span className="text-shimmer">Us</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-brand-gold" />
            <div className="w-2 h-2 bg-brand-gold rounded-full" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-brand-gold" />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <SlideInLeft>
            <div className="space-y-8">
              <h3 className="text-2xl md:text-3xl font-heading font-semibold text-brand-cream leading-tight">
                We&apos;d Love to Hear From You
              </h3>
              <p className="text-brand-cream/50 text-base leading-relaxed">
                Whether you have a question about our menu, need help planning a special event,
                or simply want to share your dining experience — reach out. Our team is always
                here to help.
              </p>

              <div className="space-y-5 mt-10">
                {[
                  { Icon: HiOutlineLocationMarker, label: 'Address', value: RESTAURANT_INFO.address },
                  { Icon: HiOutlinePhone, label: 'Phone', value: RESTAURANT_INFO.phone },
                  { Icon: HiOutlineMail, label: 'Email', value: RESTAURANT_INFO.email },
                  { Icon: HiOutlineClock, label: 'Hours', value: `${RESTAURANT_INFO.hours.weekday}\n${RESTAURANT_INFO.hours.weekend}` },
                ].map(({ Icon, label, value }, i) => (
                  <BlurIn key={label} delay={i * 0.1}>
                    <motion.div
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-start gap-4 p-4 rounded-lg hover:bg-white/[0.02] transition-colors duration-300"
                    >
                      <div className="w-11 h-11 rounded-full bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="text-brand-gold" size={18} />
                      </div>
                      <div>
                        <p className="text-brand-cream/30 text-[11px] tracking-[0.2em] uppercase mb-1 font-medium">
                          {label}
                        </p>
                        <p className="text-brand-cream/70 text-sm whitespace-pre-line leading-relaxed">
                          {value}
                        </p>
                      </div>
                    </motion.div>
                  </BlurIn>
                ))}
              </div>
            </div>
          </SlideInLeft>

          {/* Embedded Map */}
          <SlideInRight>
            <motion.div
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.4 }}
              className="glass-light rounded-xl overflow-hidden h-full min-h-[450px] border border-white/5"
            >
              <iframe
                title="Savoria Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2!2d-74.005!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjEiTiA3NMKwMDAnMTguMCJX!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
                className="w-full h-full min-h-[450px] border-0 grayscale contrast-125 opacity-60 hover:opacity-80 transition-opacity duration-500"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
