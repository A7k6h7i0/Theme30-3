import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sophia Laurent',
    role: 'Bride, June 2025',
    avatar: 'https://i.pravatar.cc/80?img=47',
    rating: 5,
    text: 'I cannot put into words how breathtaking our wedding cake was. Every single guest stopped to photograph it before cutting. The flavours — dark chocolate with salted caramel — were absolutely divine. Maison Douceur exceeded every expectation.',
    cake: 'Velvet Rose Dream',
    location: 'New York, NY',
    highlight: 'Wedding Cake',
  },
  {
    id: 2,
    name: 'James & Priya Patel',
    role: 'Anniversary Celebration',
    avatar: 'https://i.pravatar.cc/80?img=32',
    rating: 5,
    text: "Ordered the tiered Gold Duchess for our 10th anniversary dinner. It arrived perfectly packaged, looked like a magazine photo, and tasted even better. Our guests thought we'd hired a Michelin-starred chef!",
    cake: 'The Grand Duchess',
    location: 'Los Angeles, CA',
    highlight: 'Anniversary Cake',
  },
  {
    id: 3,
    name: 'Amelia Fontaine',
    role: 'Event Planner',
    avatar: 'https://i.pravatar.cc/80?img=25',
    rating: 5,
    text: 'As a professional event planner, I have worked with many patisseries. None come close to Maison Douceur for consistency, creativity, and sheer artistry. My clients are always blown away. They are my only recommendation.',
    cake: 'Custom Corporate Orders',
    location: 'Chicago, IL',
    highlight: 'Corporate Events',
  },
  {
    id: 4,
    name: 'Marcus Williams',
    role: "Mother's Birthday",
    avatar: 'https://i.pravatar.cc/80?img=11',
    rating: 5,
    text: "Ordered a surprise birthday cake for my mother's 70th. The team was incredibly attentive, incorporating her favourite flowers and a custom message in the most elegant way. She was moved to tears. Worth every penny.",
    cake: 'Golden Orchard',
    location: 'Miami, FL',
    highlight: 'Birthday Cake',
  },
  {
    id: 5,
    name: 'Isabella Chen',
    role: 'Food Blogger',
    avatar: 'https://i.pravatar.cc/80?img=41',
    rating: 5,
    text: 'The Sakura Blossom cake is a work of art. The matcha buttercream had the perfect balance — not too sweet, deeply complex. I have reviewed over 200 bakeries, and Maison Douceur stands alone at the top.',
    cake: 'Sakura Blossom',
    location: 'San Francisco, CA',
    highlight: 'Custom Order',
  },
  {
    id: 6,
    name: 'Daniel & Emma Ross',
    role: 'Engagement Party',
    avatar: 'https://i.pravatar.cc/80?img=56',
    rating: 5,
    text: 'Our engagement celebration was made perfect by the most stunning cake. The hand-painted floral design was exactly what I described in my consultation. Pure magic from an extraordinary team.',
    cake: 'Floral Custom',
    location: 'Boston, MA',
    highlight: 'Engagement Cake',
  },
];

const brandStats = [
  { value: '10,000+', label: 'Cakes Delivered' },
  { value: '4.97', label: 'Average Rating', sub: '/ 5.0' },
  { value: '98%', label: 'Return Customers' },
  { value: '15+', label: 'Industry Awards' },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [active, setActive] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => setActive(prev => (prev + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const prev = () => {
    setIsAutoPlaying(false);
    setActive(prev => (prev - 1 + reviews.length) % reviews.length);
  };
  const next = () => {
    setIsAutoPlaying(false);
    setActive(prev => (prev + 1) % reviews.length);
  };

  return (
    <section id="reviews" className="py-24 md:py-32 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #FFF5E8 0%, #FFF0F3 50%, #FFFBF5 100%)' }}>
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #D4AF37, transparent)', filter: 'blur(50px)' }} />
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #E8728A, transparent)', filter: 'blur(60px)' }} />

      {/* Floating quote marks */}
      <div className="absolute top-16 right-16 text-gold-200 opacity-40 font-playfair text-[180px] leading-none pointer-events-none select-none">
        "
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-flex items-center gap-2 px-4 py-2 bg-rose-100/80 rounded-full text-rose-500 text-sm font-dm font-semibold mb-4"
          >
            <Heart size={13} /> Love Letters from Customers
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-choco-800 mb-4"
          >
            Stories of
            <br />
            <span className="text-gradient-rose italic">Sweet Memories</span>
          </motion.h2>
          <div className="section-divider" />
        </div>

        {/* Main Review Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="relative max-w-4xl mx-auto mb-12"
        >
          <div className="glass-card rounded-3xl p-8 md:p-12 shadow-xl shadow-choco-800/8 relative overflow-hidden">
            {/* Background quote */}
            <Quote size={80} className="absolute top-6 left-6 text-gold-200/40" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {/* Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: reviews[active].rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Star size={20} fill="#D4AF37" className="text-gold-500" />
                    </motion.div>
                  ))}
                  <span className="ml-2 text-xs text-gold-600 font-dm font-bold bg-gold-100 px-2 py-0.5 rounded-full">
                    Verified Purchase
                  </span>
                </div>

                {/* Review text */}
                <p className="font-cormorant text-xl md:text-2xl text-choco-700 leading-relaxed mb-8 italic">
                  "{reviews[active].text}"
                </p>

                {/* Reviewer */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={reviews[active].avatar}
                      alt={reviews[active].name}
                      className="w-14 h-14 rounded-full object-cover border-3 border-gold-200"
                      style={{ border: '3px solid #F0CF70' }}
                    />
                    <div>
                      <div className="font-playfair font-bold text-choco-800 text-lg">{reviews[active].name}</div>
                      <div className="text-choco-500 font-dm text-sm">{reviews[active].role}</div>
                      <div className="text-choco-400 font-dm text-xs mt-0.5">{reviews[active].location}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gold-600 font-dm font-semibold uppercase tracking-wider">{reviews[active].highlight}</div>
                    <div className="text-xs text-choco-400 font-dm mt-0.5 italic">{reviews[active].cake}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setActive(i); setIsAutoPlaying(false); }}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 h-2.5 bg-gold-500' : 'w-2.5 h-2.5 bg-cream-300 hover:bg-gold-300'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <motion.button
                onClick={prev}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-11 h-11 rounded-full border-2 border-choco-200 text-choco-600 flex items-center justify-center hover:border-gold-400 hover:text-gold-600 transition-colors"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                onClick={next}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-11 h-11 rounded-full bg-choco-700 text-cream-100 flex items-center justify-center hover:bg-choco-800 transition-colors"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Mini reviews row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-16">
          {reviews.map((rev, i) => (
            <motion.button
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.05 }}
              onClick={() => { setActive(i); setIsAutoPlaying(false); }}
              className={`p-3 rounded-2xl text-left transition-all duration-200 ${
                active === i
                  ? 'glass-card shadow-md ring-2 ring-gold-400/30'
                  : 'bg-cream-100/60 hover:bg-cream-200/60'
              }`}
            >
              <img src={rev.avatar} alt={rev.name} className="w-9 h-9 rounded-full mb-2 object-cover" />
              <div className="font-dm text-xs font-semibold text-choco-700 truncate">{rev.name.split(' ')[0]}</div>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={8} fill="#D4AF37" className="text-gold-500" />
                ))}
              </div>
            </motion.button>
          ))}
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {brandStats.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <div className="font-playfair text-3xl md:text-4xl font-bold text-gradient-gold mb-1">
                {stat.value}
                {stat.sub && <span className="text-xl text-choco-300">{stat.sub}</span>}
              </div>
              <div className="text-choco-500 text-sm font-dm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
