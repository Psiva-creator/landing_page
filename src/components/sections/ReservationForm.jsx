import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn, SlideInLeft, SlideInRight, BlurIn } from '../animations/AnimationWrappers';
import { HiCheck, HiOutlineCalendar, HiOutlineClock, HiOutlineUserGroup } from 'react-icons/hi';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Developer 3 will connect this to Firebase
    console.log('Reservation submitted:', formData);
    setSubmitted(true);
  };

  const inputClass = "w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3.5 text-brand-cream text-sm placeholder-brand-cream/20 focus:outline-none focus:border-brand-gold focus:shadow-[0_0_0_3px_rgba(212,168,83,0.1)] transition-all duration-300";

  return (
    <section id="reservation-section" className="py-28 md:py-36 bg-brand-charcoal relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-[0.06]">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Background accents */}
      <div className="glow-orb w-[500px] h-[500px] bg-brand-gold top-[-10%] left-[-10%]" />
      <div className="glow-orb w-[400px] h-[400px] bg-brand-accent bottom-[-10%] right-[-10%]" style={{ animationDelay: '-4s' }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-xs md:text-sm tracking-[0.4em] uppercase mb-5 font-medium">
            Reservations
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-8 leading-tight">
            Reserve Your <span className="text-shimmer">Table</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-brand-gold" />
            <div className="w-2 h-2 bg-brand-gold rounded-full" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-brand-gold" />
          </div>
          <p className="text-brand-cream/40 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Join us for an unforgettable dining experience. Fill in the details below and our team
            will confirm your reservation.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Form */}
          <SlideInLeft>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass rounded-xl p-8 md:p-10 space-y-6"
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="input-fancy">
                      <label className="block text-brand-cream/50 text-xs tracking-[0.15em] uppercase mb-2.5 font-medium">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                    <div className="input-fancy">
                      <label className="block text-brand-cream/50 text-xs tracking-[0.15em] uppercase mb-2.5 font-medium">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="input-fancy">
                    <label className="block text-brand-cream/50 text-xs tracking-[0.15em] uppercase mb-2.5 font-medium">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className={inputClass}
                    />
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="input-fancy">
                      <label className="block text-brand-cream/50 text-xs tracking-[0.15em] uppercase mb-2.5 font-medium">
                        <HiOutlineCalendar className="inline mr-1.5 -mt-0.5" size={14} /> Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      />
                    </div>
                    <div className="input-fancy">
                      <label className="block text-brand-cream/50 text-xs tracking-[0.15em] uppercase mb-2.5 font-medium">
                        <HiOutlineClock className="inline mr-1.5 -mt-0.5" size={14} /> Time
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className={inputClass}
                      >
                        <option value="">Select</option>
                        {['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'].map((t) => (
                          <option key={t} value={t} className="bg-brand-charcoal">{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="input-fancy">
                      <label className="block text-brand-cream/50 text-xs tracking-[0.15em] uppercase mb-2.5 font-medium">
                        <HiOutlineUserGroup className="inline mr-1.5 -mt-0.5" size={14} /> Guests
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n} className="bg-brand-charcoal">
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                        <option value="8+" className="bg-brand-charcoal">8+ (Private Event)</option>
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div className="input-fancy">
                    <label className="block text-brand-cream/50 text-xs tracking-[0.15em] uppercase mb-2.5 font-medium">
                      Special Requests
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Allergies, celebrations, seating preferences..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-brand-gold text-brand-dark font-semibold text-sm tracking-[0.2em] uppercase rounded-lg hover:bg-brand-gold-light transition-all duration-300 hover:shadow-xl hover:shadow-brand-gold/20"
                  >
                    Confirm Reservation
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, type: 'spring', stiffness: 150 }}
                  className="glass rounded-xl p-12 md:p-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-24 h-24 bg-brand-success/15 rounded-full flex items-center justify-center mx-auto mb-8 border border-brand-success/20"
                  >
                    <HiCheck className="text-brand-success" size={44} />
                  </motion.div>
                  <motion.h3
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-2xl md:text-3xl font-heading font-bold text-brand-cream mb-4"
                  >
                    Reservation Confirmed!
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-brand-cream/50 mb-8 leading-relaxed"
                  >
                    Thank you, {formData.name}. We&apos;ll send a confirmation to {formData.email}.
                  </motion.p>
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' });
                    }}
                    className="text-brand-gold text-sm underline underline-offset-4 hover:text-brand-gold-light transition-colors"
                  >
                    Make Another Reservation
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </SlideInLeft>

          {/* Info Side */}
          <SlideInRight className="space-y-6">
            {[
              {
                title: 'Private Dining',
                text: 'For parties of 8 or more, we offer exclusive private dining rooms with personalized menus and dedicated service.',
                link: 'Learn More →',
              },
              {
                title: 'Cancellation Policy',
                text: 'Reservations can be modified or cancelled up to 4 hours before the scheduled time. Late cancellations may incur a fee.',
              },
              {
                title: 'Dress Code',
                text: 'Smart casual to formal attire is recommended. We want every guest to feel comfortable and elegant.',
              },
            ].map((item, i) => (
              <BlurIn key={item.title} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -4, borderColor: 'rgba(212, 168, 83, 0.2)' }}
                  transition={{ duration: 0.3 }}
                  className="glass-light rounded-xl p-8 border border-transparent"
                >
                  <h3 className="text-lg font-heading font-semibold text-brand-cream mb-3">
                    {item.title}
                  </h3>
                  <p className="text-brand-cream/40 text-sm leading-relaxed mb-3">
                    {item.text}
                  </p>
                  {item.link && (
                    <a href="#" className="text-brand-gold text-sm font-medium hover:text-brand-gold-light transition-colors inline-flex items-center gap-1 group">
                      {item.link}
                    </a>
                  )}
                </motion.div>
              </BlurIn>
            ))}
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
