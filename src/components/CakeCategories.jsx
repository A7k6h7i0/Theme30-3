import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 'wedding',
    name: 'Wedding Cakes',
    tagline: 'Forever Begins Here',
    description: 'Multi-tier masterpieces crafted for your most unforgettable day',
    count: '80+ designs',
    image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=800&q=85',
    gradient: 'from-choco-900/70 via-choco-800/40 to-transparent',
    accent: '#D4AF37',
    size: 'large',
  },
  {
    id: 'birthday',
    name: 'Birthday Cakes',
    tagline: 'Celebrate You',
    description: 'Vibrant, personal cakes that make every year count',
    count: '120+ designs',
    image: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=85',
    gradient: 'from-rose-600/70 via-rose-500/30 to-transparent',
    accent: '#E8728A',
    size: 'small',
  },
  {
    id: 'cupcakes',
    name: 'Cupcakes',
    tagline: 'Little Bites of Joy',
    description: 'Perfect for parties, gifting, or a sweet treat for yourself',
    count: '60+ flavors',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85',
    gradient: 'from-blush-200/70 via-rose-400/30 to-transparent',
    accent: '#F4A0B5',
    size: 'small',
  },
  {
    id: 'pastries',
    name: 'Pastries',
    tagline: 'Morning Ritual',
    description: 'French-inspired croissants, tarts, and pastries baked fresh daily',
    count: '40+ varieties',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85',
    gradient: 'from-gold-700/70 via-gold-500/30 to-transparent',
    accent: '#D4AF37',
    size: 'small',
  },
  {
    id: 'cookies',
    name: 'Cookies & Macarons',
    tagline: 'Sweet Moments',
    description: 'Handcrafted cookies and Parisian macarons in seasonal flavors',
    count: '50+ varieties',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85',
    gradient: 'from-choco-700/70 via-choco-500/30 to-transparent',
    accent: '#B8952A',
    size: 'small',
  },
  {
    id: 'boxes',
    name: 'Dessert Boxes',
    tagline: 'Gift of Sweetness',
    description: 'Curated luxury dessert collections, beautifully packaged for gifting',
    count: '25+ boxes',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=85',
    gradient: 'from-rose-500/70 via-blush-200/30 to-transparent',
    accent: '#E8728A',
    size: 'large',
  },
];

function CategoryCard({ cat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const isLarge = cat.size === 'large';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative group overflow-hidden rounded-3xl cursor-pointer"
      style={{ minHeight: isLarge ? 420 : 300 }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 img-zoom">
        <img
          src={cat.image}
          alt={cat.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} opacity-80 group-hover:opacity-90 transition-opacity duration-300`} />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-300" />

      {/* Content */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
        {/* Count badge */}
        <motion.div
          className="mb-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300"
        >
          <span
            className="text-xs font-dm font-bold px-3 py-1.5 rounded-full"
            style={{ background: cat.accent + '30', color: cat.accent, border: `1px solid ${cat.accent}60` }}
          >
            {cat.count}
          </span>
        </motion.div>

        <div>
          <p className="text-white/60 font-cormorant italic text-base mb-1">{cat.tagline}</p>
          <h3 className="font-playfair text-2xl md:text-3xl font-bold text-white mb-2">
            {cat.name}
          </h3>
          <p className="text-white/70 font-dm text-sm leading-relaxed mb-4 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 max-w-xs">
            {cat.description}
          </p>

          <motion.div
            className="flex items-center gap-2 text-sm font-dm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ color: cat.accent }}
          >
            <span>Explore</span>
            <ArrowRight size={16} />
          </motion.div>
        </div>
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100"
        style={{ background: cat.accent + '25', border: `1px solid ${cat.accent}50` }}
      >
        <ArrowRight size={16} style={{ color: cat.accent }} />
      </div>
    </motion.div>
  );
}

export default function CakeCategories() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="categories" className="py-24 md:py-32 bg-choco-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-600/40 text-gold-400 text-sm font-dm font-semibold mb-4"
            style={{ background: 'rgba(212,175,55,0.1)' }}
          >
            <span>✦</span> Our Specialties <span>✦</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-cream-100 mb-4"
          >
            Crafted for Every
            <br />
            <span className="shimmer-text italic">Occasion</span>
          </motion.h2>

          <div className="section-divider mb-4" />

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-cream-300/60 font-dm text-lg max-w-lg mx-auto"
          >
            From intimate celebrations to grand events — explore our full range of artisan confections.
          </motion.p>
        </div>

        {/* Category Grid — bento layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
