import { FadeIn, SlideInLeft, SlideInRight } from '../animations/AnimationWrappers';
import { RESTAURANT_INFO } from '../../utils/constants';
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail, HiOutlineClock } from 'react-icons/hi';

export default function Contact() {
  return (
    <section id="contact-section" className="py-24 md:py-32 bg-brand-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-sm tracking-[0.3em] uppercase mb-4">Get in Touch</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-6">
            Contact <span className="text-gradient">Us</span>
          </h2>
          <div className="w-16 h-px bg-brand-gold mx-auto" />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <SlideInLeft>
            <div className="space-y-8">
              <h3 className="text-2xl font-heading font-semibold text-brand-cream">
                We&apos;d Love to Hear From You
              </h3>
              <p className="text-brand-cream/60 leading-relaxed">
                Whether you have a question about our menu, need help planning a special event,
                or simply want to share your dining experience — reach out. Our team is always
                here to help.
              </p>

              <div className="space-y-6 mt-8">
                {[
                  { Icon: HiOutlineLocationMarker, label: 'Address', value: RESTAURANT_INFO.address },
                  { Icon: HiOutlinePhone, label: 'Phone', value: RESTAURANT_INFO.phone },
                  { Icon: HiOutlineMail, label: 'Email', value: RESTAURANT_INFO.email },
                  { Icon: HiOutlineClock, label: 'Hours', value: `${RESTAURANT_INFO.hours.weekday}\n${RESTAURANT_INFO.hours.weekend}` },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="text-brand-gold" size={20} />
                    </div>
                    <div>
                      <p className="text-brand-cream/40 text-xs tracking-wider uppercase mb-1">{label}</p>
                      <p className="text-brand-cream/80 text-sm whitespace-pre-line">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SlideInLeft>

          {/* Embedded Map placeholder */}
          <SlideInRight>
            <div className="glass-light rounded-sm overflow-hidden h-full min-h-[400px]">
              <iframe
                title="Savoria Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2!2d-74.005!3d40.7128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzQ2LjEiTiA3NMKwMDAnMTguMCJX!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus"
                className="w-full h-full min-h-[400px] border-0 grayscale contrast-125 opacity-70"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
