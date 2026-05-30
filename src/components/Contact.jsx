import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './SocialIcons';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Bakery',
    lines: ['142 Pâtisserie Lane', 'New York, NY 10014'],
    color: '#E8728A',
  },
  {
    icon: Phone,
    title: 'Call or WhatsApp',
    lines: ['(555) 824-7890', 'Available 9am–6pm'],
    color: '#D4AF37',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['hello@maisondouceur.com', 'We reply within 2 hours'],
    color: '#B8952A',
  },
  {
    icon: Clock,
    title: 'Opening Hours',
    lines: ['Tue–Sat: 9am – 7pm', 'Sun: 10am – 4pm · Mon: Closed'],
    color: '#7B4F2E',
  },
];

const orderTypes = ['Birthday Cake', 'Wedding Cake', 'Custom Design', 'Cupcakes', 'Pastries', 'Dessert Box', 'Corporate Order', 'Other'];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: '', date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = (field) =>
    `w-full bg-white/70 border rounded-xl px-4 py-3 text-choco-700 font-dm text-sm outline-none transition-all duration-200 ${
      focused === field
        ? 'border-gold-400 ring-2 ring-gold-200 bg-white'
        : 'border-cream-300 hover:border-gold-300'
    }`;

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-choco-900 via-choco-800 to-choco-900" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=1920&q=40")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(42,21,0,0.75)' }} />

      {/* Gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, #D4AF37 0%, transparent 70%)' }} />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-600/40 text-gold-400 text-sm font-dm font-semibold mb-4"
            style={{ background: 'rgba(212,175,55,0.1)' }}
          >
            ✦ Place Your Order ✦
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-cream-100 mb-4"
          >
            Let's Create
            <br />
            <span className="shimmer-text italic">Your Dream Cake</span>
          </motion.h2>
          <div className="section-divider" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-dark rounded-3xl p-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'rgba(212,175,55,0.2)' }}
                >
                  <CheckCircle size={40} className="text-gold-400" />
                </motion.div>
                <h3 className="font-playfair text-3xl font-bold text-cream-100 mb-3">Order Received!</h3>
                <p className="text-cream-300/70 font-dm leading-relaxed mb-6">
                  Thank you, {form.name}! We've received your enquiry and will be in touch within 2 hours.
                  Get ready to taste something extraordinary. 🎂
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-primary"
                >
                  Place Another Order
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-dark rounded-3xl p-7 md:p-8 space-y-5">
                <h3 className="font-playfair text-2xl font-bold text-cream-100 mb-2">Send an Enquiry</h3>
                <p className="text-cream-300/50 font-dm text-sm mb-6">
                  Fill in the details and we'll get back to you within 2 hours
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-dm font-semibold text-gold-400/80 mb-1.5 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Austen"
                      value={form.name}
                      onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('name')}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-dm font-semibold text-gold-400/80 mb-1.5 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="(555) 000-0000"
                      value={form.phone}
                      onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                      onFocus={() => setFocused('phone')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('phone')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-dm font-semibold text-gold-400/80 mb-1.5 uppercase tracking-wider">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('email')}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-dm font-semibold text-gold-400/80 mb-1.5 uppercase tracking-wider">
                      Order Type *
                    </label>
                    <select
                      required
                      value={form.type}
                      onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                      onFocus={() => setFocused('type')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('type')}
                    >
                      <option value="">Select type...</option>
                      {orderTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-dm font-semibold text-gold-400/80 mb-1.5 uppercase tracking-wider">
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                      onFocus={() => setFocused('date')}
                      onBlur={() => setFocused(null)}
                      className={inputClass('date')}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-dm font-semibold text-gold-400/80 mb-1.5 uppercase tracking-wider">
                    Tell Us About Your Vision
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your dream cake — flavours, colours, size, design inspiration, number of guests..."
                    value={form.message}
                    onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    className={`${inputClass('message')} resize-none`}
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary w-full flex items-center justify-center gap-2 text-base py-4"
                >
                  <Send size={18} />
                  Send My Enquiry
                </motion.button>
                <p className="text-cream-300/30 text-xs font-dm text-center">
                  🔒 Your information is secure and never shared
                </p>
              </form>
            )}
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="glass-dark rounded-2xl p-5"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                    style={{ background: info.color + '20', color: info.color }}
                  >
                    <info.icon size={18} />
                  </div>
                  <div className="font-dm font-semibold text-cream-200 text-sm mb-1.5">{info.title}</div>
                  {info.lines.map(line => (
                    <div key={line} className="text-cream-300/60 font-dm text-xs leading-relaxed">{line}</div>
                  ))}
                </motion.div>
              ))}
            </div>

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="relative rounded-3xl overflow-hidden"
              style={{ height: 220 }}
            >
              <img
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=70"
                alt="Bakery location map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-choco-900/50" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass-dark rounded-2xl p-4 text-center">
                  <MapPin size={24} className="text-gold-400 mx-auto mb-1" />
                  <div className="text-cream-100 font-dm font-semibold text-sm">142 Pâtisserie Lane</div>
                  <div className="text-cream-300/60 font-dm text-xs">New York, NY 10014</div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-gold-400 text-xs font-dm hover:text-gold-300 underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.85 }}
              className="glass-dark rounded-2xl p-5 flex items-center justify-between"
            >
              <div>
                <div className="text-cream-200 font-dm font-semibold text-sm mb-1">Follow Our Sweetness</div>
                <div className="text-cream-300/50 font-dm text-xs">@maisondouceur</div>
              </div>
              <div className="flex gap-3">
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1, color: '#E8728A' }}
                  className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-cream-300 hover:text-rose-400 transition-colors"
                >
                  <InstagramIcon size={18} />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-cream-300 hover:text-blue-400 transition-colors"
                >
                  <FacebookIcon size={18} />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
