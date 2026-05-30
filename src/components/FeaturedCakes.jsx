import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShoppingBag, Heart, Star, Eye } from 'lucide-react';

const cakes = [
  {
    id: 1,
    name: 'Velvet Rose Dream',
    category: 'Wedding',
    price: 245,
    originalPrice: 290,
    rating: 5.0,
    reviews: 128,
    badge: 'Best Seller',
    badgeColor: 'bg-rose-500',
    image: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=600&q=85',
    description: 'Three-tier masterpiece with fresh rose petals and gold leaf accents',
    tags: ['Gluten-Free Option', 'Vegan Option'],
  },
  {
    id: 2,
    name: 'Chocolate Galaxy',
    category: 'Birthday',
    price: 95,
    originalPrice: null,
    rating: 4.9,
    reviews: 203,
    badge: 'Most Loved',
    badgeColor: 'bg-choco-700',
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=600&q=85',
    description: 'Dark chocolate layers with salted caramel ganache and mirror glaze',
    tags: ['Nut-Free', 'Egg-Free Option'],
  },
  {
    id: 3,
    name: 'Sakura Blossom',
    category: 'Custom',
    price: 155,
    originalPrice: 180,
    rating: 5.0,
    reviews: 89,
    badge: 'New',
    badgeColor: 'bg-gold-500',
    image: 'https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=600&q=85',
    description: 'Japanese-inspired strawberry sponge with matcha buttercream and edible flowers',
    tags: ['Seasonal', 'Dairy-Free Option'],
  },
  {
    id: 4,
    name: 'Golden Orchard',
    category: 'Celebration',
    price: 125,
    originalPrice: null,
    rating: 4.8,
    reviews: 167,
    badge: 'Trending',
    badgeColor: 'bg-gold-600',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=85',
    description: 'Lemon chiffon with passion fruit curd and fresh mango rosettes',
    tags: ['Gluten-Free Option'],
  },
  {
    id: 5,
    name: 'Midnight Pearl',
    category: 'Anniversary',
    price: 185,
    originalPrice: 220,
    rating: 5.0,
    reviews: 54,
    badge: 'Premium',
    badgeColor: 'bg-choco-800',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=600&q=85',
    description: 'Black sesame sponge with white chocolate mousse and caviar pearls',
    tags: ['Nut-Free'],
  },
  {
    id: 6,
    name: 'Strawberry Cloud',
    category: 'Birthday',
    price: 75,
    originalPrice: null,
    rating: 4.9,
    reviews: 312,
    badge: null,
    badgeColor: null,
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=600&q=85',
    description: 'Fresh strawberry cream cake with vanilla génoise and whipped mascarpone',
    tags: ['Gluten-Free Option', 'Vegan Option'],
  },
];

function CakeCard({ cake, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative glass-card rounded-3xl overflow-hidden hover-lift"
      style={{ boxShadow: '0 4px 30px rgba(92,61,30,0.08)' }}
    >
      {/* Image */}
      <div className="relative h-64 img-zoom overflow-hidden">
        <img
          src={cake.image}
          alt={cake.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-choco-900/60 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white border border-white/30"
          >
            <Eye size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 rounded-full bg-rose-500 flex items-center justify-center text-white"
          >
            <ShoppingBag size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white border border-white/30"
          >
            <Heart size={18} />
          </motion.button>
        </motion.div>

        {/* Badge */}
        {cake.badge && (
          <span className={`absolute top-4 left-4 ${cake.badgeColor} text-white text-xs font-dm font-bold px-3 py-1 rounded-full`}>
            {cake.badge}
          </span>
        )}
        {cake.originalPrice && (
          <span className="absolute top-4 right-4 bg-rose-500 text-white text-xs font-dm font-bold px-2.5 py-1 rounded-full">
            -{Math.round((1 - cake.price / cake.originalPrice) * 100)}%
          </span>
        )}

        {/* Heart button always visible */}
        <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-rose-400 hover:text-rose-500 hover:bg-white transition-all group-hover:opacity-0">
          <Heart size={15} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-dm font-semibold text-gold-600 uppercase tracking-wider">
            {cake.category}
          </span>
          <div className="flex items-center gap-1">
            <Star size={12} fill="#D4AF37" className="text-gold-500" />
            <span className="text-xs font-dm font-bold text-choco-700">{cake.rating}</span>
            <span className="text-xs text-choco-400 font-dm">({cake.reviews})</span>
          </div>
        </div>

        <h3 className="font-playfair text-lg font-bold text-choco-800 mb-1.5 leading-tight">
          {cake.name}
        </h3>
        <p className="text-choco-500 text-xs font-dm leading-relaxed mb-3 line-clamp-2">
          {cake.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {cake.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-xs px-2.5 py-1 bg-cream-100 text-choco-600 rounded-full font-dm">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="font-playfair text-2xl font-bold text-choco-800">${cake.price}</span>
            {cake.originalPrice && (
              <span className="text-sm text-choco-400 line-through ml-2">${cake.originalPrice}</span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 btn-primary text-sm px-4 py-2"
          >
            <ShoppingBag size={15} />
            Order
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedCakes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="featured" className="py-24 md:py-32 bakery-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold-200/60 rounded-full text-gold-700 text-sm font-dm font-semibold mb-4"
          >
            <span>✦</span> Featured Creations <span>✦</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-choco-800 mb-4"
          >
            Cakes That Make
            <br />
            <span className="text-gradient-gold italic">Memories Last</span>
          </motion.h2>

          <div className="section-divider mb-4" />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-choco-500 font-dm text-lg max-w-xl mx-auto"
          >
            Each creation is made to order using premium organic ingredients, crafted by
            award-winning pastry chefs.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cakes.map((cake, i) => (
            <CakeCard key={cake.id} cake={cake} index={i} />
          ))}
        </div>

        {/* View All button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 border-2 border-choco-700 text-choco-700 hover:bg-choco-700 hover:text-cream-50 font-dm font-semibold px-8 py-3.5 rounded-full transition-all duration-300"
          >
            Explore Full Menu
            <span className="text-gold-500">→</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
