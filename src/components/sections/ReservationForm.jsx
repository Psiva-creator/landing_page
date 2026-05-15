import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn, SlideInLeft, SlideInRight } from '../animations/AnimationWrappers';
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

  return (
    <section id="reservation-section" className="py-24 md:py-32 bg-brand-charcoal relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-brand-gold text-sm tracking-[0.3em] uppercase mb-4">Reservations</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-brand-cream mb-6">
            Reserve Your <span className="text-gradient">Table</span>
          </h2>
          <div className="w-16 h-px bg-brand-gold mx-auto mb-6" />
          <p className="text-brand-cream/50 max-w-lg mx-auto">
            Join us for an unforgettable dining experience. Fill in the details below and our team
            will confirm your reservation.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Form */}
          <SlideInLeft>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="glass rounded-sm p-8 md:p-10 space-y-6"
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-brand-cream/60 text-xs tracking-wider uppercase mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-brand-cream text-sm placeholder-brand-cream/30 focus:outline-none focus:border-brand-gold transition-colors duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-brand-cream/60 text-xs tracking-wider uppercase mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-brand-cream text-sm placeholder-brand-cream/30 focus:outline-none focus:border-brand-gold transition-colors duration-300"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-brand-cream/60 text-xs tracking-wider uppercase mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-brand-cream text-sm placeholder-brand-cream/30 focus:outline-none focus:border-brand-gold transition-colors duration-300"
                    />
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-brand-cream/60 text-xs tracking-wider uppercase mb-2">
                        <HiOutlineCalendar className="inline mr-1" /> Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-brand-cream text-sm focus:outline-none focus:border-brand-gold transition-colors duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-brand-cream/60 text-xs tracking-wider uppercase mb-2">
                        <HiOutlineClock className="inline mr-1" /> Time
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-brand-cream text-sm focus:outline-none focus:border-brand-gold transition-colors duration-300"
                      >
                        <option value="">Select</option>
                        {['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'].map((t) => (
                          <option key={t} value={t} className="bg-brand-charcoal">{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-brand-cream/60 text-xs tracking-wider uppercase mb-2">
                        <HiOutlineUserGroup className="inline mr-1" /> Guests
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-brand-cream text-sm focus:outline-none focus:border-brand-gold transition-colors duration-300"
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
                  <div>
                    <label className="block text-brand-cream/60 text-xs tracking-wider uppercase mb-2">
                      Special Requests
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Allergies, celebrations, seating preferences..."
                      className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-brand-cream text-sm placeholder-brand-cream/30 focus:outline-none focus:border-brand-gold transition-colors duration-300 resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-brand-gold text-brand-dark font-semibold text-sm tracking-widest uppercase rounded-sm hover:bg-brand-gold-light transition-colors duration-300"
                  >
                    Confirm Reservation
                  </motion.button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, type: 'spring' }}
                  className="glass rounded-sm p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 bg-brand-success/20 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <HiCheck className="text-brand-success" size={40} />
                  </motion.div>
                  <h3 className="text-2xl font-heading font-bold text-brand-cream mb-3">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-brand-cream/60 mb-6">
                    Thank you, {formData.name}. We&apos;ll send a confirmation to {formData.email}.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' });
                    }}
                    className="text-brand-gold text-sm underline underline-offset-4 hover:text-brand-gold-light transition-colors"
                  >
                    Make Another Reservation
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </SlideInLeft>

          {/* Info Side */}
          <SlideInRight>
            <div className="space-y-8">
              <div className="glass-light rounded-sm p-8">
                <h3 className="text-xl font-heading font-semibold text-brand-cream mb-4">
                  Private Dining
                </h3>
                <p className="text-brand-cream/50 text-sm leading-relaxed mb-4">
                  For parties of 8 or more, we offer exclusive private dining rooms with
                  personalized menus and dedicated service.
                </p>
                <a href="#" className="text-brand-gold text-sm font-medium hover:text-brand-gold-light transition-colors">
                  Learn More →
                </a>
              </div>
              <div className="glass-light rounded-sm p-8">
                <h3 className="text-xl font-heading font-semibold text-brand-cream mb-4">
                  Cancellation Policy
                </h3>
                <p className="text-brand-cream/50 text-sm leading-relaxed">
                  Reservations can be modified or cancelled up to 4 hours before the scheduled
                  time. Late cancellations may incur a fee.
                </p>
              </div>
              <div className="glass-light rounded-sm p-8">
                <h3 className="text-xl font-heading font-semibold text-brand-cream mb-4">
                  Dress Code
                </h3>
                <p className="text-brand-cream/50 text-sm leading-relaxed">
                  Smart casual to formal attire is recommended. We want every guest to feel
                  comfortable and elegant.
                </p>
              </div>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
}
